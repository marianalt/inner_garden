/* ==========================================================
   Jardim Interior — interface e lógica principal
   ========================================================== */

(function () {
  const DATA = window.APP_DATA;
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  let state = Store.load();
  let toastTimer = null;

  /* ---------- utilidades ---------- */

  const starCount = () => state.achievements.length;
  const nextUnlock = n => DATA.unlockables.find(u => u.cost > n) || null;
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const plural = (n, one, many) => (n === 1 ? one : many);
  const iconOf = u => u.icon || u.sprite;

  function newId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text != null) e.textContent = text;
    return e;
  }

  function pixelImg(sprite, className, silhouette = false) {
    const img = el('img', 'pixel ' + (className || ''));
    img.src = Sprites.icon(sprite, 'auto', silhouette);
    img.alt = '';
    return img;
  }

  function showToast(text) {
    const t = $('#toast');
    t.textContent = text;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 3200);
  }

  /* ---------- ecrã principal ---------- */

  function renderHome() {
    const n = starCount();
    $('#starCount').textContent = n;
    $('#starCountSmall').textContent = n;
    $('#starLabel').textContent = plural(n, 'estrela conquistada', 'estrelas conquistadas');

    const next = nextUnlock(n);
    let label, hint, pct, icon;

    if (next) {
      const prev = DATA.unlockables.filter(u => u.cost <= n).pop();
      const from = prev ? prev.cost : 0;
      const missing = next.cost - n;
      pct = ((n - from) / (next.cost - from)) * 100;
      label = 'A seguir: ' + next.name;
      hint = 'Falta' + (missing === 1 ? ' 1 estrela' : 'm ' + missing + ' estrelas') + ' · sem pressa';
      icon = Sprites.icon(iconOf(next), 'auto', true);
    } else {
      const b = DATA.bonus;
      const into = (n - b.after) % b.every;
      const missing = b.every - into;
      pct = (into / b.every) * 100;
      label = 'A seguir: uma flor silvestre';
      hint = 'Falta' + (missing === 1 ? ' 1 estrela' : 'm ' + missing + ' estrelas') + ' · o teu jardim continua a crescer';
      icon = Sprites.icon('smallFlower', 'auto');
    }

    $('#nextLabel').textContent = label;
    $('#nextHint').textContent = hint;
    $('#nextIcon').src = icon;
    $('#progressBar').style.width = Math.max(4, pct) + '%';
    $('#progress').setAttribute('aria-valuenow', Math.round(pct));
  }

  function renderMotivation() {
    const msg = starCount() === 0 ? DATA.welcomeMessage : pick(DATA.messages);
    $('#motivation').textContent = msg;
  }

  /* ---------- histórico ---------- */

  function dayLabel(date) {
    const today = new Date();
    const d0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const d1 = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const diff = Math.round((d0 - d1) / 86400000);
    if (diff === 0) return 'Hoje';
    if (diff === 1) return 'Ontem';
    const opts = { day: 'numeric', month: 'long' };
    if (date.getFullYear() !== today.getFullYear()) opts.year = 'numeric';
    return date.toLocaleDateString('pt-PT', opts);
  }

  function renderHistory() {
    const list = $('#historyList');
    list.innerHTML = '';

    if (state.achievements.length === 0) {
      const empty = el('div', 'card empty');
      empty.appendChild(pixelImg('sprout', 'empty-icon'));
      empty.appendChild(el('p', null, 'Ainda não há estrelas aqui — e está tudo bem.'));
      empty.appendChild(el('p', 'muted', 'Quando reparares numa pequena vitória, regista-a. A primeira flor está à tua espera.'));
      list.appendChild(empty);
      return;
    }

    let currentDay = null;
    let group = null;
    state.achievements.slice().reverse().forEach(a => {
      const date = new Date(a.createdAt);
      const label = dayLabel(date);
      if (label !== currentDay) {
        currentDay = label;
        list.appendChild(el('h3', 'day-label', label));
        group = el('div', 'day-group');
        list.appendChild(group);
      }

      const cat = DATA.categories[a.category] || DATA.categories.crescimento;
      const item = el('article', 'card entry');
      item.appendChild(pixelImg('star', 'entry-star'));
      const body = el('div', 'entry-body');
      body.appendChild(el('h4', 'entry-title', a.title));
      if (a.description) body.appendChild(el('p', 'entry-desc', a.description));
      const meta = el('div', 'entry-meta');
      const tag = el('span', 'tag', cat.label);
      tag.style.background = cat.color;
      tag.style.color = cat.ink;
      meta.appendChild(tag);
      meta.appendChild(el('span', 'entry-time', date.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })));
      body.appendChild(meta);
      item.appendChild(body);
      group.appendChild(item);
    });
  }

  /* ---------- coleção ---------- */

  function renderCollection() {
    const n = starCount();
    const grid = $('#collectionGrid');
    grid.innerHTML = '';
    const total = DATA.unlockables.length;
    const got = DATA.unlockables.filter(u => u.cost <= n).length;
    $('#collectionSub').textContent = got + ' de ' + total + ' elementos no teu jardim';

    DATA.unlockables.forEach(u => {
      const unlocked = u.cost <= n;
      const card = el('div', 'card collect' + (unlocked ? ' is-unlocked' : ' is-locked'));
      const wrap = el('div', 'collect-icon');
      wrap.appendChild(pixelImg(iconOf(u), '', !unlocked));
      card.appendChild(wrap);
      card.appendChild(el('h4', 'collect-name', unlocked ? u.name : '???'));
      if (unlocked) {
        card.appendChild(el('p', 'collect-text', u.text));
      } else {
        const cost = el('p', 'collect-cost');
        cost.appendChild(pixelImg('star', 'mini-star'));
        cost.appendChild(document.createTextNode(' ' + u.cost));
        card.appendChild(cost);
      }
      grid.appendChild(card);
    });
  }

  /* ---------- navegação ---------- */

  function showView(name) {
    $$('.view').forEach(v => v.classList.toggle('is-active', v.id === 'view-' + name));
    $$('.tab').forEach(t => t.classList.toggle('is-active', t.dataset.view === name));
    if (name === 'history') renderHistory();
    if (name === 'collection') renderCollection();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------- overlays ---------- */

  function openOverlay(o) {
    o.hidden = false;
    requestAnimationFrame(() => o.classList.add('is-open'));
  }

  function closeOverlay(o) {
    o.classList.remove('is-open');
    setTimeout(() => { o.hidden = true; }, 250);
  }

  /* ---------- adicionar conquista ---------- */

  let selectedCategory = null;

  function renderChips() {
    const box = $('#suggestionChips');
    box.innerHTML = '';
    DATA.suggestions.forEach(s => {
      const chip = el('button', 'chip', s.title);
      chip.type = 'button';
      const cat = DATA.categories[s.category];
      chip.style.setProperty('--chip-bg', cat.color);
      chip.style.setProperty('--chip-ink', cat.ink);
      chip.addEventListener('click', () => {
        $('#achTitle').value = s.title;
        selectedCategory = s.category;
        $$('.chip').forEach(c => c.classList.toggle('is-selected', c === chip));
      });
      box.appendChild(chip);
    });
  }

  function openAdd() {
    $('#addForm').reset();
    selectedCategory = null;
    $$('.chip').forEach(c => c.classList.remove('is-selected'));
    openOverlay($('#addOverlay'));
  }

  function categoryFor(title) {
    const match = DATA.suggestions.find(s => s.title === title);
    return match ? match.category : (selectedCategory || 'crescimento');
  }

  function saveAchievement(e) {
    e.preventDefault();
    const title = $('#achTitle').value.trim();
    if (!title) {
      $('#achTitle').focus();
      return;
    }
    const description = $('#achDesc').value.trim();

    state.achievements.push({
      id: newId(),
      title,
      description,
      category: categoryFor(title),
      createdAt: new Date().toISOString()
    });

    const n = starCount();
    const fresh = DATA.unlockables.filter(u => u.cost <= n && !state.seenUnlocks.includes(u.id));
    fresh.forEach(u => state.seenUnlocks.push(u.id));

    // flor silvestre nova depois do jardim completo?
    const b = DATA.bonus;
    const bonusIndex = n > b.after && (n - b.after) % b.every === 0 ? (n - b.after) / b.every : 0;
    const highlight = fresh.map(u => u.id);
    if (bonusIndex && bonusIndex <= b.max) highlight.push('bonus' + bonusIndex);

    const saved = Store.save(state);

    closeOverlay($('#addOverlay'));
    showView('garden');
    playStarBurst();
    Garden.update(n, { newStar: true, highlight });
    renderHome();

    if (!saved) {
      showToast('Atenção: não foi possível guardar neste dispositivo.');
    } else if (fresh.length) {
      setTimeout(() => showCelebration(fresh), 1100);
    } else if (bonusIndex) {
      showToast('Nasceu uma nova flor silvestre. 🌼');
    } else {
      showToast(pick(DATA.celebrateMessages));
    }
  }

  function playStarBurst() {
    const burst = $('#starBurst');
    burst.classList.remove('is-playing');
    void burst.offsetWidth; // reinicia a animação
    burst.classList.add('is-playing');
    const pill = $('#starPill');
    pill.classList.remove('is-bumping');
    void pill.offsetWidth;
    pill.classList.add('is-bumping');
  }

  /* ---------- celebração ---------- */

  function showCelebration(items) {
    const icons = $('#celebrateIcons');
    icons.innerHTML = '';
    items.forEach(u => icons.appendChild(pixelImg(iconOf(u), 'celebrate-icon')));
    $('#celebrateName').textContent = items.map(u => u.name).join(' & ');
    $('#celebrateText').textContent = items[items.length - 1].text;

    const petals = $('#petals');
    petals.innerHTML = '';
    const colors = ['#f7b6c8', '#ffe590', '#d8bdf2', '#9fd3a0', '#fffaf0'];
    for (let i = 0; i < 22; i++) {
      const p = el('span', 'petal');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 1.6) + 's';
      p.style.animationDuration = (2.6 + Math.random() * 2) + 's';
      petals.appendChild(p);
    }
    openOverlay($('#celebrateOverlay'));
  }

  /* ---------- cópia de segurança (exportar / importar) ---------- */

  function exportBackup() {
    if (state.achievements.length === 0) {
      showToast('Ainda não há conquistas para guardar.');
      return;
    }
    const data = {
      app: 'jardim-interior',
      version: 1,
      exportedAt: new Date().toISOString(),
      achievements: state.achievements
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jardim-interior-' + new Date().toISOString().slice(0, 10) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Cópia guardada. 🌿');
  }

  function isValidAchievement(a) {
    return a && typeof a.title === 'string' && a.title.trim() &&
      typeof a.createdAt === 'string' && !isNaN(Date.parse(a.createdAt));
  }

  /* Junta as conquistas do ficheiro às atuais: nunca apaga estrelas nem duplica. */
  function importBackup(file) {
    const reader = new FileReader();
    reader.onload = () => {
      let data;
      try {
        data = JSON.parse(reader.result);
      } catch (e) {
        showToast('Este ficheiro não parece ser uma cópia do jardim.');
        return;
      }
      const list = Array.isArray(data) ? data : data && data.achievements;
      if (!Array.isArray(list)) {
        showToast('Este ficheiro não parece ser uma cópia do jardim.');
        return;
      }

      const known = new Set(state.achievements.map(a => a.id || a.createdAt + a.title));
      let added = 0;
      list.filter(isValidAchievement).forEach(a => {
        const key = a.id || a.createdAt + a.title;
        if (known.has(key)) return;
        known.add(key);
        state.achievements.push({
          id: a.id || newId(),
          title: a.title.trim().slice(0, 90),
          description: typeof a.description === 'string' ? a.description.slice(0, 600) : '',
          category: DATA.categories[a.category] ? a.category : 'crescimento',
          createdAt: a.createdAt
        });
        added++;
      });

      if (added === 0) {
        showToast('Estas conquistas já estão todas no teu jardim. 🌷');
        return;
      }

      state.achievements.sort((x, y) => Date.parse(x.createdAt) - Date.parse(y.createdAt));
      const n = starCount();
      DATA.unlockables.forEach(u => {
        if (u.cost <= n && !state.seenUnlocks.includes(u.id)) state.seenUnlocks.push(u.id);
      });

      if (!Store.save(state)) {
        showToast('Atenção: não foi possível guardar neste dispositivo.');
        return;
      }
      Garden.update(n, { newStar: true });
      renderHome();
      renderHistory();
      showToast(added === 1 ? '1 conquista recuperada. ✦' : added + ' conquistas recuperadas. ✦');
    };
    reader.onerror = () => showToast('Não foi possível ler o ficheiro.');
    reader.readAsText(file);
  }

  /* ---------- arranque ---------- */

  function init() {
    // ícones pixel nos elementos estáticos
    $$('img[data-sprite]').forEach(img => { img.src = Sprites.icon(img.dataset.sprite, 6); });

    // elementos já desbloqueados contam como vistos (sem celebrações repetidas)
    const n = starCount();
    DATA.unlockables.forEach(u => {
      if (u.cost <= n && !state.seenUnlocks.includes(u.id)) state.seenUnlocks.push(u.id);
    });

    Garden.init($('#gardenCanvas'));
    Garden.update(n);
    renderHome();
    renderMotivation();
    renderChips();

    $('#openAdd').addEventListener('click', openAdd);
    $('#cancelAdd').addEventListener('click', () => closeOverlay($('#addOverlay')));
    $('#addForm').addEventListener('submit', saveAchievement);
    $('#achTitle').addEventListener('input', () => {
      const v = $('#achTitle').value.trim();
      $$('.chip').forEach(c => c.classList.toggle('is-selected', c.textContent === v));
      if (!DATA.suggestions.some(s => s.title === v)) selectedCategory = null;
    });
    $('#addOverlay').addEventListener('click', e => {
      if (e.target.id === 'addOverlay') closeOverlay($('#addOverlay'));
    });
    $('#closeCelebrate').addEventListener('click', () => closeOverlay($('#celebrateOverlay')));
    $('#celebrateOverlay').addEventListener('click', e => {
      if (e.target.id === 'celebrateOverlay') closeOverlay($('#celebrateOverlay'));
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      ['#addOverlay', '#celebrateOverlay'].forEach(id => {
        if (!$(id).hidden) closeOverlay($(id));
      });
    });
    $$('.tab').forEach(t => t.addEventListener('click', () => showView(t.dataset.view)));

    $('#exportBtn').addEventListener('click', exportBackup);
    $('#importBtn').addEventListener('click', () => $('#importFile').click());
    $('#importFile').addEventListener('change', e => {
      const file = e.target.files[0];
      e.target.value = ''; // permite escolher o mesmo ficheiro outra vez
      if (file) importBackup(file);
    });

    Store.requestPersistence();
    if (!Store.isAvailable()) {
      showToast('Este navegador não está a permitir guardar dados.');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
