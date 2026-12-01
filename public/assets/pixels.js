const shapes = {
  robot: ['....11....','....22....','..111111..','.12222221.','1221221221','1221221221','1222222221','1221112221','.12222221.','..11..11..'],
  computer: ['1111111111','1222222221','1233333321','1234334321','1233333321','1222222221','1111111111','....11....','..111111..','..........'],
  database: ['..111111..','.12222221.','1222222221','1111111111','1222222221','1222222221','1111111111','1222222221','.12222221.','..111111..'],
  cloud: ['..........','....111...','...12221..','.1112221..','122222221.','1222222221','.11111111.','..........','..........','..........'],
  folder: ['..........','1111......','122211111.','1222222221','1222222221','1222222221','1222222221','1111111111','..........','..........'],
  chart: ['..........','1.........','1......44.','1......44.','1...22.44.','1...22.44.','1.33.2244.','1.33.2244.','1111111111','..........'],
  bolt: ['.....111..','....1221..','...1221...','..1221....','.12221111.','..1111221.','....1221..','...1221...','..1221....','..111.....'],
  ghost: ['...1111...','..122221..','.12222221.','1221221221','1221221221','1222222221','1222222221','1222222221','111.11.111','..........'],
  heart: ['..........','.111..111.','1222112221','1222222221','1222222221','.12222221.','..122221..','...1221...','....11....','..........'],
  game: ['..........','..111111..','.12222221.','1221224221','1211122421','1221222221','1222222221','111....111','..........','..........'],
  card: ['..........','1111111111','1222222221','1233224421','1233222221','1222224421','1222222221','1111111111','..........','..........'],
  vote: ['....111...','...12221..','..12221...','1111111111','1222222221','1211111121','1222222221','1222222221','1222222221','1111111111'],
  check: ['..........','..111111..','.12222221.','1222222221','1222221421','1242214421','1224142221','1222422221','.12222221.','..111111..'],
  disk: ['1111111111','1233333221','1233313221','1233333221','1222222221','1211111121','1233333321','1233333321','1233333321','1111111111'],
  source: ['111111....','1222221...','12222211..','122222221.','121111221.','122222221.','121111121.','122222221.','121111121.','122222221.','111111111.'],
  gear: ['....111....','..1122211..','..1222221..','.122111221.','11213.31211','1221...1221','11213.31211','.122111221.','..1222221..','..1122211..','....111....'],
  'hero-database': ['..1111111..','.122222221.','12222222221','11122222111','12211111221','12222222221','11122222111','12211111221','12222222221','.122222221.','..1111111..'],
  arrow: ['.....1...','......1..','.......1.','111111111','.......1.','......1..','.....1...'],
  briefcase: ['...1111...','...1221...','1111111111','1222222221','1222222221','1111111111','1222112221','1222222221','1222222221','1111111111'],
  chip: ['..1.11.1..','..111111..','1112222111','.12222221.','1122222211','1122222211','.12222221.','1112222111','..111111..','..1.11.1..'],
  cap: ['..........','....11....','..111111..','1111111111','.11111111.','..1111111.','..1222211.','..1111111.','........1.','..........'],
  mail: ['..........','1111111111','1212222121','1221221221','1222112221','1222222221','1222222221','1222222221','1111111111','..........']
};

let colors;

export function readPalette() {
  const tokens = getComputedStyle(document.documentElement);
  const get = name => tokens.getPropertyValue(name).trim();
  colors = {
    1: get('--ink'),
    2: get('--pixel-fill'),
    3: get('--bg'),
    4: get('--pixel-shade'),
    bg: get('--quiet'),
    line: get('--grid'),
    ink: get('--ink'),
    visor: get('--mascot-visor'),
    eyes: get('--mascot-eyes')
  };
}

export function sprite(ctx, name, x, y, size, { look = 0, blink = false, happy = false } = {}) {
  const shape = shapes[name] || shapes.robot;
  x = Math.round(x);
  y = Math.round(y);
  shape.forEach((row, j) => [...row].forEach((value, i) => {
    if (value === '.') return;
    ctx.fillStyle = colors[value];
    ctx.fillRect(x + i * size, y + j * size, size, size);
  }));

  if (name === 'robot' || name === 'ghost') {
    const eyeY = y + (name === 'robot' ? 4 : 3) * size;
    for (const column of [3, 6]) {
      const eyeX = x + column * size;
      ctx.fillStyle = colors[2];
      ctx.fillRect(eyeX - Math.floor(size / 2), eyeY, size * 2, size * 2);
      ctx.fillStyle = colors[1];
      ctx.fillRect(eyeX + Math.round(look * size / 2), eyeY, Math.max(1, Math.round(size * .65)), blink ? Math.max(1, Math.round(size / 4)) : size * 2);
    }
    if (happy) {
      ctx.fillStyle = colors[4];
      ctx.fillRect(x + 4 * size, y + 7 * size, 2 * size, size);
    }
  }
}

export function drawIcon(canvas) {
  const name = canvas.dataset.icon;
  const shape = shapes[name] || shapes.robot;
  const width = Math.max(...shape.map(row => row.length));
  const size = Math.floor(canvas.width / (Math.max(width, shape.length) + 2));
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  sprite(ctx, name, (canvas.width - width * size) / 2, (canvas.height - shape.length * size) / 2, size);
}

export function grid(ctx, width, height, step = 16, transparent = false) {
  ctx.clearRect(0, 0, width, height);
  if (!transparent) {
    ctx.fillStyle = colors.bg;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = .5; x < width; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = .5; y < height; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();
}

export function startMascot(canvas, preference) {
  const ctx = canvas.getContext('2d');
  let look = 0;
  let blink = false;
  let timer;

  function redraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const unit = 5;
    const paint = (tone, x, y, width, height) => {
      ctx.fillStyle = tone;
      ctx.fillRect(x * unit, y * unit, width * unit, height * unit);
    };
    const outline = colors.ink;
    const shell = colors[2];
    const shade = colors[4];

    // Antenna and the two offset signal marks.
    paint(outline, 16, 5, 5, 5);
    paint(shell, 17, 6, 3, 3);
    paint(outline, 18, 10, 1, 4);
    for (let i = 0; i < 3; i++) {
      paint(outline, 27 + i, 3 - i, 1, 2);
      paint(outline, 30 + i, 5 - i, 2, 1);
    }

    // Legs, arms, and a shaded torso behind the helmet.
    for (const x of [12, 21]) {
      paint(outline, x, 34, 4, 6);
      paint(shade, x + 1, 35, 2, 4);
    }
    paint(outline, 11, 39, 5, 2);
    paint(outline, 21, 39, 5, 2);
    paint(outline, 9, 31, 4, 5);
    paint(outline, 24, 31, 4, 5);
    paint(shade, 10, 32, 2, 3);
    paint(shade, 25, 32, 2, 3);
    paint(outline, 12, 28, 13, 9);
    paint(shade, 13, 29, 11, 2);
    paint(shell, 13, 31, 11, 5);
    paint(colors.eyes, 15, 32, 8, 3);

    // Stepped silhouette, bezel, and a dark visor in both themes.
    paint(outline, 9, 13, 20, 16);
    paint(outline, 7, 15, 24, 12);
    paint(outline, 5, 18, 27, 6);
    paint(shade, 6, 18, 3, 6);
    paint(shell, 9, 15, 19, 12);
    paint(shell, 11, 14, 16, 14);
    paint(colors.visor, 11, 17, 16, 8);
    paint(colors.visor, 12, 16, 14, 10);
    for (const x of [14, 22]) {
      paint(colors.eyes, x + look, 19 + Number(blink), 1, blink ? 1 : 4);
    }
    for (const x of [0, 5, 28, 33]) paint(outline, x, 40, 4, 1);
  }

  function scheduleBlink() {
    clearTimeout(timer);
    blink = false;
    redraw();
    if (preference.matches || document.hidden) return;
    timer = setTimeout(() => {
      blink = true;
      redraw();
      timer = setTimeout(scheduleBlink, 130);
    }, 5100);
  }

  canvas.addEventListener('pointermove', event => {
    if (preference.matches || event.pointerType !== 'mouse') return;
    const rect = canvas.getBoundingClientRect();
    const relative = event.clientX - rect.left - rect.width / 2;
    const next = Math.abs(relative) < 10 ? 0 : Math.sign(relative);
    if (next !== look) {
      look = next;
      redraw();
    }
  });
  canvas.addEventListener('pointerleave', () => {
    look = 0;
    redraw();
  });
  preference.addEventListener('change', () => {
    look = 0;
    scheduleBlink();
  });
  document.addEventListener('visibilitychange', scheduleBlink);
  return { redraw, start: scheduleBlink };
}

const actors = [
  ['cloud', 55, 48, 5], ['folder', 170, 38, 5], ['ghost', 350, 50, 5], ['robot', 192, 140, 10],
  ['database', 345, 194, 7], ['computer', 49, 208, 7], ['chart', 210, 295, 5], ['disk', 62, 116, 4],
  ['heart', 380, 114, 3], ['bolt', 295, 89, 4], ['game', 365, 304, 4]
];

export function startWorld(canvas, signal, preference) {
  const ctx = canvas.getContext('2d');
  let active = false;
  let paused = preference.matches;
  let mouse = null;
  let bursts = [];
  let frame = 0;
  let last = 0;
  let raf = 0;
  let pingTimer = 0;
  let labels = ['INPUT', 'PROCESS', 'OUTPUT'];

  function redraw() {
    grid(ctx, canvas.width, canvas.height);
    ctx.fillStyle = colors.ink;
    ctx.font = '12px monospace';
    ctx.fillText(labels[0], 49, 30);
    ctx.fillText(labels[1], 192, 125);
    ctx.fillText(labels[2], 345, 180);
    ctx.strokeStyle = colors.ink;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(119, 242);
    ctx.lineTo(192, 190);
    ctx.moveTo(292, 190);
    ctx.lineTo(345, 225);
    ctx.moveTo(240, 240);
    ctx.lineTo(240, 295);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 0; i < 5; i++) {
      const x = 120 + ((frame * .8 + i * 26) % 220);
      ctx.fillStyle = i % 2 ? colors.ink : colors[4];
      ctx.fillRect(Math.floor(x / 4) * 4, 184 + Math.round(Math.sin(i * 1.6) * 8), 6, 6);
    }

    actors.forEach(([name, x, y, size], i) => {
      const dx = mouse ? mouse.x - x - size * 5 : 0;
      const distance = mouse ? Math.hypot(dx, mouse.y - y - size * 5) : Infinity;
      const offset = paused ? 0 : Math.round(Math.sin(frame * .025 + i) * 1.2) * size;
      const jump = distance < 75 && !paused ? size : 0;
      const top = y + offset - jump;
      sprite(ctx, name, x, top, size, {
        look: Math.sign(dx),
        blink: !paused && (Math.floor(frame) + i * 37) % 175 < 7,
        happy: distance < 100
      });
      if (distance < 85) ctx.strokeRect(x - 4, top - 4, size * 10 + 8, size * 10 + 8);
    });

    ctx.fillStyle = colors.ink;
    for (const burst of bursts) {
      ctx.globalAlpha = Math.max(0, 1 - burst.age / 25);
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4;
        const x = burst.x + Math.cos(angle) * burst.age * 2;
        const y = burst.y + Math.sin(angle) * burst.age * 2;
        ctx.fillRect(Math.round(x / 4) * 4, Math.round(y / 4) * 4, 4, 4);
      }
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    const elapsed = last ? Math.min((now - last) / 20, 2) : 0;
    last = now;
    frame += elapsed;
    bursts.forEach(burst => { burst.age += elapsed; });
    bursts = bursts.filter(burst => burst.age < 25);
    redraw();
    raf = requestAnimationFrame(loop);
  }

  function sync() {
    if (active && !paused && !document.hidden) {
      if (!raf) raf = requestAnimationFrame(loop);
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }
    if (active) redraw();
  }

  function pointer(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * canvas.width / rect.width,
      y: (event.clientY - rect.top) * canvas.height / rect.height
    };
  }

  function ping(position = { x: 242, y: 190 }) {
    if (paused || !active) return;
    bursts.push({ ...position, age: 0 });
    signal.textContent = 'SYS: PING';
    clearTimeout(pingTimer);
    pingTimer = setTimeout(() => { signal.textContent = 'SYS: OK'; }, 700);
  }

  canvas.addEventListener('pointermove', event => {
    if (!paused) mouse = pointer(event);
  });
  canvas.addEventListener('pointerleave', () => { mouse = null; });
  canvas.addEventListener('click', event => ping(pointer(event)));
  preference.addEventListener('change', () => {
    paused = preference.matches;
    mouse = null;
    bursts = [];
    sync();
  });
  document.addEventListener('visibilitychange', sync);

  return {
    isPaused: () => paused,
    setVisible(visible) {
      active = visible;
      if (!active) {
        mouse = null;
        bursts = [];
        clearTimeout(pingTimer);
        signal.textContent = 'SYS: OK';
      }
      sync();
    },
    toggle() {
      paused = !paused;
      mouse = null;
      bursts = [];
      sync();
    },
    setLabels(values) { labels = values; },
    ping,
    redraw
  };
}
