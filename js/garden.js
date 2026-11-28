/* ==========================================================
   Jardim Interior — desenho e animação do jardim (canvas)
   O jardim é desenhado a 120x96 pixels e ampliado com CSS
   (image-rendering: pixelated) para manter o estilo pixel art.
   ========================================================== */

window.Garden = (function () {
  const W = 120;
  const H = 96;
  const HORIZON = 40;
  const FPS = 10;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let ctx;
  let skyLayer, landLayer, rainbowLayer;
  let stars = 0;
  let ground = [];
  let upright = [];
  let effects = new Set();
  let lanterns = [];
  let cottage = null;
  let highlights = [];
  let starFlashUntil = 0;
  let lastFrame = 0;
  const start = performance.now();

  /* Gerador aleatório com semente: o jardim é sempre igual */
  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function layer() {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    return c;
  }

  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  /* ---------- camadas estáticas (desenhadas uma só vez) ---------- */

  function makeSky() {
    const c = layer();
    const x = c.getContext('2d');
    const img = x.createImageData(W, H);
    const stops = [
      [0, '#c4c9f0'],
      [0.45, '#e5d3f1'],
      [0.8, '#fbd9e2'],
      [1, '#fdefdf']
    ].map(([t, col]) => [t, hexToRgb(col)]);
    const bayer = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
    const LEVELS = 9;

    function sample(t) {
      for (let i = 1; i < stops.length; i++) {
        if (t <= stops[i][0]) {
          const [t0, a] = stops[i - 1];
          const [t1, b] = stops[i];
          const k = (t - t0) / (t1 - t0);
          return a.map((v, j) => Math.round(v + (b[j] - v) * k));
        }
      }
      return stops[stops.length - 1][1];
    }

    for (let py = 0; py < H; py++) {
      const t = Math.min(1, py / (HORIZON + 4));
      const q = t * LEVELS;
      const base = Math.floor(q);
      const frac = q - base;
      for (let px = 0; px < W; px++) {
        const threshold = (bayer[py % 4][px % 4] + 0.5) / 16;
        const level = Math.min(LEVELS, frac > threshold ? base + 1 : base) / LEVELS;
        const [r, g, b] = sample(level);
        const i = (py * W + px) * 4;
        img.data[i] = r;
        img.data[i + 1] = g;
        img.data[i + 2] = b;
        img.data[i + 3] = 255;
      }
    }
    x.putImageData(img, 0, 0);
    return c;
  }

  function makeLand() {
    const c = layer();
    const x = c.getContext('2d');
    const r = rng(42);

    // colinas ao fundo
    for (let px = 0; px < W; px++) {
      const hb = Math.round(HORIZON - 10 + 4 * Math.sin(px / 17 + 0.6) + 2 * Math.sin(px / 8.5));
      x.fillStyle = '#d6edca';
      x.fillRect(px, hb, 1, H - hb);
      const hf = Math.round(HORIZON - 4 + 3 * Math.sin(px / 15 + 2) + 1.5 * Math.sin(px / 6));
      x.fillStyle = '#c5e6b6';
      x.fillRect(px, hf, 1, H - hf);
    }

    // relva em faixas suaves
    const bands = ['#c0e4b0', '#b9e0a9', '#b2dca2', '#abd89c', '#a4d495'];
    const top = HORIZON + 2;
    const bh = Math.ceil((H - top) / bands.length);
    bands.forEach((col, i) => {
      x.fillStyle = col;
      x.fillRect(0, top + i * bh, W, bh);
    });
    // transição em xadrez entre faixas
    for (let i = 1; i < bands.length; i++) {
      x.fillStyle = bands[i - 1];
      const y = top + i * bh;
      for (let px = i % 2; px < W; px += 2) x.fillRect(px, y, 1, 1);
    }
    // tufos de relva e brilhos
    for (let i = 0; i < 60; i++) {
      const tx = Math.floor(r() * W);
      const ty = top + 3 + Math.floor(r() * (H - top - 3));
      x.fillStyle = r() < 0.5 ? '#92ca89' : '#89c283';
      x.fillRect(tx, ty, 1, 1);
      x.fillRect(tx - 1, ty - 1, 1, 1);
      x.fillRect(tx + 1, ty - 1, 1, 1);
    }
    for (let i = 0; i < 30; i++) {
      x.fillStyle = '#d2efc4';
      x.fillRect(Math.floor(r() * W), top + 2 + Math.floor(r() * (H - top - 2)), 1, 1);
    }
    return c;
  }

  function makeRainbow() {
    const c = layer();
    const x = c.getContext('2d');
    const cols = ['#f7b4c2', '#f9d0aa', '#fbeaa8', '#cbe9b9', '#badcf1', '#d4c4f1'];
    const cx = 60;
    const cy = HORIZON + 14;
    cols.forEach((col, i) => {
      x.fillStyle = col;
      const radius = 46 - i * 2;
      for (let a = Math.PI; a <= 2 * Math.PI; a += 0.004) {
        x.fillRect(Math.round(cx + Math.cos(a) * radius), Math.round(cy + Math.sin(a) * radius), 1, 2);
      }
    });
    return c;
  }

  /* ---------- elementos aleatórios fixos ---------- */

  const skyStars = (function () {
    const r = rng(7);
    return Array.from({ length: 100 }, () => ({
      x: 2 + Math.floor(r() * 116),
      y: 2 + Math.floor(r() * 24),
      ph: r() * Math.PI * 2,
      big: r() < 0.15
    }));
  })();

  const clouds = [
    { x: 8, y: 6, speed: 1.2, sprite: 'cloud' },
    { x: 70, y: 14, speed: 0.8, sprite: 'cloudSmall' },
    { x: 100, y: 4, speed: 1.0, sprite: 'cloudSmall' }
  ];

  const butterflies = [
    { cx: 45, cy: 62, rx: 22, ry: 8, a: 0.35, b: 0.7, ph: 0, sprite: 'butterfly' },
    { cx: 84, cy: 72, rx: 18, ry: 9, a: 0.28, b: 0.55, ph: 2, sprite: 'butterflyLilac' },
    { cx: 22, cy: 78, rx: 13, ry: 6, a: 0.4, b: 0.8, ph: 4, sprite: 'butterflyYellow' }
  ];

  const fireflies = (function () {
    const r = rng(1234);
    return Array.from({ length: 14 }, () => ({
      x: 6 + r() * 108,
      y: 46 + r() * 44,
      ph: r() * Math.PI * 2
    }));
  })();

  /* ---------- construir a lista de desenhos a partir das estrelas ---------- */

  function rebuild() {
    const { unlockables, bonus } = window.APP_DATA;
    ground = [];
    upright = [];
    lanterns = [];
    cottage = null;
    effects = new Set();

    unlockables.forEach(u => {
      if (u.cost > stars) return;
      if (u.effect) effects.add(u.effect);
      (u.place || []).forEach(p => {
        const d = { id: u.id, sprite: p[2] || u.sprite, x: p[0], y: p[1] };
        (u.layer === 'ground' ? ground : upright).push(d);
        if (d.sprite === 'lantern') lanterns.push(d);
        if (d.sprite === 'cottage') cottage = d;
      });
    });

    if (stars === 0) upright.push({ id: 'sprout', sprite: 'sprout', x: 56, y: 83 });

    // flores silvestres depois do último desbloqueio
    if (stars >= bonus.after) {
      const count = Math.min(bonus.max, Math.floor((stars - bonus.after) / bonus.every));
      const r = rng(99);
      let made = 0;
      while (made < count) {
        const x = 5 + Math.floor(r() * 110);
        const y = 74 + Math.floor(r() * 22);
        const sprite = bonus.sprites[Math.floor(r() * bonus.sprites.length)];
        const onPond = x > 25 && x < 51 && y < 79;
        const onPath = Math.abs(x - (63 + (95 - y) * 0.2)) < 4;
        if (onPond || onPath) continue;
        made++;
        upright.push({ id: 'bonus' + made, sprite, x, y });
      }
    }

    upright.sort((a, b) => a.y - b.y);
  }

  /* ---------- desenho ---------- */

  function drawSprite(name, x, y, frame = 0) {
    const s = window.Sprites.get(name, frame);
    ctx.drawImage(s, Math.round(x - Math.floor(s.width / 2)), Math.round(y - s.height));
  }

  function plus(x, y, color, alpha) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
    ctx.fillRect(x - 1, y, 1, 1);
    ctx.fillRect(x + 1, y, 1, 1);
    ctx.fillRect(x, y - 1, 1, 1);
    ctx.fillRect(x, y + 1, 1, 1);
  }

  function draw(t, now) {
    ctx.globalAlpha = 1;
    ctx.drawImage(skyLayer, 0, 0);

    // uma estrela no céu por cada conquista
    const n = Math.min(stars, skyStars.length);
    for (let i = 0; i < n; i++) {
      const s = skyStars[i];
      const tw = reduced ? 1 : 0.5 + 0.5 * Math.sin(t * 1.7 + s.ph);
      if (s.big && tw > 0.55) {
        plus(s.x, s.y, '#fffdf5', 0.4 + 0.6 * tw);
      } else {
        ctx.globalAlpha = 0.4 + 0.6 * tw;
        ctx.fillStyle = '#fffdf5';
        ctx.fillRect(s.x, s.y, 1, 1);
      }
    }
    // a estrela mais recente brilha ao ser criada
    if (now < starFlashUntil && n > 0) {
      const s = skyStars[n - 1];
      const blink = Math.floor(now / 150) % 2;
      plus(s.x, s.y, blink ? '#fff3a6' : '#ffffff', 1);
      if (blink) {
        ctx.fillRect(s.x - 2, s.y, 1, 1);
        ctx.fillRect(s.x + 2, s.y, 1, 1);
        ctx.fillRect(s.x, s.y - 2, 1, 1);
        ctx.fillRect(s.x, s.y + 2, 1, 1);
      }
    }
    ctx.globalAlpha = 1;

    if (effects.has('rainbow')) {
      ctx.globalAlpha = 0.75;
      ctx.drawImage(rainbowLayer, 0, 0);
      ctx.globalAlpha = 1;
    }

    // nuvens
    clouds.forEach(c => {
      const sprite = window.Sprites.get(c.sprite);
      const span = W + sprite.width * 2;
      const x = ((c.x + t * c.speed) % span) - sprite.width;
      ctx.globalAlpha = 0.9;
      ctx.drawImage(sprite, Math.round(x), c.y);
    });
    ctx.globalAlpha = 1;

    ctx.drawImage(landLayer, 0, 0);

    const slowFrame = Math.floor(t * 1.5);
    ground.forEach(d => drawSprite(d.sprite, d.x, d.y, slowFrame % window.Sprites.frameCount(d.sprite)));
    upright.forEach(d => drawSprite(d.sprite, d.x, d.y, slowFrame % window.Sprites.frameCount(d.sprite)));

    // brilho das lanternas
    lanterns.forEach((l, i) => {
      const pulse = reduced ? 0.2 : 0.16 + 0.07 * Math.sin(t * 2 + i);
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#fff1a8';
      ctx.beginPath();
      ctx.arc(l.x, l.y - 5, 6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // fumo da chaminé
    if (cottage && !reduced) {
      for (let i = 0; i < 3; i++) {
        const phase = (t * 0.35 + i / 3) % 1;
        const sx = cottage.x + 6 + Math.round(Math.sin(phase * 6 + i) * 1.5);
        const sy = cottage.y - 15 - Math.round(phase * 12);
        ctx.globalAlpha = 0.75 * (1 - phase);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(sx, sy, phase > 0.5 ? 2 : 1, phase > 0.5 ? 2 : 1);
      }
      ctx.globalAlpha = 1;
    }

    // borboletas
    if (effects.has('butterflies')) {
      butterflies.forEach((b, i) => {
        const x = b.cx + Math.sin(t * b.a + b.ph) * b.rx;
        const y = b.cy + Math.sin(t * b.b + b.ph * 1.7) * b.ry;
        const frame = reduced ? 0 : Math.floor(t * 4 + i) % 2;
        drawSprite(b.sprite, x, y, frame);
      });
    }

    // pirilampos
    if (effects.has('fireflies')) {
      fireflies.forEach(f => {
        const x = Math.round(f.x + Math.sin(t * 0.6 + f.ph) * 6);
        const y = Math.round(f.y + Math.cos(t * 0.5 + f.ph * 1.3) * 4);
        const a = reduced ? 0.8 : Math.max(0, Math.sin(t * 1.5 + f.ph));
        ctx.globalAlpha = a * 0.25;
        ctx.fillStyle = '#fff6a8';
        ctx.fillRect(x - 1, y - 1, 3, 3);
        ctx.globalAlpha = a;
        ctx.fillRect(x, y, 1, 1);
      });
      ctx.globalAlpha = 1;
    }

    // brilhos à volta de um elemento novo
    highlights = highlights.filter(h => h.until > now);
    highlights.forEach(h => {
      const life = (h.until - now) / h.duration;
      const tt = now / 1000;
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + tt * 1.5;
        const radius = h.r + Math.sin(tt * 3 + i) * 2;
        const px = Math.round(h.x + Math.cos(ang) * radius);
        const py = Math.round(h.y + Math.sin(ang) * radius * 0.7);
        const blink = (Math.floor(tt * 6) + i) % 2;
        plus(px, py, blink ? '#fff7c2' : '#ffffff', Math.min(1, life * 1.5));
      }
    });
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    requestAnimationFrame(loop);
    if (now - lastFrame < 1000 / FPS) return;
    lastFrame = now;
    const t = reduced ? 0 : (now - start) / 1000;
    draw(t, now);
  }

  /* ---------- API pública ---------- */

  function init(canvas) {
    canvas.width = W;
    canvas.height = H;
    ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    skyLayer = makeSky();
    landLayer = makeLand();
    rainbowLayer = makeRainbow();
    rebuild();
    requestAnimationFrame(loop);
  }

  /**
   * Atualiza o jardim.
   * options.newStar  -> faz brilhar a estrela mais recente no céu
   * options.highlight -> ids de elementos acabados de desbloquear
   */
  function update(starCount, options = {}) {
    stars = starCount;
    rebuild();
    const now = performance.now();
    if (options.newStar) starFlashUntil = now + 3500;

    (options.highlight || []).forEach(id => {
      const items = ground.concat(upright).filter(d => d.id === id);
      const duration = 5000;
      if (items.length === 0) {
        highlights.push({ x: 60, y: 55, r: 18, until: now + duration, duration });
        return;
      }
      items.forEach(d => {
        const s = window.Sprites.get(d.sprite);
        highlights.push({
          x: d.x,
          y: d.y - s.height / 2,
          r: Math.max(6, Math.max(s.width, s.height) * 0.7),
          until: now + duration,
          duration
        });
      });
    });

    // redesenha já, sem esperar pelo próximo frame da animação
    if (ctx) draw(reduced ? 0 : (now - start) / 1000, now);
  }

  return { init, update };
})();
