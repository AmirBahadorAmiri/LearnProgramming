(function () {
    const add = htmlGroup("17. HTML Head and Document Metadata");

    add(380,
        "Introduction to HTML Metadata",
        "در این درس «Introduction to HTML Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Introduction to HTML Metadata: title، meta، base و link عناصر اصلی head هستند.", "Introduction to HTML Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>متادیتا</title>\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: متادیتا اطلاعات سند را برای مرورگر و موتور جستجو فراهم می‌کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(381,
        "<head> Element",
        "در این درس «<head> Element» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["<head> Element: title، meta، base و link عناصر اصلی head هستند.", "<head> Element: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>عنوان</title>\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: عناصر head در مرورگر نمایش داده نمی‌شوند و متادیتا را می‌سازند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(382,
        "<title> Element",
        "در این درس «<title> Element» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["<title> Element: title، meta، base و link عناصر اصلی head هستند.", "<title> Element: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <title>صفحهٔ اصلی — فروشگاه</title>\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: عنوان در تب مرورگر و نتایج جستجو نمایش داده می‌شود.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(383,
        "Page Titles",
        "در این درس «Page Titles» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Page Titles: title، meta، base و link عناصر اصلی head هستند.", "Page Titles: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <title>راهنمای نصب — مستندات پروژه</title>\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: عنوان صفحه توصیفی و یکتا نمایش داده می‌شود.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(384,
        "<meta> Element",
        "در این درس «<meta> Element» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["<meta> Element: title، meta، base و link عناصر اصلی head هستند.", "<meta> Element: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"description\" content=\"توضیح کوتاه صفحه\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: چند متادیتای ضروری در head قرار گرفته است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(385,
        "charset Attribute",
        "در این درس «charset Attribute» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["charset Attribute: title، meta، base و link عناصر اصلی head هستند.", "charset Attribute: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: انکودینگ سند به UTF-8 تعیین شده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(386,
        "name Attribute",
        "در این درس «name Attribute» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["name Attribute: title، meta، base و link عناصر اصلی head هستند.", "name Attribute: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"author\" content=\"سارا احمدی\">\n  <meta name=\"theme-color\" content=\"#2563eb\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: نام و مقدار متادیتا مشخص شده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(387,
        "content Attribute",
        "در این درس «content Attribute» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["content Attribute: title، meta، base و link عناصر اصلی head هستند.", "content Attribute: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"description\" content=\"آموزش کامل HTML از مبانی تا پروژه\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: مقدار متادیتا در content قرار دارد.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(388,
        "http-equiv Attribute",
        "در این درس «http-equiv Attribute» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["http-equiv Attribute: title، meta، base و link عناصر اصلی head هستند.", "http-equiv Attribute: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta http-equiv=\"refresh\" content=\"30\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: سند پس از ۳۰ ثانیه بازنشانی می‌شود.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(389,
        "description Metadata",
        "در این درس «description Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["description Metadata: title، meta، base و link عناصر اصلی head هستند.", "description Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"description\" content=\"درس‌نامهٔ کامل HTML با مثال‌های عملی و تمرین.\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: موتور جستجو توضیح صفحه را در نتایج نمایش می‌دهد.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(390,
        "Keywords Metadata",
        "در این درس «Keywords Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Keywords Metadata: title، meta، base و link عناصر اصلی head هستند.", "Keywords Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"keywords\" content=\"HTML, آموزش وب, طراحی سایت\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: فهرست کلیدواژه‌ها در متادیتا ثبت شده است؛ کاربرد آن امروز محدود است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(391,
        "Author Metadata",
        "در این درس «Author Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Author Metadata: title، meta، base و link عناصر اصلی head هستند.", "Author Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"author\" content=\"تیم آموزش برنامه‌نویسی\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: نویسندهٔ سند در متادیتا مشخص شده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(392,
        "Viewport Metadata",
        "در این درس «Viewport Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Viewport Metadata: title، meta، base و link عناصر اصلی head هستند.", "Viewport Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: نمایش صفحه در دستگاه‌های مختلف تنظیم می‌شود.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(393,
        "Theme Color Metadata",
        "در این درس «Theme Color Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Theme Color Metadata: title، meta، base و link عناصر اصلی head هستند.", "Theme Color Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"theme-color\" content=\"#2563eb\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: نوار مرورگر در موبایل رنگ آبی می‌گیرد.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(394,
        "Color Scheme Metadata",
        "در این درس «Color Scheme Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Color Scheme Metadata: title، meta، base و link عناصر اصلی head هستند.", "Color Scheme Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"color-scheme\" content=\"light dark\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: مرورگر می‌تواند طرح روشن یا تیره را انتخاب کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(395,
        "Robots Metadata",
        "در این درس «Robots Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Robots Metadata: title، meta، base و link عناصر اصلی head هستند.", "Robots Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"robots\" content=\"index, follow\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: به ربات جستجو اجازهٔ فهرست‌بندی و دنبال کردن پیوندها داده شده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(396,
        "Referrer Metadata",
        "در این درس «Referrer Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Referrer Metadata: title، meta، base و link عناصر اصلی head هستند.", "Referrer Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta name=\"referrer\" content=\"strict-origin-when-cross-origin\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: سیاست ارسال referrer برای درخواست‌های صفحه تنظیم شده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(397,
        "Content Security Policy Metadata",
        "در این درس «Content Security Policy Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Content Security Policy Metadata: title، meta، base و link عناصر اصلی head هستند.", "Content Security Policy Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: سیاست امنیتی محتوا فقط منابع هم‌مبدأ را مجاز می‌کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(398,
        "Document Language Metadata",
        "در این درس «Document Language Metadata» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Document Language Metadata: title، meta، base و link عناصر اصلی head هستند.", "Document Language Metadata: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>زبان سند</title>\n</head>\n<body><p>زبان و جهت سند مشخص است.</p></body>\n</html>",
        "نتیجه: مرورگر و صفحه‌خوان زبان و جهت سند را می‌دانند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(399,
        "Document Base URL",
        "در این درس «Document Base URL» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Document Base URL: title، meta، base و link عناصر اصلی head هستند.", "Document Base URL: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<head>\n  <base href=\"https://example.com/docs/\">\n</head>\n<body>\n  <a href=\"guide.html\">راهنما</a>\n</body>",
        "نتیجه: پیوند نسبی به آدرس پایهٔ مشخص‌شده حل می‌شود.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(400,
        "<base> Element",
        "در این درس «<base> Element» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["<base> Element: title، meta، base و link عناصر اصلی head هستند.", "<base> Element: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<base href=\"https://example.com/docs/\" target=\"_blank\">\n<a href=\"intro.html\">مقدمه</a>",
        "نتیجه: base آدرس پایه و مقصد پیش‌فرض پیوندها را تعیین می‌کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(401,
        "Base URL Resolution",
        "در این درس «Base URL Resolution» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Base URL Resolution: title، meta، base و link عناصر اصلی head هستند.", "Base URL Resolution: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<base href=\"https://example.com/assets/\">\n<img src=\"logo.png\" alt=\"لوگو\">\n<a href=\"files/report.pdf\">گزارش</a>",
        "نتیجه: آدرس‌های نسبی نسبت به base حل می‌شوند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(402,
        "<link> Metadata Relationships",
        "در این درس «<link> Metadata Relationships» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["<link> Metadata Relationships: title، meta، base و link عناصر اصلی head هستند.", "<link> Metadata Relationships: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<head>\n  <link rel=\"icon\" href=\"favicon.svg\">\n  <link rel=\"canonical\" href=\"https://example.com/article\">\n  <link rel=\"stylesheet\" href=\"styles.css\">\n</head>",
        "نتیجه: عنصر link سه رابطهٔ متفاوت را به سند متصل کرده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(403,
        "Canonical Link",
        "در این درس «Canonical Link» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Canonical Link: title، meta، base و link عناصر اصلی head هستند.", "Canonical Link: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<head>\n  <link rel=\"canonical\" href=\"https://example.com/products/widget\">\n</head>\n<body><h1>ویجت</h1></body>",
        "نتیجه: آدرس اصلی این صفحه به موتور جستجو اعلام شده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(404,
        "Alternate Link",
        "در این درس «Alternate Link» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Alternate Link: title، meta، base و link عناصر اصلی head هستند.", "Alternate Link: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<head>\n  <link rel=\"alternate\" hreflang=\"en\" href=\"https://example.com/en/page\">\n  <link rel=\"alternate\" hreflang=\"fa\" href=\"https://example.com/fa/page\">\n</head>",
        "نتیجه: نسخه‌های زبان‌های مختلف صفحه معرفی شده‌اند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(405,
        "Favicon Links",
        "در این درس «Favicon Links» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Favicon Links: title، meta، base و link عناصر اصلی head هستند.", "Favicon Links: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<head>\n  <link rel=\"icon\" href=\"favicon.ico\" sizes=\"32x32\">\n  <link rel=\"apple-touch-icon\" href=\"apple-touch-icon.png\">\n</head>",
        "نتیجه: مرورگر آیکون تب را از این منابع نمایش می‌دهد.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(406,
        "Web App Icons",
        "در این درس «Web App Icons» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Web App Icons: title، meta، base و link عناصر اصلی head هستند.", "Web App Icons: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<head>\n  <link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"icons/icon-192.png\">\n  <link rel=\"icon\" type=\"image/png\" sizes=\"512x512\" href=\"icons/icon-512.png\">\n</head>",
        "نتیجه: آیکون‌های اندازه‌های مختلف برای نصب برنامه معرفی شده‌اند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(407,
        "Resource Hints",
        "در این درس «Resource Hints» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Resource Hints: title، meta، base و link عناصر اصلی head هستند.", "Resource Hints: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<head>\n  <link rel=\"preconnect\" href=\"https://cdn.example.com\">\n  <link rel=\"dns-prefetch\" href=\"https://fonts.example.com\">\n  <link rel=\"preload\" href=\"hero.avif\" as=\"image\">\n</head>",
        "نتیجه: مرورگر اتصال و منابع مهم را زودتر آماده می‌کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(408,
        "Preconnect",
        "در این درس «Preconnect» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Preconnect: title، meta، base و link عناصر اصلی head هستند.", "Preconnect: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<link rel=\"preconnect\" href=\"https://cdn.example.com\" crossorigin>",
        "نتیجه: مرورگر اتصال TCP/TLS را از قبل به CDN برقرار می‌کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(409,
        "DNS Prefetch",
        "در این درس «DNS Prefetch» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["DNS Prefetch: title، meta، base و link عناصر اصلی head هستند.", "DNS Prefetch: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<link rel=\"dns-prefetch\" href=\"//static.example.com\">",
        "نتیجه: مرورگر نام دامنه را زودتر ترجمه می‌کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(410,
        "Preload",
        "در این درس «Preload» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Preload: title، meta، base و link عناصر اصلی head هستند.", "Preload: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<link rel=\"preload\" href=\"fonts/inter.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>",
        "نتیجه: فونت مهم با اولویت بالا بارگذاری می‌شود.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(411,
        "Prefetch",
        "در این درس «Prefetch» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Prefetch: title، meta، base و link عناصر اصلی head هستند.", "Prefetch: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<link rel=\"prefetch\" href=\"next-page.html\" as=\"document\">",
        "نتیجه: مرورگر صفحهٔ بعدی را در زمان آزاد پیش‌بارگذاری می‌کند.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(412,
        "Module Preload",
        "در این درس «Module Preload» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Module Preload: title، meta، base و link عناصر اصلی head هستند.", "Module Preload: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<link rel=\"modulepreload\" href=\"/js/app.js\">",
        "نتیجه: ماژول جاوااسکریپت زودتر دریافت و آماده می‌شود.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

    add(413,
        "Metadata Best Practices",
        "در این درس «Metadata Best Practices» را بررسی می‌کنیم. سر صفحه و متادیتا اطلاعات سند را برای مرورگر، موتور جستجو و شبکه‌های اجتماعی فراهم می‌کنند.",
        ["Metadata Best Practices: title، meta، base و link عناصر اصلی head هستند.", "Metadata Best Practices: charset، viewport، description، robots، theme-color و resource hints کاربردهای رایج‌اند.", "کاربرد عملی: تنظیم عنوان صفحه، SEO، اشتراک‌گذاری، آیکون و بارگذاری منابع."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>عنوان یکتا — سایت</title>\n  <meta name=\"description\" content=\"توضیح روشن صفحه در یک تا دو جمله.\">\n  <link rel=\"canonical\" href=\"https://example.com/page\">\n</head>\n<body>\n  <p>محتوای صفحه.</p>\n</body>\n</html>",
        "نتیجه: متادیتای ضروری و یکتا برای سند تنظیم شده است.",
        "برای هر صفحه title و description یکتا بنویسید و فقط متادیتای لازم را قرار دهید.",
        "html");

})();
