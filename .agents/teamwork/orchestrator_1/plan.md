# خطة العمل المعمارية الشاملة: تجهيز نسخة الـ Android APK لمنصة كفر الشيخ في نفس المستودع دون أي تعارض

راجع الوثيقة التفاعلية المعتمدة في:
`ANDROID_APK_PLAN.md`

## ملخص المراحل و PRs:
1. **PR 1: `feature/mobile-infra`**: البنية التحتية لعزل الموبايل، إعدادات Capacitor، والسكربتات.
2. **PR 2: `feature/android-config`**: مشروع `android/`، إعدادات Gradle 8.8 و Android SDK 34، الأيقونات والشاشات الافتتاحية و الـ Manifest.
3. **PR 3: `feature/mobile-features`**: جسور النظام الأصلية الآمنة مع شروط `isNativePlatform` وزر الرجوع وشريط الحالة.
4. **PR 4: `feature/mobile-ci-cd`**: خطوط إنتاج وتجميع GitHub Actions وبناء الـ APK تلقائياً.
5. **E2E & Audit**: التحقق والتجميع النهائي وتأكيد عدم تأثر موقع الويب المنشور على GitHub Pages.
