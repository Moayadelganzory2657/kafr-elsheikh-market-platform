#!/usr/bin/env python3
"""Round 2: merge Phase B round-2 finds (phaseB2_*.json) into the master CSV.
Decisions come from files/candidates_unverified/merge_plan_round2.json:
3 exclusions (incidental/generic evidence) + 2 phone blanks (old postal table).
Dedupe vs CSV and within additions (normalized name / phone). Ratings left blank.
"""
import csv, json, re, glob, unicodedata

CU = "files/candidates_unverified"
def norm_name(s):
    if not s: return ""
    s = unicodedata.normalize('NFKC', str(s))
    s = re.sub(r"[\u064B-\u0652\u0640]", "", s)
    s = s.replace("أ","ا").replace("إ","ا").replace("آ","ا").replace("ة","ه").replace("ى","ي").replace("ؤ","و").replace("ئ","ي")
    s = re.sub(r"[^\w\s]", " ", s)
    return re.sub(r"\s+", " ", s).strip().lower()
def norm_phone(p):
    if not p: return ""
    d = re.sub(r"\D", "", str(p))
    if d.startswith("0020"): d = d[4:]
    elif d.startswith("20") and len(d) > 11: d = d[2:]
    return d

plan = json.load(open(f"{CU}/merge_plan_round2.json", encoding="utf-8"))
exclude = {norm_name(x["name"]) for x in plan["exclude_from_merge"]}
blank_phone = {norm_name(x["name"]) for x in plan["blank_phone_on_merge"]}

fieldnames = ["Business_Name","Main_Category","City_Village","Markaz","Street","Phone","Rating","Review_Count","Source_URL","Confidence","Origin_Files","Sources_Count"]
rows = list(csv.DictReader(open("files/master_business_database_v6.csv", encoding="utf-8")))
existing_names = {norm_name(r["Business_Name"]) for r in rows}
existing_phones = {norm_phone(r["Phone"]) for r in rows if norm_phone(r["Phone"])}
print(f"existing rows: {len(rows)}")

additions, skipped = [], []
for f in sorted(glob.glob(f"{CU}/phaseB2_*.json")):
    for r in json.load(open(f, encoding="utf-8")):
        n = norm_name(r["Business_Name"])
        if n in exclude:
            skipped.append({"name": r["Business_Name"], "reason": "excluded_by_plan"}); continue
        phone = "" if n in blank_phone else (r.get("Phone","") or "")
        p = norm_phone(phone)
        if n in existing_names:
            skipped.append({"name": r["Business_Name"], "reason": "duplicate_name"}); continue
        if p and p in existing_phones:
            skipped.append({"name": r["Business_Name"], "reason": "duplicate_phone"}); continue
        existing_names.add(n)
        if p: existing_phones.add(p)
        additions.append({
            "Business_Name": r["Business_Name"], "Main_Category": r.get("normalizedSector",""),
            "City_Village": r.get("City_Village",""), "Markaz": r.get("Markaz",""), "Street": r.get("Street","") or "",
            "Phone": phone, "Rating": "", "Review_Count": "",
            "Source_URL": r.get("Source_URL",""), "Confidence": "High",
            "Origin_Files": "phaseB2_expansion_2026-11-30", "Sources_Count": "1",
        })

rows.extend(additions)
with open("files/master_business_database_v6.csv", "w", encoding="utf-8", newline="") as fh:
    w = csv.DictWriter(fh, fieldnames=fieldnames); w.writeheader(); w.writerows(rows)
json.dump({"additions": additions, "skipped": skipped}, open(f"{CU}/merge_log_round2.json","w",encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"additions: {len(additions)} | skipped: {len(skipped)} | new total: {len(rows)}")
for s in skipped: print("SKIP", s["reason"], s["name"][:60])
