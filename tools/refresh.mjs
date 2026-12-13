// Weekly refresh: pulls the public Lean pull request counts and stamps the date.
// Everything else in data.json comes from Kaisar's own records and is edited by hand.
import { readFileSync, writeFileSync } from 'node:fs';

const file = new URL('../data.json', import.meta.url);
const data = JSON.parse(readFileSync(file, 'utf8'));
const count = async (state) => {
  const q = `repo:lefttosolve2/open-math-agents author:pramakaisar is:pr is:${state}`;
  const r = await fetch(`https://api.github.com/search/issues?q=${encodeURIComponent(q)}&per_page=1`, {
    headers: { 'user-agent': 'status-refresh', ...(process.env.GH_TOKEN ? { authorization: `Bearer ${process.env.GH_TOKEN}` } : {}) },
  });
  if (!r.ok) throw new Error(`GitHub search failed: ${r.status}`);
  return (await r.json()).total_count;
};
data.lean_merged = await count('merged');
data.lean_open = await count('open');
data.saved = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'Asia/Jakarta' });
writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
console.log(data);
