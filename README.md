# kaisar-status

Portfolio of Prama Kaisar Suryadana, drawn as a JRPG status screen over a rainy Jakarta skyline.

Plain HTML, CSS and JavaScript. No build step, so any static host works.

```bash
npm run dev      # serves the folder at http://localhost:4173
npm run fonts    # rebuilds fonts/ after you add new characters (kanji especially)
```

- `index.html` holds all the content.
- `main.js` draws the skyline and rain, types the dialogue box, and runs the skill tree.
- `fonts/` is a subset of Dela Gothic One, DotGothic16 and Zen Kaku Gothic New (SIL Open Font License), cut down to the characters the page uses.
