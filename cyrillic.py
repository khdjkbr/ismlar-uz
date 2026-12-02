"""Uzbek Cyrillic copies of the Uzbek (Latin) pages, under /uz-kirill/.

Many people still search in Uzbek Cyrillic («Шаҳноза исмининг маъноси»), so the main Uzbek pages
(home, catalogues, thematic lists and indexed name pages) also exist in Cyrillic. The Cyrillic page
is made from the finished Latin page: visible text, readable attributes, <title>, meta descriptions
and JSON-LD are transliterated, and links to pages that have a Cyrillic copy are pointed at it.
"""
import html as _html
import json
import re

from seo_enrich import _ATTR, _TAG

PREFIX = '/uz-kirill'
BASE = 'https://bolagaism.uz'
HREFLANG = 'uz-Cyrl'

_PAIRS = [  # longest first
    ("yo'", 'йў'), ("s'h", 'сҳ'), ("o'", 'ў'), ("g'", 'ғ'), ('sh', 'ш'), ('ch', 'ч'),
    ('yo', 'ё'), ('yu', 'ю'), ('ya', 'я'), ('ye', 'е'), ('ö', 'ў'), ('ğ', 'ғ'), ('ş', 'ш'), ('ç', 'ч'),
]
_SINGLE = {
    'a': 'а', 'b': 'б', 'd': 'д', 'e': 'е', 'f': 'ф', 'g': 'г', 'h': 'ҳ', 'i': 'и', 'j': 'ж',
    'k': 'к', 'l': 'л', 'm': 'м', 'n': 'н', 'o': 'о', 'p': 'п', 'q': 'қ', 'r': 'р', 's': 'с',
    't': 'т', 'u': 'у', 'v': 'в', 'x': 'х', 'y': 'й', 'z': 'з', 'c': 'с', 'w': 'в', "'": 'ъ',
}
_APOS = re.compile(r"[‘’ʻʼ`´]")
_WORD = re.compile(r"[A-Za-zÖöĞğŞşÇç]+(?:['‘’ʻʼ`´][A-Za-zÖöĞğŞşÇç]+)*['‘’ʻʼ`´]?")
_KEEP_WORDS = {'bolagaism', 'telegram', 'google', 'yandex', 'youtube', 'json', 'html', 'uz', 'ru', 'en'}


def _word(token: str) -> str:
    low = _APOS.sub("'", token).lower()
    out, i = [], 0
    while i < len(low):
        for latin, cyr in _PAIRS:
            if low.startswith(latin, i):
                out.append(cyr)
                i += len(latin)
                break
        else:
            ch = low[i]
            out.append('э' if ch == 'e' and i == 0 else _SINGLE.get(ch, ch))
            i += 1
    text = ''.join(out)
    if len(token) > 1 and token.isupper():
        return text.upper()
    return text[:1].upper() + text[1:] if token[:1].isupper() else text


def to_cyr(text: str) -> str:
    """Transliterate running Uzbek Latin text; brand names, domains and e-mail parts stay Latin."""
    def repl(m):
        token = m.group(0)
        before = text[max(0, m.start() - 1):m.start()]
        after = text[m.end():m.end() + 1]
        if before in ('@', '/') or after in ('@', '/') or (before == '.' and token.lower() in ('uz', 'com', 'ru', 'org', 'net', 'html', 'js', 'json')):
            return token  # e-mail addresses, paths and domains
        if token.lower().rstrip("'‘’ʻʼ`´") in _KEEP_WORDS:
            return token
        trailing = ''
        if token[-1] in "'‘’ʻʼ`´" and token[-2:-1].lower() not in ('o', 'g'):
            token, trailing = token[:-1], token[-1]  # a closing quote, not a letter
        return _word(token) + trailing
    return _WORD.sub(repl, text)


def _json_cyr(value, field=''):
    if isinstance(value, dict):
        out = {k: _json_cyr(v, k) for k, v in value.items()}
        if value.get('@type') == 'DefinedTerm' and isinstance(value.get('name'), str):
            # The Cyrillic page names the term in Cyrillic; the Latin spellings become alternates.
            alt = value.get('alternateName') or []
            alt = [alt] if isinstance(alt, str) else alt
            out['alternateName'] = [value['name']] + [a for a in alt if not re.search('[а-яё]', a, re.I)]
        return out
    if isinstance(value, list):
        return [_json_cyr(v, field) for v in value]
    if isinstance(value, str):
        if field in ('url', '@id', 'item'):
            return cyr_url(value)
        if field == 'inLanguage':
            return HREFLANG if value == 'uz' else value
        if field in ('image', 'logo', 'sameAs', '@type', '@context', 'dateModified', 'datePublished', 'target', 'query-input'):
            return value
        return to_cyr(value)
    return value


_mirrored = [lambda path: False]


def set_mirrored(predicate):
    """Which Uzbek paths have a Cyrillic copy (set by build_site.py before pages are made)."""
    _mirrored[0] = predicate


def cyr_path(path: str):
    return PREFIX + path if _mirrored[0](path) else None


def cyr_url(url: str) -> str:
    if url.startswith(BASE + '/'):
        mapped = cyr_path(url[len(BASE):])
        return BASE + mapped if mapped else url
    if url.startswith('/'):
        return cyr_path(url) or url
    return url


_HREF = re.compile(r'(\s(?:href|action)=")([^"]*)(")')


def cyrillic_page(doc: str) -> str:
    """Turn a finished Uzbek Latin page into its Cyrillic copy."""
    latin = re.search(r'<h1><strong>([^<]+)</strong>', doc)
    if latin:  # a name page: «Kirillcha: Шаҳноза» becomes «Лотинча: Shahnoza»
        doc = re.sub(r'<span class="name-kirilcha">Kirillcha: [^<]*</span>',
                     f'<span class="name-kirilcha">Lotincha: <span data-keep>{latin[1]}</span></span>', doc, count=1)
    out = []
    keep_depth = 0
    for i, chunk in enumerate(_TAG.split(doc)):
        if i % 2 == 0:
            out.append(chunk if keep_depth else _html.escape(to_cyr(_html.unescape(chunk)), quote=False))
            continue
        low = chunk[:40].lower()
        if low.startswith('<span data-keep'):
            keep_depth += 1
            out.append(chunk)
            continue
        if keep_depth and low.startswith('</span'):
            keep_depth -= 1
            out.append(chunk)
            continue
        if low.startswith('<script'):
            if 'application/ld+json' in chunk[:60]:
                start = chunk.index('>') + 1
                end = chunk.rindex('</script>')
                data = _json_cyr(json.loads(chunk[start:end]))
                chunk = chunk[:start] + json.dumps(data, ensure_ascii=False).replace('<', '\\u003c') + chunk[end:]
            out.append(chunk)
            continue
        if low.startswith('<style'):
            out.append(chunk)
            continue
        if low.startswith('<html'):
            out.append(chunk.replace('lang="uz"', f'lang="{HREFLANG}"'))
            continue
        if low.startswith('<link rel="alternate"'):
            out.append(chunk)
            continue
        if low.startswith('<link rel="canonical"') or 'property="og:url"' in chunk:
            out.append(re.sub(r'(href|content)="([^"]*)"', lambda m: f'{m[1]}="{cyr_url(m[2])}"', chunk))
            continue
        if low.startswith('<meta') and 'og:locale' in chunk:
            out.append(chunk.replace('uz_UZ', 'uz_UZ@cyrillic'))
            continue
        if low.startswith('<meta') and not re.search(r'(name|property)="(description|og:title|og:description|twitter:title|twitter:description)"', chunk):
            out.append(chunk)
            continue
        if 'data-norewrite' not in chunk:
            chunk = _HREF.sub(lambda m: m[1] + cyr_url(m[2]) + m[3], chunk)
        out.append(_ATTR.sub(lambda m: m[1] + _html.escape(to_cyr(_html.unescape(m[2]))) + m[3], chunk))
    html = ''.join(out)
    # Language menu: the Cyrillic item is the current one here.
    html = html.replace(' aria-current="true"><span data-keep>O‘zbekcha (lotin)', '><span data-keep>O‘zbekcha (lotin)')
    html = html.replace(f'data-lang="{HREFLANG}" data-norewrite>', f'data-lang="{HREFLANG}" data-norewrite aria-current="true">')
    html = html.replace('<span class="lang-current">UZ</span>', '<span class="lang-current">ЎЗ</span>')
    # «Шаҳноза (Шаҳноза)»: the Latin title shows the new spelling in brackets, which is the same in Cyrillic.
    return re.sub(r'(?<![\w])([\wЁёЎўҚқҒғҲҳ]+) \(\1\)', r'\1', html)
