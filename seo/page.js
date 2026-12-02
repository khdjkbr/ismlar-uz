(() => {
  'use strict';
  const track = (name, params = {}) => {
    try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) {}
    try { if (typeof window.ym === 'function') window.ym(112365590, 'reachGoal', name, params); } catch (e) {}
  };
  const LANG = ['ru', 'en'].includes(document.documentElement.lang) ? document.documentElement.lang : 'uz';
  const T = {
    uz: {loadErr: 'Qidiruv yuklanmadi. Qayta urinib ko‘ring.', remove: '♥ Tanlanganlardan olib tashlash', add: "♡ Tanlanganlarga qo‘shish", boy: "O‘g‘il bola", girl: 'Qiz bola', noMeaning: 'Ma’no hali kiritilmagan.', favEmpty: 'Hozircha tanlangan ismlar yo‘q.', removeBtn: 'Olib tashlash', removeAria: n => n + ' ismini olib tashlash', savedHere: 'Shu brauzerda saqlangan', favMissing: 'Ayrim saqlangan ismlar katalogda topilmadi.', removed: 'Ro‘yxatdan olib tashlandi.', saved: 'Shu brauzerda saqlandi.', noStorage: 'Brauzer saqlashga ruxsat bermadi. Tanlov faqat shu sahifa ochiq paytda saqlanadi.', favLoadErr: 'Saqlangan ismlar yuklanmadi. Qayta urinib ko‘ring.', favReload: 'Saqlangan ismlar yuklanmadi. Sahifani yangilang.', prompt: 'Ism yozing yoki jinsni tanlang.', searching: 'Qidirilmoqda…', found: n => n + ' ta ism topildi', none: 'Ism topilmadi. Boshqa yozilish variantini sinab ko‘ring.'},
    ru: {loadErr: 'Поиск не загрузился. Попробуйте ещё раз.', remove: '♥ Убрать из избранного', add: '♡ В избранное', boy: 'Мальчик', girl: 'Девочка', noMeaning: 'Значение пока не добавлено.', favEmpty: 'В избранном пока нет имён.', removeBtn: 'Убрать', removeAria: n => 'Убрать имя ' + n, savedHere: 'Сохранено в этом браузере', favMissing: 'Некоторые сохранённые имена не найдены в каталоге.', removed: 'Убрано из списка.', saved: 'Сохранено в этом браузере.', noStorage: 'Браузер не разрешил сохранение. Выбор сохранится, только пока страница открыта.', favLoadErr: 'Не удалось загрузить избранное. Попробуйте ещё раз.', favReload: 'Не удалось загрузить избранное. Обновите страницу.', prompt: 'Введите имя или выберите пол.', searching: 'Ищем…', found: n => 'Найдено имён: ' + n, none: 'Имя не найдено. Попробуйте другое написание.'},
    en: {loadErr: 'Search failed to load. Please try again.', remove: '♥ Remove from saved', add: '♡ Save', boy: 'Boy', girl: 'Girl', noMeaning: 'Meaning not added yet.', favEmpty: 'No saved names yet.', removeBtn: 'Remove', removeAria: n => 'Remove ' + n, savedHere: 'Saved in this browser', favMissing: 'Some saved names were not found in the catalogue.', removed: 'Removed from the list.', saved: 'Saved in this browser.', noStorage: 'Your browser blocked saving. The choice is kept only while this page is open.', favLoadErr: 'Saved names failed to load. Please try again.', favReload: 'Saved names failed to load. Please refresh the page.', prompt: 'Type a name or choose a gender.', searching: 'Searching…', found: n => n + ' names found', none: 'No names found. Try another spelling.'},
  }[LANG];
  // Uzbek Cyrillic pages (/uz-kirill/) reuse the Uzbek messages, transliterated.
  const CYR = document.documentElement.lang === 'uz-Cyrl';
  if (CYR) {
    const P = [["yo'", 'йў'], ["s'h", 'сҳ'], ["o'", 'ў'], ["g'", 'ғ'], ['sh', 'ш'], ['ch', 'ч'], ['yo', 'ё'], ['yu', 'ю'], ['ya', 'я'], ['ye', 'е']];
    const S = {a: 'а', b: 'б', d: 'д', e: 'е', f: 'ф', g: 'г', h: 'ҳ', i: 'и', j: 'ж', k: 'к', l: 'л', m: 'м', n: 'н', o: 'о', p: 'п', q: 'қ', r: 'р', s: 'с', t: 'т', u: 'у', v: 'в', x: 'х', y: 'й', z: 'з', "'": 'ъ'};
    const word = w => { const low = w.replace(/[‘’ʻʼ`]/g, "'").toLowerCase(); let out = '', i = 0;
      while (i < low.length) { const p = P.find(([l]) => low.startsWith(l, i)); if (p) { out += p[1]; i += p[0].length; } else { out += (low[i] === 'e' && i === 0) ? 'э' : (S[low[i]] || low[i]); i++; } }
      return w[0] === w[0].toUpperCase() && /[A-Za-z]/.test(w[0]) ? out[0].toUpperCase() + out.slice(1) : out; };
    const cyr = t => t.replace(/[A-Za-z]+(?:['‘’ʻʼ`][A-Za-z]+)*/g, word);
    for (const k of Object.keys(T)) { const v = T[k]; T[k] = typeof v === 'function' ? (...a) => cyr(v(...a)) : cyr(v); }
  }
  const STORE = 'ismlar_favorites_v3';
  const WEEK = 7 * 86400000;
  const normalize = s => (s || '').replace(/[‘ʻ`’ʼ]/g, "'").trim().toLowerCase().replace(/ё/g, 'е').replace(/ö/g, "o'").replace(/ğ/g, "g'").replace(/ş/g, 'sh').replace(/ç/g, 'ch');
  let indexPromise, memory = [], writable = true;
  const read = name => { try { return localStorage.getItem(name); } catch (e) { writable = false; return null; } };
  const write = () => { try { localStorage.setItem(STORE, JSON.stringify(memory)); } catch (e) { writable = false; } };
  function index() {
    if (!indexPromise) indexPromise = fetch(LANG === 'uz' ? '/search-index.json' : '/search-index-' + LANG + '.json').then(r => {
      if (!r.ok) throw new Error(T.loadErr);
      return r.json();
    }).catch(e => { indexPromise = null; throw e; });
    return indexPromise;
  }
  function valid(rows) {
    const now = Date.now(), seen = new Set();
    return (Array.isArray(rows) ? rows : []).filter(f => {
      if (!f || typeof f.key !== 'string' || !Number.isFinite(f.addedAt) || f.addedAt > now || seen.has(f.key)) return false;
      seen.add(f.key);
      return true;
    });
  }
  async function loadFavorites() {
    const current = read(STORE);
    try {
      if (current !== null) memory = valid(JSON.parse(current));
      else {
        const legacy = JSON.parse(read('ismlar_favorites_v2') || '[]');
        if (Array.isArray(legacy) && legacy.length) {
          const names = await index();
          memory = valid(legacy.flatMap(f => {
            const item = f && names.find(x => x.id === f.id);
            return item ? [{key: item.key, addedAt: f.addedAt}] : [];
          }));
        }
      }
    } catch (e) {
      // Do not persist an empty v3 store after a failed legacy migration request.
      if (current === null && read('ismlar_favorites_v2')) throw e;
      memory = [];
    }
    memory = valid(memory);
    write();
    return memory;
  }
  function updateButtons() {
    document.querySelectorAll('[data-fav-count]').forEach(el => { el.textContent = memory.length; });
    document.querySelectorAll('[data-save-name]').forEach(el => {
      const active = memory.some(f => f.key === el.dataset.saveName);
      el.setAttribute('aria-pressed', String(active));
      el.textContent = active ? T.remove : T.add;
    });
  }
  function tile(item) {
    const link = document.createElement('a');
    link.className = 'catalog-name';
    link.href = item.url;
    const heading = document.createElement('h2');
    heading.textContent = item.l;
    const subtitle = document.createElement('small');
    subtitle.textContent = (item.g === 'm' ? T.boy : T.girl) + (item.origin ? ' · ' + item.origin : '');
    const meaning = document.createElement('p');
    meaning.textContent = item.m || T.noMeaning;
    link.append(heading, meaning, subtitle);
    return link;
  }
  const favoritesList = document.getElementById('favorite-results');
  async function renderFavorites() {
    if (!favoritesList) return;
    const status = document.getElementById('favorite-status');
    await loadFavorites();
    updateButtons();
    favoritesList.replaceChildren();
    if (!memory.length) { status.textContent = T.favEmpty; return; }
    const names = await index();
    let missing = 0;
    for (const favorite of memory) {
      const item = names.find(n => n.key === favorite.key || (n.alias || []).includes(favorite.key));
      if (!item) { missing++; continue; }
      const row = document.createElement('div');
      const button = document.createElement('button');
      button.className = 'nav-pill';
      button.type = 'button';
      button.textContent = T.removeBtn;
      button.setAttribute('aria-label', T.removeAria(item.l));
      button.addEventListener('click', async () => {
        await loadFavorites();
        memory = memory.filter(f => f.key !== item.key);
        write();
        await renderFavorites();
      });
      const left = document.createElement('p');
      left.className = 'note';
      left.textContent = T.savedHere;
      row.append(tile(item), left, button);
      favoritesList.append(row);
    }
    status.textContent = missing ? T.favMissing : '';
  }
  const status = document.querySelector('[data-save-status]');
  document.querySelectorAll('[data-save-name]').forEach(button => button.addEventListener('click', async () => {
    button.disabled = true;
    try {
      await loadFavorites();
      const k = button.dataset.saveName;
      const active = memory.some(f => f.key === k);
      memory = active ? memory.filter(f => f.key !== k) : [...memory, {key: k, addedAt: Date.now()}];
      write(); updateButtons();
      if (status) status.textContent = writable ? (active ? T.removed : T.saved) : T.noStorage;
    } catch (e) { if (status) status.textContent = T.favLoadErr; }
    finally { button.disabled = false; }
  }));
  loadFavorites().then(async () => { updateButtons(); await renderFavorites(); }).catch(() => {
    const el = status || document.getElementById('favorite-status');
    if (el) el.textContent = T.favReload;
  });
  window.addEventListener('storage', () => loadFavorites().then(() => { updateButtons(); return renderFavorites(); }).catch(() => {}));
  window.addEventListener('focus', () => loadFavorites().then(() => { updateButtons(); return renderFavorites(); }).catch(() => {}));

  document.querySelectorAll('[data-video-track]').forEach(track => {
    const carousel = track.closest('.video-carousel');
    if (!carousel) return;
    carousel.querySelectorAll('[data-video-scroll]').forEach(button => {
      button.addEventListener('click', () => {
        const direction = button.dataset.videoScroll === 'prev' ? -1 : 1;
        track.scrollBy({left: direction * Math.max(track.clientWidth * 0.86, 260), behavior: 'smooth'});
      });
    });
  });
  document.querySelectorAll('[data-article-track]').forEach(track => {
    const carousel = track.closest('.article-carousel');
    if (!carousel) return;
    carousel.querySelectorAll('[data-article-scroll]').forEach(button => {
      button.addEventListener('click', () => {
        const direction = button.dataset.articleScroll === 'prev' ? -1 : 1;
        track.scrollBy({left: direction * Math.max(track.clientWidth * 0.86, 260), behavior: 'smooth'});
      });
    });
  });

  const input = document.getElementById('name-search');
  if (input) {
    const results = document.getElementById('search-results');
    const status = document.getElementById('search-status');
    const more = document.getElementById('search-more');
    const gender = document.getElementById('filter-gender');
    let requestId = 0, limit = 50, matches = [], debounce;
    const render = () => {
      results.replaceChildren(...matches.slice(0, limit).map(tile));
      more.hidden = matches.length <= limit;
    };
    async function search() {
      const id = ++requestId;
      const q = normalize(input.value);
      results.replaceChildren(); more.hidden = true;
      const params = new URLSearchParams();
      if (q) params.set('q', input.value);
      if (gender.value) params.set('gender', gender.value);
      history.replaceState(null, '', location.pathname + (params.size ? '?' + params : ''));
      if (!q && !gender.value) { status.textContent = T.prompt; return; }
      status.textContent = T.searching;
      try {
        const names = await index();
        if (id !== requestId) return;
        matches = names.filter(n => normalize(n.l).includes(q) || normalize(n.k).includes(q));
        matches = matches.filter(n => !gender.value || n.g === gender.value);
        matches.sort((a, b) => Number(normalize(b.l).startsWith(q)) - Number(normalize(a.l).startsWith(q)) || a.l.localeCompare(b.l));
        limit = 50;
        status.textContent = matches.length ? T.found(matches.length) : T.none;
        render();
      } catch (e) { if (id === requestId) status.textContent = T.loadErr; }
    }
    input.value = new URLSearchParams(location.search).get('q') || '';
    gender.value = new URLSearchParams(location.search).get('gender') || '';
    gender.addEventListener('change', search);
    input.form.addEventListener('reset', () => setTimeout(search, 0));
    input.addEventListener('input', () => { ++requestId; clearTimeout(debounce); debounce = setTimeout(search, 120); });
    input.form.addEventListener('submit', e => { e.preventDefault(); track('search_submit', {query: input.value.trim()}); search(); });
    more.addEventListener('click', () => { limit += 50; render(); });
    search();
  }
  // ------------------------------------------------ new Uzbek alphabet (2027) -----------------
  // Pages are served in the current Latin alphabet; a reader can switch to the new one in the
  // language menu. The choice is stored in this browser and applied to the text as it appears.
  const toNew = s => s.replace(/O['‘ʻ’`ʼ]/g, 'Ö').replace(/o['‘ʻ’`ʼ]/g, 'ö').replace(/G['‘ʻ’`ʼ]/g, 'Ğ').replace(/g['‘ʻ’`ʼ]/g, 'ğ')
    .replace(/S[hH]/g, 'Ş').replace(/sh/g, 'ş').replace(/C[hH]/g, 'Ç').replace(/ch/g, 'ç');
  const SKIP = 'script,style,textarea,input,[data-keep],code';
  function convert(root) {
    if (root.nodeType === 3) { if (!root.parentElement || !root.parentElement.closest(SKIP)) { const v = toNew(root.nodeValue); if (v !== root.nodeValue) root.nodeValue = v; } return; }
    if (root.nodeType !== 1 || root.closest(SKIP)) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement.closest(SKIP) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    for (let n = walker.nextNode(); n; n = walker.nextNode()) { const v = toNew(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => { if (el.closest(SKIP)) return; ['placeholder', 'aria-label', 'title'].forEach(a => { if (el.hasAttribute(a)) el.setAttribute(a, toNew(el.getAttribute(a))); }); });
  }
  if (LANG === 'uz' && document.documentElement.classList.contains('script-new')) {
    convert(document.body);
    new MutationObserver(list => list.forEach(m => m.addedNodes.forEach(convert))).observe(document.body, { childList: true, subtree: true });
    document.querySelectorAll('.lang-menu a[data-script="new"]').forEach(a => a.setAttribute('aria-current', 'true'));
    document.querySelectorAll('.lang-menu a[data-script="old"]').forEach(a => a.removeAttribute('aria-current'));
  }
  document.documentElement.classList.remove('script-pending');
  document.addEventListener('click', e => {
    const menuLink = e.target.closest('.lang-menu a[data-lang]');
    if (menuLink) {
      try { if (menuLink.dataset.script) localStorage.setItem('bolaga_script', menuLink.dataset.script); } catch (err) {}
      if (menuLink.dataset.script) track('script_switch', {script: menuLink.dataset.script});
      // Same page, other script: reload so the choice applies at once.
      if (menuLink.dataset.lang === LANG && menuLink.getAttribute('href') === location.pathname) { e.preventDefault(); location.reload(); return; }
    }
    if (!e.target.closest('.lang-menu')) document.querySelectorAll('.lang-menu[open]').forEach(d => d.removeAttribute('open'));
    const langLink = e.target.closest('.lang-menu a[data-lang]');
    if (langLink) { try { localStorage.setItem('bolaga_lang', langLink.dataset.lang); } catch (err) {} track('language_switch', {lang: langLink.dataset.lang}); }
    const save = e.target.closest('[data-save-name]');
    if (save) track('favorite_toggle', {name: save.getAttribute('data-name-label') || ''});
    const share = e.target.closest('a[href*="t.me/share"]');
    if (share) track('telegram_share');
    const gender = e.target.closest('.gender-option, .gender-card-btn');
    if (gender) track('gender_select', {label: gender.textContent.trim().slice(0, 40)});
  });
})();
