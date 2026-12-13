(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  /* ---------- exactly-once sketch ---------- */
  const meter = document.getElementById('meter');
  if (meter) {
    const n = { req: 0, try: 0, paid: 0 };
    const show = () => meter.querySelectorAll('[data-k]').forEach((b) => { b.textContent = n[b.dataset.k]; });
    meter.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      if (b.dataset.act === 'send') { n.req++; n.try++; n.paid++; }
      else if (n.req) { n.try++; }
      show();
    });
  }

  /* ---------- copy the whole profile ---------- */
  const copyBtns = document.querySelectorAll('[data-copy-ai]');
  if (copyBtns.length) {
    // Fetched up front so the click can copy straight away (Safari needs that).
    let profile = '';
    fetch('kaisar.md').then((r) => r.text()).then((t) => { profile = t; }).catch(() => {});
    const legacyCopy = (text) => {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      ta.remove();
      return ok;
    };
    copyBtns.forEach((btn) => {
      const label = btn.textContent;
      btn.addEventListener('click', async () => {
        if (!profile) { location.href = 'kaisar.md'; return; }
        let ok = false;
        try { await navigator.clipboard.writeText(profile); ok = true; } catch (e) { ok = legacyCopy(profile); }
        if (!ok) { location.href = 'kaisar.md'; return; }
        btn.textContent = btn.classList.contains('big') ? 'Copied. Paste it into your AI.' : 'Copied';
        setTimeout(() => { btn.textContent = label; }, 2600);
      });
    });
  }

  /* ---------- header nav: keep the current page link in view on narrow screens ---------- */
  document.querySelector('.bar nav a.on')?.scrollIntoView({ inline: 'center', block: 'nearest' });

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
      proof.textContent = [...n.nextElementSibling.childNodes].filter((c) => c.nodeType === 3).map((c) => c.textContent).join('').trim();
      const link = document.getElementById('pane-link');
      if (link && n.dataset.href) link.href = n.dataset.href;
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
  /* ---------- screenshot carousels ---------- */
  document.querySelectorAll('[data-carousel]').forEach((car) => {
    const track = car.querySelector('.car-track');
    const slides = [...track.children];
    const count = car.querySelector('.car-count');
    const thumbs = [...car.querySelectorAll('.car-thumbs button')];
    let cur = 0, lock = false, unlock;
    const mark = (i) => {
      cur = i;
      if (count) count.textContent = `${i + 1} / ${slides.length}`;
      thumbs.forEach((t, k) => t.setAttribute('aria-current', k === i));
      const th = thumbs[i], strip = th && th.parentElement;
      if (strip) strip.scrollTo({ left: th.offsetLeft - (strip.clientWidth - th.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      slides.forEach((s, k) => s.setAttribute('aria-hidden', k !== i));
    };
    const go = (i) => {
      i = (i + slides.length) % slides.length;
      lock = true; clearTimeout(unlock); unlock = setTimeout(() => { lock = false; }, 700);
      track.scrollTo({ left: i * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
      mark(i);
    };
    car.querySelector('.car-prev').addEventListener('click', () => go(cur - 1));
    car.querySelector('.car-next').addEventListener('click', () => go(cur + 1));
    thumbs.forEach((t, k) => t.addEventListener('click', () => go(k)));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    let t;
    track.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => { if (lock) return; const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== cur) mark(i); }, 80);
    }, { passive: true });
    mark(0);
  });
})();
