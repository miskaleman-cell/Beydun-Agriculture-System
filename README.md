# BAYDOUN AGRO — V20.86

تطبيق PWA لإدارة مخزون الأدوية الزراعية، ملف واحد `index.html` جاهز للنشر على GitHub Pages.

## هيكل الحزمة

```
BAYDOUN-AGRO/
├── deploy/                    ← هذا المجلد فقط يُرفع إلى GitHub
│   ├── index.html             التطبيق (الشعار والأيقونات الصغيرة مدمجة داخله)
│   ├── manifest.json          بيان PWA
│   ├── sw.js                  Service Worker (العمل دون إنترنت)
│   ├── .nojekyll              يمنع GitHub من معالجة الملفات بـ Jekyll
│   ├── icon-192.png, icon-512.png
│   ├── icon-maskable-192.png, icon-maskable-512.png   أيقونات التثبيت
│   └── icon-180.png, favicon-16.png, favicon-32.png    أيقونات احتياطية صغيرة
└── docs/                      ← للمطوّر فقط، لا يُرفع
    ├── README.md
    ├── CHANGELOG.md
    └── verify-version.js
```

## النشر على GitHub Pages
1. أنشئ مستودعاً جديداً (Public).
2. ارفع **محتويات** `deploy/` مباشرة في جذر المستودع (وليس المجلد نفسه).
3. من **Settings → Pages** اختر **Deploy from a branch**، الفرع `main`، والمجلد `/ (root)`، ثم **Save**.
4. افتح الرابط `https://USERNAME.github.io/REPO-NAME/` وثبّت التطبيق:
   - أندرويد (Chrome): «إضافة إلى الشاشة الرئيسية».
   - iOS (Safari): زر المشاركة ← «إضافة إلى الشاشة الرئيسية».
   - الكمبيوتر (Chrome/Edge): أيقونة التثبيت في شريط العنوان.

## عند إصدار نسخة جديدة
غيّر الرقم نفسه في أربعة أماكن:
1. `APP_VERSION` في `deploy/index.html`
2. `CACHE_NAME` في `deploy/sw.js`
3. `?v=` في أيقونات `deploy/manifest.json`
4. عنوان أول إدخال في `docs/CHANGELOG.md`

ثم شغّل من داخل `docs/` للتأكد من تطابق `APP_VERSION` مع السجل:

```
node verify-version.js
```

## التحقق من PWA (اختياري)
Chrome DevTools ← Application ← Manifest و Service Workers، أو Lighthouse.
