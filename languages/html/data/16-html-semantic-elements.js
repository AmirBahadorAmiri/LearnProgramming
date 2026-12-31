(function () {
    const add = htmlGroup("16. HTML Semantic Elements");

    add(356,
        "Introduction to Semantic HTML",
        "در این درس «Introduction to Semantic HTML» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Introduction to Semantic HTML: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Introduction to Semantic HTML: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header><h1>فروشگاه من</h1></header>\n  <nav><a href=\"#products\">محصولات</a></nav>\n  <main id=\"products\"><article><h2>کتاب HTML</h2><p>راهنمای کامل.</p></article></main>\n  <footer><p>© ۱۴۰۵</p></footer>\n</body>\n</html>",
        "نتیجه: ساختار صفحه با عناصر معنایی و قابل فهم ساخته شده است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(357,
        "Semantic Elements",
        "در این درس «Semantic Elements» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Semantic Elements: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Semantic Elements: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header><h1>عنوان</h1></header>\n  <main><article><section><h2>بخش</h2><p>متن</p></section></article></main>\n  <aside>نکتهٔ کناری</aside>\n  <footer>پانویس</footer>\n</body>\n</html>",
        "نتیجه: بخش‌های صفحه معنای مشخص دارند.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(358,
        "<header> Element",
        "در این درس «<header> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<header> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<header> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header>\n    <h1>نام سایت</h1>\n    <p>شعار سایت</p>\n  </header>\n  <main><p>محتوای اصلی</p></main>\n</body>\n</html>",
        "نتیجه: سرصفحه شامل عنوان و شعار در بالای صفحه قرار می‌گیرد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(359,
        "<nav> Element",
        "در این درس «<nav> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<nav> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<nav> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <nav aria-label=\"ناوبری اصلی\">\n    <ul><li><a href=\"/\">خانه</a></li><li><a href=\"/docs\">مستندات</a></li></ul>\n  </nav>\n</body>\n</html>",
        "نتیجه: فهرست پیوندهای ناوبری در nav قرار گرفته است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(360,
        "<main> Element",
        "در این درس «<main> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<main> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<main> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header><h1>سایت</h1></header>\n  <main><h2>محتوای اصلی</h2><p>هر صفحه فقط یک main دارد.</p></main>\n  <footer>پانویس</footer>\n</body>\n</html>",
        "نتیجه: محتوای اصلی از سرصفحه و پانویس جدا شده است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(361,
        "<section> Element",
        "در این درس «<section> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<section> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<section> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <section aria-labelledby=\"faq-title\">\n    <h2 id=\"faq-title\">پرسش‌های متداول</h2>\n    <p>پاسخ‌ها اینجا قرار می‌گیرند.</p>\n  </section>\n</body>\n</html>",
        "نتیجه: بخش موضوعی با عنوان مشخص تعریف شده است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(362,
        "<article> Element",
        "در این درس «<article> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<article> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<article> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <article>\n    <h1>عنوان مقاله</h1>\n    <p>این مقاله مستقل و قابل توزیع است.</p>\n  </article>\n</body>\n</html>",
        "نتیجه: مقاله به‌عنوان یک واحد مستقل نمایش داده می‌شود.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(363,
        "<aside> Element",
        "در این درس «<aside> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<aside> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<aside> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <main><article><h1>مقاله</h1><p>متن اصلی.</p></article></main>\n  <aside aria-label=\"نکته‌های مرتبط\"><h2>بیشتر بخوانید</h2><p>پیوندهای مرتبط.</p></aside>\n</body>\n</html>",
        "نتیجه: محتوای مکمل در کنار محتوای اصلی قرار گرفته است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(364,
        "<footer> Element",
        "در این درس «<footer> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<footer> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<footer> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <article><h1>مقال</h1><p>متن.</p></article>\n  <footer><p>نویسنده: سارا — تاریخ: ۱۴۰۵</p></footer>\n</body>\n</html>",
        "نتیجه: اطلاعات پایانی در footer نمایش داده می‌شود.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(365,
        "<address> Element",
        "در این درس «<address> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<address> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<address> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <footer>\n    <address>\n      تماس با ما: <a href=\"mailto:info@example.com\">info@example.com</a>\n    </address>\n  </footer>\n</body>\n</html>",
        "نتیجه: اطلاعات تماس در address معنایی قرار دارد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(366,
        "<hgroup> Element",
        "در این درس «<hgroup> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<hgroup> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<hgroup> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <hgroup>\n    <h1>راهنمای جامع CSS</h1>\n    <p>از مبانی تا چیدمان پیشرفته</p>\n  </hgroup>\n</body>\n</html>",
        "نتیجه: عنوان و زیرعنوان به‌صورت یک گروه نمایش داده می‌شوند.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(367,
        "<search> Element",
        "در این درس «<search> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<search> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<search> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <search>\n    <form role=\"search\">\n      <label>جستجو <input type=\"search\" name=\"q\"></label>\n      <button>جستجو</button>\n    </form>\n  </search>\n</body>\n</html>",
        "نتیجه: فرم جستجو در عنصر search قرار گرفته است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(368,
        "<figure> Element",
        "در این درس «<figure> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<figure> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<figure> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <figure>\n    <img src=\"diagram.png\" alt=\"نمودار معماری\" width=\"480\" height=\"280\">\n    <figcaption>معماری سرویس</figcaption>\n  </figure>\n</body>\n</html>",
        "نتیجه: تصویر و توضیح آن به‌صورت یک figure نمایش داده می‌شوند.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(369,
        "<figcaption> Element",
        "در این درس «<figcaption> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<figcaption> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<figcaption> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <figure>\n    <img src=\"photo.jpg\" alt=\"غروب\" width=\"480\" height=\"300\">\n    <figcaption>غروب آفتاب در ساحل</figcaption>\n  </figure>\n</body>\n</html>",
        "نتیجه: عنوان زیر تصویر در figcaption قرار دارد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(370,
        "<time> Element",
        "در این درس «<time> Element» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["<time> Element: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "<time> Element: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <p>تاریخ انتشار: <time datetime=\"2026-09-01\">۱ سپتامبر ۲۰۲۶</time></p>\n</body>\n</html>",
        "نتیجه: زمان هم برای انسان و هم برای ماشین خوانا است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(371,
        "Semantic Page Structure",
        "در این درس «Semantic Page Structure» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Semantic Page Structure: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Semantic Page Structure: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header><h1>سایت</h1><nav><a href=\"#main\">محتوا</a></nav></header>\n  <main id=\"main\"><article><h2>مقاله</h2><p>متن</p></article></main>\n  <aside>کناری</aside>\n  <footer>پانویس</footer>\n</body>\n</html>",
        "نتیجه: صفحه ساختار کامل معنایی دارد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(372,
        "Semantic Document Outline",
        "در این درس «Semantic Document Outline» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Semantic Document Outline: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Semantic Document Outline: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <h1>راهنما</h1>\n  <section><h2>نصب</h2><h3>پیش‌نیازها</h3></section>\n  <section><h2>استفاده</h2></section>\n</body>\n</html>",
        "نتیجه: طرح کلی سند از سرفصل‌ها ساخته می‌شود.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(373,
        "Landmark Elements",
        "در این درس «Landmark Elements» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Landmark Elements: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Landmark Elements: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header>سرصفحه</header>\n  <nav>ناوبری</nav>\n  <main>محتوا</main>\n  <aside>کناری</aside>\n  <footer>پانویس</footer>\n</body>\n</html>",
        "نتیجه: صفحه پنج ناحیهٔ اصلی landmark دارد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(374,
        "Main Content Landmarks",
        "در این درس «Main Content Landmarks» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Main Content Landmarks: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Main Content Landmarks: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <main id=\"content\">\n    <h1>محتوای اصلی</h1>\n    <article><p>متن مقاله.</p></article>\n  </main>\n</body>\n</html>",
        "نتیجه: محتوای اصلی در landmark اصلی قرار دارد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(375,
        "Navigation Landmarks",
        "در این درس «Navigation Landmarks» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Navigation Landmarks: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Navigation Landmarks: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <nav aria-label=\"منوی اصلی\">\n    <a href=\"#docs\">مستندات</a>\n    <a href=\"#pricing\">قیمت‌ها</a>\n  </nav>\n  <nav aria-label=\"ناوبری پانویس\">\n    <a href=\"#privacy\">حریم خصوصی</a>\n  </nav>\n</body>\n</html>",
        "نتیجه: دو ناوبری با برچسب‌های متفاوت از هم متمایز شده‌اند.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(376,
        "Complementary Content",
        "در این درس «Complementary Content» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Complementary Content: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Complementary Content: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <main><article><h1>موضوع</h1><p>متن اصلی.</p></article></main>\n  <aside>\n    <h2>نکات مرتبط</h2>\n    <p>محتوای مکمل.</p>\n  </aside>\n</body>\n</html>",
        "نتیجه: محتوای مکمل در aside قرار دارد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(377,
        "Article and Section Differences",
        "در این درس «Article and Section Differences» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Article and Section Differences: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Article and Section Differences: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <article>\n    <h1>مقالهٔ کامل</h1>\n    <section><h2>مقدمه</h2><p>...</p></section>\n    <section><h2>نتیجه</h2><p>...</p></section>\n  </article>\n</body>\n</html>",
        "نتیجه: article یک محتوای مستقل و section بخش‌های درون آن را نمایش می‌دهد.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(378,
        "Semantic HTML vs Div-Based Layout",
        "در این درس «Semantic HTML vs Div-Based Layout» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Semantic HTML vs Div-Based Layout: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Semantic HTML vs Div-Based Layout: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header>سرصفحه</header>\n  <main><section><h2>بخش</h2><p>متن</p></section></main>\n  <footer>پانویس</footer>\n  <!-- به‌جای divهای بی‌معنا از عناصر معنایی استفاده کنید -->\n</body>\n</html>",
        "نتیجه: همان چیدمان با عناصر معنایی به‌جای div ساخته شده است.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

    add(379,
        "Semantic HTML Best Practices",
        "در این درس «Semantic HTML Best Practices» را بررسی می‌کنیم. عناصر معنایی به محتوای صفحه نقش و ساختار قابل فهم برای مرورگر و کاربر می‌دهند.",
        ["Semantic HTML Best Practices: header، nav، main، section، article، aside و footer صفحه را بخش‌بندی می‌کنند.", "Semantic HTML Best Practices: hgroup، search، figure، figcaption و time معنای دقیق‌تری اضافه می‌کنند.", "کاربرد عملی: ساخت صفحه‌های استاندارد، دسترس‌پذیر و قابل فهم برای موتورهای جستجو."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <main>\n    <article>\n      <h1>عنوان مقاله</h1>\n      <p>محتوای معنایی و خوانا.</p>\n      <footer><time datetime=\"2026-01-01\">۱ ژانویه ۲۰۲۶</time></footer>\n    </article>\n  </main>\n</body>\n</html>",
        "نتیجه: ساختار معنایی، خوانایی و دسترس‌پذیری را بهتر می‌کند.",
        "ساختار معنایی را بر اساس محتوا انتخاب کنید، نه بر اساس ظاهر پیش‌فرض.",
        "html");

})();
