// Warns when the CV or the copy-paste profile (kaisar.md / llms.txt) has fallen behind the site.
// Runs at the end of `node build.mjs`. Warnings only, so the weekly refresh never breaks.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(join(root, f), 'utf8');
const data = JSON.parse(read('data.json'));
const profile = read('src/profile.md');
const cv = read('cv/cv.html');
const problems = [];

// Every showcased project and every card title on Games, Apps and Tools must be in both the profile and the CV.
const names = new Set();
for (const f of ['games', 'apps', 'tools']) {
  const src = read(`src/${f}.html`);
  for (const m of src.matchAll(/<h2>([^<]+)<small>/g)) names.add(m[1].trim());
  for (const m of src.matchAll(/<article class="card"[^>]*>[\s\S]*?<h3>([^<,:]+)/g)) {
    const n = m[1].trim();
    if (/^[A-Z][\w-]+$/.test(n.split(' ')[0]) && n.split(' ').length <= 2) names.add(n);
  }
}
names.delete('The agent workspace');
for (const n of names) {
  if (!profile.includes(n)) problems.push(`src/profile.md does not mention "${n}"`);
  if (!cv.includes(n)) problems.push(`cv/cv.html does not mention "${n}"`);
}

// Hand-edited headline numbers must match data.json in the CV, which has no {{placeholders}}.
for (const [key, label] of [['gh_merged', 'merged GitHub pull requests'], ['lean_problems', 'Lean proof problems']]) {
  if (!new RegExp(`\\b${data[key]}\\b`).test(cv)) problems.push(`cv/cv.html does not contain ${label} = ${data[key]} from data.json`);
}

// The PDF must be at least as new as cv.html.
import { statSync } from 'node:fs';
if (statSync(join(root, 'cv/cv.html')).mtimeMs > statSync(join(root, 'cv/Prama-Kaisar-Suryadana-CV.pdf')).mtimeMs + 1000)
  problems.push('cv/cv.html is newer than the PDF: run `npm run cv`');

if (problems.length) {
  console.warn('\n⚠ CV / profile out of sync with the site:\n  - ' + problems.join('\n  - ') + '\n');
} else console.log('CV and profile in sync');
