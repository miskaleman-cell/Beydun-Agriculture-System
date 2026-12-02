# BAYDOUN AGRO — سجل التغييرات

## V20.56 — إعادة تصميم أدوات جميع المستودعات
- إعادة تنظيم صفحة «الكل مجتمعاً» إلى عنوان واضح، ثم بحث بارز بعرض كامل، ثم أزرار تصفية المستودعات، ثم مجموعة التقارير وإدارة الكميات.
- تكبير مساحة البحث وارتفاعها وحجم خطها، وتحسين مساحة اللمس والتركيز لتسهيل فتحها على الهواتف الصغيرة.
- ترتيب أزرار المستودعات في شبكة واضحة، وأزرار التقارير في مجموعات متناسقة تتكيف مع عرض الشاشة.
- الحفاظ على معرّفات الأزرار ودوال البحث والتصفية والتصدير الحالية دون تغيير منطق البيانات أو المخزون.
- لا يتضمن هذا الإصدار أي تعديل على بيانات العملاء أو الفواتير أو أرصدة المستودعات.

## V20.55 — نقل زر سجل العملاء إلى أعلى قائمة التنقل

- نقل زر «سجل العملاء» من مجموعة «المبيعات» إلى مجموعة «المخزون» في القائمة الجانبية، ووضعه مباشرةً أسفل زر «جميع المستودعات / الكل مجتمعاً» كما طلب المستخدم.
- لم تتغير صفحة سجل العملاء أو وظائفها أو بيانات العملاء والفواتير؛ التغيير يقتصر على موضع زر الوصول إليها.

## V20.54 — حماية الإضافات إلى رصيد المخزون

- إصلاح جمع الكميات عند إضافة مخزون يدوي أو تسجيل مرتجع أو إعادة مخزون فاتورة ملغاة/محذوفة؛ تُحوّل الأرصدة إلى أرقام قبل الجمع لتجنب دمج النصوص مثل `"5" + 2 = "52"`.
- رفض الإضافة إذا كان الرصيد الحالي أو الكمية غير صالحين بدلاً من إفساد الرصيد.
- جعل إعادة مخزون الفاتورة عملية تحقق مسبق لجميع صفوفها قبل التطبيق، وإيقاف حذف/إلغاء الفاتورة إذا تعذر التحقق، لمنع إعادة جزئية للمخزون.
- لا تغيير في بنية البيانات أو السجلات التاريخية.

## V20.53 — تدقيق حساب الكميات عند النقل بين المستودعات
- إصلاح تحديث رصيد وجهة النقل: أصبحت الكميات تُحوّل إلى أرقام قبل الجمع والطرح؛ يمنع ذلك دمج النصوص رقمياً بشكل خاطئ (مثل تحويل `5 + 2` إلى `52`) أو تمرير `NaN` إلى المخزون.
- إضافة تحقق مسبق من صلاحية رصيد المصدر والوجهة والكمية قبل تغيير أي من الرصيدين، مع اشتراط أن تكون كمية النقل عدداً صحيحاً موجباً وألا تتجاوز رصيد المصدر.
- تعزيز النقل الجماعي بالتحقق من صحة المستودعين، واستبعاد السجلات غير الصالحة بدلاً من نقلها، وإظهار عدد السجلات التي تم تخطيها.
- لم يتم تعديل أي بيانات مخزون أو فواتير أو مرتجعات موجودة عند تحديث التطبيق؛ التحقق يطبق على عمليات النقل الجديدة.

## V20.52 — حماية المخزون عند تعديل أو إلغاء فاتورة لها مرتجعات
- توسيع فحص المرتجعات قبل تعديل الفاتورة أو إلغائها: لم يعد الفحص يقتصر على المرتجعات التي تحتوي رقم الفاتورة في `invRef`؛ بل يكتشف أيضاً المرتجعات القديمة غير المرتبطة برقم فاتورة عندما تطابق العميل والدواء والعبوة والمستودع.
- منع تعديل/إلغاء الفاتورة عند وجود مرتجع مرتبط بها أو قد يخص أحد أصنافها. السبب: تعديل/إلغاء الفاتورة يعيد كامل كمية البيع إلى المخزون، بينما المرتجع سبق أن أعاد جزءاً من الكمية؛ السماح بالعملية قد يضاعف رصيد المخزون.
- الفحص تحفظي عمداً للمرتجعات غير المرتبطة برقم فاتورة: قد يمنع تعديل فاتورة أخرى للعميل والصنف والمستودع نفسيهما حتى تتم مراجعة سجل المرتجعات. لا يتم حذف المرتجعات أو تغييرها تلقائياً.
- لا تغيير على أرصدة المخزون أو الفواتير أو المرتجعات الموجودة عند تحديث التطبيق؛ الحماية تعمل عند محاولة تعديل/إلغاء الفواتير مستقبلاً.

## V20.51 — منع تكرار سجلات المخزون في فاتورة الشراء
- إصلاح حالة إضافة فاتورة شراء تحتوي صفّين أو أكثر للدواء والعبوة والمستودع نفسيهما عندما لا يكون الصنف موجوداً مسبقاً: كان كل صف قد ينشئ سجل مخزون منفصلاً؛ أصبحت الصفوف اللاحقة تعيد استخدام السجل الذي أنشأه الصف الأول وتضيف كميتها إليه.
- لا تغيير على بيانات الفواتير أو المخزون الحالية عند تحديث التطبيق؛ الإصلاح يُطبَّق على عمليات الشراء الجديدة أو المعدّلة فقط.
- إصلاح تحقق إدخال فاتورة البيع: لم تعد الكمية أو السعر أو الخصم غير الصالح يتحول بصمت إلى صفر؛ يُوقف الحفظ ويطلب تصحيح الصف بدلاً من تجاهل الكمية أو تسجيل سعر مجاني غير مقصود. الصفوف الفارغة تبقى مسموحة.

## V20.50 — إعادة تنظيم الأقسام الرئيسية والتنقل
- إعادة تقسيم القائمة الجانبية إلى أقسام واضحة: الرئيسية، المخزون، المبيعات، المشتريات، السجلات والتقارير، الأدوات الزراعية، والإعدادات والمعلومات.
- نقل الوظائف الحالية إلى القسم الأقرب لطبيعتها دون حذف أي صفحة أو تغيير طريقة عمل الفواتير أو المخزون أو السجلات.
- جعل مجموعات القائمة قابلة للطي والفتح، مع حفظ حالة كل مجموعة محلياً كإعداد واجهة فقط.
- تبسيط شريط التنقل السفلي على الهاتف إلى خمسة اختصارات رئيسية: الرئيسية، المخزون، المبيعات، التقارير، والقائمة؛ وتبقى بقية الصفحات متاحة من القائمة الجانبية.
- عدم إضافة نظام أرباح أو محاسبة تشغيلية أو صلاحيات متعددة المستخدمين؛ التطبيق مخصص لمستخدم واحد وفق توجيه المستخدم.
- لا تغيير على بنية البيانات أو سجلات المخزون أو الفواتير أو العملاء أو الحركات أو النسخ الاحتياطية.

## V20.49 — توحيد الأسعار وإتاحة إعادة تسمية الأدوية النافدة
- اعتماد سعر المستودع الأول كسعر موحد لكل دواء وعبوة متطابقين في المستودعات الثلاثة، مع تسوية الفروقات الموجودة عند تحميل بيانات التطبيق.
- أي تعديل سعر من شاشة المستودع أو إدارة الأسعار أو التعديل الجماعي ينعكس على جميع المستودعات للدواء والعبوة نفسيهما.
- عند إضافة سجل لنفس الدواء والعبوة في مستودع آخر، يرث السعر الموحد القائم بدلاً من إنشاء سعر مختلف.
- إضافة حقل لتعديل اسم الدواء من شاشة تعديل الكميات، ويعمل حتى عندما تكون الكمية صفراً؛ وتُطبّق إعادة التسمية على سجلات المخزون المطابقة عبر المستودعات مع تسجيلها في سجل التدقيق والحركات.
- لا يتم تعديل أسعار الفواتير التاريخية ولا أسماء الأدوية الظاهرة في الفواتير والسجلات التاريخية.

## V20.48 — إظهار فروق الأسعار بدقة دون تغيير بيانات المستودعات

- إصلاح عرض لائحة الأسعار: عند وجود أكثر من سعر لنفس المنتج بين المستودعات، يظهر «متعدد» بدلاً من عرض أقل سعر وكأنه السعر الموحد. تظهر تفاصيل الأسعار حسب المستودع في تلميح الخلية، ويُصدّر Excel الحالة «متعدد» بدلاً من رقم مضلل.
- إصلاح التقرير المجمع للمخزون: لم يعد يختار أقل سعر لتمثيل جميع المستودعات؛ يعرض «متعدد» عند اختلاف الأسعار، ويحسب القيمة الإجمالية بجمع (كمية كل سجل × سعر ذلك السجل) مع الحفاظ على أسعار كل مستودع كما هي.
- لم تُعدّل أي أسعار أو كميات أو فواتير أو سجلات في النسخة الاحتياطية.

## V20.47 — فصل دفعات الصلاحية واستكمال التاريخ الكامل والتصدير

- إصلاح وجهة النقل: لا تُدمج الكمية المنقولة إلا مع سجل المنتج نفسه في المستودع الهدف وبنفس تاريخ الصلاحية؛ الدفعة بلا تاريخ صلاحية تبقى منفصلة عن الدفعات ذات التاريخ المعروف. لا يُستبدل تاريخ صلاحية دفعة موجودة بتاريخ دفعة أخرى.
- التاريخ الكامل للدواء: اعتماد `transferLog` مصدراً أساسياً للنقل، وإظهار عمليتي خروج ودخول مع رصيد مستقل لكل مستودع؛ استخدام حركات النقل وسجل التدقيق القديم كبدائل فقط عند غياب سجل النقل المقابل لتقليل العد المزدوج.
- تصدير Excel للمخزون أصبح يشمل السجلات ذات الكمية صفر أو السالبة أيضاً، ليعرض حالات «نافد» و«عجز» بدلاً من إخفائها.
- لا يجري هذا الإصدار أي دمج تلقائي للبيانات أو تعديل على كميات المخزون عند التحديث.

## V20.46 — إصلاحات المنطق والتقارير (دون أي تغيير على كميات المخزون)

- تقرير «التاريخ الكامل للدواء»: إيقاف العد المزدوج (كان سجل التدقيق يُحتسب إضافةً إلى البيع/الشراء/المرتجع فيتضاعف الرصيد الافتتاحي)؛ يُؤخذ من التدقيق عمليات النقل فقط، وتُحوَّل تواريخه إلى YYYY-MM-DD ليعمل الترتيب وفلتر الفترة. «حذف شراء» يُحتسب خصماً.
- التاريخ الافتراضي (`todayStr`) بالتوقيت المحلي بدل UTC (لم تعد عمليات 00:00–03:00 تُسجَّل بتاريخ أمس).
- النقل (الفردي والجماعي): يحتفظ سجل الوجهة بتاريخ الصلاحية والمعرّف `productId` (عند الدمج في سجل موجود يُحفظ أقرب تاريخ صلاحية)، ومطابقة المستودع بالأرقام. الكميات المنقولة كما هي.
- تعديل الفاتورة: ربط الصف الجديد بالصف الأصلي عبر `_originalIndex` (كان بالفهرس فيرث صف آخر بياناته)، وتحديث `productId`، ورفض الكميات العشرية الجديدة.
- فواتير الشراء: الحفظ فوري (`saveAll`) بدل التأخير 15 ثانية، واستبدال حركات الشراء القديمة عند التعديل (لا تتكرر)، و«حذف شراء» يُصنَّف كإخراج في سجل الحركات.
- حالات المخزون: توحيد شارات PDF/Excel مع تعريف V20.45 (عجز < 0، نافد = 0، منخفض 1–5).
- المرتجعات: التحقق أن الدواء يتبع المستودع المختار. الطباعة: رسالة بدل الخطأ إذا حُجبت النافذة. تطبيع العبوات: إصلاح `GR`/`LT` مع نص بعدهما.
- تحديث علامة `outOfStock` عند النقل والشراء (علامة عرض فقط).
- مزامنة sw.js وmanifest وREADME مع الإصدار.

## V20.45 — إصلاح الإلغاء والمرتجعات والطباعة وتوحيد التعريفات

- إلغاء الفاتورة (من الفواتير ومن سجل العميل): تأكيد صريح إذا كان في الفاتورة صنف لم يعد موجوداً في المخزون مع تسجيل ذلك في سجل التعديلات؛ وبقاء حركات البيع الأصلية في سجل الحركات مع إضافة حركة عكسية، فيتطابق صافي الحركات مع المخزون.
- المرتجعات: حد الفاتورة = المباع فيها − المرتجع المربوط بها فقط، مع حد إجمالي للعميل والصنف؛ منع مرتجع بلا مبيع مسجّل أو بفاتورة غير موجودة؛ تسعير المرتجعات القديمة من أقرب بيع للعميل والصنف بدل أول بيع.
- طباعة الفاتورة: تهريب كل النصوص (منع إدخال HTML) وإضافة عمود الخصم والمجموع قبل الخصم وإجمالي الخصم.
- المستودعات: شارة «نافد» وفلترها تعملان، وزر «إخفاء المنتهي» له أثر فعلي (الافتراضي إخفاء النافد كما كان)، ويظهر الرصيد السالب بوسم «عجز».
- تعريف موحد لـ«مخزون منخفض» (أكبر من 0 وحتى 5) في المستودعات والتقارير والتنبيهات؛ و«عدد الأصناف» يعد الأدوية المميزة (اسم+عبوة).
- العملاء: مطابقة موحدة للاسم (تتجاهل الحالة والمسافات وتشكيل الحروف التركية) في الأرصدة والمرتجعات والدفعات وكشف الحساب دون تعديل أي بيانات مخزنة.
- سجل الحركات: تصنيف موحد لكل الأنواع بصرف النظر عن لغة التسجيل (شراء، عجز مخزون، تعديل فاتورة)، وتسجيل عمليات النقل (الفردي والجماعي)، مع عرض النقل القديم من سجل النقل دون تعديل البيانات.
- تجميع الأدوية بقاعدة واحدة (تطبيع GR/GRAM وLT وML) وأقل سعر موجب في كل الشاشات والتصدير؛ تنبيه ⚠️ في لائحة الأسعار عند اختلاف الأسعار بين المستودعات؛ تصحيح نص زر الإخفاء («النافدة»).
- مزامنة sw.js وmanifest وREADME مع الإصدار، وإضافة .nojekyll.
- لا تغيير على أي كمية في المخزون أو بيانات الفواتير والحركات المخزنة عند التحميل أو الترحيل.

## V20.44 — توحيد إدارة الأسعار وتدقيق العبوات

- إعادة إدارة الأسعار إلى صف واحد لكل دواء وعبوة عبر جميع المستودعات؛ تعديل السعر من هذا الصف يطبّق السعر الموحد على سجلات المنتج في كل المستودعات.
- إظهار تنبيه واضح إذا كانت أسعار المنتج مختلفة بين المستودعات قبل توحيدها؛ السعر المعروض افتراضياً هو أقل سعر موجب مسجل، ولا تتغير أسعار الفواتير التاريخية.
- توحيد صيغ العبوات الشائعة عند تجميع قوائم الأسعار، مثل GR/GRAM وLT/LITER وML/MILLILITER، دون تغيير النصوص الأصلية أو معرفات المنتجات أو بيانات المخزون.
- إبقاء الأدوية النافدة ضمن القائمة ما لم يفعّل المستخدم خيار إخفائها، واحتساب الكمية الإجمالية عبر المستودعات.

## V20.43 — إصلاح دمج الأدوية والتراجع الآمن

- منع دمج سجل المخزون مع نفسه عند تطابق معرف المنتج، ومعالجة السجلات بحسب المستودع وتاريخ الصلاحية للحفاظ على دفعات الصلاحية المنفصلة.
- الحفاظ على اسم العبوة والسعر والكمية والتاريخ كما سُجلت في الفواتير والحركات التاريخية؛ يجري تحديث رابط المنتج فقط.
- جعل التراجع عن الدمج مشروطاً بمطابقة بصمة الحالة بعد الدمج، لمنع استرجاع نسخة قديمة فوق عمليات أحدث.
- منع تغيير المستودع من نافذة تعديل الدواء دون تسجيل حركة نقل؛ يجب استخدام وظيفة نقل المخزون.
- تحديث رقم الإصدار إلى 20.43.

## V20.42 — إخفاء الأدوية النافدة من لائحة الأسعار
- تغيير معنى زر الإخفاء ليعني نفاد المخزون (إجمالي الكمية صفر أو أقل) بدلاً من انتهاء الصلاحية.
- احتساب الكمية المجمعة عبر جميع المستودعات؛ يبقى الدواء ظاهراً إذا توفرت منه كمية في أي مستودع.
- جعل تصدير Excel يحترم حالة زر الإخفاء، مع إظهار الأدوية النافدة عند إيقافه.

## V20.41 — إخفاء الأدوية المنتهية وتحسين سجل التعديلات على الهاتف
- إضافة زر في لائحة الأسعار لإخفاء مجموعات الأدوية المنتهية الصلاحية وإظهارها مجدداً. تُخفى المجموعة فقط إذا كانت كل الكميات المتبقية ذات تواريخ انتهاء مسجلة ومنقضية؛ وإذا وُجد مخزون صالح أو تاريخ غير معروف فلا تُخفى المجموعة.
- تطبيق خيار الإخفاء نفسه على تصدير Excel حتى يطابق الملف ما يظهر في القائمة.
- ضبط أحجام قوائم سجل التعديلات المنسدلة وحقول التاريخ لتكون متناسقة على الهاتف.
- إعادة تفعيل تمرير قائمة العمليات عمودياً باللمس داخل مساحة مستقلة، مع تحميل المزيد عند الوصول إلى أسفل القائمة.
- لم تُغيّر سجلات المخزون أو تواريخ الصلاحية أو بيانات الفواتير.

## V20.40 — إصلاح عرض جميع المستودعات وسجل التعديلات على الهاتف
- في شاشة «جميع المنتجات» عند اختيار كل المستودعات، يُعرض كل دواء/عبوة في صف واحد، مع توزيع الكمية حسب المستودع وإجمالي الكمية؛ وتبقى سجلات كل مستودع منفصلة وقابلة للتعديل أو الحذف من الأزرار الخاصة بكل مستودع.
- في عرض الجرد الموحّد «كل المستودعات» تُجمع الكميات حسب الدواء والعبوة في صف واحد مع تفصيل الرصيد في كل مستودع. عند اختيار مستودع محدد يبقى العرض خاصاً به.
- في سجل التعديلات على الهاتف، استُبدل التخطيط الجدولي العريض ببطاقات ثنائية الأعمدة تعرض حقول العملية وقيمها وملاحظاتها دون تمرير أفقي، مع إبقاء تخطيط سطح المكتب كما هو.
- لم تُعدّل بيانات قاعدة المخزون أو الفواتير عند تجهيز هذا الإصدار؛ التجميع للعرض فقط ولا يدمج أو ينقل سجلات المخزون.

## V20.39 — تنظيم القوائم والأسعار والجرد وسجل التعديلات
- ترتيب وعرض المخزون أبجدياً؛ في عرض كل المستودعات يظهر المنتج/العبوة في سطر واحد مع توزيع الكميات حسب المستودع.
- توحيد إدارة الأسعار في صف واحد لكل دواء وعبوة، وتطبيق تعديل السعر على جميع سجلات المستودعات المطابقة.
- تكبير حقل البحث في التاريخ الكامل للدواء وتحسين تخطيطه على الهاتف.
- تحويل سجل التعديلات إلى بطاقات متجاوبة على شاشات الهاتف مع منع التمرير الأفقي.

## BAYDOUN AGRO V20.38 — التاريخ الكامل للدواء
- إضافة تبويب تقارير للبحث عن الدواء الموحد واستعراض التسلسل الزمني للمشتريات والمبيعات والمرتجعات وحركات المخزون والتسويات.
- إظهار الرصيد الحالي لكل مستودع والرصيد المتسلسل بعد كل حركة مسجلة.
- تصدير Excel بثلاث أوراق: ملخص الدواء، المخزون حسب المستودع، والتاريخ الزمني.
- تصدير PDF عبر نافذة الطباعة.
- عدم اختلاق تواريخ للسجلات القديمة التي لا تحتوي على تاريخ موثوق.

## BAYDOUN AGRO V20.37 — توحيد هوية الأدوية والدمج القابل للتراجع

- تعديل الاسم والعبوة يستخدم تطبيعاً للكتابة والمسافات وبعض صيغ العبوات الشائعة (مثل GRAM وGR)، مع بقاء اختلاف المستودع منفصلاً عن هوية المنتج.
- عند تطابق الاسم والعبوة بعد التطبيع، تُوحّد هوية المنتج عبر المستودعات؛ وعند وجود صفين في المستودع نفسه تُجمع كمياتهما دون جمع أرصدة مستودعات مختلفة.
- إضافة أداة «دمج دواء مع دواء آخر» لاختيار سجلين وتحديد الاسم/العبوة اللذين سيبقيان. عند اختلاف الهوية يظهر تأكيد صريح قبل اعتماد الدمج.
- يربط الدمج سجلات البيع والمرتجعات والشراء والحركات والتحويلات والتدقيق بمعرّف المنتج الموحد، مع عدم تعديل أسعار أو كميات أو تواريخ سجلات البيع التاريخية.
- إضافة سجل تراجع محفوظ يتضمن لقطة قبل الدمج للمنتجات والسجلات المرتبطة؛ ويمكن التراجع عن آخر عملية دمج.
- سجل حركات الدواء يجمع الحركات المرتبطة بهوية المنتج الموحدة، بدلاً من الاعتماد على الاسم النصي وحده.

ملاحظة مهمة: تمت مراجعة الصياغة البرمجية وتشغيل فحص JavaScript والتحقق من تطابق رقم الإصدار. لم يتم اختبار الدمج على قاعدة بيانات تشغيلية فعلية أو على جميع أشكال البيانات القديمة؛ يجب تجربة النسخة أولاً على نسخة احتياطية، ومراجعة أرصدة المستودعات وسجلات الفواتير قبل اعتمادها.

## BAYDOUN AGRO V20.36 — السماح بتعديل الفاتورة مع تسجيل عجز المخزون

- عند تعديل فاتورة بيع قديمة وزيادة كمية صنف فوق الرصيد المتاح بعد إعادة كميات الفاتورة الأصلية، لم يعد الحفظ يُرفض تلقائياً.
- قبل الحفظ يظهر تحذير يوضح الصنف والكمية المتاحة والكمية المطلوبة ومقدار العجز، ولا يُنفذ التعديل إلا بعد تأكيد المستخدم.
- بعد التأكيد يُحدّث رصيد المستودع إلى القيمة الفعلية، حتى لو أصبح سالباً، وتُضاف حركة مستقلة بعنوان «تنبيه عجز مخزون» مرتبطة برقم الفاتورة، تتضمن الرصيد النهائي ومقدار العجز. هذه الحركة للتوثيق والتنبيه ولا تخصم المخزون مرة ثانية.
- بقيت آلية التراجع عند فشل الحفظ وسجل التدقيق على تغيّر الكميات كما هي. لم تُغيّر بيانات العملاء أو الفواتير أو الأدوية عند تجهيز هذه النسخة؛ التغيير البرمجي يخص مسار تعديل فاتورة البيع فقط.

ملاحظة الاختبار: يلزم إجراء اختبار تشغيلي على نسخة احتياطية تجريبية، خصوصاً سيناريو زيادة الكمية حتى يصبح المخزون سالباً، ثم مراجعة سجل الحركات والجرد. لم يتم اختبار التطبيق على قاعدة بيانات تشغيلية فعلية.

## BAYDOUN AGRO V20.35 — فواتير الشراء وحسابات العملاء وهوية المنتجات

- فواتير الشراء: إضافة تعديل/حذف على مستوى رقم الفاتورة بالكامل، مع فحص توفر الكميات قبل أي تغيير، ورفض العملية دون تعديل جزئي إذا لم يعد المخزون كافياً لعكس أثر الشراء.
- تعديل فاتورة الشراء يعكس أثر سطورها القديمة ثم يطبق السطور الجديدة، ويسجل حركات وتدقيقاً لعكس الشراء وإعادة إدخاله؛ حذف الفاتورة يخصم كمياتها من المستودعات ويسجل حركة تدقيق.
- حسابات العملاء: إضافة سجل دفعات مستقل محفوظ ضمن النسخ الاحتياطية، مع حساب الرصيد المستحق من فواتير البيع بعد الخصومات والمرتجعات والدفعات.
- سجل العميل يعرض ملخص الفواتير والمرتجعات والمدفوعات والرصيد، مع تسجيل دفعة بتاريخ وطريقة وملاحظات، وإمكانية تصدير كشف حساب Excel بترتيب زمني ورصيد تراكمي.
- عند تغيير اسم العميل تُحدّث روابط الدفعات التاريخية معه؛ ولا تُحذف الدفعات عند حذف بطاقة العميل.
- هوية المنتج: إضافة productId ثابت مشتق من الاسم والعبوة بعد تطبيع Unicode والمسافات وفق قواعد التركية، ومشارك بين سجلات المستودعات المتطابقة تماماً.
- ترحيل تلقائي آمن للبيانات القديمة لإضافة productId إلى المنتجات وسجلات البيع والمرتجعات والشراء، دون دمج سجلات المخزون أو تغيير معرّفاتها أو كمياتها. الاختلافات الإملائية لا تُدمج تلقائياً لتجنب دمج منتجات مختلفة؛ تحتاج مراجعة يدوية قبل أي توحيد.
- رفع schemaVersion إلى 6 مع الحفاظ على التوافق مع النسخ السابقة وإضافة customerPayments إلى ملف الحفظ والنسخ الاحتياطي.

ملاحظة الاختبار: اجتاز الملف فحص صياغة JavaScript وفحص تطابق الإصدار. لم يُجرَ اختبار حي على قاعدة بيانات تشغيلية؛ يلزم اختبار دورة شراء وتعديل وحذف وحساب عميل على نسخة بيانات تجريبية قبل اعتماد النسخة على البيانات الفعلية.

## BAYDOUN AGRO V20.34 — تدعيم منطق المخزون والفواتير والحفظ

- تشديد التحقق من الكميات: رفض السالب والكسور والنصوص بدلاً من حذف الرموز وتحويل القيمة بصمت. دعم الأرقام العربية والهندية.
- تحسين قراءة الأسعار العشرية بالفاصلة أو النقطة ورفض الصيغ غير الصحيحة.
- منع تجاوز مخزون المستودع عند تكرار المنتج في أكثر من سطر داخل الفاتورة عبر تجميع الطلب حسب معرّف المنتج قبل الخصم.
- تشديد النقل بين المستودعات والتحقق من انتماء المنتج للمستودع المصدر وصحة المستودع الهدف.
- منع تكرار رقم فاتورة البيع ورقم فاتورة الشراء.
- منع إلغاء/حذف/تعديل فاتورة مرتبطة بمرتجعات مسجلة برقمها إلى حين معالجة المرتجعات، لتجنب تضخيم المخزون أو فساد الحسابات.
- عند إدخال رقم فاتورة في المرتجع، أصبح حد المرتجع محسوباً على تلك الفاتورة، مع احتساب المرتجعات السابقة المرتبطة بها.
- حفظ IndexedDB أصبح يحتفظ باللقطة الرئيسية السابقة كنسخة احتياطية قبل استبدالها، ويحدّث بيانات آخر حفظ في كل مرة.
- حفظ LocalStorage يجري في كل عملية حفظ كطبقة استرداد، ولا يُعلَن نجاح الحفظ إلا بعد تأكيد IndexedDB.
- تصحيح مفتاح مقارنة تاريخ النسخة الاحتياطية ليستخدم مفتاح التخزين الحالي مع دعم المفتاح القديم كخيار توافق.

ملاحظة الاختبار: اجتازت الملفات فحص الصياغة البرمجية واختبارات وحدات المنطق المضافة. يلزم اختبار تشغيلي على نسخة بيانات تجريبية قبل اعتمادها على قاعدة البيانات الفعلية.

## V20.33 — حذف الفواتير المحددة من سجل العميل
- إضافة مربعات تحديد لكل فاتورة داخل نافذة سجل العميل، مع خيار تحديد الكل.
- إضافة زر لحذف فاتورة واحدة أو عدة فواتير محددة بعد رسالة تأكيد تعرض أرقام الفواتير.
- عند الحذف تُعاد كميات الأصناف إلى سجلات المستودعات الأصلية حسب الدواء والعبوة والمستودع، وتُسجل عملية إعادة المخزون في الحركات والتدقيق.
- إزالة سجلات البيع وتعديلات الفاتورة المرتبطة بالفواتير المحذوفة، مع إبقاء العميل وبياناته وبقية فواتيره وسجلات المرتجعات دون تغيير.
- تحديث إحصاءات العميل وسجل الفواتير بعد الحذف، مع دعم العربية والتركية.

## V20.32 — إصلاح ترتيب قائمة جميع المستودعات ومحرر الكميات
- إصلاح سبب ظهور الأدوية المضافة أو المعدلة في نهاية قائمة «جميع المستودعات»: كانت القائمة تعرض ترتيب قاعدة البيانات دون فرز فعلي.
- فرز قائمة جميع المستودعات بعد تطبيق البحث وفلاتر المستودع وحالة المخزون، باستخدام معيار الترتيب الموحد (اسم الدواء ثم العبوة ثم المستودع ثم المعرّف).
- فرز الأدوية داخل كل مجموعة مستودع في نافذة تعديل الكميات عند اختيار جميع المستودعات.
- يستمر الترتيب تلقائياً بعد إعادة فتح القائمة أو البحث أو تحميل الدفعات التالية، دون تغيير ترتيب السجلات المخزنة أو بياناتها.
- لا تغيير على الكميات أو الأسعار أو المعرّفات أو الفواتير أو سجل الحركات.

## V20.31 — توحيد الترتيب الأبجدي في جرد المستودعات والتصدير
- استخدام دالة الترتيب الأبجدي نفسها في عرض المستودعات وملفات Excel وPDF.
- ترتيب الأدوية حسب الاسم التركي/اللاتيني، مع دعم الأسماء العربية، بغض النظر عن لغة واجهة التطبيق.
- عند تطابق اسم الدواء، يتم الترتيب حسب العبوة، ثم المستودع ومعرّف السجل لضمان ثبات الترتيب.
- تطبيق المعيار الموحد أيضاً على الجرد الكامل، والتقرير المطبوع، والتقرير المجمع، وقائمة الأدوية المنتهية.
- لا تغيير على سجلات المخزون أو الكميات أو الأسعار أو الفواتير.

## V20.30 — إصلاح الترتيب الأبجدي في عرض المستودعات
- فرز أسماء الأدوية في كل مستودع وفق الأبجدية التركية/اللاتينية، بغض النظر عن لغة واجهة التطبيق؛ كانت المقارنة السابقة تستخدم الأبجدية العربية عند اختيار الواجهة العربية، فلا تعطي ترتيباً صحيحاً للأسماء التركية.
- تطبيق معيار الفرز نفسه في قائمة إدارة المنتجات، مع ترتيب ثانوي حسب العبوة ثم معرّف السجل عند التطابق.
- يعاد بناء القائمة وفرزها عند فتح/تحديث عرض المستودع، لذلك تظهر الأدوية الجديدة في موضعها الأبجدي دون تغيير ترتيب أو بيانات السجلات المخزنة.
- لا تغيير على الكميات أو الأسعار أو المعرّفات أو الفواتير أو بنية البيانات.

## V20.29 — دمج الأدوية المتطابقة في لائحة الأسعار
- تجميع سجلات الدواء نفسه والعبوة نفسها في صف واحد حتى لو كانت الكميات موزعة على أكثر من مستودع.
- توحيد المسافات وحالة الأحرف واختلافات I/İ/ı الشائعة في الأسماء عند التجميع، دون تغيير الاسم أو بيانات السجل الأصلي.
- جمع كميات المستودع الواحد في شارة واحدة، وعرض مجموع الكميات والقيمة الإجمالية.
- تطبيق التجميع نفسه على ملف Excel المُصدّر.
- التجميع للعرض والتصدير فقط؛ لا دمج لسجلات المخزون ولا تغيير للمعرّفات أو الفواتير أو الأسعار المخزنة.

## V20.28 — ترتيب أبجدي موحّد للأدوية والعملاء
- توحيد فرز الأسماء في قوائم المستودعات ولائحة الأسعار وسجل العملاء وفق لغة الواجهة الحالية (العربية أو التركية).
- تطبيق الترتيب فور إعادة رسم القوائم، لذلك تظهر الأدوية والعملاء الجدد في مواضعهم الأبجدية الصحيحة تلقائياً.
- إضافة ترتيب ثانوي حسب حجم العبوة عند تطابق اسم الدواء، دون تغيير ترتيب البيانات المخزنة أو بيانات الفواتير والمخزون.
- تطبيق الترتيب نفسه على قائمة إدارة المنتجات لضمان اتساق عرض الأدوية.
- تحديث رقم الإصدار وذاكرة Service Worker؛ لم تتغير بنية البيانات.

## V20.27 — فتح سجل الدواء من جميع الفواتير والحركات
- جعل أسماء الأدوية قابلة للضغط داخل فواتير سجل العميل وتفاصيل فواتير البيع المجمعة في سجل الحركات.
- إضافة الرابط نفسه إلى أسماء الأدوية في تفاصيل تعديلات الفواتير وسجلات المرتجعات داخل سجل العميل.
- الضغط على اسم الدواء يفتح نافذة سجل حركاته الكاملة باستخدام الوظيفة الحالية، دون تغيير بيانات المخزون أو الفواتير.
- تحديث رقم الإصدار وذاكرة Service Worker؛ لم تتغير بنية البيانات.

## V20.26 — Roomier splash / launcher icon
- Regenerated the maskable icons (192/512) with the logo at ~31% of the canvas on pure white, so Android's rounded splash/launcher mask no longer crops the wordmark or tagline and the logo sits comfortably in the centre.
- Revision b: all icons (any/maskable/apple-touch) enlarged to a medium size (46–50% of canvas) so the logo is readable on the launcher and startup screen without being cropped. Manifest icon URLs carry ?v=20.26b.
- Updated APP_VERSION and service-worker cache to 20.26. Data structures unchanged.

## V20.25 — Logo fix for local/Android opening
- Fixed the broken logo images (header, home banner, side menu, About page) that appeared when the app was opened locally (content:// / file://), where external files do not load.
- The optimized 700×700 WebP logo is now embedded once inside index.html (single copy, ~40KB) and applied to every logo location; favicons/apple-touch icon are embedded too.
- Updated APP_VERSION and service-worker cache to 20.25. Data structures and backups unchanged.

## V20.24 — External optimized logo assets
- Removed three large Base64 copies of the same logo from index.html and replaced them with one local WebP asset (master-logo.webp).
- Optimized the logo to 700×700 WebP and added it to the service-worker precache for offline use.
- Updated the service-worker cache version and APP_VERSION to 20.24.
- Kept app data structures and customer, invoice, stock, and backup logic unchanged.

## V20.23 — Splash icon safe-area adjustment
- Reduced the logo scale inside all app icon assets and added generous white padding.
- Updated maskable icons with a wider safe area so the full BAYDOUN wordmark, AGRO SİSTEM line, and tagline remain visible inside Android's rounded icon/splash mask.
- Updated app and service-worker cache version to 20.23. No business data structures were changed.

## V20.22 — إصلاح ظهور الشعار في فتح Android المحلي
- تضمين صورة الشعار الرسمية داخل HTML بصيغة data URI حتى تظهر عند فتح التطبيق من مسار Android content:// دون الاعتماد على تحميل ملفات الصور المجاورة.
- إعادة إنشاء أيقونات PWA وfavicon بمصدر الصورة الرسمية نفسها وبأحجامها المطلوبة.
- رفع الإصدار وتحديث اسم ذاكرة Service Worker المؤقتة لإجبار النسخة المستضافة على جلب الملفات الجديدة.
- لم يتم تعديل بيانات العملاء أو الفواتير أو المخزون.

## BAYDOUN AGRO V20.21 — Replace all app icons with approved master logo
- Replaced every bundled PWA/app icon (512, 192, maskable, Apple touch, and favicons) with the exact logo image supplied by the owner.
- Updated the sidebar brand label and image alternative text to BAYDOUN AGRO.
- Kept the existing app title, owner name, manifest identity, and data structures unchanged.
- Bumped APP_VERSION to 20.21 so the updated icon assets are refreshed by the service worker.

## BAYDOUN AGRO V20.20 — Brand identity correction
- Updated the visible app name throughout the interface to BAYDOUN AGRO.
- Updated the company owner name to MAHMOUD BAYDOUN.
- Replaced the embedded legacy BEYDUN logo in the app header with the new BAYDOUN logo asset.
- Updated PWA manifest name/short name and service-worker cache namespace.
- Preserved existing customer, invoice, medicine, inventory, and backup data structures.

## V20.19 — About name and version verification fix
- Corrected the manager name on the About page to the requested exact spelling: MAHMOUD BİDOUN.
- Updated APP_VERSION to 20.19 so the in-app version reflects this release.
- Fixed verify-version.js so it accepts the actual changelog heading format used by this project (for example, `## V20.19`) as well as the older `BEYDUN AGRO V...` format.
- No customer, invoice, medicine, stock, or backup data structures were changed. Cloud integration was not added.

## V20.18 — Dashboard cleanup and expanded invoice rows fix
- Removed the "Stock alerts" panel (unpriced-items list) from the dashboard; "Recent movements" now uses the full width. The bell alerts center and the price-management unpriced filter are unchanged.
- Fixed clipped content when expanding a customer invoice in the movement log: the details table was forced to 500px wide and its location column fell off-screen on phones. It now fits the screen at 360/390/412px in Arabic and Turkish.
- The location column in expanded invoices now shows only the warehouse (the customer is already in the row header), which makes rows shorter and easier to read.
- No stock, invoice, customer, or backup data format was changed.
- Tested in headless Chromium: all pages in two languages at three phone widths, about 1,400 randomized create/edit/cancel operations (no stock-invariant violations), backup round-trip, reload persistence. Excel export, printing, PWA install and real iOS/Android devices were not tested.

## V20.17 — Aggregated invoice edit log and mobile layout fixes
- Each invoice now keeps ONE aggregated edit record that accumulates every edit instead of replacing the previous one. Changes are grouped by edit number and date; "before" values (customer, date, region, notes, season) come from the first edit, "after" values from the latest.
- Older single-edit records (V20.13/V20.14) merge automatically: their existing changes become edit 1 and the next save becomes edit 2.
- The record header shows the total number of changes and edits (for example "5 changes · 3 edits"), in Arabic and Turkish.
- Dashboard "Recent movements" table now fits the card on phones (fixed column widths, no hidden type/quantity columns).
- About page: large statistic values (such as stock value) no longer clip; the system label now follows APP_VERSION instead of the fixed "v4.0".
- Grouped movement-log rows (invoice summaries and edit records) stay inside the screen width on phones, so the date is no longer cut off.
- No stock, invoice, customer, or backup data format was changed; existing backups load unchanged.
- Tested in headless Chromium: 24 pages x 2 languages x 2 phone widths with no overflow or JS errors, about 1,400 randomized create/edit/cancel operations with no stock-invariant violations, backup round-trip, reload persistence, and forced-failure rollback. Excel export, printing, PWA install and real iOS/Android devices were not tested.

## V20.16 — Dashboard and About page mobile fixes
- Fixed dashboard warehouse-distribution cards overflowing the phone viewport; cards now wrap into a responsive two-column layout (one column on very narrow screens).
- Prevented About-page statistic and feature cards from being clipped and constrained their contents on mobile.
- Updated the manager display name to MAHMUD BİDOUN.
- Forced the contact phone number to render left-to-right in Arabic and Turkish layouts while preserving its tap-to-call link.
- Synchronized the in-app APP_VERSION with this release number.

## V20.15 — Mobile UI clarity and responsive layout
- Increased contrast and touch target size for the invoice “Add row” button on its dark toolbar.
- Reflowed movement-log search, filter, and Excel controls on phones so none are pushed off-screen.
- Fixed the price-management unpriced filter button: removed the literal JavaScript template expression and connected the label to the Arabic/Turkish translation key.
- Reflowed price-management actions into a two-column mobile toolbar with readable button contrast.
- Changed customer statistics from four narrow columns to a two-by-two grid on phones; constrained card contents to prevent clipping.
- Added mobile bottom spacing so the customer list and remaining page content can scroll above the fixed bottom navigation.
- No customer, invoice, stock, or backup data was modified.
- JavaScript syntax and ZIP integrity checks passed; a full interactive browser/device test was not available.

## V20.14 — Invoice edit integrity and movement-log fixes
- Prevented empty reference units from being rewritten as “—” on unchanged saves.
- No-op invoice saves now create no movement/edit record and do not touch stock.
- Invoice metadata changes (customer, region, date, notes, season) are recorded.
- Edit comparison is row-based, preserving duplicate-product rows and detecting second-row price changes.
- Missing legacy stock items no longer block metadata-only invoice edits; changing their product/quantity/warehouse is still rejected safely.
- Added/removed/renamed products and warehouse changes are described in the edit log.
- New customer names are added to the customer register.
- Blank drug names now produce validation errors.
- Edit entries are excluded from OUT filtering and dashboard stock movement summaries.
- Movement Excel export renders edit notes as readable text instead of raw JSON.
- Cancelling an invoice also removes its invoice-edit summary.
- Added narrow-screen layout rules for the before/after column.

## 🏷️ BEYDUN AGRO V20.13 — 8 November 2026
### سجل واضح لتعديلات الفواتير بدلاً من أسطر استرجاع المخزون المتكررة
- عند تعديل فاتورة، لا تُضاف حركات RestoreInv منفصلة لكل دواء؛ يُعاد المخزون داخلياً دون تشويش سجل الحركات.
- يُضاف سجل تعديل واحد مرتبط برقم الفاتورة والزبون، ويظهر كسطر قابل للفتح داخل جدول سجل الحركات.
- تعرض القائمة المنسدلة الفروقات لكل دواء: الكمية قبل/بعد، السعر قبل/بعد، الخصم، والأصناف المضافة أو المحذوفة.
- إذا تغيّر اسم الزبون، يظهر اسم الزبون السابق والجديد.
- أسطر RestoreInv القديمة الخاصة بالفواتير التي ما زالت موجودة تُخفى من سجل الحركات؛ استرجاعات الفواتير الملغاة تبقى ظاهرة.
- تبقى بيانات الفواتير والمخزون وسجلات المبيعات محفوظة؛ أضيف سجل التعديل ضمن movements المحفوظة أصلاً.
- تم فحص صياغة JavaScript، واختبار حساب الفروقات بأمثلة كمية وسعر؛ لم يتوفر اختبار متصفح فعلي شامل.

## 🏷️ BEYDUN AGRO V20.12 — 8 November 2026
### تجميع الفاتورة في قائمة منسدلة داخل جدول سجل الحركات
- تجميع حركات إخراج الأدوية التابعة للفاتورة الواحدة في صف واحد داخل الجدول، باستخدام قائمة منسدلة قابلة للفتح والإغلاق؛ دون بطاقات.
- عند فتح الصف تظهر تفاصيل الأدوية والكميات والمواقع، مع بقاء كل فاتورة مستقلة عن الأخرى.
- ترتيب الأدوية داخل القائمة يعتمد على ترتيب سطور الفاتورة في سجل المبيعات، وليس ترتيباً عكسياً أو ترتيب تاريخ الحركة.
- تبقى حركات الإدخال والنقل والمرتجعات وغيرها كسطور مستقلة.
- البحث والفلاتر والتحميل على دفعات تعمل على مستوى الفاتورة؛ البحث باسم دواء يعرض الفاتورة المطابقة كاملة عند فتحها.
- لم يتم تعديل بيانات المخزون أو المبيعات؛ التغيير في طريقة عرض سجل الحركات فقط.
- فحص صياغة JavaScript واختبار تجميعي محلي بفاتورة تجريبية يؤكد ترتيب الأدوية ووجود القائمة المنسدلة؛ لم يتوفر اختبار متصفح فعلي شامل.

## 🏷️ BEYDUN AGRO V20.10 — 8 November 2026
### تجميع مبيعات الفاتورة وتحسين ترتيب سجل الحركات
- تجميع جميع حركات إخراج الأدوية التابعة لرقم الفاتورة والعميل والتاريخ في سطر واحد قابل للفتح والإغلاق داخل سجل الحركات.
- عند فتح الفاتورة تظهر الأدوية وكمياتها بالترتيب نفسه الذي أُدخلت به في الفاتورة، بدلاً من عرض آخر دواء أولاً.
- يبقى البحث والفلاتر والتصفح على دفعات متاحاً، وتظل حركات الإدخال والنقل والمرتجعات ظاهرة كسجلات مستقلة.
- لم يتم تعديل بيانات المخزون أو سجلات المبيعات؛ التغيير خاص بطريقة عرض سجل الحركات.
- فحص صياغة JavaScript وبنية ZIP، واختبار تجميع فاتورة تجريبية وترتيب أسطرها؛ لم يتوفر اختبار متصفح فعلي كامل.

## 🏷️ BEYDUN AGRO V20.9 — 7 November 2026
### إصلاحات دقة المخزون وتعديل الفواتير والنسخ الاحتياطي
- منع اختيار صنف مطابق بالاسم والعبوة من مستودع مختلف عند عدم وجوده في المستودع المحدد؛ أصبح تطابق الصنف صارماً بحسب الاسم والعبوة والمستودع.
- تطبيق نفس منع الانتقال بين المستودعات عند اختيار الصنف في نموذج الفاتورة.
- إضافة حقلي الموسم الزراعي وملاحظات الفاتورة إلى نافذة تعديل الفاتورة، وحفظ القيم المعدلة بدلاً من الاحتفاظ بالملاحظات/الموسم القديمين دون قراءة المدخلات.
- جعل الموسم المحفوظ في تعديل الفاتورة يساوي اختيار المستخدم، أو الموسم المحسوب من تاريخ الفاتورة عند عدم اختيار موسم.
- منع تنزيل نسخة احتياطية ثانية تلقائياً بعد نجاح تنزيل Blob؛ يبقى مسار data URI احتياطياً عند فشل إنشاء Blob.
- إصلاح جذر حزمة ZIP بحيث تكون ملفات التطبيق مباشرة في جذر الأرشيف.
- فحص JavaScript syntax وفحص سلامة ZIP وبنية الحزمة؛ لم يتوفر اختبار شامل عبر متصفح فعلي في بيئة التنفيذ.

## 🏷️ BEYDUN AGRO V20.8 — 7 November 2026
### إزالة حقول تصنيف المحاصيل والاعتماد على ملاحظات الفاتورة
- إزالة قائمة المحصول من نموذج الفاتورة؛ يكتب المستخدم نوع المحصول أو الغرض في حقل ملاحظات الفاتورة الموجود أصلاً.
- إزالة فلتر المحصول من حاسبة الجرعات والإبقاء على فلتر الموسم.
- إزالة حقل المحصول وفلتره وعموده من صفحة وقت العلاج؛ الإبقاء على سبب الرش ونوع الاستخدام وتاريخ الرش وفترة الإعادة والمساحة.
- حفظ ملاحظات الفاتورة مع كل بند مبيعات مرتبط بالفاتورة، والحفاظ عليها عند تعديل الفاتورة.
- الإبقاء على بيانات المحاصيل القديمة داخل النسخ الاحتياطية دون حذفها أو تعديلها، لكنها لم تعد مطلوبة في الواجهة أو الحسابات.
- الإبقاء على اختيار الموسم الزراعي والفلاتر الموسمية كما هي.
- فحص صياغة JavaScript وملفات الحزمة بعد التعديل.

## 🏷️ BEYDUN AGRO V20.7 — 7 November 2026
### ربط الفواتير بوقت العلاج وحاسبة الجرعات وأنواع الأدوية + تحسين الجوال
- ربط كل بند فاتورة بتاريخ الفاتورة والعميل ومساحة أرضه المسجلة؛ تُستخدم المساحة تلقائياً كمساحة مرجعية في سجل وقت العلاج عند عدم إدخال مساحة مخصصة للبند.
- ربط بنود الفواتير بتصنيف الدواء والمادة الفعالة وفئة الخطورة الموجودة في قاعدة أنواع الأدوية، وبمرجع الجرعة المسجل للدواء إن وجد.
- حفظ مراجع الاستخدام المدخلة في الفاتورة تلقائياً داخل سجل جرعات الدواء مع رقم الفاتورة وتاريخها والعميل ومساحته، دون استبدال الجرعة المرجعية الأصلية.
- إظهار الفواتير المصنفة أو المرتبطة بمرجع جرعة في صفحة وقت العلاج تلقائياً. تاريخ الفاتورة هو تاريخ الاستخدام الافتراضي؛ لا يتم اختراع فترة إعادة أو جرعة غير مدخلة.
- ربط الحسابات التاريخية بكمية المبيع ومساحة العميل المسجلة وقت الفاتورة، وعرضها كمؤشر استهلاك تاريخي لكل دونم، وليس كتوصية جرعة زراعية.
- ترحيل سجلات الفواتير القديمة عند فتح صفحة وقت العلاج بقدر ما تسمح به بيانات العميل وتصنيف الدواء ومرجع الجرعة المتاح.
- تحسين عرض حاسبة الجرعات وأنواع الأدوية ووقت العلاج على الهاتف: تكديس الأعمدة، تكبير الحقول، وتحسين التمرير الأفقي للجداول.
- فحص JavaScript syntax، وفحص ملف ZIP، واختبار وحدات ربط مساحة العميل/تاريخ الفاتورة/تصنيف الدواء/مرجع الجرعة وحفظ مرجع الفاتورة بنجاح. لم يُنفذ اختبار شامل لكل تفاعلات التطبيق أو اختبار مرئي على جهاز المستخدم.

## 🏷️ BEYDUN AGRO V20.5 — 5 November 2026
### Turkish translation fixes and customer invoice simplification
- Translated the app-management navigation item and both app-management section headings through the shared Arabic/Turkish language catalog.
- Completed Turkish labels and placeholders in the customer form, including national ID, land area, and notes fields; applied the same translations during normal language switching and initial app loading.
- Removed the discount / İndirim column and input from the new customer invoice entry table. New invoices continue to calculate normally with no discount field; existing historical sales and their saved discount values are preserved.
- Removed the discount column from the customer-invoice Excel export while retaining discount information in sales-history reports where it is part of historical records.
- Preserved the existing embedded application data and all inventory, warehouse, customer, sales, return, and audit records.
- JavaScript syntax validation passed. Visual testing on the user's phone remains necessary.

## V20.4 — 5 November 2026
### Customer invoice and returns page layout
- Removed the discount/İndirim column from the printable customer invoice table. Discount calculations remain intact in invoice totals; this is a display-only removal.
- Reworked the returns page into a responsive layout: two panels on wider screens and vertically stacked panels on phones.
- Made return form fields full-width and vertically arranged on mobile to prevent overlap.
- Kept the returns log in a horizontally scrollable table container on narrow screens so columns do not collide.
- JavaScript syntax validation is required; visual behavior should be checked on the user's device.

## V19.5 — 4 November 2026
### Automatic pricing for historical invoices
- On startup, after the saved database and warehouse data are loaded, the app checks historical sales rows for a missing or zero price.
- If the matching product (name, package, and preferred warehouse, with existing fallback matching) has a current price greater than zero, that current price is copied into the historical invoice row.
- Existing non-zero historical prices are never overwritten. Rows with no matching product or no current price remain unchanged.
- Updated rows are saved through the existing persistence layer, so invoice totals and customer purchase summaries recalculate from the updated sales records.
- JavaScript syntax validation passed. Runtime behavior still needs confirmation with the user's actual saved data.

## V19.1 — 29 September 2026
### PDF pagination — rebuilt from V17
- **Base version is BEYDUN AGRO V17 — Translation Fixed**, the last version confirmed to load data correctly before the later technical changes.
- Re-applied only the warehouse inventory PDF pagination improvement requested by the user.
- Warehouse sections can now use remaining page space instead of forcing large blank areas.
- Table headers repeat when a table continues onto a new page.
- Individual rows are kept intact.
- Print margins and row spacing were reduced to fit more inventory rows per page.
- No changes were made to inventory quantities, prices, warehouses, sales, movements, returns, translation logic, backup logic, or application data.
- Service-worker cache version was advanced only to ensure the rebuilt application shell is loaded.

## V17 — 29 September 2026
### Arabic / Turkish translation audit
- Audited the language switching behavior across the application.
- Added a complete fallback pass that translates exact UI strings from the Arabic/Turkish translation catalog even when they are rendered outside `[data-key]`.
- Added missing common UI/category labels that were hard-coded outside the main translation catalog.
- Arabic mode keeps **drug names, packaging/unit text, and prices unchanged** as requested.
- Turkish mode translates the UI to Turkish while preserving **drug names, packaging/unit text, and prices**.
- Warehouse names continue to use their language-specific Arabic/Turkish fields.
- Added translation handling for placeholders, titles, and aria-labels when their values are part of the UI translation catalog.
- No inventory quantities, prices, drug names, packages, movements, sales, returns, audit records, or warehouse stock data were changed by this translation fix.

## V16 — 29 September 2026
### Warehouse control and unpriced medicines
- Enhanced **إدارة المستودعات / Depo Yönetimi** so every warehouse has a delete control.
- A warehouse can only be deleted when it contains no products; the application blocks deletion of a non-empty warehouse to protect stock data.
- The application also prevents deleting the final remaining warehouse.
- Added an **الأدوية غير المسعرة / Fiyatsız İlaçlar** filter in **إدارة الأسعار / Fiyat Yönetimi**.
- When enabled, the price page shows only products whose price is zero or empty, so they can be edited directly.
- The unpriced filter respects the V15 zero-stock visibility rule: zero-stock products remain hidden from normal price lists and searches.
- No stock quantities, movements, sales, returns, audit logs, or historical records were changed by this update.

## V15 — 29 September 2026
### Zero-stock visibility rule
- Zero-stock products (`qty = 0`) are now hidden from normal product lists and product searches throughout the application.
- This applies to inventory/warehouse lists, the all-products list, price/product lists, reports/product selection lists, dose/medicine selection lists, purchase product selectors, and other normal product pickers/searches.
- The dedicated **الأدوية المنتهية / Tükenen İlaçlar** list remains the exception and continues to show all `qty = 0` products.
- Historical records such as sales, movements, audit logs, returns, and other transaction history are not deleted or altered by this visibility rule.
- No stock quantities were changed.

# BEYDUN AGRO — CHANGELOG

## V14 — 29 September 2026
### Documentation / Release consolidation
- Consolidated the change history from the V7 baseline through V14.
- Documented the product-name, package/unit, price, and classification synchronization work.
- Documented the inventory-safety requirement: stock quantities, warehouse assignments, and historical transaction records were preserved during the synchronization work.
- Documented the Excel-based `HASTALIK-ZARARLI` classification synchronization.
- Recorded the five products for which no reliable `HASTALIK-ZARARLI` match was found and therefore no classification was guessed:
  - BOROPLUS
  - EFA LEAF
  - GAXY
  - SOL FERT — 1 LT
  - SOL FERT — 5 LT

## V13 — 29 September 2026
### HASTALIK-ZARARLI synchronization
- Synchronized the application's medicine-type/classification data with the `HASTALIK-ZARARLI` column in the Excel reference file `2027 SATIŞ FİYAT LİSTESİ.xlsx`.
- Matched 210 of 215 inventory/product records to a reliable Excel classification.
- Preserved the existing internal classification data as a compatibility layer rather than deleting it.
- Did not alter stock quantities, warehouse assignments, prices, or historical movement records as part of the classification update.
- Left five records without a guessed classification because no reliable Excel match was established:
  - BOROPLUS
  - EFA LEAF
  - GAXY
  - SOL FERT — 1 LT
  - SOL FERT — 5 LT

## V12 — 29 September 2026
### Selected package/unit corrections
Applied only the seven explicitly requested package/unit changes:
1. COCOLY: 20 KG → 25 KG
2. CARLOS: 1 KG → 2.5 KG
3. FASCINATE: 1 LT → 1 KG
4. ODEON: 1 KG → 800 GR
5. VITASEVE: 10 LT → 10 KG
6. ANTHOLOGY: PAKET → 600 GR
7. DEFENTOX: 0.25 ML → 250 ML

- No stock quantities were changed.
- No additional package/unit changes were applied beyond the seven requested changes.

## V11 — 29 September 2026
### Excel-based product name/package synchronization
- Updated product names to follow the names in the 2027 Excel price list.
- Updated package/unit descriptions while taking package size into account.
- Examples included:
  - AXLERON 250 ML → AXLERON 200 CC
  - COCOLY 20 KG → COCOLY 25 KG
  - CARLOS 1 KG → CARLOS 2.5 KG
  - ODEON 1 KG → ODEON 50 WP 800 GR
  - DEFENTOX 0.25 ML → DEFENTOX 250 ML
- Preserved inventory quantities during the name/package synchronization.
- The Excel list was used as the naming/package reference.

## V10 — 29 September 2026
### Price correction
- Corrected ANTHOLOGY price from 2,250 to 3,500 based on the 2027 Excel price list.
- Added update handling so previously stored data could receive the corrected price.
- No inventory quantity change was intended by this correction.

## V9 — 29 September 2026
### 2027 product-name alignment
- Updated product names to align with the 2027 Excel price list.
- The source changelog recorded 127 product-name changes and 74 already-matching names.
- Package values were intended to remain unchanged in that release.

## V8 — 29 September 2026
### 2026–2027 price update
- Updated sales prices for the 2026–2027 season according to the application's release history.

## V7 — baseline
- Baseline version used for the detailed V7 → later-version inventory comparison.
- Later synchronization work was designed to preserve stock quantities and historical operational records while updating descriptive/reference data.


## V19.6
- Added a per-line warehouse selector to the historical invoice editor. Selected warehouse is saved with the edited invoice line and drives stock lookup/deduction.

## V19.7 — إصلاح تعديل العملاء الضيوف
- عند تعديل عميل ظاهر في سجل العملاء لكنه غير مسجل ببطاقة عميل، يتم ربط بياناته الجديدة بسجلات مبيعاته ومرتجعاته السابقة.
- عند تغيير الاسم، يتم تحديث اسم العميل في الحركات التاريخية بدلاً من فصلها عن العميل.
- يبقى مسار تعديل العملاء المسجلين كما هو.

## V19.8 — ترتيب العملاء وتحديث مؤشرات الجرعات
- أصبح سجل العملاء مرتباً أبجدياً حسب الاسم بدلاً من ترتيب إجمالي المشتريات.
- بعد حفظ تعديل مساحة الدونم، يتم تحديث مؤشرات الاستهلاك التاريخي لكل دونم فوراً، وإعادة حساب الحاسبة إذا كانت صفحة الجرعات مفتوحة.
- لم يتم تغيير الجرعات الأساسية المحفوظة للأدوية؛ المؤشرات التاريخية تبقى بيانات استهلاك وليست توصية جرعة زراعية.

## V19.9 — تحسين واجهة تعديل الفاتورة على الهاتف
- تكبير حقل اختيار الدواء وجعله بعرض كامل السطر.
- ترتيب الكمية والسعر والخصم والحذف في صف مستقل وواضح.
- تكبير حقول الإدخال واختيار المستودع وتحسين المسافات والبطاقات.
- جعل حقول العميل والمنطقة والتاريخ ورقم الفاتورة عمودية على الشاشات الضيقة.
- إزالة التمرير الداخلي المحدود لقائمة الأصناف لتسهيل استخدام الصفحة.


## V20.0 – إدارة التطبيق وترتيب القوائم
- نقل فئة المبيعات لتظهر أعلى فئة العمليات في القائمة الجانبية.
- إضافة صفحة إدارة التطبيق قبل النسخة الاحتياطية.
- إعداد وضع عرض الجوال/الحاسوب وحجم الخط.
- إضافة وضع سحب وإفلات لترتيب أزرار القائمة وحفظ الترتيب محلياً.

## V20.1 — ترتيب سجل الحركات حسب تاريخ العملية
- أصبح سجل الحركات يعرض الأحدث حسب تاريخ الحركة نفسه، وليس حسب ترتيب إدخالها في النظام.
- إدخال حركة بتاريخ سابق لن يجعلها تظهر قبل الحركات ذات التاريخ الأحدث.
- سجل التعديلات لم يتغير؛ يبقى مرتّباً حسب وقت تسجيل التعديل لمعرفة متى نُفذت العملية فعلياً.

## V20.2 – إزالة زر عرض سطح المكتب ومراجعة الترجمة
- إزالة زر عرض سطح المكتب العائم من واجهة الجوال؛ يبقى اختيار وضع العرض ضمن إدارة التطبيق.
- إعادة تطبيق قاموس الترجمة العربية/التركية بعد إعادة رسم الصفحة لتقليل بقاء النصوص الثابتة بلغة سابقة.
- توسيع قاموس النصوص الثابتة لإعدادات العرض وحجم الخط.
- لم تتم ترجمة أسماء المنتجات أو العملاء أو بيانات المستخدم المدخلة.

## V20.3 — مراجعة استكمال الترجمة العربية والتركية
- إضافة ترجمات ثنائية الاتجاه لعناوين وإعدادات إدارة التطبيق وخيارات وضع العرض وحجم الخط وترتيب الأزرار.
- استكمال ترجمة عناوين وحقول البحث في صفحة أنواع الأدوية والتراكيب، بما فيها خيارات القوائم المنسدلة.
- إضافة ترجمات للحقول والعبارات الثابتة التي ظهرت بالعربية أثناء اختيار التركية والعكس.
- لم تتم ترجمة أسماء العملاء أو الأدوية أو البيانات التي يدخلها المستخدم.


## V20.7 — المحاصيل والمواسم الزراعية
- إضافة قائمة محاصيل تشمل الثوم والزيتون والفستق الحلبي والباذنجان والفلفل والقطن ومحاصيل أخرى في الفاتورة وحاسبة الجرعات.
- إضافة اختيار الموسم الزراعي للفاتورة، مع اقتراح تلقائي وفق التاريخ (سبتمبر–يونيو) وإمكانية التغيير اليدوي.
- حفظ الموسم والمحصول مع بنود المبيعات، والحفاظ على بيانات الموسم عند تعديل الفاتورة.
- إضافة فلاتر الموسم والمحصول لمؤشرات المبيعات التاريخية لكل دواء، وفلاتر الموسم لصفحة وقت العلاج.
- مؤشرات المبيعات تبقى بيانات بيع تاريخية وليست جرعات زراعية معتمدة.


## V20.11 — ترتيب الأدوية في سجل الحركات
- إلغاء تجميع/طيّ فواتير البيع في سجل الحركات؛ بقي عرض السطور في الجدول المعتاد.
- الحفاظ على ترتيب الأدوية داخل كل فاتورة كما أُدخلت في الفاتورة الأصلية.
- استمرار عرض أحدث التواريخ أولاً، مع ثبات ترتيب السجلات داخل التاريخ نفسه.
- الحفاظ على البحث والتصفية والتحميل التدريجي للحركات.
