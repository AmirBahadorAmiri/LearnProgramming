COURSE_LESSONS.push(
    {
        id: 'css-units',
        num: '42',
        title: 'CSS Units',
        group: 'CSS Advanced',
        summary: 'واحدهای CSS اندازه‌ها را بر حسب مطلق یا نسبی مشخص می‌کنند. انتخاب درست واحد بین px، rem، em، درصد و واحدهای ویوپورت تفاوت زیادی در واکنش‌گرایی، دسترس‌پذیری و مقیاس‌پذیری طراحی ایجاد می‌کند.',
        points: [
            'واحدهای مطلق مثل px، cm، mm، in، pt و pc اندازه ثابت دارند؛ px در وب پرکاربردترین است ولی نسبت به تنظیمات کاربر مقیاس نمی‌شود.',
            'واحد rem نسبت به فونت ریشه (html) و em نسبت به فونت والد محاسبه می‌شود؛ rem برای اندازه‌های سراسری و دسترس‌پذیری بهتر است.',
            'درصد (%) نسبت به اندازه والد یا ویژگی مربوطه محاسبه می‌شود و برای عرض‌ها، padding و چیدمان واکنش‌گرا مفید است.',
            'واحدهای ویوپورت مثل vw، vh، vmin و vmax نسبت به ابعاد پنجره هستند؛ dvh، svh و lvh برای مدیریت نوارهای مرورگر موبایل ساخته شده‌اند.',
            'واحد ch برابر عرض کاراکتر صفر است و برای محدود کردن عرض متن عالی است؛ واحد fr مخصوص Grid است و نسبت فضای آزاد را تعیین می‌کند.'
        ],
        table: {
            headers: ['واحد', 'نسبت به', 'کاربرد رایج'],
            rows: [
                ['px', 'مقدار مطلق', 'کادر، سایه، جزئیات ثابت'],
                ['rem', 'فونت ریشه', 'اندازه فونت، فاصله‌ها'],
                ['em', 'فونت عنصر/والد', 'فاصله داخل کامپوننت'],
                ['%', 'اندازه والد', 'عرض، ارتفاع، padding'],
                ['vw / vh', 'ابعاد ویوپورت', 'بخش‌های تمام‌صفحه'],
                ['dvh', 'ارتفاع پویا ویوپورت', 'ارتفاع مناسب موبایل'],
                ['ch', 'عرض کاراکتر صفر', 'عرض خوانای متن'],
                ['fr', 'فضای آزاد Grid', 'نسبت ستون‌ها']
            ]
        },
        code: {
            caption: 'استفاده هماهنگ از واحدهای مختلف',
            lang: 'css',
            source: `html {
    font-size: 100%;
}

body {
    font-size: 1rem;
    line-height: 1.7;
    margin: 0;
}

.container {
    width: min(100% - 2rem, 70rem);
    margin-inline: auto;
}

.article {
    max-width: 68ch;
}

.hero {
    min-height: 60dvh;
    padding: 3rem 1.5rem;
}

.card {
    padding: 1.25rem;
    border-radius: 0.75rem;
    border: 1px solid #e2e8f0;
}

.card h2 {
    font-size: 1.25em;
    margin-bottom: 0.5em;
}

.grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 1rem;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<main class="container">
    <section class="hero">
        <h1>واحدهای CSS</h1>
    </section>
    <article class="article">
        <div class="card">
            <h2>عنوان کارت</h2>
            <p>متن با اندازه و فاصله‌های نسبی.</p>
        </div>
    </article>
</main>`
        },
        tip: 'در توابعی مثل calc() می‌توانید واحدهای مختلف مثل rem و px را با هم ترکیب کنید؛ اما مقادیر بدون واحد فقط در جاهایی مثل line-height و flex-grow معنا دارند.'
    },
    {
        id: 'css-inheritance',
        num: '42.1',
        title: 'CSS Inheritance',
        group: 'CSS Advanced',
        summary: 'در CSS بسیاری از ویژگی‌ها از والد به فرزندان به ارث می‌رسند؛ مثل رنگ متن و فونت. ارث‌بری باعث یکدستی استایل‌ها می‌شود، اما بعضی ویژگی‌ها مثل margin و border ارث نمی‌رسند و باید آگاهانه کنترل شوند.',
        points: [
            'ویژگی‌های متنی مثل color، font-family، font-size، line-height و text-align ارث می‌رسند؛ ویژگی‌های جعبه مثل padding، margin، border و background-color معمولاً ارث نمی‌رسند.',
            'کلیدواژه inherit مقدار ویژگی را به‌زور از والد می‌گیرد؛ حتی اگر آن ویژگی به‌طور پیش‌فرض ارث‌بری‌پذیر نباشد.',
            'initial مقدار ویژگی را به مقدار اولیه طبق مشخصات CSS برمی‌گرداند و unset بسته به نوع ویژگی رفتار inherit یا initial را انتخاب می‌کند.',
            'revert مقدار را به استایل مرورگر یا لایه قبلی Cascade برمی‌گرداند و در بازنویسی کتابخانه‌ها کاربرد دارد.',
            'مقدارهای همه‌جا (All) مثل all: unset استایل‌های ارث‌رسیده و مستقیم را یکجا بازنشانی می‌کنند، اما با احتیاط استفاده کنید چون ممکن است ویژگی‌های لازم را هم پاک کنند.'
        ],
        table: {
            headers: ['کلیدواژه', 'رفتار', 'کاربرد'],
            rows: [
                ['inherit', 'گرفتن مقدار از والد', 'هم‌رنگ کردن دکمه با متن'],
                ['initial', 'مقدار پیش‌فرض CSS', 'بازنشانی یک ویژگی'],
                ['unset', 'inherit یا initial', 'پاک کردن استایل اضافه'],
                ['revert', 'بازگشت به استایل مرورگر/لایه قبلی', 'بازنویسی کتابخانه'],
                ['all: unset', 'اعمال unset روی همه ویژگی‌ها', 'ریست کامل یک عنصر']
            ]
        },
        code: {
            caption: 'ارث‌بری رنگ و فونت و بازنشانی هدفمند',
            lang: 'css',
            source: `body {
    color: #1f2937;
    font-family: Vazirmatn, Tahoma, sans-serif;
}

.card {
    padding: 20px;
    border: 1px solid #e2e8f0;
    /* color و font از body ارث می‌رسند */
}

.btn {
    color: inherit;
    font-family: inherit;
    padding: 8px 14px;
    border: 1px solid currentColor;
    border-radius: 8px;
    background-color: transparent;
}

.field input {
    color: #0f172a;
    font-size: 1rem;
}

.note {
    color: #1d4ed8;
}

.note span {
    color: unset;
}

.reset-all {
    all: unset;
    cursor: pointer;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="card">
    <h2>عنوان کارت</h2>
    <p>این متن رنگ و فونت را از عنصر والد به ارث می‌برد.</p>
    <button class="btn" type="button">دکمه هم‌رنگ متن</button>
</article>`
        },
        tip: 'اگر رنگ یا فونت در یک عنصر به‌ظاهر اعمال نمی‌شود، بررسی کنید آیا ویژگی را روی عنصر درست گذاشته‌اید و مقدار ارث‌رسیده از والد آن را بازنویسی نمی‌کند؛ برای فرم‌ها font: inherit را فراموش نکنید.'
    },
    {
        id: 'css-specificity',
        num: '43',
        title: 'CSS Specificity',
        group: 'CSS Advanced',
        summary: 'Specificity (ویژگی‌مندی) معیاری است که تعیین می‌کند وقتی چند قاعده با هم تعارض دارند کدام‌یک برنده می‌شود. درک این مفهوم از نوشتن !important و انتخابگرهای پیچیده بی‌نیازتان می‌کند و نگهداری استایل را ساده می‌سازد.',
        points: [
            'specificity به‌صورت یک سه‌گانه (الف، ب، ج) محاسبه می‌شود: شناسه‌ها، کلاس‌ها/صفت‌ها/شبه‌کلاس‌ها و عناصر/شبه‌عنصرها.',
            'استایل درون‌خطی (style="...") از همه انتخابگرهای معمولی بالاتر است و !important از همه این‌ها بالاتر.',
            'انتخابگر * specificity صفر دارد و ترکیب‌کننده‌ها مثل >، + و فاصله نیز specificity اضافه نمی‌کنند.',
            'در صورت برابر بودن specificity، قاعده‌ای که در ترتیب بارگذاری پایین‌تر یا در فایل بعدی باشد برنده است.',
            ':where() specificity صفر دارد ولی :is() و :not() specificity بیشترین انتخابگر داخل خود را به عنصر اضافه می‌کنند.'
        ],
        table: {
            headers: ['انتخابگر', 'specificity', 'توضیح'],
            rows: [
                ['*', '(0, 0, 0)', 'همه عناصر'],
                ['li', '(0, 0, 1)', 'یک عنصر'],
                ['.card', '(0, 1, 0)', 'یک کلاس'],
                ['a:hover', '(0, 1, 1)', 'یک شبه‌کلاس و یک عنصر'],
                ['#header', '(1, 0, 0)', 'یک شناسه'],
                ['style="..."', '(1, 0, 0, 0)', 'درون‌خطی، بالاتر از شناسه'],
                ['!important', 'بالاترین', 'در صورت نیاز و با احتیاط']
            ]
        },
        code: {
            caption: 'مقایسه specificity و ترتیب قواعد',
            lang: 'css',
            source: `/* specificity: (0, 0, 1) */
p {
    color: #334155;
}

/* specificity: (0, 1, 0) - برنده می‌شود */
.note {
    color: #1d4ed8;
}

/* specificity: (0, 2, 0) - حتی قوی‌تر */
.article .note {
    color: #7c3aed;
}

/* با :where می‌توان specificity را صفر نگه داشت */
:where(.article .note) {
    color: #334155;
}

/* اگر دو قاعده هم‌وزن باشند، دومی برنده است */
.btn {
    background-color: #2563eb;
}

.btn {
    background-color: #16a34a;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p>پاراگراف عادی</p>
<p class="note">پاراگراف با کلاس note</p>
<article class="article">
    <p class="note">پاراگراف داخل مقاله</p>
</article>
<button class="btn" type="button">دکمه</button>`
        },
        tip: 'به جای بالا بردن specificity با تودرتویی بی‌مورد انتخابگرها، ساختار کلاس‌ها را ساده و کم‌عمق نگه دارید؛ اگر مجبور شدید از !important استفاده کنید، نشانه بازبینی معماری استایل است.'
    },
    {
        id: 'css-important',
        num: '44',
        title: 'CSS !important',
        group: 'CSS Advanced',
        summary: 'قاعده‌ای که با !important علامت‌گذاری شود بر همه قواعد معمولی حتی با specificity بالاتر اولویت پیدا می‌کند. این ویژگی ابزار اضطراری برای بازنویسی استایل‌های بیرونی است، اما استفاده زیاد از آن نگهداری کد را دشوار می‌کند.',
        points: [
            '!important در انتهای مقدار ویژگی می‌آید: color: red !important; و باید قبل از سمی‌کالن قرار گیرد.',
            'اگر دو قاعده هر دو !important داشته باشند، باز هم specificity و ترتیب بارگذاری بین آن‌ها تصمیم می‌گیرد.',
            'کاربردهای قابل قبول آن محدود است: بازنویسی استایل کتابخانه‌های شخص ثالث، utilityهای کمکی یا شرایط خاص دسترس‌پذیری.',
            'برای بازنویسی بدون !important ابتدا specificity مناسب یا ترتیب صحیح فایل‌ها را در نظر بگیرید؛ در پروژه‌های مدرن Cascade Layers (@layer) کنترل بهتری می‌دهد.',
            'اگر مجبور به استفاده از !important هستید، دلیل آن را در کامنت کوتاه بنویسید تا توسعه‌دهنده بعدی بتواند بدون شکستن چیزی آن را حذف یا اصلاح کند.'
        ],
        code: {
            caption: 'استفاده کنترل‌شده از !important',
            lang: 'css',
            source: `.hidden {
    display: none !important;
}

/* بازنویسی استایل کتابخانه شخص ثالث در صورت نیاز */
.third-party-modal {
    z-index: 9999 !important;
}

/* راه بهتر: افزایش کنترل با cascade layer */
@layer base, components, utilities;

@layer base {
    .btn {
        background-color: #64748b;
    }
}

@layer components {
    .btn {
        background-color: #2563eb;
    }
}

@layer utilities {
    .text-center {
        text-align: center !important;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<button class="btn" type="button">دکمه</button>
<div class="modal third-party-modal">
    <p class="text-center hidden">محتوای پنهان</p>
</div>`
        },
        tip: 'هر بار که به نوشتن !important فکر می‌کنید، اول بررسی کنید آیا می‌توانید با ترتیب فایل، کلاس دقیق‌تر یا @layer مسئله را حل کنید؛ این تلاش معمولاً به کد تمیزتر منجر می‌شود.'
    },
    {
        id: 'css-math-functions',
        num: '45',
        title: 'CSS Math Functions',
        group: 'CSS Advanced',
        summary: 'توابع ریاضی CSS مثل calc()، min()، max() و clamp() امکان ترکیب واحدها و ساخت مقادیر واکنش‌گرا را فراهم می‌کنند. با این توابع می‌توان اندازه‌هایی نوشت که با اندازه ویوپورت یا والد تغییر کنند و هم‌زمان محدود بمانند.',
        points: [
            'calc() محاسبات ترکیبی با واحدهای مختلف انجام می‌دهد: width: calc(100% - 32px)؛ عملگرهای + و - باید دو طرفشان فاصله باشد.',
            'min(a, b, c) کوچک‌ترین مقدار را انتخاب می‌کند و max() بزرگ‌ترین را؛ مثلاً width: min(100%, 500px) در موبایل جمع می‌شود.',
            'clamp(min, preferred, max) مقدار preferred را در بازه بین min و max نگه می‌دارد و برای فونت و فاصله‌های سیال ایده‌آل است.',
            'توابع ریاضی را می‌توان تودرتو استفاده کرد؛ مثل width: min(100% - 2rem, calc(60ch + 2rem)).',
            'برای مقادیر پویا از واحدهای ترکیبی مثل clamp(1.5rem, 2vw + 1rem, 2.5rem) استفاده کنید؛ این کار اندازه را بدون Media Query زیاد تنظیم می‌کند.'
        ],
        table: {
            headers: ['تابع', 'کار', 'نمونه'],
            rows: [
                ['calc()', 'محاسبه ترکیبی', 'width: calc(100% - 2rem)'],
                ['min()', 'کوچک‌ترین مقدار', 'width: min(100%, 640px)'],
                ['max()', 'بزرگ‌ترین مقدار', 'padding: max(16px, 2vw)'],
                ['clamp()', 'محدود کردن مقدار سیال', 'font-size: clamp(1.2rem, 2vw, 2rem)'],
                ['abs() / sign()', 'مقادیر جدیدتر', 'بررسی پشتیبانی مرورگر']
            ]
        },
        code: {
            caption: 'اندازه‌های واکنش‌گرا با min، max و clamp',
            lang: 'css',
            source: `.container {
    width: min(100% - 2rem, 72rem);
    margin-inline: auto;
}

.title {
    font-size: clamp(1.75rem, 1rem + 3vw, 3.25rem);
    line-height: 1.2;
}

.section {
    padding-block: clamp(2rem, 5vw, 5rem);
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
    gap: clamp(1rem, 2vw, 2rem);
}

.sidebar {
    width: clamp(220px, 25%, 320px);
}

.overlap {
    margin-top: calc(-1 * clamp(1rem, 2vw, 2rem));
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<main class="container">
    <h1 class="title">تیتر واکنش‌گرا</h1>
    <section class="section">
        <div class="grid">
            <article>کارت اول</article>
            <article>کارت دوم</article>
        </div>
    </section>
</main>`
        },
        tip: 'در calc() فاصله اطراف + و - را فراموش نکنید؛ نوشتن calc(100%-32px) نامعتبر است. برای ضرب و تقسیم فاصله لازم نیست اما خوانایی را بهتر می‌کند.'
    },
    {
        id: 'css-optimization',
        num: '45.1',
        title: 'CSS Optimization',
        group: 'CSS Advanced',
        summary: 'بهینه‌سازی CSS حجم فایل، تعداد درخواست‌ها و هزینه رندر مرورگر را کم می‌کند و سرعت نمایش صفحه را بالا می‌برد. این کار هم شامل پاکسازی و کوچک‌سازی کد است و هم انتخاب هوشمندانه ویژگی‌ها و تکنیک‌های بارگذاری.',
        points: [
            'کدهای بی‌استفاده را حذف کنید و از ابزارهایی مثل PurgeCSS یا Coverage در DevTools برای پیدا کردن قواعد استفاده‌نشده کمک بگیرید.',
            'فایل CSS را قبل از انتشار minify کنید (حذف فاصله‌ها و کامنت‌ها) و در سرور با gzip یا Brotli فشرده بفرستید.',
            'CSS حیاتی (Critical CSS) بخش بالای صفحه را درون HTML قرار دهید و بقیه استایل را با media یا defer بارگذاری کنید تا اولین نمایش سریع‌تر شود.',
            'برای انیمیشن‌ها به جای width، top و box-shadow از transform و opacity استفاده کنید؛ این ویژگی‌ها روی لایه گرافیکی پردازش می‌شوند و ری‌فلو کمتری دارند.',
            'انتخابگرهای ساده و کم‌عمق بنویسید، specificity را پایین نگه دارید و تا جای ممکن از overdraw و فیلترهای سنگین روی حجم زیاد پرهیز کنید.'
        ],
        table: {
            headers: ['تکنیک', 'مزیت', 'نکته'],
            rows: [
                ['Minify + gzip/Brotli', 'حجم کمتر انتقال', 'در بیلد نهایی انجام شود'],
                ['Critical CSS', 'اولین نمایش سریع‌تر', 'فقط استایل بالای صفحه'],
                ['حذف قواعد بی‌استفاده', 'کد تمیزتر و سبک‌تر', 'با Coverage در DevTools'],
                ['transform / opacity', 'رندر سریع‌تر انیمیشن', 'به جای top و left'],
                ['@layer و انتخابگر ساده', 'specificity کنترل‌شده', 'جلوگیری از !important']
            ]
        },
        code: {
            caption: 'الگوهای بهینه: انیمیشن لایه‌ای و بارگذاری غیرمسدودکننده',
            lang: 'css',
            source: `.card {
    transition: transform 0.2s ease, opacity 0.2s ease;
}

.card:hover {
    transform: translateY(-4px);
    opacity: 0.96;
}

/* به جای انیمیشن top/left از translate استفاده کنید */
.toast {
    transform: translateY(12px);
    opacity: 0;
    transition: transform 0.25s ease, opacity 0.25s ease;
}

.toast.show {
    transform: translateY(0);
    opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
    .card,
    .toast {
        transition: none;
    }
}

/* فونت با font-display از پنهان ماندن متن جلوگیری می‌کند */`
        },
        extra: {
            caption: 'بارگذاری غیرمسدودکننده در HTML',
            lang: 'html',
            source: `<link rel="preload" href="fonts/Vazirmatn-Regular.woff2" as="font" type="font/woff2" crossorigin>

<!-- استایل غیرحیاتی بدون بلاک کردن رندر -->
<link rel="stylesheet" href="styles.css" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="styles.css"></noscript>`
        },
        tip: 'قبل از بهینه‌سازی، با تب Performance و Lighthouse اندازه‌گیری کنید؛ حذف تصادفی کد ممکن است چیزی را بشکند که به‌سختی دیده می‌شود و تغییرات را همیشه با تست بصری همراه کنید.'
    },
    {
        id: 'css-accessibility',
        num: '45.2',
        title: 'CSS Accessibility',
        group: 'CSS Advanced',
        summary: 'دسترس‌پذیری در CSS یعنی صفحه برای همه کاربران، از جمله کاربران کیبورد، صفحه‌خوان، افراد کم‌بینا و کسانی که به حرکت حساس‌اند، قابل استفاده باشد. رنگ، فوکوس، اندازه سطح لمسی و احترام به تنظیمات سیستم بخش‌های اصلی این کار هستند.',
        points: [
            'هرگز outline فوکوس را بدون جایگزین حذف نکنید؛ :focus-visible راهی برای نمایش واضح فوکوس فقط هنگام پیمایش با کیبورد است.',
            'کنتراست متن و پس‌زمینه باید کافی باشد (حداقل 4.5:1 برای متن معمولی) و اطلاعات مهم را فقط با رنگ منتقل نکنید.',
            'برای کاربرانی که انیمیشن را کاهش داده‌اند، در prefers-reduced-motion حرکت‌های تزئینی را حذف یا کوتاه کنید.',
            'سطح کلیک دکمه‌ها و لینک‌ها را حداقل حدود 44 پیکسل نگه دارید و برای متن‌های پنهانِ مخصوص صفحه‌خوان از کلاس sr-only استفاده کنید نه display: none.',
            'با prefers-contrast و forced-colors (حالت کنتراست بالا ویندوز) سازگار باشید و برای مقادیر مهم رنگ از متغیرهای سیستمی یا رنگ‌های با کنتراست کافی استفاده کنید.'
        ],
        table: {
            headers: ['نیاز', 'راهکار CSS', 'چرا؟'],
            rows: [
                ['فوکوس قابل مشاهده', ':focus-visible با outline', 'برای کاربران کیبورد'],
                ['کاهش حرکت', '@media (prefers-reduced-motion: reduce)', 'حساسیت به حرکت'],
                ['کنتراست بالا', '@media (prefers-contrast: more)', 'کم‌بینایی'],
                ['متن مخفی صفحه‌خوان', 'کلاس sr-only', 'نه display: none'],
                ['سطح لمسی کافی', 'min-height: 44px و padding', 'کاربران لمس و موبایل']
            ]
        },
        code: {
            caption: 'الگوهای پایه دسترس‌پذیری در CSS',
            lang: 'css',
            source: `:focus-visible {
    outline: 3px solid #2563eb;
    outline-offset: 2px;
}

.btn {
    min-height: 44px;
    min-width: 44px;
    padding: 10px 18px;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

.error-message::before {
    content: "خطا: ";
    font-weight: 700;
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

@media (prefers-contrast: more) {
    .card {
        border-color: #000000;
    }
}

@media (forced-colors: active) {
    .btn {
        border: 1px solid ButtonText;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML دسترس‌پذیر',
            lang: 'html',
            source: `<button class="btn" type="button">ثبت سفارش</button>

<label for="email">ایمیل</label>
<input id="email" type="email" aria-describedby="email-error">
<p id="email-error" class="error-message">فرمت ایمیل درست نیست.</p>

<span class="sr-only">فقط برای صفحه‌خوان‌ها خوانده می‌شود</span>`
        },
        tip: 'دسترس‌پذیری فقط با CSS کامل نمی‌شود؛ HTML معنایی، متن alt مناسب، برچسب فرم و متن خطای واضح مکمل آن هستند. هر تغییر استایل را با کیبورد و حالت بزرگ‌نمایی تست کنید.'
    }
);
