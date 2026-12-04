# kaisar-status

Kaisar's portfolio site. See README.md for the build.

## Always keep the CV and the copy-paste profile in sync

The site has three outputs that must say the same things:

1. The pages (`src/*.html`, built to the repo root).
2. The copy-paste profile `src/profile.md`, built to `kaisar.md` (the "Copy for AI" button) and `llms.txt`.
3. The CV, `cv/cv.html`, printed to `cv/Prama-Kaisar-Suryadana-CV.pdf`.

Any change to content on the site (a new project, a new number, a removed claim, a new page) must also be made in `src/profile.md` and `cv/cv.html` in the same commit. Then:

```bash
npm run build   # pages + kaisar.md + llms.txt, fonts, and the sync check
npm run cv      # regenerate the PDF from cv/cv.html
```

`node build.mjs` ends with `tools/check-sync.mjs`, which warns if a project shown on the Games, Apps or Tools pages is missing from the profile or the CV, if the CV's headline numbers differ from `data.json`, or if the PDF is older than `cv.html`. Treat any warning as unfinished work.

The CV has no `{{placeholders}}`: numbers there are typed by hand, so update them when `data.json` changes.

## Copy rules

- Confident, promotional tone is wanted. No hedging disclaimers.
- No common AI-writing patterns: colon reveals, "X, not Y", punchy fragments, "Why it matters" lines.
- Never state that he wrote the WyvernChat content policy.
- Stickwake reached a signed Google Play release build. Do not call it published.

## Publishing

Kaisar has said pushes to `main` are fine as work progresses. GitHub Pages deploys from `main`. The weekly workflow also commits to `main` on Mondays, so pull before pushing.
