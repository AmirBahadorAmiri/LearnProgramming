COURSE_LESSONS.push(
    {
        id: 'css-responsive',
        num: '67',
        title: 'CSS Responsive',
        group: 'CSS Responsive',
        summary: 'طراحی واکنش‌گرا یعنی صفحه در اندازه‌های مختلف صفحه‌نمایش، از موبایل کوچک تا مانیتور بزرگ، خوانا و قابل استفاده بماند. این کار با ترکیب چیدمان انعطاف‌پذیر، تصاویر مقیاس‌پذیر، واحدهای نسبی و Media Query انجام می‌شود.',
        points: [
            'تگ meta viewport در head صفحه ضروری است: width=device-width, initial-scale=1؛ بدون آن مرورگر موبایل صفحه را در عرض مجازی بزرگ‌تری رندر می‌کند.',
            'به جای عرض‌های ثابت از واحدهای نسبی مثل درصد، rem و fr و توابعی مثل min() و clamp() استفاده کنید تا چیدمان با فضای موجود تطبیق یابد.',
            'از Flexbox و Grid برای چیدمان انعطاف‌پذیر کمک بگیرید و در صورت نیاز با Media Query چیدمان را تغییر دهید.',
            'تصاویر و ویدیوها باید max-width: 100% و height: auto داشته باشند و برای قاب‌های ثابت از object-fit استفاده کنید.',
            'نقاط شکست (Breakpoint) را بر اساس جایی که محتوا به هم می‌ریزد انتخاب کنید، نه صرفاً بر اساس نام دستگاه‌ها؛ تست روی اندازه‌های واقعی با DevTools ضروری است.'
        ],
        table: {
            headers: ['ابزار', 'نقش', 'نمونه'],
            rows: [
                ['viewport meta', 'تنظیم عرض صفحه در موبایل', 'width=device-width'],
                ['واحد نسبی', 'انعطاف اندازه', 'rem / % / fr'],
                ['Flexbox و Grid', 'چیدمان انعطاف‌پذیر', 'flex-wrap / auto-fit'],
                ['Media Query', 'تغییر استایل بر اساس عرض', '@media (min-width: 768px)'],
                ['تصویر واکنش‌گرا', 'عدم سرریز تصویر', 'max-width: 100%; height: auto']
            ]
        },
        code: {
            caption: 'ترکیب چیدمان منعطف و Media Query در یک صفحه',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    line-height: 1.8;
    color: #1f2937;
    background-color: #f8fafc;
}

.container {
    width: min(100% - 32px, 1120px);
    margin-inline: auto;
}

.site-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-block: 16px;
}

.nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
}

.main-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    padding-block: 32px;
}

.card {
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

@media (min-width: 768px) {
    .main-grid {
        grid-template-columns: 1fr 1fr;
    }
}

@media (min-width: 1024px) {
    .main-grid {
        grid-template-columns: 2fr 1fr;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML با viewport صحیح',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>صفحه واکنش‌گرا</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="container site-header">
        <strong>برند</strong>
        <nav class="nav">
            <a href="/">خانه</a>
            <a href="/courses">دوره‌ها</a>
        </nav>
    </header>

    <main class="container main-grid">
        <section class="card">محتوای اصلی</section>
        <aside class="card">ستون کناری</aside>
    </main>
</body>
</html>`
        },
        tip: 'برای تست واکنش‌گرایی در مرورگر، حالت Device Toolbar در DevTools را فعال کنید و صفحه را در عرض‌های مختلف از 320px تا 1440px بررسی کنید؛ به سرریز افقی و کوچک شدن متن‌ها دقت کنید.'
    },
    {
        id: 'css-media-queries',
        num: '67.1',
        title: 'Media Queries',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'Media Query به CSS اجازه می‌دهد قواعد را فقط در شرایط مشخصی اعمال کند؛ مثلاً وقتی عرض صفحه بیشتر از 768 پیکسل است یا کاربر حالت تیره یا کاهش حرکت را فعال کرده است. این ابزار قلب طراحی واکنش‌گراست.',
        points: [
            'سینتکس پایه @media (min-width: 768px) { ... } است؛ یعنی قواعد داخل بلوک فقط در عرض‌های 768 پیکسل و بیشتر اعمال می‌شوند.',
            'در Media Query مدرن می‌توان از سینتکس بازه‌ای هم استفاده کرد: @media (width >= 768px) و @media (400px <= width <= 900px).',
            'با عملگرهای and، not و کاما می‌توان شرط‌ها را ترکیب کرد؛ نوع رسانه مثل screen، print یا speech هم قابل تعیین است.',
            'Media Query مخصوص قابلیت‌های کاربری هم وجود دارد: prefers-color-scheme برای تم تیره، prefers-reduced-motion برای کاهش انیمیشن و prefers-contrast برای کنتراست بالاتر.',
            'در ترتیب نوشتن Media Queryها از کوچک به بزرگ شروع کنید و قواعد بزرگ‌تر را بعدتر بنویسید تا استایل‌های خاص‌تر روی پایه اعمال شوند.'
        ],
        table: {
            headers: ['Media Query', 'معنا', 'کاربرد'],
            rows: [
                ['(min-width: 768px)', 'عرض حداقل 768px', 'تبلت و دسکتاپ'],
                ['(max-width: 600px)', 'عرض حداکثر 600px', 'موبایل'],
                ['(orientation: landscape)', 'افقی بودن صفحه', 'چیدمان خاص'],
                ['(prefers-color-scheme: dark)', 'تم تیره سیستم', 'رنگ‌های تیره'],
                ['(prefers-reduced-motion: reduce)', 'کاهش حرکت', 'غیرفعال‌سازی انیمیشن'],
                ['print', 'چاپ صفحه', 'حذف عناصر غیرضروری']
            ]
        },
        code: {
            caption: 'Media Query برای واکنش‌گرایی، تم تیره و چاپ',
            lang: 'css',
            source: `.layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
}

@media (min-width: 700px) {
    .layout {
        grid-template-columns: 1fr 1fr;
    }
}

@media (min-width: 1100px) {
    .layout {
        grid-template-columns: 2fr 1fr;
    }
}

@media (prefers-color-scheme: dark) {
    :root {
        --bg: #0f172a;
        --surface: #1e293b;
        --text: #f8fafc;
    }

    body {
        background-color: var(--bg);
        color: var(--text);
    }

    .card {
        background-color: var(--surface);
    }
}

@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}

@media print {
    .site-header,
    .site-footer,
    .no-print {
        display: none;
    }

    body {
        background-color: #ffffff;
        color: #000000;
    }

    a::after {
        content: " (" attr(href) ")";
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="site-header">سربرگ که در چاپ حذف می‌شود</header>
<main class="layout">
    <section class="card">محتوای اصلی</section>
    <aside class="card">ستون کناری</aside>
</main>
<footer class="site-footer">پاورقی</footer>`
        },
        tip: 'شبیه‌سازی Media Queryهای قابلیت‌محور در DevTools ممکن است؛ در بخش Rendering می‌توانید prefers-color-scheme و prefers-reduced-motion را برای تست تغییر دهید.'
    },
    {
        id: 'css-mobile-first',
        num: '67.2',
        title: 'Mobile First',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'رویکرد Mobile First یعنی استایل پایه ابتدا برای صفحه‌های کوچک نوشته شود و سپس با Media Queryهای min-width قابلیت‌های بیشتری برای صفحه‌های بزرگ‌تر اضافه شود. این روش کد تمیزتر، بارگذاری سبک‌تر و اولویت درست برای دستگاه‌های محدودتر ایجاد می‌کند.',
        points: [
            'در Mobile First، CSS پایه بدون Media Query نوشته می‌شود و سپس با @media (min-width: ...) استایل‌های بزرگ‌تر را اضافه می‌کنید.',
            'Media Queryها را به ترتیب صعودی بنویسید؛ مثلاً 600px سپس 900px سپس 1200px تا قواعد بعدی بتوانند قبلی را بازنویسی کنند.',
            'این رویکرد باعث می‌شود کاربران موبایل کمترین مقدار CSS و پیچیدگی را دریافت کنند و performance بهتری داشته باشند.',
            'سطح‌های لمسی را جدی بگیرید: دکمه‌ها و لینک‌ها حداقل 44 تا 48 پیکسل ارتفاع داشته باشند و از فاصله‌گذاری کافی استفاده کنید.',
            'در صفحه‌های بزرگ‌تر از max-width و فضای خالی استفاده کنید؛ کشیدن محتوا به تمام عرض مانیتور خوانایی را کم می‌کند.'
        ],
        table: {
            headers: ['مرحله', 'کد پایه', 'Media Query'],
            rows: [
                ['موبایل', 'تک‌ستونه، فونت پایه', 'ندارد'],
                ['تبلت', 'دو ستون', 'min-width: 600px'],
                ['دسکتاپ', 'سه ستون / سایدبار', 'min-width: 900px'],
                ['مانیتور بزرگ', 'محدود کردن عرض', 'min-width: 1200px']
            ]
        },
        code: {
            caption: 'شروع از موبایل و اضافه کردن استایل‌های بزرگ‌تر',
            lang: 'css',
            source: `/* پایه: موبایل */
body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    font-size: 1rem;
    line-height: 1.7;
}

.container {
    width: min(100% - 32px, 1100px);
    margin-inline: auto;
}

.nav {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.nav a {
    display: block;
    min-height: 44px;
    padding: 10px 12px;
    border-radius: 8px;
    color: #1f2937;
    text-decoration: none;
}

.grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
    padding-block: 24px;
}

/* تبلت */
@media (min-width: 600px) {
    .nav {
        flex-direction: row;
        flex-wrap: wrap;
        gap: 8px;
    }

    .grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

/* دسکتاپ */
@media (min-width: 900px) {
    .container {
        width: min(100% - 48px, 1180px);
    }

    .grid {
        grid-template-columns: repeat(3, 1fr);
        gap: 24px;
    }

    .layout {
        display: grid;
        grid-template-columns: 260px minmax(0, 1fr);
        gap: 24px;
    }
}

/* نمایشگر بزرگ */
@media (min-width: 1400px) {
    .container {
        width: 1280px;
    }

    body {
        font-size: 1.0625rem;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="container">
    <nav class="nav" aria-label="اصلی">
        <a href="/">خانه</a>
        <a href="/courses">دوره‌ها</a>
        <a href="/blog">وبلاگ</a>
    </nav>
    <main class="grid">
        <article>کارت اول</article>
        <article>کارت دوم</article>
        <article>کارت سوم</article>
    </main>
</div>`
        },
        tip: 'حتی اگر طراحی از دسکتاپ شروع شده باشد، می‌توانید کد را بازسازی کنید تا پایه استایل برای موبایل باشد و قواعد بزرگ‌تر در min-width قرار بگیرد؛ این کار معمولاً حجم CSS نهایی را هم کم می‌کند.'
    },
    {
        id: 'css-fluid-typography',
        num: '67.3',
        title: 'Fluid Typography and Spacing',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'تایپوگرافی و فاصله‌های سیال با clamp() و واحدهای ویوپورت اندازه‌ها را به‌صورت پیوسته با عرض صفحه تغییر می‌دهند. این روش از پرش‌های ناگهانی بین Media Queryها جلوگیری می‌کند و صفحه را در همه اندازه‌ها متعادل نگه می‌دارد.',
        points: [
            'الگوی رایج clamp(min, preferred, max) است؛ مثلاً font-size: clamp(1rem, 0.9rem + 0.6vw, 1.5rem).',
            'در مقدار preferred می‌توانید rem و vw را ترکیب کنید تا هم اندازه پایه دسترس‌پذیری حفظ شود و هم با عرض صفحه رشد کند.',
            'فاصله‌های بخش‌ها و padding را هم می‌توان سیال کرد: padding-block: clamp(2rem, 5vw, 5rem).',
            'برای متن‌ها همیشه یک حداقل خوانا (حدود 16px) و حداکثر معقول تعیین کنید؛ مقدار vw خالص می‌تواند در صفحه‌های کوچک متن را بسیار ریز یا در بزرگ بسیار درشت کند.',
            'Container Queries (@container) گام بعدی واکنش‌گرایی است و به کامپوننت اجازه می‌دهد بر اساس عرض ظرف خودش تغییر کند، نه عرض کل صفحه؛ پشتیبانی آن در مرورگرهای مدرن خوب است.'
        ],
        table: {
            headers: ['هدف', 'الگو', 'محدوده'],
            rows: [
                ['عنوان اصلی', 'clamp(2rem, 1.2rem + 2.5vw, 3.5rem)', '۳۲ تا ۵۶ پیکسل'],
                ['متن بدنه', 'clamp(1rem, 0.95rem + 0.2vw, 1.125rem)', '۱۶ تا ۱۸ پیکسل'],
                ['فاصله بخش', 'clamp(2rem, 5vw, 5rem)', '۳۲ تا ۸۰ پیکسل'],
                ['عرض کانتینر', 'min(100% - 32px, 1120px)', 'واکنش‌گرا'],
                ['Grid کارت', 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', 'خودتنظیم']
            ]
        },
        code: {
            caption: 'اندازه‌های سیال برای تیتر، متن و فاصله‌ها',
            lang: 'css',
            source: `:root {
    --step-1: clamp(1.25rem, 1.1rem + 0.6vw, 1.6rem);
    --step-2: clamp(1.6rem, 1.3rem + 1.2vw, 2.2rem);
    --step-3: clamp(2rem, 1.4rem + 2.4vw, 3.4rem);
    --space-section: clamp(2rem, 5vw, 5rem);
}

body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    font-size: clamp(1rem, 0.95rem + 0.2vw, 1.125rem);
    line-height: 1.8;
    color: #1f2937;
    background-color: #f8fafc;
}

.container {
    width: min(100% - 32px, 1120px);
    margin-inline: auto;
}

.hero {
    padding-block: var(--space-section);
}

.hero h1 {
    font-size: var(--step-3);
    line-height: 1.25;
    margin: 0 0 0.5em;
}

.hero p {
    font-size: var(--step-1);
    max-width: 60ch;
    color: #475569;
}

.section-title {
    font-size: var(--step-2);
    margin-bottom: 1rem;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
    gap: clamp(12px, 2vw, 24px);
}

.card {
    padding: clamp(16px, 2.5vw, 28px);
    border-radius: 14px;
    border: 1px solid #e2e8f0;
    background-color: #ffffff;
}

/* نمونه Container Query برای کامپوننت کارت */
.card-wrap {
    container-type: inline-size;
}

@container (min-width: 420px) {
    .card {
        display: grid;
        grid-template-columns: 120px 1fr;
        gap: 20px;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="container hero">
    <h1>طراحی سیال و واکنش‌گرا</h1>
    <p>اندازه‌ها بدون پرش ناگهانی با صفحه هماهنگ می‌شوند.</p>
</header>

<section class="container">
    <h2 class="section-title">دوره‌های محبوب</h2>
    <div class="cards">
        <div class="card-wrap">
            <article class="card">کارت اول</article>
        </div>
        <div class="card-wrap">
            <article class="card">کارت دوم</article>
        </div>
    </div>
</section>`
        },
        tip: 'در clamp() همیشه حداقل را با rem یا px مشخص کنید تا اگر کاربر فونت مرورگر را تغییر داد یا صفحه بسیار باریک شد، متن از حد خوانا کوچک‌تر نشود.'
    },
    {
        id: 'css-rwd-viewport',
        num: '67.4',
        title: 'RWD Viewport',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'ویوپورت محدوده قابل مشاهده صفحه در دستگاه کاربر است و تگ meta viewport به مرورگر موبایل می‌گوید صفحه را در عرض واقعی دستگاه نمایش دهد، نه در یک عرض مجازی بزرگ‌تر. تنظیم درست آن پیش‌نیاز هر طراحی واکنش‌گرای واقعی است.',
        points: [
            'تگ <meta name="viewport" content="width=device-width, initial-scale=1.0"> را حتماً در head قرار دهید؛ بدون آن مرورگر موبایل صفحه را کوچک‌نمایی می‌کند.',
            'از maximum-scale=1 یا user-scalable=no استفاده نکنید؛ این کار بزرگ‌نمایی کاربران کم‌بینا را از بین می‌برد و دسترس‌پذیری را نقض می‌کند.',
            'برای دستگاه‌های دارای بریدگی (Notch) می‌توان viewport-fit=cover را اضافه کرد و در CSS از env(safe-area-inset-*) برای فاصله امن استفاده کرد.',
            'واحدهای ویوپورت مثل vw و vh برای اندازه‌های نسبی به پنجره مفیدند، اما در موبایل نوار آدرس ارتفاع vh را تغییر می‌دهد؛ از dvh یا svh برای ارتفاع کامل استفاده کنید.',
            'اندازه‌گیری واقعی با Device Toolbar و تست روی دستگاه واقعی یا شبیه‌ساز، جای حدس زدن درباره رفتار ویوپورت را می‌گیرد؛ به حالت افقی و چرخش صفحه هم دقت کنید.'
        ],
        table: {
            headers: ['تنظیم', 'مقدار پیشنهادی', 'نکته'],
            rows: [
                ['width', 'device-width', 'هم‌عرض دستگاه واقعی'],
                ['initial-scale', '1.0', 'بدون بزرگ‌نمایی اولیه'],
                ['viewport-fit', 'cover', 'گوشه‌های گرد و بریدگی'],
                ['ارتفاع کامل', '100dvh', 'جایگزین 100vh در موبایل'],
                ['فاصله امن', 'env(safe-area-inset-bottom)', 'نوارهای سیستم']
            ]
        },
        code: {
            caption: 'استفاده از واحدهای پویا و فاصله امن ویوپورت',
            lang: 'css',
            source: `.hero {
    min-height: 100svh;
    min-height: 100dvh;
    display: grid;
    place-items: center;
    padding-block: 48px;
}

.bottom-bar {
    position: fixed;
    inset-inline: 0;
    inset-block-end: 0;
    padding: 12px 16px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom, 0px));
    background-color: #0f172a;
    color: #ffffff;
}

.app-shell {
    min-height: 100dvh;
    display: grid;
    grid-template-rows: auto 1fr auto;
}

@property --vh {
    syntax: "<length>";
    inherits: false;
    initial-value: 100dvh;
}`
        },
        extra: {
            caption: 'تنظیمات صحیح viewport در HTML',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <title>صفحه واکنش‌گرا</title>
</head>
<body>
    <div class="app-shell">
        <header>سربرگ</header>
        <main class="hero">محتوای اصلی در ارتفاع کامل</main>
        <footer>پاورقی</footer>
    </div>
</body>
</html>`
        },
        tip: 'تگ viewport را فقط با ویژگی‌های width و initial-scale و در صورت نیاز viewport-fit تنظیم کنید؛ مقدارهای مسدودکننده بزرگ‌نمایی مثل maximum-scale=1 یا user-scalable=no را حذف کنید تا کاربران کم‌بینا بتوانند صفحه را بزرگ کنند.'
    },
    {
        id: 'css-rwd-grid-view',
        num: '67.5',
        title: 'RWD Grid View',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'نمای شبکه‌ای واکنش‌گرا (Responsive Grid View) محتوا را در تعداد ستون‌هایی نمایش می‌دهد که با عرض صفحه هماهنگ باشد. با Grid یا Flexbox و auto-fit می‌توان شبکه‌ای ساخت که خودش تصمیم بگیرد چند کارت در هر ردیف جا شود.',
        points: [
            'الگوی خودتنظیم Grid با grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)) بدون Media Query تعداد ستون‌ها را تنظیم می‌کند.',
            'برای کنترل ظریف‌تر می‌توان با min-width و Media Query تعداد ستون‌ها را افزایش داد: یک ستون در موبایل، دو در تبلت و سه در دسکتاپ.',
            'در سیستم ۱۲ ستونی، می‌توان در موبایل همه بخش‌ها را span 12 کرد و در دسکتاپ هر بخش را به نسبت مورد نظر تقسیم کرد.',
            'از minmax(0, 1fr) و min-width: 0 روی آیتم‌ها استفاده کنید تا محتوای بلند مثل کد یا URL باعث سرریز و باز شدن ستون نشود.',
            'gap را روی کانتینر تنظیم کنید تا فاصله‌ها در همه ردیف‌ها یکدست باشد و در عرض‌های کوچک gap را کمی کمتر در نظر بگیرید.'
        ],
        code: {
            caption: 'شبکه خودتنظیم کارت‌ها و نسخه ۱۲ ستونی',
            lang: 'css',
            source: `.auto-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
    gap: clamp(12px, 2vw, 24px);
}

.auto-grid > * {
    min-width: 0;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.grid-12 {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 16px;
}

.grid-12 > * {
    grid-column: span 12;
}

@media (min-width: 640px) {
    .grid-12 .col-sm-6 {
        grid-column: span 6;
    }
}

@media (min-width: 960px) {
    .grid-12 .col-lg-8 {
        grid-column: span 8;
    }

    .grid-12 .col-lg-4 {
        grid-column: span 4;
    }
}

.dashboard {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
    gap: 20px;
    max-width: 1180px;
    margin-inline: auto;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="grid-12">
    <article class="col-sm-6 col-lg-8">محتوای اصلی</article>
    <aside class="col-sm-6 col-lg-4">ستون کناری</aside>
</section>

<section class="auto-grid">
    <article><h2>کارت اول</h2><p>توضیح کوتاه.</p></article>
    <article><h2>کارت دوم</h2><p>توضیح کوتاه.</p></article>
    <article><h2>کارت سوم</h2><p>توضیح کوتاه.</p></article>
    <article><h2>کارت چهارم</h2><p>توضیح کوتاه.</p></article>
</section>`
        },
        tip: 'اگر با auto-fit کارت‌ها خیلی پهن می‌شوند، max-width روی کارت یا حداقل minmax را بزرگ‌تر کنید؛ در سیستم‌های ۱۲ ستونی همیشه سبک کلاس‌ها را از موبایل شروع کنید و در Media Queryهای بزرگ‌تر گسترش دهید.'
    },
    {
        id: 'css-rwd-images',
        num: '67.6',
        title: 'RWD Images',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'تصاویر واکنش‌گرا باید با تغییر اندازه صفحه مقیاس بگیرند، سرریز نکنند و بهترین نسخه ممکن را برای اندازه و تراکم پیکسلی دستگاه دریافت کنند. ترکیب CSS با سینتکس srcset و sizes در HTML این کار را کامل می‌کند.',
        points: [
            'قاعده پایه img { max-width: 100%; height: auto; display: block; } جلوی سرریز تصویر را می‌گیرد و نسبت ابعاد را حفظ می‌کند.',
            'با aspect-ratio و object-fit: cover می‌توان قاب‌های ثابت با تصاویر بریده‌شده و بدون اعوجاج ساخت.',
            'در HTML با srcset و sizes نسخه‌های مختلف تصویر را معرفی کنید تا مرورگر مناسب‌ترین فایل را انتخاب کند و پهنای باند کم شود.',
            'عنصر picture با source و media برای هنر‌گردانی (Art Direction) و فرمت‌های مدرن مثل WebP و AVIF استفاده می‌شود؛ تصویر پایه img همچنان برای fallback است.',
            'برای تصاویر خارج از ناحیه دید از loading="lazy" و برای تصاویر مهم بالای صفحه از fetchpriority="high" استفاده کنید و همیشه width و height یا aspect-ratio برای جلوگیری از پرش چیدمان (CLS) تعیین کنید.'
        ],
        table: {
            headers: ['ابزار', 'کاربرد', 'نکته'],
            rows: [
                ['max-width: 100%', 'مقیاس و عدم سرریز', 'همراه height: auto'],
                ['srcset + sizes', 'انتخاب نسخه متناسب', 'کاهش حجم دانلود'],
                ['picture + source', 'فرمت‌های جدید و Art Direction', 'fallback در img'],
                ['aspect-ratio', 'حفظ نسبت و جلوگیری از CLS', 'قبل از بارگذاری'],
                ['loading="lazy"', 'تأخیر در بارگذاری', 'نه برای تصویر اول صفحه']
            ]
        },
        code: {
            caption: 'تصویر کامل، کارت بریده‌شده و نسبت ابعاد پایدار',
            lang: 'css',
            source: `img {
    max-width: 100%;
    height: auto;
    display: block;
}

.cover {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 14px;
    background-color: #e2e8f0;
}

.avatar {
    width: clamp(64px, 12vw, 120px);
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 50%;
}

.hero-picture img {
    width: 100%;
    height: auto;
    aspect-ratio: 21 / 9;
    object-fit: cover;
    border-radius: 18px;
}

@media (max-width: 600px) {
    .hero-picture img {
        aspect-ratio: 4 / 3;
    }
}`
        },
        extra: {
            caption: 'srcset، sizes و picture در HTML',
            lang: 'html',
            source: `<img
    class="cover"
    src="photo-800.jpg"
    srcset="photo-480.jpg 480w, photo-800.jpg 800w, photo-1200.jpg 1200w"
    sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 400px"
    width="800"
    height="450"
    loading="lazy"
    alt="نمای یک ساختمان مدرن">

<picture class="hero-picture">
    <source
        media="(min-width: 900px)"
        srcset="hero-wide.avif 1600w, hero-wide.webp 1600w"
        type="image/avif">
    <source media="(min-width: 900px)" srcset="hero-wide.webp" type="image/webp">
    <img src="hero-mobile.jpg" width="800" height="600" alt="منظره کوهستان">
</picture>`
        },
        tip: 'در srcset و sizes همیشه عرض واقعی تصویر را درست اعلام کنید و تصویر fallback را با اندازه و نسبت مناسب بگذارید؛ اگر aspect-ratio یا width/height نداشته باشید، بارگذاری تصویر می‌تواند چیدمان را جابه‌جا کند و تجربه کاربر را آزار دهد.'
    },
    {
        id: 'css-rwd-videos',
        num: '67.7',
        title: 'RWD Videos',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'ویدیوهای واکنش‌گرا مثل تصاویر باید با عرض صفحه هماهنگ شوند و نسبت ابعاد خود را حفظ کنند. برای ویدیوی HTML5 و iframeهای خارجی مثل یوتیوب، تکنیک‌های aspect-ratio و نسبت درصدی راه‌حل اصلی هستند.',
        points: [
            'روی عنصر video و روی iframe مقدار width: 100% و height: auto بگذارید تا نسبت ابعاد داخلی حفظ شود؛ برای video می‌توان max-width نیز تعیین کرد.',
            'برای جاسازی iframe که نسبت ابعاد را خودش مدیریت نمی‌کند، کانتینر را با position: relative و aspect-ratio: 16 / 9 بسازید و iframe را با inset: 0 و width/height کامل قرار دهید.',
            'روش قدیمی‌تر padding-bottom: 56.25% با position: absolute هم هنوز کار می‌کند اما aspect-ratio کد را ساده‌تر و خواناتر می‌کند.',
            'برای پرکردن قاب‌های ثابت با ویدیو از object-fit: cover یا contain استفاده کنید و در عنصر video ویژگی playsinline را برای موبایل در نظر بگیرید.',
            'iframeهای خارجی می‌توانند پهنای باند و حریم خصوصی را تحت تأثیر قرار دهند؛ از loading="lazy" و در صورت نیاز نسخه no-cookie استفاده کنید و همیشه مسیر تعاملی جایگزین یا زیرنویس فراهم کنید.'
        ],
        code: {
            caption: 'ویدیوی HTML5 و iframe با نسبت ابعاد ثابت',
            lang: 'css',
            source: `.video {
    display: block;
    width: 100%;
    max-width: 100%;
    height: auto;
    border-radius: 14px;
    background-color: #0f172a;
}

.cover-video {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 14px;
}

.video-frame {
    width: 100%;
    aspect-ratio: 16 / 9;
    position: relative;
    overflow: hidden;
    border-radius: 14px;
    background-color: #0f172a;
}

.video-frame iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
}

.video-columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
    gap: 20px;
}

@media (max-width: 600px) {
    .video-frame {
        aspect-ratio: 4 / 3;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML ویدیو و iframe',
            lang: 'html',
            source: `<video class="video" controls poster="poster.jpg" preload="metadata" playsinline>
    <source src="intro.webm" type="video/webm">
    <source src="intro.mp4" type="video/mp4">
    مرورگر شما از ویدیو پشتیبانی نمی‌کند.
</video>

<div class="video-frame">
    <iframe
        src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
        title="ویدیوی معرفی دوره CSS"
        loading="lazy"
        allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
    </iframe>
</div>`
        },
        tip: 'iframe را همیشه داخل کانتینر با نسبت ابعاد قرار دهید؛ اگر width و height مستقیم روی iframe بگذارید، در صفحه‌های کوچک یا کادرهای غیرمنتظره کشیده یا بریده می‌شود. در ویدیوهای HTML5 هم poster و زیرنویس را برای دسترس‌پذیری فراموش نکنید.'
    },
    {
        id: 'css-rwd-frameworks',
        num: '67.8',
        title: 'RWD Frameworks',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'فریم‌ورک‌های CSS مثل Bootstrap، Tailwind CSS و Foundation ابزارها و کلاس‌های آماده برای ساخت سریع رابط واکنش‌گرا فراهم می‌کنند. شناخت نقاط قوت و هزینه هر کدام به انتخاب درست برای پروژه کمک می‌کند.',
        points: [
            'Bootstrap با گرید ۱۲ ستونی و کلاس‌های آماده مثل container، row، col-md-6 و utilityهای فاصله و رنگ سرعت توسعه بالا می‌دهد، اما ممکن است صفحات شبیه هم شوند و حجم اضافه داشته باشد.',
            'Tailwind CSS رویکرد Utility-First دارد؛ کلاس‌هایی مثل flex، md:grid-cols-2 و p-4 در HTML نوشته می‌شوند و با یک مرحله build فقط کلاس‌های استفاده‌شده در خروجی می‌مانند.',
            'Foundation و Bulma و دیگر فریم‌ورک‌ها هم امکانات مشابهی دارند؛ انتخاب بین آن‌ها به تیم، اندازه پروژه و نیاز به سفارشی‌سازی بستگی دارد.',
            'نقاط شکست رایج فریم‌ورک‌ها تقریباً یکی است: موبایل اول، sm حدود 576 یا 640، md حدود 768، lg حدود 992 یا 1024 و xl حدود 1200 یا 1280 پیکسل.',
            'استفاده از فریم‌ورک نباید جای فهم CSS را بگیرد؛ در پروژه‌های کوچک یا زمانی که به ظاهر کاملاً اختصاصی نیاز دارید، نوشتن CSS سفارشی سبک‌تر و قابل نگهداری‌تر است.'
        ],
        table: {
            headers: ['فریم‌ورک', 'رویکرد', 'مناسب برای'],
            rows: [
                ['Bootstrap', 'کامپوننت و گرید آماده', 'پروژه‌های سریع و تیمی'],
                ['Tailwind CSS', 'Utility-First', 'طراحی سفارشی و سریع'],
                ['Foundation', 'گرید و کامپوننت پیشرفته', 'پروژه‌های بزرگ'],
                ['Bulma', 'کلاس‌محور و ساده', 'پروژه‌های کوچک'],
                ['CSS سفارشی', 'کنترل کامل', 'کارایی و استایل اختصاصی']
            ]
        },
        code: {
            caption: 'پیاده‌سازی سبک یک گرید شبیه فریم‌ورک با Media Query',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

.container {
    width: min(100% - 24px, 1200px);
    margin-inline: auto;
}

.row {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 16px;
}

.col-12 { grid-column: span 12; }
.col-6 { grid-column: span 6; }

@media (max-width: 575.98px) {
    .col-6 {
        grid-column: span 12;
    }
}

@media (min-width: 768px) {
    .md-col-6 { grid-column: span 6; }
    .md-col-4 { grid-column: span 4; }
}

@media (min-width: 1024px) {
    .lg-col-4 { grid-column: span 4; }
    .lg-col-8 { grid-column: span 8; }
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
}

.visually-hidden {
    display: none;
}

.visible-md {
    display: none;
}

@media (min-width: 768px) {
    .visually-hidden {
        display: block;
    }

    .visible-md {
        display: block;
    }
}`
        },
        extra: {
            caption: 'الگوی HTML با کلاس‌های گریدی و Tailwind',
            lang: 'html',
            source: `<div class="container">
    <div class="row">
        <section class="col-12 md-col-8 lg-col-8">محتوای اصلی</section>
        <aside class="col-12 md-col-4 lg-col-4">ستون کناری</aside>
    </div>
</div>

<!-- نمونه معادل با Tailwind CSS -->
<div class="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-3">
    <main class="md:col-span-2">محتوا</main>
    <aside>کناری</aside>
</div>`
        },
        tip: 'فریم‌ورک را بی‌دلیل به پروژه اضافه نکنید؛ اگر فقط به یک گرید واکنش‌گرا نیاز دارید، چند خط CSS سفارشی همان کار را بدون بارگذاری اضافه انجام می‌دهد. اگر فریم‌ورک انتخاب کردید، نسخه را ثابت نگه دارید و کلاس‌های استفاده‌نشده را حذف کنید.'
    },
    {
        id: 'css-rwd-templates',
        num: '67.9',
        title: 'RWD Templates',
        group: 'CSS Responsive',
        parent: 'css-responsive',
        summary: 'قالب واکنش‌گرا یک الگوی چیدمان آماده برای صفحه‌هایی مثل فروشگاه، وبلاگ یا داشبورد است که از ابتدا برای موبایل طراحی شده و در صفحه‌های بزرگ‌تر گسترش می‌یابد. ساختار آن معمولاً شامل هدر، ناوبری، بخش اصلی، کناری و پاورقی است.',
        points: [
            'چیدمان را از موبایل تک‌ستونه شروع کنید و در Media Queryهای بزرگ‌تر ناحیه‌ها را کنار هم قرار دهید؛ نام ناحیه‌ها را با grid-template-areas خوانا نگه دارید.',
            'هدر چسبان با position: sticky، ناوبری Flexbox با flex-wrap و دکمه منوی موبایل را در قالب در نظر بگیرید و مطمئن شوید بدون جاوااسکریپت هم محتوا قابل استفاده است.',
            'در بخش اصلی از Grid خودتنظیم برای کارت‌ها، تصاویر با aspect-ratio و تایپوگرافی سیال با clamp() استفاده کنید.',
            'فوتر را با Flexbox یا Grid چندستونه کنید و در موبایل به یک ستون تبدیل کنید؛ متن‌های بلند را با overflow-wrap: anywhere محافظت کنید.',
            'قالب را در عرض‌های 320، 480، 768، 1024 و 1440 پیکسل تست کنید و به سرریز افقی، اندازه سطح لمسی، کنتراست و ترتیب فوکوس با کیبورد دقت کنید.'
        ],
        code: {
            caption: 'قالب کامل فروشگاه واکنش‌گرا با ناحیه‌های نام‌دار',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    font-size: clamp(1rem, 0.95rem + 0.2vw, 1.1rem);
    line-height: 1.8;
    color: #1f2937;
    background-color: #f8fafc;
}

.container {
    width: min(100% - 32px, 1140px);
    margin-inline: auto;
}

.layout {
    display: grid;
    grid-template-areas:
        "header"
        "hero"
        "main"
        "aside"
        "footer";
    gap: 20px;
    padding-block: 20px;
}

.site-header {
    grid-area: header;
    position: sticky;
    top: 0;
    z-index: 20;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-block: 12px;
    background-color: rgb(255 255 255 / 92%);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid #e2e8f0;
}

.nav {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}

.nav a {
    display: block;
    min-height: 44px;
    padding: 10px 14px;
    border-radius: 8px;
    color: #334155;
    text-decoration: none;
}

.nav a:hover,
.nav a:focus-visible {
    background-color: #f1f5f9;
    outline: 2px solid #93c5fd;
    outline-offset: 2px;
}

.hero {
    grid-area: hero;
    display: grid;
    grid-template-columns: 1fr;
    gap: 20px;
    align-items: center;
    padding: clamp(20px, 4vw, 40px);
    border-radius: 18px;
    background-color: #0f172a;
    color: #ffffff;
}

.hero h1 {
    font-size: clamp(1.8rem, 4vw, 3rem);
    line-height: 1.25;
    margin: 0 0 10px;
}

.hero img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 14px;
}

.main {
    grid-area: main;
    min-width: 0;
}

.products {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
    gap: 16px;
}

.product {
    min-width: 0;
    padding: 16px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.product img {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 10px;
}

.aside {
    grid-area: aside;
    min-width: 0;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.site-footer {
    grid-area: footer;
    padding-block: 20px;
    border-top: 1px solid #e2e8f0;
    color: #64748b;
    text-align: center;
}

@media (min-width: 700px) {
    .layout {
        grid-template-columns: minmax(0, 1fr) 260px;
        grid-template-areas:
            "header header"
            "hero hero"
            "main aside"
            "footer footer";
    }

    .hero {
        grid-template-columns: 1.1fr 1fr;
    }
}

@media (min-width: 1000px) {
    .layout {
        grid-template-columns: minmax(0, 1fr) 300px;
    }

    .products {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }
}`
        },
        extra: {
            caption: 'ساختار HTML قالب',
            lang: 'html',
            source: `<div class="container">
    <div class="layout">
        <header class="site-header">
            <strong>فروشگاه نمونه</strong>
            <nav class="nav" aria-label="ناوبری اصلی">
                <a href="/">خانه</a>
                <a href="/products">محصولات</a>
                <a href="/contact">تماس</a>
            </nav>
        </header>

        <section class="hero">
            <div>
                <h1>محصولات دست‌ساز برای خانه شما</h1>
                <p>طراحی ساده، متریال باکیفیت و ارسال سریع.</p>
            </div>
            <img src="hero.jpg" alt="نمای محصولات در فضای خانه">
        </section>

        <main class="main">
            <h2>پرفروش‌ها</h2>
            <section class="products">
                <article class="product">
                    <img src="product-1.jpg" alt="گلدان سرامیکی">
                    <h3>گلدان سرامیکی</h3>
                    <p>۲۸۰٬۰۰۰ تومان</p>
                </article>
                <article class="product">
                    <img src="product-2.jpg" alt="چراغ رومیزی">
                    <h3>چراغ رومیزی</h3>
                    <p>۴۵۰٬۰۰۰ تومان</p>
                </article>
                <article class="product">
                    <img src="product-3.jpg" alt="سینی چوبی">
                    <h3>سینی چوبی</h3>
                    <p>۱۹۰٬۰۰۰ تومان</p>
                </article>
            </section>
        </main>

        <aside class="aside">
            <h2>دسته‌بندی‌ها</h2>
            <ul>
                <li><a href="/decor">دکوراسیون</a></li>
                <li><a href="/lighting">روشنایی</a></li>
            </ul>
        </aside>

        <footer class="site-footer">تمام حقوق محفوظ است.</footer>
    </div>
</div>`
        },
        tip: 'قالب‌های آماده را بدون تست کورکورانه کپی نکنید؛ ساختار HTML و کلاس‌ها را با محتوای واقعی و جهت راست‌به‌چپ تطبیق دهید و همیشه نسخه موبایل را با کیبورد و بزرگ‌نمایی تست کنید.'
    }
);
