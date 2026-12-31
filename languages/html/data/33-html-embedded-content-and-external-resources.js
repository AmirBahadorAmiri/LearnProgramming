(function () {
    const add = htmlGroup("33. HTML Embedded Content and External Resources");

    add(742,
        "Introduction to Embedded Content",
        "در این درس «Introduction to Embedded Content» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["Introduction to Embedded Content: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "Introduction to Embedded Content: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: Introduction to Embedded Content -->\n<object data=\"report.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>مرورگر شما PDF را نمایش نمی‌دهد. <a href=\"report.pdf\">دانلود</a></p></object>",
        "نتیجه: سند خارجی با object و محتوای جایگزین جاسازی شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(743,
        "<iframe> Element",
        "در این درس «<iframe> Element» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["<iframe> Element: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "<iframe> Element: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: <iframe> Element -->\n<iframe src=\"https://example.com\" title=\"نمونهٔ جاسازی‌شده\" width=\"480\" height=\"270\" loading=\"lazy\"></iframe>",
        "نتیجه: عنصر iframe در یک مثال کاربردی نمایش داده شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(744,
        "iframe src Attribute",
        "در این درس «iframe src Attribute» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe src Attribute: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe src Attribute: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe src Attribute -->\n<iframe src=\"https://example.com/page\" title=\"صفحهٔ نمونه\"></iframe>",
        "نتیجه: صفت src نشانی صفحهٔ جاسازی‌شده را تعیین می‌کند.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(745,
        "iframe title Attribute",
        "در این درس «iframe title Attribute» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe title Attribute: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe title Attribute: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe title Attribute -->\n<iframe src=\"../report.html\" title=\"گزارش فصلی فروش\"></iframe>",
        "نتیجه: title توضیح می‌دهد iframe چه محتوایی دارد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(746,
        "iframe width and height",
        "در این درس «iframe width and height» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe width and height: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe width and height: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe width and height -->\n<iframe src=\"https://example.com\" title=\"نمونه\" width=\"560\" height=\"315\"></iframe>",
        "نتیجه: ابعاد iframe مشخص شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(747,
        "iframe loading Attribute",
        "در این درس «iframe loading Attribute» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe loading Attribute: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe loading Attribute: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe loading Attribute -->\n<iframe src=\"https://example.com\" title=\"نمونه\" loading=\"lazy\"></iframe>",
        "نتیجه: صفت loading در این مثال اعمال شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(748,
        "iframe allow Attribute",
        "در این درس «iframe allow Attribute» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe allow Attribute: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe allow Attribute: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe allow Attribute -->\n<iframe src=\"https://example.com/map\" title=\"نقشه\" allow=\"geolocation; fullscreen\"></iframe>",
        "نتیجه: صفت allow مجوزهای لازم ابزارک را به‌صورت محدود می‌دهد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(749,
        "iframe sandbox Attribute",
        "در این درس «iframe sandbox Attribute» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe sandbox Attribute: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe sandbox Attribute: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe sandbox Attribute -->\n<iframe src=\"https://example.com/widget\" title=\"ابزارک خارجی\" sandbox=\"allow-scripts allow-forms\"></iframe>",
        "نتیجه: sandbox فقط اسکریپت و فرم را مجاز می‌کند و دسترسی‌های دیگر را می‌بندد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(750,
        "iframe referrerpolicy",
        "در این درس «iframe referrerpolicy» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe referrerpolicy: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe referrerpolicy: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe referrerpolicy -->\n<iframe src=\"https://example.com\" title=\"نمونه\" referrerpolicy=\"no-referrer\"></iframe>",
        "نتیجه: سیاست ارجاع iframe تنظیم شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(751,
        "iframe srcdoc",
        "در این درس «iframe srcdoc» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["iframe srcdoc: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "iframe srcdoc: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: iframe srcdoc -->\n<iframe title=\"سند داخلی\" srcdoc=\"<p>سلام</p>\"></iframe>",
        "نتیجه: صفت srcdoc در این مثال اعمال شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(752,
        "Embedded Web Pages",
        "در این درس «Embedded Web Pages» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["Embedded Web Pages: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "Embedded Web Pages: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: Embedded Web Pages -->\n<object data=\"report.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>مرورگر شما PDF را نمایش نمی‌دهد. <a href=\"report.pdf\">دانلود</a></p></object>",
        "نتیجه: سند خارجی با object و محتوای جایگزین جاسازی شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(753,
        "Cross-Origin Frames",
        "در این درس «Cross-Origin Frames» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["Cross-Origin Frames: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "Cross-Origin Frames: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: Cross-Origin Frames -->\n<iframe src=\"https://other.example.com/page\" title=\"صفحهٔ خارجی\" referrerpolicy=\"no-referrer\" sandbox=\"allow-scripts\"></iframe>",
        "نتیجه: جاسازی میان‌دامنه‌ای با sandbox و referrerpolicy محدود شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(754,
        "<embed> Element",
        "در این درس «<embed> Element» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["<embed> Element: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "<embed> Element: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: <embed> Element -->\n<embed src=\"document.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\">",
        "نتیجه: عنصر embed در یک مثال کاربردی نمایش داده شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(755,
        "<object> Element",
        "در این درس «<object> Element» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["<object> Element: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "<object> Element: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: <object> Element -->\n<object data=\"document.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>دانلود فایل PDF</p></object>",
        "نتیجه: عنصر object در یک مثال کاربردی نمایش داده شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(756,
        "object data Attribute",
        "در این درس «object data Attribute» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["object data Attribute: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "object data Attribute: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: object data Attribute -->\n<object data=\"report.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>مرورگر شما PDF را نمایش نمی‌دهد. <a href=\"report.pdf\">دانلود</a></p></object>",
        "نتیجه: سند خارجی با object و محتوای جایگزین جاسازی شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(757,
        "object type Attribute",
        "در این درس «object type Attribute» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["object type Attribute: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "object type Attribute: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: object type Attribute -->\n<object data=\"report.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>مرورگر شما PDF را نمایش نمی‌دهد. <a href=\"report.pdf\">دانلود</a></p></object>",
        "نتیجه: سند خارجی با object و محتوای جایگزین جاسازی شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(758,
        "object Fallback Content",
        "در این درس «object Fallback Content» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["object Fallback Content: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "object Fallback Content: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: object Fallback Content -->\n<object data=\"report.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>دانلود <a href=\"report.pdf\">گزارش PDF</a></p></object>",
        "نتیجه: محتوای جایگزین در صورت پشتیبانی نشدن object نمایش داده می‌شود.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(759,
        "Embedding External Resources",
        "در این درس «Embedding External Resources» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["Embedding External Resources: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "Embedding External Resources: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: Embedding External Resources -->\n<object data=\"report.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>مرورگر شما PDF را نمایش نمی‌دهد. <a href=\"report.pdf\">دانلود</a></p></object>",
        "نتیجه: سند خارجی با object و محتوای جایگزین جاسازی شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(760,
        "Embedded Content Security",
        "در این درس «Embedded Content Security» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["Embedded Content Security: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "Embedded Content Security: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: Embedded Content Security -->\n<iframe src=\"https://example.com\" title=\"محتوای خارجی\" sandbox=\"allow-scripts allow-same-origin\" referrerpolicy=\"strict-origin-when-cross-origin\"></iframe>",
        "نتیجه: لایه‌های sandbox، referrerpolicy و title امنیت و دسترس‌پذیری را تأمین می‌کنند.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(761,
        "Embedded Content Accessibility",
        "در این درس «Embedded Content Accessibility» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["Embedded Content Accessibility: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "Embedded Content Accessibility: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: Embedded Content Accessibility -->\n<iframe src=\"https://example.com/report\" title=\"گزارش سالانهٔ فروش\" width=\"600\" height=\"400\"></iframe>",
        "نتیجه: عنوان توصیفی iframe هدف آن را برای صفحه‌خوان روشن می‌کند.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

    add(762,
        "Embedded Content Best Practices",
        "در این درس «Embedded Content Best Practices» را بررسی می‌کنیم. محتوای جاسازی‌شده منابع خارجی مانند صفحه، PDF و برنامه را در سند قرار می‌دهد.",
        ["Embedded Content Best Practices: iframe صفحهٔ دیگر را جاسازی می‌کند و embed و object منابع خارجی را بارگذاری می‌کنند.", "Embedded Content Best Practices: sandbox، allow، loading، referrerpolicy و title امنیت و دسترس‌پذیری را کنترل می‌کنند.", "کاربرد عملی: جاسازی نقشه، ویدیو، فرم خارجی، PDF و ابزارک."],
        "<!-- موضوع: Embedded Content Best Practices -->\n<object data=\"report.pdf\" type=\"application/pdf\" width=\"600\" height=\"400\"><p>مرورگر شما PDF را نمایش نمی‌دهد. <a href=\"report.pdf\">دانلود</a></p></object>",
        "نتیجه: سند خارجی با object و محتوای جایگزین جاسازی شد.",
        "برای iframe همیشه title بگذارید و sandbox را تا حد ممکن محدود نگه دارید.",
        "html");

})();
