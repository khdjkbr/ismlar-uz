"""Helpers that enrich static name pages: clean slugs, Cyrillic spelling,
name composition, derived names and meaning-based related names.

Standard library only, so the GitHub Actions / Cloudflare build stays simple.
"""
from __future__ import annotations

import bisect
import math
import re
from collections import defaultdict

APOSTROPHES = re.compile(r"[‘ʻ`’ʼ']")

# Common second parts of compound Uzbek names that are not always separate names in the catalogue.
NAME_SUFFIXES = (
    'bek', 'jon', 'xon', 'boy', 'oy', 'gul', 'nisa', 'niso', 'bonu', 'bibi', 'poshsha', 'xol',
    'ali', 'vali', 'berdi', 'botir', 'murod', 'nazar', 'polvon', 'qul', 'toy', "to'ra", "xo'ja",
    'shoh', 'mirzo', 'nur', 'oyim', 'beka', 'begim', 'xonim', 'ozod', 'jahon', 'dil', 'mehr',
)


def norm(value: str) -> str:
    return APOSTROPHES.sub("'", value).strip().lower()


def clean_slug(spelling: str) -> str:
    """Abbos -> abbos, Azizxo'ja -> azizxoja, G'ayrat -> gayrat."""
    value = norm(spelling).replace("'", '')
    return re.sub(r'[^a-z0-9]+', '-', value).strip('-') or 'ism'


# ---------------------------------------------------------------- Cyrillic ---
_PAIRS = [
    ("o'", 'ў'), ("g'", 'ғ'), ("s'h", 'сҳ'), ('sh', 'ш'), ('ch', 'ч'),
    ('yo', 'ё'), ('yu', 'ю'), ('ya', 'я'), ('ye', 'е'),
]
_SINGLE = {
    'a': 'а', 'b': 'б', 'd': 'д', 'e': 'е', 'f': 'ф', 'g': 'г', 'h': 'ҳ', 'i': 'и', 'j': 'ж',
    'k': 'к', 'l': 'л', 'm': 'м', 'n': 'н', 'o': 'о', 'p': 'п', 'q': 'қ', 'r': 'р', 's': 'с',
    't': 'т', 'u': 'у', 'v': 'в', 'x': 'х', 'y': 'й', 'z': 'з', 'c': 'с', 'w': 'в', "'": 'ъ',
}


def to_cyrillic(spelling: str) -> str:
    """Rule-based Uzbek Latin -> Cyrillic transliteration for personal names."""
    src = norm(spelling)
    out, i = [], 0
    while i < len(src):
        word_start = i == 0 or not src[i - 1].isalpha()
        for latin, cyr in _PAIRS:
            if src.startswith(latin, i):
                out.append(cyr)
                i += len(latin)
                break
        else:
            ch = src[i]
            if ch == 'e' and word_start:
                out.append('э')
            else:
                out.append(_SINGLE.get(ch, ch))
            i += 1
    text = ''.join(out)
    return ' '.join(w[:1].upper() + w[1:] for w in text.split(' '))


# ------------------------------------------------------- composition/derived ---
class NameIndex:
    def __init__(self, items, key_fn, hidden=()):
        self.items = items
        self.key = key_fn
        self.hidden = set(hidden)  # names kept out of search engines are not suggested either
        self.by_spelling = defaultdict(list)
        for item in items:
            self.by_spelling[norm(item['l'])].append(item)
        self.sorted_spellings = sorted(self.by_spelling)
        self._tokens = {}
        self._postings = defaultdict(list)
        self._idf = {}
        self._build_meaning_index()

    def pick(self, spelling, gender):
        """Prefer the same gender, otherwise any page with that spelling."""
        options = self.by_spelling.get(spelling, [])
        same = [o for o in options if o['g'] == gender]
        return (same or options or [None])[0]

    def composition(self, item):
        """Split a compound name into two catalogue parts: Abbosbek -> Abbos + bek."""
        spelling = norm(item['l'])
        if len(spelling) < 6:
            return None
        for cut in range(len(spelling) - 2, 2, -1):
            head, tail = spelling[:cut], spelling[cut:]
            if head not in self.by_spelling or len(tail) < 2:
                continue
            if tail in self.by_spelling or tail in NAME_SUFFIXES:
                return self.pick(head, item['g']), (self.pick(tail, item['g']) if tail in self.by_spelling else None), tail
        return None

    def derived(self, item, limit=12):
        """Longer names that start with this name: Abbos -> Abbosbek, Abbosjon..."""
        spelling = norm(item['l'])
        if len(spelling) < 3:
            return []
        start = bisect.bisect_right(self.sorted_spellings, spelling)
        found = []
        for other in self.sorted_spellings[start:]:
            if not other.startswith(spelling):
                break
            pick = self.pick(other, item['g'])
            if pick and pick['g'] == item['g'] and self.key(pick) not in self.hidden:
                found.append(pick)
            if len(found) >= limit:
                break
        return found

    # ------------------------------------------------------------ related ---
    STOP = {
        "ma'noni", "ma'nosini", 'degan', 'bilan', 'uchun', 'kabi', 'yoki', 'hamda', 'egasi', 'bolgan',
        "bo'lgan", "o'g'il", 'qiz', 'farzand', 'inson', 'kishi', 'kimsa', 'beruvchi', 'qiluvchi',
    }

    def _build_meaning_index(self):
        df = defaultdict(int)
        for item in self.items:
            tokens = {t for t in re.findall(r"[a-z']+", norm(item.get('m') or '')) if len(t) >= 4 and t not in self.STOP}
            self._tokens[self.key(item)] = tokens
            for t in tokens:
                df[t] += 1
        total = max(len(self.items), 1)
        for t, n in df.items():
            self._idf[t] = math.log(total / n)
        for item in self.items:
            for t in self._tokens[self.key(item)]:
                if df[t] <= 250:
                    self._postings[t].append(item)

    def related(self, item, exclude=(), limit=8, family=None, family_cap=4):
        k = self.key(item)
        own = norm(item['l'])
        skip = set(exclude) | {k}
        scores = defaultdict(float)
        for t in self._tokens.get(k, ()):
            for other in self._postings.get(t, ()):
                if other['g'] == item['g']:
                    scores[self.key(other)] += self._idf[t]
        lookup = {}
        for t in self._tokens.get(k, ()):
            for other in self._postings.get(t, ()):
                lookup[self.key(other)] = other
        ranked = []
        for ok, score in scores.items():
            if ok in skip or ok in self.hidden:
                continue
            other = lookup[ok]
            spelling = norm(other['l'])
            if spelling.startswith(own) or own.startswith(spelling):
                continue  # shown in composition/derived blocks instead
            if other.get('lang') == item.get('lang'):
                score += 0.5
            score -= len(spelling) * 0.01  # prefer shorter standalone names on ties
            ranked.append((score, spelling, other))
        ranked.sort(key=lambda r: (-r[0], r[1]))
        picked, groups = [], defaultdict(int)
        for _, spelling, other in ranked:
            # Keep the list varied: at most `family_cap` names from this name's own family
            # and at most two from any other family (Haydarali, Haydarbek, ...).
            group = family if family and spelling.startswith(family) else ('*' + own if spelling.endswith(own) else spelling[:5])
            cap = family_cap if group == family else 2
            if groups[group] >= cap:
                continue
            groups[group] += 1
            picked.append(other)
            if len(picked) >= limit:
                break
        return picked


# --------------------------------------------------------------- meta tags ---
TITLE_MAX = 60
DESC_MIN, DESC_MAX = 120, 160


def fit_title(*variants: str) -> str:
    """First variant that fits in 60 characters (Google cuts longer titles), else the shortest."""
    for v in variants:
        if len(v) <= TITLE_MAX:
            return v
    return min(variants, key=len)


def fit_desc(parts, tails=()) -> str:
    """Join sentences up to 160 characters; add generic tails if still under 120."""
    text = ''
    for part in parts:
        candidate = (text + ' ' + part).strip()
        if len(candidate) <= DESC_MAX:
            text = candidate
        elif not text:
            cut = part[:DESC_MAX - 1].rsplit(' ', 1)[0].rstrip(',;:—- ')
            return cut + '…'
    for tail in tails:
        if len(text) >= DESC_MIN:
            break
        candidate = (text + ' ' + tail).strip()
        if len(candidate) <= DESC_MAX:
            text = candidate
    return text


# ------------------------------------------------- 2027 Uzbek Latin alphabet ---
# Law O‘RQ-1184 of 21.10.2026 (in force from 22.04.2027): O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç.
# The catalogue keeps the old spelling internally (keys, URLs, search), and pages show the
# new letters. Text wrapped with keep() stays in the old alphabet (e.g. «eski yozuvda: O‘tkir»).
KEEP_START, KEEP_END = '', ''
_APOS = r"(?:'|‘|ʻ|’|`|ʼ|&#x27;|&#39;)"
_NEW = [
    (re.compile('O' + _APOS), 'Ö'), (re.compile('o' + _APOS), 'ö'),
    (re.compile('G' + _APOS), 'Ğ'), (re.compile('g' + _APOS), 'ğ'),
    (re.compile('S[hH]'), 'Ş'), (re.compile('sh'), 'ş'),
    (re.compile('C[hH]'), 'Ç'), (re.compile('ch'), 'ç'),
]
_KEEP_SPLIT = re.compile(KEEP_START + '(.*?)' + KEEP_END, re.S)


def keep(text: str) -> str:
    return KEEP_START + text + KEEP_END


def to_new(text: str) -> str:
    """Rewrite Uzbek Latin text in the 2027 alphabet, leaving keep()-wrapped parts as they are."""
    parts = _KEEP_SPLIT.split(text)
    for i in range(0, len(parts), 2):  # even indexes are outside keep()
        for pattern, repl in _NEW:
            parts[i] = pattern.sub(repl, parts[i])
    return ''.join(parts)


def changes_in_new(spelling: str) -> bool:
    return to_new(spelling) != spelling


_TAG = re.compile(r'(<script\b[^>]*>.*?</script>|<style\b[^>]*>.*?</style>|<[^>]+>)', re.S | re.I)
_ATTR = re.compile(r'(\s(?:title|alt|aria-label|placeholder|data-name-label|content)=")([^"]*)(")')


# Search queries are typed in the current alphabet (o‘g‘il, Shahnoza): the new letters only become
# official on 22 April 2027 and most people will keep typing the old ones for years. So what search
# engines match on keeps the current spelling: <title>, meta descriptions, og/twitter text and
# JSON-LD. The visible page uses the new alphabet, and each <h1> that changes gets the current
# spelling under it.
_SEARCH_META = re.compile(r'(name|property)="(description|og:title|og:description|twitter:title|twitter:description)"')
_H1 = re.compile(r'(<h1\b[^>]*>)(.*?)(</h1>)', re.S)


def _h1_with_old(match) -> str:
    inner = match[2]
    if 'h1-old' in inner:
        return match[0]
    strong = re.search(r'<strong>(.*?)</strong>', inner, re.S)
    old = re.sub(r'<[^>]+>', '', strong[1] if strong else inner)
    old = strip_keep(old).strip()
    # Short headings only (names, catalogues, letters); a long slogan like the home page hero stays as it is.
    if not old or to_new(old) == old or len(old) > 50 or 'welcome-title' in match[1]:
        return match[0]
    note = f'<span class="h1-old" lang="uz">({keep(old)})</span>' if strong else f'<span class="h1-old" lang="uz">{keep(old)}</span>'
    if strong:
        inner = inner.replace(strong[0], strong[0] + ' ' + note, 1)
    else:
        inner = inner + note
    return match[1] + inner + match[3]


def modernize_html(doc: str) -> str:
    """Apply to_new() to the visible Uzbek text of a page: text nodes and readable attributes.

    URLs, CSS, scripts, JSON-LD, <title> and search-snippet meta tags keep the current alphabet.
    """
    doc = _H1.sub(_h1_with_old, doc)
    out = []
    in_title = False
    for i, chunk in enumerate(_TAG.split(doc)):
        if i % 2 == 0:
            out.append(chunk if in_title else to_new(chunk))
        elif chunk[:7].lower() == '<script':
            out.append(_jsonld_alternates(chunk) if 'application/ld+json' in chunk[:60] else chunk)
        elif chunk[:6].lower() == '<style':
            out.append(chunk)
        elif chunk.startswith('<meta'):
            out.append(chunk)
        else:
            in_title = chunk.lower().startswith('<title')
            out.append(_ATTR.sub(lambda m: m[1] + to_new(m[2]) + m[3], chunk))
    return ''.join(out).replace(KEEP_START, '').replace(KEEP_END, '')


def _jsonld_alternates(chunk: str) -> str:
    """JSON-LD keeps the current spelling; a name that changes gets the new one as alternateName."""
    import json
    start = chunk.index('>') + 1
    end = chunk.rindex('</script>')
    data = json.loads(strip_keep(chunk[start:end]))

    def walk(value):
        if isinstance(value, list):
            return [walk(v) for v in value]
        if not isinstance(value, dict):
            return value
        value = {k: walk(v) for k, v in value.items()}
        if value.get('@type') == 'DefinedTerm' and isinstance(value.get('name'), str):
            new = to_new(value['name'])
            if new != value['name']:
                alt = value.get('alternateName') or []
                alt = [alt] if isinstance(alt, str) else alt
                value['alternateName'] = [new] + [a for a in alt if a != new]
        return value
    body = json.dumps(walk(data), ensure_ascii=False).replace('<', '\\u003c')
    return chunk[:start] + body + chunk[end:]


def mark_keep(doc: str) -> str:
    """Pages are served in the current alphabet; page.js converts them to the new one when a reader
    chooses it. Text wrapped in keep() (an old spelling shown on purpose) becomes <span data-keep>,
    which page.js leaves alone; inside tags and scripts the markers are simply removed."""
    out = []
    for i, chunk in enumerate(_TAG.split(doc)):
        if i % 2 == 0:
            out.append(chunk.replace(KEEP_START, '<span data-keep>').replace(KEEP_END, '</span>'))
        else:
            out.append(strip_keep(chunk))
    return ''.join(out)


def strip_keep(text: str) -> str:
    return text.replace(KEEP_START, '').replace(KEEP_END, '')
