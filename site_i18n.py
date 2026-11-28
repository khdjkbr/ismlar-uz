"""Russian and English versions of the catalogue.

Uzbek (Latin) stays the default at /. Russian lives under /ru/, English under /en/.
Meanings are translated phrase by phrase from i18n/meanings.json (every Uzbek meaning is a
comma-separated list of those phrases); hand-written pages use i18n/editorial.json.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

from seo_enrich import norm

ROOT = Path(__file__).resolve().parent
LANGS = ('uz', 'ru', 'en')
MEANINGS = json.loads((ROOT / 'i18n/meanings.json').read_text(encoding='utf-8'))
EDITORIAL = json.loads((ROOT / 'i18n/editorial.json').read_text(encoding='utf-8'))

ROUTES = {
    'uz': {'home': '/', 'm': '/ogil-bola-ismlari/', 'f': '/qiz-bola-ismlari/', 'search': '/qidiruv/', 'fav': '/tanlangan/', 'name': '/ism/'},
    'ru': {'home': '/ru/', 'm': '/ru/muzhskie-imena/', 'f': '/ru/zhenskie-imena/', 'search': '/ru/poisk/', 'fav': '/ru/izbrannoe/', 'name': '/ru/imya/'},
    'en': {'home': '/en/', 'm': '/en/boy-names/', 'f': '/en/girl-names/', 'search': '/en/search/', 'fav': '/en/favorites/', 'name': '/en/name/'},
}
LOCALE = {'uz': 'uz_UZ', 'ru': 'ru_RU', 'en': 'en_US'}
LABEL = {'uz': 'UZ', 'ru': 'RU', 'en': 'EN'}

UI = {
    'ru': {
        'group_m': 'Мужские имена', 'group_f': 'Женские имена', 'boy': 'Мальчик', 'girl': 'Девочка',
        'home': 'Главная', 'meaning_of': 'Значение имени {name}', 'meaning': 'Значение', 'gender': 'Пол', 'origin': 'Происхождение',
        'uzbek_spelling': 'По-узбекски', 'origin_h': 'Происхождение', 'variants_h': 'Варианты написания',
        'parts_h': 'Состав имени', 'parts': 'Имя <strong>{name}</strong> состоит из двух частей: {a} + {b}. Значение каждой части можно посмотреть на отдельной странице.',
        'derived_h': 'Имена, образованные от имени {name}', 'related_h': 'Имена с похожим значением', 'faq_h': 'Частые вопросы',
        'q_meaning': 'Что означает имя {name}?', 'q_origin': 'Какое происхождение у имени {name}?', 'q_uz': 'Как пишется имя {name} по-узбекски?', 'q_gender': 'Кому дают имя {name}?',
        'a_origin': 'Происхождение имени {name}: {origin}.', 'a_uz': 'Латиницей: {uz}, кириллицей: {uzc}.', 'a_gender_m': '{name} — мужское имя, его дают мальчикам.', 'a_gender_f': '{name} — женское имя, его дают девочкам.',
        'more_letter': 'Другие имена на букву {letter} →', 'save': '♡ В избранное', 'share': 'Поделиться в Telegram', 'read_more': 'Подробнее об имени →',
        'title_name': 'Имя {name}: значение и происхождение — {group} | Bolagaism.uz', 'desc_name': 'Значение имени {name}: {meaning} Происхождение: {origin}.',
        'catalog_eyebrow': 'Каталог имён', 'catalog_lead': '{count} имён: значение и происхождение. Выберите букву или воспользуйтесь поиском.',
        'catalog_title': '{group}: значение и происхождение | Bolagaism.uz', 'catalog_desc': '{group}: каталог узбекских имён по алфавиту. Значение, происхождение и написание каждого имени, похожие имена и поиск. Выберите имя для ребёнка.',
        'letter_title': '{group} на букву {letter}', 'letter_count': '{count} имён · страница {page} из {pages}', 'page_suffix': ' — страница {page}',
        'featured_h': 'Найдите имя по душе', 'search_ph': 'Например: Мухаммад', 'search_btn': 'Найти', 'search_label': 'Поиск имени',
        'home_title': 'Узбекские имена: значение и происхождение | Bolagaism.uz', 'home_desc': 'Значение и происхождение более 11 700 узбекских имён для мальчиков и девочек. Каталог по алфавиту, поиск, избранное и похожие имена: выберите имя со смыслом.',
        'hero_h1': 'Выберите красивое имя со смыслом для вашего ребёнка', 'hero_p': 'Значение, происхождение и написание более 11 700 узбекских имён.',
        'boy_tag': 'Смелый, отважный, счастливый', 'girl_tag': 'Красивая, изящная, мудрая', 'guide_h': 'Маленькое имя. Большой смысл.',
        'guide_p': 'Сравните значение, звучание и написание. Выберите имя вместе с семьёй и сохраните понравившиеся в избранное.',
        'search_title': 'Поиск имени | Bolagaism.uz', 'search_desc': 'Поиск по каталогу узбекских имён.', 'search_h1': 'Поиск имени', 'search_input': 'Введите имя',
        'all': 'Все', 'reset': 'Сбросить', 'more': 'Показать ещё', 'nojs_search': 'Для поиска нужен JavaScript.',
        'fav_title': 'Избранные имена | Bolagaism.uz', 'fav_desc': 'Список сохранённых имён.', 'fav_h1': 'Избранные имена',
        'fav_p': 'Избранное хранится в этом браузере. Если очистить данные браузера, список удалится.', 'fav_nav': 'Избранное', 'search_nav': 'Поиск',
        'footer_tag': 'Выберите имя со смыслом для вашего ребёнка.', 'footer_source': 'Значения переведены редакцией Bolagaism.uz с узбекского. Основа — «O‘zbek ismlari ma’nosi», Бегматов Э.А., Национальная энциклопедия Узбекистана, 2007.',
        'lang_nav': 'Язык сайта', 'not_set': 'Значение пока не добавлено.',
    },
    'en': {
        'group_m': 'Boy names', 'group_f': 'Girl names', 'boy': 'Boy', 'girl': 'Girl',
        'home': 'Home', 'meaning_of': '{name}: name meaning', 'meaning': 'Meaning', 'gender': 'Gender', 'origin': 'Origin',
        'uzbek_spelling': 'Uzbek Cyrillic', 'origin_h': 'Origin', 'variants_h': 'Spelling variants',
        'parts_h': 'Name parts', 'parts': 'The name <strong>{name}</strong> is made of two parts: {a} + {b}. You can see the meaning of each part on its own page.',
        'derived_h': 'Names built from {name}', 'related_h': 'Names with a similar meaning', 'faq_h': 'Frequently asked questions',
        'q_meaning': 'What does the name {name} mean?', 'q_origin': 'What is the origin of the name {name}?', 'q_uz': 'How is {name} written in Uzbek Cyrillic?', 'q_gender': 'Is {name} a boy or a girl name?',
        'a_origin': 'The origin of {name} is {origin}.', 'a_uz': 'In Uzbek Cyrillic it is written {uzc}.', 'a_gender_m': '{name} is a boy name.', 'a_gender_f': '{name} is a girl name.',
        'more_letter': 'More names starting with {letter} →', 'save': '♡ Save', 'share': 'Share on Telegram', 'read_more': 'About this name →',
        'title_name': '{name}: Uzbek name meaning and origin — {group} | Bolagaism.uz', 'desc_name': '{name} name meaning: {meaning} Origin: {origin}.',
        'catalog_eyebrow': 'Name catalogue', 'catalog_lead': '{count} names with meaning and origin. Choose a letter or use the search.',
        'catalog_title': 'Uzbek {group_l}: meanings and origins | Bolagaism.uz', 'catalog_desc': 'Uzbek {group_l} from A to Z: the meaning, origin and spelling of every name, with similar names and search. Find a meaningful name for your baby.',
        'letter_title': 'Uzbek {group_l} starting with {letter}', 'letter_count': '{count} names · page {page} of {pages}', 'page_suffix': ' — page {page}',
        'featured_h': 'Find a name you love', 'search_ph': 'For example: Muhammad', 'search_btn': 'Search', 'search_label': 'Search names',
        'home_title': 'Uzbek baby names: meanings and origins | Bolagaism.uz', 'home_desc': 'Meanings and origins of more than 11,700 Uzbek names for boys and girls. A–Z catalogue, search, saved lists and similar names to help you choose.',
        'hero_h1': 'Choose a beautiful, meaningful name for your baby', 'hero_p': 'Meaning, origin and spelling of more than 11,700 Uzbek names.',
        'boy_tag': 'Brave, bold, happy', 'girl_tag': 'Beautiful, graceful, wise', 'guide_h': 'A small name. A big meaning.',
        'guide_p': 'Compare meaning, sound and spelling. Choose together with your family and save the names you like.',
        'search_title': 'Search names | Bolagaism.uz', 'search_desc': 'Search the catalogue of Uzbek names.', 'search_h1': 'Search names', 'search_input': 'Type a name',
        'all': 'All', 'reset': 'Clear', 'more': 'Show more', 'nojs_search': 'Search needs JavaScript.',
        'fav_title': 'Saved names | Bolagaism.uz', 'fav_desc': 'Your list of saved names.', 'fav_h1': 'Saved names',
        'fav_p': 'Saved names are kept in this browser. Clearing browser data removes the list.', 'fav_nav': 'Saved', 'search_nav': 'Search',
        'footer_tag': 'Choose a meaningful name for your child.', 'footer_source': 'Meanings translated from Uzbek by the Bolagaism.uz team. Based on “O‘zbek ismlari ma’nosi” by E.A. Begmatov, National Encyclopedia of Uzbekistan, 2007.',
        'lang_nav': 'Site language', 'not_set': 'Meaning not added yet.',
    },
}

ORIGIN_PARTS = {
    'arabcha': ('арабское', 'Arabic'), 'fors-tojikcha': ('персидско-таджикское', 'Persian-Tajik'),
    'ibroniycha': ('древнееврейское', 'Hebrew'), 'lotincha': ('латинское', 'Latin'), 'yunoncha': ('греческое', 'Greek'),
    'hindcha': ('индийское', 'Indian'), "mo'g'ulcha": ('монгольское', 'Mongolian'), "o'zbekcha": ('узбекское', 'Uzbek'),
    "o'zbekcha (turkiy)": ('узбекское (тюркское)', 'Uzbek (Turkic)'), 'aniqlanmagan': ('не установлено', 'unknown'),
}


def origin(value: str, lang: str) -> str:
    if lang == 'uz':
        return value
    parts = []
    for part in (value or 'Aniqlanmagan').split('/'):
        found = ORIGIN_PARTS.get(norm(part))
        if not found:
            return value
        parts.append(found[0 if lang == 'ru' else 1])
    text = ' / '.join(parts)
    return text[:1].upper() + text[1:]


# --- Russian grammar: meanings are written in the masculine; make girls' names feminine. ---
_KEEP = {'рукоплесканий'}
# Masculine adjectives ending in -ой; other -ой words are feminine case forms or nouns (покой, душой).
_OY_ADJ = {'дорогой', 'живой', 'молодой', 'святой', 'прямой', 'волевой', 'передовой', 'вороной'}
_SOFT = set('гкхжшчщ')


def _feminize_word(word: str) -> str:
    if not word or word[0].isupper() or word in _KEEP:
        return word
    if word.endswith('ый') and len(word) > 3 or word in _OY_ADJ:
        return word[:-2] + 'ая'
    if word.endswith('ий') and len(word) > 3:
        return word[:-2] + ('ая' if word[-3] in _SOFT else 'яя')
    return word


_FUNCTION = {'и', 'как', 'под', 'в', 'во', 'с', 'со', 'на', 'от', 'для', 'по', 'из', 'у', 'к', 'перед', 'среди', 'раньше', 'в', '—'}


def _is_adj(word: str) -> bool:
    return (word.endswith(('ый', 'ий')) and len(word) > 3 and word not in _KEEP) or word in _OY_ADJ


def feminize(text: str) -> str:
    """Make predicate adjectives feminine for girls' names.

    «изящный, как цветок» -> «изящная, как цветок», but «душевный покой» and
    «знатный бек» keep the masculine form because the adjective describes a noun.
    Active participles («украшающий душу») always change: their noun is an object.
    """
    tokens = re.findall(r'[А-Яа-яЁё]+|[^А-Яа-яЁё]+', text)
    words = [(i, t) for i, t in enumerate(tokens) if t[:1].isalpha()]
    for n, (i, word) in enumerate(words):
        if word[0].isupper() or not _is_adj(word):
            continue
        participle = word.endswith(('щий', 'вший'))
        noun_follows = False
        for j, nxt in words[n + 1:]:
            between = ''.join(tokens[i + 1:j])
            if ',' in between or '—' in between or ';' in between:
                break
            if nxt == 'и' or _is_adj(nxt):
                continue
            if nxt in _FUNCTION:
                break
            noun_follows = True
            break
        if participle or not noun_follows:
            tokens[i] = _feminize_word(word)
    return ''.join(tokens)


def meaning(uz: str, lang: str, gender: str) -> str:
    if lang == 'uz' or not uz:
        return uz
    out = []
    for seg in re.split(r',\s*', uz):
        key = seg.strip(' .').lower()
        if not key:
            continue
        pair = MEANINGS.get(norm(key)) or MEANINGS.get(key)
        if not pair:
            return ''
        text = pair[0 if lang == 'ru' else 1]
        if lang == 'ru' and gender == 'f':
            text = feminize(text)
        out.append(text)
    text = ', '.join(out)
    return (text[:1].upper() + text[1:] + '.') if text else ''


# --- Name spelling in Russian Cyrillic (Uzbek ғ/қ/ҳ/ў become г/к/х/у, apostrophes drop). ---
_RU_PAIRS = [("o'", 'у'), ("g'", 'г'), ("s'h", 'сх'), ('sh', 'ш'), ('ch', 'ч'), ('yo', 'ё'), ('yu', 'ю'), ('ya', 'я'), ('ye', 'е')]
_RU_SINGLE = {'a': 'а', 'b': 'б', 'd': 'д', 'e': 'е', 'f': 'ф', 'g': 'г', 'h': 'х', 'i': 'и', 'j': 'ж', 'k': 'к', 'l': 'л', 'm': 'м',
              'n': 'н', 'o': 'о', 'p': 'п', 'q': 'к', 'r': 'р', 's': 'с', 't': 'т', 'u': 'у', 'v': 'в', 'x': 'х', 'y': 'й', 'z': 'з',
              'c': 'с', 'w': 'в', "'": ''}


def russian(spelling: str) -> str:
    src = norm(spelling)
    out, i = [], 0
    while i < len(src):
        start = i == 0 or not src[i - 1].isalpha()
        for latin, cyr in _RU_PAIRS:
            if src.startswith(latin, i):
                out.append(cyr)
                i += len(latin)
                break
        else:
            ch = src[i]
            out.append('э' if ch == 'e' and start else _RU_SINGLE.get(ch, ch))
            i += 1
    text = ''.join(out)
    return ' '.join(w[:1].upper() + w[1:] for w in text.split(' '))


_RU_LETTER_SLUG = {'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k',
                   'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts',
                   'ч': 'ch', 'ш': 'sh', 'щ': 'shch', 'э': 'eh', 'ю': 'yu', 'я': 'ya'}
RU_ALPHABET = list('АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЭЮЯ')


def ru_letter_slug(letter: str) -> str:
    return _RU_LETTER_SLUG.get(letter.lower(), 'x')


def editorial(key: str, lang: str):
    return EDITORIAL.get(key, {}).get(lang)
