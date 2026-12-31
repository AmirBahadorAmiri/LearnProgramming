(function () {
    const add = cssGroup("48. CSS Accessibility");

    add(1324,
        "Introduction to CSS Accessibility",
        "در این درس «Introduction to CSS Accessibility» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Introduction to CSS Accessibility: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Introduction to CSS Accessibility: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Introduction to CSS Accessibility */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Introduction to CSS Accessibility با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1325,
        "Accessible Visual Design",
        "در این درس «Accessible Visual Design» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Accessible Visual Design: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Accessible Visual Design: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Accessible Visual Design */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Accessible Visual Design با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1326,
        "Color Contrast",
        "در این درس «Color Contrast» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Color Contrast: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Color Contrast: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Focus: #1326 Color Contrast */\np {\n  color: #ffffff;\n  background-color: #1e293b;\n}",
        "نتیجه: متن سفید روی پس‌زمینهٔ تیره کنتراست بالایی دارد.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1327,
        "Text Contrast",
        "در این درس «Text Contrast» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Text Contrast: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Text Contrast: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Text Contrast */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Text Contrast با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1328,
        "Focus Indicators",
        "در این درس «Focus Indicators» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Focus Indicators: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Focus Indicators: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Focus Indicators */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Focus Indicators با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1329,
        ":focus-visible",
        "در این درس «:focus-visible» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        [":focus-visible: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", ":focus-visible: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Focus: #1329 :focus-visible */\nbutton:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}",
        "نتیجه: :focus-visible در صفحه اعمال می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1330,
        "Keyboard Navigation Styling",
        "در این درس «Keyboard Navigation Styling» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Keyboard Navigation Styling: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Keyboard Navigation Styling: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Keyboard Navigation Styling */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Keyboard Navigation Styling با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1331,
        "Focus Management Considerations",
        "در این درس «Focus Management Considerations» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Focus Management Considerations: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Focus Management Considerations: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Focus Management Considerations */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Focus Management Considerations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1332,
        "Reduced Motion",
        "در این درس «Reduced Motion» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Reduced Motion: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Reduced Motion: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Reduced Motion */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Reduced Motion با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1333,
        "prefers-reduced-motion",
        "در این درس «prefers-reduced-motion» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["prefers-reduced-motion: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "prefers-reduced-motion: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* prefers-reduced-motion */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: prefers-reduced-motion با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1334,
        "High Contrast Preferences",
        "در این درس «High Contrast Preferences» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["High Contrast Preferences: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "High Contrast Preferences: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* High Contrast Preferences */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: High Contrast Preferences با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1335,
        "prefers-contrast",
        "در این درس «prefers-contrast» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["prefers-contrast: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "prefers-contrast: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* prefers-contrast */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: prefers-contrast با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1336,
        "forced-colors",
        "در این درس «forced-colors» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["forced-colors: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "forced-colors: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* forced-colors */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "نتیجه: فوکوس واضح و احترام به کاهش حرکت برای کاربران فراهم شده است.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1337,
        "Color Scheme Preferences",
        "در این درس «Color Scheme Preferences» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Color Scheme Preferences: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Color Scheme Preferences: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Color Scheme Preferences */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "نتیجه: فوکوس واضح و احترام به کاهش حرکت برای کاربران فراهم شده است.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1338,
        "prefers-color-scheme",
        "در این درس «prefers-color-scheme» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["prefers-color-scheme: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "prefers-color-scheme: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* prefers-color-scheme */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "نتیجه: فوکوس واضح و احترام به کاهش حرکت برای کاربران فراهم شده است.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1339,
        "Light and Dark Themes",
        "در این درس «Light and Dark Themes» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Light and Dark Themes: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Light and Dark Themes: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Light and Dark Themes */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "نتیجه: فوکوس واضح و احترام به کاهش حرکت برای کاربران فراهم شده است.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1340,
        "Color Independence",
        "در این درس «Color Independence» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Color Independence: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Color Independence: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Color Independence */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "نتیجه: فوکوس واضح و احترام به کاهش حرکت برای کاربران فراهم شده است.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1341,
        "Text Resizing",
        "در این درس «Text Resizing» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Text Resizing: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Text Resizing: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Text Resizing */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Text Resizing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1342,
        "Responsive Typography",
        "در این درس «Responsive Typography» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Responsive Typography: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Responsive Typography: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Focus: #1342 Responsive Typography */\nh1 {\n  font-size: clamp(1.75rem, 4vw, 3rem);\n  line-height: 1.2;\n}",
        "نتیجه: Responsive Typography در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1343,
        "Readability and Line Length",
        "در این درس «Readability and Line Length» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Readability and Line Length: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Readability and Line Length: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Readability and Line Length */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Readability and Line Length با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1344,
        "Accessible Forms",
        "در این درس «Accessible Forms» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Accessible Forms: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Accessible Forms: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Accessible Forms */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Accessible Forms با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1345,
        "Accessible Links",
        "در این درس «Accessible Links» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Accessible Links: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Accessible Links: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Accessible Links */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Accessible Links با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1346,
        "Accessible Buttons",
        "در این درس «Accessible Buttons» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Accessible Buttons: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Accessible Buttons: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Accessible Buttons */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Accessible Buttons با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1347,
        "Screen Reader Considerations",
        "در این درس «Screen Reader Considerations» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Screen Reader Considerations: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Screen Reader Considerations: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Screen Reader Considerations */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-reduced-motion: reduce) {\n  *,\n  *::before,\n  *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}",
        "نتیجه: فوکوس واضح و احترام به کاهش حرکت برای کاربران فراهم شده است.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1348,
        "Generated Content Accessibility",
        "در این درس «Generated Content Accessibility» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Generated Content Accessibility: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Generated Content Accessibility: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Generated Content Accessibility */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Generated Content Accessibility با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1349,
        "Hidden Content Considerations",
        "در این درس «Hidden Content Considerations» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Hidden Content Considerations: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Hidden Content Considerations: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Hidden Content Considerations */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Hidden Content Considerations با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1350,
        "Zoom and Reflow",
        "در این درس «Zoom and Reflow» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Zoom and Reflow: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Zoom and Reflow: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Zoom and Reflow */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Zoom and Reflow با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1351,
        "Touch Target Sizes",
        "در این درس «Touch Target Sizes» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Touch Target Sizes: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Touch Target Sizes: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Touch Target Sizes */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Touch Target Sizes با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1352,
        "Accessibility Testing",
        "در این درس «Accessibility Testing» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["Accessibility Testing: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "Accessibility Testing: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* Accessibility Testing */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: Accessibility Testing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

    add(1353,
        "CSS Accessibility Best Practices",
        "در این درس «CSS Accessibility Best Practices» را بررسی می‌کنیم. CSS نقش کلیدی در دسترس‌پذیری دارد: کنتراست رنگ، خوانایی، فوکوس قابل مشاهده، حرکت کنترل‌شده و ساختار قابل استفاده برای همهٔ کاربران.",
        ["CSS Accessibility Best Practices: کنتراست کافی، اندازهٔ متن انعطاف‌پذیر، طول خط مناسب و حالت‌های فوکوس واضح خوانایی و ناوبری را ممکن می‌کنند.", "CSS Accessibility Best Practices: media queryهای ترجیحی مانند prefers-reduced-motion، prefers-contrast، forced-colors و prefers-color-scheme تنظیمات کاربر را محترم می‌شمارند.", "کاربرد عملی: برای فرم‌ها، لینک‌ها، دکمه‌ها و محتوای پویا حالت‌های دسترس‌پذیر طراحی کنید و رابط را با کیبورد و صفحه‌خوان تست نمایید."],
        "/* CSS Accessibility Best Practices */\n:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 3px;\n}\n@media (prefers-contrast: more) {\n  :root {\n    --border: #000000;\n  }\n}",
        "نتیجه: CSS Accessibility Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "دسترس‌پذیری را فقط با ابزار خودکار بسنجید کافی نیست؛ تست دستی با کیبورد، زوم و تنظیمات سیستم ضروری است.",
        "css");

})();
