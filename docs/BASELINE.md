# Baseline and recovery — 24 November 2026

- Version: `v1.0.0-baseline`
- Git commit: `8639cc19b318bc8d72a45d9419f15513a24bf4c5`
- Git tag: `v1.0.0-baseline` in `sandelist/multilingual-hub` (private repository)
- Published baseline: https://macao-multilingual-hub-2018-2025.airyloon14.chatgpt.site/
- Dataset: 2018–2025 aggregate snapshot committed in `source_data/` and `dist/data/`. An upstream dataset version number was not recorded in this website repository; do not infer one.
- Complete source archive: [Google Drive](https://drive.google.com/file/d/1hfLEAKlA0B41OdFeCbxR2BdNbzA9IMSb/view?usp=drivesdk), `multilingual-hub-v1.0.0-baseline-20261124.tar.gz`, SHA-256 `f80a1252b81d45aba9bd59e0494dbcc9daf65215d405ee20cb6e5d9221be89af`.
- Desktop and mobile screenshots: [Google Drive](https://drive.google.com/file/d/1h6KQf62Rpe3Gld5pNdlaZ99cXYKfOdpZ/view?usp=drivesdk), `multilingual-hub-v1.0.0-screenshots-20261124.tar.gz`.
- Local copies: `/Users/debbyseng/Documents/ChatGPT/Research/backups/`.

The archive was extracted to a fresh temporary directory; `index.html`, `dashboard.json` and the sixth SVG matched the tagged checkout byte-for-byte. `node scripts/qa_browser.mjs` passed against the baseline local site on 24 November 2026. That smoke test covers the three interface languages, entity comparison, area drill-down, term analysis, downloads and mobile width.

The site is static HTML, CSS and JavaScript. It has no runtime server, secrets or package dependencies. Python 3 is needed only to rebuild aggregate data. The current published copy is separately hosted by ChatGPT Sites. GitHub Pages is not enabled because the current GitHub plan does not support Pages from this private repository; do not change repository visibility without the owner's instruction.

Known limitations: some chart details require clicking or consulting a table; not all filtered views are URL-shareable; static PNG/SVG downloads depict the six fixed overview figures rather than every active filter; authorship, formal citation and upstream dataset version have not yet been supplied.

## Rollback

Keep this tag and both archives. To restore the source, create a new branch from `v1.0.0-baseline` (or extract the verified archive); do not force-push or rewrite history. Run the local smoke test and compare data-file checksums before redeploying. For the ChatGPT Sites production copy, save and deploy an archive built from the restored tag through the Sites workflow, then verify the published URL. A future GoDaddy deployment must independently back up its target directory before replacing only `html/multilingual-hub/`.
