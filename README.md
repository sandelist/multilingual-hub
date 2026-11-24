# 澳門公共機構傳訊中的語言能見度與受眾設計 · 2018–2025

A static, trilingual (Traditional Chinese, English, Portuguese) research site for the 2018–2025 press-release and Facebook analysis. It recreates the six current figure themes as interactive views; it does not expose post-level records.

The current public website is [hosted on Sites](https://macao-multilingual-hub-2018-2025.airyloon14.chatgpt.site/). GitHub Pages is not enabled while this research repository is private. The separate `https://davis.app/multilingual-hub/` installation is planned; its existing WordPress site must not be replaced or redirected.

The presentation uses the ash-canvas, editorial-type, geometric-accent and pill-control direction of the user-supplied [Composer style reference](https://styles.refero.design/style/1e675740-7935-4a49-b4c8-e5aa9fda06dd). Chart colours retain their research-data meaning rather than serving as decoration.

The current release and its validation limits are recorded in [`docs/RELEASE_20261124.md`](docs/RELEASE_20261124.md); the original site and rollback procedure are documented in [`docs/BASELINE.md`](docs/BASELINE.md).

## Data and scope

`source_data/` contains copies of the six conference-plot tables, policy-area mapping, and three aggregate drill-down tables: `entity_year_language.csv`, `entity_year_patterns.csv`, and `keywords_expanded.csv`. The word-or-term table has 49 selected positive-association rows, each matching at least 300 items. `scripts/build_data.py` joins these inputs into `dist/data/dashboard.json` and copies the CSVs for download. `dist/figures/` contains the six matching PNG and SVG graphics. The site itself has no runtime data service or external JavaScript dependency.

`scripts/import_extended_data.py` refreshes the two drill-down inputs from the research project's entity-year table, entity mapping and 300-term full-text results. It verifies that entity-year counts reconcile exactly with the area-year table before writing them. Pass `--research-root /path/to/project` if the research project moves. The website publishes only aggregated counts, not post or release text.

`scripts/import_comparison_data.py` builds the entity × year × platform × language-pattern table directly from the two analysis-ready corpora and stable mapping. It verifies unique item IDs, eligibility, exclusions, policy areas, language flags, 2018–2025 coverage, platform totals and agreement with the earlier entity-year Portuguese/English table. Its output is the only source for the interactive comparison explorer. The explorer supports three languages, both platforms, all policy areas, selectable year ranges and up to four entities; its CSV download contains the exact filtered numerators and denominators. The full aggregate pattern table is also downloadable. Individual post/release records are never copied to the site.

The research authors are Bess Che and Davis Ip. The pattern overview and annual charts cover 62,301 eligible press releases and 110,728 eligible Facebook posts. Policy-area and word-or-term comparisons use 60,648 mapped, non-joint press releases and the same 110,728 eligible Facebook posts. The three public universities are excluded from these analytical views. A missing Facebook policy-area observation is shown as missing, not as 0%. A formal recommended citation and the upstream dataset version await author confirmation.

Press-release language indicators mean that a version of the same announcement is available in the specified language. Facebook indicators mean that the written text of a post substantively contains that language. Word-or-term comparisons match terms in Chinese text, count items containing each term rather than word occurrences, and pool across entities and years. They are descriptive, not causal. The six figure CSVs and two additional aggregate CSVs carry numerators and denominators. Rebuild the downloadable word-or-term figure with `python3 scripts/render_word_figure.py`; this changes only its presentation, not its source data.

## Local preview

Run `python3 -m http.server 8765 --directory dist` and open `http://localhost:8765/`.

For interaction and responsive-layout smoke tests, start headless Chrome with remote debugging on port 9222, then run `node scripts/qa_browser.mjs`. The test covers trilingual titles, the comparison explorer, search and reset, area-to-entity-to-year drill-down, word-or-term switching and sorting, PNG/SVG/CSV downloads and mobile overflow.

## Repository and GitHub Pages deployment

The deployable website is `dist/`: `index.html`, two JavaScript modules, CSS, aggregate JSON/CSV tables and the six PNG/SVG figure pairs. `source_data/` stores the aggregate input tables, and `scripts/` rebuilds or checks derived data. `.openai/hosting.json` records the separate ChatGPT Sites deployment; it contains no credential. This is a buildless static website with no runtime package dependencies or API keys. Python 3 is used only for data preparation, Node.js for browser checks and JavaScript syntax validation.

The [Pages workflow](.github/workflows/pages.yml) is manual-only until repository visibility and the GitHub plan permit Pages. Pages must be configured to use GitHub Actions as its source. All application asset and data URLs are relative, so the same `dist/` works at the GitHub Pages repository path and at a separate `/multilingual-hub/` hosting directory. Do not add a `CNAME` file for `davis.app`: GitHub Pages cannot claim just one path of the existing WordPress domain.

No source corpora, credentials, or post-level text are needed at runtime. Keep GitHub and hosting secrets out of the repository. To test locally from the repository root, run `python3 -m http.server 8765 --directory dist`, then visit `http://localhost:8765/`.

## Updating for later years

1. Update the upstream cleaned corpora and stable entity mapping without changing archived raw files.
2. Regenerate the six figure-level tables and the entity-year and 300-term analyses using the established research pipeline.
3. Replace the corresponding CSVs in `source_data/`; run `python3 scripts/import_extended_data.py --research-root /path/to/project` and `python3 scripts/import_comparison_data.py --research-root /path/to/project`; then run `python3 scripts/build_data.py`.
4. Regenerate and replace the six PNG/SVG graphics in `dist/figures/` from their exact figure-level tables. Update the period and explanatory text in all three languages. Check that annual counts sum to platform totals, pattern counts and language flags reconcile, missing Facebook entity-years remain missing rather than 0%, and translated labels fit on small screens before publishing.

The press-release collection used [sandelist/macau-gov-news-scraper](https://github.com/sandelist/macau-gov-news-scraper). This website is an aggregate display layer, not the source data or data-processing pipeline.
