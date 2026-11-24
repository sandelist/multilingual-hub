# Changelog

## v1.0.0-baseline — 24 November 2026

Stable 2018–2025 trilingual research website, six overview figures, aggregate downloads and entity-year explorer. Source, screenshots and restoration instructions are preserved in `docs/BASELINE.md`.

## Unreleased

Work on `codex/interactive-redesign` retains the baseline and source datasets.

- The entity-year explorer now switches between percentages and absolute language-present counts. Count mode uses separate aligned panels for the two platforms so their different volumes do not hide one another.
- Area-to-entity drill-down now uses a two-platform annual line chart; exact yearly percentages and denominators remain in an expandable table. Missing observations stay unplotted rather than appearing as zero.
- Explorer language, metric, platform, area, year range, selected entities and interface language can be restored from a validated shareable URL; a compact copy-link control is provided.
- Term association panels can now exclude terms supported by fewer than 500 or 1,000 matching items without changing the underlying analysis.
- Contextual chart values now appear in a consistent viewport-aware tooltip on hover, touch or keyboard focus, using the same underlying count and denominator already present in each rendered item.
- The currently filtered institutional chart can now be exported as standalone SVG or high-resolution PNG, with title, scope, legend, axes, period and source in the exported graphic.
- Policy-area institution lists can now be sorted by output volume, press-release rate, Facebook rate or name in both directions.
- The Methods & Data section now credits Bess Che and Davis Ip. A formal citation and upstream dataset version remain pending owner confirmation. Mobile year selectors no longer truncate their values.
- A read-only aggregate-data integrity check now runs in CI, checking overall, annual, mapped entity, area and term arithmetic without rewriting any source dataset.
- Rates with fewer than 100 underlying items carry a dagger and explanation; absent observations remain dashes rather than zeroes.
- Keyboard focus is now visible on inputs, selectors, disclosures and focusable chart data; small chip-removal targets are enlarged and reduced-motion preferences are respected.
