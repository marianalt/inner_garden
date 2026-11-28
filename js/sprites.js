/* ==========================================================
   Jardim Interior — desenhos em pixel art
   Cada desenho é uma grelha de texto: cada letra é uma cor
   da paleta e '.' é transparente.
   Para criar um novo elemento: acrescenta aqui a grelha e
   usa o nome em data.js.
   ========================================================== */

window.Sprites = (function () {
  const PALETTE = {
    g: '#9fd3a0', // folha
    G: '#74b67f', // folha escura
    d: '#55966a', // verde profundo
    h: '#c9ecc0', // brilho verde
    p: '#f7b6c8', // rosa
    P: '#e98aa8', // rosa forte
    y: '#ffe590', // amarelo
    Y: '#f3c25a', // dourado
    w: '#fffaf0', // branco creme
    c: '#fbe9cf', // creme (paredes)
    C: '#e8cfac', // creme sombra
    b: '#c79a74', // madeira
    B: '#93684d', // madeira escura
    r: '#f5aab0', // telhado
    R: '#d9788a', // telhado escuro
    l: '#d8bdf2', // lilás
    L: '#ab8ad8', // lilás forte
    u: '#a9dcec', // água
    U: '#82c4da', // água funda
    s: '#eafafd', // reflexo
    k: '#ddd4c8', // pedra
    K: '#b5a99b', // pedra escura
    t: '#ffe8a3', // janela iluminada
    a: '#f28f8f', // maçã / detalhe
    m: '#f19a9a', // cogumelo
    M: '#d8707c'  // cogumelo escuro
  };

  const SILHOUETTE = '#ddd2e6';

  const DEFS = {
    sprout: { grid: [
      '...p...',
      'gg.P.gg',
      'gGg.gGg',
      '.gGgGg.',
      '...G...',
      '...G...',
      '..bBb..'
    ] },

    tulip: { grid: [
      'p.P.p',
      'ppPpp',
      'PpppP',
      '.PpP.',
      '..G..',
      'g.G..',
      '.gG.g',
      '..Gg.'
    ] },
    tulipLilac:  { base: 'tulip', palette: { p: '#dcc4f5', P: '#b394e0' } },
    tulipYellow: { base: 'tulip', palette: { p: '#ffe590', P: '#f3c25a' } },

    daisy: { grid: [
      '.w.w.',
      'wwYww',
      '.w.w.',
      '..G..',
      '.gG..',
      '..Gg.',
      '..G..'
    ] },

    smallFlower: { grid: [
      '.p.',
      'pyp',
      '.p.',
      '.G.',
      'gG.'
    ] },
    smallFlowerBlue: { base: 'smallFlower', palette: { p: '#b9dcf5', y: '#fffaf0' } },

    lavender: { grid: [
      'L...L',
      'lL.Ll',
      'Ll.lL',
      '.lLl.',
      '.GlG.',
      '..G..',
      '.gG..',
      '..G..'
    ] },

    sunflower: { grid: [
      '..YyY..',
      '.YyyyY.',
      'YyBbByY',
      'yyBBByy',
      'YyBbByY',
      '.YyyyY.',
      '..YyY..',
      '...G...',
      '.ggG...',
      '..gGgg.',
      '...G...',
      '...G...'
    ] },

    bush: { grid: [
      '...gggg...',
      '..ggaGgg..',
      '.gGhggga..',
      'ggggaGgggg',
      'gaGgggggaG',
      '.dGdGdGdd.'
    ], palette: { a: '#b6e2ae' } },
    rosebush: { base: 'bush', palette: { a: '#f48fb1', h: '#fbd0dc' } },

    tree: { grid: [
      '....ggggg....',
      '..gggggGggg..',
      '.ggGgghggggg.',
      'gggghgggGgagg',
      'gaggGgggggggG',
      'gGgggggaggGgg',
      '.GgggGgggggG.',
      '..GdGgggdGG..',
      '....dGBGd....',
      '.....BbB.....',
      '.....BbB.....',
      '.....Bbb.....',
      '....BBbBB....'
    ] },
    blossomTree: { base: 'tree', palette: {
      g: '#fbcfdc', G: '#f2a6bf', d: '#d98aa6', h: '#fff0f4', a: '#fffaf0'
    } },

    pine: { grid: [
      '.....d.....',
      '....dGd....',
      '...dGgGd...',
      '....GgG....',
      '...GgggG...',
      '..GgghggG..',
      '...GgggG...',
      '..GggggggG.',
      '.GgghgggggG',
      'GgggggghgggG',
      '.....B.....',
      '.....B.....'
    ], palette: { g: '#86c497', G: '#5f9f75', d: '#4c8862', h: '#b4e0bb' } },

    mushroom: { grid: [
      '.mMm.',
      'mwmmM',
      'Mmmwm',
      '..c..',
      '.cCc.'
    ] },

    stone: { grid: [
      '.kkk.',
      'kkkkK',
      '.KKK.'
    ] },

    pond: { frames: [
      [
        '.....kkkkkkkkkkkk.....',
        '...kkuuuuuuuuuuuukk...',
        '.kkuuusuuuuuuUuuuuukk.',
        'kuuuuuuuUuuuuuuusuuuuk',
        'kuuUuuuuuuusuuuuuuUuuk',
        '.kkuuuuuUuuuuuuUuuukk.',
        '...kkuuuuuuuuuuuukk...',
        '.....kkkkkkkkkkkk.....'
      ],
      [
        '.....kkkkkkkkkkkk.....',
        '...kkuuuuuuuuuuuukk...',
        '.kkuuuuusuuuuuuUuuukk.',
        'kuuuuuUuuuuuuuuuuusuuk',
        'kuuuuUuuusuuuuuuuuuUuk',
        '.kkuuuuuuuUuuuuuuUukk.',
        '...kkuuuuuuuuuuuukk...',
        '.....kkkkkkkkkkkk.....'
      ]
    ] },

    lilypad: { grid: [
      '..p..',
      '.gpg.',
      'ggGgg',
      '.ggg.'
    ] },

    cottage: { grid: [
      '........R........',
      '.......RrR...kk..',
      '......RrrrR..kk..',
      '.....RrrrrrR.kk..',
      '....RrrrrrrrRkk..',
      '...RrrrrrrrrrR...',
      '..RrrrrrrrrrrrR..',
      '.RRRRRRRRRRRRRRR.',
      '..CcccccccccccC..',
      '..CcttcBBBcttcC..',
      '..CcttcBbBcttcC..',
      '..CcPPcBbBcPPcC..',
      '..CccccBbBccccC..',
      '.kkkkkkkkkkkkkkk.'
    ] },

    mushroomHouse: { grid: [
      '...PPPPP...',
      '.PPpwppppP.',
      'PppppppwppP',
      'PpwpppppwpP',
      '.PPPPPPPPP.',
      '...ccccc...',
      '...ctcbc...',
      '...cccbc...',
      '...cccbc...',
      '..kkkkkkk..'
    ] },

    fence: { grid: [
      '.w...w...w...w.',
      'www.www.www.www',
      'wwwwwwwwwwwwwww',
      'wCw.wCw.wCw.wCw',
      'wwwwwwwwwwwwwww',
      'wCw.wCw.wCw.wCw',
      'wCw.wCw.wCw.wCw'
    ] },

    bench: { grid: [
      'B........B',
      'bbbbbbbbbb',
      'B........B',
      'bbbbbbbbbb',
      'BBBBBBBBBB',
      '.B......B.',
      '.B......B.'
    ] },

    lantern: { grid: [
      '.B.',
      'BBB',
      'BtB',
      'BtB',
      'BBB',
      '.B.',
      '.B.',
      'BBB'
    ] },

    cloud: { grid: [
      '....www.....',
      '..wwwwwww...',
      '.wwwwwwwwww.',
      'wwwwwwwwwwww',
      '.wwwwwwwwww.'
    ] },
    cloudSmall: { grid: [
      '..www..',
      '.wwwww.',
      'wwwwwww'
    ] },

    /* Borboletas no jardim (2 frames: asas abertas / fechadas) */
    butterfly: { frames: [
      ['PP.PP', '.pBp.', '.p.p.'],
      ['.....', '.PBP.', '..B..']
    ] },
    butterflyLilac:  { base: 'butterfly', palette: { p: '#dcc4f5', P: '#b394e0' } },
    butterflyYellow: { base: 'butterfly', palette: { p: '#ffe590', P: '#f3c25a' } },

    /* Ícones para a coleção / interface */
    butterflyIcon: { grid: [
      'PP...PP',
      'PpPBPpP',
      '.ppBpp.',
      '.pPBPp.',
      '..p.p..'
    ] },
    firefly: { grid: [
      '..y..',
      '.yYy.',
      'yYwYy',
      '.yYy.',
      '..y..'
    ] },
    rainbow: { grid: [
      '..PPPPP..',
      '.PyyyyyP.',
      'PyuuuuuyP',
      'Pyu...uyP',
      'Pyu...uyP'
    ] },
    star: { grid: [
      '...Y...',
      '..YyY..',
      'YYyyyYY',
      '.YyyyY.',
      '..YyY..',
      '.YY.YY.',
      '.Y...Y.'
    ] }
  };

  const cache = new Map();

  function resolve(name) {
    const def = DEFS[name];
    if (!def) throw new Error('Sprite desconhecido: ' + name);
    if (def.base) {
      const base = resolve(def.base);
      return { frames: base.frames, palette: Object.assign({}, base.palette, def.palette) };
    }
    return { frames: def.frames || [def.grid], palette: def.palette || {} };
  }

  /** Devolve um pequeno canvas com o desenho (1 pixel = 1 pixel). */
  function get(name, frame = 0, silhouette = false) {
    const key = name + '|' + frame + '|' + silhouette;
    if (cache.has(key)) return cache.get(key);

    const { frames, palette } = resolve(name);
    const grid = frames[frame % frames.length];
    const h = grid.length;
    const w = Math.max(...grid.map(row => row.length));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < grid[y].length; x++) {
        const ch = grid[y][x];
        if (ch === '.' || ch === ' ') continue;
        const color = silhouette ? SILHOUETTE : (palette[ch] || PALETTE[ch]);
        if (!color) continue;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
    cache.set(key, canvas);
    return canvas;
  }

  function frameCount(name) {
    return resolve(name).frames.length;
  }

  /** Imagem ampliada (dataURL) para usar em <img> na interface. */
  function icon(name, scale = 6, silhouette = false) {
    const src = get(name, 0, silhouette);
    // 'auto': desenhos pequenos ficam mais ampliados, para todos terem tamanho parecido
    if (scale === 'auto') scale = Math.max(4, Math.min(10, Math.round(64 / Math.max(src.width, src.height))));
    const c = document.createElement('canvas');
    c.width = src.width * scale;
    c.height = src.height * scale;
    const ctx = c.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(src, 0, 0, c.width, c.height);
    return c.toDataURL();
  }

  return { get, frameCount, icon, PALETTE };
})();
