# تقرير التحقق والتوسعة — candidates_unverified
**التاريخ:** 2026-11-30 · **الفرع المستهدف:** feature/v7-data-and-luxury-visuals (عمل محلي فقط — لم يُنشر شيء على GitHub)

## 1) المرحلة أ — مصير الـ238 مرشحًا (تحقق سجلًا بسجل، أدلة ويب مستقلة)
| القرار | العدد |
|---|---|
| موثق (verified) | 70 |
| مرفوض (rejected) | 152 |
| يحتاج معاينة ميدانية | 16 |
| **الإجمالي** | **238** |

- التليفونات المؤكدة حرفيًا من مصدر مستقل: **5 فقط من 238**.
- أسباب الرفض الرئيسية: قوالب أسماء مختومة على قرى (الدفعة 5: ‏0/40 موثق)، أرقام تسلسلية/نمطية (01067891234…)، تقسيم شركة واحدة لوحدات وهمية (الدلتا للسكر ×5)، فروع سلاسل غير موجودة في المركز (بنك مصر سيدي غازي، البرج/المختبر بيلا والحامول)، منشآت حقيقية في محافظات أخرى، روابط مصدر ميتة (404/500) أو صفحات تصنيف عامة.
- السجلات الـ16 المحتاجة معاينة: C009, C048, C060, C069, C087, C093, C094, C095, C105, C111, C131, C152, C217, C223, C231, C237.
- التفاصيل الكاملة سجلًا بسجل: `review_results.json` + `results/batch_1..6_results.json`.

## 2) المرحلة ب — منشآت جديدة موثقة من الويب (مراكز ضعيفة التغطية)
| الملف | العدد |
|---|---|
| phaseB_foh_baltim.json (فوه 25 + بلطيم 24) | 49 |
| phaseB_burj_sidi.json (برج البرلس 25 + سيدي غازي 22) | 47 |
| phaseB_riyad_hamool.json (الرياض 22 + الحامول 22) | 44 |
| **الإجمالي** | **140** |

كل سجل مدعوم بصفحة تسمي المنشأة تحديدًا (بروفايل دليل/صفحة رسمية/صحافة)؛ الإحداثيات تُركت فارغة حيث لم يعرضها المصدر (لم تُخترع).

## 3) الدمج (سكربت قابل لإعادة التشغيل: scripts/merge_verified_additions.py)
- أُضيف **207** سجلًا إلى `files/master_business_database_v6.csv` ثم أُعيد توليد البيانات بـ`scripts/build_decoupled_data.py`.
- سياسة التليفون: المرشح الموثق يدخل برقمه فقط إن كان مؤكدًا؛ **10 تصحيحات** طُبقت من أدلة الوكلاء الموثقة (مثال: البنك الزراعي الحامول 0473800752 وقلين 0473400338 — وأعاد تدقيقي الشخصي تأكيدهما من elmuashir)، و4 حالات غامضة تُركت بلا رقم. تقييمات المرشحين (Rating) حُذفت لأنها غير موثقة.
- تخطّي 3: مصنع السعدنى للطباعة (دليل ضعيف مُعلَّم من الباحث نفسه)، وصيدلية أحمد خيري + السعدنى مول (تكرار اسم مع سجل قائم — يُرجح أنهما فرعان ثانيان، يحتاجان معاينة).
- **الإجمالي الجديد: 3,868 منشأة** (كان 3,661). بالمركز: بلطيم 109، بيالا 146، برج البرلس 44، دسوق 342، الحامول 114، الرياض 128، فوه 86، مطوبس 138، قلين 211، سيدي غازي 62 (والباقي دون تغيير).

## 4) القبول
- `npm test`: **44/44 ناجح** (حُدّثت 3 ثوابت عددية في tests/decoupled_data.test.ts من 3661 إلى 3868 لتعكس البيانات المعتمدة الجديدة).
- `npm run build`: **ناجح**.
- **عيّنة تدقيق شخصية (30 سجلًا من المُضاف، اختيار عشوائي بذرة ثابتة):** أعاد Muse التحقق بنفسه — **17 تأكدت بالكامل** من صفحات الأدلة (الاسم + المركز + التليفون حيث وُجد، منها الدلتا للسكر بمطابقة تليفون المصنع الرسمي، و3 بروفايلات يلوبيدجز بمطابقة أرقام حرفية)، و**13 لم تُجلب صفحات دليلها أثناء التدقيق** (أخطاء جلب 400/‏DNS وفيسبوك) فبقيت على دليل الوكيل دون أن يُدحض أيٌّ منها. **لم يثبت أي سجل مختلق في العيّنة.** أضعف سجل: «فندق بلطيم» (اسم عام من صفحة دليل منطقة) — يُنصح بمعاينته ميدانيًا قبل أي اعتماد نهائي.

## 5) حدود وملاحظات
- لم يُلمس الموقع الحي ولم يُرفع شيء إلى GitHub — القرار للنشر عند المالك.
- بعض نصوص الواجهة (src/pages/*) ما زالت تعرض «3,661» كنص ثابت — خارج نطاق هذه المهمة ولم تُعدَّل.
- الـ16 سجلًا «معاينة ميدانية» + السجلان المرجح كونهما فرعين + «فندق بلطيم» هي قائمة العمل الميداني المقترحة.

---

# Round 2 — Push + Expansion (2026-11-30, user: "اكمل")

## Push of the round-1 state to GitHub
All local v7 work was uploaded via the GitHub web UI to branch `feature/v7-data-and-luxury-visuals` ONLY (7 commits: 8e15399 CSV, 1647c44 summary/index/gazetteer, 17ab955 markaz partitions, b4a8a90 test totals, b37b139 merge script, 0eb5347 audit archive, 50231c0 batch results). Muse verified independently: branch head = 50231c0 and the branch CSV holds exactly 3,868 data rows. Main branch and the live site untouched.

## Phase B round 2 — five remaining markaz (3 agents, same evidence protocol)
- Finds: **129** (Desouk 30, Sidi Salem 25, Motobas 25, Qallin 25, Biyala 24); 87 with an evidenced phone; all coordinates null (no source printed any).
- Muse re-ran normalized name+phone dedupe of all 129 against the 3,868-row master CSV and within the round: **0 collisions, 0 self-duplicates**.
- Decisions (merge_plan_round2.json): **126 merged**; 3 excluded to the field-check list (صيدلية د. وائل فكري and بنك الائتمان الزراعي شباس عمير — incidental landmark mentions only; مركز سلام بيلا — generic name, verifier itself asked for pre-merge verification); 2 phones blanked (مكتب بريد البكاتوش, مكتب بريد حصة الغنيمي — numbers rest on an old Egypt Post table only). 3 Facebook-first-party records included but flagged (صيدلية غلمش, صيدلية شلبى — no phone, معامل مصطفى السني سيدي سالم).
- Merge: scripts/merge_round2_additions.py → **new total 3,994** (CSV rows = markaz sum = directory_index = 3,994). Gains: Desouk 342→372, Sidi Salem 237→262, Qallin 211→234, Biyala 146→169, Motobas 138→163.
- Acceptance: test constants updated 3868→3994 (same 3 assertions); **npm test 44/44; npm run build succeeds**.

## Muse's own audit sample — round 2 (15 of 126, fixed seed 20261130)
- **14 fully re-confirmed** on their evidence pages: مكتب الأستاذ للتنجيد (EG Maps, exact phone), د. عمرو محمد سلام (YP profile, first phone 01011616454 — footer trap avoided), مكتب بريد ميت الديبة (CodeMasr lists it at 0473486014), مطعم تريبون (AklMasr, updated 13 Nov 2026, 01093230409), د. نورهان غانم (Tabebaty, 01018740272), د. عبد المنعم حسونة + د. احمد خليل دسوقى (YP Desouk listings, name+street), المصرية للاتصالات الكوم الطويل (EG Maps brand list), مكتب بريد قلين (CodeMasr, 0473407030), كشري هند سيدي سالم (EG Maps, 01016863838), كافيه ياسو + مركز عياد للأسنان + مستشفى أبو النضر (EG Maps Motobas, exact phones), معمل د. محمد شاهين (EG Maps, 01010356064).
- **1 not re-fetchable** (Facebook permalink — عيادة د. عادل رمضان, Motobas): stands on the verifying agent's evidence, as with round-1 Facebook cases.
- **Zero disproven, zero fabricated.**

## Field-check list additions (round 2)
The 3 excluded records above + الغنيمي/حصة الغنيمي possible single-office question + the 3 flagged Facebook records.
