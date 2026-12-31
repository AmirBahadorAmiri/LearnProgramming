(function () {
    const add = htmlGroup("43. HTML Performance and Loading Optimization");

    add(1016,
        "HTML Performance Fundamentals",
        "در این درس «HTML Performance Fundamentals» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["HTML Performance Fundamentals: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "HTML Performance Fundamentals: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: HTML Performance Fundamentals -->\n<link rel=\"preconnect\" href=\"https://cdn.example.com\">\n<link rel=\"preload\" href=\"hero.avif\" as=\"image\">\n<img src=\"hero.avif\" alt=\"تصویر اصلی\" width=\"1200\" height=\"600\" fetchpriority=\"high\">\n<script src=\"app.js\" defer></script>",
        "نتیجه: منابع مهم زودتر و منابع غیرضروری با تأخیر بارگذاری شدند.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1017,
        "Critical Rendering Path",
        "در این درس «Critical Rendering Path» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Critical Rendering Path: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Critical Rendering Path: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Critical Rendering Path -->\n<link rel=\"preload\" href=\"styles.css\" as=\"style\" onload=\"this.rel=&apos;stylesheet&apos;\">\n<noscript><link rel=\"stylesheet\" href=\"styles.css\"></noscript>\n<script src=\"app.js\" defer></script>",
        "نتیجه: CSS بدون مسدود کردن رندر بارگذاری و اسکریپت با defer اجرا می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1018,
        "HTML Parsing Performance",
        "در این درس «HTML Parsing Performance» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["HTML Parsing Performance: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "HTML Parsing Performance: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: HTML Parsing Performance -->\n<main>\n  <h1>ساختار سبک</h1>\n  <p>عمق DOM را کم و از عناصر غیرضروری پرهیز کنید.</p>\n</main>\n<!-- تعداد گره‌های DOM را با DevTools > Elements بشمارید. -->",
        "نتیجه: DOM ساده و کم‌عمق هزینهٔ پارس و رندر را کاهش می‌دهد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1019,
        "DOM Size Optimization",
        "در این درس «DOM Size Optimization» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["DOM Size Optimization: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "DOM Size Optimization: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: DOM Size Optimization -->\n<main>\n  <h1>ساختار سبک</h1>\n  <p>عمق DOM را کم و از عناصر غیرضروری پرهیز کنید.</p>\n</main>\n<!-- تعداد گره‌های DOM را با DevTools > Elements بشمارید. -->",
        "نتیجه: DOM ساده و کم‌عمق هزینهٔ پارس و رندر را کاهش می‌دهد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1020,
        "Resource Loading",
        "در این درس «Resource Loading» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Resource Loading: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Resource Loading: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Resource Loading -->\n<link rel=\"preconnect\" href=\"https://cdn.example.com\">\n<link rel=\"preload\" href=\"hero.avif\" as=\"image\">\n<img src=\"hero.avif\" alt=\"تصویر اصلی\" width=\"1200\" height=\"600\" fetchpriority=\"high\">\n<script src=\"app.js\" defer></script>",
        "نتیجه: منابع مهم زودتر و منابع غیرضروری با تأخیر بارگذاری شدند.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1021,
        "Render-Blocking Resources",
        "در این درس «Render-Blocking Resources» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Render-Blocking Resources: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Render-Blocking Resources: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Render-Blocking Resources -->\n<link rel=\"preload\" href=\"styles.css\" as=\"style\" onload=\"this.rel=&apos;stylesheet&apos;\">\n<noscript><link rel=\"stylesheet\" href=\"styles.css\"></noscript>\n<script src=\"app.js\" defer></script>",
        "نتیجه: CSS بدون مسدود کردن رندر بارگذاری و اسکریپت با defer اجرا می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1022,
        "CSS Loading Optimization",
        "در این درس «CSS Loading Optimization» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["CSS Loading Optimization: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "CSS Loading Optimization: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: CSS Loading Optimization -->\n<link rel=\"preload\" href=\"styles.css\" as=\"style\" onload=\"this.rel=&apos;stylesheet&apos;\">\n<noscript><link rel=\"stylesheet\" href=\"styles.css\"></noscript>\n<script src=\"app.js\" defer></script>",
        "نتیجه: CSS بدون مسدود کردن رندر بارگذاری و اسکریپت با defer اجرا می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1023,
        "JavaScript Loading Optimization",
        "در این درس «JavaScript Loading Optimization» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["JavaScript Loading Optimization: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "JavaScript Loading Optimization: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: JavaScript Loading Optimization -->\n<script src=\"app.js\" defer></script>\n<script src=\"analytics.js\" async></script>",
        "نتیجه: اسکریپت اصلی با defer و اسکریپت تحلیلی با async بارگذاری شد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1024,
        "Image Loading Optimization",
        "در این درس «Image Loading Optimization» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Image Loading Optimization: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Image Loading Optimization: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Image Loading Optimization -->\n<img src=\"gallery-1.jpg\" alt=\"تصویر گالری\" width=\"640\" height=\"420\" loading=\"lazy\" decoding=\"async\">",
        "نتیجه: تصویر پایین صفحه فقط هنگام نزدیک شدن به Viewport بارگذاری می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1025,
        "Lazy Loading",
        "در این درس «Lazy Loading» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Lazy Loading: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Lazy Loading: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Lazy Loading -->\n<img src=\"gallery-1.jpg\" alt=\"تصویر گالری\" width=\"640\" height=\"420\" loading=\"lazy\" decoding=\"async\">",
        "نتیجه: تصویر پایین صفحه فقط هنگام نزدیک شدن به Viewport بارگذاری می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1026,
        "loading Attribute",
        "در این درس «loading Attribute» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["loading Attribute: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "loading Attribute: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: loading Attribute -->\n<iframe src=\"https://example.com\" title=\"نمونه\" loading=\"lazy\"></iframe>",
        "نتیجه: صفت loading در این مثال اعمال شد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1027,
        "fetchpriority Attribute",
        "در این درس «fetchpriority Attribute» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["fetchpriority Attribute: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "fetchpriority Attribute: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: #1027 fetchpriority Attribute -->\n<!-- موضوع: fetchpriority Attribute -->\n<script src=\"critical.js\" fetchpriority=\"high\"></script>",
        "نتیجه: رفتار بارگذاری اسکریپت با صفت fetchpriority کنترل می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1028,
        "decoding Attribute",
        "در این درس «decoding Attribute» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["decoding Attribute: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "decoding Attribute: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: decoding Attribute -->\n<img src=\"photo.jpg\" alt=\"عکس\" decoding=\"async\" width=\"480\" height=\"320\">",
        "نتیجه: صفت decoding در این مثال استفاده شد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1029,
        "Responsive Image Optimization",
        "در این درس «Responsive Image Optimization» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Responsive Image Optimization: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Responsive Image Optimization: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Responsive Image Optimization -->\n<picture>\n  <source srcset=\"hero.avif\" type=\"image/avif\">\n  <source srcset=\"hero.webp\" type=\"image/webp\">\n  <img src=\"hero.jpg\" alt=\"بنر اصلی\" width=\"1200\" height=\"600\" fetchpriority=\"high\" decoding=\"async\">\n</picture>",
        "نتیجه: تصویر بهینه با فرمت مدرن و ابعاد مشخص بارگذاری می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1030,
        "Preload Resources",
        "در این درس «Preload Resources» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Preload Resources: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Preload Resources: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Preload Resources -->\n<link rel=\"preload\" href=\"hero.avif\" as=\"image\" fetchpriority=\"high\">",
        "نتیجه: تصویر اصلی زودتر و با اولویت بالا پیش‌بارگذاری شد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1031,
        "Preconnect Resources",
        "در این درس «Preconnect Resources» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Preconnect Resources: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Preconnect Resources: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Preconnect Resources -->\n<link rel=\"preconnect\" href=\"https://cdn.example.com\" crossorigin>",
        "نتیجه: اتصال به CDN پیش از درخواست منابع برقرار می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1032,
        "DNS Prefetch",
        "در این درس «DNS Prefetch» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["DNS Prefetch: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "DNS Prefetch: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: DNS Prefetch -->\n<link rel=\"dns-prefetch\" href=\"//fonts.example.com\">",
        "نتیجه: ترجمهٔ نام دامنه در پس‌زمینه آغاز می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1033,
        "Resource Hints",
        "در این درس «Resource Hints» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Resource Hints: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Resource Hints: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: #1033 Resource Hints -->\n<!-- موضوع: Resource Hints -->\n<link rel=\"preconnect\" href=\"https://cdn.example.com\">\n<link rel=\"dns-prefetch\" href=\"//fonts.example.com\">\n<link rel=\"preload\" href=\"hero.avif\" as=\"image\">\n<link rel=\"prefetch\" href=\"next.html\" as=\"document\">",
        "نتیجه: راهنماهای منبع اتصال و بارگذاری را تسریع کردند.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1034,
        "Font Loading Optimization",
        "در این درس «Font Loading Optimization» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Font Loading Optimization: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Font Loading Optimization: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Font Loading Optimization -->\n<link rel=\"preload\" href=\"fonts/inter.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>\n<style>@font-face { font-family: Inter; src: url(\"fonts/inter.woff2\") format(\"woff2\"); font-display: swap; }</style>",
        "نتیجه: فونت با preload و font-display=swap بدون مسدود کردن متن بارگذاری می‌شود.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1035,
        "HTML Compression",
        "در این درس «HTML Compression» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["HTML Compression: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "HTML Compression: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "# HTML Compression\ngzip -k index.html\n# خروجی فشرده: index.html.gz را با هدر Content-Encoding: gzip ارائه کنید.",
        "نتیجه: فایل HTML فشرده می‌شود تا حجم انتقال کاهش یابد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "bash");

    add(1036,
        "HTML Minification",
        "در این درس «HTML Minification» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["HTML Minification: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "HTML Minification: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "# HTML Minification\ngzip -k index.html\n# خروجی فشرده: index.html.gz را با هدر Content-Encoding: gzip ارائه کنید.",
        "نتیجه: فایل HTML فشرده می‌شود تا حجم انتقال کاهش یابد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "bash");

    add(1037,
        "Caching Considerations",
        "در این درس «Caching Considerations» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Caching Considerations: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Caching Considerations: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "# Caching Considerations\nCache-Control: public, max-age=31536000, immutable\n# برای فایل‌های دارای هش نسخه استفاده کنید؛ HTML را کوتاه‌مدت کش کنید.",
        "نتیجه: سیاست کش برای فایل‌های ثابت و HTML مشخص شد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "text");

    add(1038,
        "Layout Shift Prevention",
        "در این درس «Layout Shift Prevention» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Layout Shift Prevention: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Layout Shift Prevention: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Layout Shift Prevention -->\n<img src=\"hero.jpg\" alt=\"بنر\" width=\"1200\" height=\"600\" style=\"aspect-ratio: 2 / 1; height: auto;\">\n<div style=\"min-height: 320px\">محتوای تبلیغاتی با فضای رزروشده</div>",
        "نتیجه: ابعاد و فضای رزروشده از پرش چیدمان جلوگیری می‌کنند.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1039,
        "Core Web Vitals",
        "در این درس «Core Web Vitals» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["Core Web Vitals: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "Core Web Vitals: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: Core Web Vitals -->\n<img src=\"hero.avif\" alt=\"تصویر اصلی\" width=\"1200\" height=\"600\" fetchpriority=\"high\">\n<img src=\"below.jpg\" alt=\"تصویر پایین\" width=\"640\" height=\"420\" loading=\"lazy\" decoding=\"async\">\n<script src=\"app.js\" defer></script>",
        "نتیجه: LCP، تأخیر ورودی و پایداری چیدمان با منابع بهینه بهبود می‌یابند.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

    add(1040,
        "HTML Performance Best Practices",
        "در این درس «HTML Performance Best Practices» را بررسی می‌کنیم. بهینه‌سازی HTML سرعت بارگذاری و رندر صفحه را بهبود می‌دهد.",
        ["HTML Performance Best Practices: مسیر رندر بحرانی، منابع مسدودکننده و ترتیب بارگذاری بر سرعت اثر دارند.", "HTML Performance Best Practices: lazy loading، fetchpriority، decoding، preload، preconnect و کاهش حجم DOM تجربه را سریع‌تر می‌کنند.", "کاربرد عملی: بهبود Core Web Vitals و کاهش زمان نمایش محتوا."],
        "<!-- موضوع: HTML Performance Best Practices -->\n<!-- موضوع: HTML Performance Best Practices -->\n<link rel=\"preconnect\" href=\"https://cdn.example.com\">\n<img src=\"hero.avif\" alt=\"تصویر اصلی\" width=\"1200\" height=\"600\" fetchpriority=\"high\" decoding=\"async\">\n<img src=\"gallery.jpg\" alt=\"تصویر گالری\" width=\"640\" height=\"420\" loading=\"lazy\" decoding=\"async\">\n<script src=\"app.js\" defer></script>",
        "نتیجه: بارگذاری منابع و رندر صفحه بهینه‌تر شد.",
        "ابتدا منابع مهم را بارگذاری کنید و تصاویر و اسکریپت‌های غیرضروری را به تعویق بیندازید.",
        "html");

})();
