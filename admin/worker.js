import { MEDIA, ensureMedia, mediaCarousels, mediaPage, mediaSitemapUrls, mediaSlug, renderShell, runOnce } from './media.js';
const ADMIN_EMAIL = 'khdjkbr@yandex.com';
const SESSION_DAYS = 7;
const INDEXNOW_KEY = '2c155b3f192c4d3e9e3a0ceb8733f171';
const INDEXNOW_KEY_LOCATION = 'https://bolagaism.uz/2c155b3f192c4d3e9e3a0ceb8733f171.txt';

const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
function normalizeOriginValue(value) {
  const seen = new Set();
  return String(value || '').split('/').map((part) => part.trim()).filter(Boolean).filter((part) => {
    const key = part.toLocaleLowerCase(); if (seen.has(key)) return false; seen.add(key); return true;
  }).join(' / ');
}
function originCandidates(value) {
  return [...new Set(String(value || '').split('/').map((part) => part.trim()).filter(Boolean))];
}
async function submitIndexNow(paths) {
  const urlList = [...new Set(paths)].filter(Boolean).map((path) => `https://bolagaism.uz${path.startsWith('/') ? path : `/${path}`}`);
  if (!urlList.length) return;
  try {
    await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: 'bolagaism.uz', key: INDEXNOW_KEY, keyLocation: INDEXNOW_KEY_LOCATION, urlList }) });
  } catch (_) { /* IndexNow is best-effort and must not block publishing. */ }
}
function accessEmail(request) { return request.headers.get('Cf-Access-Authenticated-User-Email') || request.headers.get('cf-access-authenticated-user-email') || ''; }
function cookie(request, name) { const value = request.headers.get('Cookie') || ''; const match = value.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`)); return match ? decodeURIComponent(match[1]) : ''; }
async function digest(value) { const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value)); return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join(''); }
async function sessionUser(request, env) {
  const trusted = accessEmail(request).toLowerCase();
  if (trusted === ADMIN_EMAIL) return ADMIN_EMAIL;
  const token = cookie(request, 'oshxona_session');
  if (!token || !env.DB) return '';
  const row = await env.DB.prepare('SELECT email, expires_at FROM admin_sessions WHERE token_hash = ?').bind(await digest(token)).first();
  if (!row || row.email.toLowerCase() !== ADMIN_EMAIL || new Date(row.expires_at).getTime() <= Date.now()) return '';
  return row.email;
}
async function sessionCookie(email, env) {
  const token = `${crypto.randomUUID()}${crypto.randomUUID()}`;
  await env.DB.prepare('INSERT INTO admin_sessions (token_hash, email, expires_at) VALUES (?, ?, ?)').bind(await digest(token), email, new Date(Date.now() + SESSION_DAYS * 86400000).toISOString()).run();
  return `oshxona_session=${encodeURIComponent(token)}; Path=/; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;
}
function b64url(bytes) { let binary = ''; for (const byte of bytes) binary += String.fromCharCode(byte); return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, ''); }
function textB64url(value) { return b64url(new TextEncoder().encode(value)); }
function pemToBuffer(pem) { const normalized = String(pem).replace(/\\n/g, '\n').replace(/\\r/g, ''); const clean = normalized.replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, ''); const binary = atob(clean); return Uint8Array.from(binary, (c) => c.charCodeAt(0)).buffer; }
async function googleAccessToken(env) {
  if (!env.GA_CLIENT_EMAIL || !env.GA_PRIVATE_KEY) return null;
  const now = Math.floor(Date.now() / 1000);
  const header = textB64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const payload = textB64url(JSON.stringify({ iss: env.GA_CLIENT_EMAIL, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }));
  const key = await crypto.subtle.importKey('pkcs8', pemToBuffer(env.GA_PRIVATE_KEY), { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['sign']);
  const signingInput = header + '.' + payload;
  const signature = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', key, new TextEncoder().encode(signingInput));
  const assertion = signingInput + '.' + b64url(new Uint8Array(signature));
  const response = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: 'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion=' + encodeURIComponent(assertion) });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Google authorization failed (${response.status}): ${details.slice(0, 240)}`);
  }
  const data = await response.json(); return data.access_token;
}
async function googleAnalyticsReport(env) {
  const missing = ['GA_PROPERTY_ID', 'GA_CLIENT_EMAIL', 'GA_PRIVATE_KEY'].filter((key) => !env[key]);
  if (missing.length) return { configured: false, missing };
  const token = await googleAccessToken(env);
  const response = await fetch('https://analyticsdata.googleapis.com/v1beta/properties/' + encodeURIComponent(env.GA_PROPERTY_ID) + ':runReport', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }], dimensions: [{ name: 'date' }], metrics: [{ name: 'activeUsers' }, { name: 'sessions' }, { name: 'screenPageViews' }] }) });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Google Analytics report failed (${response.status}): ${details.slice(0, 240)}`);
  }
  const data = await response.json(); const daily = (data.rows || []).map((row) => { const values = (row.metricValues || []).map((item) => Number(item.value || 0)); return { date: row.dimensionValues?.[0]?.value || '', activeUsers: values[0] || 0, sessions: values[1] || 0, pageViews: values[2] || 0 }; });
  const totals = daily.reduce((sum, row) => ({ activeUsers: sum.activeUsers + row.activeUsers, sessions: sum.sessions + row.sessions, pageViews: sum.pageViews + row.pageViews }), { activeUsers: 0, sessions: 0, pageViews: 0 });
  return { configured: true, period: '7days', ...totals, daily };
}
async function yandexMetrikaReport(env) {
  const counterId = String(env.YANDEX_METRIKA_COUNTER_ID || '112365590').trim();
  if (!env.YANDEX_METRIKA_TOKEN) return { configured: false, counterId, missing: ['YANDEX_METRIKA_TOKEN'] };
  const params = new URLSearchParams({ ids: counterId, date1: '6daysAgo', date2: 'today', group: 'day', metrics: 'ym:s:users,ym:s:visits,ym:s:pageviews', accuracy: 'high', lang: 'ru' });
  const response = await fetch('https://api-metrika.yandex.net/stat/v1/data/bytime?' + params.toString(), { headers: { Authorization: 'OAuth ' + env.YANDEX_METRIKA_TOKEN, Accept: 'application/json' } });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Yandex Metrica report failed (${response.status}): ${details.slice(0, 240)}`);
  }
  const data = await response.json();
  const totals = (data.totals?.[0] || []).map((value) => Number(value || 0));
  const series = data.data?.[0]?.metrics || [];
  const dates = data.data?.[0]?.dimensions || [];
  const daily = (dates.length ? dates : Array.from({ length: Math.max(...series.map((items) => items.length), 0) }, () => ({}))).map((dimension, index) => ({ date: dimension?.[0]?.name || '', users: Number(series[0]?.[index] || 0), visits: Number(series[1]?.[index] || 0), pageViews: Number(series[2]?.[index] || 0) }));
  return { configured: true, counterId, period: '7days', users: totals[0] || 0, visits: totals[1] || 0, pageViews: totals[2] || 0, daily, sampled: Boolean(data.sampled), dataLag: data.data_lag || 0 };
}
async function seedBuiltInArticles(env) {
  const now = new Date().toISOString();
  const content = `Ism tanlashda oilangiz uchun muhim bo‘lgan ma’no, qulay talaffuz va yozilishni birgalikda ko‘rib chiqing. Quyidagi oddiy tartib variantlarni solishtirishga yordam beradi.

Avval kichik ro‘yxat tuzing
Bir necha yoqqan ismni tanlanganlarga qo‘shing. Har birining ma’nosini o‘qing va sizga aynan nimasi yoqqanini yozib qo‘ying. Ma’nosi muhim bo‘lsa, uning manbasi borligini ham tekshiring.

Familiya bilan birga ayting
Ismni familiya bilan ovoz chiqarib aytib ko‘ring. Kundalik murojaatda talaffuzi sizga qulaymi? Oila a’zolari uni qanday qisqartirishini ham muhokama qilishingiz mumkin.

Yozilish variantlarini solishtiring
Lotin va kirill yozuvida ishlatadigan shaklingizni oldindan kelishib oling. Bir ism turli tillarda turlicha yozilishi mumkin; o‘xshash yozilgan barcha ismlar bir xil ma’noni anglatmaydi.

Tanlovni birgalikda muhokama qiling
Yoqtirgan ismingiz sahifasini Telegram orqali yaqinlaringizga yuborishingiz mumkin. Tanlanganlar shu brauzerda saqlanadi, shuning uchun yakuniy ro‘yxatingizni alohida yozib qo‘yish foydali.`;
  await env.DB.prepare('INSERT OR IGNORE INTO articles (id, slug, title, excerpt, content, category, cover_image, status, seo_title, seo_description, author_email, updated_at, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind('builtin-ism-tanlash', 'ism-tanlash', 'Farzandga ism tanlash', 'Ism ma’nosi, talaffuzi va yozilishini solishtirish bo‘yicha amaliy yo‘riqnoma.', content, 'Ota-onalar uchun', '', 'published', 'Farzandga ism tanlash: amaliy yo‘riqnoma | Bolagaism.uz', 'Ismlarni ma’nosi, talaffuzi va yozilishi bo‘yicha solishtirish uchun amaliy yo‘riqnoma.', 'system', now, now).run();
}
async function authApi(request, env, url) {
  if (!env.DB) return json({ error: 'Admin database is not configured yet' }, 503);
  if (request.method === 'GET' && url.pathname === '/api/oshxona/auth/status') {
    const user = await sessionUser(request, env);
    const admin = await env.DB.prepare('SELECT email FROM admin_users WHERE email = ?').bind(ADMIN_EMAIL).first();
    return json({ authenticated: Boolean(user), user: user || null, setupRequired: !admin });
  }
  if (request.method === 'POST' && url.pathname === '/api/oshxona/auth/setup') {
    const body = await request.json(); const email = String(body.email || '').trim().toLowerCase(); const password = String(body.password || '');
    if (email !== ADMIN_EMAIL) return json({ error: 'Этот email не разрешён' }, 403);
    if (password.length < 10) return json({ error: 'Пароль должен содержать не менее 10 символов' }, 400);
    const existing = await env.DB.prepare('SELECT email FROM admin_users WHERE email = ?').bind(ADMIN_EMAIL).first();
    if (existing) return json({ error: 'Первичная настройка уже выполнена' }, 409);
    await env.DB.prepare('INSERT INTO admin_users (email, password_hash) VALUES (?, ?)').bind(ADMIN_EMAIL, await digest(password)).run();
    await env.DB.prepare('INSERT INTO audit_log (action, entity_type, entity_id, editor_email, metadata_json) VALUES (?, ?, ?, ?, ?)').bind('created', 'admin_user', ADMIN_EMAIL, ADMIN_EMAIL, '{}').run();
    return json({ ok: true }, 201, { 'Set-Cookie': await sessionCookie(ADMIN_EMAIL, env) });
  }
  if (request.method === 'POST' && url.pathname === '/api/oshxona/auth/login') {
    const body = await request.json(); const email = String(body.email || '').trim().toLowerCase(); const password = String(body.password || '');
    const row = await env.DB.prepare('SELECT email, password_hash FROM admin_users WHERE email = ?').bind(email).first();
    if (!row || email !== ADMIN_EMAIL || (await digest(password)) !== row.password_hash) return json({ error: 'Неверный email или пароль' }, 401);
    return json({ ok: true, user: email }, 200, { 'Set-Cookie': await sessionCookie(email, env) });
  }
  if (request.method === 'POST' && url.pathname === '/api/oshxona/auth/logout') {
    const token = cookie(request, 'oshxona_session'); if (token) await env.DB.prepare('DELETE FROM admin_sessions WHERE token_hash = ?').bind(await digest(token)).run();
    return json({ ok: true }, 200, { 'Set-Cookie': 'oshxona_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' });
  }
  return null;
}
async function api(request, env) {
  const url = new URL(request.url); const authResponse = await authApi(request, env, url); if (authResponse) return authResponse;
  const email = await sessionUser(request, env); if (!email) return json({ error: 'Authentication required' }, 401);
  const articlesApi = url.pathname.startsWith('/api/oshxona/articles');
  const videosApi = url.pathname.startsWith('/api/oshxona/videos');
  const collectionsApi = url.pathname.startsWith('/api/oshxona/collections');
  if (request.method === 'GET' && url.pathname === '/api/oshxona/origin-reviews') {
    const source = await env.ASSETS.fetch(new Request(new URL('/names_data.js', request.url))); const text = await source.text(); const match = text.match(/window\.ALL_NAMES\s*=\s*(\[.*\])\s*;?\s*$/s); if (!match) return json({ error: 'Names data is unavailable' }, 503);
    const all = JSON.parse(match[1]); const flagged = all.filter((item) => originCandidates(item.lang).length > 1 || normalizeOriginValue(item.lang) !== String(item.lang || '').trim()); const rows = flagged.slice(0, 200).map((item) => {
      const candidates = originCandidates(item.lang); const share = Math.round(100 / Math.max(candidates.length, 1));
      return { id: String(item.id), name: item.l, gender: item.g, raw_origin: item.lang || '', normalized_origin: normalizeOriginValue(item.lang), candidates: candidates.map((origin, index) => ({ origin, confidence: index === candidates.length - 1 ? 100 - share * (candidates.length - 1) : share })), reason: candidates.length > 1 ? 'Bir nechta kelib chiqish ko‘rsatilgan' : 'Takroriy qiymat', source: 'Avtomatik katalog tekshiruvi' };
    });
    return json({ user: email, rows, total: flagged.length, shown: rows.length, note: 'Foizlar boshlang‘ich taxmin bo‘lib, qo‘lda tasdiqlanishi kerak.' });
  }
  if (request.method === 'GET' && url.pathname === '/api/oshxona/analytics/google') {
    try { return json(await googleAnalyticsReport(env)); } catch (error) { return json({ configured: true, error: `Google Analytics API: ${error.message}` }, 502); }
  }
  if (request.method === 'GET' && url.pathname === '/api/oshxona/analytics/yandex') {
    try { return json(await yandexMetrikaReport(env)); } catch (error) { return json({ configured: true, error: `Yandex Metrica API: ${error.message}` }, 502); }
  }
  if (articlesApi) {
    await env.DB.prepare(`CREATE TABLE IF NOT EXISTS articles (id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, excerpt TEXT NOT NULL DEFAULT '', content TEXT NOT NULL DEFAULT '', category TEXT NOT NULL DEFAULT '', cover_image TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','review','published','archived')), seo_title TEXT NOT NULL DEFAULT '', seo_description TEXT NOT NULL DEFAULT '', author_email TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, published_at TEXT)`).run();
    await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status)`).run();
    await env.DB.prepare(`CREATE TABLE IF NOT EXISTS article_revisions (id INTEGER PRIMARY KEY AUTOINCREMENT, article_id TEXT NOT NULL, snapshot_json TEXT NOT NULL, action TEXT NOT NULL, editor_email TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
    await seedBuiltInArticles(env);
    await ensureMedia(env);
  }
  if (videosApi) {
    await env.DB.prepare(`CREATE TABLE IF NOT EXISTS videos (id TEXT PRIMARY KEY, video_id TEXT NOT NULL UNIQUE, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')), sort_order INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, published_at TEXT)`).run();
    await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_videos_status_order ON videos(status, sort_order, published_at)`).run();
    await ensureMedia(env);
  }
  if (collectionsApi) {
    await env.DB.prepare(`CREATE TABLE IF NOT EXISTS name_collections (id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', origin TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft','published','archived')), sort_order INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
    await env.DB.prepare(`CREATE INDEX IF NOT EXISTS idx_name_collections_status_order ON name_collections(status, sort_order)`).run();
  }
  if (request.method === 'POST' && url.pathname === '/api/oshxona/import') {
    const offset = Math.max(0, Number(url.searchParams.get('offset') || 0));
    const limit = Math.min(200, Math.max(1, Number(url.searchParams.get('limit') || 200)));
    const source = await env.ASSETS.fetch(new Request(new URL('/names_data.js', request.url)));
    const sourceText = await source.text();
    const match = sourceText.match(/window\.ALL_NAMES\s*=\s*(\[.*\])\s*;?\s*$/s);
    if (!match) return json({ error: 'Names data is unavailable' }, 503);
    const names = JSON.parse(match[1]);
    const routeResponse = await env.ASSETS.fetch(new Request(new URL('/routes.json', request.url)));
    const routes = await routeResponse.json();
    const batch = names.slice(offset, offset + limit);
    const statements = batch.map((item) => {
      const key = `${item.g}:${String(item.l).toLowerCase()}`;
      const route = routes[key] || `/ism/${String(item.l).toLowerCase().replace(/[^a-z0-9а-яё']+/gi, '-').replace(/^-|-$/g, '')}/`;
      const slug = route.replace(/^\/ism\//, '').replace(/\/$/, '');
      return env.DB.prepare('INSERT OR IGNORE INTO names (id, slug, name, gender, meaning, origin, source, status, seo_description) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(String(item.id), slug, item.l, item.g, item.m || '', normalizeOriginValue(item.lang), "«O'zbek ismlari ma'nosi» — Begmatov E.A. O'zbekiston Milliy Ensiklopediyasi. Davlat ilmiy nashriyoti, 2007.", 'published', `${item.l} ismining ma'nosi, kelib chiqishi va yozilish variantlari.`);
    });
    if (statements.length) await env.DB.batch(statements);
    const nextOffset = offset + batch.length;
    return json({ imported: batch.length, offset, nextOffset, total: names.length, done: nextOffset >= names.length });
  }
  if (request.method === 'GET' && url.pathname === '/api/oshxona/names-lite') {
    const source = await env.ASSETS.fetch(new Request(new URL('/names_data.js', request.url))); const text = await source.text(); const match = text.match(/window\.ALL_NAMES\s*=\s*(\[.*\])\s*;?\s*$/s); if (!match) return json({ error: 'Names data is unavailable' }, 503);
    const all = JSON.parse(match[1]); const normalizeLetter = (value) => String(value || '').trim().toLowerCase().replace(/[‘’ʻ]/g, "'"); const q = (url.searchParams.get('q') || '').trim().toLowerCase(); const genders = (url.searchParams.get('gender') || '').split(',').map((value) => value.trim()).filter(Boolean); const originsFilter = (url.searchParams.get('origin') || '').split(',').map((value) => value.trim().toLowerCase()).filter(Boolean); const lettersFilter = normalizeLetter(url.searchParams.get('letter') || ''); const statuses = (url.searchParams.get('status') || '').split(',').map((value) => value.trim()).filter(Boolean); const offset = Math.max(0, Number(url.searchParams.get('offset') || 0)); const limit = Math.min(50, Math.max(1, Number(url.searchParams.get('limit') || 50))); const filtered = all.filter((item) => { const name = String(item.l || ''); const variants = String(item.k || ''); const itemOrigin = normalizeOriginValue(item.lang); return (!q || name.toLowerCase().includes(q) || variants.toLowerCase().includes(q)) && (!genders.length || genders.includes(item.g)) && (!originsFilter.length || originsFilter.some((origin) => itemOrigin.toLowerCase().includes(origin))) && (!lettersFilter || normalizeLetter(name).startsWith(lettersFilter)) && (!statuses.length || statuses.includes('published')); }); const page = filtered.slice(offset, offset + limit); const rows = page.map((item) => ({ id: String(item.id), slug: String(item.l || '').toLowerCase().replace(/[^a-z0-9а-яё']+/gi, '-').replace(/^-|-$/g, ''), name: item.l, gender: item.g, origin: normalizeOriginValue(item.lang), meaning: item.m || '', variants: item.k || '', status: 'published', seo_description: `${item.l} ismining ma'nosi, kelib chiqishi va yozilish variantlari.`, updated_at: '' })); const origins = [...new Set(all.flatMap((item) => originCandidates(item.lang)))].sort((a, b) => a.localeCompare(b)); const letters = [...new Set(all.map((item) => String(item.l || '').trim().charAt(0).toUpperCase()).filter(Boolean))].sort((a, b) => a.localeCompare(b)); return json({ user: email, rows, total: filtered.length, offset, limit, hasMore: offset + rows.length < filtered.length, origins, letters, counts: { total: all.length, published: all.length, review: 0, draft: 0 }, fallback: true });
  }
  if (request.method === 'GET' && url.pathname === '/api/oshxona/names') {
    const q = (url.searchParams.get('q') || '').trim(); const status = url.searchParams.get('status') || ''; const where = []; const args = [];
    if (q) { where.push('(name LIKE ? OR slug LIKE ?)'); args.push(`%${q}%`, `%${q}%`); } if (status) { where.push('status = ?'); args.push(status); }
    const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
    try {
      const rows = await Promise.race([env.DB.prepare(`SELECT id, slug, name, gender, origin, meaning, variants, status, seo_description, updated_at FROM names ${clause} ORDER BY updated_at DESC LIMIT 100`).bind(...args).all(), new Promise((_, reject) => setTimeout(() => reject(new Error('Names query timeout')), 5000))]);
      const counts = await env.DB.prepare("SELECT COUNT(*) AS total, SUM(status = 'published') AS published, SUM(status = 'review') AS review, SUM(status = 'draft') AS draft FROM names").first(); return json({ user: email, rows: rows.results || [], counts });
    } catch (error) {
      const source = await env.ASSETS.fetch(new Request(new URL('/names_data.js', request.url))); const text = await source.text(); const match = text.match(/window\.ALL_NAMES\s*=\s*(\[.*\])\s*;?\s*$/s); if (!match) return json({ error: 'Names data is unavailable' }, 503);
      const all = JSON.parse(match[1]); const normalized = q.toLowerCase(); const filtered = all.filter((item) => (!normalized || String(item.l || '').toLowerCase().includes(normalized) || String(item.k || '').toLowerCase().includes(normalized)) && (!status || status === 'published')).slice(0, 100); const rows = filtered.map((item) => ({ id: String(item.id), slug: String(item.l || '').toLowerCase().replace(/[^a-z0-9а-яё']+/gi, '-').replace(/^-|-$/g, ''), name: item.l, gender: item.g, origin: normalizeOriginValue(item.lang), meaning: item.m || '', variants: item.k || '', status: 'published', seo_description: `${item.l} ismining ma'nosi, kelib chiqishi va yozilish variantlari.`, updated_at: '' })); return json({ user: email, rows, counts: { total: all.length, published: all.length, review: 0, draft: 0 }, fallback: true });
    }
  }
  if (request.method === 'GET' && url.pathname === '/api/oshxona/articles') {
    const q = (url.searchParams.get('q') || '').trim(); const status = url.searchParams.get('status') || ''; const where = []; const args = [];
    if (q) { where.push('(title LIKE ? OR slug LIKE ?)'); args.push(`%${q}%`, `%${q}%`); } if (status) { where.push('status = ?'); args.push(status); } const lang = url.searchParams.get('lang') || ''; if (lang) { where.push('lang = ?'); args.push(lang); }
    const clause = where.length ? `WHERE ${where.join(' AND ')}` : ''; const rows = await env.DB.prepare(`SELECT id, slug, title, excerpt, content, category, cover_image, status, seo_title, seo_description, updated_at, published_at, lang, translation_group FROM articles ${clause} ORDER BY updated_at DESC LIMIT 100`).bind(...args).all();
    const counts = await env.DB.prepare("SELECT COUNT(*) AS total, SUM(status = 'published') AS published, SUM(status = 'review') AS review, SUM(status = 'draft') AS draft FROM articles").first(); return json({ user: email, rows: rows.results || [], counts });
  }
  if (request.method === 'GET' && url.pathname === '/api/oshxona/videos') {
    const q = (url.searchParams.get('q') || '').trim(); const status = url.searchParams.get('status') || ''; const where = []; const args = [];
    if (q) { where.push('(title LIKE ? OR description LIKE ? OR video_id LIKE ?)'); args.push(`%${q}%`, `%${q}%`, `%${q}%`); } if (status) { where.push('status = ?'); args.push(status); } const lang = url.searchParams.get('lang') || ''; if (lang) { where.push('lang = ?'); args.push(lang); }
    const clause = where.length ? `WHERE ${where.join(' AND ')}` : ''; const rows = await env.DB.prepare(`SELECT id, video_id, title, description, status, sort_order, updated_at, published_at, lang FROM videos ${clause} ORDER BY sort_order ASC, updated_at DESC LIMIT 100`).bind(...args).all();
    const counts = await env.DB.prepare("SELECT COUNT(*) AS total, SUM(status = 'published') AS published, SUM(status = 'draft') AS draft FROM videos").first(); return json({ user: email, rows: rows.results || [], counts });
  }
  if (request.method === 'GET' && url.pathname === '/api/oshxona/collections') {
    const status = url.searchParams.get('status') || '';
    const clause = status ? 'WHERE status = ?' : '';
    const rows = await env.DB.prepare(`SELECT id, slug, title, description, origin, status, sort_order, updated_at FROM name_collections ${clause} ORDER BY sort_order ASC, title ASC`).bind(...(status ? [status] : [])).all();
    return json({ user: email, rows: rows.results || [] });
  }
  if ((request.method === 'POST' || request.method === 'PATCH') && url.pathname.startsWith('/api/oshxona/collections')) {
    const body = await request.json(); const title = String(body.title || '').trim(); const origin = String(body.origin || '').trim();
    if (!title || !origin) return json({ error: 'Название и происхождение обязательны' }, 400);
    const slug = String(body.slug || title.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, '')).trim();
    const status = ['draft','published','archived'].includes(body.status) ? body.status : 'draft'; const order = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0; const now = new Date().toISOString(); const id = url.pathname.split('/').pop();
    if (request.method === 'POST') { const newId = crypto.randomUUID(); await env.DB.prepare('INSERT INTO name_collections (id, slug, title, description, origin, status, sort_order, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)').bind(newId, slug, title, String(body.description || '').trim(), origin, status, order, now).run(); if (status === 'published') await submitIndexNow(['/ismlar-toplamlari/' + slug + '/']); return json({ id: newId }, 201); }
    const previous = await env.DB.prepare('SELECT id FROM name_collections WHERE id = ?').bind(id).first(); if (!previous) return json({ error: 'Collection not found' }, 404);
    await env.DB.prepare('UPDATE name_collections SET slug=?, title=?, description=?, origin=?, status=?, sort_order=?, updated_at=? WHERE id=?').bind(slug, title, String(body.description || '').trim(), origin, status, order, now, id).run(); if (status === 'published') await submitIndexNow(['/ismlar-toplamlari/' + slug + '/']); return json({ id });
  }
  if ((request.method === 'POST' || request.method === 'PATCH') && url.pathname.startsWith('/api/oshxona/videos')) {
    const body = await request.json(); const title = String(body.title || '').trim(); const rawVideo = String(body.video_id || '').trim(); const videoId = (rawVideo.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{6,20})/) || [null, rawVideo])[1];
    if (!title || !/^[A-Za-z0-9_-]{6,20}$/.test(videoId)) return json({ error: 'Укажите название и корректный YouTube ID' }, 400);
    const id = url.pathname.split('/').pop(); const now = new Date().toISOString(); const status = body.status || 'draft'; const order = Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0;
    if (!['draft', 'published', 'archived'].includes(status)) return json({ error: 'Некорректный статус' }, 400); const vlang = ['uz', 'ru', 'en'].includes(body.lang) ? body.lang : 'uz'; const vpath = MEDIA[vlang].videos + mediaSlug(title) + '/';
    if (request.method === 'POST') { const newId = crypto.randomUUID(); await env.DB.prepare('INSERT INTO videos (id, video_id, title, description, status, sort_order, updated_at, published_at, lang) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(newId, videoId, title, String(body.description || '').trim(), status, order, now, status === 'published' ? now : null, vlang).run(); if (status === 'published') await submitIndexNow([vpath]); return json({ id: newId }, 201); }
    const previous = await env.DB.prepare('SELECT id FROM videos WHERE id = ?').bind(id).first(); if (!previous) return json({ error: 'Video not found' }, 404);
    await env.DB.prepare('UPDATE videos SET video_id=?, title=?, description=?, status=?, sort_order=?, updated_at=?, published_at=CASE WHEN ? = \'published\' THEN COALESCE(published_at, ?) ELSE published_at END, lang=? WHERE id=?').bind(videoId, title, String(body.description || '').trim(), status, order, now, status, now, vlang, id).run(); if (status === 'published') await submitIndexNow([vpath]); return json({ id });
  }
  if ((request.method === 'POST' || request.method === 'PATCH') && url.pathname.startsWith('/api/oshxona/articles')) {
    const body = await request.json(); if (!body.title) return json({ error: 'Title is required' }, 400); const id = url.pathname.split('/').pop(); const now = new Date().toISOString(); const alang = ['uz', 'ru', 'en'].includes(body.lang) ? body.lang : 'uz'; const agroup = String(body.translation_group || '').trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').slice(0, 60); const aroot = MEDIA[alang].articles;
    if (request.method === 'POST') { const newId = crypto.randomUUID(); const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, ''); const payload = { id:newId, slug, ...body }; await env.DB.prepare('INSERT INTO articles (id, slug, title, excerpt, content, category, cover_image, status, seo_title, seo_description, author_email, updated_at, published_at, lang, translation_group) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(newId, slug, body.title, body.excerpt || '', body.content || '', body.category || '', body.cover_image || '', body.status || 'draft', body.seo_title || body.title, body.seo_description || body.excerpt || '', email, now, body.status === 'published' ? now : null, alang, agroup).run(); await env.DB.prepare('INSERT INTO article_revisions (article_id, snapshot_json, action, editor_email) VALUES (?, ?, ?, ?)').bind(newId, JSON.stringify(payload), 'created', email).run(); if (body.status === 'published') await submitIndexNow([aroot + slug + '/', aroot]); return json({ id:newId }, 201); }
    const previous = await env.DB.prepare('SELECT * FROM articles WHERE id = ?').bind(id).first(); if (!previous) return json({ error: 'Article not found' }, 404); await env.DB.prepare('INSERT INTO article_revisions (article_id, snapshot_json, action, editor_email) VALUES (?, ?, ?, ?)').bind(id, JSON.stringify(previous), body.status === 'published' && previous.status !== 'published' ? 'published' : 'updated', email).run(); await env.DB.prepare('UPDATE articles SET slug=?, title=?, excerpt=?, content=?, category=?, cover_image=?, status=?, seo_title=?, seo_description=?, updated_at=?, published_at=CASE WHEN ? = \'published\' THEN COALESCE(published_at, ?) ELSE published_at END, lang=?, translation_group=? WHERE id=?').bind(body.slug || previous.slug, body.title, body.excerpt || '', body.content || previous.content || '', body.category || '', body.cover_image || '', body.status || 'draft', body.seo_title || body.title, body.seo_description || body.excerpt || '', now, body.status || 'draft', now, alang, agroup || previous.translation_group || '', id).run(); if (body.status === 'published' || previous.status === 'published') await submitIndexNow([aroot + (body.slug || previous.slug) + '/', aroot]); return json({ id });
  }
  if (request.method === 'POST' || request.method === 'PATCH') {
    const body = await request.json(); if (!body.name || !['m', 'f'].includes(body.gender)) return json({ error: 'Name and gender are required' }, 400); const id = url.pathname.split('/').pop(); const now = new Date().toISOString();
    if (request.method === 'POST') { const newId = crypto.randomUUID(); const slug = body.slug || body.name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, ''); await env.DB.prepare('INSERT INTO names (id, slug, name, gender, meaning, origin, variants, status, seo_description, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)').bind(newId, slug, body.name, body.gender, body.meaning || '', body.origin || '', body.variants || '', body.status || 'draft', body.seo_description || '', now).run(); const snapshot = JSON.stringify({ id: newId, slug, ...body }); await env.DB.prepare('INSERT INTO name_revisions (name_id, snapshot_json, action, editor_email) VALUES (?, ?, ?, ?)').bind(newId, snapshot, 'created', email).run(); await env.DB.prepare('INSERT INTO audit_log (action, entity_type, entity_id, editor_email, metadata_json) VALUES (?, ?, ?, ?, ?)').bind('created', 'name', newId, email, JSON.stringify({ name: body.name })).run(); if (body.status === 'published') await submitIndexNow(['/ism/' + slug + '/']); return json({ id: newId }, 201); }
    const previous = await env.DB.prepare('SELECT * FROM names WHERE id = ?').bind(id).first();
    if (!previous) return json({ error: 'Name not found' }, 404);
    await env.DB.prepare('INSERT INTO name_revisions (name_id, snapshot_json, action, editor_email) VALUES (?, ?, ?, ?)').bind(id, JSON.stringify(previous), body.status === 'published' && previous.status !== 'published' ? 'published' : 'updated', email).run();
    await env.DB.prepare('UPDATE names SET name = ?, gender = ?, meaning = ?, origin = ?, variants = ?, status = ?, seo_description = ?, updated_at = ?, published_at = CASE WHEN ? = \'published\' THEN COALESCE(published_at, ?) ELSE published_at END WHERE id = ?').bind(body.name, body.gender, body.meaning || '', body.origin || '', body.variants || '', body.status || 'draft', body.seo_description || '', now, body.status || 'draft', now, id).run(); await env.DB.prepare('INSERT INTO audit_log (action, entity_type, entity_id, editor_email, metadata_json) VALUES (?, ?, ?, ?, ?)').bind('updated', 'name', id, email, JSON.stringify({ name: body.name, status: body.status })).run(); if (body.status === 'published' || previous.status === 'published') await submitIndexNow(['/ism/' + (body.slug || previous.slug) + '/']); return json({ id });
  }
  return json({ error: 'Not found' }, 404);
}
function escapeHtml(value) { return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function videoSlug(value) { return String(value || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\u0400-\u04ff]+/gi, '-').replace(/^-|-$/g, '') || 'video'; }
const DEFAULT_COLLECTIONS = [
  ['arabcha-ismlar', 'Arabcha ismlar', 'Arabcha kelib chiqishidagi ma’noli ismlar.', 'Arabcha', 1],
  ['fors-tojikcha-ismlar', 'Fors-tojikcha ismlar', 'Fors-tojikcha kelib chiqishidagi chiroyli ismlar.', 'Fors-tojikcha', 2],
  ['ozbekcha-ismlar', 'O‘zbekcha ismlar', 'O‘zbekcha va turkiy ildizga ega ismlar.', "O'zbekcha", 3],
  ['ibroniycha-ismlar', 'Ibroniycha ismlar', 'Ibroniycha kelib chiqishidagi ismlar.', 'Ibroniycha', 4],
  ['yunoncha-ismlar', 'Yunoncha ismlar', 'Yunoncha kelib chiqishidagi ismlar.', 'Yunoncha', 5],
  ['hindcha-ismlar', 'Hindcha ismlar', 'Hindcha kelib chiqishidagi ismlar.', 'Hindcha', 6]
];
function collectionOriginSql(origin) { return origin === "O'zbekcha" ? "origin LIKE '%O''zbekcha%'" : `origin LIKE '%${String(origin).replace(/'/g, "''")}%'`; }
let collectionsReady = null;
function ensureDefaultCollections(env) {
  if (!env.DB) return Promise.resolve();
  // Once per worker instance, in one round trip: this used to run 7 queries on every page view.
  if (!collectionsReady) collectionsReady = runOnce(env, 'collections_schema', '2026-12-03', () => env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS name_collections (id TEXT PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', origin TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'published', sort_order INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`),
    ...DEFAULT_COLLECTIONS.map(([slug, title, description, origin, order]) => env.DB.prepare('INSERT OR IGNORE INTO name_collections (id, slug, title, description, origin, status, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(`builtin-${slug}`, slug, title, description, origin, 'published', order)),
  ])).catch((error) => { collectionsReady = null; throw error; });
  return collectionsReady;
}
// Database answers used on every page (carousels, collection list) are kept for 15 minutes in
// the Cloudflare edge cache, so a page view normally needs no database query at all.
const EDGE_TTL = 900;  // 15 minutes: a new article shows up in the carousels within that time
const memo = new Map();
async function edgeCached(name, compute) {
  const hit = memo.get(name);
  if (hit && hit.until > Date.now()) return hit.value;
  const cacheKey = new Request(`https://edge-cache.bolagaism.uz/${name}`);
  let value;
  try {
    const cached = await caches.default.match(cacheKey);
    if (cached) value = await cached.json();
  } catch (_) {}
  if (value === undefined) {
    value = await compute();
    try { await caches.default.put(cacheKey, new Response(JSON.stringify(value), { headers: { 'content-type': 'application/json', 'cache-control': `public, max-age=${EDGE_TTL}` } })); } catch (_) {}
  }
  memo.set(name, { value, until: Date.now() + EDGE_TTL * 1000 });
  return value;
}
// Names come from /collections.json, written by build_site.py: only names that search engines
// index (no template combinations), in the 2027 alphabet, most common in Uzbek texts first.
let collectionNames = null;
async function loadCollectionNames(env, request) {
  if (collectionNames) return collectionNames;
  const res = await env.ASSETS.fetch(new Request(new URL('/collections.json', request ? request.url : 'https://bolagaism.uz')));
  if (!res.ok) return [];
  const data = await res.json();
  collectionNames = data.names.map(([path, name, gender, meaning, origin, count]) => ({ path, name, gender, meaning, origin, count }));
  return collectionNames;
}
const originKey = (value) => String(value || '').toLocaleLowerCase().replace(/[‘’ʻ`]/g, "'");
// primaryOnly: match only the first origin listed («Ibroniycha / Arabcha» → Ibroniycha), so on the
// home page Yusuf appears once; full collection pages also take names that came through this language.
const primaryOrigin = (origin) => originKey(String(origin || '').split('/')[0]);
async function collectionCandidates(env, request, collection, limit, primaryOnly = false) {
  const wanted = originKey(collection.origin);
  const used = new Set();
  const rows = [];
  for (const row of await loadCollectionNames(env, request)) {
    if (!(primaryOnly ? primaryOrigin(row.origin) : originKey(row.origin)).includes(wanted)) continue;
    // One entry per family: Iskandar, Iskandarbek and Iskandarxöja → Iskandar (the most common comes first).
    const plain = originKey(row.name);
    if ([...used].some((base) => plain.startsWith(base))) continue;
    used.add(plain);
    rows.push(row);
    if (rows.length >= limit) break;
  }
  return rows;
}
const MIN_COLLECTION = 8;  // smaller collections (Hindcha: only Nilufar) stay off the home page and out of the index
function nameCollectionCard(row, collection) {
  const genderClass = row.gender === 'f' ? 'gender-f' : 'gender-m';
  // A name whose first origin is another language gets its full origin noted («Ibroniyça / Arabça»).
  const note = collection && !primaryOrigin(row.origin).includes(originKey(collection.origin)) ? ` · ${row.origin}` : '';
  return `<a class="collection-name-card ${genderClass}" href="${escapeHtml(row.path)}"><strong>${escapeHtml(row.name)}</strong><span>${escapeHtml(row.meaning || row.origin || '')}${escapeHtml(note)}</span></a>`;
}
async function publishedCollections(env) {
  try {
    const rows = await edgeCached('collections-v1', async () => {
      await ensureDefaultCollections(env);
      return (await env.DB.prepare("SELECT slug,title,description,origin,updated_at FROM name_collections WHERE status='published' ORDER BY sort_order ASC, title ASC").all()).results || [];
    });
    if (rows.length) return rows;
  } catch (_) {}
  return DEFAULT_COLLECTIONS.map(([slug, title, description, origin]) => ({ slug, title, description, origin }));
}
async function nameCollectionsMarkup(env, request) {
  try {
    const panels = [];
    for (const collection of await publishedCollections(env)) {
      // Ten names picked at random from the 40 most common, so the home page varies but stays sensible.
      const pool = await collectionCandidates(env, request, collection, 40, true);
      if (pool.length < MIN_COLLECTION) continue;
      const rows = [...pool].sort(() => Math.random() - 0.5).slice(0, 10).sort((x, y) => y.count - x.count);
      panels.push(`<article class="collection-panel"><div class="collection-panel-head"><span class="eyebrow">${escapeHtml(collection.origin)}</span><a href="/ismlar-toplamlari/${encodeURIComponent(collection.slug)}/">Barchasi</a></div><div class="collection-name-list">${rows.map((row) => nameCollectionCard(row)).join('')}</div></article>`);
      if (panels.length >= 6) break;
    }
    if (!panels.length) return '';
    return `<section class="name-collections" aria-label="Ismlar to‘plamlari"><div class="section-heading-concept"><span class="eyebrow">Ismlar to‘plamlari</span><a href="/ismlar-toplamlari/">Barcha to‘plamlar</a></div><div class="collections-grid">${panels.join('')}</div></section>`;
  } catch (_) { return ''; }
}
async function withVideos(response, env, request) {
  const type = response.headers.get('content-type') || '';
  if (!type.includes('text/html')) return response;
  const html = await response.text();
  // Only material in the page's own language is shown (uz / ru / en).
  const lang = ((html.match(/<html lang="([a-z]{2})"/) || [])[1] || 'uz');
  const [media, collections] = await Promise.all([edgeCached(`carousels-v2-${MEDIA[lang] ? lang : 'uz'}`, () => mediaCarousels(env, MEDIA[lang] ? lang : 'uz')), lang === 'uz' ? nameCollectionsMarkup(env, request) : '']);
  let updated = html;
  if (updated.includes('data-article-list')) updated = updated.replace(/<section class="[^"]*article-teasers[^"]*"[^>]*>[\s\S]*?<\/section>/, '');
  else if (updated.includes('article-teasers')) updated = updated.replace(/<section class="[^"]*article-teasers[^"]*"[^>]*>[\s\S]*?<\/section>/, media.articles || (lang === 'uz' ? '$&' : ''));
  if (media.videos && !updated.includes('data-video-track') && !updated.includes('data-video-list')) updated = updated.replace('</main>', `${media.videos}</main>`);
  if (collections && (updated.includes('class="concept-hero"') || updated.includes('id="stepWelcome"')) && !updated.includes('name-collections')) updated = updated.replace('</main>', `${collections}</main>`);
  // The body was already read above, so always build a new Response (returning `response` here
  // throws "Body has already been used" and Cloudflare answers 500 / error 1101).
  return new Response(updated, response);
}
// Russian/English name pages are bundled into /_names/<lang>/<shard>.txt by build_site.py
// (Cloudflare free plan: 20,000 files per deploy). Record format: \x1e<path>\x1f<html>.
function nameShard(slug) { let h = 5381; for (let i = 0; i < slug.length; i++) h = (Math.imul(h, 33) + slug.charCodeAt(i)) >>> 0; return h % 1024; }
async function packedNamePage(request, env, url) {
  // /ru/imya/<slug>/, /en/name/<slug>/ and the Uzbek Cyrillic /uz-kirill/ism/<slug>/ (shard folder «kr»).
  const match = url.pathname.match(/^\/(ru|en|uz-kirill)\/(imya|name|ism)\/([a-z0-9-]+)\/?$/); if (!match) return null;
  const folder = { ru: 'imya', en: 'name', 'uz-kirill': 'ism' }[match[1]];
  if (match[2] !== folder) return null;
  const path = `/${match[1]}/${match[2]}/${match[3]}/`;
  if (url.pathname !== path) return Response.redirect(`${url.origin}${path}${url.search}`, 301);
  const shardDir = match[1] === 'uz-kirill' ? 'kr' : match[1];
  const res = await env.ASSETS.fetch(new Request(new URL(`/_names/${shardDir}/${String(nameShard(match[3])).padStart(4, '0')}.txt`, request.url)));
  if (!res.ok) { const target = await legacyNameRedirect(request, env, url); return target ? Response.redirect(`${url.origin}${target}${url.search}`, 301) : null; }
  const text = await res.text(); const start = text.indexOf('\x1e' + path + '\x1f');
  // A name without a Cyrillic copy (not indexed, merged or renamed): send the reader to the Latin page.
  if (start < 0 && match[1] === 'uz-kirill') return Response.redirect(`${url.origin}/ism/${match[3]}/`, 302);
  if (start < 0) { const target = await legacyNameRedirect(request, env, url); return target ? Response.redirect(`${url.origin}${target}${url.search}`, 301) : null; }
  const from = start + path.length + 2; const end = text.indexOf('\x1e', from);
  return new Response(end < 0 ? text.slice(from) : text.slice(from, end), { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'public, max-age=300' } });
}
// Old name URLs looked like /ism/abbos-1a2b3c4d5e6f/. The build writes redirects.json
// (old path -> clean path) so search engines and shared links land on /ism/abbos/.
let legacyRedirects = null;
async function legacyNameRedirect(request, env, url) {
  let path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
  if (!/^\/(ism|ru\/imya|en\/name)\/[a-z0-9-]+\/$/.test(path)) return null;
  if (!legacyRedirects) {
    try {
      const res = await env.ASSETS.fetch(new Request(new URL('/redirects.json', request.url)));
      legacyRedirects = res.ok ? await res.json() : {};
    } catch (_) { return null; }
  }
  return legacyRedirects[path] || null;
}
async function publicNamePage(request, env, url) {
  const match = url.pathname.match(/^\/ism\/([^/]+)\/?$/); if (!match || !env.DB) return null;
  const slug = decodeURIComponent(match[1]); let row; try { row = await env.DB.prepare('SELECT * FROM names WHERE slug = ? AND status = \'published\'').bind(slug).first(); } catch (_) { return null; } if (!row) return null;
  const asset = await env.ASSETS.fetch(request); if (!asset.ok) return null; let html = await asset.text();
  const description = row.seo_description || `${row.name} ismining ma'nosi, kelib chiqishi va yozilish variantlari.`;
  html = html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(row.name)} ismining ma’nosi | Bolagaism.uz</title>`);
  html = html.replace(/(<meta name="description" content=")[^"]*("\s*\/>)/i, `$1${escapeHtml(description)}$2`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/i, `$1${escapeHtml(row.name)} ismining ma’nosi | Bolagaism.uz$2`);
  html = html.replace(/(<meta property="og:description" content=")[^"]*("\s*\/?>)/i, `$1${escapeHtml(description)}$2`);
  html = html.replace(/<h1><strong>[^<]*<\/strong> ismining ma’nosi<\/h1>/i, `<h1><strong>${escapeHtml(row.name)}</strong> ismining ma’nosi</h1>`);
  html = html.replace(/(<p class="meaning-lead">)[\s\S]*?(<\/p>)/i, `$1${escapeHtml(row.meaning)}$2`);
  html = html.replace(/(<div class="detail-fact fact-origin">[\s\S]*?<dd>)[\s\S]*?(<\/dd>)/i, `$1${escapeHtml(row.origin)}$2`);
  return new Response(html, { status: asset.status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}
async function publicCollectionPage(env, url, request) {
  const match = url.pathname.match(/^\/ismlar-toplamlari(?:\/([^/]+))?\/?$/); if (!match) return null;
  const slug = match[1];
  const collections = await publishedCollections(env);
  const home = ['Bosh sahifa', '/'];
  if (!slug) {
    const sizes = await Promise.all(collections.map((item) => collectionCandidates(env, request, item, MIN_COLLECTION)));
    const cards = collections.filter((_, i) => sizes[i].length >= MIN_COLLECTION).map((item) => `<a class="collection-index-card" href="/ismlar-toplamlari/${encodeURIComponent(item.slug)}/"><span class="eyebrow">${escapeHtml(item.origin)}</span><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><strong>Ismlarni ko‘rish →</strong></a>`).join('');
    const title = 'Ismlar to‘plamlari: kelib chiqishi bo‘yicha | Bolagaism.uz';  // titles keep the current alphabet people search in
    const description = 'Arabcha, fors-tojikcha, o‘zbekcha va ibroniycha ismlar to‘plamlari: eng ko‘p qo‘llanadigan ismlar, ma’nosi bilan.';
    const main = `<section class="paper collection-index">${crumbsHtml([home, ['Ismlar to‘plamlari', url.pathname]])}<span class="eyebrow">Ismlar to‘plamlari</span><h1>Kelib chiqishi bo‘yicha ismlar</h1><p class="meaning-lead">Turli kelib chiqishdagi ismlarni solishtiring va farzandingizga mos ismni toping.</p><div class="collection-directory">${cards}</div></section>`;
    return collectionResponse(request, env, { path: url.pathname, title, description, main, schema: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url: `https://bolagaism.uz${url.pathname}`, inLanguage: 'uz' } });
  }
  const collection = collections.find((item) => item.slug === decodeURIComponent(slug)); if (!collection) return new Response('Not found', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  // The 50 most common names of this origin, shown in alphabetical order.
  const rows = (await collectionCandidates(env, request, collection, 50)).sort((x, y) => x.name.localeCompare(y.name, 'uz'));
  const name = collection.title;
  const title = `${collection.title}: ma’nosi va kelib chiqishi | Bolagaism.uz`;
  const description = collection.description || `${collection.title} ma’nosi va kelib chiqishi.`;
  const cards = rows.map((row) => nameCollectionCard(row, collection)).join('');
  const main = `<section class="paper collection-index">${crumbsHtml([home, ['Ismlar to‘plamlari', '/ismlar-toplamlari/'], [name, url.pathname]])}<span class="eyebrow">${escapeHtml(collection.origin)}</span><h1>${escapeHtml(name)}</h1><p class="meaning-lead">${escapeHtml(description)}</p><p>${rows.length} ta eng ko‘p qo‘llanadigan ism, alifbo bo‘yicha.</p><div class="collection-name-grid">${cards || '<p>Bu kelib chiqish bo‘yicha hozircha ism topilmadi.</p>'}</div></section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url: `https://bolagaism.uz${url.pathname}`, inLanguage: 'uz', mainEntity: { '@type': 'ItemList', itemListElement: rows.map((row, index) => ({ '@type': 'ListItem', position: index + 1, name: row.name, url: `https://bolagaism.uz${row.path}` })) } };
  return collectionResponse(request, env, { path: url.pathname, title, description, main, schema, noindex: rows.length < MIN_COLLECTION });
}
function crumbsHtml(items) {
  return `<nav class="breadcrumbs">${items.map(([label, href], i) => (i < items.length - 1 ? `<a href="${href}">${escapeHtml(label)}</a>` : `<span aria-current="page">${escapeHtml(label)}</span>`)).join(' <span aria-hidden="true">›</span> ')}</nav>`;
}
async function collectionResponse(request, env, page) {
  // Same header, footer, language switcher and ads as the rest of the site (the /_shell/uz/ template).
  const res = await renderShell(request, env, 'uz', { ...page, switchTo: { ru: '/ru/', en: '/en/' } });
  if (!res) return new Response('Not found', { status: 404 });
  if (!page.noindex) return res;
  const html = (await res.text()).replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex, follow">');
  return new Response(html, { status: 200, headers: res.headers });
}
function appendCoreSitemapUrls(xml) {
  const existing = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
  const paths = ['/video/', '/maqolalar/', '/ismlar-toplamlari/', ...DEFAULT_COLLECTIONS.slice(0, 4).map(([slug]) => `/ismlar-toplamlari/${slug}/`)];  // Hindcha and Yunoncha are too small to index
  const entries = paths.filter((path) => !existing.has(`https://bolagaism.uz${path}`)).map((path) => `<url><loc>https://bolagaism.uz${path}</loc></url>`);
  return entries.length ? xml.replace('</urlset>', `${entries.join('')}</urlset>`) : xml;
}
// /sitemap.xml is a static index built by build_site.py; this worker part serves only
// /sitemap-content.xml: articles, videos and collections that live in the admin database.
async function publicSitemap(request, env) {
  const asset = { ok: true, text: async () => '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>' };
  if (!env.DB) return new Response(appendCoreSitemapUrls(await asset.text()), { status: 200, headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' } });
  try {
    let xml = await asset.text();
    await ensureDefaultCollections(env);
    const [mediaUrls, collections] = await Promise.all([
      mediaSitemapUrls(env),
      env.DB.prepare("SELECT slug, updated_at FROM name_collections WHERE status='published'").all()
    ]);
    const existing = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
    const entries = [];
    const add = (path, updated) => { const loc = `https://bolagaism.uz${path}`; if (existing.has(loc)) return; existing.add(loc); const date = (updated || '').slice(0, 10); entries.push(`<url><loc>${loc}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`); };
    for (const path of mediaUrls) add(path);
    add('/ismlar-toplamlari/');
    for (const row of (collections.results || [])) {
      if ((await collectionCandidates(env, request, row, MIN_COLLECTION)).length >= MIN_COLLECTION) add(`/ismlar-toplamlari/${encodeURIComponent(row.slug)}/`, row.updated_at);
    }
    if (entries.length) xml = xml.replace('</urlset>', `${entries.join('')}</urlset>`);
    return new Response(xml, { status: 200, headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' } });
  } catch (_) { return new Response(appendCoreSitemapUrls(await asset.text()), { status: 200, headers: { 'content-type': 'application/xml; charset=utf-8', 'cache-control': 'public, max-age=300' } }); }
}
export default { async fetch(request, env) {
 try {
  const url = new URL(request.url);
  if (url.pathname.startsWith('/api/oshxona/') || url.pathname === '/api/public/name-event') {
    try { return await api(request, env); }
    catch (error) { return json({ error: `Worker API: ${error?.message || 'Unknown error'}` }, 500); }
  }
  if (url.pathname === '/oshxona' || url.pathname.startsWith('/oshxona/')) {
    const user = await sessionUser(request, env);
    if (!user && !url.pathname.startsWith('/oshxona/login')) return Response.redirect(`${url.origin}/oshxona/login`, 302);
    return env.ASSETS.fetch(request);
  }
  if (url.pathname.startsWith('/_names/')) return new Response('Not found', { status: 404 });
  { const page = await packedNamePage(request, env, url); if (page) return page.status === 200 ? withVideos(page, env, request) : page; }
  if (url.pathname.startsWith('/_shell/')) return new Response('Not found', { status: 404 });
  // Articles and videos in uz / ru / en (see media.js).
  { const media = await mediaPage(request, env, url); if (media) return media.status === 200 ? withVideos(media, env, request) : media; }
  if (url.pathname.startsWith('/ru/') || url.pathname.startsWith('/en/') || url.pathname === '/ru' || url.pathname === '/en') return withVideos(await env.ASSETS.fetch(request), env, request);
  if (url.pathname === '/sitemap-content.xml') { const dynamic = await publicSitemap(request, env); if (dynamic) return dynamic; }
  if (url.pathname.startsWith('/ism/')) {
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404) return asset;
    const target = await legacyNameRedirect(request, env, url);
    return target ? Response.redirect(`${url.origin}${target}${url.search}`, 301) : asset;
  }
  if (url.pathname.startsWith('/ism/')) { const dynamic = await publicNamePage(request, env, url); if (dynamic) return withVideos(dynamic, env, request); }
  if (url.pathname.startsWith('/ismlar-toplamlari')) { const dynamic = await publicCollectionPage(env, url, request); if (dynamic) return dynamic; }
  return withVideos(await env.ASSETS.fetch(request), env, request);
 } catch (_) {
  return env.ASSETS.fetch(request);
 }
} };
