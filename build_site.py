"""Build static SEO pages and an ad-safe preview. Python standard library only."""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
from collections import Counter, defaultdict
from pathlib import Path
from urllib.parse import quote, urlencode

from seo_enrich import NameIndex, changes_in_new, clean_slug, fit_desc, fit_title, keep, mark_keep, strip_keep, to_cyrillic, to_new
import site_i18n as i18n
from i18n_pages import LocalizedPages
from theme_pages import ThemePages
import cyrillic

ROOT = Path(__file__).resolve().parent
BASE = 'https://bolagaism.uz'
# Order of the 2027 alphabet (law O‘RQ-1184): ... G Ğ H ... O Ö P Q R S Ş Ç T ...
ALPHABET = ['A', 'B', 'D', 'E', 'F', 'G', "G'", 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', "O'", 'P', 'Q', 'R', 'S', 'Sh', 'Ch', 'T', 'U', 'V', 'X', 'Y', 'Z']
GROUPS = {'m': ('ogil-bola-ismlari', "O'g'il bolalar ismlari"), 'f': ('qiz-bola-ismlari', 'Qiz bolalar ismlari')}
PAGE_SIZE = 48


def norm(value):
    return re.sub(r"[‘ʻ`’ʼ]", "'", value).strip().lower()


def key(item):
    return item['g'] + ':' + norm(item['l'])


def first_letter(value):
    value = norm(value)
    part = next((p for p in ["o'", "g'", 'sh', 'ch'] if value.startswith(p)), value[:1])
    return part.capitalize()


def letter_slug(letter):
    return letter.lower().replace("'", '-tutuq')


SHARDS = 1024


def name_shard(slug):
    """djb2 hash of an ASCII slug; admin/worker.js uses the same function."""
    h = 5381
    for ch in slug.encode():
        h = (h * 33 + ch) & 0xFFFFFFFF
    return h % SHARDS


def esc(value):
    return html.escape(str(value), quote=True)


def js_json(value):
    return json.dumps(value, ensure_ascii=False).replace('<', '\\u003c')


class Builder(LocalizedPages, ThemePages):
    key_of = staticmethod(lambda item: key(item))
    def __init__(self, production=False, ads='preview', data=None):
        self.production = production
        self.out = ROOT / ('_site-production' if production else '_site')
        self.out.mkdir(exist_ok=True)
        self.previous = json.loads((self.out / '.build-manifest.json').read_text()) if (self.out / '.build-manifest.json').exists() else []
        self.files, self.urls = set(), []
        self.packed = {}
        self.page_hashes = {}  # path → [sha1 of the page, indexed?]; used by seo/indexnow.py
        self.ads_mode = ads
        self.ads = json.loads((ROOT / 'seo/ads.json').read_text(encoding='utf-8'))
        self.source_policy = json.loads((ROOT / 'seo/source-policy.json').read_text(encoding='utf-8'))
        if ads == 'live' and (not production or not self.ads['consent_setup_verified']):
            raise ValueError('Live ads require --production and a verified certified CMP/account setup in seo/ads.json.')
        if ads == 'live':
            blocks = [p.get('block_id') for p in self.ads['placements'].values()]
            if self.ads.get('network') != 'yandex' or any(not s or not re.fullmatch(r'R-A-[A-Za-z0-9_-]+', s) for s in blocks) or len(blocks) != len(set(blocks)):
                raise ValueError('Configure a distinct Yandex RSЯ block ID for every placement before enabling live ads.')
        self.editorial = json.loads((ROOT / 'seo/editorial.json').read_text(encoding='utf-8'))
        self.routes = {}
        used = set()
        for k, entry in self.editorial.items():
            slug = entry['slug']
            if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug) or slug in used:
                raise ValueError(f'Invalid or duplicate permanent slug: {slug}')
            if not entry.get('sources') or not entry.get('reviewed'):
                raise ValueError(f'Editorial entry lacks sources/review date: {k}')
            used.add(slug)
            self.routes[k] = '/ism/' + slug + '/'
        data_path = Path(data) if data else (ROOT / 'names.json' if (ROOT / 'names.json').exists() else ROOT / 'names_data.js')
        raw = data_path.read_text(encoding='utf-8-sig')
        if data_path.suffix == '.js':
            raw = re.sub(r'^window\.ALL_NAMES\s*=\s*', '', raw).rstrip().removesuffix(';')
        self.names = json.loads(raw)
        self.audit = {'input_count': len(self.names), 'duplicates': [], 'empty_meanings': [], 'invalid_records': [], 'editorial_changes': [], 'editorial_additions': []}
        existing_keys = {key(n) for n in self.names if isinstance(n.get('l'), str) and n.get('g') in GROUPS}
        next_id = max(n['id'] for n in self.names) + 1
        for k, entry in self.editorial.items():
            if k not in existing_keys:
                gender, spelling = k.split(':', 1)
                self.names.append({'id': next_id, 'g': gender, 'l': spelling.capitalize(), 'lang': entry['origin'], 'm': entry['meaning']})
                self.audit['editorial_additions'].append(k)
                next_id += 1
        # Checked corrections to meanings and origins; see seo/name_fixes.json.
        fixes = json.loads((ROOT / 'seo/name_fixes.json').read_text(encoding='utf-8'))['fixes']
        for item in self.names:
            if isinstance(item.get('l'), str) and key(item) in fixes:
                item.update({f: v for f, v in fixes[key(item)].items() if f != 'source'})
        # Names added by the editors (prophets, companions, common Muslim names); see seo/added_names.json.
        existing_keys = {key(n) for n in self.names if isinstance(n.get('l'), str) and n.get('g') in GROUPS}
        self.audit['added_names'] = []
        for extra in json.loads((ROOT / 'seo/added_names.json').read_text(encoding='utf-8'))['names']:
            if key(extra) in existing_keys:
                continue
            self.names.append({'id': next_id, 'v': 500, **extra})
            self.audit['added_names'].append(key(extra))
            existing_keys.add(key(extra))
            next_id += 1
        by_key = {}
        for item in self.names:
            if not isinstance(item.get('l'), str) or not item['l'].strip() or item.get('g') not in GROUPS:
                self.audit['invalid_records'].append(item.get('id'))
                continue
            if not item.get('m') or item['m'] == 'Malumot kiritilmagan.':
                self.audit['empty_meanings'].append(item['id'])
            k = key(item)
            if k in by_key:
                self.audit['duplicates'].append({'key': k, 'ids': [by_key[k]['id'], item['id']]})
            else:
                by_key[k] = item
            if k in self.editorial:
                entry = self.editorial[k]
                self.audit['editorial_changes'].append({'key': k, 'before': item.get('m'), 'after': entry['meaning']})
                item['m'], item['lang'] = entry['meaning'], entry['origin']
                if entry.get('k'):
                    item['k'] = entry['k']
            item.pop('v', None)
            if k in self.routes:
                item['url'] = self.routes[k]
        missing = set(self.editorial) - set(by_key)
        if missing or self.audit['invalid_records']:
            raise ValueError(f'Data validation failed: missing editorial keys={missing}, invalid={self.audit["invalid_records"]}')
        # Spelling variants of one name (Hadicha/Xadicha) are merged into one page; see seo/merges.json.
        # «renames» fix a spelling (Lutfullah → Lutfulloh), «removed» drops generator mistakes
        # (Elbekbek → Elbek). Old addresses of all three answer 301 (see the routes below).
        fixes = json.loads((ROOT / 'seo/merges.json').read_text(encoding='utf-8'))
        self.merges = {}
        self.variants = defaultdict(list)
        pairs = []
        for old_key, spelling in fixes.get('renames', {}).items():
            if old_key in by_key and old_key not in self.editorial:
                new_key = old_key[0] + ':' + norm(spelling)
                if new_key not in by_key:
                    by_key[new_key] = {**by_key[old_key], 'l': spelling, 'id': next_id}
                    next_id += 1
                pairs.append((old_key, new_key, True))
        pairs += [(l, w, True) for l, w in fixes['merges'].items()] + [(l, w, False) for l, w in fixes.get('removed', {}).items()]
        for loser, winner, is_variant in pairs:
            if loser in by_key and winner in by_key and loser not in self.editorial:
                self.merges[loser] = (winner, by_key.pop(loser))
                if is_variant:
                    self.variants[winner].append(self.merges[loser][1]['l'])
        for loser, (winner, item) in list(self.merges.items()):  # Begzodbek → Bekzodbek → Bekzod
            while winner in self.merges:
                winner = self.merges[winner][0]
            self.merges[loser] = (winner, item)
        self.audit['merged_variants'] = {l: w for l, (w, _) in self.merges.items()}
        # Template combinations never seen in Uzbek texts stay on the site but out of search
        # engines and catalogue lists; see seo/hidden_names.json.
        self.hidden = set(json.loads((ROOT / 'seo/hidden_names.json').read_text(encoding='utf-8'))['keys']) - set(self.editorial)
        self.unique = sorted(by_key.values(), key=lambda n: norm(n['l']))
        self.by_key = by_key
        # Clean permanent URLs: /ism/abbos/. Earlier builds used /ism/abbos-<hash>/;
        # those paths are kept in self.redirects and answered with 301 by the worker.
        self.redirects = {}
        groups = defaultdict(list)
        for k, item in by_key.items():
            if k not in self.routes:
                groups[clean_slug(item['l'])].append(k)
        taken = set(used)
        for slug in sorted(groups):
            keys = groups[slug]
            # Per gender, the spelling without apostrophes owns the clean slug.
            # A girl's name that shares a slug with a boy's name gets "-qiz".
            keys.sort(key=lambda k: ("'" in k.split(':', 1)[1], k))
            has_boy = any(k[0] == 'm' for k in keys)
            primary = {}
            for k in keys:
                primary.setdefault(k[0], k)
            for k in keys:
                candidate = None
                if primary[k[0]] == k:
                    candidate = slug if k[0] == 'm' or not has_boy else slug + '-qiz'
                    if candidate in taken:
                        candidate = None
                legacy = '/ism/' + (re.sub(r'[^a-z0-9]+', '-', norm(by_key[k]['l'])).strip('-') or 'ism') + '-' + hashlib.sha256(k.encode()).hexdigest()[:12] + '/'
                if candidate:
                    taken.add(candidate)
                    self.routes[k] = '/ism/' + candidate + '/'
                    self.redirects[legacy] = self.routes[k]
                else:
                    self.routes[k] = legacy
        for loser, (winner, item) in self.merges.items():
            target = self.routes[winner]
            legacy = '/ism/' + (re.sub(r'[^a-z0-9]+', '-', norm(item['l'])).strip('-') or 'ism') + '-' + hashlib.sha256(loser.encode()).hexdigest()[:12] + '/'
            self.redirects[legacy] = target
            clean = '/ism/' + clean_slug(item['l']) + '/'
            if clean not in set(self.routes.values()):
                self.redirects[clean] = target
        self.index = NameIndex(self.unique, key, hidden=self.hidden)
        self.lang_routes = {'uz': self.routes}
        for lang in ('ru', 'en'):
            base = i18n.ROUTES[lang]['name']
            self.lang_routes[lang] = {k: base + v[len('/ism/'):] for k, v in self.routes.items()}
            for loser, (winner, item) in self.merges.items():
                clean = base + clean_slug(item['l']) + '/'
                if clean not in set(self.lang_routes[lang].values()):
                    self.redirects[clean] = self.lang_routes[lang][winner]
        self.audit['unique_count'] = len(self.unique)
        self.audit['remaining_editorial_review'] = len(self.unique) - len(self.editorial)
        self.audit['repeated_meanings'] = [{'meaning': m, 'count': c} for m, c in Counter(n.get('m', '') for n in self.unique).items() if c > 1]

    def write(self, path, content):
        target = self.out / path
        if not target.resolve().is_relative_to(self.out.resolve()) or target.is_symlink():
            raise ValueError('Unsafe output path')
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding='utf-8')
        self.files.add(path)

    def href(self, item):
        return self.routes.get(key(item), '/?' + urlencode({'ism': key(item)}))

    def ad(self, placement):
        if self.ads_mode == 'off':
            return ''
        config = self.ads['placements'][placement]
        placeholder = '<div class="ad-placeholder">Reklama joyi<small>Namuna · haqiqiy reklama emas</small></div>' if self.ads_mode == 'preview' else ''
        block_id = f' data-block-id="{esc(config["block_id"])}"' if self.ads_mode == 'live' else ''
        return f'<aside class="ad-placement" aria-label="Reklama" data-placement="{placement}"{block_id}><span class="ad-label">Reklama</span><div class="ad-space {config["size"]}">{placeholder}</div></aside>'

    def adsense_head(self, lang):
        """AdSense: the account tag on every page (site verification), the ad code only on pages in a
        supported language. Uzbek is not supported, so Uzbek Latin and Cyrillic pages carry no Google
        ad code (Google Publisher Policies: unsupported languages); they keep Yandex RSYA."""
        config = self.ads.get('adsense') or {}
        client = config.get('client')
        if not (client and self.production):
            return ''
        tag = f'<meta name="google-adsense-account" content="{esc(client)}">'
        if lang in config.get('languages', []):
            tag += f'<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={esc(client)}" crossorigin="anonymous"></script>'
        return tag

    def head(self, title, description, path, noindex=False, crumbs=None, main_entity=None, modified=None, extra_schema=None, lang='uz', alternates=None):
        noindex = noindex or not self.production
        schema = [{'@context': 'https://schema.org', '@type': 'WebPage', 'name': title, 'description': description, 'url': BASE + path, 'inLanguage': lang, 'isPartOf': {'@type': 'WebSite', 'name': 'Bolagaism.uz', 'url': BASE + '/'}}]
        if main_entity:
            schema[0]['mainEntity'] = main_entity
        if modified:
            schema[0]['dateModified'] = modified
        if crumbs:
            schema.append({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': label, 'item': BASE + url} for i, (label, url) in enumerate(crumbs)]})
        schema += extra_schema or []
        hreflang = ''
        if alternates and 'uz' in alternates and cyrillic.cyr_path(alternates['uz']):
            alternates = {**alternates, cyrillic.HREFLANG: cyrillic.cyr_path(alternates['uz'])}
        if alternates and not noindex:
            hreflang = ''.join(f'<link rel="alternate" hreflang="{l}" href="{BASE}{esc(u)}">' for l, u in alternates.items()) + (f'<link rel="alternate" hreflang="x-default" href="{BASE}{esc(alternates["uz"])}">' if 'uz' in alternates else '')
        # A reader who chose the new alphabet: hide the page for a moment until page.js has converted it.
        script_pref = ('<script>try{if(document.documentElement.lang==="uz"&&localStorage.getItem("bolaga_script")==="new"){document.documentElement.classList.add("script-new","script-pending");setTimeout(function(){document.documentElement.classList.remove("script-pending")},1500)}}catch(e){}</script>'
                       '<style>html.script-pending body{visibility:hidden}</style>') if lang == 'uz' else ''
        return f'''<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">{script_pref}
<title>{esc(title)}</title><meta name="description" content="{esc(description)}">
<meta name="robots" content="{'noindex, follow' if noindex else 'index, follow'}">
<link rel="canonical" href="{BASE}{esc(path)}">{hreflang}<meta property="og:locale" content="{i18n.LOCALE[lang]}"><link rel="icon" href="/favicon.ico" type="image/x-icon"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:type" content="website"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(description)}"><meta property="og:url" content="{BASE}{esc(path)}"><meta property="og:image" content="{BASE}/social-card.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Bolagaism.uz — O'zbek ismlari"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/style.css"><link rel="stylesheet" href="/seo.css"><link rel="stylesheet" href="/design.css">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@600;700&amp;family=Nunito:wght@400;600;700;800&amp;display=swap" rel="stylesheet">
<script type="application/ld+json">{js_json(schema)}</script>
{('<script src="https://yandex.ru/ads/system/context.js" async></script><script data-page-id="' + esc(self.ads['autoplacement']['page_id']) + '" src="https://yandex.ru/ads/system/ap-loader.js" async></script>' if self.production and self.ads.get('autoplacement', {}).get('enabled') else '')}
{self.adsense_head(lang)}<script async src="https://www.googletagmanager.com/gtag/js?id=G-WMMETC5LY8"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){{dataLayer.push(arguments)}}gtag('js',new Date());gtag('config','G-WMMETC5LY8');</script>
<script>(function(m,e,t,r,i,k,a){{m[i]=m[i]||function(){{(m[i].a=m[i].a||[]).push(arguments)}};m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;k.src=r;a.parentNode.insertBefore(k,a)}})(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');ym(112365590,'init',{{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true}});</script>'''

    def page(self, path, title, description, body, crumbs=None, gender='', noindex=False, modified=None, main_entity=None, extra_schema=None, lang='uz', alternates=None, switch=None):
        cyr = cyrillic.cyr_path(path) if lang == 'uz' and not noindex else None
        if cyr:
            alternates = dict(alternates or {'uz': path})
        head = self.head(title, description, path, noindex, crumbs, main_entity, modified, extra_schema, lang, alternates)
        if lang != 'uz' and not path.startswith(('/ru/stati/', '/en/articles/')):
            body += '<section class="article-teasers" hidden></section>'  # filled by the worker with articles in this language
        if lang == 'uz' and path != '/maqolalar/' and not path.startswith('/maqolalar/'):
            body += '<section class="video-carousel article-carousel article-teasers" aria-label="Foydali maqolalar"><div class="video-carousel-head"><div><span class="eyebrow">Foydali maqolalar</span></div><div class="video-carousel-controls"><button type="button" class="video-scroll" data-article-scroll="prev" aria-label="Oldingi maqolalar">←</button><button type="button" class="video-scroll" data-article-scroll="next" aria-label="Keyingi maqolalar">→</button></div></div><div class="video-track article-track" data-article-track><article class="video-card article-card"><a class="video-thumb article-thumb" href="/maqolalar/ism-tanlash/" aria-label="Farzandga ism tanlash"><span class="article-placeholder" aria-hidden="true">📖</span></a><h3><a href="/maqolalar/ism-tanlash/">Farzandga ism tanlash</a></h3><p>Ism ma’nosi, talaffuzi va yozilishini solishtirish bo‘yicha amaliy yo‘riqnoma.</p></article></div></section>'
        breadcrumb = '<nav class="breadcrumbs" aria-label="Sahifa yo‘li">' + ' <span aria-hidden="true">›</span> '.join(f'<a href="{esc(url)}">{esc(label)}</a>' if i < len(crumbs) - 1 else f'<span aria-current="page">{esc(label)}</span>' for i, (label, url) in enumerate(crumbs)) + '</nav>' if crumbs else ''
        banner = '<div class="preview-banner">Ko‘rib chiqish uchun namuna · reklama joylari ko‘rsatilgan</div>' if not self.production else ''
        R = i18n.ROUTES[lang]
        switch = switch or alternates or {}
        search_nav, fav_nav = ('Qidiruv', 'Tanlangan ismlar') if lang == 'uz' else (i18n.UI[lang]['search_nav'], i18n.UI[lang]['fav_nav'])
        # One compact menu for language and script. Pages are served in the current Latin
        # alphabet (what people type in search); «yangi alifbo» is a reading preference that
        # page.js applies in the browser and remembers.
        menu_label = {'uz': 'Til va yozuv', 'ru': 'Язык', 'en': 'Language'}[lang]
        options = [('uz', 'old', 'O‘zbekcha (lotin)'), ('uz', 'new', 'Özbekça (yangi alifbo)'), (cyrillic.HREFLANG, '', 'Ўзбекча (кирилл)'), ('ru', '', 'Русский'), ('en', '', 'English')]
        uz_target = switch.get('uz') or '/'
        targets = {**{l: switch.get(l) or i18n.ROUTES[l]['home'] for l in i18n.LANGS}, cyrillic.HREFLANG: cyrillic.cyr_path(uz_target) or cyrillic.cyr_path('/') or '/'}
        items = ''.join(
            f'<a href="{esc(targets[l])}" hreflang="{l}" lang="{l}" data-lang="{l}" data-norewrite' + (f' data-script="{sc}"' if sc else '')
            + (' aria-current="true"' if l == lang and sc != 'new' else '') + f'><span data-keep>{esc(text)}</span></a>' for l, sc, text in options)
        switcher = (f'<details class="lang-menu"><summary class="nav-pill" aria-label="{menu_label}"><span aria-hidden="true">🌐</span> <span class="lang-current">{i18n.LABEL[lang]}</span></summary>'
                    f'<div class="lang-menu-list" role="menu">{items}</div></details>')
        if lang == 'uz':
            footer = '''<footer class="site-footer"><div class="container"><strong>Bolagaism.uz</strong><p>Farzandingiz uchun ma'noli ism tanlang.</p><nav class="footer-links"><a href="/ogil-bola-ismlari/">O'g'il bolalar</a><a href="/qiz-bola-ismlari/">Qiz bolalar</a><a href="/mavzuli-ismlar/">Mavzuli ismlar</a><a href="/maqolalar/">Maqolalar</a><a href="/video/">Video</a><a href="/manbalar/">Manbalar</a><a href="/about.html">Biz haqimizda</a><a href="/contact.html">Bog'lanish</a><a href="/privacy.html">Maxfiylik siyosati</a><a href="/terms.html">Foydalanish shartlari</a></nav><p class="footer-source">«O'zbek ismlari ma'nosi» — Begmatov E.A. O'zbekiston Milliy Ensiklopediyasi. Davlat ilmiy nashriyoti, 2007. Formulirovkalar Bolagaism.uz tahririyati tomonidan qayta bayon qilingan.</p><p>© 2026 Bolagaism.uz</p></div></footer>'''
        else:
            U = i18n.UI[lang]
            footer = f'<footer class="site-footer"><div class="container"><strong>Bolagaism.uz</strong><p>{esc(U["footer_tag"])}</p><nav class="footer-links"><a href="{R["m"]}">{esc(U["group_m"])}</a><a href="{R["f"]}">{esc(U["group_f"])}</a><a href="{R["search"]}">{esc(U["search_nav"])}</a><a href="{R["fav"]}">{esc(U["fav_nav"])}</a><a href="{"/ru/podborki-imen/" if lang == "ru" else "/en/name-lists/"}">{"Подборки имён" if lang == "ru" else "Name lists"}</a><a href="{"/ru/stati/" if lang == "ru" else "/en/articles/"}">{"Статьи" if lang == "ru" else "Articles"}</a><a href="{"/ru/video/" if lang == "ru" else "/en/videos/"}">{"Видео" if lang == "ru" else "Videos"}</a><a href="/privacy.html">Privacy</a><a href="/contact.html">Contact</a></nav><p class="footer-source">{esc(U["footer_source"])}</p><p>© 2026 Bolagaism.uz</p></div></footer>'
        doc = f'''<!doctype html><html lang="{lang}"><head>{head}</head><body class="gender-{gender}">
<a class="skip-link" href="#main">{ {'uz': "Asosiy matnga o'tish", 'ru': 'Перейти к содержанию', 'en': 'Skip to content'}[lang] }</a>{banner}
<header class="sticky-header"><div class="header-container"><div class="brand-row"><a class="brand-logo" href="{R["home"]}"><span class="logo-icon">🍼</span><span class="logo-text">BolagaIsm<span class="logo-tld">.uz</span></span></a><nav class="nav-actions" aria-label="Asosiy"><a class="nav-pill icon-nav" href="{R["search"]}" aria-label="{search_nav}" title="{search_nav}">🔍</a><a class="nav-pill favorite-nav" href="{R["fav"]}" aria-label="{fav_nav}"><span aria-hidden="true">❤️</span> <span data-fav-count>0</span></a>{switcher}</nav></div></div></header>
<main id="main" class="page-shell">{breadcrumb}{body}</main>
{footer}
<script src="/page.js" defer></script><script src="/ads-config.js"></script><script src="/ads.js" defer></script></body></html>'''
        doc = mark_keep(doc) if lang == 'uz' else strip_keep(doc)
        packed = re.fullmatch(r'/(ru|en)/(?:imya|name)/([a-z0-9-]+)/', path)
        if packed and self.production:
            # Cloudflare's free plan allows 20,000 static files per deploy, so Russian/English
            # name pages are bundled into shards and served by the worker (see admin/worker.js).
            self.packed.setdefault((packed[1], name_shard(packed[2])), []).append((path, doc))
        else:
            filename = path.lstrip('/') + 'index.html' if path.endswith('/') else path.lstrip('/')
            self.write(filename, doc)
        self.page_hashes[path] = [hashlib.sha1(doc.encode('utf-8')).hexdigest()[:16], not noindex]
        if cyr:
            cdoc = cyrillic.cyrillic_page(doc)
            if path.startswith('/ism/'):
                self.packed.setdefault(('kr', name_shard(path.split('/')[2])), []).append((cyr, cdoc))  # served by the worker
            else:
                self.write(cyr.lstrip('/') + 'index.html', cdoc)
            self.urls.append((cyr, modified, cyrillic.HREFLANG))
            self.page_hashes[cyr] = [hashlib.sha1(cdoc.encode('utf-8')).hexdigest()[:16], True]
        if not noindex:
            self.urls.append((path, modified, lang))

    def tile(self, item):
        return f'<a class="catalog-name concept-name {item["g"]}" href="{esc(self.href(item))}"><span class="name-initial" aria-hidden="true">{esc(item["l"][0])}</span><h2>{esc(item["l"])}</h2><p>{esc(item.get("m", ""))}</p><small>{esc(item.get("lang", ""))}</small><span class="read-more">Ism haqida batafsil →</span></a>'

    def search_form(self):
        return '<form class="concept-search" action="/qidiruv/"><span aria-hidden="true">🔍</span><input aria-label="Ism qidirish" name="q" placeholder="Masalan: Muhammad" type="search" required><button>Qidirish</button></form>'

    def alphabet(self, gender, selected=None):
        slug = GROUPS[gender][0]
        letters = {first_letter(n['l']) for n in self.unique if n['g'] == gender}
        return '<nav class="alphabet-links" aria-label="Alifbo">' + ''.join(f'<a href="/{slug}/{letter_slug(l)}/"' + (' aria-current="page"' if l == selected else '') + f'>{esc(l)}</a>' for l in ALPHABET if l in letters) + '</nav>'

    def catalogs(self):
        for gender, (slug, label) in GROUPS.items():
            group = [n for n in self.unique if n['g'] == gender and key(n) not in self.hidden]
            body = f'<section class="catalog-top"><span class="eyebrow">Ismlar katalogi</span><h1>{esc(label)}</h1><p>{len(group):,} ta ism: ma’nosi va kelib chiqishini solishtiring. Harfni tanlang yoki qidiruvdan foydalaning.</p>{self.alphabet(gender)}</section>' + self.search_form()
            featured = [n for n in group if key(n) in self.editorial]
            body += '<section><h2>Ko‘nglingizga yaqin ismni toping</h2><div class="concept-names">' + ''.join(self.tile(n) for n in featured) + '</div></section>' + (ROOT / 'seo/guide.html').read_text(encoding='utf-8')
            self.page('/' + slug + '/', label + ' va ma’nolari | Bolagaism.uz', fit_desc([label + ': alifbo bo‘yicha katalog.', 'Har bir ismning ma’nosi, kelib chiqishi va yozilishi, o‘xshash ismlar va qidiruv.', 'Farzandingizga ma’noli ism tanlang.']), body, [('Bosh sahifa', '/'), (label, '/' + slug + '/')], gender, alternates={l: i18n.ROUTES[l][gender] for l in i18n.LANGS})
            buckets = defaultdict(list)
            for item in group:
                buckets[first_letter(item['l'])].append(item)
            for letter, items in buckets.items():
                pages = (len(items) + PAGE_SIZE - 1) // PAGE_SIZE
                root = f'/{slug}/{letter_slug(letter)}/'
                for page in range(1, pages + 1):
                    path = root if page == 1 else root + f'sahifa/{page}/'
                    title = f'{letter} harfi bilan boshlanuvchi {label.lower()}'
                    body = f'<h1>{esc(title)}</h1><p>{len(items)} ta ism · {page}/{pages}-sahifa</p>{self.alphabet(gender, letter)}<div class="name-list">'
                    visible = items[(page - 1) * PAGE_SIZE:page * PAGE_SIZE]
                    for i, item in enumerate(visible, 1):
                        body += self.tile(item)
                        if i == 12 and len(visible) >= 18:
                            body += self.ad('catalog_after_12')
                        if i == 36 and len(visible) >= 44:
                            body += self.ad('catalog_after_36')
                    body += '</div><nav class="pagination" aria-label="Sahifalar">'
                    for p in range(1, pages + 1):
                        url = root if p == 1 else root + f'sahifa/{p}/'
                        body += f'<span aria-current="page">{p}</span>' if p == page else f'<a href="{url}">{p}</a>'
                    body += '</nav>'
                    short = f'{letter} harfi bilan {label.lower()}'
                    sfx = f', {page}-sahifa' if page > 1 else ''
                    # Search Console: people type «s harfiga ismlar ogil bola», so the title uses «harfiga».
                    lab = label.lower().replace('bolalar', 'bola')
                    meta_title = fit_title(f'{letter} harfiga {lab}: {len(items)} ta ism{sfx} | Bolagaism.uz', f'{letter} harfiga {lab}: {len(items)} ta ism{sfx}',
                                           f'{short}{sfx} | Bolagaism.uz', f'{short}{sfx}', f'{letter} harfi: {label.lower()}{sfx}')
                    meta_desc = fit_desc([f'{title}: {len(items)} ta ism ma’nosi va kelib chiqishi.', (f'{page}-sahifa: ' if page > 1 else '') + ', '.join(n['l'] for n in visible[:6]) + ' va boshqalar.'], ['Bolagaism.uz — o‘zbek ismlari katalogi.'])
                    self.page(path, meta_title, meta_desc, body, [('Bosh sahifa', '/'), (label, '/' + slug + '/'), (letter + (f' · {page}' if page > 1 else ''), path)], gender, alternates={'uz': path, 'en': path.replace('/' + slug + '/', i18n.ROUTES['en'][gender], 1).replace('/sahifa/', '/page/')}, switch={'uz': path, 'en': path.replace('/' + slug + '/', i18n.ROUTES['en'][gender], 1).replace('/sahifa/', '/page/'), 'ru': i18n.ROUTES['ru'][gender]})

    def name_link(self, item, label=None):
        return f'<a href="{esc(self.href(item))}">{esc(label or item["l"])}</a>'

    def name_pages(self):
        for k, item in self.by_key.items():
            entry = self.editorial.get(k, {'meaning': item.get('m') or 'Ma’no hali kiritilmagan.', 'origin': item.get('lang') or 'Aniqlanmagan', 'note': '', 'variants': '', 'reviewed': None})
            item = self.by_key[k]
            path = self.routes[k]
            slug, group = GROUPS[item['g']]
            name = item['l']
            gender_label = "O‘g‘il bola" if item['g'] == 'm' else 'Qiz bola'
            cyrillic = entry.get('k') or to_cyrillic(name)
            share = 'https://t.me/share/url?' + urlencode({'url': BASE + path, 'text': f'{name} — {entry["meaning"]}'})
            metadata = f'<dl class="detail-facts"><div class="detail-fact fact-gender"><dt>Jinsi</dt><dd>{gender_label}</dd></div><div class="detail-fact fact-origin"><dt>Kelib chiqishi</dt><dd>{esc(entry["origin"])}</dd></div></dl>'
            metadata += f'<span class="name-kirilcha">Kirillcha: {esc(cyrillic)}</span>'
            changed = changes_in_new(name)
            sections = []
            # Readers from Google read one meaning and leave (52 s, 1.7 pages): offer the next step
            # right under the meaning: similar names and the lists this name belongs to.
            parts_pre = self.index.composition(item)
            quick = []  # one per family and not a compound of this name (Umar → not Nurumar, Mirumar)
            for n in self.index.related(item, exclude=[], family=norm(parts_pre[0]['l']) if parts_pre else None):
                a = norm(n['l'])
                if norm(name) in a or any(norm(q['l']) in a or a in norm(q['l']) for q in quick):
                    continue
                quick.append(n)
            quick = quick[:5]
            lists = self.theme_membership().get(k, [])[:2]
            if quick or lists:
                html = '<section class="name-next"><h2>Yana ko‘ring</h2>'
                if quick:
                    html += '<p class="name-chips"><span>Ma’nosi o‘xshash:</span> ' + ' '.join(self.name_link(n) for n in quick) + '</p>'
                if lists:
                    html += '<p class="name-chips"><span>Ro‘yxatlarda:</span> ' + ' '.join(f'<a href="{p}">{esc(t)}</a>' for t, p in lists) + '</p>'
                sections.append(html + '</section>')
            if entry['note']:
                sections.append(f'<section><h2>Kelib chiqishi</h2><p>{esc(entry["note"])}</p></section>')
            variants = entry['variants'] or (', '.join(self.variants[k]) + ' shaklida ham yoziladi.' if self.variants.get(k) else '')
            if variants:
                sections.append(f'<section><h2>Yozilish variantlari</h2><p>{esc(variants)}</p></section>')
            parts = self.index.composition(item)
            derived = self.index.derived(item)
            if parts:
                head, tail_item, tail = parts
                tail_html = self.name_link(tail_item, tail_item['l']) if tail_item else esc(tail)
                sections.append(f'<section class="name-parts"><h2>Ism tarkibi</h2><p><strong>{esc(name)}</strong> ismi ikki qismdan tuzilgan: {self.name_link(head)} + {tail_html}. Har bir qismning ma’nosini alohida sahifada ko‘rishingiz mumkin.</p></section>')
            body = f'''<article class="concept-detail"><div class="detail-banner"><span class="name-initial" aria-hidden="true">{esc(name[0])}</span><h1><strong>{esc(name)}</strong> ismining ma’nosi</h1>{metadata}</div><div class="detail-content"><p class="meaning-caption">Ma’nosi</p><p class="meaning-lead">{esc(entry['meaning'])}</p>
<div class="detail-sections">{''.join(sections)}</div>
<div class="action-row action-row-bottom"><button data-save-name="{esc(k)}" data-name-label="{esc(name)}" aria-pressed="false">♡ Tanlanganlarga qo'shish</button><a class="primary" href="{esc(share)}" target="_blank" rel="noopener">Telegramda ulashish</a></div><div class="status-message" role="status" data-save-status></div></div></article>'''
            body += self.ad('name_after_sources')
            if derived:
                body += f'<section class="name-derived"><h2>{esc(name)} ismidan yasalgan ismlar</h2><p class="name-chips">' + ' '.join(self.name_link(n) for n in derived) + '</p></section>'
            related = self.index.related(item, exclude=[key(n) for n in derived], family=norm(parts[0]['l']) if parts else None)
            if len(related) < 4:
                related += [self.by_key[r] for r in self.editorial if self.by_key[r]['g'] == item['g'] and r != k and self.by_key[r] not in related][:4 - len(related)]
            body += '<section class="name-related"><h2>Ma’nosi o‘xshash ismlar</h2><div class="related-grid">' + ''.join(self.tile(n) for n in related) + '</div></section>'
            faq = [
                (f'{name} ismining ma’nosi nima?', f'{name} — {entry["meaning"]}'),
                (f'{name} ismi qaysi tildan kelib chiqqan?', f'{name} ismining kelib chiqishi: {entry["origin"]}.'),
                (f'{name} ismi kirillchada qanday yoziladi?', f'Kirill yozuvida: {cyrillic}.'),
                (f'{name} ismi kimga qo‘yiladi?', f'{name} — {gender_label.lower()}larga qo‘yiladigan ism.'),
            ] + ([(f'{name} ismi yangi alifboda qanday yoziladi?', f'2027-yil 22-apreldan kuchga kiradigan yangi lotin alifbosida {keep(to_new(name))} deb yoziladi. Hozirgi yozuvda: {keep(name)}.')] if changed else [])
            body += '<section class="name-faq"><h2>Ko‘p so‘raladigan savollar</h2>' + ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in faq) + '</section>'
            body += f'<p><a href="/{slug}/{letter_slug(first_letter(name))}/">{esc(first_letter(name))} harfi bilan boshlanuvchi boshqa ismlar →</a></p>'
            entity = {'@type': 'DefinedTerm', 'name': name, 'alternateName': [to_new(name), cyrillic] if changed else cyrillic, 'description': entry['meaning'], 'inDefinedTermSet': {'@type': 'DefinedTermSet', 'name': 'Bolagaism.uz ismlar katalogi', 'url': BASE + '/' + slug + '/'}}
            faq_schema = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}
            indexed = k in self.editorial or (self.source_policy.get('global_source_applies', False) and k not in self.hidden)
            description = fit_desc([f'{name} ismining ma’nosi: {entry["meaning"]}'] + ([f'Yangi alifboda: {to_new(name)}.'] if changed else []) + [f'Kelib chiqishi: {entry["origin"]}.', f'Kirillcha: {cyrillic}.', 'O‘xshash ismlar va savollarga javoblar.'],
                                   ['Bolagaism.uz — o‘zbek ismlari katalogi.', 'Farzandingizga ma’noli ism tanlang.'])
            # The meaning itself in the title: name pages at positions 6–9 got impressions but no clicks
            # with a generic «… ismining ma’nosi va kelib chiqishi».
            gist = re.split(r'[;:.(]| va ', entry['meaning'])[0].strip().rstrip(',')
            gist = gist[:1].lower() + gist[1:] if gist[:2] != gist[:2].upper() else gist
            title = fit_title(*([f'{name} ismining ma’nosi: {gist} | Bolagaism.uz', f'{name} ismining ma’nosi: {gist}', f'{name} ismi ma’nosi: {gist}'] if 3 <= len(gist) <= 40 else []),
                              *([f'{name} ({to_new(name)}) ismining ma’nosi | Bolagaism.uz', f'{name} ({to_new(name)}) ismi ma’nosi | Bolagaism.uz'] if changed else []), f'{name} ismining ma’nosi va kelib chiqishi | Bolagaism.uz', f'{name} ismining ma’nosi | Bolagaism.uz', f'{name} ismi ma’nosi | Bolagaism.uz', f'{name} ismi | Bolagaism.uz')
            self.page(path, title, description, body, [('Bosh sahifa', '/'), (group, '/' + slug + '/'), (name, path)], item['g'], noindex=not indexed, modified=entry.get('reviewed'), main_entity=entity, extra_schema=[faq_schema], alternates=self.name_alternates(k))

    def support_pages(self):
        self.page('/qidiruv/', 'Ism qidirish | Bolagaism.uz', 'Ismlar katalogidan qidiring.', '<h1>Ism qidirish</h1><form class="search-panel" action="/qidiruv/"><label for="name-search">Ismni yozing</label><input id="name-search" name="q" type="search" autocomplete="off" placeholder="Masalan: Muhammad" aria-describedby="search-status"><div class="search-filters"><label>Jinsi <select id="filter-gender" name="gender"><option value="">Barchasi</option><option value="m">O‘g‘il bola</option><option value="f">Qiz bola</option></select></label><button type="reset" class="nav-pill">Tozalash</button></div><noscript><p>Qidiruv uchun JavaScript kerak. <a href="/ogil-bola-ismlari/">Alifbo katalogidan foydalaning</a>.</p></noscript></form><p class="search-status" id="search-status" role="status"></p><div id="search-results" class="name-list"></div><button class="nav-pill" id="search-more" hidden>Yana 50 ta</button>', noindex=True, switch={l: i18n.ROUTES[l]['search'] for l in i18n.LANGS})
        self.page('/tanlangan/', 'Tanlangan ismlar | Bolagaism.uz', 'Saqlangan ismlar ro‘yxati.', '<h1>Tanlangan ismlar</h1><p>Tanlangan ismlar shu brauzerda saqlanadi. Brauzer ma’lumotlari tozalansa, ro‘yxat o‘chadi.</p><p id="favorite-status" role="status"></p><div id="favorite-results" class="name-list"></div><noscript><p>Tanlangan ismlarni ko‘rish uchun JavaScript kerak.</p></noscript>', noindex=True, switch={l: i18n.ROUTES[l]['fav'] for l in i18n.LANGS})
        self.page('/maqolalar/', 'Foydali maqolalar | Bolagaism.uz', 'Ism tanlash va o‘zbek ismlari haqida foydali maqolalar: ma’no, talaffuz va yozilishni solishtirish bo‘yicha ota-onalar uchun maslahatlar.', '<section class="paper readable"><span class="eyebrow">Foydali maqolalar</span><h1>Ism tanlash bo‘yicha maqolalar</h1><p>Farzandingiz uchun ism tanlashda yordam beradigan tavsiyalar va tushuntirishlar.</p><div class="related-grid"><a class="catalog-tile" href="/maqolalar/ism-tanlash/"><strong>Farzandga ism tanlash</strong><span>Ism ma’nosi, talaffuzi va yozilishini solishtirish bo‘yicha amaliy yo‘riqnoma.</span></a></div></section>', [('Bosh sahifa', '/'), ('Maqolalar', '/maqolalar/')])
        self.page('/404.html', 'Sahifa topilmadi | Bolagaism.uz', 'Sahifa topilmadi.', '<div class="paper"><span class="eyebrow">404</span><h1>Sahifa topilmadi</h1><p>Manzil o‘zgargan yoki xato yozilgan bo‘lishi mumkin.</p><div class="action-row"><a class="primary" href="/qidiruv/">Ism qidirish</a><a href="/">Bosh sahifa</a></div></div>', noindex=True)
        body = '''<article class="paper readable"><h1>Ismlar ma’nosi: manbalar va tekshirish</h1><p>Bolagaism.uz ismlarni tanlash va ularning ma’nosini solishtirish uchun yaratilgan. Katalogdagi o‘zbek ismlari ma’no va kelib chiqish bo‘yicha «O'zbek ismlari ma'nosi» — Begmatov E.A. O'zbekiston Milliy Ensiklopediyasi. Davlat ilmiy nashriyoti, 2007 nashridan ma’lumotnoma asosi sifatida foydalanadi.</p><h2>Ma’lumotlar qanday tayyorlanadi?</h2><p>Kitobdagi ma’nolar sayt uchun qisqa va tushunarli o‘zbekcha shaklda qayta bayon qilinadi; matn so‘zma-so‘z ko‘chirilmaydi. Ism sahifalarining pastida umumiy bibliografik manba kichik yozuvda ko‘rsatiladi. Ayrim tahririy sahifalarda qo‘shimcha ochiq manbalar bilan solishtirish ham berilgan.</p><h2>Izoh qanday tayyorlanadi?</h2><p>Ma’no, kelib chiqishi va yozilish variantlari alohida ko‘rsatiladi. Bahsli etimologiya taxmin sifatida bayon qilinadi. Ismdan kelib chiqib bolaning fe’l-atvori yoki kelajagi haqida xulosa qilinmaydi.</p><h2>Tuzatish yuborish</h2><p>Xato ko‘rsangiz, ismni, taklif etilgan tuzatishni va manba havolasini <a href="/contact.html">aloqa sahifasi orqali</a> yuboring.</p></article>'''
        self.page('/manbalar/', 'Manbalar va tekshirish usuli | Bolagaism.uz', 'Ismlar izohining manbalari: Begmatov E.A. «O‘zbek ismlari ma’nosi» (2007), ma’lumotlarni tekshirish usuli va xato haqida xabar berish tartibi.', body, [('Bosh sahifa', '/'), ('Manbalar', '/manbalar/')])
        body = '''<article class="paper readable"><span class="eyebrow">Ota-onalar uchun</span><h1>Farzandingizga ism tanlash</h1><p>Ism tanlashda oilangiz uchun muhim bo‘lgan ma’no, qulay talaffuz va yozilishni birgalikda ko‘rib chiqing. Quyidagi oddiy tartib variantlarni solishtirishga yordam beradi.</p><section><h2>Avval kichik ro‘yxat tuzing</h2><p>Bir necha yoqqan ismni tanlanganlarga qo‘shing. Har birining ma’nosini o‘qing va sizga aynan nimasi yoqqanini yozib qo‘ying. Ma’nosi muhim bo‘lsa, uning manbasi borligini ham tekshiring.</p></section><section><h2>Familiya bilan birga ayting</h2><p>Ismni familiya bilan ovoz chiqarib aytib ko‘ring. Kundalik murojaatda talaffuzi sizga qulaymi? Oila a’zolari uni qanday qisqartirishini ham muhokama qilishingiz mumkin.</p></section>'''
        body += self.ad('article_after_section')
        body += '''<section><h2>Yozilish variantlarini solishtiring</h2><p>Lotin va kirill yozuvida ishlatadigan shaklingizni oldindan kelishib oling. Bir ism turli tillarda turlicha yozilishi mumkin; o‘xshash yozilgan barcha ismlar bir xil ma’noni anglatmaydi.</p></section><section><h2>Tanlovni birgalikda muhokama qiling</h2><p>Yoqtirgan ismingiz sahifasini Telegram orqali yaqinlaringizga yuborishingiz mumkin. Tanlanganlar shu brauzerda saqlanadi, shuning uchun yakuniy ro‘yxatingizni alohida yozib qo‘yish foydali.</p></section><div class="action-row"><a href="/ogil-bola-ismlari/">O'g'il bolalar ismlari</a><a href="/qiz-bola-ismlari/">Qiz bolalar ismlari</a></div></article>'''
        self.page('/maqolalar/ism-tanlash/', 'Farzandga ism tanlash: amaliy yo‘riqnoma | Bolagaism.uz', 'Farzandga ism tanlash: ma’no, talaffuz va yozilishni solishtirish, familiya bilan uyg‘unligini tekshirish va oila bilan kelishish bo‘yicha yo‘riqnoma.', body, [('Bosh sahifa', '/'), ('Ism tanlash', '/maqolalar/ism-tanlash/')])

    def home(self):
        self.legacy_home()
        featured = ''.join(self.tile(self.by_key[k]) for k in self.editorial)
        body = (ROOT / 'seo/home-intro.html').read_text(encoding='utf-8') + self.search_form()
        body += '<section><div class="section-heading-concept"><div><h2>Ko‘nglingizga yaqin ismni toping</h2><p>Har bir ism ortida o‘ziga xos ma’no bor.</p></div><a href="/tanlangan/">♡ Tanlanganlar</a></div><div class="concept-names">' + featured + '</div></section>' + self.theme_nav('uz')
        body += self.ad('home_after_guide') + (ROOT / 'seo/guide.html').read_text(encoding='utf-8')
        body += '<script>if(location.search){const p=new URLSearchParams(location.search);if(p.has("ism")||p.has("jins")){location.replace("/legacy/"+location.search)}else if(p.has("q")){location.replace("/qidiruv/"+location.search)}}</script>'
        self.page('/', "O'zbek ismlari ma’nosi va kelib chiqishi | Bolagaism.uz", '11 700 dan ortiq o‘zbek ismlarining ma’nosi va kelib chiqishi: o‘g‘il va qiz bolalar ismlari, alifbo katalogi, qidiruv va tanlanganlar. Ma’noli ism tanlang.', body, alternates={l: i18n.ROUTES[l]['home'] for l in i18n.LANGS})

    def legacy_home(self):
        source = (ROOT / 'index.html').read_text(encoding='utf-8')
        # Keep the original wizard and its styling, replacing only metadata and ad locations.
        source = re.sub(r'<head>[\s\S]*?</head>', '<head>' + self.head("O'zbek ismlari ma’nosi va kelib chiqishi | Bolagaism.uz", 'Farzandingiz uchun ism tanlang: o‘g‘il va qiz bolalar ismlari, ma’nolari, alifbo katalogi va manbalar.', '/') + '</head>', source, count=1)
        source = re.sub(r'<div class="ad-container">[\s\S]*?</div>', '', source)
        intro = '''<div class="welcome-card welcome-intro"><div class="baby-illustration">👶✨</div><h1 class="welcome-title">Farzandingiz uchun eng chiroyli va ma'noli ismni tanlang</h1><p class="welcome-desc">O'zbek xalq ismlarining to'liq ma'nosi, kelib chiqishi va izohi.</p></div>'''
        source = re.sub(r'<section class="wizard-step" id="stepWelcome">[\s\S]*?</section>', '', source, count=1)
        source = source.replace('<section class="wizard-step" id="stepGender" style="display: none;">', '<section class="wizard-step" id="stepGender" style="display: none;">' + intro, 1)
        source = re.sub(r'<div class="step-card">\s*<h2 class="step-title">Farzandingiz jinsini tanlang</h2>\s*<p class="step-desc">Tanlovingizga ko\'ra mos ismlar saralab beriladi</p>', '<div class="step-card">', source, count=1)
        tiles = ''
        featured = ''.join(self.tile(self.by_key[k]) for k in self.editorial)
        extra = f'<section class="home-seo paper"><h2>Ismlar bilan tanishishni boshlang</h2><p>Ma’nosi va kelib chiqishini ko‘rib chiqing, sizga yoqqan variantlarni solishtiring.</p><div class="related-grid">{featured}</div><h2>Ism tanlash bo‘yicha yo‘riqnoma</h2><p>Ma’nosi, talaffuzi va yozilishini solishtiring. Yoqtirgan variantlaringizni saqlang va yaqinlaringiz bilan muhokama qiling.</p><p><a href="/maqolalar/ism-tanlash/">Foydali maslahatlarni o‘qish →</a></p></section>{self.ad("home_after_guide")}'
        source = source.replace('<button type="button" class="gender-card-btn boy" onclick="window.selectGender(\'m\')">', '<a class="gender-card-btn boy" href="/ogil-bola-ismlari/">', 1)
        source = re.sub(r'<button type="button" class="gender-card-btn girl" onclick="window\.selectGender\(\'f\'\)">', '<a class="gender-card-btn girl" href="/qiz-bola-ismlari/">', source, count=1)
        gender_start = source.find('<section class="wizard-step" id="stepGender"')
        gender_end = source.find('</section>', gender_start)
        if gender_start >= 0 and gender_end >= 0:
            gender_markup = source[gender_start:gender_end]
            gender_markup = gender_markup.replace('</button>', '</a>')
            source = source[:gender_start] + gender_markup + source[gender_end:]
        source = source.replace('</main>', extra + '</main>')
        source = source.replace('<body class="theme-neutral">', '<body class="theme-neutral">' + ('' if self.production else '<div class="preview-banner">Ko‘rib chiqish uchun namuna · reklama joylari ko‘rsatilgan</div>'))
        source = source.replace('class="brand-logo" href="https://bolagaism.uz/"', 'class="brand-logo" href="/"')
        source = source.replace('<script src="app.js"></script>', '<script src="/routes.js"></script><script src="/app.js"></script><script src="/ads-config.js"></script><script src="/ads.js" defer></script>')
        for id_, count in [('statTotal', len(self.unique)), ('statBoys', sum(n['g'] == 'm' for n in self.unique)), ('statGirls', sum(n['g'] == 'f' for n in self.unique))]:
            source = re.sub(f'(<b id="{id_}">).*?(</b>)', lambda m: m[1] + str(count) + m[2], source)
        source = source.replace('content="index, follow"', 'content="noindex, follow"')
        source = re.sub(r'<title>.*?</title>', '<title>Ismni ko‘rish | Bolagaism.uz</title>', source, count=1)
        for filename in ['about.html', 'contact.html', 'privacy.html', 'terms.html']:
            source = source.replace(f'href="{filename}"', f'href="/{filename}"')
        self.write('legacy/index.html', source)

    def shell_templates(self):
        """Page templates for articles and videos rendered by the worker (admin/media.js).

        Same header, language switcher, footer, analytics and ads as the static pages; the worker
        fills __TTL__, __DSC__, __MAIN__ and the __SW_<lang>__ switcher links.
        """
        for lang in i18n.LANGS:
            self.page(f'/_shell/{lang}/', '__TTL__', '__DSC__', '__MAIN__', noindex=True, lang=lang,
                      switch={l: f'__SW_{l}__' for l in i18n.LANGS})

    def collections_data(self):
        """Names for the worker's origin collections (/ismlar-toplamlari/ and the home page):
        only indexed names, in the 2027 alphabet, most common first (seo/name_usage.json)."""
        counts = json.loads((ROOT / 'seo/name_usage.json').read_text(encoding='utf-8'))['counts']
        rows = []
        for item in self.unique:
            k = key(item)
            if k in self.hidden or k not in self.routes:
                continue
            rows.append([self.routes[k], item['l'], item['g'], item.get('m', ''), item.get('lang', ''), counts.get(k, 0)])
        rows.sort(key=lambda r: (-r[5], r[1]))
        return json.dumps({'fields': ['path', 'name', 'gender', 'meaning', 'origin', 'count'], 'names': rows}, ensure_ascii=False, separators=(',', ':'))

    def llms_txt(self):
        """Guide for AI assistants and answer engines (https://llmstxt.org)."""
        boys = sum(n['g'] == 'm' for n in self.unique)
        girls = len(self.unique) - boys
        examples = [self.by_key[k] for k in self.editorial]
        lines = [
            '# Bolagaism.uz',
            '',
            f'> Catalogue of {len(self.unique):,} Uzbek personal names ({boys:,} boys, {girls:,} girls) with meaning, origin, '
            'Uzbek Latin and Cyrillic spelling. Available in Uzbek (default), Russian and English. Free to read, no login.',
            '',
            'Bolagaism.uz helps parents choose a name for a child. Every name has its own page with the meaning, the language of origin '
            '(Arabic, Persian-Tajik, Uzbek/Turkic, Hebrew and others), the spelling in Uzbek Cyrillic, the parts of compound names '
            '(for example Abbosbek = Abbos + bek), names derived from it and names with a similar meaning.',
            '',
            '## Data and sources',
            '- Meanings are based on E.A. Begmatov, «O‘zbek ismlari ma’nosi», National Encyclopedia of Uzbekistan, 2007, restated by the Bolagaism.uz editors; '
            'Russian and English texts are translations by the editors. Sources page: ' + BASE + '/manbalar/',
            '- Spelling variants of one name are merged into the spelling that is more common in Uzbek texts and matches official Uzbek Latin '
            '(Xadicha, not Hadicha; O‘tkir, not Utkir); the other spelling is listed on the page.',
            '- Uzbek pages use the 2027 Uzbek Latin alphabet (law O‘RQ-1184 of 21.10.2026, in force from 22.04.2027): O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. '
            'Names that change are also shown in the old spelling (Ötkir, old spelling O‘tkir). URLs use plain Latin letters: Şohruh → /ism/shohruh/.',
            '- Please cite the page of the specific name, e.g. ' + BASE + '/ism/muhammad/',
            '',
            '## URL structure',
            f'- Uzbek: {BASE}/ism/<name>/ · boys {BASE}/ogil-bola-ismlari/ · girls {BASE}/qiz-bola-ismlari/ · by letter {BASE}/ogil-bola-ismlari/a/',
            f'- Russian: {BASE}/ru/imya/<name>/ · {BASE}/ru/muzhskie-imena/ · {BASE}/ru/zhenskie-imena/',
            f'- English: {BASE}/en/name/<name>/ · {BASE}/en/boy-names/ · {BASE}/en/girl-names/',
            '- <name> is the Uzbek Latin spelling in lower case without apostrophes or diacritics: Ötkir (O‘tkir) → otkir, Ğayrat → gayrat, Şohruh → shohruh.',
            '',
            '## Key pages',
            f'- [Home (Uzbek)]({BASE}/): search and catalogue',
            f'- [Russian version]({BASE}/ru/): Узбекские имена: значение и происхождение',
            f'- [English version]({BASE}/en/): Uzbek baby names: meanings and origins',
            f'- [How to choose a name]({BASE}/maqolalar/ism-tanlash/) (Uzbek)',
            f'- [Sitemap]({BASE}/sitemap.xml)',
            '',
            '## Example name pages',
        ] + [f'- [{n["l"]}]({BASE}{self.routes[key(n)]}): {n.get("m", "")}' for n in examples] + ['']
        return '\n'.join(lines)

    def build(self):
        # Uzbek Cyrillic copies (/uz-kirill/…): home, catalogues, thematic lists and indexed names.
        indexed_paths = {p for k, p in self.routes.items() if k not in self.hidden}
        cyrillic.set_mirrored(lambda path: self.production and (
            path == '/' or path.startswith(('/ogil-bola-ismlari/', '/qiz-bola-ismlari/', '/mavzuli-ismlar/')) or path in indexed_paths))
        self.catalogs()
        self.name_pages()
        self.build_languages()
        self.thematic_pages()
        for (lang, shard), docs in sorted(self.packed.items()):
            self.write(f'_names/{lang}/{shard:04d}.txt', ''.join('\x1e' + path + '\x1f' + doc for path, doc in docs))
        self.support_pages()
        self.home()
        for filename in ['app.js', 'style.css', 'CNAME', 'yandex_86cc7771ea469228.html', '2c155b3f192c4d3e9e3a0ceb8733f171.txt']:
            self.write(filename, (ROOT / filename).read_text(encoding='utf-8'))
        for filename in ['about.html', 'contact.html', 'privacy.html', 'terms.html']:
            content = (ROOT / filename).read_text(encoding='utf-8')
            title = re.search(r'<title>(.*?)</title>', content)[1]
            body = re.search(r'<body>([\s\S]*)</body>', content)[1]
            # Preserve information text, reuse the shared accessible layout.
            body = re.sub(r'^\s*<div class="container">', '<article class="paper readable">', body)
            body = re.sub(r'</div>\s*$', '</article>', body)
            self.page('/' + filename, html.unescape(title), html.unescape(title) + '. Bolagaism.uz haqida ma’lumot.', body)
        for src, dest in [('preview.css', 'seo.css'), ('design.css', 'design.css'), ('page.js', 'page.js'), ('ads.js', 'ads.js')]:
            self.write(dest, (ROOT / 'seo' / src).read_text(encoding='utf-8'))
        self.write('ads-config.js', 'window.BOLAGA_ADS = ' + js_json({'mode': self.ads_mode, 'network': self.ads.get('network', 'yandex'), 'consentVerified': self.ads['consent_setup_verified']}) + ';')
        self.write('routes.js', 'window.NAME_ROUTES = ' + js_json(self.routes) + ';')
        self.write('routes.json', js_json(self.routes))
        self.write('redirects.json', js_json(self.redirects))
        self.write('names.json', js_json(self.names))
        self.write('names_data.js', 'window.ALL_NAMES = ' + js_json(self.names) + ';')
        self.write('search-index.json', js_json([{'id': n['id'], 'key': key(n), 'l': n['l'], 'k': ' '.join([n.get('k', ''), n['l']] + self.variants.get(key(n), [])), 'alias': [l for l, (w, _) in self.merges.items() if w == key(n)], 'g': n['g'], 'origin': to_new(n.get('lang', '')), 'm': to_new(self.editorial.get(key(n), {}).get('meaning') or n.get('m', '')), 'url': self.href(n)} for n in self.unique]))
        if self.production and self.ads.get('ads_txt'):
            self.write('ads.txt', self.ads['ads_txt'] + '\n')
        self.write('llms.txt', self.llms_txt())
        self.write('collections.json', self.collections_data())
        self.shell_templates()
        self.write('robots.txt', 'User-agent: *\nAllow: /\nDisallow: /_names/\nDisallow: /_shell/\n\nSitemap: ' + BASE + '/sitemap.xml\n')
        self.write('.nojekyll', '')
        self.write('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M27 12h10l2 7H25l2-7Z" fill="#9CC9F5"/><path d="M25 18h14l2 5H23l2-5Z" fill="#F7C7D8"/><path d="M24 23h16v28H24z" rx="7" fill="#FFDDE7" stroke="#E7A9C0" stroke-width="2"/><path d="M28 29h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M28 38h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M30 12c0-3 4-3 4 0" fill="none" stroke="#F4B85E" stroke-width="2" stroke-linecap="round"/></svg>')
        favicon = ROOT / 'favicon.ico'
        if favicon.exists():
            shutil.copyfile(favicon, self.out / 'favicon.ico')
            self.files.add('favicon.ico')
        admin_dir = ROOT / 'admin'
        admin_out = self.out / 'oshxona'
        admin_out.mkdir(parents=True, exist_ok=True)
        for admin_asset in ('index.html', 'login.html', 'admin.css', 'admin.js'):
            source = admin_dir / admin_asset
            if source.exists():
                target = admin_out / admin_asset
                shutil.copyfile(source, target)
                self.files.add(str(target.relative_to(self.out)).replace('\\', '/'))
        social = ROOT / 'seo/social-card.png'
        if not social.exists():
            raise ValueError('Missing seo/social-card.png')
        shutil.copyfile(social, self.out / 'social-card.png')
        self.files.add('social-card.png')
        urls = self.urls if self.production else []
        # One sitemap per language plus /sitemap-content.xml (articles, videos and collections from
        # the admin database, generated by the worker), listed in the /sitemap.xml index.
        lastmod = json.loads((ROOT / 'seo/lastmod.json').read_text(encoding='utf-8'))
        parts = []
        for lang in i18n.LANGS:
            rows = [(path, max(filter(None, [modified, lastmod[lang]]))) for path, modified, l in urls if l == lang]
            if not rows and self.production:
                continue
            self.write(f'sitemap-{lang}.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{esc(BASE + path)}</loc><lastmod>{date}</lastmod></url>' for path, date in rows) + '</urlset>')
            parts.append((f'/sitemap-{lang}.xml', max([d for _, d in rows], default=lastmod[lang])))
        rows = [(path, max(filter(None, [modified, lastmod['uz']]))) for path, modified, l in urls if l == cyrillic.HREFLANG]
        if rows:
            self.write('sitemap-uz-kirill.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<url><loc>{esc(BASE + path)}</loc><lastmod>{date}</lastmod></url>' for path, date in rows) + '</urlset>')
            parts.append(('/sitemap-uz-kirill.xml', max(d for _, d in rows)))
        if self.production:
            parts.append(('/sitemap-content.xml', None))
        self.write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + ''.join(f'<sitemap><loc>{BASE}{p}</loc>' + (f'<lastmod>{d}</lastmod>' if d else '') + '</sitemap>' for p, d in parts) + '</sitemapindex>')
        # Reports stay outside the public artifact.
        report_dir = ROOT / 'artifacts'
        report_dir.mkdir(exist_ok=True)
        (report_dir / 'data-audit.json').write_text(json.dumps(self.audit, ensure_ascii=False, indent=2), encoding='utf-8')
        summary = {'html_pages': len([f for f in self.files if f.endswith('.html')]), 'name_pages': len(self.routes), 'reviewed_name_pages': len(self.editorial), 'source_covered_name_pages': len(self.routes) if self.source_policy.get('global_source_applies') else len(self.editorial), 'indexed_name_pages': len(set(self.routes) - self.hidden) if self.production and self.source_policy.get('global_source_applies') else len(self.editorial), 'hidden_name_pages': len(set(self.routes) & self.hidden), 'sitemap_urls': len(urls), 'ad_mode': self.ads_mode, 'production': self.production}
        (report_dir / 'page-hashes.json').write_text(json.dumps(self.page_hashes, sort_keys=True), encoding='utf-8')
        (report_dir / 'build-summary.json').write_text(json.dumps(summary, indent=2), encoding='utf-8')
        suffixes = ('ali', 'bek', 'jon', 'berdi', 'botir', 'boy', 'murod', 'nazar', 'polvon', 'qul', 'toy', 'to‘ra', "to'ra", 'vali', 'xon', 'xo‘ja', "xo'ja", 'shoh', 'mirzo')
        candidates = []
        for item in self.unique:
            normalized = norm(item['l']).replace(' ', '')
            if len(normalized) <= 9 and not any(normalized.endswith(s) for s in suffixes) and key(item) not in self.editorial:
                candidates.append({'key': key(item), 'name': item['l'], 'gender': item['g'], 'origin': item.get('lang', ''), 'meaning': item.get('m', ''), 'url': self.routes[key(item)], 'status': 'pending_source_review', 'reason': 'Короткое самостоятельное имя; проверить значение и происхождение по независимому источнику.'})
            if len(candidates) >= 1000:
                break
        (report_dir / 'editorial-review-queue.json').write_text(json.dumps({'generated_by': 'build_site.py', 'selection': 'heuristic_short_standalone_names', 'items': candidates}, ensure_ascii=False, indent=2), encoding='utf-8')
        for stale in set(self.previous) - self.files:
            target = self.out / stale
            if target.resolve().is_relative_to(self.out.resolve()) and target.is_file() and not target.is_symlink():
                target.unlink()
        self.write('.build-manifest.json', json.dumps(sorted(self.files)))
        print(json.dumps(summary))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--production', action='store_true')
    parser.add_argument('--ads', choices=['preview', 'off', 'live'], default='preview')
    parser.add_argument('--data', help='Optional converter-produced names.json input')
    args = parser.parse_args()
    if args.production and args.ads == 'preview':
        parser.error('Production must explicitly use --ads off or --ads live; preview placeholders cannot be published.')
    Builder(args.production, args.ads, args.data).build()
