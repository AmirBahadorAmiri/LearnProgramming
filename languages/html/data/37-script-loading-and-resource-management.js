(function () {
    const add = htmlGroup("37. Script Loading and Resource Management");

    add(848,
        "Script Loading Behavior",
        "در این درس «Script Loading Behavior» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Script Loading Behavior: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Script Loading Behavior: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Script Loading Behavior -->\n<!-- موضوع: Script Loading Behavior -->\n<script src=\"app.js\" defer></script>\n<link rel=\"preload\" href=\"app.js\" as=\"script\">\n<link rel=\"preconnect\" href=\"https://cdn.example.com\">",
        "نتیجه: منبع یا اسکریپت با روش بارگذاری مناسب دریافت شد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(849,
        "Blocking Scripts",
        "در این درس «Blocking Scripts» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Blocking Scripts: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Blocking Scripts: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Blocking Scripts -->\n<script src=\"slow.js\"></script>\n<p>تا زمانی که اسکریپت مسدودکننده اجرا نشود، پارسر HTML متوقف می‌ماند.</p>",
        "نتیجه: اسکریپت معمولی بدون defer اجرای پارسر را متوقف می‌کند.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(850,
        "async Attribute",
        "در این درس «async Attribute» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["async Attribute: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "async Attribute: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: async Attribute -->\n<script src=\"app.js\" async></script>",
        "نتیجه: رفتار بارگذاری اسکریپت با صفت async کنترل می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(851,
        "defer Attribute",
        "در این درس «defer Attribute» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["defer Attribute: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "defer Attribute: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: defer Attribute -->\n<script src=\"app.js\" defer></script>",
        "نتیجه: رفتار بارگذاری اسکریپت با صفت defer کنترل می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(852,
        "Async Scripts",
        "در این درس «Async Scripts» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Async Scripts: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Async Scripts: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Async Scripts -->\n<script src=\"analytics.js\" async></script>",
        "نتیجه: اسکریپت async به‌محض آماده شدن اجرا می‌شود و ترتیب تضمینی ندارد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(853,
        "Deferred Scripts",
        "در این درس «Deferred Scripts» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Deferred Scripts: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Deferred Scripts: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Deferred Scripts -->\n<script src=\"app.js\" defer></script>\n<script src=\"ui.js\" defer></script>",
        "نتیجه: اسکریپت‌های defer پس از پارس HTML و به ترتیب اجرا می‌شوند.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(854,
        "Module Script Loading",
        "در این درس «Module Script Loading» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Module Script Loading: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Module Script Loading: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Module Script Loading -->\n<link rel=\"modulepreload\" href=\"app.js\">\n<script type=\"module\" src=\"app.js\"></script>",
        "نتیجه: ماژول پیش‌بارگذاری و سپس اجرا می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(855,
        "Module Preloading",
        "در این درس «Module Preloading» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Module Preloading: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Module Preloading: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Module Preloading -->\n<link rel=\"modulepreload\" href=\"app.js\">\n<script type=\"module\" src=\"app.js\"></script>",
        "نتیجه: ماژول پیش‌بارگذاری و سپس اجرا می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(856,
        "fetchpriority Attribute",
        "در این درس «fetchpriority Attribute» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["fetchpriority Attribute: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "fetchpriority Attribute: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: fetchpriority Attribute -->\n<script src=\"critical.js\" fetchpriority=\"high\"></script>",
        "نتیجه: رفتار بارگذاری اسکریپت با صفت fetchpriority کنترل می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(857,
        "crossorigin Attribute",
        "در این درس «crossorigin Attribute» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["crossorigin Attribute: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "crossorigin Attribute: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: crossorigin Attribute -->\n<script src=\"https://cdn.example.com/lib.js\" crossorigin=\"anonymous\" integrity=\"sha384-abc123\"></script>",
        "نتیجه: رفتار بارگذاری اسکریپت با صفت crossorigin کنترل می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(858,
        "integrity Attribute",
        "در این درس «integrity Attribute» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["integrity Attribute: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "integrity Attribute: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: integrity Attribute -->\n<script src=\"https://cdn.example.com/lib.js\" integrity=\"sha384-abc123\" crossorigin=\"anonymous\"></script>",
        "نتیجه: رفتار بارگذاری اسکریپت با صفت integrity کنترل می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(859,
        "Subresource Integrity",
        "در این درس «Subresource Integrity» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Subresource Integrity: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Subresource Integrity: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Subresource Integrity -->\n<script src=\"https://cdn.example.com/lib.js\" integrity=\"sha384-abc123\" crossorigin=\"anonymous\"></script>",
        "نتیجه: مرورگر پیش از اجرا هش یکپارچگی فایل را بررسی می‌کند.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(860,
        "referrerpolicy Attribute",
        "در این درس «referrerpolicy Attribute» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["referrerpolicy Attribute: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "referrerpolicy Attribute: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: referrerpolicy Attribute -->\n<script src=\"https://cdn.example.com/lib.js\" referrerpolicy=\"no-referrer\"></script>",
        "نتیجه: رفتار بارگذاری اسکریپت با صفت referrerpolicy کنترل می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(861,
        "Cross-Origin Script Loading",
        "در این درس «Cross-Origin Script Loading» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Cross-Origin Script Loading: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Cross-Origin Script Loading: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Cross-Origin Script Loading -->\n<script src=\"https://cdn.example.com/lib.js\" crossorigin=\"anonymous\"></script>\n<link rel=\"preconnect\" href=\"https://cdn.example.com\" crossorigin>",
        "نتیجه: درخواست CORS و اتصال پیشین به CDN تنظیم شد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(862,
        "Dynamic Script Loading",
        "در این درس «Dynamic Script Loading» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Dynamic Script Loading: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Dynamic Script Loading: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "// موضوع: Dynamic Script Loading\nconst script = document.createElement(\"script\");\nscript.src = \"widget.js\";\nscript.async = true;\nscript.onload = () => console.log(\"بارگذاری شد\");\ndocument.body.appendChild(script);",
        "نتیجه: اسکریپت به‌صورت پویا ساخته و به سند اضافه شد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "javascript");

    add(863,
        "Resource Hints",
        "در این درس «Resource Hints» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Resource Hints: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Resource Hints: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Resource Hints -->\n<link rel=\"preconnect\" href=\"https://cdn.example.com\">\n<link rel=\"dns-prefetch\" href=\"//fonts.example.com\">\n<link rel=\"preload\" href=\"hero.avif\" as=\"image\">\n<link rel=\"prefetch\" href=\"next.html\" as=\"document\">",
        "نتیجه: چهار راهنمای منبع برای بهبود سرعت بارگذاری استفاده شد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(864,
        "preload",
        "در این درس «preload» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["preload: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "preload: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: preload -->\n<link rel=\"preload\" href=\"app.js\" as=\"script\">\n<script src=\"app.js\" defer></script>",
        "نتیجه: اسکریپت با اولویت بالا پیش‌بارگذاری شد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(865,
        "prefetch",
        "در این درس «prefetch» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["prefetch: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "prefetch: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: prefetch -->\n<link rel=\"prefetch\" href=\"next-page.html\" as=\"document\">",
        "نتیجه: صفحهٔ بعدی در زمان آزاد مرورگر پیش‌بارگذاری می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(866,
        "preconnect",
        "در این درس «preconnect» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["preconnect: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "preconnect: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: preconnect -->\n<link rel=\"preconnect\" href=\"https://cdn.example.com\" crossorigin>",
        "نتیجه: اتصال شبکه به دامنهٔ CDN زودتر برقرار شد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(867,
        "dns-prefetch",
        "در این درس «dns-prefetch» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["dns-prefetch: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "dns-prefetch: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: dns-prefetch -->\n<link rel=\"prefetch\" href=\"next-page.html\" as=\"document\">",
        "نتیجه: صفحهٔ بعدی در زمان آزاد مرورگر پیش‌بارگذاری می‌شود.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(868,
        "Performance Considerations",
        "در این درس «Performance Considerations» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Performance Considerations: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Performance Considerations: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Performance Considerations -->\n<!-- موضوع: Performance Considerations -->\n<script src=\"app.js\" defer></script>\n<link rel=\"preload\" href=\"app.js\" as=\"script\">\n<link rel=\"preconnect\" href=\"https://cdn.example.com\">",
        "نتیجه: منبع یا اسکریپت با روش بارگذاری مناسب دریافت شد.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

    add(869,
        "Script Security Best Practices",
        "در این درس «Script Security Best Practices» را بررسی می‌کنیم. بارگذاری بهینهٔ اسکریپت‌ها و منابع، سرعت و ترتیب اجرای صفحه را کنترل می‌کند.",
        ["Script Security Best Practices: async و defer رفتار بارگذاری اسکریپت را تغییر می‌دهند و ماژول‌ها وابستگی‌ها را مدیریت می‌کنند.", "Script Security Best Practices: integrity، crossorigin، referrerpolicy و resource hints امنیت و کارایی را بهبود می‌دهند.", "کاربرد عملی: بارگذاری سریع کتابخانه‌ها، ماژول‌ها و منابع خارجی."],
        "<!-- موضوع: Script Security Best Practices -->\n<meta http-equiv=\"Content-Security-Policy\" content=\"default-src &apos;self&apos;; script-src &apos;self&apos; https://cdn.example.com\">\n<script src=\"https://cdn.example.com/lib.js\" integrity=\"sha384-abc123\" crossorigin=\"anonymous\" defer></script>",
        "نتیجه: CSP دامنهٔ مجاز اسکریپت را محدود و SRI یکپارچگی را تضمین می‌کند.",
        "اسکریپت‌های ضروری را با defer بارگذاری کنید و برای منابع خارجی از SRI استفاده کنید.",
        "html");

})();
