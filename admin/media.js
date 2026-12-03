// Articles and videos in three site languages (uz default, ru, en).
// Each article and video has a `lang`; a page only lists and links material in its own language.
// Pages are rendered into /_shell/<lang>.html — a template built by build_site.py with the same
// header, language switcher, footer, analytics and ads as the static pages.
import { SEED_ARTICLES, SEED_VIDEOS } from './content-seed.js';

const BASE = 'https://bolagaism.uz';
export const MEDIA_LANGS = ['uz', 'ru', 'en'];
export const MEDIA = {
  uz: { articles: '/maqolalar/', videos: '/video/', home: '/', homeLabel: 'Bosh sahifa',
        articlesLabel: 'Maqolalar', videosLabel: 'Video tavsiyalar', articleEyebrow: 'Maqola',
        articlesTitle: 'Ism tanlash bo‘yicha maqolalar', articlesLead: 'Farzandingiz uchun ism tanlashda yordam beradigan foydali tavsiyalar.',
        articlesSeo: 'Foydali maqolalar | Bolagaism.uz', articlesDesc: 'Ism tanlash va o‘zbek ismlari haqida foydali maqolalar: ma’no, talaffuz va yozilishni solishtirish bo‘yicha ota-onalar uchun maslahatlar.',
        videosTitle: 'Foydali videolar', videosLead: 'Ism tanlash va farzand tarbiyasi bo‘yicha tanlangan videolar.',
        videosSeo: 'Video tavsiyalar | Bolagaism.uz', videosDesc: 'Farzandga ism tanlash va o‘zbek ismlari haqida tanlangan foydali videolar: maslahatlar, ismlar ma’nosi va an’analar.',
        noArticles: 'Hozircha maqolalar yo‘q.', noVideos: 'Hozircha videolar yo‘q.', updated: 'Yangilangan', allArticles: 'Barcha maqolalar', allVideos: 'Barcha videolar',
        prev: 'Oldingi', next: 'Keyingi', usefulArticles: 'Foydali maqolalar', videoEyebrow: 'Video tavsiyalar', watchOn: 'YouTube’da ko‘rish' },
  ru: { articles: '/ru/stati/', videos: '/ru/video/', home: '/ru/', homeLabel: 'Главная',
        articlesLabel: 'Статьи', videosLabel: 'Видео', articleEyebrow: 'Статья',
        articlesTitle: 'Статьи о выборе имени', articlesLead: 'Полезные советы, которые помогут выбрать имя для ребёнка.',
        articlesSeo: 'Статьи о выборе имени ребёнку | Bolagaism.uz', articlesDesc: 'Статьи о выборе имени ребёнку и об узбекских именах: значение, звучание и написание, составные имена и новый узбекский алфавит.',
        videosTitle: 'Полезные видео', videosLead: 'Подборка видео о выборе имени для ребёнка и об именах в узбекской и мусульманской традиции.',
        videosSeo: 'Видео о выборе имени ребёнку | Bolagaism.uz', videosDesc: 'Подборка видео на русском языке: как выбрать имя ребёнку, советы психологов и богословов, мусульманские и узбекские имена и их значения.',
        noArticles: 'Статей пока нет.', noVideos: 'Видео пока нет.', updated: 'Обновлено', allArticles: 'Все статьи', allVideos: 'Все видео',
        prev: 'Назад', next: 'Вперёд', usefulArticles: 'Полезные статьи', videoEyebrow: 'Видео', watchOn: 'Смотреть на YouTube' },
  en: { articles: '/en/articles/', videos: '/en/videos/', home: '/en/', homeLabel: 'Home',
        articlesLabel: 'Articles', videosLabel: 'Videos', articleEyebrow: 'Article',
        articlesTitle: 'Articles about choosing a name', articlesLead: 'Practical advice to help you choose a name for your baby.',
        articlesSeo: 'Articles about choosing a baby name | Bolagaism.uz', articlesDesc: 'Articles about choosing a baby name and about Uzbek names: meaning, sound and spelling, compound names and the new Uzbek alphabet.',
        videosTitle: 'Useful videos', videosLead: 'A selection of videos about choosing a baby name and about names in Uzbek and Muslim tradition.',
        videosSeo: 'Videos about choosing a baby name | Bolagaism.uz', videosDesc: 'A selection of English videos: how to choose a baby name, expert tips, common mistakes and Muslim baby names with their meanings.',
        noArticles: 'No articles yet.', noVideos: 'No videos yet.', updated: 'Updated', allArticles: 'All articles', allVideos: 'All videos',
        prev: 'Previous', next: 'Next', usefulArticles: 'Useful articles', videoEyebrow: 'Video', watchOn: 'Watch on YouTube' },
};

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// 2027 Uzbek Latin alphabet (law O‘RQ-1184): O‘ → Ö, G‘ → Ğ, Sh → Ş, Ch → Ç. Same rules as seo_enrich.to_new().
export function toNew(text) {
  return String(text ?? '')
    .replace(/O['‘ʻ’`ʼ]/g, 'Ö').replace(/o['‘ʻ’`ʼ]/g, 'ö')
    .replace(/G['‘ʻ’`ʼ]/g, 'Ğ').replace(/g['‘ʻ’`ʼ]/g, 'ğ')
    .replace(/S[hH]/g, 'Ş').replace(/sh/g, 'ş')
    .replace(/C[hH]/g, 'Ç').replace(/ch/g, 'ç');
}
// Pages are served in the current Latin alphabet (what people search for); page.js converts them
// in the browser for readers who chose the new alphabet in the language menu.
const shown = (lang, text) => String(text ?? '');

const CYR = { а:'a', б:'b', в:'v', г:'g', ғ:'g', д:'d', е:'e', ё:'yo', ж:'zh', з:'z', и:'i', й:'y', к:'k', қ:'q', л:'l', м:'m', н:'n', о:'o', ў:'o', п:'p', р:'r', с:'s', т:'t', у:'u', ф:'f', х:'kh', ҳ:'h', ц:'ts', ч:'ch', ш:'sh', щ:'shch', ъ:'', ы:'y', ь:'', э:'e', ю:'yu', я:'ya' };
export function mediaSlug(value) {
  const text = String(value || '').toLowerCase().replace(/[а-яёғқўҳ]/g, (c) => CYR[c] ?? '');
  return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 90) || 'video';
}

// ------------------------------------------------------------------ schema & seed
// Schema changes and built-in seed content run once per database, not once per worker instance:
// a marker row in site_meta records what is done, so a cold instance needs a single SELECT.
// (Re-running the migration with all the seed articles on every cold start took up to 20 s.)
// Change MEDIA_SCHEMA when migrate() or the seed content in content-seed.js changes.
const MEDIA_SCHEMA = '2026-12-04';  // + 12 articles (duas, name change, twins, name and surname)
export async function runOnce(env, key, version, fn) {
  try {
    const row = await env.DB.prepare('SELECT value FROM site_meta WHERE key=?').bind(key).first();
    if (row && row.value === version) return;
  } catch (_) { /* site_meta does not exist yet */ }
  await fn();
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS site_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)').run();
  await env.DB.prepare('INSERT INTO site_meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(key, version).run();
}
let ready = null;
export function ensureMedia(env) {
  if (!env.DB) return Promise.resolve();
  if (!ready) ready = runOnce(env, 'media_schema', MEDIA_SCHEMA, () => migrate(env)).catch((error) => { ready = null; throw error; });
  return ready;
}
async function tryRun(env, sql) { try { await env.DB.prepare(sql).run(); } catch (_) { /* column already exists */ } }
async function migrate(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS articles (id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, excerpt TEXT NOT NULL DEFAULT '', content TEXT NOT NULL DEFAULT '', category TEXT NOT NULL DEFAULT '', cover_image TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','published','archived')), seo_title TEXT NOT NULL DEFAULT '', seo_description TEXT NOT NULL DEFAULT '', author_email TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, published_at TEXT)`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS article_revisions (id INTEGER PRIMARY KEY AUTOINCREMENT, article_id TEXT NOT NULL, snapshot_json TEXT NOT NULL, action TEXT NOT NULL, editor_email TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS videos (id TEXT PRIMARY KEY, video_id TEXT NOT NULL UNIQUE, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')), sort_order INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, published_at TEXT)`).run();
  await tryRun(env, `ALTER TABLE articles ADD COLUMN lang TEXT NOT NULL DEFAULT 'uz'`);
  await tryRun(env, `ALTER TABLE articles ADD COLUMN translation_group TEXT NOT NULL DEFAULT ''`);
  await tryRun(env, `ALTER TABLE videos ADD COLUMN lang TEXT NOT NULL DEFAULT 'uz'`);
  await tryRun(env, `CREATE INDEX IF NOT EXISTS idx_articles_lang_status ON articles(lang, status)`);
  await tryRun(env, `CREATE INDEX IF NOT EXISTS idx_videos_lang_status ON videos(lang, status, sort_order)`);
  const now = new Date().toISOString();
  const statements = [];
  for (const a of SEED_ARTICLES) {
    // Older databases already hold some built-in articles without a language group.
    statements.push(env.DB.prepare(`UPDATE articles SET translation_group=? WHERE id=? AND translation_group=''`).bind(a.group, a.id));
    statements.push(env.DB.prepare(`INSERT OR IGNORE INTO articles (id, slug, title, excerpt, content, category, cover_image, status, seo_title, seo_description, author_email, updated_at, published_at, lang, translation_group) VALUES (?, ?, ?, ?, ?, ?, '', 'published', ?, ?, 'bolagaism.uz', ?, ?, ?, ?)`)
      .bind(a.id, a.slug, a.title, a.excerpt, a.content, a.category, a.seo_title, a.seo_description, now, now, a.lang, a.group));
  }
  for (const v of SEED_VIDEOS) {
    statements.push(env.DB.prepare(`INSERT OR IGNORE INTO videos (id, video_id, title, description, status, sort_order, updated_at, published_at, lang) VALUES (?, ?, ?, ?, 'published', ?, ?, ?, ?)`)
      .bind('builtin-video-' + v.video_id, v.video_id, v.title, v.description, v.order, now, now, v.lang));
  }
  await env.DB.batch(statements);
}

// ------------------------------------------------------------------------- queries
async function publishedArticles(env, lang) {
  return (await env.DB.prepare(`SELECT slug, title, excerpt, category, cover_image, published_at, updated_at, translation_group FROM articles WHERE status='published' AND lang=? ORDER BY published_at DESC, updated_at DESC`).bind(lang).all()).results || [];
}
async function publishedVideos(env, lang) {
  return (await env.DB.prepare(`SELECT video_id, title, description, published_at FROM videos WHERE status='published' AND lang=? ORDER BY sort_order ASC, published_at DESC`).bind(lang).all()).results || [];
}
const articleUrl = (lang, slug) => `${MEDIA[lang].articles}${encodeURIComponent(slug)}/`;
const videoUrl = (lang, title) => `${MEDIA[lang].videos}${encodeURIComponent(mediaSlug(title))}/`;

// ---------------------------------------------------------------------- page shell
export async function renderShell(request, env, lang, { path, title, description, main, schema, alternates, switchTo }) {
  const res = await env.ASSETS.fetch(new Request(new URL(`/_shell/${lang}/`, request.url)));
  if (!res.ok) return null;
  let html = await res.text();
  const canonical = BASE + path;
  const hreflang = alternates ? Object.entries(alternates).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${BASE}${p}">`).join('') + (alternates.uz ? `<link rel="alternate" hreflang="x-default" href="${BASE}${alternates.uz}">` : '') : '';
  html = html.split(`${BASE}/_shell/${lang}/`).join(canonical)
    .replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="index, follow, max-image-preview:large">')
    .replace(/(<link rel="canonical" href="[^"]*">)/, `$1${hreflang}`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`)
    .split('__TTL__').join(esc(title))
    .split('__DSC__').join(esc(description));
  for (const l of MEDIA_LANGS) html = html.split(`__SW_${l}__`).join(esc((switchTo || {})[l] || MEDIA[l].home));
  html = html.replace('__MAIN__', main);
  return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}
function crumbs(items) {
  return `<nav class="breadcrumbs">${items.map(([label, href], i) => (i < items.length - 1 ? `<a href="${href}">${esc(label)}</a>` : `<span aria-current="page">${esc(label)}</span>`)).join(' <span aria-hidden="true">›</span> ')}</nav>`;
}
function inline(lang, text) {
  // Escapes text and turns [label](/path) into a link; only the label is converted to the new alphabet.
  return String(text).split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)\s]+\))/).map((part) => {
    const m = part.match(/^\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]+)\)$/);
    return m ? `<a href="${esc(m[2])}">${esc(shown(lang, m[1]))}</a>` : esc(shown(lang, part));
  }).join('');
}
function formatContent(lang, text) {
  // Blank-line separated blocks; a short first line without a final period is a heading.
  return String(text || '').replace(/\r/g, '').split(/\n\s*\n/).map((block) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (!lines.length) return '';
    let out = '';
    if (lines.length > 1 && lines[0].length < 90 && !/[.!?:]$/.test(lines[0])) out += `<h2>${inline(lang, lines.shift())}</h2>`;
    return out + lines.map((l) => `<p>${inline(lang, l)}</p>`).join('');
  }).join('');
}
function articleCard(lang, row, tag = 'h2') {
  const href = articleUrl(lang, row.slug); const title = shown(lang, row.title);
  const image = row.cover_image ? `<img src="${esc(row.cover_image)}" alt="${esc(title)}" loading="lazy">` : '<span class="article-placeholder" aria-hidden="true">📖</span>';
  return `<article class="video-card article-card"><a class="video-thumb article-thumb" href="${href}" aria-label="${esc(title)}">${image}</a><${tag}><a href="${href}">${esc(title)}</a></${tag}>${row.excerpt ? `<p>${esc(shown(lang, row.excerpt))}</p>` : ''}</article>`;
}
function videoCard(lang, row, tag = 'h2') {
  const href = videoUrl(lang, row.title); const title = shown(lang, row.title);
  return `<article class="video-card"><a class="video-thumb" href="${href}" data-video-id="${esc(row.video_id)}" aria-label="${esc(title)}"><img src="https://i.ytimg.com/vi/${encodeURIComponent(row.video_id)}/hqdefault.jpg" alt="${esc(title)}" loading="lazy"><span class="video-play" aria-hidden="true">▶</span></a><${tag}><a href="${href}">${esc(title)}</a></${tag}>${row.description ? `<p>${esc(shown(lang, row.description))}</p>` : ''}</article>`;
}
const pub = { '@type': 'Organization', name: 'Bolagaism.uz', url: BASE + '/' };

// ------------------------------------------------------------------------ routing
// Returns the language and kind of a media URL, or null.
export function mediaRoute(pathname) {
  for (const lang of MEDIA_LANGS) {
    for (const kind of ['articles', 'videos']) {
      const root = MEDIA[lang][kind];
      if (pathname === root || pathname === root.slice(0, -1)) return { lang, kind, slug: null };
      if (pathname.startsWith(root)) { const rest = pathname.slice(root.length).replace(/\/$/, ''); if (rest && !rest.includes('/')) return { lang, kind, slug: decodeURIComponent(rest) }; }
    }
  }
  return null;
}

export async function mediaPage(request, env, url) {
  const route = mediaRoute(url.pathname); if (!route || !env.DB) return null;
  await ensureMedia(env);
  const { lang, kind, slug } = route; const T = MEDIA[lang];
  const expected = slug ? `${T[kind]}${encodeURIComponent(slug)}/` : T[kind];
  if (!slug && url.pathname !== T[kind]) return Response.redirect(`${url.origin}${T[kind]}`, 301);
  if (kind === 'articles') return slug ? articlePage(request, env, url, lang, slug, expected) : articleIndex(request, env, lang);
  return slug ? videoPage(request, env, url, lang, slug) : videoIndex(request, env, lang);
}

async function articleIndex(request, env, lang) {
  const T = MEDIA[lang]; const rows = await publishedArticles(env, lang);
  const main = `<section class="paper readable collection-index">${crumbs([[T.homeLabel, T.home], [T.articlesLabel, T.articles]])}<span class="eyebrow">${esc(T.usefulArticles)}</span><h1>${esc(T.articlesTitle)}</h1><p class="meaning-lead">${esc(T.articlesLead)}</p><div class="media-card-grid" data-article-list>${rows.map((r) => articleCard(lang, r)).join('') || `<p>${esc(T.noArticles)}</p>`}</div></section>`;
  const alternates = Object.fromEntries(MEDIA_LANGS.map((l) => [l, MEDIA[l].articles]));
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: T.articlesSeo, description: T.articlesDesc, url: BASE + T.articles, inLanguage: lang, mainEntity: { '@type': 'ItemList', itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: shown(lang, r.title), url: BASE + articleUrl(lang, r.slug) })) } };
  return renderShell(request, env, lang, { path: T.articles, title: T.articlesSeo, description: T.articlesDesc, main, schema, alternates, switchTo: alternates });
}

// Thematic name lists built by build_site.py (seo/themes.json), linked under the matching articles.
const THEME_LINKS = {
  'prophet-names': {
    uz: [['Payg‘ambarlar ismlari', '/mavzuli-ismlar/paygambarlar-ismlari/'], ['Sahobalar va ahli bayt ismlari', '/mavzuli-ismlar/sahobalar-ismlari/'], ['Abdu bilan boshlanadigan ismlar', '/mavzuli-ismlar/abdu-bilan-boshlanadigan-ismlar/']],
    ru: [['Имена пророков', '/ru/podborki-imen/imena-prorokov/'], ['Имена сподвижников и семьи Пророка', '/ru/podborki-imen/imena-spodvizhnikov/'], ['Имена на Абд-', '/ru/podborki-imen/imena-s-abd/']],
    en: [['Names of the prophets', '/en/name-lists/names-of-prophets/'], ['Names of the Companions', '/en/name-lists/names-of-companions/'], ['Abd- names', '/en/name-lists/abd-names/']],
  },
};
const LIST_HEADING = { uz: 'Ismlar ro‘yxatlari', ru: 'Подборки имён', en: 'Name lists' };
function relatedLists(lang, group) {
  const links = (THEME_LINKS[group] || {})[lang];
  if (!links) return '';
  return `<section class="theme-links"><h2>${esc(shown(lang, LIST_HEADING[lang]))}</h2><nav class="concept-nav">${links.map(([label, href]) => `<a href="${href}">${esc(shown(lang, label))}</a>`).join('')}</nav></section>`;
}
async function articlePage(request, env, url, lang, slug, expected) {
  const T = MEDIA[lang];
  const row = await env.DB.prepare(`SELECT * FROM articles WHERE slug=? AND status='published'`).bind(slug).first();
  if (!row) return null;
  const rowLang = row.lang || 'uz';
  if (rowLang !== lang) return Response.redirect(`${url.origin}${articleUrl(rowLang, row.slug)}`, 301); // the article lives in another language
  if (url.pathname !== expected) return Response.redirect(`${url.origin}${expected}`, 301);
  let alternates = null; const switchTo = Object.fromEntries(MEDIA_LANGS.map((l) => [l, MEDIA[l].articles]));
  if (row.translation_group) {
    const siblings = (await env.DB.prepare(`SELECT slug, lang FROM articles WHERE translation_group=? AND status='published'`).bind(row.translation_group).all()).results || [];
    alternates = {}; for (const s of siblings) { alternates[s.lang || 'uz'] = articleUrl(s.lang || 'uz', s.slug); switchTo[s.lang || 'uz'] = articleUrl(s.lang || 'uz', s.slug); }
    if (Object.keys(alternates).length < 2) alternates = null;
  }
  const title = shown(lang, row.title); const description = shown(lang, row.seo_description || row.excerpt);
  const main = `<article class="paper readable">${crumbs([[T.homeLabel, T.home], [T.articlesLabel, T.articles], [title, expected]])}<span class="eyebrow">${esc(shown(lang, row.category || T.articleEyebrow))}</span><h1>${esc(title)}</h1><p class="meaning-lead">${esc(shown(lang, row.excerpt))}</p><div class="article-content">${formatContent(lang, row.content)}</div>${relatedLists(lang, row.translation_group)}<small>${esc(T.updated)}: ${esc(String(row.updated_at || '').slice(0, 10))}</small></article>`;
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: title, description, datePublished: row.published_at || row.updated_at || undefined, dateModified: row.updated_at || undefined, inLanguage: lang, mainEntityOfPage: { '@type': 'WebPage', '@id': BASE + expected }, author: pub, publisher: pub };
  return renderShell(request, env, lang, { path: expected, title: shown(lang, row.seo_title || `${row.title} | Bolagaism.uz`), description, main, schema, alternates, switchTo });
}

async function videoIndex(request, env, lang) {
  const T = MEDIA[lang]; const rows = await publishedVideos(env, lang);
  const main = `<section class="paper collection-index">${crumbs([[T.homeLabel, T.home], [T.videosLabel, T.videos]])}<span class="eyebrow">${esc(T.videoEyebrow)}</span><h1>${esc(T.videosTitle)}</h1><p class="meaning-lead">${esc(T.videosLead)}</p><div class="media-card-grid" data-video-list>${rows.map((r) => videoCard(lang, r)).join('') || `<p>${esc(T.noVideos)}</p>`}</div></section>`;
  const alternates = Object.fromEntries(MEDIA_LANGS.map((l) => [l, MEDIA[l].videos]));
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: T.videosSeo, description: T.videosDesc, url: BASE + T.videos, inLanguage: lang, mainEntity: { '@type': 'ItemList', itemListElement: rows.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: shown(lang, r.title), url: BASE + videoUrl(lang, r.title) })) } };
  return renderShell(request, env, lang, { path: T.videos, title: T.videosSeo, description: T.videosDesc, main, schema, alternates, switchTo: alternates });
}

async function videoPage(request, env, url, lang, slug) {
  const T = MEDIA[lang];
  const all = (await env.DB.prepare(`SELECT video_id, title, description, published_at, lang FROM videos WHERE status='published'`).all()).results || [];
  const row = all.find((v) => mediaSlug(v.title) === slug || v.video_id === slug);
  if (!row) return null;
  const rowLang = row.lang || 'uz'; const path = videoUrl(rowLang, row.title);
  if (rowLang !== lang || url.pathname !== path) return Response.redirect(`${url.origin}${path}`, 301);
  const title = shown(lang, row.title); const description = shown(lang, row.description) || title;
  const thumb = `https://i.ytimg.com/vi/${encodeURIComponent(row.video_id)}/hqdefault.jpg`;
  const more = (await publishedVideos(env, lang)).filter((v) => v.video_id !== row.video_id).slice(0, 6);
  const main = `<article class="paper readable video-page">${crumbs([[T.homeLabel, T.home], [T.videosLabel, T.videos], [title, path]])}<span class="eyebrow">${esc(T.videoEyebrow)}</span><div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(row.video_id)}?rel=0" title="${esc(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><h1>${esc(title)}</h1><p class="meaning-lead">${esc(description)}</p><p><a href="https://www.youtube.com/watch?v=${encodeURIComponent(row.video_id)}" target="_blank" rel="noopener">${esc(T.watchOn)} ↗</a></p></article>${more.length ? `<section class="paper"><h2>${esc(T.allVideos)}</h2><div class="media-card-grid" data-video-list>${more.map((v) => videoCard(lang, v, 'h3')).join('')}</div></section>` : ''}`;
  const schema = { '@context': 'https://schema.org', '@type': 'VideoObject', name: title, description, thumbnailUrl: [thumb], embedUrl: `https://www.youtube.com/embed/${encodeURIComponent(row.video_id)}`, contentUrl: `https://www.youtube.com/watch?v=${encodeURIComponent(row.video_id)}`, uploadDate: row.published_at || undefined, inLanguage: lang, publisher: pub };
  const switchTo = Object.fromEntries(MEDIA_LANGS.map((l) => [l, MEDIA[l].videos]));
  return renderShell(request, env, lang, { path, title: `${title} | Bolagaism.uz`, description, main, schema, alternates: null, switchTo });
}

// -------------------------------------------------- carousels injected into pages
export async function mediaCarousels(env, lang) {
  if (!env.DB) return { videos: '', articles: '' };
  try {
    await ensureMedia(env);
    const T = MEDIA[lang];
    const [videos, articles] = await Promise.all([publishedVideos(env, lang), publishedArticles(env, lang)]);
    const head = (label, href, all, attr) => `<div class="video-carousel-head"><div><span class="eyebrow">${esc(label)}</span></div><div class="video-carousel-controls"><a class="carousel-index-link" href="${href}">${esc(all)}</a><button type="button" class="video-scroll" ${attr}="prev" aria-label="${esc(T.prev)}">←</button><button type="button" class="video-scroll" ${attr}="next" aria-label="${esc(T.next)}">→</button></div></div>`;
    return {
      videos: videos.length ? `<section class="video-carousel" aria-label="${esc(T.videosLabel)}">${head(T.videoEyebrow, T.videos, T.allVideos, 'data-video-scroll')}<div class="video-track" data-video-track>${videos.slice(0, 12).map((v) => videoCard(lang, v, 'h3')).join('')}</div></section>` : '',
      articles: articles.length ? `<section class="video-carousel article-carousel" aria-label="${esc(T.usefulArticles)}">${head(T.usefulArticles, T.articles, T.allArticles, 'data-article-scroll')}<div class="video-track article-track" data-article-track>${articles.slice(0, 12).map((a) => articleCard(lang, a, 'h3')).join('')}</div></section>` : '',
    };
  } catch (_) { return { videos: '', articles: '' }; }
}

// ------------------------------------------------------------------------ sitemap
export async function mediaSitemapUrls(env) {
  await ensureMedia(env);
  const urls = [];
  for (const lang of MEDIA_LANGS) {
    const [articles, videos] = await Promise.all([publishedArticles(env, lang), publishedVideos(env, lang)]);
    if (articles.length) urls.push(MEDIA[lang].articles, ...articles.map((a) => articleUrl(lang, a.slug)));
    if (videos.length) urls.push(MEDIA[lang].videos, ...videos.map((v) => videoUrl(lang, v.title)));
  }
  return urls;
}
