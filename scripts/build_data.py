"""Build the static dashboard data from the exact six-figure source tables."""

from __future__ import annotations

import csv
import json
import shutil
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "source_data"
DEST = ROOT / "dist" / "data"
DEST.mkdir(parents=True, exist_ok=True)


def rows(name):
    with (SOURCE / name).open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def number(value):
    if value in (None, ""):
        return None
    return float(value)


patterns = ["01_zh", "02_en", "03_pt", "04_zh+en", "05_zh+pt", "06_en+pt", "07_zh+en+pt", "blank"]
overall = {"press": [], "facebook": []}
for row in rows("plot1_overall.csv"):
    platform = "press" if row["platform"] == "Press releases" else "facebook"
    overall[platform].append({"pattern": row["language_pattern"], "count": int(row["numerator_n"]), "pct": number(row["percentage"]), "n": int(row["denominator_n"])})
for values in overall.values():
    values.sort(key=lambda x: patterns.index(x["pattern"]))

annual = {}
for platform, filename in (("press", "plot2_press_annual.csv"), ("facebook", "plot3_facebook_annual.csv")):
    annual[platform] = []
    for row in rows(filename):
        if not row["period"].isdigit():
            continue
        annual[platform].append({
            "year": int(row["period"]), "n": int(row["denominator_n"]),
            "patterns": [{"pattern": pattern, "count": int(row[f"{pattern}_n"]), "pct": number(row[f"{pattern}_pct"])} for pattern in patterns],
        })

names = {}
for row in rows("policy_areas.csv"):
    names[row["policy_area_id"]] = {lang: row[field].split("_", 1)[1] for lang, field in (("zh", "entity_area"), ("en", "entity_area_en"), ("pt", "entity_area_pt"))}
areas = []
pt_rows = rows("plot4_portuguese_areas.csv")
en_rows = {row["policy_area_id"]: row for row in rows("plot5_english_areas.csv")}
for pt in pt_rows:
    en = en_rows[pt["policy_area_id"]]
    area_id = pt["policy_area_id"]
    areas.append({
        "id": area_id, "order": int(pt["area_order"]),
        "name": names.get(area_id, {"zh": "整體", "en": "Overall", "pt": "Global"}),
        "pt": {"press": {"count": int(pt["press_present_n"]), "n": int(pt["press_denominator_n"]), "pct": number(pt["press_pct"])},
               "facebook": {"count": int(float(pt["facebook_present_n"])) if pt["facebook_present_n"] else None, "n": int(float(pt["facebook_denominator_n"])) if pt["facebook_denominator_n"] else None, "pct": number(pt["facebook_pct"])}},
        "en": {"press": {"count": int(en["press_present_n"]), "n": int(en["press_denominator_n"]), "pct": number(en["press_pct"])},
               "facebook": {"count": int(float(en["facebook_present_n"])) if en["facebook_present_n"] else None, "n": int(float(en["facebook_denominator_n"])) if en["facebook_denominator_n"] else None, "pct": number(en["facebook_pct"])}},
    })

concentration = {}
for lang, filename in (("pt", "plot4_portuguese_entities.csv"), ("en", "plot5_english_entities.csv")):
    concentration[lang] = [{"entity": r["entity"], "count": int(r["present_n"]), "n": int(r["language_total_n"]), "pct": number(r["share_pct"])} for r in rows(filename)]

keywords = []
for r in rows("keywords_expanded.csv"):
    keywords.append({
        "panel": int(r["panel_order"]), "order": int(r["row_order"]), "keyword": r["keyword"],
        "matching_n": int(r["matching_records_n"]), "present_n": int(r["matching_language_records_n"]),
        "pct": number(r["matching_rate_pct"]), "baseline": number(r["platform_overall_rate_pct"]),
        "difference_pp": number(r["difference_from_overall_pp"]), "platform": r["platform"], "language": r["language"],
    })

entity_year = []
for r in rows("entity_year_language.csv"):
    entity_year.append({
        "area": r["policy_area_id"], "entity": r["macao_entity_id"],
        "name": {"zh": r["canonical_name_zh"], "en": r["canonical_name_en"], "pt": r["canonical_name_pt"]},
        "platform": "press" if r["platform"] == "Press releases" else "facebook",
        "year": int(r["year"]), "language": r["language"],
        "count": int(r["present_n"]), "n": int(r["total_n"]),
    })

# The comparison explorer uses a finer, independently reconciled aggregate:
# one row per entity × year × platform × language pattern. The website never
# receives individual stories, post text, URLs or record identifiers.
entity_meta = {}
entity_patterns = []
pattern_totals = defaultdict(int)
pattern_denominators = {}
for r in rows("entity_year_patterns.csv"):
    entity_id, area_id = r["macao_entity_id"], r["policy_area_id"]
    entity_meta[entity_id] = {
        "area": area_id,
        "name": {"zh": r["canonical_name_zh"], "en": r["canonical_name_en"] or r["canonical_name_zh"],
                 "pt": r["canonical_name_pt"] or r["canonical_name_zh"]},
    }
    year, platform, pattern = int(r["year"]), r["platform"], r["language_pattern"]
    count, denominator = int(r["pattern_n"]), int(r["total_n"])
    assert 2018 <= year <= 2025 and platform in ("press", "facebook") and pattern in patterns
    assert count > 0 and denominator >= count
    key = (entity_id, year, platform)
    pattern_totals[key] += count
    if key in pattern_denominators:
        assert pattern_denominators[key] == denominator
    else:
        pattern_denominators[key] = denominator
    entity_patterns.append({"entity": entity_id, "year": year, "platform": platform,
                            "pattern": pattern, "count": count})
assert all(pattern_totals[key] == n for key, n in pattern_denominators.items())
assert len(entity_meta) == 131
assert sum(r["count"] for r in entity_patterns if r["platform"] == "press") == 60648
assert sum(r["count"] for r in entity_patterns if r["platform"] == "facebook") == 110728

for platform in ("press", "facebook"):
    assert sum(r["n"] for r in annual[platform]) == overall[platform][0]["n"]
    assert sum(r["count"] for r in overall[platform]) == overall[platform][0]["n"]
    for record in annual[platform]:
        assert sum(p["count"] for p in record["patterns"]) == record["n"]
assert all(sum(r["panel"] == panel for r in keywords) >= 12 for panel in (1, 2, 3, 4))
assert all(r["matching_n"] >= 300 and r["difference_pp"] > 0 for r in keywords)
totals = defaultdict(lambda: [0, 0])
for row in entity_year:
    key = (row["area"], row["platform"], row["language"])
    totals[key][0] += row["count"]
    totals[key][1] += row["n"]
for area in areas:
    if area["id"] == "OVERALL":
        continue
    for platform in ("press", "facebook"):
        for language in ("pt", "en"):
            expected = area[language][platform]
            observed = tuple(totals[(area["id"], platform, language)])
            if expected["n"] is None:
                assert observed == (0, 0), (area["id"], platform, language)
            else:
                assert observed == (expected["count"], expected["n"]), (area["id"], platform, language)

payload = {"patterns": patterns, "overall": overall, "annual": annual, "areas": areas, "concentration": concentration, "keywords": keywords, "entity_year": entity_year,
           "entity_meta": entity_meta, "entity_patterns": entity_patterns,
           "provenance": {"period": "2018–2025", "plots": 6, "keyword_min_n": 300, "press_pattern_n": 62301, "area_comparison_press_n": 60648, "facebook_n": 110728,
                          "notes": "Universities excluded. Press-release language = version availability; Facebook language = substantive written language in post. Keyword comparisons are pooled descriptive associations."}}
with (DEST / "dashboard.json").open("w", encoding="utf-8") as stream:
    json.dump(payload, stream, ensure_ascii=False, separators=(",", ":"))
for file in SOURCE.glob("*.csv"):
    shutil.copy2(file, DEST / file.name)
print(f"Built {DEST / 'dashboard.json'}: {len(areas)} policy areas, {len(keywords)} keywords")
