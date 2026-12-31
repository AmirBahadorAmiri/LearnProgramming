(function () {
    const add = htmlGroup("03. HTML Document Structure");

    add(46,
        "Basic HTML Document Structure",
        "در این درس «Basic HTML Document Structure» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["Basic HTML Document Structure: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "Basic HTML Document Structure: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <h1>ساختار پایه</h1>\n  <p>هر سند از DOCTYPE، html، head و body تشکیل می‌شود.</p>\n</body>\n</html>",
        "نتیجه: یک سند کامل HTML در مرورگر نمایش داده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(47,
        "DOCTYPE Declaration",
        "در این درس «DOCTYPE Declaration» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["DOCTYPE Declaration: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "DOCTYPE Declaration: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<p>اعلان DOCTYPE به مرورگر می‌گوید سند از استاندارد HTML5 پیروی می‌کند.</p>",
        "نتیجه: سند در حالت استاندارد رندر می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(48,
        "<!DOCTYPE html>",
        "در این درس «<!DOCTYPE html>» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["<!DOCTYPE html>: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "<!DOCTYPE html>: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<html lang=\"fa\">\n<body>\n  <p>DOCTYPE استاندارد HTML5.</p>\n</body>\n</html>",
        "نتیجه: صفحه در حالت استاندارد مرورگر نمایش داده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(49,
        "HTML Root Element",
        "در این درس «HTML Root Element» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["HTML Root Element: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "HTML Root Element: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<html lang=\"fa\" dir=\"rtl\">\n  <head><title>ریشه</title></head>\n  <body><p>عنصر html ریشهٔ سند است.</p></body>\n</html>",
        "نتیجه: همهٔ عناصر سند داخل عنصر ریشه قرار می‌گیرند.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(50,
        "<html> Element",
        "در این درس «<html> Element» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["<html> Element: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "<html> Element: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<html lang=\"fa\">\n  <head><meta charset=\"UTF-8\"><title>html</title></head>\n  <body><h1>عنصر ریشه</h1></body>\n</html>",
        "نتیجه: عنصر html تمام محتوای سند را در خود دارد.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(51,
        "<head> Element",
        "در این درس «<head> Element» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["<head> Element: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "<head> Element: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<head>\n  <meta charset=\"UTF-8\">\n  <title>متادیتا</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>",
        "نتیجه: متادیتا و منابع سند در head قرار می‌گیرند.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(52,
        "<body> Element",
        "در این درس «<body> Element» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["<body> Element: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "<body> Element: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<body>\n  <h1>محتوای قابل مشاهده</h1>\n  <p>عناصر نمایشی در body قرار می‌گیرند.</p>\n</body>",
        "نتیجه: عنوان و پاراگراف در صفحه نمایش داده می‌شوند.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(53,
        "Document Metadata",
        "در این درس «Document Metadata» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["Document Metadata: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "Document Metadata: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <h1>متادیتای سند</h1>\n  <p>اطلاعات سند در head ذخیره می‌شود.</p>\n</body>\n</html>",
        "نتیجه: متادیتای توضیح و نویسنده در سند ثبت می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(54,
        "Page Title",
        "در این درس «Page Title» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["Page Title: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "Page Title: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<head>\n  <title>فروشگاه من — صفحهٔ اصلی</title>\n</head>\n<body><p>عنوان در تب مرورگر دیده می‌شود.</p></body>",
        "نتیجه: عنوان صفحه در تب مرورگر نمایش داده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(55,
        "Character Encoding Declaration",
        "در این درس «Character Encoding Declaration» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["Character Encoding Declaration: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "Character Encoding Declaration: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<head>\n  <meta charset=\"UTF-8\">\n</head>\n<body>\n  <p>کاراکترهای فارسی به‌درستی نمایش داده می‌شوند: سلام.</p>\n</body>",
        "نتیجه: متن فارسی بدون مشکل کدگذاری نمایش داده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(56,
        "UTF-8 Character Encoding",
        "در این درس «UTF-8 Character Encoding» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["UTF-8 Character Encoding: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "UTF-8 Character Encoding: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<meta charset=\"UTF-8\">\n<p>UTF-8 کاراکترهای فارسی، عربی، ایموجی و زبان‌های دیگر را پوشش می‌دهد. 😀</p>",
        "نتیجه: متن و ایموجی به‌درستی نمایش داده می‌شوند.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(57,
        "Viewport Meta Tag",
        "در این درس «Viewport Meta Tag» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["Viewport Meta Tag: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "Viewport Meta Tag: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<head>\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n</head>\n<body><p>صفحه با عرض دستگاه هماهنگ می‌شود.</p></body>",
        "نتیجه: صفحه در موبایل بدون بزرگ‌نمایی خودکار نمایش داده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(58,
        "Document Language",
        "در این درس «Document Language» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["Document Language: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "Document Language: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<html lang=\"fa\" dir=\"rtl\">\n  <head><title>زبان سند</title></head>\n  <body><p>زبان صفحه فارسی است.</p></body>\n</html>",
        "نتیجه: مرورگر و صفحه‌خوان زبان و جهت سند را می‌فهمند.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(59,
        "lang Attribute",
        "در این درس «lang Attribute» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["lang Attribute: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "lang Attribute: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<p lang=\"fa\">سلام! این متن فارسی است.</p>\n<p lang=\"en\">Hello! This text is English.</p>",
        "نتیجه: هر پاراگراف با زبان خودش خوانده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(60,
        "dir Attribute",
        "در این درس «dir Attribute» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["dir Attribute: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "dir Attribute: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<p dir=\"rtl\">متن راست‌به‌چپ</p>\n<p dir=\"ltr\">Left-to-right text</p>",
        "نتیجه: جهت هر دو پاراگراف به‌درستی نمایش داده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(61,
        "HTML Document Hierarchy",
        "در این درس «HTML Document Hierarchy» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["HTML Document Hierarchy: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "HTML Document Hierarchy: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <main>\n    <section>\n      <h1>سلسله‌مراتب</h1>\n      <p>body شامل عناصر و عناصر می‌توانند فرزند داشته باشند.</p>\n    </section>\n  </main>\n</body>\n</html>",
        "نتیجه: ساختار درختی و تودرتوی عناصر نمایش داده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(62,
        "Head Content vs Body Content",
        "در این درس «Head Content vs Body Content» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["Head Content vs Body Content: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "Head Content vs Body Content: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <h1>محتوای body</h1>\n  <p>محتوای head برای مرورگر و موتور جستجو است و در صفحه دیده نمی‌شود.</p>\n</body>\n</html>",
        "نتیجه: فقط محتوای body در صفحه دیده می‌شود.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(63,
        "HTML Document Outline Concepts",
        "در این درس «HTML Document Outline Concepts» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["HTML Document Outline Concepts: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "HTML Document Outline Concepts: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <h1>عنوان اصلی</h1>\n  <section>\n    <h2>بخش اول</h2>\n    <p>محتوای بخش.</p>\n  </section>\n  <section>\n    <h2>بخش دوم</h2>\n  </section>\n</body>\n</html>",
        "نتیجه: سرفصل‌ها طرح کلی سند را می‌سازند.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

    add(64,
        "HTML Document Structure Best Practices",
        "در این درس «HTML Document Structure Best Practices» را بررسی می‌کنیم. ساختار پایهٔ سند HTML مشخص می‌کند مرورگر چگونه صفحه را بخواند.",
        ["HTML Document Structure Best Practices: DOCTYPE، html، head و body ستون‌های اصلی سند هستند.", "HTML Document Structure Best Practices: متادیتا، عنوان، انکودینگ و زبان سند در head قرار می‌گیرند.", "کاربرد عملی: نوشتن یک قالب استاندارد برای همهٔ صفحه‌های سایت."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header><h1>ساختار استاندارد</h1></header>\n  <nav><a href=\"#main\">پرش به محتوا</a></nav>\n  <main id=\"main\"><article><p>محتوای اصلی.</p></article></main>\n  <footer><p>© ۱۴۰۵</p></footer>\n</body>\n</html>",
        "نتیجه: سندی کامل با بخش‌های معنایی و دسترس‌پذیر.",
        "همیشه charset، viewport، lang، title و ساختار معنایی را کامل بنویسید.",
        "html");

})();
