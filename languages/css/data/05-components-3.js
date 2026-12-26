COURSE_LESSONS.push(
    {
        id: 'css-counters',
        num: '40',
        title: 'CSS Counters',
        group: 'CSS Components',
        summary: 'شمارنده‌های CSS به شما اجازه می‌دهند شماره‌گذاری خودکار برای عنوان‌ها، مراحل یا فهرست‌ها بسازید، بدون اینکه شماره‌ها را در HTML بنویسید. با counter-reset، counter-increment و تابع counter() در content، شمارنده‌ها قابل کنترل و به‌روزرسانی خودکار هستند.',
        points: [
            'با counter-reset روی والد یک شمارنده با مقدار اولیه تعریف می‌کنید؛ مثلاً counter-reset: step 0;',
            'با counter-increment روی هر آیتم مقدار شمارنده را افزایش می‌دهید؛ می‌توانید مقدار افزایش را هم مشخص کنید.',
            'در شبه‌عنصر ::before یا ::after با content: counter(step) عدد جاری را نمایش می‌دهید و می‌توانید متن یا قالب کنار آن بگذارید.',
            'هر عنصر شمارنده‌ها را به فرزندانش به ارث می‌دهد و اگر عنصر دیگری همنام تعریف کند، دامنه جدیدی می‌سازد؛ به همین دلیل شمارنده‌ها با ساختار DOM هماهنگ‌اند.',
            'برای فهرست‌های عددی سفارشی، counter() جایگزین خوبی برای list-style-type است و کنترل کامل روی قالب و استایل نشانگر می‌دهد.'
        ],
        table: {
            headers: ['ویژگی / تابع', 'نقش', 'نمونه'],
            rows: [
                ['counter-reset', 'تعریف و مقدار اولیه شمارنده', 'counter-reset: step;'],
                ['counter-increment', 'افزایش شمارنده', 'counter-increment: step;'],
                ['counter()', 'نمایش مقدار در content', 'content: counter(step);'],
                ['counters()', 'نمایش شمارنده‌های تودرتو', 'content: counters(sec, ".");']
            ]
        },
        code: {
            caption: 'شماره‌گذاری خودکار مراحل و بخش‌ها',
            lang: 'css',
            source: `.steps {
    counter-reset: step;
    display: grid;
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.steps li {
    counter-increment: step;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 14px 16px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
}

.steps li::before {
    content: counter(step);
    display: grid;
    place-items: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background-color: #dbeafe;
    color: #1d4ed8;
    font-weight: 700;
}

.notes {
    counter-reset: note;
}

.notes .note {
    counter-increment: note;
    position: relative;
    padding-inline-start: 34px;
}

.notes .note::before {
    content: "نکته " counter(note) ": ";
    position: absolute;
    inset-inline-start: 0;
    color: #1d4ed8;
    font-weight: 700;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<ol class="steps">
    <li>فایل پروژه را ایجاد کنید</li>
    <li>استایل پایه را اضافه کنید</li>
    <li>صفحه را در مرورگر تست کنید</li>
</ol>

<div class="notes">
    <p class="note">همیشه box-sizing را تنظیم کنید.</p>
    <p class="note">از واحدهای نسبی استفاده کنید.</p>
</div>`
        },
        tip: 'اگر شمارنده نمایش داده نمی‌شود، بررسی کنید که counter-reset روی والد و counter-increment روی همان عنصری باشد که ::before آن را نمایش می‌دهد.'
    },
    {
        id: 'css-nested-counters',
        num: '40.1',
        title: 'Nested Counters',
        group: 'CSS Components',
        parent: 'css-counters',
        summary: 'با تابع counters() می‌توان شمارنده‌های تودرتو ساخت؛ مثلاً شماره فصل و زیربخش به شکل 1.1 و 1.2. هر سطح با reset و increment خودش مدیریت می‌شود و مرورگر شماره‌ها را خودکار به هم متصل می‌کند.',
        points: [
            'برای شمارنده تودرتو در content از counters(name, separator) استفاده کنید؛ آرگومان دوم مثل "." یا "-" بین شماره‌ها قرار می‌گیرد.',
            'سطح بیرونی با counter-reset روی ریشه و increment روی عناصر همان سطح مدیریت می‌شود؛ سطح داخلی هم counter-reset و increment مستقل دارد.',
            'وقتی یک بخش جدید شروع می‌شود، reset شمارنده داخلی باعث می‌شود شمارش زیربخش‌ها از اول شروع شود.',
            'این تکنیک برای فهرست مطالب، اسناد رسمی و لیست‌های چندسطحی مناسب است، اما ساختار HTML باید معنایی و منظم باشد.',
            'اگر به شماره‌گذاری پیچیده‌تر یا لینک‌دهی نیاز دارید، تولید فهرست با جاوااسکریپت یا Markdown گاهی نگهداری آسان‌تری دارد.'
        ],
        code: {
            caption: 'شمارش فصل و زیربخش به شکل 1.1 و 1.2',
            lang: 'css',
            source: `.document {
    counter-reset: section;
}

.doc-section {
    counter-increment: section;
}

.doc-section > h2::before {
    content: "فصل " counter(section) ": ";
    color: #1d4ed8;
}

.subsections {
    counter-reset: subsection;
}

.subsection {
    counter-increment: subsection;
}

.subsection > h3::before {
    content: counter(section) "." counter(subsection) " ";
    color: #64748b;
}

/* نسخه فشرده با counters() */
.outline {
    counter-reset: chapter;
}

.outline h2 {
    counter-increment: chapter;
}

.outline h2::before {
    content: counters(chapter, ".") " ";
}

.outline .sub {
    counter-reset: sub;
}

.outline .sub h3 {
    counter-increment: sub;
}

.outline .sub h3::before {
    content: counters(sub, ".") " ";
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="document">
    <section class="doc-section">
        <h2>مقدمه</h2>
        <div class="subsections">
            <section class="subsection">
                <h3>پیش‌نیازها</h3>
            </section>
            <section class="subsection">
                <h3>نصب ابزارها</h3>
            </section>
        </div>
    </section>
</article>`
        },
        tip: 'برای لینک دادن به بخش‌ها، شماره‌های CSS در DOM قابل کلیک یا جستجو نیستند؛ اگر به شناسه یا فهرست قابل جستجو نیاز دارید، شماره‌ها را در HTML یا با جاوااسکریپت تولید کنید.'
    },
    {
        id: 'css-website-layout',
        num: '41',
        title: 'CSS Website Layout',
        group: 'CSS Components',
        summary: 'طراحی چیدمان سایت یعنی تقسیم صفحه به نواحی معنایی مثل هدر، ناوبری، محتوای اصلی، ستون کناری و فوتر و تعیین چگونگی چیدمان آن‌ها در صفحه‌های مختلف. CSS Grid و Flexbox این کار را ساده، منعطف و واکنش‌گرا کرده‌اند.',
        points: [
            'از تگ‌های معنایی header، nav، main، aside، section و footer استفاده کنید تا ساختار صفحه برای مرورگر، موتور جستجو و صفحه‌خوان روشن باشد.',
            'یک کانتینر با max-width و margin-inline: auto محتوا را در عرض خوانا نگه می‌دارد و در صفحه‌های بزرگ وسط‌چین می‌کند.',
            'برای چیدمان کلی صفحه، Grid با نام‌گذاری نواحی (grid-template-areas) خواناترین گزینه است؛ برای ردیف‌های درون هر ناحیه از Flexbox استفاده کنید.',
            'در صفحه‌های کوچک، ستون کناری را زیر محتوای اصلی ببرید یا از یک ستون استفاده کنید؛ ساختار HTML را تغییر ندهید و فقط چیدمان را با Media Query عوض کنید.',
            'برای پرش سریع کاربران کیبورد به محتوا، یک لینک Skip Link در ابتدای صفحه بگذارید که فقط هنگام فوکوس دیده شود.'
        ],
        table: {
            headers: ['ناحیه', 'تگ پیشنهادی', 'نکته'],
            rows: [
                ['سربرگ', 'header', 'لوگو و عنوان سایت'],
                ['ناوبری', 'nav', 'لینک‌های اصلی'],
                ['محتوا', 'main', 'فقط یک main در هر صفحه'],
                ['کنار', 'aside', 'مطالب مکمل یا تبلیغ'],
                ['پاورقی', 'footer', 'اطلاعات حقوقی و لینک‌ها']
            ]
        },
        code: {
            caption: 'چیدمان کامل صفحه با Grid و ستون کناری',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    line-height: 1.8;
    background-color: #f8fafc;
    color: #1f2937;
}

.container {
    width: min(100% - 32px, 1120px);
    margin-inline: auto;
}

.site-header {
    background-color: #0f172a;
    color: #ffffff;
}

.site-header .container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-block: 16px;
}

.layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: 24px;
    padding-block: 32px;
}

.sidebar {
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background-color: #ffffff;
}

.site-footer {
    padding-block: 24px;
    background-color: #e2e8f0;
    color: #475569;
}

.skip-link {
    position: absolute;
    inset-inline-start: 16px;
    top: -60px;
    padding: 8px 12px;
    background-color: #2563eb;
    color: #ffffff;
    z-index: 100;
}

.skip-link:focus {
    top: 16px;
}

@media (max-width: 760px) {
    .layout {
        grid-template-columns: 1fr;
    }
}`
        },
        extra: {
            caption: 'ساختار معنایی HTML',
            lang: 'html',
            source: `<a class="skip-link" href="#main">رفتن به محتوای اصلی</a>

<header class="site-header">
    <div class="container">
        <strong>آموزش‌گاه من</strong>
        <nav aria-label="اصلی">
            <a href="/">خانه</a>
            <a href="/courses">دوره‌ها</a>
        </nav>
    </div>
</header>

<main id="main" class="container layout">
    <section>
        <h1>عنوان صفحه</h1>
        <p>محتوای اصلی صفحه.</p>
    </section>
    <aside class="sidebar">
        <h2>مطالب مرتبط</h2>
        <p>لینک‌های پیشنهادی.</p>
    </aside>
</main>

<footer class="site-footer">
    <div class="container">تمامی حقوق محفوظ است.</div>
</footer>`
        },
        tip: 'در Grid برای جلوگیری از سرریز محتوای طولانی مثل کد یا تصویر، ستون محتوا را با minmax(0, 1fr) تعریف کنید نه فقط 1fr؛ این کار از بزرگ شدن ناخواسته ستون جلوگیری می‌کند.'
    },
    {
        id: 'css-sticky-footer',
        num: '41.1',
        title: 'Sticky Footer and Full Height',
        group: 'CSS Components',
        parent: 'css-website-layout',
        summary: 'بسیاری از صفحه‌ها محتوای کوتاهی دارند و باید فوتر را به پایین ویوپورت بچسبانند بدون اینکه در صفحه‌های بلند محتوا را بپوشانند. ترکیب min-height: 100dvh با Grid یا Flexbox ساده‌ترین راه حل مدرن است.',
        points: [
            'روی body یک چیدمان Flex ستونی با min-height: 100dvh قرار دهید و main را با flex: 1 بزرگ کنید تا فوتر به پایین برود.',
            'با Grid می‌توانید grid-template-rows: auto 1fr auto تعریف کنید؛ هدر و فوتر به اندازه محتوا و بخش میانی بقیه فضا را پر می‌کند.',
            'واحد dvh ارتفاع پویا را با احتساب نوار آدرس موبایل محاسبه می‌کند؛ برای پشتیبانی بهتر می‌توانید ابتدا 100vh و سپس 100dvh بنویسید.',
            'از position: fixed برای فوتر تمام‌عرض پرهیز کنید، چون محتوای انتهای صفحه زیر آن پنهان می‌شود و باید padding جبرانی بدهید.',
            'در صفحه‌هایی که نوار کناری یا بخش داخلی اسکرول دارد، ارتفاع را به همان کانتینر بدهید نه کل body.'
        ],
        code: {
            caption: 'فوتر چسبیده به پایین با Grid و Flexbox',
            lang: 'css',
            source: `/* روش Grid */
body {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
}

main {
    width: min(100% - 32px, 1100px);
    margin-inline: auto;
    padding-block: 32px;
}

footer {
    padding: 20px;
    text-align: center;
    background-color: #e2e8f0;
}

/* روش Flexbox */
.page-flex {
    margin: 0;
    min-height: 100vh;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
}

.page-flex main {
    flex: 1;
}

/* صفحه تمام‌صفحه بدون اسکرول اضافه */
.full-screen {
    height: 100vh;
    height: 100dvh;
    display: grid;
    place-items: center;
    background-color: #0f172a;
    color: #ffffff;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<body>
    <header>سربرگ سایت</header>
    <main>
        <h1>محتوای کوتاه</h1>
        <p>فوتر با وجود محتوای کم، پایین صفحه می‌ماند.</p>
    </main>
    <footer>پاورقی سایت</footer>
</body>`
        },
        tip: 'واحد 100vh در موبایل‌ها با باز و بسته شدن نوار آدرس می‌تواند باعث اسکرول اضافه شود؛ استفاده از 100dvh این مشکل را در مرورگرهای جدید حل می‌کند.'
    }
);
