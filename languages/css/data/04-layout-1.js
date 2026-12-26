COURSE_LESSONS.push(
    {
        id: 'css-display',
        num: '22.5',
        title: 'CSS Display',
        group: 'CSS Layout',
        summary: 'ویژگی display نوع جعبه و رفتار عنصر در چیدمان را تعیین می‌کند: بلوکی، درون‌خطی، درون‌خطی-بلوکی، انعطاف‌پذیر یا شبکه‌ای. تغییر display فقط ظاهر چیدمان را عوض می‌کند و ساختار معنایی HTML را تغییر نمی‌دهد.',
        points: [
            'عناصر بلوکی مثل div، p و h1 به‌صورت پیش‌فرض display: block دارند، عرض والد را پر می‌کنند و از خط جدید شروع می‌شوند.',
            'عناصر درون‌خطی مثل span، a و strong مقدار inline دارند، در خط متن می‌نشینند و width/height و margin عمودی روی آن‌ها اثر کامل ندارد.',
            'مقدار inline-block ترکیب هر دو است: در خط می‌ماند اما ابعاد و padding را می‌پذیرد؛ برای برچسب و دکمه‌های کوچک مفید است.',
            'مقادیر flex و inline-flex، grid و inline-grid و همچنین table و list-item انواع چیدمان تخصصی هستند؛ flex و grid پایه چیدمان‌های مدرن‌اند.',
            'مقدار contents جعبه عنصر را حذف می‌کند و فرزندان آن را به‌طور مستقیم وارد چیدمان والد می‌کند؛ با احتیاط استفاده کنید چون دسترس‌پذیری و ترتیب DOM را پیچیده می‌کند.'
        ],
        table: {
            headers: ['مقدار', 'رفتار', 'کاربرد'],
            rows: [
                ['block', 'خط جدید، عرض کامل', 'بخش‌ها و کارت‌ها'],
                ['inline', 'در جریان متن', 'تأکید و لینک داخل متن'],
                ['inline-block', 'در خط با ابعاد', 'برچسب و دکمه'],
                ['flex / inline-flex', 'چیدمان یک‌بعدی', 'نوار ابزار و ردیف'],
                ['grid / inline-grid', 'چیدمان دوبعدی', 'شبکه کارت‌ها'],
                ['none', 'حذف از چیدمان', 'پنهان کردن کامل']
            ]
        },
        code: {
            caption: 'تغییر display برای چیدمان ردیفی و شبکه‌ای',
            lang: 'css',
            source: `.badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 999px;
    background-color: #dbeafe;
    color: #1d4ed8;
    font-size: 0.85rem;
}

.toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
}

.cards {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
}

.card-link {
    display: block;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    color: inherit;
    text-decoration: none;
}

.mobile-only {
    display: none;
}

@media (max-width: 600px) {
    .mobile-only {
        display: block;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="toolbar">
    <strong>فهرست دوره‌ها</strong>
    <span class="badge">۱۸ دوره</span>
</div>

<section class="cards">
    <a class="card-link" href="/css">دوره CSS</a>
    <a class="card-link" href="/js">دوره JavaScript</a>
</section>

<p class="mobile-only">این متن فقط در موبایل دیده می‌شود.</p>`
        },
        tip: 'برای پنهان کردن کامل عنصر از صفحه و صفحه‌خوان‌ها از display: none استفاده کنید؛ اگر می‌خواهید فضا حفظ شود و فقط نامرئی شود، visibility: hidden مناسب‌تر است ولی عنصر همچنان در جریان صفحه فضای اشغال می‌کند.'
    },
    {
        id: 'css-visibility',
        num: '22.6',
        title: 'Visibility / Hide',
        group: 'CSS Layout',
        parent: 'css-display',
        summary: 'پنهان کردن عناصر در CSS چند روش دارد و هر روش اثر متفاوتی روی چیدمان، نمایش و دسترس‌پذیری دارد. انتخاب درست بین display: none، visibility: hidden و opacity: 0 به هدف شما بستگی دارد.',
        points: [
            'display: none عنصر را از جریان چیدمان و از درخت دسترس‌پذیری حذف می‌کند؛ فضای آن آزاد می‌شود و صفحه‌خوان آن را نمی‌بیند.',
            'visibility: hidden عنصر را نامرئی می‌کند اما فضای آن حفظ می‌شود؛ فرزندی که visibility: visible بگیرد می‌تواند دیده شود.',
            'opacity: 0 عنصر را شفاف می‌کند اما همچنان فضای چیدمان و قابلیت کلیک/فوکوس را دارد؛ برای غیرفعال کردن تعامل باید pointer-events: none و مدیریت فوکوس اضافه شود.',
            'برای پنهان کردن بصریِ محتوای مخصوص صفحه‌خوان از تکنیک sr-only استفاده کنید، نه display: none؛ این کلاس عنصر را از نظر بصری جمع می‌کند اما در درخت دسترس‌پذیری باقی می‌گذارد.',
            'اگر می‌خواهید با انیمیشن باز و بسته شود، ترکیب opacity و visibility با transition بهترین تجربه را می‌دهد؛ visibility در پایان تأخیر می‌دهد.'
        ],
        table: {
            headers: ['روش', 'فضا اشغال می‌کند؟', 'در دسترس صفحه‌خوان؟', 'کاربرد'],
            rows: [
                ['display: none', 'خیر', 'خیر', 'پنهان کامل عنصر'],
                ['visibility: hidden', 'بله', 'خیر', 'نگه داشتن فضا'],
                ['opacity: 0', 'بله', 'بله', 'افکت محو شدن'],
                ['sr-only', 'خیر (بصری)', 'بله', 'متن مخصوص صفحه‌خوان']
            ]
        },
        code: {
            caption: 'تفاوت display، visibility و opacity',
            lang: 'css',
            source: `.panel[hidden],
.is-hidden {
    display: none;
}

.invisible {
    visibility: hidden;
}

.transparent {
    opacity: 0;
    pointer-events: none;
}

.fade {
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s ease, visibility 0.25s;
}

.fade.open {
    opacity: 1;
    visibility: visible;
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

@media (prefers-reduced-motion: reduce) {
    .fade {
        transition: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p>این خط قبل از عنصر پنهان است.</p>
<div class="panel is-hidden">این کارت کاملاً از صفحه حذف شده است.</div>
<div class="invisible">نامرئی اما فضا اشغال می‌کند.</div>
<p>این خط بعد از عنصر نامرئی می‌آید.</p>

<button type="button" aria-describedby="help-text">ذخیره</button>
<span id="help-text" class="sr-only">تغییرات را ذخیره می‌کند</span>`
        },
        tip: 'هرگز display: none را برای محتوایی که فقط می‌خواهید از نظر بصری پنهان شود به کار نبرید، چون صفحه‌خوان‌ها آن را از دست می‌دهند؛ برای دکمه‌ها و ورودی‌های پنهان‌شده با opacity هم مطمئن شوید فوکوس‌پذیر نیستند یا آن‌ها را از tab خارج کنید.'
    },
    {
        id: 'css-max-width',
        num: '23',
        title: 'CSS Max-width',
        group: 'CSS Layout',
        summary: 'ویژگی max-width بیشترین عرض مجاز عنصر را تعیین می‌کند و به‌جای عرض ثابت، اجازه می‌دهد عنصر در صفحه‌های کوچک‌تر جمع شود. این ویژگی پایه ساخت کانتینرهای واکنش‌گرا و تصاویر منعطف است.',
        points: [
            'ترکیب width: 100% با max-width: 1100px باعث می‌شود عنصر در نمایشگر بزرگ بیش از حد پهن نشود و در موبایل کامل جا بگیرد.',
            'max-width با margin-inline: auto روش استاندارد وسط‌چین کردن کانتینر است.',
            'برای تصاویر واکنش‌گرا کافی است img { max-width: 100%; height: auto; } باشد تا از والد بیرون نزنند و نسبت ابعاد حفظ شود.',
            'ویژگی min-width حداقل عرض را تضمین می‌کند و در صورت تعارض مقدار max-width کمتر از min-width، min-width برنده است.',
            'تابع min() راه کوتاه‌تری برای ترکیب عرض کامل و سقف عرض است: width: min(100% - 32px, 1100px).'
        ],
        table: {
            headers: ['الگو', 'کد', 'نتیجه'],
            rows: [
                ['کانتینر', 'width: min(100% - 32px, 1100px); margin-inline: auto;', 'واکنش‌گرا با فاصله کناری'],
                ['تصویر', 'max-width: 100%; height: auto;', 'عدم سرریز و حفظ نسبت'],
                ['کارت', 'width: 100%; max-width: 380px;', 'پر کردن فضا تا سقف 380px'],
                ['متن', 'max-width: 70ch;', 'خطوط خوانا']
            ]
        },
        code: {
            caption: 'کانتینر واکنش‌گرا و تصویر منعطف',
            lang: 'css',
            source: `.container {
    width: min(100% - 32px, 1100px);
    margin-inline: auto;
}

.article {
    max-width: 70ch;
    margin-inline: auto;
    line-height: 1.9;
}

img {
    max-width: 100%;
    height: auto;
    display: block;
}

.hero-img {
    width: 100%;
    max-width: 720px;
    margin-inline: auto;
    border-radius: 16px;
}

.sidebar {
    min-width: 240px;
    max-width: 320px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<main class="container">
    <article class="article">
        <h1>عنوان مقاله</h1>
        <img class="hero-img" src="cover.jpg" alt="تصویر مقاله">
        <p>متن مقاله با عرض محدود و خوانا.</p>
    </article>
</main>`
        },
        tip: 'وقتی تصویری با max-width: 100% بزرگ‌تر از اندازه واقعی خودش نمایش داده نمی‌شود؛ اگر می‌خواهید بزرگ شود باید width: 100% یا width دلخواه هم بدهید.'
    },
    {
        id: 'css-project-5',
        num: '23.1',
        title: 'CSS Project V',
        group: 'CSS Layout',
        summary: 'در این پروژه یک صفحه مقاله مجله‌ای می‌سازیم که از max-width، display، position sticky و float استفاده می‌کند. هدف تمرین ترکیب چیدمان خوانا، تصویر شناور کنار متن و نوار ابزار چسبان است.',
        points: [
            'از کانتینر با width: min(100% - 32px, 760px) و margin-inline: auto برای خوانایی استفاده کنید.',
            'برای تصویر کنار متن از float: inline-start همراه display: flow-root روی والد استفاده کنید تا والد ارتفاع تصویر را حفظ کند و متن دور آن بپیچد.',
            'هشدار یا دکمه بالای صفحه را با position: sticky و top: 0 چسبان نگه دارید و z-index مناسب تعیین کنید.',
            'با position: relative و absolute می‌توان رده سنی یا برچسب دسته‌بندی مقاله را روی گوشه تصویر قرار داد.',
            'در موبایل float را به float: none تغییر دهید و تصویر را کامل و وسط‌چین نمایش دهید تا متن باریک نشود.'
        ],
        code: {
            caption: 'سبک صفحه مقاله مجله‌ای',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    line-height: 1.9;
    color: #1f2937;
    background-color: #f8fafc;
}

.top-note {
    position: sticky;
    top: 0;
    z-index: 10;
    padding: 10px 16px;
    text-align: center;
    background-color: #0f172a;
    color: #ffffff;
    font-size: 0.9rem;
}

.article {
    display: flow-root;
    width: min(100% - 32px, 760px);
    margin-inline: auto;
    padding-block: 40px;
}

.article h1 {
    font-size: clamp(1.8rem, 4vw, 2.7rem);
    line-height: 1.3;
}

.article figure {
    position: relative;
    float: inline-start;
    width: 240px;
    margin: 0 0 12px 20px;
}

.article figure img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 14px;
}

.article figcaption {
    position: absolute;
    inset-block-end: 10px;
    inset-inline-start: 10px;
    padding: 2px 8px;
    border-radius: 999px;
    background-color: rgb(15 23 42 / 75%);
    color: #ffffff;
    font-size: 0.75rem;
}

.article p {
    margin-block: 0 1.2em;
}

@media (max-width: 560px) {
    .article figure {
        float: none;
        width: 100%;
        margin: 0 0 20px;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="top-note">نسخه جدید مقاله منتشر شد</div>

<article class="article">
    <h1>CSS Layout در عمل</h1>
    <figure>
        <img src="layout.jpg" alt="نمودار چیدمان یک صفحه وب">
        <figcaption>چیدمان</figcaption>
    </figure>
    <p>این پاراگراف کنار تصویر شناور جریان می‌یابد و فضای باقی‌مانده را پر می‌کند.</p>
    <p>با رسیدن متن به انتهای تصویر، خطوط دوباره عرض کامل مقاله را می‌گیرند.</p>
    <p>در موبایل تصویر به‌صورت کامل و وسط‌چین نمایش داده می‌شود.</p>
</article>`
        },
        tip: 'وقتی float را با شکل و لبه‌های غیرمستطیلی ترکیب می‌کنید، در موبایل همیشه آن را به حالت عادی برگردانید؛ تصویر شناور در عرض کم باعث می‌شود ستون متن بیش از حد باریک شود.'
    },
    {
        id: 'css-position',
        num: '24',
        title: 'CSS Position',
        group: 'CSS Layout',
        summary: 'ویژگی position روش قرارگیری عنصر در صفحه را تعیین می‌کند: در جریان عادی، نسبت به جای خودش، نسبت به والد موقعیت‌دار، نسبت به ویوپورت یا چسبیده به محدوده اسکرول. این ابزار برای هدرها، منوها، نشان‌ها و پنجره‌های شناور ضروری است.',
        points: [
            'مقدار static پیش‌فرض است و عنصر را در جریان عادی صفحه قرار می‌دهد؛ ویژگی‌های offset روی آن اثری ندارند.',
            'relative عنصر را نسبت به جای عادی خودش جابه‌جا می‌کند بدون اینکه فضای اصلی‌اش آزاد شود.',
            'absolute عنصر را از جریان خارج می‌کند و آن را نسبت به نزدیک‌ترین والد دارای position غیر از static قرار می‌دهد.',
            'fixed عنصر را نسبت به ویوپورت ثابت می‌کند و sticky بین جریان عادی و fixed عمل می‌کند؛ تا رسیدن به آستانه اسکرول، جای عادی خود را نگه می‌دارد.',
            'برای جابه‌جایی از ویژگی‌های inset مثل inset-block-start یا top/right/bottom/left استفاده کنید؛ مقداردهی به هر دو سمت مخالف، اندازه عنصر را تعیین می‌کند.'
        ],
        table: {
            headers: ['مقدار', 'در جریان صفحه؟', 'مرجع جابه‌جایی'],
            rows: [
                ['static', 'بله', 'بدون offset'],
                ['relative', 'بله', 'جای عادی خودش'],
                ['absolute', 'خیر', 'نزدیک‌ترین والد موقعیت‌دار'],
                ['fixed', 'خیر', 'ویوپورت مرورگر'],
                ['sticky', 'تا آستانه بله', 'محدوده اسکرول والد']
            ]
        },
        code: {
            caption: 'نشان گوشه کارت، دکمه بازگشت به بالا و هدر چسبان',
            lang: 'css',
            source: `.card {
    position: relative;
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
}

.card-badge {
    position: absolute;
    inset-block-start: 12px;
    inset-inline-end: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    background-color: #fee2e2;
    color: #b91c1c;
    font-size: 12px;
}

.to-top {
    position: fixed;
    inset-block-end: 24px;
    inset-inline-end: 24px;
    padding: 10px 14px;
    border-radius: 999px;
}

.site-header {
    position: sticky;
    top: 0;
    z-index: 10;
    background-color: #ffffff;
    border-bottom: 1px solid #e2e8f0;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="site-header">عنوان سایت</header>
<article class="card">
    <span class="card-badge">جدید</span>
    <h2>عنوان کارت</h2>
    <p>متن کارت</p>
</article>
<a class="to-top" href="#">↑</a>`
        },
        tip: 'اگر position: absolute به والد مورد انتظار شما نمی‌چسبد، بررسی کنید والد دارای position باشد (مثل position: relative)؛ در غیر این صورت عنصر به body یا نزدیک‌ترین جد موقعیت‌دار چسبیده است.'
    },
    {
        id: 'css-position-values',
        num: '24.1',
        title: 'Position Values',
        group: 'CSS Layout',
        parent: 'css-position',
        summary: 'هر مقدار position رفتار متفاوتی دارد و انتخاب اشتباه آن باعث به‌هم‌ریختن چیدمان می‌شود. در این درس کاربرد عملی relative، absolute، fixed و sticky را با جزئیات بررسی می‌کنیم.',
        points: [
            'relative معمولاً روی والد استفاده می‌شود تا absolute داخل آن نسبت به والد قرار بگیرد؛ خودش هم برای جابه‌جایی‌های کوچک مثل بالا رفتن کارت در hover به کار می‌رود.',
            'absolute باید با offset مشخص شود؛ اگر هیچ offsetی ندهید، عنصر تقریباً در جای عادی خود باقی می‌ماند اما فضای جریان را اشغال نمی‌کند.',
            'fixed نسبت به ویوپورت است، مگر اینکه والد آن transform، perspective یا filter داشته باشد که مرجع جدیدی می‌سازد.',
            'sticky باید حداقل یک offset مثل top داشته باشد و داخل والد قابل اسکرول عمل می‌کند؛ تا وقتی والد در دید است به top می‌چسبد.',
            'برای پنجره‌های شناور یا منوها معمولاً absolute انتخاب بهتری از fixed است چون با تبدیل به والد وابسته می‌شوند و در چیدمان صفحه جابه‌جا نمی‌مانند.'
        ],
        code: {
            caption: 'چهار الگوی رایج استفاده از position',
            lang: 'css',
            source: `.menu {
    position: relative;
}

.menu-dropdown {
    position: absolute;
    inset-block-start: 100%;
    inset-inline-start: 0;
    min-width: 180px;
    display: none;
}

.menu:hover .menu-dropdown,
.menu:focus-within .menu-dropdown {
    display: block;
}

.lift {
    position: relative;
    transition: top 0.2s ease;
}

.lift:hover {
    top: -4px;
}

.sticky-sidebar {
    position: sticky;
    top: 24px;
    align-self: start;
}

.modal-overlay {
    position: fixed;
    inset: 0;
    background-color: rgb(15 23 42 / 60%);
    display: grid;
    place-items: center;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<nav class="menu">
    <button type="button">محصولات</button>
    <div class="menu-dropdown">
        <a href="/a">محصول اول</a>
        <a href="/b">محصول دوم</a>
    </div>
</nav>

<aside class="sticky-sidebar">فهرست چسبان</aside>
<div class="modal-overlay">پنجره روی کل صفحه</div>`
        },
        tip: 'برای منوهای کشویی به جای :hover صرف، :focus-within را هم اضافه کنید تا کاربرانی که با کیبورد کار می‌کنند بتوانند زیرمنو را باز کنند.'
    },
    {
        id: 'css-position-offsets',
        num: '24.2',
        title: 'Position Offsets',
        group: 'CSS Layout',
        parent: 'css-position',
        summary: 'ویژگی‌های offset شامل top، right، bottom و left و نسخه‌های منطقی inset فاصله عنصر موقعیت‌دار را از لبه‌های مرجع تعیین می‌کنند. شناخت این ویژگی‌ها برای ساخت هدر چسبان، منوی کشویی، برچسب روی تصویر و پنجره‌های شناور ضروری است.',
        points: [
            'top و bottom فاصله عمودی و left و right فاصله افقی را مشخص می‌کنند؛ مقدارها می‌توانند طول، درصد، auto یا محاسبه با calc() باشند.',
            'در عناصر static هیچ‌کدام از offsetها اثر ندارند؛ روی relative نسبت به جای عادی و روی absolute/fixed نسبت به والد/ویوپورت عمل می‌کنند.',
            'نسخه‌های منطقی مثل inset-block-start، inset-block-end، inset-inline-start و inset-inline-end به جهت نوشتار وابسته‌اند و برای سایت‌های RTL مناسب‌ترند.',
            'کوتاه‌نویس inset چهار مقدار را به ترتیب بالا، راست، پایین و چپ می‌گیرد؛ inset: 0 دو طرف مخالف را روی صفر می‌گذارد و همراه margin: auto یا width/height عنصر را وسط‌چین می‌کند.',
            'اگر هم top و هم bottom با هم تعیین شوند و height: auto باشد، عنصر کشیده می‌شود؛ اگر ابعاد مشخص باشد و هر چهار سمت 0 باشند، با margin: auto وسط‌چین می‌شود.'
        ],
        table: {
            headers: ['ویژگی', 'معنی', 'نمونه'],
            rows: [
                ['top', 'فاصله از بالا', 'top: 12px'],
                ['inset-block-start', 'فاصله منطقی از شروع بلوک', 'inset-block-start: 16px'],
                ['inset-inline-end', 'فاصله منطقی از پایان نوشتار', 'inset-inline-end: 12px'],
                ['inset', 'کوتاه‌نویس چهار سمت', 'inset: 0'],
                ['inset: 12px 20px', 'بالا/پایین و چپ/راست', 'فاصله متقارن'],
                ['calc()', 'ترکیب طول‌ها', 'top: calc(50% - 40px)']
            ]
        },
        code: {
            caption: 'برچسب گوشه، هدر چسبان و وسط‌چین مطلق با offset',
            lang: 'css',
            source: `.card {
    position: relative;
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
}

.badge {
    position: absolute;
    inset-block-start: 12px;
    inset-inline-end: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    background-color: #dcfce7;
    color: #166534;
    font-size: 0.8rem;
    font-weight: 700;
}

.site-header {
    position: sticky;
    inset-block-start: 0;
    z-index: 20;
    padding: 12px 20px;
    background-color: #ffffff;
    border-bottom: 1px solid #e2e8f0;
}

.center-dialog {
    position: fixed;
    inset: 0;
    width: 320px;
    height: 180px;
    margin: auto;
    display: grid;
    place-items: center;
    border-radius: 16px;
    background-color: #ffffff;
    box-shadow: 0 20px 50px rgb(15 23 42 / 25%);
}

.overlay {
    position: fixed;
    inset: 0;
    background-color: rgb(15 23 42 / 55%);
}

.arrow {
    position: relative;
    inset-block-start: 2px;
}

.tooltip {
    position: absolute;
    inset-block-start: calc(100% + 8px);
    inset-inline-start: 50%;
    transform: translateX(-50%);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="site-header">هدر چسبان</header>

<article class="card">
    <span class="badge">جدید</span>
    <h2>عنوان کارت</h2>
    <p>برچسب در گوشه بالای کارت قرار دارد.</p>
</article>

<div class="overlay"></div>
<div class="center-dialog">پنجره وسط صفحه</div>`
        },
        tip: 'در پروژه‌های راست‌به‌چپ به جای left/right از inset-inline استفاده کنید؛ اگر هم top و هم bottom را با height: auto تعیین کنید، ممکن است عنصر به‌طور ناخواسته کشیده شود.'
    },
    {
        id: 'css-z-index',
        num: '25',
        title: 'CSS Z-index',
        group: 'CSS Layout',
        summary: 'ویژگی z-index ترتیب قرارگیری عناصر هم‌پوشان را در محور عمودی (جلو و عقب) مشخص می‌کند. این ویژگی فقط روی عناصر موقعیت‌دار یا آیتم‌های Flexbox و Grid اثر دارد و با مفهوم Stacking Context کنترل می‌شود.',
        points: [
            'z-index فقط وقتی کار می‌کند که عنصر position غیر از static داشته باشد یا در Flexbox/Grid قرار گرفته باشد.',
            'مقدار عددی بزرگ‌تر عنصر را جلوتر می‌آورد؛ مقدار منفی آن را به پشت عنصرهای عادی می‌برد و مقدار پیش‌فرض auto است.',
            'هر عنصر با position و z-index غیر از auto یک Stacking Context جدید می‌سازد؛ عناصر داخل آن فقط در همان زمینه با هم مقایسه می‌شوند.',
            'استفاده از اعداد بزرگ مثل 99999 برای زور زدن با استایل‌های دیگر نشانه معماری نامناسب است؛ بهتر است تعداد محدودی سطح مثل 10، 20 و 30 تعریف شود.',
            'برای پس‌زمینه تیره پنجره و خود پنجره بهتر است به‌صورت ساختاری z-index بدهید یا با DOM ترتیب را مشخص کنید تا درگیری کم شود.'
        ],
        table: {
            headers: ['عنصر', 'z-index پیشنهادی', 'نقش'],
            rows: [
                ['پس‌زمینه عادی', 'auto', 'در جریان صفحه'],
                ['عناصر sticky', '10', 'روی محتوای معمولی'],
                ['هدر کشویی', '100', 'بالاتر از محتوای صفحه'],
                ['پنجره مودال', '1000', 'بالاترین لایه رابط'],
                ['اعلان شناور', '1100', 'روی همه چیز']
            ]
        },
        code: {
            caption: 'لایه‌بندی درست هدر، محتوا و مودال',
            lang: 'css',
            source: `.site-header {
    position: sticky;
    top: 0;
    z-index: 100;
    background-color: #ffffff;
}

.card {
    position: relative;
    z-index: 1;
}

.card-overlay {
    position: absolute;
    inset: 0;
    z-index: -1;
    background-color: #f1f5f9;
}

.modal-overlay {
    position: fixed;
    inset: 0;
    z-index: 1000;
    background-color: rgb(15 23 42 / 60%);
}

.toast {
    position: fixed;
    inset-block-end: 24px;
    inset-inline-end: 24px;
    z-index: 1100;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="site-header">هدر</header>
<article class="card">
    <div class="card-overlay"></div>
    <p>محتوای روی لایه پس‌زمینه</p>
</article>
<aside class="toast">ذخیره شد</aside>`
        },
        tip: 'اگر z-index عدد بزرگی گذاشته‌اید ولی عنصر جلو نمی‌آید، والد آن احتمالاً Stacking Context ساخته و عنصر داخل آن حبس شده است؛ در DevTools درخت لایه‌بندی را بررسی کنید.'
    },
    {
        id: 'css-overflow',
        num: '26',
        title: 'CSS Overflow',
        group: 'CSS Layout',
        summary: 'ویژگی overflow مشخص می‌کند محتوایی که از جعبه عنصر بزرگ‌تر می‌شود چه رفتاری داشته باشد: دیده شود، پنهان شود یا اسکرول بیاید. این ویژگی برای مدیریت متن‌های بلند، جداول عریض و فهرست‌های اسکرول‌پذیر ضروری است.',
        points: [
            'مقدار visible پیش‌فرض است و محتوای اضافه بیرون جعبه نمایش داده می‌شود.',
            'hidden محتوای اضافه را برش می‌دهد؛ clip شبیه آن است اما حتی برنامه‌نویسی هم نمی‌تواند آن را اسکرول کند.',
            'scroll نوار اسکرول را همیشه نشان می‌دهد و auto فقط زمانی نوار اسکرول می‌آورد که به آن نیاز باشد؛ برای اکثر موارد auto انتخاب بهتری است.',
            'می‌توان overflow-x و overflow-y را جدا تنظیم کرد؛ مثلاً فقط اسکرول افقی برای جدول عریض.',
            'برای کوتاه کردن متن با سه‌نقطه، ترکیب overflow: hidden، white-space: nowrap و text-overflow: ellipsis روی عنصر تک‌خطی لازم است.'
        ],
        table: {
            headers: ['مقدار', 'محتوا بیرون می‌زند؟', 'اسکرول'],
            rows: [
                ['visible', 'بله', 'ندارد'],
                ['hidden', 'خیر', 'برنامه‌ای قابل اسکرول است'],
                ['clip', 'خیر', 'حتی برنامه‌ای قابل اسکرول نیست'],
                ['scroll', 'خیر', 'نوار اسکرول همیشه'],
                ['auto', 'خیر', 'در صورت نیاز']
            ]
        },
        code: {
            caption: 'متن کوتاه‌شده، جدول اسکرول‌پذیر و باکس اسکرول‌دار',
            lang: 'css',
            source: `.ellipsis {
    width: 220px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}

.table-wrap {
    max-width: 100%;
    overflow-x: auto;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
}

.scroll-box {
    max-height: 220px;
    overflow-y: auto;
    padding: 16px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
}

.chat-list {
    height: 360px;
    overflow-y: scroll;
    overscroll-behavior: contain;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p class="ellipsis">این متن بسیار طولانی است و در یک خط با سه‌نقطه کوتاه می‌شود.</p>

<div class="table-wrap">
    <table>جدول عریض با اسکرول افقی</table>
</div>

<div class="scroll-box">
    <p>محتوای بلند با اسکرول عمودی.</p>
</div>`
        },
        tip: 'اگر overflow: hidden روی عنصر والد می‌گذارید، حواست به منوهای کشویی و سایه‌های بیرون‌زده باشد؛ آن‌ها هم بریده می‌شوند. اغلب overflow-x: auto یا overflow: clip گزینه دقیق‌تری است.'
    }
);
