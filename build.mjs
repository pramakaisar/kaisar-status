// Builds the site: src/<page>.html + data.json -> <page>.html at the repo root.
// Edit the pages in src/, the numbers in data.json, then run `npm run build`.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(root, 'data.json'), 'utf8'));
data.gh_ratio = (data.gh_merged / data.gh_authored).toFixed(4);
data.gl_ratio = (data.gl_merged / data.gl_authored).toFixed(4);

const pages = [
  { file: 'index', nav: 'Status', title: 'Kaisar: AI infrastructure, agents that ask first, proofs a machine can check',
    desc: 'Prama Kaisar Suryadana builds AI infrastructure at Recursal (WyvernChat, Featherless). 392 merged pull requests, machine-checked proofs for 22 problems, three languages.' },
  { file: 'work', nav: 'Shipped', title: 'Shipped work, Kaisar',
    desc: 'Production work on WyvernChat and Featherless: a tool-calling assistant with human-approved writes, exactly-once metering, migrations, analytics and auth.' },
  { file: 'proofs', nav: 'Proofs', title: 'Lean 4 proofs, Kaisar',
    desc: 'Lean 4 proofs merged for 22 problems on Left to Solve: seven OEIS sequences and fifteen MathOverflow statements, all kernel-checked.' },
  { file: 'lab', nav: 'Lab', title: 'Lab and side projects, Kaisar',
    desc: 'An LLM proxy, a memory service, retrieval, browser and mobile games built with agents, and worldbuilding treated as systems design.' },
  { file: 'builds', nav: 'Builds', title: 'Builds, Kaisar',
    desc: 'Graftwild, Stickwake, InfiniteVN and Bramblewick: two fusion games, a multiplayer browser RPG and an agent-written world workspace, with screenshots.' },
  { file: 'skills', nav: 'Skills', title: 'Skill tree, Kaisar',
    desc: 'Twelve skills, each tied to the work that proves it.' },
  { file: 'story', nav: 'Story', title: 'Story and quest log, Kaisar',
    desc: 'Self-taught, hired off Discord, Japanese from manga, and the whole timeline.' },
];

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
${pages.map((q) => `    <a href="${href(q)}"${q === p ? ' class="on" aria-current="page"' : ''}>${q.nav}</a>`).join('\n')}
  </nav>
</header>
<main id="main">
${body}
<footer class="end" id="contact">
  <img class="end-art" src="img/art/fuji.jpg" width="1800" height="1214" loading="lazy" alt="">
  <div class="end-inner">
    <p class="end-kanji" aria-hidden="true">連絡</p>
    <h2>Find Kaisar</h2>
    <p>The code is on GitHub. Messages go through LinkedIn. Indonesian, English or Japanese all work.</p>
    <div class="links">
      <a href="https://github.com/pramakaisar" rel="me noopener">GitHub<span>pramakaisar</span></a>
      <a href="https://www.linkedin.com/in/kaisar-tech" rel="me noopener">LinkedIn<span>kaisar-tech</span></a>
      <a href="cv/Prama-Kaisar-Suryadana-CV.pdf" download>CV<span>PDF</span></a>
    </div>
    <p class="foot">Last saved {{saved}}, South Jakarta. Proof counts refresh weekly from the public repo. Don't trust this page either: <a href="https://github.com/pramakaisar/kaisar-status">read its source</a>.</p>
    <p class="foot">Plates are Edo-period woodblock prints from The Metropolitan Museum of Art's open-access collection, public domain, recoloured for this site. This one: Katsushika Hokusai, South Wind, Clear Sky, around 1830.</p>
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
const profile = fill(readFileSync(join(root, 'src', 'profile.md'), 'utf8'));
writeFileSync(join(root, 'kaisar.md'), profile);
writeFileSync(join(root, 'llms.txt'), profile);
console.log(`${pages.length} pages built`);
await import('./tools/check-sync.mjs');
