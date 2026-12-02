# kaisar-status

Portfolio of Prama Kaisar Suryadana, drawn as a JRPG status screen over a rainy Jakarta skyline.
Live at https://pramakaisar.github.io/kaisar-status/

Plain HTML, CSS and JavaScript, assembled by a small Node script. No dependencies at build time.

```bash
npm run build    # src/*.html + data.json -> the pages at the repo root, then re-subsets fonts
npm run dev      # serves the folder at http://localhost:4173
```

## Where things live

- `src/<page>.html` is the body of each page: `index` (status), `work`, `lab`, `proofs`, `skills`, `story`.
- `data.json` holds the numbers that change (pull request counts, Lean proof counts, last-saved date). Pages use them as `{{gh_merged}}` and so on.
- `build.mjs` wraps each page in the shared header, footer and contact block.
- `main.js` draws the skyline and rain, types the dialogue box, and runs the skill tree.
- `fonts/` is a subset of Dela Gothic One, DotGothic16 and Zen Kaku Gothic New (SIL Open Font License). `npm run build` needs `npm install` once for the font sources.

## Weekly refresh

`.github/workflows/weekly.yml` runs every Monday. It reads the public Lean pull request counts from GitHub, stamps the date, rebuilds and commits. The private-repo counts in `data.json` are edited by hand.
