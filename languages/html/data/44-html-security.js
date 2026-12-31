(function () {
    const add = htmlGroup("44. HTML Security");

    add(1041,
        "Introduction to HTML Security",
        "در این درس «Introduction to HTML Security» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Introduction to HTML Security: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Introduction to HTML Security: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Introduction to HTML Security -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src &apos;self&apos;; object-src &apos;none&apos;\">\n<main><h1>محتوای امن</h1><p>ورودی کاربر همیشه پیش از درج در HTML پردازش می‌شود.</p></main>",
        "نتیجه: سیاست امنیتی پایه و ساختار ساده برای محتوای امن نمایش داده شد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1042,
        "Untrusted HTML Content",
        "در این درس «Untrusted HTML Content» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Untrusted HTML Content: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Untrusted HTML Content: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "// موضوع: Untrusted HTML Content\nfunction escapeHtml(value) {\n  return String(value)\n    .replaceAll(\"&\", \"&amp;\")\n    .replaceAll(\"<\", \"&lt;\")\n    .replaceAll(\">\", \"&gt;\")\n    .replaceAll(String.fromCharCode(34), \"&quot;\");\n}\nconst userInput = \"<img src=x onerror=alert(1)>\";\ndocument.getElementById(\"out\").textContent = userInput;\nconsole.log(escapeHtml(userInput));",
        "نتیجه: ورودی نامعتبر به‌جای اجرا، به‌صورت متن امن نمایش داده می‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "javascript");

    add(1043,
        "Cross-Site Scripting (XSS)",
        "در این درس «Cross-Site Scripting (XSS)» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Cross-Site Scripting (XSS): خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Cross-Site Scripting (XSS): نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "// موضوع: Cross-Site Scripting (XSS)\nfunction escapeHtml(value) {\n  return String(value)\n    .replaceAll(\"&\", \"&amp;\")\n    .replaceAll(\"<\", \"&lt;\")\n    .replaceAll(\">\", \"&gt;\")\n    .replaceAll(String.fromCharCode(34), \"&quot;\");\n}\nconst userInput = \"<img src=x onerror=alert(1)>\";\ndocument.getElementById(\"out\").textContent = userInput;\nconsole.log(escapeHtml(userInput));",
        "نتیجه: ورودی نامعتبر به‌جای اجرا، به‌صورت متن امن نمایش داده می‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "javascript");

    add(1044,
        "HTML Injection",
        "در این درس «HTML Injection» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["HTML Injection: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "HTML Injection: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "// موضوع: HTML Injection\nfunction escapeHtml(value) {\n  return String(value)\n    .replaceAll(\"&\", \"&amp;\")\n    .replaceAll(\"<\", \"&lt;\")\n    .replaceAll(\">\", \"&gt;\")\n    .replaceAll(String.fromCharCode(34), \"&quot;\");\n}\nconst userInput = \"<img src=x onerror=alert(1)>\";\ndocument.getElementById(\"out\").textContent = userInput;\nconsole.log(escapeHtml(userInput));",
        "نتیجه: ورودی نامعتبر به‌جای اجرا، به‌صورت متن امن نمایش داده می‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "javascript");

    add(1045,
        "Attribute Injection",
        "در این درس «Attribute Injection» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Attribute Injection: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Attribute Injection: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "// موضوع: Attribute Injection\nconst raw = \"javascript:alert(1)\";\nconst url = new URL(raw, location.href);\nconsole.log(url.protocol === \"http:\" || url.protocol === \"https:\");",
        "خروجی: false — نشانی خطرناک پذیرفته نمی‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "javascript");

    add(1046,
        "URL Injection",
        "در این درس «URL Injection» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["URL Injection: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "URL Injection: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "// موضوع: URL Injection\nconst raw = \"javascript:alert(1)\";\nconst url = new URL(raw, location.href);\nconsole.log(url.protocol === \"http:\" || url.protocol === \"https:\");",
        "خروجی: false — نشانی خطرناک پذیرفته نمی‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "javascript");

    add(1047,
        "Safe HTML Output",
        "در این درس «Safe HTML Output» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Safe HTML Output: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Safe HTML Output: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "// موضوع: Safe HTML Output\nfunction escapeHtml(value) {\n  return String(value)\n    .replaceAll(\"&\", \"&amp;\")\n    .replaceAll(\"<\", \"&lt;\")\n    .replaceAll(\">\", \"&gt;\")\n    .replaceAll(String.fromCharCode(34), \"&quot;\");\n}\nconst userInput = \"<img src=x onerror=alert(1)>\";\ndocument.getElementById(\"out\").textContent = userInput;\nconsole.log(escapeHtml(userInput));",
        "نتیجه: ورودی نامعتبر به‌جای اجرا، به‌صورت متن امن نمایش داده می‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "javascript");

    add(1048,
        "Content Security Policy",
        "در این درس «Content Security Policy» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Content Security Policy: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Content Security Policy: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Content Security Policy -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src &apos;self&apos;; img-src &apos;self&apos; https:; script-src &apos;self&apos;; object-src &apos;none&apos;; base-uri &apos;self&apos;\">",
        "نتیجه: سیاست امنیتی محتوا منابع مجاز را محدود کرد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1049,
        "CSP Meta Element",
        "در این درس «CSP Meta Element» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["CSP Meta Element: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "CSP Meta Element: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: CSP Meta Element -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src &apos;self&apos;; img-src &apos;self&apos; https:; script-src &apos;self&apos;; object-src &apos;none&apos;; base-uri &apos;self&apos;\">",
        "نتیجه: سیاست امنیتی محتوا منابع مجاز را محدود کرد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1050,
        "CSP HTTP Headers",
        "در این درس «CSP HTTP Headers» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["CSP HTTP Headers: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "CSP HTTP Headers: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "# CSP HTTP Headers\nContent-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'",
        "نتیجه: هدر HTTP سیاست امنیتی محتوا را برای مرورگر ارسال می‌کند.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "text");

    add(1051,
        "Script Restrictions",
        "در این درس «Script Restrictions» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Script Restrictions: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Script Restrictions: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Script Restrictions -->\n<!-- موضوع: Script Restrictions -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src &apos;self&apos;; img-src &apos;self&apos; https:; script-src &apos;self&apos;\">\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">پیوند خارجی امن</a>\n<iframe src=\"https://example.com\" title=\"محتوای خارجی\" sandbox=\"allow-scripts\"></iframe>",
        "نتیجه: خروجی امن و لایه‌های دفاعی در برابر تزریق و جاسازی ناامن اعمال شد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1052,
        "Inline Script Security",
        "در این درس «Inline Script Security» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Inline Script Security: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Inline Script Security: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Inline Script Security -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"script-src &apos;self&apos;; object-src &apos;none&apos;\">\n<script src=\"app.js\" defer></script>\n<!-- به‌جای onclick درون‌خطی، شنوندهٔ رویداد در فایل جدا بنویسید. -->",
        "نتیجه: CSP اسکریپت درون‌خطی را مسدود و فایل بیرونی امن را مجاز کرد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1053,
        "Subresource Integrity",
        "در این درس «Subresource Integrity» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Subresource Integrity: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Subresource Integrity: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Subresource Integrity -->\n<script src=\"https://cdn.example.com/lib.js\" integrity=\"sha384-abc123\" crossorigin=\"anonymous\" defer></script>\n<link rel=\"stylesheet\" href=\"https://cdn.example.com/site.css\" integrity=\"sha384-def456\" crossorigin=\"anonymous\">",
        "نتیجه: یکپارچگی اسکریپت و استایل با SRI بررسی می‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1054,
        "Cross-Origin Resource Sharing",
        "در این درس «Cross-Origin Resource Sharing» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Cross-Origin Resource Sharing: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Cross-Origin Resource Sharing: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "# Cross-Origin Resource Sharing\nAccess-Control-Allow-Origin: https://app.example.com\nCross-Origin-Resource-Policy: same-origin",
        "نتیجه: هدرهای CORS و CORP دسترسی منابع میان‌دامنه را محدود کردند.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "text");

    add(1055,
        "Cross-Origin Resource Policy",
        "در این درس «Cross-Origin Resource Policy» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Cross-Origin Resource Policy: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Cross-Origin Resource Policy: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "# Cross-Origin Resource Policy\nAccess-Control-Allow-Origin: https://app.example.com\nCross-Origin-Resource-Policy: same-origin",
        "نتیجه: هدرهای CORS و CORP دسترسی منابع میان‌دامنه را محدود کردند.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "text");

    add(1056,
        "iframe sandbox",
        "در این درس «iframe sandbox» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["iframe sandbox: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "iframe sandbox: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: iframe sandbox -->\n<iframe src=\"https://example.com/widget\" title=\"ابزارک خارجی\" sandbox=\"allow-scripts\" referrerpolicy=\"no-referrer\"></iframe>",
        "نتیجه: sandbox دسترسی‌های ابزارک را به حداقل رساند.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1057,
        "iframe allow Attribute",
        "در این درس «iframe allow Attribute» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["iframe allow Attribute: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "iframe allow Attribute: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: iframe allow Attribute -->\n<iframe src=\"https://example.com/map\" title=\"نقشه\" allow=\"geolocation; fullscreen\" sandbox=\"allow-scripts\"></iframe>",
        "نتیجه: فقط مجوزهای لازم به iframe داده شد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1058,
        "Referrer Policy",
        "در این درس «Referrer Policy» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Referrer Policy: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Referrer Policy: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Referrer Policy -->\n<meta name=\"referrer\" content=\"strict-origin-when-cross-origin\">\n<a href=\"https://example.com\" rel=\"noopener noreferrer\">پیوند خارجی</a>",
        "نتیجه: سیاست ارجاع برای صفحه و پیوندها محدود شد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1059,
        "Mixed Content",
        "در این درس «Mixed Content» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Mixed Content: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Mixed Content: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Mixed Content -->\n<img src=\"https://cdn.example.com/photo.jpg\" alt=\"تصویر امن\" width=\"480\" height=\"320\">\n<!-- همهٔ منابع فعال باید https باشند تا محتوای مختلط مسدود نشود. -->",
        "نتیجه: منابع صفحه روی HTTPS بارگذاری شدند.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1060,
        "Secure External Links",
        "در این درس «Secure External Links» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Secure External Links: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Secure External Links: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Secure External Links -->\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">سایت بیرونی</a>",
        "نتیجه: پیوند خارجی در تب جدید بدون دسترسی به window.opener باز می‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1061,
        "rel=\"noopener\"",
        "در این درس «rel=\"noopener\"» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["rel=\"noopener\": خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "rel=\"noopener\": نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: rel=\"noopener\" -->\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">سایت بیرونی</a>",
        "نتیجه: پیوند خارجی در تب جدید بدون دسترسی به window.opener باز می‌شود.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1062,
        "Form Security",
        "در این درس «Form Security» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Form Security: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Form Security: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Form Security -->\n<form action=\"https://example.com/contact\" method=\"post\" autocomplete=\"off\">\n  <label>ایمیل <input type=\"email\" name=\"email\" autocomplete=\"email\"></label>\n  <label>گذرواژه <input type=\"password\" name=\"password\" autocomplete=\"current-password\"></label>\n  <button type=\"submit\">ورود</button>\n</form>",
        "نتیجه: فرم با POST ارسال شد و رفتار autocomplete برای فیلدها مشخص است.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1063,
        "Autocomplete and Sensitive Fields",
        "در این درس «Autocomplete and Sensitive Fields» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Autocomplete and Sensitive Fields: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Autocomplete and Sensitive Fields: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Autocomplete and Sensitive Fields -->\n<label>گذرواژه <input type=\"password\" name=\"password\" autocomplete=\"current-password\"></label>\n<label>کد امنیتی <input type=\"text\" name=\"otp\" autocomplete=\"one-time-code\"></label>",
        "نتیجه: فیلدهای حساس مقدار autocomplete مناسب و امن دارند.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1064,
        "Clickjacking Protection",
        "در این درس «Clickjacking Protection» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Clickjacking Protection: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Clickjacking Protection: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "# Clickjacking Protection\nX-Frame-Options: DENY\nContent-Security-Policy: frame-ancestors 'none'",
        "نتیجه: صفحه از قرار گرفتن در iframe سایت‌های دیگر محافظت شد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "text");

    add(1065,
        "Secure Embedding",
        "در این درس «Secure Embedding» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["Secure Embedding: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "Secure Embedding: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: Secure Embedding -->\n<iframe src=\"https://example.com/embed\" title=\"محتوای امن\" sandbox=\"allow-scripts allow-same-origin\" referrerpolicy=\"no-referrer\" loading=\"lazy\"></iframe>",
        "نتیجه: جاسازی با sandbox، عنوان و referrerpolicy امن شد.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

    add(1066,
        "HTML Security Best Practices",
        "در این درس «HTML Security Best Practices» را بررسی می‌کنیم. امنیت HTML از ورودی نامعتبر، تزریق کد و جاسازی ناامن جلوگیری می‌کند.",
        ["HTML Security Best Practices: خروجی کاربر باید escape شود و CSP، sandbox و SRI لایه‌های دفاعی می‌سازند.", "HTML Security Best Practices: نشت referrer، mixed content و لینک‌های خارجی ناامن باید کنترل شوند.", "کاربرد عملی: ساخت فرم امن، جاسازی امن و نمایش محتوای کاربر بدون XSS."],
        "<!-- موضوع: HTML Security Best Practices -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src &apos;self&apos;; img-src &apos;self&apos; https:; object-src &apos;none&apos; base-uri &apos;self&apos;\">\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\">پیوند خارجی امن</a>\n<form action=\"/contact\" method=\"post\"><label>ایمیل <input type=\"email\" name=\"email\" autocomplete=\"email\"></label><button>ارسال</button></form>\n<iframe src=\"https://example.com\" title=\"محتوای خارجی\" sandbox=\"allow-scripts\"></iframe>",
        "نتیجه: CSP، پیوند امن، فرم POST و sandbox لایه‌های دفاعی را ترکیب کردند.",
        "هیچ ورودی کاربر را بدون escape در HTML قرار ندهید و CSP را به‌صورت سخت‌گیرانه تنظیم کنید.",
        "html");

})();
