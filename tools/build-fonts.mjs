// Copies only the font slices the site's text actually needs into fonts/.
// Run `npm run fonts` after adding new characters (especially kanji).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'fonts');
const faces = [
  ['shippori-mincho-b1', [800]],
  ['newsreader', [400, '400-italic', 600]],
  ['dotgothic16', [400]],
];

const files = [...readdirSync(root).filter((f) => f.endsWith('.html')), 'main.js', 'styles.css'];
const text = files.map((f) => readFileSync(join(root, f), 'utf8')).join('');
const used = new Set([...text].map((c) => c.codePointAt(0)));

const hits = (range) => range.split(',').some((part) => {
  const [a, b] = part.trim().replace(/^U\+/i, '').split('-');
  const lo = parseInt(a.replace(/\?/g, '0'), 16);
  const hi = b ? parseInt(b, 16) : parseInt(a.replace(/\?/g, 'f'), 16);
  for (const cp of used) if (cp >= lo && cp <= hi) return true;
  return false;
});

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
let css = '', count = 0;
for (const [pkg, weights] of faces) {
  const dir = join(root, 'node_modules', '@fontsource', pkg);
  for (const w of weights) {
    const blocks = readFileSync(join(dir, `${w}.css`), 'utf8').match(/@font-face\s*{[^}]+}/g) || [];
    for (const b of blocks) {
      const range = b.match(/unicode-range:\s*([^;]+);/)?.[1];
      const file = b.match(/url\(\.\/files\/([^)]+\.woff2)\)/)?.[1];
      if (!range || !file || !hits(range)) continue;
      copyFileSync(join(dir, 'files', file), join(out, file));
      css += b.replace(/src:[^;]+;/, `src: url(./${file}) format('woff2');`) + '\n';
      count++;
    }
  }
}
writeFileSync(join(out, 'fonts.css'), css);
console.log(`${count} font slices written to fonts/`);
