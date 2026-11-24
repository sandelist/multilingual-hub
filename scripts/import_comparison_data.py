"""Aggregate the eligible corpora for public entity/year comparison.

Only counts leave this script. No titles, text, URLs or post-level identifiers are
written to the website. The resulting table uses the same mapped, non-joint
cross-platform scope as the policy-area figures.
"""

from __future__ import annotations

import argparse
import csv
from collections import Counter, defaultdict
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_RESEARCH_ROOT = Path("/Users/debbyseng/Documents/Codex/2026-08-09/plea")
PATTERNS = {
    "01_zh": (1, 0, 0),
    "02_en": (0, 0, 1),
    "03_pt": (0, 1, 0),
    "04_zh+en": (1, 0, 1),
    "05_zh+pt": (1, 1, 0),
    "06_en+pt": (0, 1, 1),
    "07_zh+en+pt": (1, 1, 1),
    "blank": (0, 0, 0),
}


def read(path: Path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        yield from csv.DictReader(stream)


def main(research_root: Path):
    mapping_file = research_root / "03_canonical_data/mapping/coauthor_harmonisation_mapping_v0_6/entity_master_v0_6.csv"
    press_file = research_root / "03_canonical_data/press_releases/press_release_language_harmonisation_2018_2025_v1_0/press_releases_analysis_ready_cross_platform_2018_2025_v1_0.csv"
    facebook_file = research_root / "03_canonical_data/facebook/facebook_corpus_2018_2025_v1_2/facebook_posts_analysis_ready_2018_2025_v1_2.csv"
    previous_file = ROOT / "source_data/entity_year_language.csv"
    entity_master = {row["macao_entity_id"]: row for row in read(mapping_file)}
    counts = Counter()
    ids = {"press": set(), "facebook": set()}
    platform_total = Counter()

    for platform, path, id_field, include_field, area_field in (
        ("press", press_file, "story_id", "include_facebook_comparison", "policy_area_id"),
        ("facebook", facebook_file, "facebook_post_record_id", "include_current_facebook_analysis", "analysis_policy_area_id"),
    ):
        for row in read(path):
            assert row[include_field] == "yes"
            record_id = row[id_field]
            assert record_id and record_id not in ids[platform], (platform, record_id)
            ids[platform].add(record_id)
            entity_id = row["macao_entity_id"]
            entity = entity_master[entity_id]
            assert entity["public_university"] == "no"
            area_id = entity["analysis_policy_area_id"] or entity["policy_area_id"]
            assert row[area_field] == area_id, (platform, entity_id)
            year = int(row["year"])
            assert 2018 <= year <= 2025
            pattern = row["language_pattern"]
            assert pattern in PATTERNS, pattern
            indicators = tuple(int(row[f"{lang}_present"]) for lang in ("zh", "pt", "en"))
            assert indicators == PATTERNS[pattern], (record_id, pattern, indicators)
            counts[(entity_id, area_id, year, platform, pattern)] += 1
            platform_total[platform] += 1

    assert platform_total == {"press": 60648, "facebook": 110728}, platform_total
    denominators = Counter()
    for (entity_id, area_id, year, platform, _pattern), count in counts.items():
        denominators[(entity_id, area_id, year, platform)] += count

    # Independently reconcile Portuguese and English totals to the earlier
    # entity-year table before replacing any website data.
    derived = defaultdict(lambda: [0, 0])
    for (entity_id, _area_id, year, platform, pattern), count in counts.items():
        for language, index in (("pt", 1), ("en", 2)):
            derived[(entity_id, year, platform, language)][1] += count
            if PATTERNS[pattern][index]:
                derived[(entity_id, year, platform, language)][0] += count
    previous = {}
    for row in read(previous_file):
        platform = "press" if row["platform"] == "Press releases" else "facebook"
        key = (row["macao_entity_id"], int(row["year"]), platform, row["language"])
        previous[key] = (int(row["present_n"]), int(row["total_n"]))
    assert set(derived) == set(previous), (len(derived), len(previous))
    for key, values in derived.items():
        assert tuple(values) == previous[key], (key, values, previous[key])

    output = ROOT / "source_data/entity_year_patterns.csv"
    fields = ["macao_entity_id", "policy_area_id", "year", "platform", "language_pattern", "pattern_n", "total_n", "canonical_name_zh", "canonical_name_en", "canonical_name_pt"]
    with output.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=fields)
        writer.writeheader()
        for (entity_id, area_id, year, platform, pattern), count in sorted(counts.items()):
            entity = entity_master[entity_id]
            writer.writerow({
                "macao_entity_id": entity_id,
                "policy_area_id": area_id,
                "year": year,
                "platform": platform,
                "language_pattern": pattern,
                "pattern_n": count,
                "total_n": denominators[(entity_id, area_id, year, platform)],
                "canonical_name_zh": entity["analysis_canonical_name_zh"] or entity["canonical_name_zh"],
                "canonical_name_en": entity["canonical_name_en"],
                "canonical_name_pt": entity["canonical_name_pt"],
            })
    print(f"Imported {len(counts)} entity-year-pattern rows; press={platform_total['press']}, Facebook={platform_total['facebook']}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--research-root", type=Path, default=DEFAULT_RESEARCH_ROOT)
    main(parser.parse_args().research_root)
