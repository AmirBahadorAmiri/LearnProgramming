(function () {
    const add = cssGroup("51. CSS Optimization and Performance");

    add(1402,
        "Introduction to CSS Optimization",
        "در این درس «Introduction to CSS Optimization» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Introduction to CSS Optimization: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Introduction to CSS Optimization: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Introduction to CSS Optimization */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Introduction to CSS Optimization با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1403,
        "CSS File Size",
        "در این درس «CSS File Size» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS File Size: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS File Size: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS File Size */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: CSS File Size با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1404,
        "Minifying CSS",
        "در این درس «Minifying CSS» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Minifying CSS: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Minifying CSS: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Minifying CSS */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Minifying CSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1405,
        "CSS Compression",
        "در این درس «CSS Compression» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS Compression: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS Compression: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS Compression */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: CSS Compression با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1406,
        "Removing Unused CSS",
        "در این درس «Removing Unused CSS» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Removing Unused CSS: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Removing Unused CSS: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Removing Unused CSS */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Removing Unused CSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1407,
        "Critical CSS",
        "در این درس «Critical CSS» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Critical CSS: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Critical CSS: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Critical CSS */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Critical CSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1408,
        "Render-Blocking Stylesheets",
        "در این درس «Render-Blocking Stylesheets» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Render-Blocking Stylesheets: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Render-Blocking Stylesheets: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Render-Blocking Stylesheets */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Render-Blocking Stylesheets با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1409,
        "CSS Loading Strategies",
        "در این درس «CSS Loading Strategies» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS Loading Strategies: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS Loading Strategies: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS Loading Strategies */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: CSS Loading Strategies با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1410,
        "CSS Code Splitting",
        "در این درس «CSS Code Splitting» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS Code Splitting: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS Code Splitting: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS Code Splitting */\n.heavy-section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 600px;\n}\n.animated {\n  will-change: transform, opacity;\n}",
        "نتیجه: content-visibility و will-change رندر بخش‌های سنگین را بهینه می‌کنند.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1411,
        "CSS Bundling",
        "در این درس «CSS Bundling» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS Bundling: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS Bundling: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS Bundling */\n.heavy-section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 600px;\n}\n.animated {\n  will-change: transform, opacity;\n}",
        "نتیجه: content-visibility و will-change رندر بخش‌های سنگین را بهینه می‌کنند.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1412,
        "CSS Caching",
        "در این درس «CSS Caching» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS Caching: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS Caching: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS Caching */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: CSS Caching با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1413,
        "Selector Performance",
        "در این درس «Selector Performance» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Selector Performance: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Selector Performance: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Focus: #1413 Selector Performance */\n.nav a {\n  color: #0f172a;\n}",
        "نتیجه: انتخابگرهای ساده و کم‌عمق سریع‌تر تطبیق می‌یابند.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1414,
        "Style Recalculation",
        "در این درس «Style Recalculation» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Style Recalculation: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Style Recalculation: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Style Recalculation */\n.heavy-section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 600px;\n}\n.animated {\n  will-change: transform, opacity;\n}",
        "نتیجه: content-visibility و will-change رندر بخش‌های سنگین را بهینه می‌کنند.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1415,
        "Layout Reflow",
        "در این درس «Layout Reflow» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Layout Reflow: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Layout Reflow: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Layout Reflow */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Layout Reflow با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1416,
        "Paint and Compositing",
        "در این درس «Paint and Compositing» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Paint and Compositing: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Paint and Compositing: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Paint and Compositing */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Paint and Compositing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1417,
        "Layout Thrashing",
        "در این درس «Layout Thrashing» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Layout Thrashing: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Layout Thrashing: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Layout Thrashing */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Layout Thrashing با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1418,
        "Animation Performance",
        "در این درس «Animation Performance» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Animation Performance: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Animation Performance: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Animation Performance */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Animation Performance با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1419,
        "Transform and Opacity Optimization",
        "در این درس «Transform and Opacity Optimization» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Transform and Opacity Optimization: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Transform and Opacity Optimization: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Transform and Opacity Optimization */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Transform and Opacity Optimization با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1420,
        "will-change",
        "در این درس «will-change» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["will-change: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "will-change: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        ".layer {\n  will-change: transform, opacity;\n}",
        "نتیجه: ویژگی will-change روی عنصر نمونه اعمال می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1421,
        "Content Visibility",
        "در این درس «Content Visibility» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Content Visibility: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Content Visibility: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Content Visibility */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Content Visibility با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1422,
        "CSS Containment",
        "در این درس «CSS Containment» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS Containment: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS Containment: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS Containment */\n.heavy-section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 600px;\n}\n.animated {\n  will-change: transform, opacity;\n}",
        "نتیجه: content-visibility و will-change رندر بخش‌های سنگین را بهینه می‌کنند.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1423,
        "Font Loading Optimization",
        "در این درس «Font Loading Optimization» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Font Loading Optimization: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Font Loading Optimization: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Font Loading Optimization */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Font Loading Optimization با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1424,
        "Image and Background Optimization",
        "در این درس «Image and Background Optimization» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Image and Background Optimization: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Image and Background Optimization: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Image and Background Optimization */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Image and Background Optimization با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1425,
        "Reducing Layout Shifts",
        "در این درس «Reducing Layout Shifts» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Reducing Layout Shifts: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Reducing Layout Shifts: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Reducing Layout Shifts */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Reducing Layout Shifts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1426,
        "CSS and Core Web Vitals",
        "در این درس «CSS and Core Web Vitals» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS and Core Web Vitals: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS and Core Web Vitals: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS and Core Web Vitals */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: CSS and Core Web Vitals با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1427,
        "CSS Performance Profiling",
        "در این درس «CSS Performance Profiling» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["CSS Performance Profiling: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "CSS Performance Profiling: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* CSS Performance Profiling */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: CSS Performance Profiling با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

    add(1428,
        "Performance Best Practices",
        "در این درس «Performance Best Practices» را بررسی می‌کنیم. بهینه‌سازی CSS حجم فایل، زمان بارگذاری، رندر و پاسخ‌دهی رابط را بهبود می‌دهد.",
        ["Performance Best Practices: مینیفای کردن، فشرده‌سازی، حذف CSS استفاده‌نشده، جداسازی CSS حیاتی و بارگذاری غیرمسدودکننده زمان رندر را کم می‌کنند.", "Performance Best Practices: کاهش پیچیدگی انتخابگرها، پرهیز از تغییر مکرر چیدمان و استفاده از transform و opacity در انیمیشن‌ها هزینهٔ رندر را پایین می‌آورند.", "کاربرد عملی: با ابزارهای توسعه‌دهنده و Lighthouse مسیر بحرانی رندر، تغییر چیدمان و بارگذاری فونت و تصویر را اندازه‌گیری و بهینه کنید."],
        "/* Performance Best Practices */\n.section {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 500px;\n}\n.animate {\n  will-change: transform;\n  transform: translateZ(0);\n}",
        "نتیجه: Performance Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید و از تعدیل زودهنگام یا منحرف‌کنندهٔ خوانایی کد پرهیز کنید.",
        "css");

})();
