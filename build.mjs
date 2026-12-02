// Builds the site: src/<page>.html + data.json -> <page>.html at the repo root.
// Edit the pages in src/, the numbers in data.json, then run `npm run build`.
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(readFileSync(join(root, 'data.json'), 'utf8'));
data.gh_ratio = (data.gh_merged / data.gh_authored).toFixed(4);
data.gl_ratio = (data.gl_merged / data.gl_authored).toFixed(4);

const pages = [
  { file: 'index', nav: 'Status', title: 'Prama Kaisar Suryadana, AI infrastructure developer',
    desc: 'Kaisar builds the infrastructure under AI chat at WyvernChat and Featherless. 392 merged pull requests, two merged Lean 4 proofs, JLPT N1 at sixteen.' },
  { file: 'work', nav: 'Shipped', title: 'Shipped work, Kaisar',
    desc: 'Production work on WyvernChat and Featherless: a tool-calling assistant, exactly-once metering, migrations, analytics, auth and the content policy.' },
  { file: 'lab', nav: 'AI lab', title: 'AI lab, Kaisar',
    desc: 'Agents, retrieval, an LLM proxy, a memory service and a game directed in nine days.' },
  { file: 'proofs', nav: 'Proofs', title: 'Lean 4 proofs, Kaisar',
    desc: 'Two merged Lean 4 proofs on Left to Solve, more in review, and a paper draft on Kimberling dispersion conjectures.' },
  { file: 'skills', nav: 'Skills', title: 'Skill tree, Kaisar',
    desc: 'Every skill with the work that proves it.' },
  { file: 'story', nav: 'Story', title: 'Story and quest log, Kaisar',
    desc: 'Three languages, JLPT N1 at sixteen, a founder as a teenager, and the full timeline.' },
];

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
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="styles.css">
</head>
<body class="page-${p.file}">
<a class="skip" href="#main">Skip to content</a>
<header class="bar">
  <a class="bar-mark" href="./" aria-label="Kaisar, home">カイサル</a>
  <nav aria-label="Pages">
${pages.map((q) => `    <a href="${href(q)}"${q === p ? ' class="on" aria-current="page"' : ''}>${q.nav}</a>`).join('\n')}
  </nav>
</header>
<main id="main">
${body}
<section class="sec contact" id="contact">
  <div class="win save">
    <span class="ghost" aria-hidden="true">連絡</span>
    <h2>Find Kaisar</h2>
    <p>The code is on GitHub. Messages go through LinkedIn. Indonesian, English or Japanese all work.</p>
    <div class="links">
      <a href="https://github.com/pramakaisar" rel="me noopener">GitHub<span>pramakaisar</span></a>
      <a href="https://www.linkedin.com/in/kaisar-tech" rel="me noopener">LinkedIn<span>kaisar-tech</span></a>
    </div>
  </div>
  <p class="foot">Last saved {{saved}}, South Jakarta. Counts refresh weekly.</p>
</section>
<div class="city" aria-hidden="true"><svg class="skyline" viewBox="0 0 1600 620" preserveAspectRatio="xMidYMax slice"></svg></div>
</main>
<script src="main.js" defer></script>
</body>
</html>
`;

for (const p of pages) {
  const body = readFileSync(join(root, 'src', `${p.file}.html`), 'utf8');
  writeFileSync(join(root, `${p.file}.html`), fill(layout(p, body)));
}
console.log(`${pages.length} pages built`);
