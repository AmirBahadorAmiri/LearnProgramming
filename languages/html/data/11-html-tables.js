(function () {
    const add = htmlGroup("11. HTML Tables");

    add(233,
        "Introduction to HTML Tables",
        "در این درس «Introduction to HTML Tables» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Introduction to HTML Tables: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Introduction to HTML Tables: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <caption>نمرات دانش‌آموزان</caption>\n  <thead><tr><th>نام</th><th>نمره</th></tr></thead>\n  <tbody><tr><td>سارا</td><td>19</td></tr></tbody>\n</table>",
        "نتیجه: جدول ساده با عنوان، سرستون و داده نمایش داده می‌شود.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(234,
        "<table> Element",
        "در این درس «<table> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<table> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<table> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table border=\"1\">\n  <tr><th>محصول</th><th>قیمت</th></tr>\n  <tr><td>کتاب</td><td>۱۲۰٬۰۰۰</td></tr>\n</table>",
        "نتیجه: جدول دو ستونی با حاشیه نمایش داده می‌شود.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(235,
        "Table Rows",
        "در این درس «Table Rows» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Rows: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Rows: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><td>ردیف اول</td></tr>\n  <tr><td>ردیف دوم</td></tr>\n</table>",
        "نتیجه: هر tr یک سطر جدول می‌سازد.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(236,
        "<tr> Element",
        "در این درس «<tr> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<tr> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<tr> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><th>نام</th><th>سن</th></tr>\n  <tr><td>علی</td><td>۲۰</td></tr>\n</table>",
        "نتیجه: عنصر tr سلول‌های یک ردیف را در کنار هم قرار می‌دهد.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(237,
        "Table Headers",
        "در این درس «Table Headers» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Headers: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Headers: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <thead><tr><th scope=\"col\">نام</th><th scope=\"col\">نمره</th></tr></thead>\n  <tbody><tr><td>مریم</td><td>18</td></tr></tbody>\n</table>",
        "نتیجه: سرستون‌های جدول با th مشخص شده‌اند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(238,
        "<th> Element",
        "در این درس «<th> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<th> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<th> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><th scope=\"row\">تهران</th><td>۱۵ میلیون</td></tr>\n</table>",
        "نتیجه: th اینجا عنوان سطر را مشخص می‌کند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(239,
        "Table Data Cells",
        "در این درس «Table Data Cells» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Data Cells: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Data Cells: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><th>شهر</th><th>جمعیت</th></tr>\n  <tr><td>تهران</td><td>۱۵ میلیون</td></tr>\n</table>",
        "نتیجه: سلول‌های داده با td نمایش داده می‌شوند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(240,
        "<td> Element",
        "در این درس «<td> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<td> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<td> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><td colspan=\"2\">سلول ادغام‌شده در دو ستون</td></tr>\n</table>",
        "نتیجه: سلول داده در دو ستون امتداد پیدا می‌کند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(241,
        "Table Captions",
        "در این درس «Table Captions» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Captions: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Captions: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <caption>فروش سه‌ماههٔ اول</caption>\n  <tr><td>فروردین</td><td>۲۰ میلیون</td></tr>\n</table>",
        "نتیجه: عنوان جدول بالای آن نمایش داده می‌شود.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(242,
        "<caption> Element",
        "در این درس «<caption> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<caption> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<caption> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <caption>لیست کارهای هفته</caption>\n  <tr><th>کار</th><th>وضعیت</th></tr>\n  <tr><td>گزارش</td><td>انجام شد</td></tr>\n</table>",
        "نتیجه: caption عنوان جدول را برای کاربر و صفحه‌خوان فراهم می‌کند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(243,
        "Table Head",
        "در این درس «Table Head» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Head: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Head: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <thead>\n    <tr><th>نام</th><th>نمره</th></tr>\n  </thead>\n  <tbody><tr><td>نیما</td><td>17</td></tr></tbody>\n</table>",
        "نتیجه: بخش سر جدول با thead گروه‌بندی شده است.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(244,
        "<thead> Element",
        "در این درس «<thead> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<thead> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<thead> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <thead><tr><th>محصول</th><th>تعداد</th></tr></thead>\n  <tbody><tr><td>دفتر</td><td>۳</td></tr></tbody>\n</table>",
        "نتیجه: ردیف‌های سرستون در thead قرار گرفته‌اند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(245,
        "Table Body",
        "در این درس «Table Body» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Body: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Body: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <thead><tr><th>نام</th></tr></thead>\n  <tbody><tr><td>زهرا</td></tr><tr><td>محمد</td></tr></tbody>\n</table>",
        "نتیجه: بدنهٔ جدول شامل داده‌های اصلی است.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(246,
        "<tbody> Element",
        "در این درس «<tbody> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<tbody> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<tbody> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tbody>\n    <tr><td>سطر اول</td></tr>\n    <tr><td>سطر دوم</td></tr>\n  </tbody>\n</table>",
        "نتیجه: ردیف‌های داده در یک tbody گروه‌بندی شده‌اند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(247,
        "Table Footer",
        "در این درس «Table Footer» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Footer: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Footer: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><td>جمع</td><td>۴۵۰٬۰۰۰</td></tr>\n  <tfoot><tr><td>مالیات</td><td>۴۵٬۰۰۰</td></tr></tfoot>\n</table>",
        "نتیجه: جمع‌بندی جدول در tfoot قرار دارد.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(248,
        "<tfoot> Element",
        "در این درس «<tfoot> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<tfoot> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<tfoot> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tbody><tr><td>کالای اول</td><td>۱۰۰</td></tr></tbody>\n  <tfoot><tr><th>جمع</th><td>۱۰۰</td></tr></tfoot>\n</table>",
        "نتیجه: پایین‌ترین بخش جدول برای جمع‌بندی استفاده می‌شود.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(249,
        "Table Columns",
        "در این درس «Table Columns» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Columns: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Columns: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <colgroup>\n    <col style=\"width: 60%\">\n    <col style=\"width: 40%\">\n  </colgroup>\n  <tr><td>نام</td><td>قیمت</td></tr>\n</table>",
        "نتیجه: عرض ستون‌ها با عناصر col تنظیم شده است.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(250,
        "<col> Element",
        "در این درس «<col> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<col> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<col> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <colgroup><col style=\"background: #eff6ff\"></colgroup>\n  <tr><td>سلول با پس‌زمینه</td></tr>\n</table>",
        "نتیجه: col استایل یک ستون را تعیین می‌کند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(251,
        "Column Groups",
        "در این درس «Column Groups» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Column Groups: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Column Groups: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <colgroup span=\"2\" style=\"background: #f8fafc\"></colgroup>\n  <tr><th>ستون ۱</th><th>ستون ۲</th></tr>\n</table>",
        "نتیجه: colgroup چند ستون را با هم گروه‌بندی می‌کند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(252,
        "<colgroup> Element",
        "در این درس «<colgroup> Element» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["<colgroup> Element: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "<colgroup> Element: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <colgroup>\n    <col span=\"1\" style=\"background: #dbeafe\">\n    <col span=\"1\" style=\"background: #ede9fe\">\n  </colgroup>\n  <tr><td>آبی</td><td>بنفش</td></tr>\n</table>",
        "نتیجه: هر ستون رنگ پس‌زمینهٔ متفاوتی دارد.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(253,
        "colspan Attribute",
        "در این درس «colspan Attribute» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["colspan Attribute: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "colspan Attribute: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table border=\"1\">\n  <tr><th colspan=\"3\">گزارش فروش</th></tr>\n  <tr><td>فروردین</td><td>اردیبهشت</td><td>خرداد</td></tr>\n</table>",
        "نتیجه: سرستون روی هر سه ستون امتداد می‌یابد.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(254,
        "rowspan Attribute",
        "در این درس «rowspan Attribute» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["rowspan Attribute: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "rowspan Attribute: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table border=\"1\">\n  <tr><th rowspan=\"2\">نام</th><th>ریاضی</th><th>علوم</th></tr>\n  <tr><td>۱۸</td><td>۱۹</td></tr>\n</table>",
        "نتیجه: سلول نام در دو سطر ادغام شده است.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(255,
        "headers Attribute",
        "در این درس «headers Attribute» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["headers Attribute: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "headers Attribute: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><th id=\"price\">قیمت</th><th id=\"qty\">تعداد</th></tr>\n  <tr><td headers=\"price\">۲۰۰۰</td><td headers=\"qty\">۳</td></tr>\n</table>",
        "نتیجه: هر سلول به سرستون خود با headers وصل شده است.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(256,
        "scope Attribute",
        "در این درس «scope Attribute» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["scope Attribute: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "scope Attribute: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><th scope=\"col\">محصول</th><th scope=\"col\">قیمت</th></tr>\n  <tr><th scope=\"row\">دفتر</th><td>۵۰٬۰۰۰</td></tr>\n</table>",
        "نتیجه: scope مشخص می‌کند سرستون مربوط به ستون است یا سطر.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(257,
        "abbr Attribute",
        "در این درس «abbr Attribute» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["abbr Attribute: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "abbr Attribute: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <tr><th abbr=\"قیمت\">قیمت واحد (تومان)</th></tr>\n  <tr><td>۵۰٬۰۰۰</td></tr>\n</table>",
        "نتیجه: نسخهٔ کوتاه عنوان برای صفحه‌خوان‌ها فراهم شده است.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(258,
        "Table Header Associations",
        "در این درس «Table Header Associations» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Header Associations: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Header Associations: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <thead><tr><th id=\"name\">نام</th><th id=\"score\">نمره</th></tr></thead>\n  <tbody><tr><td headers=\"name\">سینا</td><td headers=\"score\">۱۵</td></tr></tbody>\n</table>",
        "نتیجه: سرستون‌ها با شناسه و headers به سلول‌ها متصل شده‌اند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(259,
        "Complex Table Headers",
        "در این درس «Complex Table Headers» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Complex Table Headers: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Complex Table Headers: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table border=\"1\">\n  <tr><th rowspan=\"2\">نام</th><th colspan=\"2\">نمرات</th></tr>\n  <tr><th>ریاضی</th><th>فیزیک</th></tr>\n  <tr><td>آرش</td><td>۱۸</td><td>۱۷</td></tr>\n</table>",
        "نتیجه: سرستون‌های چندسطحی با rowspan و colspan ساخته شده‌اند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(260,
        "Table Structure",
        "در این درس «Table Structure» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Structure: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Structure: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <caption>فاکتور خرید</caption>\n  <colgroup><col span=\"2\"></colgroup>\n  <thead><tr><th>کالا</th><th>مبلغ</th></tr></thead>\n  <tbody><tr><td>کتاب</td><td>۸۰٬۰۰۰</td></tr></tbody>\n  <tfoot><tr><th>جمع</th><td>۸۰٬۰۰۰</td></tr></tfoot>\n</table>",
        "نتیجه: جدول ساختار کامل caption، colgroup، thead، tbody و tfoot دارد.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(261,
        "Table Nesting",
        "در این درس «Table Nesting» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Nesting: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Nesting: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table border=\"1\">\n  <tr>\n    <td>\n      <table>\n        <tr><td>جدول داخلی</td></tr>\n      </table>\n    </td>\n  </tr>\n</table>",
        "نتیجه: جدول تودرتو داخل یک سلول نمایش داده می‌شود؛ معمولاً از چیدمان‌های پیچیده پرهیز کنید.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(262,
        "Table Accessibility",
        "در این درس «Table Accessibility» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Accessibility: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Accessibility: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <caption>ساعات کاری</caption>\n  <thead><tr><th scope=\"col\">روز</th><th scope=\"col\">ساعت</th></tr></thead>\n  <tbody><tr><th scope=\"row\">شنبه</th><td>۸ تا ۱۶</td></tr></tbody>\n</table>",
        "نتیجه: عنوان، سرستون و scope جدول را برای صفحه‌خوان قابل فهم می‌کند.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

    add(263,
        "Table Best Practices",
        "در این درس «Table Best Practices» را بررسی می‌کنیم. جدول‌ها داده‌های رابطه‌ای را در سطرها و ستون‌ها سازمان می‌دهند.",
        ["Table Best Practices: table، tr، th و td ساختار اصلی جدول را می‌سازند.", "Table Best Practices: thead، tbody، tfoot، caption، colgroup و col اطلاعات بیشتری اضافه می‌کنند.", "کاربرد عملی: نمایش داده‌های مالی، مقایسه‌ای و گزارش‌های ساختاریافته."],
        "<table>\n  <caption>مقایسهٔ طرح‌ها</caption>\n  <thead><tr><th>ویژگی</th><th>پایه</th><th>حرفه‌ای</th></tr></thead>\n  <tbody><tr><th scope=\"row\">پشتیبانی</th><td>ایمیل</td><td>تلفن</td></tr></tbody>\n</table>",
        "نتیجه: جدول فقط برای دادهٔ رابطه‌ای و با ساختار دسترس‌پذیر استفاده شده است.",
        "برای دسترس‌پذیری از caption، th، scope و headers استفاده کنید و جدول را برای چیدمان صفحه به کار نبرید.",
        "html");

})();
