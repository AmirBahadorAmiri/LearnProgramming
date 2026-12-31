(function () {
    const add = htmlGroup("05. HTML Elements and Content Categories");

    add(94,
        "Introduction to HTML Elements",
        "در این درس «Introduction to HTML Elements» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Introduction to HTML Elements: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Introduction to HTML Elements: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<article>\n  <h1>عناصر HTML</h1>\n  <p>هر عنصر نقش و مدل محتوای مشخصی دارد.</p>\n</article>",
        "نتیجه: مقاله‌ای ساده با عنوان و پاراگراف.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(95,
        "Element Categories",
        "در این درس «Element Categories» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Element Categories: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Element Categories: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<!DOCTYPE html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>صفحهٔ نمونه</title>\n</head>\n<body>\n  <header><h1>دسته‌بندی عناصر</h1></header>\n  <main><p>metadata، flow، phrasing، embedded و interactive.</p><button>تعاملی</button></main>\n</body>\n</html>",
        "نتیجه: عناصر از دسته‌های مختلف در کنار هم نمایش داده می‌شوند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(96,
        "Metadata Content",
        "در این درس «Metadata Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Metadata Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Metadata Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"description\" content=\"توضیح صفحه\">\n  <title>متادیتا</title>\n  <link rel=\"icon\" href=\"favicon.svg\">\n</head>",
        "نتیجه: عناصر metadata در head قرار می‌گیرند و مستقیماً دیده نمی‌شوند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(97,
        "Flow Content",
        "در این درس «Flow Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Flow Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Flow Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<main>\n  <h1>محتوای جریانی</h1>\n  <p>پاراگراف</p>\n  <ul><li>فهرست</li></ul>\n  <form><input name=\"q\"><button>جستجو</button></form>\n</main>",
        "نتیجه: عناصر flow بدنهٔ اصلی صفحه را می‌سازند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(98,
        "Sectioning Content",
        "در این درس «Sectioning Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Sectioning Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Sectioning Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<section>\n  <h2>بخش اول</h2>\n  <p>محتوا</p>\n</section>\n<article>\n  <h2>مقاله</h2>\n  <p>محتوای مستقل</p>\n</article>",
        "نتیجه: section و article بخش‌های مستقل سند را می‌سازند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(99,
        "Heading Content",
        "در این درس «Heading Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Heading Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Heading Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<hgroup>\n  <h1>عنوان اصلی</h1>\n  <p>زیرعنوان</p>\n</hgroup>\n<h2>عنوان بخش</h2>",
        "نتیجه: سرفصل‌ها ساختار عنوان‌های صفحه را می‌سازند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(100,
        "Phrasing Content",
        "در این درس «Phrasing Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Phrasing Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Phrasing Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<p>این <strong>متن</strong> شامل <a href=\"#x\">پیوند</a>، <code>کد</code> و <em>تأکید</em> است.</p>",
        "نتیجه: عناصر phrasing درون خطوط متن استفاده می‌شوند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(101,
        "Embedded Content",
        "در این درس «Embedded Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Embedded Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Embedded Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<img src=\"photo.jpg\" alt=\"عکس\">\n<video controls width=\"320\"><source src=\"clip.mp4\" type=\"video/mp4\"></video>\n<iframe src=\"https://example.com\" title=\"نمونه\"></iframe>",
        "نتیجه: تصویر، ویدیو و iframe محتوای جاسازی‌شده هستند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(102,
        "Interactive Content",
        "در این درس «Interactive Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Interactive Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Interactive Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<details>\n  <summary>بیشتر</summary>\n  <p>محتوای تعاملی</p>\n</details>\n<button>کلیک</button>\n<a href=\"#help\">راهنما</a>",
        "نتیجه: کاربر می‌تواند با این عناصر تعامل کند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(103,
        "Palpable Content",
        "در این درس «Palpable Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Palpable Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Palpable Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<article>\n  <h2>محتوای محسوس</h2>\n  <p>متنی که کاربر می‌تواند ببیند یا با آن تعامل کند.</p>\n</article>",
        "نتیجه: محتوای قابل درک و مشاهده در صفحه قرار دارد.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(104,
        "Script-Supporting Elements",
        "در این درس «Script-Supporting Elements» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Script-Supporting Elements: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Script-Supporting Elements: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<script>\n  const title = document.title;\n  console.log(title);\n</script>\n<noscript>جاوااسکریپت غیرفعال است.</noscript>",
        "نتیجه: اسکریپت اجرا می‌شود و در صورت غیرفعال بودن، پیام noscript دیده می‌شود.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(105,
        "Transparent Content Models",
        "در این درس «Transparent Content Models» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Transparent Content Models: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Transparent Content Models: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<a href=\"#section\">\n  <div class=\"card\">\n    <h2>عنوان کارت</h2>\n    <p>لینک می‌تواند محتوای بلوکی داشته باشد.</p>\n  </div>\n</a>",
        "نتیجه: عنصر a مدل محتوای شفاف دارد و محتوای بلوکی را می‌پذیرد.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(106,
        "Block-Level Concepts",
        "در این درس «Block-Level Concepts» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Block-Level Concepts: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Block-Level Concepts: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<div class=\"block\">بلوک اول</div>\n<p>بلوک دوم</p>\n<section>بلوک سوم</section>",
        "نتیجه: هر عنصر بلوکی در خط جدید و با عرض موجود نمایش داده می‌شود.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(107,
        "Inline-Level Concepts",
        "در این درس «Inline-Level Concepts» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Inline-Level Concepts: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Inline-Level Concepts: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<p>متن <span>درون‌خطی</span> و <a href=\"#\">پیوند</a> در یک خط جریان دارند.</p>",
        "نتیجه: عناصر درون‌خطی در امتداد متن قرار می‌گیرند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(108,
        "Content Models",
        "در این درس «Content Models» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Content Models: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Content Models: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<ul>\n  <li>فقط li به‌عنوان فرزند مستقیم مجاز است.</li>\n</ul>\n<p>پاراگراف فقط محتوای phrasing می‌پذیرد.</p>",
        "نتیجه: هر والد فقط فرزندان مجاز خود را دارد.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(109,
        "Permitted Content",
        "در این درس «Permitted Content» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Permitted Content: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Permitted Content: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<select name=\"city\">\n  <option value=\"tehran\">تهران</option>\n  <option value=\"shiraz\">شیراز</option>\n</select>",
        "نتیجه: select فقط option و optgroup را می‌پذیرد.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(110,
        "Element Categories and Nesting",
        "در این درس «Element Categories and Nesting» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Element Categories and Nesting: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Element Categories and Nesting: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<figure>\n  <img src=\"chart.png\" alt=\"نمودار\">\n  <figcaption>نمودار فروش</figcaption>\n</figure>",
        "نتیجه: figure تصویر و figcaption توضیح را به‌درستی در خود جای داده است.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(111,
        "Void Element Restrictions",
        "در این درس «Void Element Restrictions» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Void Element Restrictions: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Void Element Restrictions: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<!-- <img> cannot contain child elements -->\n<img src=\"logo.png\" alt=\"لوگو\">\n<input type=\"text\" name=\"name\">",
        "نتیجه: عناصر void فرزند نمی‌پذیرند و فقط تگ باز دارند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(112,
        "HTML Element Naming",
        "در این درس «HTML Element Naming» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["HTML Element Naming: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "HTML Element Naming: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<my-widget>عنصر سفارشی با خط تیره</my-widget>\n<section>عنصر استاندارد</section>",
        "نتیجه: نام عناصر استاندارد و سفارشی با حروف کوچک نوشته می‌شود.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(113,
        "Element Conformance",
        "در این درس «Element Conformance» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["Element Conformance: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "Element Conformance: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<!DOCTYPE html>\n<html lang=\"fa\">\n<head><meta charset=\"UTF-8\"><title>انطباق</title></head>\n<body><main><h1>سند منطبق</h1></main></body>\n</html>",
        "نتیجه: سند از نظر ساختار با استاندارد HTML منطبق است.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

    add(114,
        "HTML Element Best Practices",
        "در این درس «HTML Element Best Practices» را بررسی می‌کنیم. عناصر HTML در دسته‌های محتوایی مختلفی قرار می‌گیرند که قواعد تودرتویی را تعیین می‌کنند.",
        ["HTML Element Best Practices: هر عنصر بر اساس نقشش در metadata، flow، phrasing، embedded یا interactive طبقه‌بندی می‌شود.", "HTML Element Best Practices: مدل محتوا مشخص می‌کند چه عناصری داخل یک عنصر مجاز است.", "کاربرد عملی: انتخاب عنصر درست و جلوگیری از ساختارهای نامعتبر."],
        "<main>\n  <h1>انتخاب عنصر درست</h1>\n  <p>برای هر معنا عنصر معنایی مناسب انتخاب کنید.</p>\n  <button type=\"button\">دکمه</button>\n</main>",
        "نتیجه: عناصر معنایی و مناسب در صفحه نمایش داده می‌شوند.",
        "پیش از تودرتویی عناصر، مدل محتوای آن‌ها را در مستندات بررسی کنید.",
        "html");

})();
