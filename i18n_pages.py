"""Russian (/ru/) and English (/en/) pages, mixed into build_site.Builder."""
from __future__ import annotations

import html
import json
import re
from collections import defaultdict
from urllib.parse import urlencode

import site_i18n as i18n
from seo_enrich import changes_in_new, fit_desc, fit_title, keep, norm, to_cyrillic, to_new

BASE = 'https://bolagaism.uz'
PAGE_SIZE = 48
UZ_ALPHABET = ['A', 'B', 'D', 'E', 'F', 'G', "G'", 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', "O'", 'P', 'Q', 'R', 'S', 'Sh', 'Ch', 'T', 'U', 'V', 'X', 'Y', 'Z']


def esc(value):
    return html.escape(str(value), quote=True)


def key(item):
    return item['g'] + ':' + norm(item['l'])


def uz_first_letter(value):
    value = norm(value)
    part = next((p for p in ["o'", "g'", 'sh', 'ch'] if value.startswith(p)), value[:1])
    return part.capitalize()


def uz_letter_slug(letter):
    return letter.lower().replace("'", '-tutuq')


class LocalizedPages:
    # ------------------------------------------------------------ helpers ---
    def l_name(self, item, lang):
        return i18n.russian(item['l']) if lang == 'ru' else to_new(item['l'])

    def l_href(self, item, lang):
        return self.lang_routes[lang][key(item)]

    def l_entry(self, item, lang):
        k = key(item)
        ed = i18n.editorial(k, lang)
        if ed:
            return ed
        also = self.variants.get(k)
        variants = (('Также пишется: ' if lang == 'ru' else 'Also spelled: ') + ', '.join(also) + '.') if also else ''
        return {'meaning': item.get('m_' + lang) or i18n.meaning(item.get('m') or '', lang, item['g']) or i18n.UI[lang]['not_set'],
                'origin': i18n.origin(item.get('lang') or 'Aniqlanmagan', lang), 'note': '', 'variants': variants}

    def l_tile(self, item, lang):
        entry = self.l_entry(item, lang)
        name = self.l_name(item, lang)
        return (f'<a class="catalog-name concept-name {item["g"]}" href="{esc(self.l_href(item, lang))}"><span class="name-initial" aria-hidden="true">{esc(name[0])}</span>'
                f'<h2>{esc(name)}</h2><p>{esc(entry["meaning"])}</p><small>{esc(entry["origin"])}</small><span class="read-more">{esc(i18n.UI[lang]["read_more"])}</span></a>')

    def l_link(self, item, lang):
        return f'<a href="{esc(self.l_href(item, lang))}">{esc(self.l_name(item, lang))}</a>'

    def name_alternates(self, k):
        return {l: self.lang_routes[l][k] for l in i18n.LANGS}

    def l_group(self, gender, lang):
        return i18n.UI[lang]['group_' + gender]

    def ru_collisions(self):
        if not hasattr(self, '_ru_collisions'):
            from collections import Counter
            self._ru_collisions = Counter((n['g'], i18n.russian(n['l'])) for n in self.unique)
        return self._ru_collisions

    def ru_first_letter(self, item):
        return i18n.russian(item['l'])[:1].upper()

    def l_search_form(self, lang):
        U = i18n.UI[lang]
        return (f'<form class="concept-search" action="{i18n.ROUTES[lang]["search"]}"><span aria-hidden="true">🔍</span><input aria-label="{esc(U["search_label"])}" name="q" '
                f'placeholder="{esc(U["search_ph"])}" type="search" required><button>{esc(U["search_btn"])}</button></form>')

    # --------------------------------------------------------- name pages ---
    def l_name_page(self, k, item, lang):
        U = i18n.UI[lang]
        R = i18n.ROUTES[lang]
        path = self.lang_routes[lang][k]
        entry = self.l_entry(item, lang)
        name = self.l_name(item, lang)
        g = item['g']
        group = self.l_group(g, lang)
        uz_cyr = self.editorial.get(k, {}).get('k') or to_cyrillic(item['l'])
        share = 'https://t.me/share/url?' + urlencode({'url': BASE + path, 'text': f'{name} — {entry["meaning"]}'})
        uz_new = to_new(item['l'])
        changed = changes_in_new(item['l'])
        old_note = (f' ({"раньше" if lang == "ru" else "old spelling"}: {esc(item["l"])})' if changed else '')
        second = (f'{esc(uz_new)}{old_note} · {esc(uz_cyr)}' if lang == 'ru' else esc(uz_cyr) + (f' · {"Old Latin spelling"}: {esc(item["l"])}' if changed else ''))
        facts = (f'<dl class="detail-facts"><div class="detail-fact fact-gender"><dt>{U["gender"]}</dt><dd>{U["boy"] if g == "m" else U["girl"]}</dd></div>'
                 f'<div class="detail-fact fact-origin"><dt>{U["origin"]}</dt><dd>{esc(entry["origin"])}</dd></div></dl>'
                 f'<span class="name-kirilcha">{U["uzbek_spelling"]}: {second}</span>')
        sections = []
        if entry.get('note'):
            sections.append(f'<section><h2>{U["origin_h"]}</h2><p>{esc(entry["note"])}</p></section>')
        if entry.get('variants'):
            sections.append(f'<section><h2>{U["variants_h"]}</h2><p>{esc(entry["variants"])}</p></section>')
        parts = self.index.composition(item)
        derived = self.index.derived(item)
        if parts:
            head, tail_item, tail = parts
            b = self.l_link(tail_item, lang) if tail_item else esc(i18n.russian(tail) if lang == 'ru' else tail)
            sections.append(f'<section class="name-parts"><h2>{U["parts_h"]}</h2><p>' + U['parts'].format(name=esc(name), a=self.l_link(head, lang), b=b) + '</p></section>')
        h1 = U['meaning_of'].format(name=f'<strong>{esc(name)}</strong>')
        body = (f'<article class="concept-detail"><div class="detail-banner"><span class="name-initial" aria-hidden="true">{esc(name[0])}</span><h1>{h1}</h1>{facts}</div>'
                f'<div class="detail-content"><p class="meaning-caption">{U["meaning"]}</p><p class="meaning-lead">{esc(entry["meaning"])}</p>'
                f'<div class="detail-sections">{"".join(sections)}</div>'
                f'<div class="action-row action-row-bottom"><button data-save-name="{esc(k)}" data-name-label="{esc(name)}" aria-pressed="false">{U["save"]}</button>'
                f'<a class="primary" href="{esc(share)}" target="_blank" rel="noopener">{U["share"]}</a></div><div class="status-message" role="status" data-save-status></div></div></article>')
        body += self.ad('name_after_sources')
        if derived:
            body += f'<section class="name-derived"><h2>{esc(U["derived_h"].format(name=name))}</h2><p class="name-chips">' + ' '.join(self.l_link(n, lang) for n in derived) + '</p></section>'
        related = self.index.related(item, exclude=[key(n) for n in derived], family=norm(parts[0]['l']) if parts else None)
        if len(related) < 4:
            related += [self.by_key[r] for r in self.editorial if self.by_key[r]['g'] == g and r != k and self.by_key[r] not in related][:4 - len(related)]
        body += f'<section class="name-related"><h2>{U["related_h"]}</h2><div class="related-grid">' + ''.join(self.l_tile(n, lang) for n in related) + '</div></section>'
        faq = [
            (U['q_meaning'].format(name=name), f'{name} — {entry["meaning"]}'),
            (U['q_origin'].format(name=name), U['a_origin'].format(name=name, origin=entry['origin'] if lang == 'en' else entry['origin'].lower())),
            (U['q_uz'].format(name=name), U['a_uz'].format(uz=uz_new + (f' ({item["l"]})' if changed else ''), uzc=uz_cyr)),
            (U['q_gender'].format(name=name), U['a_gender_' + g].format(name=name)),
        ]
        body += f'<section class="name-faq"><h2>{U["faq_h"]}</h2>' + ''.join(f'<details><summary>{esc(q)}</summary><p>{esc(a)}</p></details>' for q, a in faq) + '</section>'
        letter, letter_path = self.l_letter_of(item, lang)
        body += f'<p><a href="{letter_path}">{esc(U["more_letter"].format(letter=letter))}</a></p>'
        entity = {'@type': 'DefinedTerm', 'name': name, 'alternateName': [item['l'], uz_cyr], 'description': entry['meaning'], 'inLanguage': lang,
                  'inDefinedTermSet': {'@type': 'DefinedTermSet', 'name': 'Bolagaism.uz', 'url': BASE + R[g]}}
        faq_schema = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in faq]}
        name_t = f'{name} ({item["l"]})' if lang == 'ru' and self.ru_collisions().get((g, name), 0) > 1 else name
        if lang == 'ru':
            description = fit_desc([f'Значение имени {name}: {entry["meaning"]}', f'Происхождение: {entry["origin"].lower()}.', f'По-узбекски: {uz_new}' + (f' ({item["l"]})' if changed else '') + '.', 'Похожие имена и ответы на частые вопросы.'],
                                   ['Каталог узбекских имён Bolagaism.uz.', 'Выберите имя со смыслом для ребёнка.'])
            title = fit_title(f'Имя {name_t}: значение и происхождение | Bolagaism.uz', f'Имя {name_t}: значение | Bolagaism.uz', f'Значение имени {name_t} | Bolagaism.uz', f'Имя {name_t} | Bolagaism.uz')
        else:
            description = fit_desc([f'{name} name meaning: {entry["meaning"]}', f'Origin: {entry["origin"]}.', f'Uzbek Cyrillic: {uz_cyr}.', 'Similar names and answers to common questions.'],
                                   ['Catalogue of Uzbek names on Bolagaism.uz.', 'Choose a meaningful name for your baby.'])
            title = fit_title(*([f'{name_t} ({item["l"]}): Uzbek name meaning | Bolagaism.uz', f'{name_t} ({item["l"]}) name meaning | Bolagaism.uz'] if changed else []), f'{name_t}: Uzbek name meaning and origin | Bolagaism.uz', f'{name_t}: name meaning and origin | Bolagaism.uz', f'{name_t} name meaning | Bolagaism.uz', f'{name_t} | Bolagaism.uz')
        indexed = k in self.editorial or (self.source_policy.get('global_source_applies', False) and k not in self.hidden)
        self.page(path, title, description, body, [(U['home'], R['home']), (group, R[g]), (name, path)], g, noindex=not indexed,
                  modified=self.editorial.get(k, {}).get('reviewed'), main_entity=entity, extra_schema=[faq_schema], lang=lang, alternates=self.name_alternates(k))

    # ----------------------------------------------------------- catalogs ---
    def l_letter_of(self, item, lang):
        R = i18n.ROUTES[lang]
        if lang == 'ru':
            letter = self.ru_first_letter(item)
            return letter, f'{R[item["g"]]}{i18n.ru_letter_slug(letter)}/'
        letter = uz_first_letter(item['l'])
        return to_new(letter), f'{R[item["g"]]}{uz_letter_slug(letter)}/'

    def l_buckets(self, gender, lang):
        group = [n for n in self.unique if n['g'] == gender and key(n) not in self.hidden]
        buckets = defaultdict(list)
        if lang == 'ru':
            group.sort(key=lambda n: i18n.russian(n['l']).lower())
            for n in group:
                buckets[self.ru_first_letter(n)].append(n)
            order = [l for l in i18n.RU_ALPHABET if l in buckets]
            slug = i18n.ru_letter_slug
        else:
            for n in group:
                buckets[uz_first_letter(n['l'])].append(n)
            order = [l for l in UZ_ALPHABET if l in buckets]
            slug = uz_letter_slug
        return group, buckets, order, slug

    def l_alphabet(self, gender, lang, order, slug, selected=None):
        root = i18n.ROUTES[lang][gender]
        return '<nav class="alphabet-links" aria-label="ABC">' + ''.join(
            f'<a href="{root}{slug(l)}/"' + (' aria-current="page"' if l == selected else '') + f'>{esc(to_new(l))}</a>' for l in order) + '</nav>'

    def l_catalogs(self, lang):
        U = i18n.UI[lang]
        R = i18n.ROUTES[lang]
        for gender in ('m', 'f'):
            group, buckets, order, slug = self.l_buckets(gender, lang)
            label = self.l_group(gender, lang)
            alternates = {l: i18n.ROUTES[l][gender] for l in i18n.LANGS}
            body = (f'<section class="catalog-top"><span class="eyebrow">{U["catalog_eyebrow"]}</span><h1>{esc(label)}</h1><p>{U["catalog_lead"].format(count=f"{len(group):,}".replace(",", " "))}</p>'
                    f'{self.l_alphabet(gender, lang, order, slug)}</section>' + self.l_search_form(lang))
            featured = [n for n in group if key(n) in self.editorial]
            body += f'<section><h2>{U["featured_h"]}</h2><div class="concept-names">' + ''.join(self.l_tile(n, lang) for n in featured) + '</div></section>'
            fmt = dict(group=label, group_l=label.lower())
            self.page(R[gender], U['catalog_title'].format(**fmt), U['catalog_desc'].format(**fmt), body, [(U['home'], R['home']), (label, R[gender])], gender, lang=lang, alternates=alternates)
            for letter in order:
                items = buckets[letter]
                pages = (len(items) + PAGE_SIZE - 1) // PAGE_SIZE
                root = f'{R[gender]}{slug(letter)}/'
                pseg = {'ru': 'stranitsa', 'en': 'page'}[lang]
                for page in range(1, pages + 1):
                    path = root if page == 1 else root + f'{pseg}/{page}/'
                    title = U['letter_title'].format(letter=to_new(letter) if lang == 'en' else letter, **fmt)
                    visible = items[(page - 1) * PAGE_SIZE:page * PAGE_SIZE]
                    body = f'<h1>{esc(title)}</h1><p>{U["letter_count"].format(count=len(items), page=page, pages=pages)}</p>{self.l_alphabet(gender, lang, order, slug, letter)}<div class="name-list">'
                    for i, item in enumerate(visible, 1):
                        body += self.l_tile(item, lang)
                        if i == 12 and len(visible) >= 18:
                            body += self.ad('catalog_after_12')
                        if i == 36 and len(visible) >= 44:
                            body += self.ad('catalog_after_36')
                    body += '</div><nav class="pagination" aria-label="Pages">'
                    for p in range(1, pages + 1):
                        url = root if p == 1 else root + f'{pseg}/{p}/'
                        body += f'<span aria-current="page">{p}</span>' if p == page else f'<a href="{url}">{p}</a>'
                    body += '</nav>'
                    if lang == 'en':
                        uz_path = f'{i18n.ROUTES["uz"][gender]}{uz_letter_slug(letter)}/' + (f'sahifa/{page}/' if page > 1 else '')
                        alternates, switch = {'uz': uz_path, 'en': path}, {'uz': uz_path, 'en': path, 'ru': i18n.ROUTES['ru'][gender]}
                    else:
                        alternates, switch = None, {l: i18n.ROUTES[l][gender] for l in i18n.LANGS}
                        switch['ru'] = path
                    suffix = ((', страница ' if lang == 'ru' else ', page ') + str(page)) if page > 1 else ''
                    short = f'{label} на букву {letter}' if lang == 'ru' else f'Uzbek {label.lower()}: {to_new(letter)}'
                    meta_title = fit_title(f'{title}{suffix} | Bolagaism.uz', f'{short}{suffix} | Bolagaism.uz', f'{short}{suffix}')
                    names = ', '.join(self.l_name(n, lang) for n in visible[:6])
                    lead = f'{title}: {len(items)} ' + ('имён со значением и происхождением.' if lang == 'ru' else 'names with meaning and origin.')
                    listing = ((f'Страница {page}: ' if lang == 'ru' else f'Page {page}: ') if page > 1 else '') + names + (' и другие.' if lang == 'ru' else ' and more.')
                    desc = fit_desc([lead, listing], ['Каталог узбекских имён Bolagaism.uz.', 'Выберите имя для ребёнка.'] if lang == 'ru' else ['Catalogue of Uzbek names on Bolagaism.uz.', 'Find a name for your baby.'])
                    self.page(path, meta_title, desc, body, [(U['home'], R['home']), (label, R[gender]), ((to_new(letter) if lang == 'en' else letter) + (f' · {page}' if page > 1 else ''), path)],
                              gender, lang=lang, alternates=alternates, switch=switch)

    # ----------------------------------------------------- home & helpers ---
    def l_home(self, lang):
        U = i18n.UI[lang]
        R = i18n.ROUTES[lang]
        body = (f'<section class="concept-hero"><div class="hero-art" aria-hidden="true">👶 ✨</div><h1>{U["hero_h1"]}</h1><p>{U["hero_p"]}</p><div class="gender-options">'
                f'<a class="gender-option" href="{R["m"]}"><span class="avatar" aria-hidden="true">👦</span><span><strong>{U["group_m"]}</strong><small>{U["boy_tag"]}</small></span><span class="arrow">→</span></a>'
                f'<a class="gender-option girl" href="{R["f"]}"><span class="avatar" aria-hidden="true">👧</span><span><strong>{U["group_f"]}</strong><small>{U["girl_tag"]}</small></span><span class="arrow">→</span></a></div></section>')
        body += self.l_search_form(lang)
        featured = ''.join(self.l_tile(self.by_key[k], lang) for k in self.editorial)
        body += f'<section><div class="section-heading-concept"><div><h2>{U["featured_h"]}</h2></div><a href="{R["fav"]}">♡ {U["fav_nav"]}</a></div><div class="concept-names">{featured}</div></section>' + self.theme_nav(lang)
        body += self.ad('home_after_guide')
        body += f'<section class="guide-strip"><span class="guide-icon" aria-hidden="true">📖</span><div><h2>{U["guide_h"]}</h2><p>{U["guide_p"]}</p></div></section>'
        self.page(R['home'], U['home_title'], U['home_desc'], body, lang=lang, alternates={l: i18n.ROUTES[l]['home'] for l in i18n.LANGS})

    def l_support(self, lang):
        U = i18n.UI[lang]
        R = i18n.ROUTES[lang]
        search = (f'<h1>{U["search_h1"]}</h1><form class="search-panel" action="{R["search"]}"><label for="name-search">{U["search_input"]}</label>'
                  f'<input id="name-search" name="q" type="search" autocomplete="off" placeholder="{esc(U["search_ph"])}" aria-describedby="search-status">'
                  f'<div class="search-filters"><label>{U["gender"]} <select id="filter-gender" name="gender"><option value="">{U["all"]}</option><option value="m">{U["boy"]}</option><option value="f">{U["girl"]}</option></select></label>'
                  f'<button type="reset" class="nav-pill">{U["reset"]}</button></div><noscript><p>{U["nojs_search"]} <a href="{R["m"]}">{U["group_m"]}</a></p></noscript></form>'
                  f'<p class="search-status" id="search-status" role="status"></p><div id="search-results" class="name-list"></div><button class="nav-pill" id="search-more" hidden type="button">{U["more"]}</button>')
        self.page(R['search'], U['search_title'], U['search_desc'], search, noindex=True, lang=lang, switch={l: i18n.ROUTES[l]['search'] for l in i18n.LANGS})
        fav = f'<h1>{U["fav_h1"]}</h1><p>{U["fav_p"]}</p><p id="favorite-status" role="status"></p><div id="favorite-results" class="name-list"></div>'
        self.page(R['fav'], U['fav_title'], U['fav_desc'], fav, noindex=True, lang=lang, switch={l: i18n.ROUTES[l]['fav'] for l in i18n.LANGS})

    def l_search_index(self, lang):
        rows = []
        for n in self.unique:
            entry = self.l_entry(n, lang)
            k = key(n)
            rows.append({'id': n['id'], 'key': k, 'l': self.l_name(n, lang), 'k': ' '.join([n['l'], self.editorial.get(k, {}).get('k') or to_cyrillic(n['l'])] + self.variants.get(k, [])), 'alias': [l for l, (w, _) in self.merges.items() if w == k],
                         'g': n['g'], 'origin': entry['origin'], 'm': entry['meaning'], 'url': self.l_href(n, lang)})
        return rows

    def build_languages(self):
        for lang in ('ru', 'en'):
            for k, item in self.by_key.items():
                self.l_name_page(k, item, lang)
            self.l_catalogs(lang)
            self.l_home(lang)
            self.l_support(lang)
            self.write(f'search-index-{lang}.json', json.dumps(self.l_search_index(lang), ensure_ascii=False).replace('<', '\\u003c'))
