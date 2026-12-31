(function () {
    const add = htmlGroup("19. HTML Data Attributes and Custom Data");

    add(439,
        "Introduction to Custom Data Attributes",
        "در این درس «Introduction to Custom Data Attributes» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Introduction to Custom Data Attributes: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Introduction to Custom Data Attributes: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<div class=\"product\" data-id=\"1042\" data-price=\"250000\">کتاب HTML</div>",
        "نتیجه: اطلاعات سفارشی محصول روی عنصر ذخیره شده است.",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(440,
        "data-* Syntax",
        "در این درس «data-* Syntax» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["data-* Syntax: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "data-* Syntax: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<div data-user-id=\"7\" data-role=\"admin\">کاربر</div>",
        "نتیجه: نام‌های data-* با حروف کوچک و خط تیره ساخته شده‌اند.",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(441,
        "Defining Data Attributes",
        "در این درس «Defining Data Attributes» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Defining Data Attributes: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Defining Data Attributes: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<button data-action=\"delete\" data-item-id=\"9\">حذف</button>",
        "نتیجه: دو صفت داده‌ای برای دکمه تعریف شده است.",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(442,
        "Accessing Data Attributes",
        "در این درس «Accessing Data Attributes» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Accessing Data Attributes: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Accessing Data Attributes: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<div id=\"product\" data-id=\"1042\" data-price=\"250000\">کتاب</div>\n<script>\n  const product = document.getElementById(\"product\");\n  const id = product.getAttribute(\"data-id\");\n  const price = product.getAttribute(\"data-price\");\n  console.log(id, price);\n</script>",
        "خروجی: 1042 250000",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(443,
        "Dataset API",
        "در این درس «Dataset API» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Dataset API: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Dataset API: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<div id=\"user\" data-user-name=\"Sara\" data-role=\"admin\">سارا</div>\n<script>\n  const dataset = document.getElementById(\"user\").dataset;\n  console.log(dataset.userName);\n</script>",
        "خروجی: Sara",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(444,
        "HTMLElement.dataset",
        "در این درس «HTMLElement.dataset» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["HTMLElement.dataset: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "HTMLElement.dataset: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<input id=\"color\" data-default-color=\"#2563eb\">\n<script>\n  const el = document.getElementById(\"color\");\n  el.dataset.defaultColor = \"#dc2626\";\n  console.log(el.getAttribute(\"data-default-color\"));\n</script>",
        "خروجی: #dc2626",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(445,
        "Data Attribute Naming",
        "در این درس «Data Attribute Naming» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Data Attribute Naming: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Data Attribute Naming: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<p data-display-mode=\"compact\" data-max-items=\"5\">فهرست فشرده</p>",
        "نتیجه: نام‌ها معنادار و بدون حروف بزرگ هستند.",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(446,
        "Data Attributes and JavaScript",
        "در این درس «Data Attributes and JavaScript» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Data Attributes and JavaScript: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Data Attributes and JavaScript: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<button id=\"save-btn\" data-action=\"save\">ذخیره</button>\n<script>\n  document.getElementById(\"save-btn\").addEventListener(\"click\", event => {\n    console.log(event.currentTarget.dataset.action);\n  });\n</script>",
        "خروجی پس از کلیک: save",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(447,
        "Data Attributes and CSS",
        "در این درس «Data Attributes and CSS» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Data Attributes and CSS: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Data Attributes and CSS: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<style>\n  [data-state=\"open\"] { border-color: #16a34a; }\n</style>\n<details data-state=\"open\"><summary>باز است</summary><p>محتوا</p></details>",
        "نتیجه: قاعدهٔ CSS بر اساس مقدار data-state اعمال می‌شود.",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(448,
        "Storing Custom Metadata",
        "در این درس «Storing Custom Metadata» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Storing Custom Metadata: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Storing Custom Metadata: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<article data-category=\"html\" data-reading-time=\"7\" data-lang=\"fa\">\n  <h1>مقالهٔ HTML</h1>\n</article>",
        "نتیجه: اطلاعات دسته‌بندی، زمان مطالعه و زبان روی مقاله ذخیره شده است.",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(449,
        "Data Attributes vs Custom Attributes",
        "در این درس «Data Attributes vs Custom Attributes» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Data Attributes vs Custom Attributes: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Data Attributes vs Custom Attributes: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<!-- data-* is valid custom data -->\n<div data-id=\"42\">معتبر</div>\n<!-- <div _id=\"42\"> غیراستاندارد است -->",
        "نتیجه: استفاده از data-* به‌جای صفت‌های سفارشی توصیه می‌شود.",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

    add(450,
        "Data Attribute Best Practices",
        "در این درس «Data Attribute Best Practices» را بررسی می‌کنیم. صفت‌های داده‌ای امکان ذخیرهٔ اطلاعات سفارشی روی عناصر را بدون شکستن اعتبار HTML فراهم می‌کنند.",
        ["Data Attribute Best Practices: نام صفت‌های data-* با حروف کوچک و خط تیره ساخته می‌شود.", "Data Attribute Best Practices: جاوااسکریپت از طریق dataset و CSS از طریق انتخابگر صفت به آن‌ها دسترسی دارد.", "کاربرد عملی: ذخیرهٔ شناسهٔ محصول، وضعیت دکمه، تنظیمات ویجت و داده‌های تعاملی."],
        "<article id=\"post\" data-post-id=\"42\" data-status=\"published\">\n  <h1>عنوان پست</h1>\n</article>\n<script>\n  console.log(document.getElementById(\"post\").dataset.postId);\n</script>",
        "خروجی: 42",
        "از data-* برای دادهٔ غیرحساس و سبک استفاده کنید و نام‌ها را معنادار انتخاب کنید.",
        "html");

})();
