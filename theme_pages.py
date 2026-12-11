"""Thematic name lists (prophets, Companions, popular, beautiful, short…) in uz / ru / en.

Content lives in seo/themes.json; this mixin turns it into static pages:
  /mavzuli-ismlar/<slug>/   /ru/podborki-imen/<slug>/   /en/name-lists/<slug>/
plus one hub page per language. Only indexed names are listed (no hidden template names).
"""
import json
import re
from html import escape as esc
from pathlib import Path

import site_i18n as i18n
from seo_enrich import fit_desc, fit_title, norm

ROOT = Path(__file__).resolve().parent
ARTICLE = {  # the prophets and Companions article, linked from the matching lists
    'uz': '/maqolalar/paygambarlar-va-sahobalar-ismlari/',
    'ru': '/ru/stati/imena-prorokov-i-spodvizhnikov/',
    'en': '/en/articles/names-of-prophets-and-companions/',
}
UI = {
    'uz': {'eyebrow': 'Mavzuli ismlar', 'home': 'Bosh sahifa', 'more': 'Boshqa ro‘yxatlar', 'count': '{n} ta ism', 'article': 'Payg‘ambarlar va sahobalar ismlari haqida maqola →', 'open': 'Ro‘yxatni ochish →', 'all': 'Barcha ro‘yxatlar'},
    'ru': {'eyebrow': 'Подборки имён', 'home': 'Главная', 'more': 'Другие подборки', 'count': '{n} имён', 'article': 'Статья об именах пророков и сподвижников →', 'open': 'Открыть подборку →', 'all': 'Все подборки'},
    'en': {'eyebrow': 'Name lists', 'home': 'Home', 'more': 'More lists', 'count': '{n} names', 'article': 'Article on the names of the prophets and Companions →', 'open': 'Open the list →', 'all': 'All lists'},
}
LIGHT = re.compile(r"\bnur|yorug'|\bziyo(?!d)", re.I)  # «ziyoda» means «more», not light


class ThemePages:
    def themes_config(self):
        if not hasattr(self, '_themes'):
            self._themes = json.loads((ROOT / 'seo/themes.json').read_text(encoding='utf-8'))
        return self._themes

    def theme_counts(self):
        if not hasattr(self, '_usage'):
            self._usage = json.loads((ROOT / 'seo/name_usage.json').read_text(encoding='utf-8'))['counts']
        return self._usage

    def theme_lookup(self, ref):
        """«m:Is'hoq» → catalogue item; a merged spelling resolves to the name it was merged into."""
        gender, name = ref.split(':', 1)
        k = f'{gender}:{norm(name)}'
        if k in self.merges:
            k = self.merges[k][0]
        item = self.by_key.get(k)
        if item is None or k in self.hidden:
            self.audit.setdefault('theme_missing', []).append(ref)
            return None
        return item

    def theme_auto(self, rule, gender):
        counts = self.theme_counts()
        pool = [n for n in self.unique if n['g'] == gender and self.key_of(n) not in self.hidden]
        if rule == 'short':
            pool = [n for n in pool if 3 <= len(n['l'].replace("'", '')) <= 4 and counts.get(self.key_of(n), 0) >= 100]
        elif rule == 'light':
            # «…oy» names (Asaloy, Kumushoy) get «oydek nurli» from the suffix alone, so they are left out.
            pool = [n for n in pool if LIGHT.search(n.get('m', '')) and counts.get(self.key_of(n), 0) >= 30 and not norm(n['l']).endswith('oy')]
        pool.sort(key=lambda n: -counts.get(self.key_of(n), 0))
        picked = []  # one name per family: Anvar, not also Anvarbek and Anvarjon
        for n in pool:
            plain = norm(n['l'])
            if not any(plain.startswith(norm(p['l'])) for p in picked):
                picked.append(n)
        return sorted(picked[:30], key=lambda n: norm(n['l']))

    def theme_groups(self, theme):
        groups = []
        for group in theme['groups']:
            if 'names' in group:
                items = [i for i in (self.theme_lookup(r) for r in group['names'].split()) if i]
                seen, unique = set(), []
                for item in items:
                    if self.key_of(item) not in seen:
                        seen.add(self.key_of(item))
                        unique.append(item)
                items = unique
            else:
                items = self.theme_auto(theme['auto'], group['gender'])
            groups.append((group.get('h'), items))
        return groups

    def theme_path(self, lang, slug=None):
        hub = self.themes_config()['hub'][lang]['path']
        return hub + (f'{slug}/' if slug else '')

    def theme_tile(self, item, lang):
        return self.tile(item) if lang == 'uz' else self.l_tile(item, lang)

    def theme_url(self, item, lang):
        return self.href(item) if lang == 'uz' else self.l_href(item, lang)

    def theme_membership(self):
        """key → [(list title, path)] for the Uzbek lists a name is in (shown near the top of name pages)."""
        if not hasattr(self, '_membership'):
            self._membership = {}
            for theme in self.themes_config()['themes']:
                for _, items in self.theme_groups(theme):
                    for item in items:
                        self._membership.setdefault(self.key_of(item), []).append((theme['uz']['h1'], self.theme_path('uz', theme['slug']['uz'])))
            self.audit.pop('theme_missing', None)  # theme_groups runs again for the list pages
        return self._membership

    def theme_nav(self, lang):
        """Chips linking every list, for the home pages."""
        config = self.themes_config()
        hub = config['hub'][lang]
        chips = ''.join(f'<a href="{self.theme_path(lang, t["slug"][lang])}">{esc(t[lang]["h1"])}</a>' for t in config['themes'])
        return (f'<section class="theme-links"><div class="section-heading-concept"><div><h2>{esc(hub["h1"])}</h2></div>'
                f'<a href="{hub["path"]}">{UI[lang]["all"]}</a></div><nav class="concept-nav theme-nav">{chips}</nav></section>')

    def thematic_pages(self):
        config = self.themes_config()
        themes = config['themes']
        built = [(t, self.theme_groups(t)) for t in themes]
        for lang in i18n.LANGS:
            U = UI[lang]
            home = i18n.ROUTES[lang]['home']
            hub = config['hub'][lang]
            hub_alternates = {l: config['hub'][l]['path'] for l in i18n.LANGS}
            cards = ''
            for theme, groups in built:
                t = theme[lang]
                n = sum(len(items) for _, items in groups)
                cards += (f'<a class="catalog-tile" href="{self.theme_path(lang, theme["slug"][lang])}"><strong>{esc(t["h1"])}</strong>'
                          f'<span>{esc(t["intro"])}</span><small>{U["count"].format(n=n)} · {U["open"]}</small></a>')
            body = (f'<section class="catalog-top"><span class="eyebrow">{U["eyebrow"]}</span><h1>{esc(hub["h1"])}</h1><p>{esc(hub["intro"])}</p></section>'
                    f'<section><div class="related-grid theme-grid">{cards}</div></section>')
            self.page(hub['path'], fit_title(hub['title'], hub['h1'] + ' | Bolagaism.uz'), fit_desc([hub['desc']]), body, [(U['home'], home), (hub['h1'], hub['path'])],
                      lang=lang, alternates=hub_alternates, switch=hub_alternates)

            for theme, groups in built:
                t = theme[lang]
                path = self.theme_path(lang, theme['slug'][lang])
                alternates = {l: self.theme_path(l, theme['slug'][l]) for l in i18n.LANGS}
                body = f'<section class="catalog-top"><span class="eyebrow">{U["eyebrow"]}</span><h1>{esc(t["h1"])}</h1><p>{esc(t["intro"])}</p>'
                if theme.get('article'):
                    body += f'<p><a href="{ARTICLE[lang]}">{U["article"]}</a></p>'
                body += '</section>'
                listed, position = [], 0
                for heading, items in groups:
                    if heading:
                        body += f'<h2>{esc(heading[lang])}</h2>'
                    body += '<div class="name-list">'
                    for item in items:
                        position += 1
                        listed.append(item)
                        body += self.theme_tile(item, lang)
                        if position == 12 and sum(len(i) for _, i in groups) >= 24:
                            body += self.ad('catalog_after_12')
                    body += '</div>'
                others = ''.join(f'<a href="{self.theme_path(lang, o["slug"][lang])}">{esc(o[lang]["h1"])}</a>' for o in themes if o is not theme)
                body += f'<section><h2>{U["more"]}</h2><nav class="concept-nav theme-nav">{others}</nav></section>'
                item_list = {'@context': 'https://schema.org', '@type': 'ItemList', 'name': t['h1'], 'numberOfItems': len(listed),
                             'itemListElement': [{'@type': 'ListItem', 'position': i, 'name': (n['l'] if lang != 'ru' else i18n.russian(n['l'])),
                                                  'url': 'https://bolagaism.uz' + self.theme_url(n, lang)} for i, n in enumerate(listed, 1)]}
                self.page(path, fit_title(t['title'], t['title'].replace(' | Bolagaism.uz', '')), fit_desc([t['desc']]), body,
                          [(U['home'], home), (hub['h1'], hub['path']), (t['h1'], path)], lang=lang,
                          alternates=alternates, switch=alternates, extra_schema=[item_list])
