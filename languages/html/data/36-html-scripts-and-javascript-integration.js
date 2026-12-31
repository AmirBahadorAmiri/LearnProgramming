(function () {
    const add = htmlGroup("36. HTML Scripts and JavaScript Integration");

    add(825,
        "Introduction to HTML Scripting",
        "در این درس «Introduction to HTML Scripting» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Introduction to HTML Scripting: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Introduction to HTML Scripting: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Introduction to HTML Scripting -->\n<!-- موضوع: Introduction to HTML Scripting -->\n<p id=\"status\">در انتظار کلیک</p>\n<button id=\"run\" type=\"button\">اجرا</button>\n<script>\n  document.getElementById(\"run\").addEventListener(\"click\", () => {\n    document.getElementById(\"status\").textContent = \"اجرا شد\";\n  });\n</script>",
        "نتیجه: اسکریپت به‌درستی به HTML متصل و اجرا شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(826,
        "JavaScript in HTML",
        "در این درس «JavaScript in HTML» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["JavaScript in HTML: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "JavaScript in HTML: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: JavaScript in HTML -->\n<!-- موضوع: JavaScript in HTML -->\n<p id=\"status\">در انتظار کلیک</p>\n<button id=\"run\" type=\"button\">اجرا</button>\n<script>\n  document.getElementById(\"run\").addEventListener(\"click\", () => {\n    document.getElementById(\"status\").textContent = \"اجرا شد\";\n  });\n</script>",
        "نتیجه: اسکریپت به‌درستی به HTML متصل و اجرا شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(827,
        "<script> Element",
        "در این درس «<script> Element» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["<script> Element: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "<script> Element: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: <script> Element -->\n<script>\n  document.addEventListener(\"DOMContentLoaded\", () => {\n    console.log(\"صفحه آماده است\");\n  });\n</script>",
        "نتیجه: عنصر script در یک مثال کاربردی نمایش داده شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(828,
        "Inline JavaScript",
        "در این درس «Inline JavaScript» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Inline JavaScript: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Inline JavaScript: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Inline JavaScript -->\n<script>\n  document.getElementById(\"title\").textContent = \"عنوان تازه\";\n</script>",
        "نتیجه: کد جاوااسکریپت درون تگ script اجرا شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(829,
        "External JavaScript",
        "در این درس «External JavaScript» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["External JavaScript: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "External JavaScript: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: External JavaScript -->\n<script src=\"js/main.js\" defer></script>",
        "نتیجه: فایل جاوااسکریپت بیرونی با defer بارگذاری شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(830,
        "src Attribute",
        "در این درس «src Attribute» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["src Attribute: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "src Attribute: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: src Attribute -->\n<script src=\"app.js\" defer></script>",
        "نتیجه: کد جاوااسکریپت از فایل بیرونی بارگذاری می‌شود.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(831,
        "type Attribute",
        "در این درس «type Attribute» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["type Attribute: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "type Attribute: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: type Attribute -->\n<script type=\"text/javascript\">\n  console.log(\"اسکریپت کلاسیک\");\n</script>\n<script type=\"module\">\n  console.log(\"اسکریپت ماژول\");\n</script>",
        "نتیجه: نوع اسکریپت و MIME آن مشخص شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(832,
        "JavaScript MIME Types",
        "در این درس «JavaScript MIME Types» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["JavaScript MIME Types: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "JavaScript MIME Types: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: JavaScript MIME Types -->\n<script type=\"text/javascript\">\n  console.log(\"اسکریپت کلاسیک\");\n</script>\n<script type=\"module\">\n  console.log(\"اسکریپت ماژول\");\n</script>",
        "نتیجه: نوع اسکریپت و MIME آن مشخص شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(833,
        "Module Scripts",
        "در این درس «Module Scripts» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Module Scripts: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Module Scripts: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Module Scripts -->\n<script type=\"module\" src=\"app.js\"></script>\n<script nomodule src=\"legacy.js\"></script>",
        "نتیجه: مرورگرهای مدرن ماژول و مرورگرهای قدیمی نسخهٔ جایگزین را اجرا می‌کنند.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(834,
        "type=\"module\"",
        "در این درس «type=\"module\"» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["type=\"module\": عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "type=\"module\": جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: type=\"module\" -->\n<script type=\"module\" src=\"app.js\"></script>\n<script nomodule src=\"legacy.js\"></script>",
        "نتیجه: مرورگرهای مدرن ماژول و مرورگرهای قدیمی نسخهٔ جایگزین را اجرا می‌کنند.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(835,
        "nomodule Attribute",
        "در این درس «nomodule Attribute» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["nomodule Attribute: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "nomodule Attribute: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: nomodule Attribute -->\n<script type=\"module\" src=\"app.js\"></script>\n<script nomodule src=\"legacy.js\"></script>",
        "نتیجه: مرورگرهای مدرن ماژول و مرورگرهای قدیمی نسخهٔ جایگزین را اجرا می‌کنند.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(836,
        "Script Execution",
        "در این درس «Script Execution» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Script Execution: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Script Execution: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Script Execution -->\n<!-- موضوع: Script Execution -->\n<p id=\"status\">در انتظار کلیک</p>\n<button id=\"run\" type=\"button\">اجرا</button>\n<script>\n  document.getElementById(\"run\").addEventListener(\"click\", () => {\n    document.getElementById(\"status\").textContent = \"اجرا شد\";\n  });\n</script>",
        "نتیجه: اسکریپت به‌درستی به HTML متصل و اجرا شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(837,
        "Script Placement",
        "در این درس «Script Placement» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Script Placement: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Script Placement: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Script Placement -->\n<body>\n  <main><h1>محتوای صفحه</h1></main>\n  <script src=\"app.js\"></script>\n</body>",
        "نتیجه: اسکریپت در انتهای body اجرا می‌شود و DOM آماده است.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(838,
        "Scripts in Head",
        "در این درس «Scripts in Head» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Scripts in Head: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Scripts in Head: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Scripts in Head -->\n<head>\n  <script src=\"app.js\" defer></script>\n</head>\n<body><main><h1>صفحه</h1></main></body>",
        "نتیجه: اسکریپت در head با defer بارگذاری شد تا رندر را مسدود نکند.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(839,
        "Scripts in Body",
        "در این درس «Scripts in Body» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Scripts in Body: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Scripts in Body: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Scripts in Body -->\n<body>\n  <main><h1>محتوای صفحه</h1></main>\n  <script src=\"app.js\"></script>\n</body>",
        "نتیجه: اسکریپت در انتهای body اجرا می‌شود و DOM آماده است.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(840,
        "JavaScript and HTML Elements",
        "در این درس «JavaScript and HTML Elements» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["JavaScript and HTML Elements: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "JavaScript and HTML Elements: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: JavaScript and HTML Elements -->\n<!-- موضوع: JavaScript and HTML Elements -->\n<p id=\"status\">در انتظار کلیک</p>\n<button id=\"run\" type=\"button\">اجرا</button>\n<script>\n  document.getElementById(\"run\").addEventListener(\"click\", () => {\n    document.getElementById(\"status\").textContent = \"اجرا شد\";\n  });\n</script>",
        "نتیجه: اسکریپت به‌درستی به HTML متصل و اجرا شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(841,
        "Event Handler Attributes",
        "در این درس «Event Handler Attributes» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Event Handler Attributes: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Event Handler Attributes: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Event Handler Attributes -->\n<button type=\"button\" onclick=\"this.textContent = &apos;کلیک شد&apos;\">کلیک کنید</button>",
        "نتیجه: با کلیک روی دکمه، متن آن تغییر می‌کند.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(842,
        "Inline Event Handlers",
        "در این درس «Inline Event Handlers» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Inline Event Handlers: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Inline Event Handlers: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Inline Event Handlers -->\n<button type=\"button\" onclick=\"this.textContent = &apos;کلیک شد&apos;\">کلیک کنید</button>",
        "نتیجه: با کلیک روی دکمه، متن آن تغییر می‌کند.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(843,
        "DOM Event Listeners",
        "در این درس «DOM Event Listeners» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["DOM Event Listeners: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "DOM Event Listeners: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "// موضوع: DOM Event Listeners\nconst btn = document.getElementById(\"save\");\nbtn.addEventListener(\"click\", () => {\n  console.log(\"ذخیره شد\");\n});",
        "نتیجه: شنوندهٔ رویداد کلیک به دکمه متصل شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "javascript");

    add(844,
        "Script Fallbacks",
        "در این درس «Script Fallbacks» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["Script Fallbacks: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "Script Fallbacks: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: Script Fallbacks -->\n<script src=\"app.js\" defer></script>\n<noscript><p>برای استفاده از امکانات تعاملی، جاوااسکریپت را فعال کنید.</p></noscript>",
        "نتیجه: در نبود جاوااسکریپت پیام جایگزین نمایش داده می‌شود.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(845,
        "<noscript> Element",
        "در این درس «<noscript> Element» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["<noscript> Element: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "<noscript> Element: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: <noscript> Element -->\n<noscript><p>برای استفاده از این بخش، جاوااسکریپت را فعال کنید.</p></noscript>",
        "نتیجه: عنصر noscript در یک مثال کاربردی نمایش داده شد.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

    add(846,
        "JavaScript and Accessibility",
        "در این درس «JavaScript and Accessibility» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["JavaScript and Accessibility: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "JavaScript and Accessibility: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "// موضوع: JavaScript and Accessibility\nconst status = document.getElementById(\"status\");\nstatus.setAttribute(\"aria-live\", \"polite\");\nstatus.textContent = \"۳ نتیجه پیدا شد\";",
        "نتیجه: تغییر وضعیت با aria-live برای صفحه‌خوان اعلام می‌شود.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "javascript");

    add(847,
        "HTML and JavaScript Best Practices",
        "در این درس «HTML and JavaScript Best Practices» را بررسی می‌کنیم. اسکریپت‌ها HTML را پویا و تعاملی می‌کنند.",
        ["HTML and JavaScript Best Practices: عنصر script کد درون‌خطی یا خارجی را با src، type و async/defer بارگذاری می‌کند.", "HTML and JavaScript Best Practices: جایگاه اسکریپت، نوع ماژول و رویدادها بر ترتیب اجرا و تعامل اثر دارند.", "کاربرد عملی: افزودن تعامل، اعتبارسنجی، رویدادها و به‌روزرسانی DOM."],
        "<!-- موضوع: HTML and JavaScript Best Practices -->\n<main>\n  <p id=\"out\" aria-live=\"polite\"></p>\n  <button id=\"run\" type=\"button\">اجرا</button>\n</main>\n<script src=\"app.js\" defer></script>\n<noscript><p>جاوااسکریپت غیرفعال است.</p></noscript>",
        "نتیجه: اسکریپت بیرونی، defer، خروجی دسترس‌پذیر و fallback ترکیب شدند.",
        "اسکریپت‌ها را در انتهای body یا با defer بارگذاری کنید و منطق را در فایل جدا نگه دارید.",
        "html");

})();
