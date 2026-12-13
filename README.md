# kaisar-status

Portfolio of Prama Kaisar Suryadana, an AI engineer at Recursal AI.
Live at https://pramakaisar.github.io/kaisar-status/

Plain HTML, CSS and JavaScript, assembled by a small Node script. No dependencies at build time.

```bash
npm run build    # src/*.html + data.json -> the pages at the repo root, then re-subsets fonts
npm run dev      # serves the folder at http://localhost:4173
```

## Where things live

- `src/<page>.html` is the body of each page: `index` (home), `work`, `games`, `apps`, `tools`, `proofs`, `story` (About), `skills` and `credits`. The old `lab` and `builds` addresses forward to the new pages.
- `src/profile.md` is the plain-text profile, published as `kaisar.md` and `llms.txt`.
- `cv/cv.html` is the CV. `npm run cv` turns it into the PDF.
- `data.json` holds the numbers that change (pull request counts, Lean proof counts, last-saved date). Pages use them as `{{gh_merged}}` and so on.
- `build.mjs` wraps each page in the shared header, footer and contact block.
- `main.js` types the summary box on the home page and runs the two home page demos, the copy button, the skills list and the image carousels.
- `fonts/` is a subset of Shippori Mincho B1, Newsreader and DotGothic16 (SIL Open Font License). `npm run build` needs `npm install` once for the font sources.

## Weekly refresh

`.github/workflows/weekly.yml` runs every Monday. It reads the public Lean pull request counts from GitHub, stamps the date, rebuilds and commits. The work pull request counts in `data.json` are edited by hand.
