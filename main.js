(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';

  // Seeded so the city is the same city on every visit.
  let seed = 20261202;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const el = (name, attrs, parent) => {
    const n = document.createElementNS(NS, name);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  /* ---------- skyline ---------- */
  const svg = document.getElementById('skyline');
  if (svg) {
    const W = 1600, H = 620;
    const layers = [
      { fill: '#3a1a66', min: 150, max: 330, wMin: 50, wMax: 110, lit: 0.10, op: 0.5 },
      { fill: '#22104e', min: 120, max: 400, wMin: 60, wMax: 130, lit: 0.22, op: 0.8 },
      { fill: '#120a30', min: 50, max: 220, wMin: 70, wMax: 170, lit: 0.30, op: 1 },
    ];
    const glow = ['#ffb627', '#ffb627', '#ffd98a', '#ff3d8b', '#4fe3f0'];
    const signs = ['ワイバーン', '証明', 'フェザー', 'ボブ', '記憶'];
    let signIdx = 0;

    layers.forEach((L, li) => {
      const g = el('g', {}, svg);
      if (li === 1) monas(g);
      let x = -20;
      while (x < W) {
        const w = L.wMin + rnd() * (L.wMax - L.wMin);
        const h = L.min + rnd() * (L.max - L.min);
        const y = H - h;
        el('rect', { x, y, width: w, height: h + 2, fill: L.fill }, g);
        if (rnd() < 0.3) el('rect', { x: x + w * 0.3, y: y - 14, width: 3, height: 14, fill: L.fill }, g);
        const cw = li === 2 ? 7 : 5, ch = li === 2 ? 10 : 7, gap = li === 2 ? 9 : 6;
        const tone = pick(glow);
        for (let wy = y + 12; wy < H - 10; wy += ch + gap) {
          for (let wx = x + 8; wx < x + w - cw - 6; wx += cw + gap) {
            if (rnd() < L.lit) el('rect', { x: wx, y: wy, width: cw, height: ch, fill: rnd() < 0.8 ? tone : pick(glow), opacity: (0.35 + rnd() * 0.6) * L.op }, g);
          }
        }
        if (li === 1 && h > 250 && w > 80 && signIdx < signs.length && rnd() < 0.7) sign(g, x + w / 2, y + 30, signs[signIdx++]);
        x += w + (li === 0 ? 4 : rnd() * 14);
      }
    });

    function sign(g, cx, top, text) {
      const color = pick(['#ff3d8b', '#4fe3f0', '#ffb627']);
      const size = 22, pad = 8;
      const s = el('g', { style: `filter: drop-shadow(0 0 6px ${color})` }, g);
      el('rect', { x: cx - size / 2 - pad, y: top, width: size + pad * 2, height: text.length * (size + 4) + pad * 2, fill: '#0e0824', stroke: color, 'stroke-width': 2 }, s);
      [...text].forEach((c, i) => {
        const t = el('text', { x: cx, y: top + pad + size * 0.86 + i * (size + 4), 'text-anchor': 'middle', 'font-size': size, 'font-family': "'Dela Gothic One', sans-serif", fill: color }, s);
        t.textContent = c;
      });
    }

    // The National Monument, so the city reads as Jakarta.
    function monas(g) {
      const cx = 1180, base = H - 120, f = '#2c1459';
      el('polygon', { points: `${cx - 9},${base - 300} ${cx + 9},${base - 300} ${cx + 15},${base} ${cx - 15},${base}`, fill: f }, g);
      el('polygon', { points: `${cx - 70},${base - 28} ${cx + 70},${base - 28} ${cx + 46},${base + 6} ${cx - 46},${base + 6}`, fill: f }, g);
      el('rect', { x: cx - 100, y: base + 6, width: 200, height: 120, fill: f }, g);
      el('rect', { x: cx - 16, y: base - 312, width: 32, height: 12, fill: f }, g);
      el('path', { d: `M${cx - 10},${base - 312} Q${cx - 12},${base - 334} ${cx},${base - 350} Q${cx + 12},${base - 334} ${cx + 10},${base - 312} Z`, fill: '#ffb627', style: 'filter: drop-shadow(0 0 10px #ffb627)' }, g);
    }
  }

  /* ---------- rain ---------- */
  const cv = document.getElementById('rain');
  if (cv && !reduce) {
    const ctx = cv.getContext('2d');
    let w, h, drops = [], running = false, raf;
    const size = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.round(w / 9);
      drops = Array.from({ length: n }, () => ({ x: Math.random() * (w + 200), y: Math.random() * h, l: 10 + Math.random() * 22, v: 9 + Math.random() * 9 }));
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(200, 215, 255, ${0.08 + d.l / 160})`;
        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - d.l * 0.28, d.y + d.l); ctx.stroke();
        d.y += d.v; d.x -= d.v * 0.28;
        if (d.y > h) { d.y = -d.l; d.x = Math.random() * (w + 200); }
      }
      if (running) raf = requestAnimationFrame(frame);
    };
    size();
    addEventListener('resize', size);
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) { running = true; frame(); }
      else if (!e.isIntersecting) { running = false; cancelAnimationFrame(raf); }
    }).observe(cv);
  }

  /* ---------- dialogue box ---------- */
  const talk = document.getElementById('talk');
  if (talk && !reduce) {
    const full = talk.dataset.text;
    let i = 0, done = false;
    talk.setAttribute('aria-label', full);
    talk.textContent = '';
    talk.classList.add('typing');
    const finish = () => { done = true; talk.textContent = full; talk.classList.remove('typing'); };
    const tick = () => {
      if (done) return;
      talk.textContent = full.slice(0, ++i);
      if (i >= full.length) return finish();
      const c = full[i - 1];
      setTimeout(tick, c === '.' || c === ':' ? 260 : c === ',' ? 120 : 24);
    };
    setTimeout(tick, 900);
    talk.parentElement.addEventListener('click', (e) => { if (!done && !e.target.closest('a')) finish(); });
  }

  /* ---------- Bob approval sketch ---------- */
  const diff = document.getElementById('diff');
  if (diff) {
    const out = diff.querySelector('.diff-out');
    diff.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-verdict]');
      if (!b) return;
      const ok = b.dataset.verdict === 'approve';
      diff.classList.toggle('approved', ok);
      diff.classList.toggle('rejected', !ok);
      out.textContent = ok ? 'Approved. Bob wrote the change.' : 'Rejected. Nothing was written.';
    });
  }

  /* ---------- skill tree ---------- */
  const tree = document.getElementById('tree');
  if (tree) {
    const nodes = [...tree.querySelectorAll('.node')];
    const name = document.getElementById('pane-name');
    const proof = document.getElementById('pane-proof');
    const branch = document.getElementById('pane-branch');
    const select = (n, focus) => {
      nodes.forEach((m) => { m.setAttribute('aria-pressed', m === n); m.tabIndex = m === n ? 0 : -1; });
      name.textContent = n.textContent;
      proof.textContent = n.nextElementSibling.textContent;
      branch.textContent = n.closest('.branch').querySelector('h3').textContent;
      if (focus) n.focus();
    };
    nodes.forEach((n) => n.addEventListener('click', () => select(n)));
    tree.addEventListener('keydown', (e) => {
      const i = nodes.indexOf(document.activeElement);
      if (i < 0) return;
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      select(nodes[(i + step + nodes.length) % nodes.length], true);
    });
    select(nodes[5]);
  }

  /* ---------- nav cursor ---------- */
  const links = [...document.querySelectorAll('[data-nav]')];
  const byId = Object.fromEntries(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      links.forEach((a) => a.classList.toggle('on', a === byId[e.target.id]));
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(byId).forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
})();
