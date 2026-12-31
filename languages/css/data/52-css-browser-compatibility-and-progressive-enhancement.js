(function () {
    const add = cssGroup("52. CSS Browser Compatibility and Progressive Enhancement");

    add(1429,
        "Browser Compatibility",
        "در این درس «Browser Compatibility» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Browser Compatibility: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Browser Compatibility: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Browser Compatibility */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Browser Compatibility با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1430,
        "CSS Feature Support",
        "در این درس «CSS Feature Support» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["CSS Feature Support: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "CSS Feature Support: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* CSS Feature Support */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: CSS Feature Support با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1431,
        "CSS Compatibility Tables",
        "در این درس «CSS Compatibility Tables» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["CSS Compatibility Tables: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "CSS Compatibility Tables: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* CSS Compatibility Tables */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: CSS Compatibility Tables با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1432,
        "Vendor Prefixes",
        "در این درس «Vendor Prefixes» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Vendor Prefixes: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Vendor Prefixes: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Vendor Prefixes */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Vendor Prefixes با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1433,
        "-webkit- Prefix",
        "در این درس «-webkit- Prefix» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["-webkit- Prefix: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "-webkit- Prefix: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* -webkit- Prefix */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: -webkit- Prefix با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1434,
        "-moz- Prefix",
        "در این درس «-moz- Prefix» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["-moz- Prefix: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "-moz- Prefix: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* -moz- Prefix */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: -moz- Prefix با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1435,
        "-ms- Prefix",
        "در این درس «-ms- Prefix» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["-ms- Prefix: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "-ms- Prefix: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* -ms- Prefix */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: -ms- Prefix با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1436,
        "-o- Prefix",
        "در این درس «-o- Prefix» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["-o- Prefix: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "-o- Prefix: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* -o- Prefix */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: -o- Prefix با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1437,
        "Autoprefixer",
        "در این درس «Autoprefixer» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Autoprefixer: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Autoprefixer: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Autoprefixer */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Autoprefixer با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1438,
        "PostCSS",
        "در این درس «PostCSS» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["PostCSS: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "PostCSS: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* PostCSS */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: PostCSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1439,
        "@supports",
        "در این درس «@supports» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["@supports: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "@supports: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Focus: #1439 @supports */\n@supports (display: grid) {\n  .layout {\n    display: grid;\n  }\n}",
        "نتیجه: دستور @supports در CSS استفاده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1440,
        "Feature Detection",
        "در این درس «Feature Detection» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Feature Detection: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Feature Detection: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Feature Detection */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Feature Detection با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1441,
        "Progressive Enhancement",
        "در این درس «Progressive Enhancement» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Progressive Enhancement: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Progressive Enhancement: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Progressive Enhancement */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Progressive Enhancement با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1442,
        "Graceful Degradation",
        "در این درس «Graceful Degradation» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Graceful Degradation: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Graceful Degradation: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Graceful Degradation */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Graceful Degradation با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1443,
        "Fallback Declarations",
        "در این درس «Fallback Declarations» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Fallback Declarations: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Fallback Declarations: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Fallback Declarations */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Fallback Declarations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1444,
        "Fallback Layouts",
        "در این درس «Fallback Layouts» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Fallback Layouts: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Fallback Layouts: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Fallback Layouts */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Fallback Layouts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1445,
        "Browser-Specific Differences",
        "در این درس «Browser-Specific Differences» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Browser-Specific Differences: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Browser-Specific Differences: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Browser-Specific Differences */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Browser-Specific Differences با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1446,
        "Cross-Browser Testing",
        "در این درس «Cross-Browser Testing» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["Cross-Browser Testing: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "Cross-Browser Testing: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* Cross-Browser Testing */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: Cross-Browser Testing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

    add(1447,
        "CSS Compatibility Best Practices",
        "در این درس «CSS Compatibility Best Practices» را بررسی می‌کنیم. سازگاری مرورگر و ارتقای تدریجی تضمین می‌کنند رابط در مرورگرها و قابلیت‌های مختلف به‌درستی کار کند.",
        ["CSS Compatibility Best Practices: کدهای vendor prefix، @supports و تشخیص قابلیت امکان استفادهٔ ایمن از ویژگی‌های جدید را می‌دهند.", "CSS Compatibility Best Practices: ارتقای تدریجی از پایهٔ کارکردی شروع می‌کند و قابلیت‌های پیشرفته را اضافه می‌کند؛ تنزل تدریجی از نسخهٔ کامل به fallback می‌رسد.", "کاربرد عملی: برای پروژه‌ها مرورگرهای هدف را مشخص کنید، fallbackهای منطقی بنویسید و با ابزارهایی مانند Can I Use و تست واقعی بررسی نمایید."],
        "/* CSS Compatibility Best Practices */\n.card {\n  display: flex;\n  display: grid;\n  gap: 1rem;\n}\n@supports (backdrop-filter: blur(8px)) {\n  .card {\n    backdrop-filter: blur(8px);\n  }\n}",
        "نتیجه: CSS Compatibility Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "انتخاب مرورگرهای پشتیبانی‌شده را مستند کنید و ویژگی‌های آزمایشی را پشت @supports یا به‌صورت تدریجی به کار ببرید.",
        "css");

})();
