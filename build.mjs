// Builds the site: src/<page>.html + data.json -> <page>.html at the repo root.
// Edit the pages in src/, the numbers in data.json, then run `npm run build`.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(root, 'data.json'), 'utf8'));

const pages = [
  { file: 'index', nav: 'Home', title: 'Kaisar, AI infrastructure developer at Recursal AI',
    desc: 'Prama Kaisar Suryadana is an AI infrastructure developer at Recursal AI. He works on Featherless, an AI inference platform hosting 55,000+ open models, and WyvernChat, an AI chat app that grew from under 100 users to 229,000.' },
  { file: 'work', nav: 'Work', title: 'Work, Kaisar',
    desc: 'Two years of production work on WyvernChat, an AI chat app that grew from under 100 users to 229,000, and Featherless, an AI inference platform hosting 55,000+ open models.' },
  { file: 'games', nav: 'Games', title: 'Games, Kaisar',
    desc: 'Three games Kaisar built. Graftwild is a plant-fusion defense game, Stickwake is an elemental battler built with AI agents in nine days, and Bramblewick is a multiplayer browser role-playing game.' },
  { file: 'apps', nav: 'Apps', title: 'Apps, Kaisar',
    desc: 'InfiniteVN, writing-desktop and Leviathan, three writing and AI chat apps Kaisar built.' },
  { file: 'tools', nav: 'Tools', title: 'Tools, Kaisar',
    desc: 'His version of the OpenCode coding agent, a shared workspace for AI coding agents, and his own model gateway.' },
  { file: 'proofs', nav: 'Proofs', title: 'Math proofs verified by computer, Kaisar',
    desc: 'Proofs for {{lean_problems}} problems on Left to Solve, a public registry of math problems that accepts a proof only when a computer has verified it. 9 OEIS sequences and 16 MathOverflow questions.' },
  { file: 'story', nav: 'About', title: 'About Kaisar',
    desc: 'How Kaisar taught himself Japanese and engineering, and a timeline of what he has built since.' },
  { file: 'skills', nav: false, title: 'Skills, Kaisar',
    desc: 'What Kaisar can do, with the work behind it. A short summary for recruiters.' },
  { file: 'credits', nav: false, title: 'Credits, Kaisar',
    desc: 'Sources and licences for the art, screenshots, game assets and type on this site.' },
];

// Old pages that moved. Each becomes a stub that forwards, keeping deep links working.
const moved = {
  lab: { to: 'tools.html', hashes: { stickwake: 'games.html#stickwake', graftwild: 'games.html#graftwild', bramblewick: 'games.html#bramblewick', infinitevn: 'apps.html#infinitevn' } },
  builds: { to: 'games.html', hashes: { graftwild: 'games.html#graftwild', stickwake: 'games.html#stickwake', bramblewick: 'games.html#bramblewick', infinitevn: 'apps.html#infinitevn' } },
};

// Content hashes in asset URLs, so browsers never pair new pages with an old cached stylesheet.
const ver = (f) => createHash('sha1').update(readFileSync(join(root, f))).digest('hex').slice(0, 8);
const v = { css: ver('styles.css'), js: ver('main.js'), fonts: existsSync(join(root, 'fonts/fonts.css')) ? ver('fonts/fonts.css') : '0' };
const href = (p) => (p.file === 'index' ? './' : `${p.file}.html`);
const fill = (s) => s.replace(/\{\{(\w+)\}\}/g, (m, k) => (k in data ? data[k] : m));

const layout = (p, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
<meta property="og:title" content="${p.title}">
<meta property="og:description" content="${p.desc}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0e0824">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%230e0824'/%3E%3Cpath d='M9 6v20M9 16l12-10M12 14l10 12' stroke='%23ffb627' stroke-width='4' fill='none'/%3E%3C/svg%3E">
<link rel="stylesheet" href="fonts/fonts.css?v=${v.fonts}">
<link rel="stylesheet" href="styles.css?v=${v.css}">
</head>
<body class="page-${p.file}">
<a class="skip" href="#main">Skip to content</a>
<header class="bar">
  <a class="bar-mark" href="./" aria-label="Kaisar, home">カイサル</a>
  <button type="button" class="copy-ai" data-copy-ai>Copy for AI</button>
  <nav aria-label="Pages">
${pages.filter((q) => q.nav).map((q) => `    <a href="${href(q)}"${q === p ? ' class="on" aria-current="page"' : ''}>${q.nav}</a>`).join('\n')}
  </nav>
</header>
<main id="main">
${body}
<footer class="end" id="contact">
  <img class="end-art" src="img/art/fuji.jpg" width="1800" height="1214" loading="lazy" alt="">
  <div class="end-inner">
    <p class="end-kanji" aria-hidden="true">連絡</p>
    <h2>Find Kaisar</h2>
    <p>Message him on LinkedIn, in English, Indonesian or Japanese.</p>
    <div class="links">
      <a href="https://github.com/pramakaisar" rel="me noopener">GitHub<span>pramakaisar</span></a>
      <a href="https://www.linkedin.com/in/kaisar-tech" rel="me noopener">LinkedIn<span>kaisar-tech</span></a>
      <a href="cv/Prama-Kaisar-Suryadana-CV.pdf" download>CV<span>PDF</span></a>
    </div>
    <p class="foot">Updated {{saved}}.</p>
    <p class="foot"><a href="skills.html">Skills summary</a> · <a href="credits.html">Art and asset credits</a> · <a href="https://github.com/pramakaisar/kaisar-status">Site source</a></p>
  </div>
</footer>
</main>
<script src="main.js?v=${v.js}" defer></script>
</body>
</html>
`;

for (const p of pages) {
  const body = readFileSync(join(root, 'src', `${p.file}.html`), 'utf8');
  writeFileSync(join(root, `${p.file}.html`), fill(layout(p, body)));
}
for (const [file, m] of Object.entries(moved)) {
  writeFileSync(join(root, `${file}.html`), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Moved, Kaisar</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${m.to}">
<script>var h=location.hash.slice(1),m=${JSON.stringify(m.hashes)};location.replace(m[h]||${JSON.stringify(m.to)});</script>
<meta http-equiv="refresh" content="1;url=${m.to}"></head>
<body><p>This page moved. <a href="games.html">Games</a> · <a href="apps.html">Apps</a> · <a href="tools.html">Tools</a></p></body></html>
`);
}
const profile = fill(readFileSync(join(root, 'src', 'profile.md'), 'utf8'));
writeFileSync(join(root, 'kaisar.md'), profile);
writeFileSync(join(root, 'llms.txt'), profile);
console.log(`${pages.length} pages built`);
await import('./tools/check-sync.mjs');
