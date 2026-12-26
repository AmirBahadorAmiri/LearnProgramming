COURSE_LESSONS.push(
    {
        id: 'css-grid',
        num: '66',
        title: 'CSS Grid',
        group: 'CSS Grid',
        summary: 'CSS Grid یک سیستم چیدمان دوبعدی است که همزمان سطرها و ستون‌ها را کنترل می‌کند. با Grid می‌توان ساختارهای پیچیده صفحه مثل داشبورد، گالری و چیدمان با ناحیه‌های نام‌دار را با کدی کوتاه، خوانا و واکنش‌گرا ساخت.',
        points: [
            'با display: grid روی والد، یک کانتینر Grid ساخته می‌شود و فرزندان مستقیم آن به آیتم‌های Grid تبدیل می‌شوند.',
            'grid-template-columns و grid-template-rows ابعاد ستون‌ها و سطرها را تعیین می‌کنند؛ واحد fr نسبت سهم از فضای آزاد را مشخص می‌کند.',
            'با gap (و ترکیب gap سطری و ستونی) فاصله بین سلول‌ها بدون هک‌های margin کنترل می‌شود.',
            'Grid برای چیدمان کلی صفحه و شبکه‌های دوبعدی عالی است؛ Flexbox برای ردیف یا ستون یک‌بعدی و محتوای انعطاف‌پذیر بهتر جواب می‌دهد.',
            'می‌توان Grid و Flexbox را ترکیب کرد: Grid ساختار اصلی صفحه را می‌سازد و Flexbox داخل هر ناحیه، محتوا را می‌چیند.'
        ],
        table: {
            headers: ['مفهوم', 'ویژگی', 'کاربرد'],
            rows: [
                ['ستون‌ها', 'grid-template-columns', 'تعریف عرض ستون‌ها'],
                ['سطرها', 'grid-template-rows', 'تعریف ارتفاع سطرها'],
                ['فاصله', 'gap / row-gap / column-gap', 'فاصله سلول‌ها'],
                ['ناحیه', 'grid-template-areas', 'چیدمان نام‌دار'],
                ['قرارگیری', 'grid-column / grid-row', 'جایگاه آیتم'],
                ['واکنش‌گرایی', 'auto-fit + minmax', 'شبکه خودتنظیم']
            ]
        },
        code: {
            caption: 'چیدمان اصلی صفحه با ناحیه‌های نام‌دار Grid',
            lang: 'css',
            source: `.page {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
        "header header"
        "sidebar main"
        "footer footer";
    min-height: 100vh;
    gap: 16px;
    padding: 16px;
}

.header {
    grid-area: header;
    background-color: #0f172a;
    color: #ffffff;
    padding: 16px;
    border-radius: 12px;
}

.sidebar {
    grid-area: sidebar;
    padding: 16px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
}

.main {
    grid-area: main;
    display: flex;
    flex-direction: column;
    gap: 16px;
    min-width: 0;
}

.footer {
    grid-area: footer;
    padding: 16px;
    text-align: center;
    color: #64748b;
}

@media (max-width: 760px) {
    .page {
        grid-template-columns: 1fr;
        grid-template-areas:
            "header"
            "main"
            "sidebar"
            "footer";
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="page">
    <header class="header">سربرگ سایت</header>
    <aside class="sidebar">منوی کناری</aside>
    <main class="main">
        <h1>محتوای اصلی</h1>
        <p>این ناحیه با Grid جای‌گذاری شده است.</p>
    </main>
    <footer class="footer">پاورقی</footer>
</div>`
        },
        tip: 'در Grid برای ستون محتوایی که ممکن است تصویر یا کد طولانی داشته باشد، از minmax(0, 1fr) به جای 1fr استفاده کنید تا ستون از عرض مجاز بیرون نزند.'
    },
    {
        id: 'css-grid-container',
        num: '66.1',
        title: 'Grid Container',
        group: 'CSS Grid',
        parent: 'css-grid',
        summary: 'ویژگی‌های کانتینر Grid ساختار شبکه را تعریف می‌کنند: تعداد و اندازه ستون‌ها و سطرها، فاصله‌ها، رفتار آیتم‌های اضافه و تراز کل شبکه. با این ویژگی‌ها می‌توان شبکه‌های ثابت و خودتنظیم ساخت.',
        points: [
            'grid-template-columns با repeat() کوتاه می‌شود: grid-template-columns: repeat(3, 1fr) یا repeat(auto-fit, minmax(220px, 1fr)).',
            'تابع minmax(min, max) حداقل و حداکثر اندازه یک ستون را تعیین می‌کند و ترکیب آن با auto-fit یا auto-fill شبکه‌های واکنش‌گرای بدون Media Query می‌سازد.',
            'auto-fit ستون‌های خالی را جمع می‌کند و خود را با فضای موجود تطبیق می‌دهد، در حالی که auto-fill ستون‌های خالی را حفظ می‌کند.',
            'grid-auto-rows ارتفاع سطرهای ساخته‌شده خودکار را تعیین می‌کند و grid-auto-flow نحوه چیدن آیتم‌های اضافه را مشخص می‌کند (مثل row، column یا dense).',
            'ویژگی‌های تراز مثل justify-items، align-items، justify-content و align-content جایگاه آیتم‌ها و کل شبکه را در کانتینر کنترل می‌کنند.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'اثر'],
            rows: [
                ['grid-template-columns', 'repeat(3, 1fr)', 'سه ستون مساوی'],
                ['repeat(auto-fit, ...)', 'minmax(220px, 1fr)', 'ستون‌های واکنش‌گرا'],
                ['grid-auto-rows', 'minmax(120px, auto)', 'ارتفاع سطرهای خودکار'],
                ['grid-auto-flow', 'row / column / dense', 'جهت چیدن آیتم‌ها'],
                ['align-items', 'stretch / center', 'تراز عمودی آیتم‌ها'],
                ['place-content', 'center', 'تراز کل شبکه']
            ]
        },
        code: {
            caption: 'شبکه خودتنظیم و کنترل سطرهای خودکار',
            lang: 'css',
            source: `.auto-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
    gap: 16px;
}

.rows {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
    grid-auto-rows: minmax(100px, auto);
    gap: 12px 20px;
    align-items: start;
}

.masonry-like {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    grid-auto-flow: dense;
    gap: 12px;
}

.wide {
    grid-column: span 2;
}

.center-grid {
    display: grid;
    place-items: center;
    place-content: center;
    min-height: 320px;
    gap: 12px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="auto-grid">
    <article>کارت اول</article>
    <article>کارت دوم</article>
    <article>کارت سوم</article>
</section>

<div class="rows">
    <aside>برچسب</aside>
    <p>مقدار</p>
    <aside>برچسب دوم</aside>
    <p>مقدار طولانی‌تر در چند خط</p>
</div>`
        },
        tip: 'در minmax(min(240px, 100%), 1fr) حتماً min() را به کار ببرید تا در صفحه‌های بسیار باریک‌تر از 240 پیکسل، ستون از کانتینر بیرون نزند.'
    },
    {
        id: 'css-grid-placement',
        num: '66.2',
        title: 'Grid Placement',
        group: 'CSS Grid',
        parent: 'css-grid',
        summary: 'قرارگیری آیتم‌ها در Grid با خطوط شبکه، نام ناحیه‌ها و ویژگی‌های grid-column و grid-row کنترل می‌شود. با این ابزار می‌توان آیتمی را چند ستون یا سطر گسترش داد و آن را دقیقاً در جای دلخواه نشاند.',
        points: [
            'خطوط شبکه با شماره از 1 شروع می‌شوند؛ grid-column: 1 / 3 یعنی از خط اول تا سوم، پس دو ستون را می‌گیرد.',
            'می‌توان از span برای بیان تعداد ستون یا سطر استفاده کرد: grid-column: span 2.',
            'روش خواناتر برای چیدمان‌های بزرگ، نام‌گذاری ناحیه‌ها با grid-template-areas و قرار دادن آیتم با grid-area است.',
            'اگر چند آیتم در یک سلول قرار بگیرند، با z-index و ترتیب DOM می‌توان تعیین کرد کدام جلوتر باشد؛ این امکان برای افکت‌های هم‌پوشانی مفید است.',
            'می‌توان به خطوط شبکه نام داد (مثل [sidebar-start]) و از آن‌ها در grid-column و grid-row استفاده کرد تا کد معنادارتر شود.'
        ],
        code: {
            caption: 'گسترش آیتم‌ها روی چند ستون و چیدمان نام‌دار',
            lang: 'css',
            source: `.gallery {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-auto-rows: 160px;
    gap: 12px;
}

.featured {
    grid-column: span 2;
    grid-row: span 2;
}

.wide {
    grid-column: 1 / -1;
}

.layout {
    display: grid;
    grid-template-areas:
        "hero hero aside"
        "main main aside"
        "footer footer footer";
    grid-template-columns: 1fr 1fr 260px;
    gap: 16px;
}

.layout .hero {
    grid-area: hero;
}

.layout .aside {
    grid-area: aside;
}

.layout .content {
    grid-area: main;
}

.layout .footer {
    grid-area: footer;
}

.named-lines {
    display: grid;
    grid-template-columns: [start] 220px [content-start] 1fr [end];
}

.named-lines .content {
    grid-column: content-start / end;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="gallery">
    <figure class="featured">تصویر ویژه بزرگ</figure>
    <figure>تصویر دوم</figure>
    <figure>تصویر سوم</figure>
    <figure class="wide">تصویر تمام‌عرض</figure>
</section>

<div class="layout">
    <section class="hero">بخش اصلی</section>
    <aside class="aside">کنار</aside>
    <main class="content">محتوا</main>
    <footer class="footer">پاورقی</footer>
</div>`
        },
        tip: 'وقتی grid-template-areas دارید، هر ناحیه باید در همه سطرها یک شمار ستون را اشغال کند؛ در غیر این صورت مرورگر آن را نامعتبر می‌داند و چیدمان را نادیده می‌گیرد.'
    },
    {
        id: 'css-grid-items',
        num: '66.3',
        title: 'Grid Items',
        group: 'CSS Grid',
        parent: 'css-grid',
        summary: 'ویژگی‌های آیتم‌های Grid کنترل می‌کنند هر آیتم درون سلول خود چطور تراز شود، ترتیب نمایش آن چیست و آیا چند سلول را اشغال می‌کند. با این ویژگی‌ها می‌توان شبکه‌ای منظم ساخت و هر آیتم را دقیقاً همان‌طور که نیاز است نشاند.',
        points: [
            'justify-self تراز افقی یک آیتم در سلول را تعیین می‌کند (start، center، end، stretch) و align-self تراز عمودی آن را.',
            'مقدارهای stretch پیش‌فرض هستند و باعث می‌شوند آیتم کل سلول را پر کند؛ اگر اندازه ثابت بدهید می‌توانید آن را در سلول وسط‌چین یا به گوشه بچسبانید.',
            'order ترتیب نمایش بصری آیتم‌ها را تغییر می‌دهد؛ مقدار پیش‌فرض 0 است و اعداد کمتر جلوتر می‌آیند، اما ترتیب DOM و دسترس‌پذیری تغییر نمی‌کند.',
            'ویژگی‌های grid-column و grid-row می‌توانند یک آیتم را روی چند ستون یا سطر گسترش دهند؛ با span 2 یا آرایه خطوط 1 / -1.',
            'برای آیتم‌های هم‌پوشان در یک سلول می‌توان از z-index استفاده کرد؛ آیتم‌ها با ترتیب DOM روی هم قرار می‌گیرند مگر اینکه z-index یا ترتیب متفاوت بدهید.'
        ],
        table: {
            headers: ['ویژگی', 'مقدارها', 'کاربرد'],
            rows: [
                ['justify-self', 'start / center / end / stretch', 'تراز افقی یک آیتم'],
                ['align-self', 'start / center / end / stretch', 'تراز عمودی یک آیتم'],
                ['place-self', 'center', 'تراز هر دو محور'],
                ['order', 'عدد صحیح', 'تغییر ترتیب بصری'],
                ['grid-column', 'span 2 / 1 / -1', 'گسترش ستونی'],
                ['z-index', 'عدد', 'لایه‌بندی آیتم‌های هم‌پوشان']
            ]
        },
        code: {
            caption: 'تراز تک‌آیتمی، تغییر ترتیب و گسترش سلول',
            lang: 'css',
            source: `.grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    grid-auto-rows: 140px;
    gap: 12px;
}

.grid > article {
    padding: 16px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background-color: #ffffff;
}

.grid .featured {
    grid-column: span 2;
    align-self: stretch;
}

.grid .badge-item {
    justify-self: center;
    align-self: center;
    width: 120px;
    height: 60px;
    display: grid;
    place-items: center;
    border-radius: 999px;
    background-color: #eff6ff;
    color: #1d4ed8;
    font-weight: 700;
}

.grid .first {
    order: -1;
}

.grid .full {
    grid-column: 1 / -1;
    height: 80px;
}

.grid .overlap {
    grid-column: 1 / 3;
    grid-row: 2 / 4;
    z-index: 1;
    background-color: #0f172a;
    color: #ffffff;
}

.empty-cell {
    grid-column: 3;
    grid-row: 2;
    border: 2px dashed #cbd5e1;
    border-radius: 12px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="grid">
    <article class="featured">آیتم ویژه دوستونه</article>
    <article class="badge-item">برچسب وسط‌چین</article>
    <article class="first">این آیتم بصری جلوتر است</article>
    <article class="overlap">آیتم هم‌پوشان</article>
    <div class="empty-cell"></div>
    <article class="full">نوار تمام‌عرض</article>
</section>`
        },
        tip: 'از order برای جابه‌جایی منطقی محتوا استفاده نکنید؛ ترتیب Tab و صفحه‌خوان از DOM پیروی می‌کند و اختلاف بین ترتیب بصری و DOM می‌تواند کاربران کیبورد را گیج کند.'
    },
    {
        id: 'css-grid-responsive',
        num: '66.4',
        title: 'Responsive Grid',
        group: 'CSS Grid',
        parent: 'css-grid',
        summary: 'Grid ابزارهای قدرتمندی برای طراحی واکنش‌گرا دارد و در بسیاری از موارد بدون Media Query هم شبکه خود را تطبیق می‌دهد. با auto-fit، minmax، ستون‌های نسبی و تغییر ناحیه‌ها در Media Query می‌توان چیدمانی ساخت که در هر عرضی درست کار کند.',
        points: [
            'الگوی repeat(auto-fit, minmax(min(240px, 100%), 1fr)) شبکه‌ای می‌سازد که به‌طور خودکار تعداد ستون‌ها را با عرض کانتینر تغییر می‌دهد.',
            'اگر بخواهید تعداد ستون‌ها ثابت بماند و در موبایل به یک ستون تبدیل شود، از Media Query و grid-template-columns: 1fr استفاده کنید.',
            'برای ساختارهای نام‌دار مثل صفحه با سایدبار، در Media Query می‌توانید grid-template-areas را تغییر دهید بدون اینکه ترتیب HTML را به هم بزنید.',
            'ترکیب Grid با clamp() و minmax() برای اندازه کارت‌ها و فاصله‌ها باعث می‌شود تغییر چیدمان نرم و بدون پرش باشد.',
            'در Grid تُودرتو، هر آیتم می‌تواند خودش یک کانتینر Grid باشد؛ این کار برای ساخت کارت‌های پیچیده اما منظم بسیار مفید است.'
        ],
        code: {
            caption: 'شبکه کارت‌های خودتنظیم و تبدیل چیدمان در موبایل',
            lang: 'css',
            source: `.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
    gap: clamp(12px, 2vw, 24px);
}

.pricing {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    align-items: stretch;
}

.pricing .plan {
    display: grid;
    grid-template-rows: auto 1fr auto;
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
}

.pricing .plan.featured {
    border-color: #2563eb;
    box-shadow: 0 12px 30px rgb(37 99 235 / 15%);
}

.dashboard {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    grid-template-areas: "side main";
    gap: 20px;
}

.dashboard .side {
    grid-area: side;
}

.dashboard .main {
    grid-area: main;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
}

@media (max-width: 900px) {
    .pricing {
        grid-template-columns: 1fr;
    }

    .dashboard {
        grid-template-columns: 1fr;
        grid-template-areas:
            "main"
            "side";
    }
}

@media (max-width: 560px) {
    .dashboard .main {
        grid-template-columns: 1fr;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="pricing">
    <article class="plan">پلن پایه</article>
    <article class="plan featured">پلن حرفه‌ای</article>
    <article class="plan">پلن سازمانی</article>
</section>

<div class="dashboard">
    <aside class="side">منوی داشبورد</aside>
    <main class="main">
        <section>کارت آمار</section>
        <section>نمودار</section>
    </main>
</div>`
        },
        tip: 'اگر auto-fit باعث می‌شود کارت‌ها خیلی پهن شوند، max-width روی خود کارت یا مقدار minmax بزرگ‌تر تنظیم کنید؛ همچنین auto-fit با تعداد کم آیتم‌ها ستون‌های خالی را جمع می‌کند.'
    },
    {
        id: 'css-grid-12-column',
        num: '66.5',
        title: 'Grid 12-Column Layout',
        group: 'CSS Grid',
        parent: 'css-grid',
        summary: 'چیدمان ۱۲ ستونی یک سیستم کلاسیک و انعطاف‌پذیر برای طراحی صفحات است که با CSS Grid به‌سادگی پیاده‌سازی می‌شود. با تعریف شبکه ۱۲ ستونه و کلاس‌های span می‌توان عرض بخش‌ها را به نسبت‌های مختلف تقسیم کرد و در موبایل همه را تمام‌عرض کرد.',
        points: [
            'شبکه پایه با display: grid و grid-template-columns: repeat(12, minmax(0, 1fr)) به همراه gap تعریف می‌شود.',
            'هر ستون با grid-column: span N ساخته می‌شود؛ مثلاً col-4 سه‌بخش مساوی در یک ردیف ۱۲ ستونی می‌سازد.',
            'برای نیمه‌ها، یک‌سوم‌ها و دو‌سوم‌ها کلاس‌های آماده مثل col-6، col-4 و col-8 کافی است و نیازی به محاسبه درصد نیست.',
            'در Media Query صفحه‌های کوچک می‌توانید کلاس‌های ستون را به grid-column: 1 / -1 تغییر دهید تا محتوا تک‌ستونه و خوانا شود.',
            'برای جلوگیری از سرریز، از minmax(0, 1fr) استفاده کنید و اگر فاصله‌گذاری با gap انجام می‌شود، آن را در محاسبات span در نظر بگیرید.'
        ],
        table: {
            headers: ['کلاس', 'گستره', 'کاربرد'],
            rows: [
                ['col-12', 'تمام عرض', 'بنر و بخش اصلی'],
                ['col-8', 'دو‌سوم', 'محتوای اصلی'],
                ['col-4', 'یک‌سوم', 'ستون کناری'],
                ['col-6', 'نصف', 'دو کارت کنار هم'],
                ['col-3', 'یک‌چهارم', 'چهار کارت'],
                ['col-start', 'شروع از ستون', 'جایگذاری دقیق']
            ]
        },
        code: {
            caption: 'سیستم ۱۲ ستونی با کلاس‌های span و نسخه موبایل',
            lang: 'css',
            source: `.grid-12 {
    display: grid;
    grid-template-columns: repeat(12, minmax(0, 1fr));
    gap: 16px;
    max-width: 1100px;
    margin-inline: auto;
    padding: 24px 16px;
}

.grid-12 > * {
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.col-12 { grid-column: span 12; }
.col-8 { grid-column: span 8; }
.col-6 { grid-column: span 6; }
.col-4 { grid-column: span 4; }
.col-3 { grid-column: span 3; }

@media (max-width: 760px) {
    .col-8,
    .col-6,
    .col-4,
    .col-3 {
        grid-column: span 12;
    }
}

@media (min-width: 761px) and (max-width: 980px) {
    .col-3 {
        grid-column: span 6;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="grid-12">
    <header class="col-12">سربرگ تمام‌عرض</header>
    <main class="col-8">
        <h1>محتوای اصلی</h1>
        <p>این بخش دو‌سوم عرض را اشغال می‌کند.</p>
    </main>
    <aside class="col-4">ستون کناری یک‌سوم</aside>
    <article class="col-4">کارت اول</article>
    <article class="col-4">کارت دوم</article>
    <article class="col-4">کارت سوم</article>
</section>`
        },
        tip: 'اگر به ناحیه‌های ثابت مثل سایدبار ثابت نیاز دارید، grid-template-areas خواناتر از سیستم ۱۲ ستونی است؛ برای کارت‌های خودتنظیم هم auto-fit و minmax را ترجیح دهید تا تعیین دستی span.'
    },
    {
        id: 'css-project-8',
        num: '66.6',
        title: 'CSS Project VIII',
        group: 'CSS Grid',
        summary: 'در این پروژه یک صفحه مجله‌ای/خبری می‌سازیم که با Grid 12 ستونی یا ناحیه‌های نام‌دار چیده شده و در موبایل به یک ستون تبدیل می‌شود. این پروژه ترکیبی از Grid، Flexbox، img واکنش‌گرا و تایپوگرافی سیال است.',
        points: [
            'ساختار صفحه را با grid-template-areas در دسکتاپ تعریف کنید: هدر، بخش ویژه، دو ستون خبری و کناری، و فوتر.',
            'بخش ویژه را با Grid داخلی برای تصویر و متن بسازید و تصویر را با aspect-ratio و object-fit: cover تنظیم کنید.',
            'کارت‌های خبری را با Grid خودتنظیم یا ۱۲ ستونی بچینید و فاصله‌ها را با gap یکدست نگه دارید.',
            'در Media Query صفحه‌های کوچک، grid-template-areas را به تک‌ستونه تغییر دهید و ترتیب خوانا را حفظ کنید.',
            'اندازه عنوان‌ها و فاصله‌ها را با clamp() تنظیم کنید و در نهایت صفحه را از ۳۲۰ تا ۱۴۴۰ پیکسل بررسی کنید.'
        ],
        code: {
            caption: 'چیدمان مجله‌ای واکنش‌گرا با Grid',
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

.magazine {
    display: grid;
    grid-template-columns: 1.4fr 1fr 260px;
    grid-template-areas:
        "header header header"
        "featured featured side"
        "news news side"
        "footer footer footer";
    gap: clamp(16px, 2.5vw, 28px);
    width: min(100% - 32px, 1140px);
    margin-inline: auto;
    padding-block: 24px;
}

.magazine > * {
    min-width: 0;
}

.site-header {
    grid-area: header;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-bottom: 16px;
    border-bottom: 1px solid #e2e8f0;
}

.site-header nav {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

.site-header a {
    color: #334155;
    text-decoration: none;
}

.featured {
    grid-area: featured;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    align-items: center;
    padding: 20px;
    border-radius: 18px;
    background-color: #0f172a;
    color: #ffffff;
}

.featured img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 14px;
}

.featured h2 {
    font-size: clamp(1.5rem, 2.5vw, 2.2rem);
    line-height: 1.3;
    margin-top: 0;
}

.side {
    grid-area: side;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    background-color: #ffffff;
}

.side ul {
    padding-inline-start: 18px;
    margin: 0;
}

.news {
    grid-area: news;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
    gap: 16px;
}

.news article {
    padding: 18px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.site-footer {
    grid-area: footer;
    padding-top: 16px;
    border-top: 1px solid #e2e8f0;
    color: #64748b;
    text-align: center;
}

@media (max-width: 860px) {
    .magazine {
        grid-template-columns: 1fr;
        grid-template-areas:
            "header"
            "featured"
            "news"
            "side"
            "footer";
    }

    .featured {
        grid-template-columns: 1fr;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="magazine">
    <header class="site-header">
        <strong>مجله وب</strong>
        <nav aria-label="ناوبری اصلی">
            <a href="/design">طراحی</a>
            <a href="/code">کدنویسی</a>
        </nav>
    </header>

    <article class="featured">
        <img src="cover.jpg" alt="تصویر مطلب ویژه">
        <div>
            <h2>یادگیری چیدمان با CSS Grid</h2>
            <p>ساختار صفحه را با ناحیه‌های نام‌دار بسازید.</p>
        </div>
    </article>

    <aside class="side">
        <h3>پربازدیدترین‌ها</h3>
        <ul>
            <li><a href="/a">مطلب اول</a></li>
            <li><a href="/b">مطلب دوم</a></li>
        </ul>
    </aside>

    <section class="news">
        <article><h3>خبر اول</h3><p>خلاصه کوتاه خبر.</p></article>
        <article><h3>خبر دوم</h3><p>خلاصه کوتاه خبر.</p></article>
        <article><h3>خبر سوم</h3><p>خلاصه کوتاه خبر.</p></article>
    </section>

    <footer class="site-footer">تمام حقوق محفوظ است.</footer>
</div>`
        },
        tip: 'برای ساختارهای نام‌دار همیشه نام ناحیه‌ها را در همه سطرها هم‌طول نگه دارید و در موبایل همان نام‌ها را با یک ستون مرتب کنید؛ این کار جابه‌جایی ترتیب بصری را بدون تغییر HTML ممکن می‌کند.'
    },
    {
        id: 'css-supports',
        num: '66.7',
        title: 'CSS @supports',
        group: 'CSS Grid',
        summary: 'قانون @supports به شما اجازه می‌دهد وجود پشتیبانی یک ویژگی CSS را در مرورگر بررسی کنید و استایل جایگزین یا پیشرفته را فقط در مرورگرهای پشتیبان اعمال کنید. این ابزار پایه Progressive Enhancement در CSS است.',
        points: [
            '@supports با یک شرط در پرانتز شروع می‌شود: @supports (display: grid) { ... } و اگر مرورگر مقدار را بپذیرد بلوک اجرا می‌شود.',
            'می‌توان شرط‌ها را با and، or و not ترکیب کرد: @supports (display: grid) and (gap: 1rem) و @supports not (display: grid).',
            'تابع selector() وجود یک انتخابگر را بررسی می‌کند: @supports selector(:has(*)) برای استفاده امن از قابلیت‌های جدید انتخابگر.',
            'به جای @supports برای ویژگی‌های ساده در مواردی می‌توان از override طبیعی استفاده کرد، اما برای قابلیت‌هایی که نبودشان چیدمان را می‌شکند، @supports خوانایی بیشتری می‌دهد.',
            'جاوااسکریپت هم با CSS.supports("display", "grid") می‌تواند همین بررسی را انجام دهد؛ در CSS برای fallback، ابتدا استایل پایه را بنویسید و سپس قابلیت جدید را داخل @supports قرار دهید.'
        ],
        table: {
            headers: ['کاربرد', 'نمونه شرط', 'نکته'],
            rows: [
                ['چیدمان جدید', '(display: grid)', 'پایه را بدون Grid نوشته باشید'],
                ['نفی ویژگی', 'not (backdrop-filter: blur(8px))', 'fallback واضح'],
                ['ترکیب شرط', '(display: flex) and (gap: 1rem)', 'هر دو لازم است'],
                ['انتخابگر جدید', 'selector(:has(*))', 'برای CSS مدرن'],
                ['متغیرها', '(color: red) and (--x: 1)', 'بررسی پشتیبانی']
            ]
        },
        code: {
            caption: 'پایه، تشخیص پشتیبانی و جایگزین امن',
            lang: 'css',
            source: `/* پایه: مرورگرهای قدیمی */
.cards {
    display: flex;
    flex-wrap: wrap;
    margin: -8px;
}

.cards .card {
    width: calc(50% - 16px);
    margin: 8px;
}

/* قابلیت مدرن: فقط با پشتیبانی Grid */
@supports (display: grid) {
    .cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
        gap: 16px;
        margin: 0;
    }

    .cards .card {
        width: auto;
        margin: 0;
    }
}

.glass {
    background-color: #ffffff;
}

@supports (backdrop-filter: blur(10px)) {
    .glass {
        background-color: rgb(255 255 255 / 70%);
        backdrop-filter: blur(10px);
    }
}

@supports not (aspect-ratio: 16 / 9) {
    .video-thumb {
        padding-top: 56.25%;
    }
}

.card:has(img) {
    display: grid;
    gap: 12px;
}`
        },
        extra: {
            caption: 'بررسی پشتیبانی با جاوااسکریپت',
            lang: 'html',
            source: `<section class="cards">
    <article class="card">
        <img src="photo.jpg" alt="تصویر نمونه">
        <h2>کارت اول</h2>
    </article>
    <article class="card"><h2>کارت دوم</h2></article>
</section>

<script>
    if (!CSS.supports('display', 'grid')) {
        console.log('Grid پشتیبانی نمی‌شود؛ چیدمان Flex استفاده می‌شود.');
    }
</script>`
        },
        tip: 'حتماً استایل پایه را قبل از @supports بنویسید و درون @supports فقط قابلیت جدید را اضافه یا بازنویسی کنید؛ اگر منطق را برعکس کنید، مرورگرهای قدیمی صفحه را بدون استایل پایه رها می‌کنند.'
    }
);
