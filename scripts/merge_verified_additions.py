#!/usr/bin/env python3
"""Merge ONLY independently-verified additions into master_business_database_v6.csv.
Sources: Phase A verified candidates (review_results.json) + Phase B finds (phaseB_*.json).
Rules: dedupe vs existing CSV and within additions (normalized name / phone);
Phase A phone kept ONLY if phone_confirmed; candidate ratings dropped (unverified);
Source_URL = the independent evidence URL. Emits a merge log + a phone-corrections review list.
"""
import csv, json, re, sys, glob, unicodedata

CU = "files/candidates_unverified"
def norm_name(s):
    if not s: return ""
    s = str(s)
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

rows = list(csv.DictReader(open("files/master_business_database_v6.csv", encoding="utf-8")))
existing_names = {norm_name(r["Business_Name"]) for r in rows}
existing_phones = {norm_phone(r["Phone"]) for r in rows if norm_phone(r["Phone"])}
print(f"existing rows: {len(rows)}")

cands = {c["_cid"]: c for c in json.load(open(f"{CU}/all_candidates.json"))}
results = {r["cid"]: r for r in json.load(open(f"{CU}/review_results.json"))}

additions, skipped, phone_review = [], [], []
def try_add(row, tag):
    n, p = norm_name(row["Business_Name"]), norm_phone(row["Phone"])
    if n in existing_names:
        skipped.append({"tag": tag, "name": row["Business_Name"], "reason": "duplicate_name"}); return
    if p and p in existing_phones:
        skipped.append({"tag": tag, "name": row["Business_Name"], "reason": "duplicate_phone"}); return
    existing_names.add(n)
    if p: existing_phones.add(p)
    additions.append(row)

# Phase A verified
for cid, res in sorted(results.items()):
    if res["decision"] != "verified": continue
    c = cands[cid]
    phone = c.get("Phone", "") if res.get("phone_confirmed") else ""
    if not res.get("phone_confirmed"):
        note_phones = {norm_phone(x) for x in re.findall(r"0\d{9,10}", res.get("evidence_note",""))}
        note_phones.discard(norm_phone(c.get("Phone","")))
        if note_phones:
            phone_review.append({"cid": cid, "name": c["Business_Name"], "candidate_phone": c.get("Phone",""), "note_phones": sorted(note_phones), "note": res.get("evidence_note","")[:300]})
    try_add({
        "Business_Name": c["Business_Name"], "Main_Category": c.get("normalizedSector") or c.get("Main_Category",""),
        "City_Village": c.get("City_Village",""), "Markaz": c.get("Markaz",""), "Street": c.get("Street",""),
        "Phone": phone, "Rating": "", "Review_Count": "",
        "Source_URL": res.get("evidence_url") or c.get("Source_URL",""), "Confidence": "High",
        "Origin_Files": "candidates_unverified_review_2026-11-30", "Sources_Count": "1",
    }, f"phaseA:{cid}")

# Phase B finds (exclude the one explicitly weak-flagged record)
WEAK = "مصنع السعدنى للطباعة"
for f in sorted(glob.glob(f"{CU}/phaseB_*.json")):
    for r in json.load(open(f)):
        if WEAK in (r.get("Business_Name") or ""):
            skipped.append({"tag": "phaseB", "name": r["Business_Name"], "reason": "weak_evidence_flagged"}); continue
        try_add({
            "Business_Name": r["Business_Name"], "Main_Category": r.get("normalizedSector",""),
            "City_Village": r.get("City_Village",""), "Markaz": r.get("Markaz",""), "Street": r.get("Street","") or "",
            "Phone": r.get("Phone","") or "", "Rating": "", "Review_Count": "",
            "Source_URL": r.get("Source_URL",""), "Confidence": "High",
            "Origin_Files": "phaseB_expansion_2026-11-30", "Sources_Count": "1",
        }, "phaseB")

print(f"additions: {len(additions)} | skipped: {len(skipped)} | phone-correction reviews: {len(phone_review)}")
json.dump({"additions": additions, "skipped": skipped}, open(f"{CU}/merge_plan.json","w"), ensure_ascii=False, indent=1)
json.dump(phone_review, open(f"{CU}/phone_corrections_review.json","w"), ensure_ascii=False, indent=1)
for s in skipped: print("SKIP", s["reason"], s["name"][:60])
