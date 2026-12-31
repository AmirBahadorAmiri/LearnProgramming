(function () {
    const add = htmlGroup("54. Progressive Web Apps and Web App Metadata");

    add(1286,
        "Introduction to Progressive Web Apps",
        "در این درس «Introduction to Progressive Web Apps» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["Introduction to Progressive Web Apps: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "Introduction to Progressive Web Apps: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "<!-- موضوع: Introduction to Progressive Web Apps -->\n<link rel=\"manifest\" href=\"manifest.json\">\n<meta name=\"theme-color\" content=\"#2563eb\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<main><h1>برنامهٔ وب نصب‌پذیر</h1></main>\n<script>\n  if (\"serviceWorker\" in navigator) navigator.serviceWorker.register(\"sw.js\");\n</script>",
        "نتیجه: شرایط پایهٔ نصب شامل مانیفست، HTTPS و سرویس‌ورکر فراهم شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "html");

    add(1287,
        "Web App Manifest",
        "در این درس «Web App Manifest» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["Web App Manifest: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "Web App Manifest: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "<!-- موضوع: Web App Manifest -->\n<link rel=\"manifest\" href=\"manifest.json\">\n<meta name=\"theme-color\" content=\"#2563eb\">",
        "نتیجه: مانیفست و رنگ قالب برنامه معرفی شدند.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "html");

    add(1288,
        "manifest.json",
        "در این درس «manifest.json» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["manifest.json: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "manifest.json: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: manifest.json\n{\n  \"name\": \"برنامهٔ نمونه\",\n  \"short_name\": \"نمونه\",\n  \"start_url\": \"/\",\n  \"display\": \"standalone\",\n  \"background_color\": \"#ffffff\",\n  \"theme_color\": \"#2563eb\",\n  \"icons\": [{ \"src\": \"icons/192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" }]\n}",
        "نتیجه: فایل manifest.json برای نصب برنامه تعریف شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1289,
        "Manifest Linking",
        "در این درس «Manifest Linking» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["Manifest Linking: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "Manifest Linking: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "<!-- موضوع: Manifest Linking -->\n<link rel=\"manifest\" href=\"manifest.json\">",
        "نتیجه: فایل مانیفست به سند متصل شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "html");

    add(1290,
        "name and short_name",
        "در این درس «name and short_name» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["name and short_name: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "name and short_name: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: name and short_name\n\"name\": \"فروشگاه من — برنامهٔ خرید\",\n\"short_name\": \"فروشگاه\"",
        "نتیجه: نام کامل و نام کوتاه برنامه تعریف شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1291,
        "start_url",
        "در این درس «start_url» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["start_url: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "start_url: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: start_url\n\"start_url\": \"/?source=pwa\"",
        "نتیجه: نشانی شروع برنامه برای اجرای نصب‌شده تعیین شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1292,
        "scope",
        "در این درس «scope» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["scope: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "scope: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: scope\n\"scope\": \"/app/\"",
        "نتیجه: محدودهٔ نشانی‌های داخل برنامه مشخص شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1293,
        "display Modes",
        "در این درس «display Modes» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["display Modes: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "display Modes: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: display Modes\n\"display\": \"standalone\"",
        "نتیجه: برنامه بدون نوار مرورگر و در پنجرهٔ مستقل اجرا می‌شود.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1294,
        "display_override",
        "در این درس «display_override» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["display_override: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "display_override: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: display_override\n\"display_override\": [\"window-controls-overlay\", \"standalone\"]",
        "نتیجه: حالت‌های نمایشی جایگزین با اولویت تعریف شدند.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1295,
        "theme_color",
        "در این درس «theme_color» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["theme_color: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "theme_color: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "<!-- موضوع: theme_color -->\n<meta name=\"theme-color\" content=\"#2563eb\">\n<!-- \"theme_color\": \"#2563eb\" در manifest.json -->",
        "نتیجه: رنگ نوار مرورگر و قالب برنامه تنظیم شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "html");

    add(1296,
        "background_color",
        "در این درس «background_color» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["background_color: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "background_color: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: background_color\n\"background_color\": \"#ffffff\"",
        "نتیجه: رنگ پس‌زمینهٔ صفحهٔ شروع برنامه تعیین شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1297,
        "icons",
        "در این درس «icons» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["icons: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "icons: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: icons\n\"icons\": [\n  { \"src\": \"icons/192.png\", \"sizes\": \"192x192\", \"type\": \"image/png\" },\n  { \"src\": \"icons/512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\" }\n]",
        "نتیجه: آیکون‌های ۱۹۲ و ۵۱۲ پیکسلی برای نصب تعریف شدند.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1298,
        "maskable Icons",
        "در این درس «maskable Icons» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["maskable Icons: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "maskable Icons: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: maskable Icons\n\"icons\": [{ \"src\": \"icons/mask-512.png\", \"sizes\": \"512x512\", \"type\": \"image/png\", \"purpose\": \"maskable\" }]",
        "نتیجه: آیکون maskable با حاشیهٔ امن آماده شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1299,
        "screenshots",
        "در این درس «screenshots» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["screenshots: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "screenshots: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: screenshots\n\"screenshots\": [{ \"src\": \"screenshots/home.png\", \"sizes\": \"1080x1920\", \"type\": \"image/png\", \"form_factor\": \"narrow\" }]",
        "نتیجه: تصویر صفحهٔ برنامه برای فهرست نصب اضافه شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1300,
        "shortcuts",
        "در این درس «shortcuts» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["shortcuts: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "shortcuts: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: shortcuts\n\"shortcuts\": [{ \"name\": \"افزودن\", \"url\": \"/new\", \"icons\": [{ \"src\": \"icons/add.png\", \"sizes\": \"96x96\" }] }]",
        "نتیجه: میان‌بر اجرای سریع در مانیفست تعریف شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1301,
        "related_applications",
        "در این درس «related_applications» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["related_applications: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "related_applications: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: related_applications\n\"related_applications\": [{ \"platform\": \"play\", \"url\": \"https://play.google.com/store/apps/details?id=com.example.app\" }],\n\"prefer_related_applications\": false",
        "نتیجه: برنامهٔ مرتبط معرفی و اولویت برنامهٔ وب حفظ شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1302,
        "prefer_related_applications",
        "در این درس «prefer_related_applications» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["prefer_related_applications: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "prefer_related_applications: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: prefer_related_applications\n\"related_applications\": [{ \"platform\": \"play\", \"url\": \"https://play.google.com/store/apps/details?id=com.example.app\" }],\n\"prefer_related_applications\": false",
        "نتیجه: برنامهٔ مرتبط معرفی و اولویت برنامهٔ وب حفظ شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "text");

    add(1303,
        "Service Worker Integration",
        "در این درس «Service Worker Integration» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["Service Worker Integration: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "Service Worker Integration: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: Service Worker Integration\nif (\"serviceWorker\" in navigator) {\n  navigator.serviceWorker.register(\"sw.js\").then(() => console.log(\"سرویس‌ورکر ثبت شد\"));\n}",
        "نتیجه: سرویس‌ورکر برای کش و کار آفلاین ثبت شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "javascript");

    add(1304,
        "Installability",
        "در این درس «Installability» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["Installability: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "Installability: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "<!-- موضوع: Installability -->\n<link rel=\"manifest\" href=\"manifest.json\">\n<meta name=\"theme-color\" content=\"#2563eb\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<main><h1>برنامهٔ وب نصب‌پذیر</h1></main>\n<script>\n  if (\"serviceWorker\" in navigator) navigator.serviceWorker.register(\"sw.js\");\n</script>",
        "نتیجه: شرایط پایهٔ نصب شامل مانیفست، HTTPS و سرویس‌ورکر فراهم شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "html");

    add(1305,
        "Offline Capabilities",
        "در این درس «Offline Capabilities» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["Offline Capabilities: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "Offline Capabilities: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "// موضوع: Offline Capabilities\nif (\"serviceWorker\" in navigator) {\n  navigator.serviceWorker.register(\"sw.js\").then(() => console.log(\"سرویس‌ورکر ثبت شد\"));\n}",
        "نتیجه: سرویس‌ورکر برای کش و کار آفلاین ثبت شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "javascript");

    add(1306,
        "PWA Metadata Best Practices",
        "در این درس «PWA Metadata Best Practices» را بررسی می‌کنیم. برنامه‌های وب پیش‌رو با manifest، آیکون و Service Worker تجربه‌ای شبیه اپلیکیشن نصب‌پذیر می‌سازند.",
        ["PWA Metadata Best Practices: Web App Manifest نام، رنگ، آیکون، شروع و حالت نمایش برنامه را تعیین می‌کند.", "PWA Metadata Best Practices: Service Worker، manifest معتبر و HTTPS امکان نصب و کار آفلاین را فراهم می‌کنند.", "کاربرد عملی: تبدیل سایت به PWA نصب‌پذیر و قابل استفاده در حالت آفلاین."],
        "<!-- موضوع: PWA Metadata Best Practices -->\n<link rel=\"manifest\" href=\"manifest.json\">\n<meta name=\"theme-color\" content=\"#2563eb\">\n<link rel=\"apple-touch-icon\" href=\"icons/apple-touch-icon.png\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
        "نتیجه: متادیتای لازم برای نصب و ظاهر برنامه تنظیم شد.",
        "manifest را درست لینک کنید، آیکون‌های پوشش‌دهنده و maskable بگذارید و آفلاین را واقعی تست کنید.",
        "html");

})();
