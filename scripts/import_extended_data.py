"""Import verified aggregate inputs for the interactive drill-downs.

The site stores aggregate counts only; no press-release or post text is exported.
Pass the project data root with --research-root when refreshing the analysis.
"""

from __future__ import annotations

import argparse
import csv
from collections import defaultdict
from pathlib import Path


SITE = Path(__file__).resolve().parents[1]
OUTPUT = SITE / "source_data"
DEFAULT_ROOT = Path("/Users/debbyseng/Documents/Codex/2026-08-09/plea")
ANALYSIS = Path("04_analysis/expanded_longitudinal_analysis/expanded_analysis_2018_2025_v1_0/tables")
MAPPING = Path("03_canonical_data/mapping/coauthor_harmonisation_mapping_v0_6")
KEYWORDS = Path("04_analysis/keyword_full_text/keyword_content_associations_300_full_text_2018_2025_v1_0")


def read(path: Path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def write(path: Path, columns: list[str], records: list[dict]):
    with path.open("w", encoding="utf-8-sig", newline="") as stream:
        writer = csv.DictWriter(stream, fieldnames=columns)
        writer.writeheader()
        writer.writerows(records)


def main(root: Path):
    OUTPUT.mkdir(exist_ok=True)
    entity_year = read(root / ANALYSIS / "table_26_entity_year_language_availability.csv")
    area_year = read(root / ANALYSIS / "table_25_policy_area_year_language_availability.csv")
    master = {row["macao_entity_id"]: row for row in read(root / MAPPING / "entity_master_v0_6.csv")}
    imported = []
    for row in entity_year:
        entity = master[row["macao_entity_id"]]
        if row["language"] not in {"pt", "en"}:
            continue
        if entity["public_university"] == "yes":
            raise ValueError("University unexpectedly present in eligible entity-year table")
        imported.append({
            "policy_area_id": entity["analysis_policy_area_id"] or entity["policy_area_id"],
            "macao_entity_id": row["macao_entity_id"],
            "canonical_name_zh": entity["analysis_canonical_name_zh"] or entity["canonical_name_zh"],
            "canonical_name_en": entity["canonical_name_en"],
            "canonical_name_pt": entity["canonical_name_pt"],
            "platform": row["platform"],
            "year": row["year"],
            "language": row["language"],
            "present_n": row["present_n"],
            "total_n": row["total_n"],
        })
    actual = defaultdict(lambda: [0, 0])
    for row in imported:
        key = (row["platform"], row["policy_area_id"], row["year"], row["language"])
        actual[key][0] += int(row["present_n"])
        actual[key][1] += int(row["total_n"])
    for row in area_year:
        if row["language"] not in {"pt", "en"}:
            continue
        key = (row["platform"], row["policy_area_id"], row["year"], row["language"])
        assert tuple(actual[key]) == (int(row["present_n"]), int(row["total_n"])), key
    write(OUTPUT / "entity_year_language.csv", list(imported[0]), imported)

    rows = read(root / KEYWORDS / "keyword_full_text_associations_300_v1_0.csv")
    selected = {
        ("Press releases", "Portuguese"): ["行政會", "法案", "財政", "行政長官", "投資", "稅務", "經貿", "貸款", "博彩", "立法會", "施政報告", "醫療"],
        ("Press releases", "English"): ["客源市場", "體育盛事", "格蘭披治", "大賽車", "入境旅客", "藝術節", "旅遊業", "會展", "美食", "國際", "世界", "旅遊"],
        ("Facebook", "Portuguese"): ["金融", "保險", "銀行", "現代金融", "施政", "人民幣", "資助", "貨幣", "個人資料", "澄清", "期限", "基金"],
        ("Facebook", "English"): ["體育盛事", "馬拉松", "格蘭披治", "盛事", "大賽車", "體育", "美食", "國際", "旅遊", "嘉年華", "煙花", "運動員", "藝術"],
    }
    by_key = {(r["platform"], r["language"], r["keyword"]): r for r in rows}
    expanded = []
    for panel, ((platform, language), keywords) in enumerate(selected.items(), 1):
        for order, keyword in enumerate(keywords, 1):
            row = by_key[(platform, language, keyword)]
            assert int(row["matching_records_n"]) >= 300
            assert float(row["matching_rate_pct"]) > float(row["platform_overall_rate_pct"])
            expanded.append({
                "panel_order": panel,
                "row_order": order,
                "platform": platform,
                "language": language,
                "keyword": keyword,
                "platform_total_n": row["platform_total_n"],
                "platform_overall_rate_pct": row["platform_overall_rate_pct"],
                "matching_records_n": row["matching_records_n"],
                "matching_language_records_n": row["matching_language_records_n"],
                "matching_rate_pct": row["matching_rate_pct"],
                "difference_from_overall_pp": float(row["matching_rate_pct"]) - float(row["platform_overall_rate_pct"]),
                "within_source_year_difference_pp": row["within_source_year_difference_pp"],
            })
    write(OUTPUT / "keywords_expanded.csv", list(expanded[0]), expanded)
    print(f"Imported {len(imported)} entity-year rows and {len(expanded)} keyword rows")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--research-root", type=Path, default=DEFAULT_ROOT)
    main(parser.parse_args().research_root)
