COURSE_LESSONS.push(
    {
        id: 'css-flexbox',
        num: '65',
        title: 'CSS Flexbox',
        group: 'CSS Flexbox',
        summary: 'Flexbox یک مدل چیدمان یک‌بعدی است که توزیع فضا و تراز کردن عناصر را در یک ردیف یا ستون ساده می‌کند. با فعال کردن display: flex روی والد، فرزندان مستقیم آن آیتم‌های انعطاف‌پذیر می‌شوند و می‌توان آن‌ها را با ویژگی‌های مختلف کنترل کرد.',
        points: [
            'برای فعال کردن Flexbox کافی است روی کانتینر display: flex یا inline-flex قرار دهید؛ فقط فرزندان مستقیم آن به آیتم Flex تبدیل می‌شوند.',
            'Flexbox دو محور دارد: محور اصلی (main axis) که جهت flex-direction را دنبال می‌کند و محور عمود (cross axis) که عمود بر آن است.',
            'ویژگی‌های کانتینر شامل flex-direction، flex-wrap، justify-content، align-items و gap هستند.',
            'ویژگی‌های آیتم‌ها شامل flex-grow، flex-shrink، flex-basis، align-self و order هستند.',
            'برای چیدمان‌های دو بعدی مثل شبکه‌های پیچیده از Grid استفاده کنید؛ Flexbox برای ردیف ناوبری، کارت‌ها، فرم‌ها، وسط‌چینی و ستون‌بندی یک‌بعدی انتخاب بهتری است.'
        ],
        table: {
            headers: ['بخش', 'ویژگی‌های اصلی', 'کاربرد'],
            rows: [
                ['کانتینر', 'display: flex', 'فعال‌سازی چیدمان'],
                ['جهت', 'flex-direction / flex-wrap', 'ردیف، ستون و شکستن خط'],
                ['تراز اصلی', 'justify-content', 'پخش یا تجمع در محور اصلی'],
                ['تراز عمود', 'align-items / align-content', 'تراز در محور عمود'],
                ['آیتم', 'flex / align-self / order', 'اندازه و ترتیب هر فرزند']
            ]
        },
        code: {
            caption: 'نوار ناوبری و کارت با Flexbox',
            lang: 'css',
            source: `.navbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 20px;
    background-color: #ffffff;
    border-bottom: 1px solid #e2e8f0;
}

.nav-links {
    display: flex;
    align-items: center;
    gap: 8px;
    list-style: none;
    margin: 0;
    padding: 0;
}

.feature-row {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
}

.feature-card {
    flex: 1 1 240px;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background-color: #ffffff;
}

.center-box {
    min-height: 240px;
    display: flex;
    align-items: center;
    justify-content: center;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="navbar">
    <strong>آموزش‌گاه من</strong>
    <nav>
        <ul class="nav-links">
            <li><a href="/">خانه</a></li>
            <li><a href="/courses">دوره‌ها</a></li>
        </ul>
    </nav>
</header>

<section class="feature-row">
    <article class="feature-card">کارت اول</article>
    <article class="feature-card">کارت دوم</article>
    <article class="feature-card">کارت سوم</article>
</section>`
        },
        tip: 'در Flexbox به جای margin برای فاصله بین آیتم‌ها تا جای ممکن از gap استفاده کنید؛ gap فاصله‌های یکدست می‌دهد و در صورت شکستن خط هم درست کار می‌کند.'
    },
    {
        id: 'css-flex-container',
        num: '65.1',
        title: 'Flex Container',
        group: 'CSS Flexbox',
        parent: 'css-flexbox',
        summary: 'ویژگی‌های کانتینر Flex جهت چیدمان، شکستن خطوط و تراز کلی آیتم‌ها را تعیین می‌کنند. تسلط بر این ویژگی‌ها به شما امکان می‌دهد ردیف‌ها، ستون‌ها و نوارهای واکنش‌گرا را با کمترین کد بسازید.',
        points: [
            'flex-direction جهت محور اصلی را تعیین می‌کند: row (پیش‌فرض)، row-reverse، column و column-reverse؛ در نوشتار راست‌به‌چپ، ردیف از راست به چپ پیش می‌رود.',
            'flex-wrap مشخص می‌کند آیتم‌ها در یک خط بمانند (nowrap) یا در صورت کمبود فضا به خط بعد بروند (wrap)؛ مقدار wrap برای کارت‌های واکنش‌گرا ضروری است.',
            'justify-content نحوه توزیع فضا در محور اصلی را تعیین می‌کند: flex-start، center، flex-end، space-between، space-around و space-evenly.',
            'align-items آیتم‌ها را در محور عمود تراز می‌کند و align-content وقتی flex-wrap فعال است، خطوط Flex را در محور عمود پخش می‌کند.',
            'کوتاه‌نویس flex-flow همزمان flex-direction و flex-wrap را تعریف می‌کند؛ مثل flex-flow: row wrap.'
        ],
        table: {
            headers: ['ویژگی', 'مقدارهای مهم', 'نتیجه'],
            rows: [
                ['flex-direction', 'row / column', 'جهت چیدمان'],
                ['flex-wrap', 'nowrap / wrap', 'شکستن خط'],
                ['justify-content', 'center / space-between', 'تراز محور اصلی'],
                ['align-items', 'stretch / center / flex-start', 'تراز محور عمود'],
                ['align-content', 'space-between / center', 'تراز خطوط چندخطی'],
                ['gap', '16px / 1rem 2rem', 'فاصله آیتم‌ها']
            ]
        },
        code: {
            caption: 'ردیف واکنش‌گرا و ستون با کنترل کامل کانتینر',
            lang: 'css',
            source: `.toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px 20px;
    padding: 12px 16px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
}

.card-row {
    display: flex;
    flex-flow: row wrap;
    gap: 16px;
}

.card-row > .card {
    flex: 1 1 220px;
}

.sidebar-layout {
    display: flex;
    flex-direction: column;
    gap: 24px;
}

.centered-row {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 12px;
    min-height: 120px;
}

.spread-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.stretch-row {
    display: flex;
    align-items: stretch;
    gap: 16px;
}

.stretch-row > * {
    flex: 1;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="toolbar">
    <strong>فهرست دوره‌ها</strong>
    <input type="search" placeholder="جستجو...">
</div>

<div class="card-row">
    <article class="card">کارت اول</article>
    <article class="card">کارت دوم</article>
    <article class="card">کارت سوم</article>
</div>`
        },
        tip: 'اگر آیتم‌های Flex در موبایل کنار هم فشرده می‌شوند، flex-wrap: wrap و flex-basis مناسب را اضافه کنید؛ در این حالت به Media Query کمتری نیاز خواهید داشت.'
    },
    {
        id: 'css-flex-items',
        num: '65.2',
        title: 'Flex Items',
        group: 'CSS Flexbox',
        parent: 'css-flexbox',
        summary: 'ویژگی‌های آیتم‌های Flex کنترل می‌کنند هر فرزند چقدر رشد کند، چقدر کوچک شود و اندازه پایه‌اش چه باشد. با flex و align-self می‌توان یک آیتم را از بقیه جدا کرد و چیدمان‌های نامتقارن ساخت.',
        points: [
            'flex-basis اندازه پایه آیتم در محور اصلی را تعیین می‌کند؛ مقدار auto به اندازه محتوا یا width برمی‌گردد.',
            'flex-grow نسبت فضای خالی اضافه را بین آیتم‌ها پخش می‌کند؛ مقدار 1 یعنی سهم مساوی و 2 یعنی دو برابر.',
            'flex-shrink تعیین می‌کند آیتم در کمبود فضا چقدر کوچک شود؛ مقدار 0 از کوچک شدن جلوگیری می‌کند.',
            'کوتاه‌نویس flex ترکیب سه مقدار است: flex: 1 1 240px یا الگوهای رایج flex: 1، flex: auto و flex: none.',
            'align-self تراز یک آیتم خاص را در محور عمود بازنویسی می‌کند و order ترتیب نمایش بصری آن را تغییر می‌دهد، هرچند ترتیب DOM و دسترس‌پذیری تغییر نمی‌کند.'
        ],
        table: {
            headers: ['مقدار', 'معنی', 'کاربرد'],
            rows: [
                ['flex: 1', '1 1 0%', 'پر کردن مساوی فضای آزاد'],
                ['flex: auto', '1 1 auto', 'رشد از اندازه محتوا'],
                ['flex: none', '0 0 auto', 'اندازه ثابت و بدون رشد'],
                ['flex-basis', '240px', 'اندازه پایه در محور اصلی'],
                ['min-width: 0', 'اجازه کوچک شدن', 'جلوگیری از سرریز محتوای طولانی'],
                ['align-self', 'center / flex-end', 'تراز متفاوت یک آیتم'],
                ['order', 'عدد صحیح', 'تغییر ترتیب بصری']
            ]
        },
        code: {
            caption: 'چیدمان سایدبار و محتوا با flex و کنترل آیتم‌ها',
            lang: 'css',
            source: `.layout {
    display: flex;
    gap: 24px;
    align-items: flex-start;
}

.sidebar {
    flex: 0 0 260px;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
}

.content {
    flex: 1 1 0;
    min-width: 0;
}

.card {
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
}

.card-footer {
    margin-top: auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.price {
    order: -1;
    font-weight: 800;
    color: #1d4ed8;
}

.badge {
    align-self: flex-start;
    padding: 4px 10px;
    border-radius: 999px;
    background-color: #dcfce7;
    color: #166534;
}

@media (max-width: 760px) {
    .layout {
        flex-direction: column;
    }

    .sidebar {
        flex-basis: auto;
        width: 100%;
    }

    .content {
        width: 100%;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="layout">
    <aside class="sidebar">فیلترها</aside>
    <main class="content">
        <article class="card">
            <span class="badge">ویژه</span>
            <h2>کارت محصول</h2>
            <p class="price">۴۵۰٬۰۰۰ تومان</p>
            <div class="card-footer">
                <span>موجود در انبار</span>
                <button type="button">خرید</button>
            </div>
        </article>
    </main>
</div>`
        },
        tip: 'در Flex، محتوای طولانی مثل کد یا کلمه بلند می‌تواند باعث بزرگ شدن آیتم و سرریز شود؛ روی آیتم کنار آن min-width: 0 یا overflow-wrap: anywhere قرار دهید تا درست جمع شود.'
    },
    {
        id: 'css-flex-alignment',
        num: '65.3',
        title: 'Flex Alignment',
        group: 'CSS Flexbox',
        parent: 'css-flexbox',
        summary: 'ترازبندی در Flexbox با ترکیب justify-content، align-items و align-self انجام می‌شود. درک تفاوت محور اصلی و محور عمود و همچنین استفاده از margin خودکار، کلید ساختن چیدمان‌های تمیز و وسط‌چین است.',
        points: [
            'justify-content در محور اصلی عمل می‌کند؛ در ردیف (row) روی افقی و در ستون (column) روی عمودی اثر دارد.',
            'align-items در محور عمود آیتم‌ها را تراز می‌کند؛ مقدار stretch پیش‌فرض است و آیتم‌ها را کشیده می‌کند.',
            'align-content فقط وقتی معنا دارد که کانتینر چندخطی باشد (flex-wrap: wrap) و فاصله بین خطوط Flex را تنظیم می‌کند.',
            'margin: auto روی یک آیتم Flex فضای خالی باقی‌مانده را در آن سمت می‌گیرد؛ margin-inline-start: auto لینک یا دکمه را به انتهای ردیف می‌راند.',
            'الگوهای پرکاربرد عبارت‌اند از وسط‌چینی کامل (justify-content و align-items روی center)، فاصله بین دو سر (space-between) و چیدمان کارت با فوتر چسبیده به پایین (margin-top: auto).'
        ],
        table: {
            headers: ['هدف', 'ویژگی', 'مقدار'],
            rows: [
                ['وسط افقی', 'justify-content', 'center'],
                ['وسط عمودی', 'align-items', 'center'],
                ['دو سر ردیف', 'justify-content', 'space-between'],
                ['پخش مساوی', 'justify-content', 'space-evenly'],
                ['آیتم خاص', 'align-self', 'flex-end / stretch'],
                ['راندن به انتها', 'margin-inline-start', 'auto']
            ]
        },
        code: {
            caption: 'الگوهای رایج ترازبندی',
            lang: 'css',
            source: `.hero {
    min-height: 320px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    text-align: center;
    padding: 32px;
    background-color: #eff6ff;
}

.topbar {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-bottom: 1px solid #e2e8f0;
}

.topbar .user-menu {
    margin-inline-start: auto;
}

.equal-cards {
    display: flex;
    flex-wrap: wrap;
    align-items: stretch;
    gap: 16px;
}

.equal-cards .card {
    flex: 1 1 220px;
    display: flex;
    flex-direction: column;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
}

.equal-cards .card a {
    margin-top: auto;
}

.special-item {
    align-self: flex-start;
}

.multiline {
    display: flex;
    flex-wrap: wrap;
    align-content: space-between;
    gap: 12px;
    min-height: 300px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="topbar">
    <strong>برند</strong>
    <span class="user-menu">حساب کاربری</span>
</header>

<section class="hero">
    <h1>عنوان اصلی صفحه</h1>
    <p>توضیح کوتاه در وسط صفحه</p>
    <button type="button">شروع کنید</button>
</section>

<section class="equal-cards">
    <article class="card"><h2>کارت اول</h2><a href="/a">جزئیات</a></article>
    <article class="card"><h2>کارت دوم</h2><a href="/b">جزئیات</a></article>
</section>`
        },
        tip: 'برای وسط‌چین کردن کامل یک عنصر در صفحه، کافی است روی والد display: flex، justify-content: center و align-items: center را بگذارید؛ به margin منفی یا position نیازی نیست.'
    },
    {
        id: 'css-flex-responsive',
        num: '65.4',
        title: 'Flex Responsive',
        group: 'CSS Flexbox',
        parent: 'css-flexbox',
        summary: 'Flexbox ذاتاً انعطاف‌پذیر است و با ترکیب flex-wrap، flex-basis و min-width می‌توان چیدمان‌هایی ساخت که بدون Media Query زیاد با عرض صفحه تطبیق یابند. برای تغییرات ساختاری بزرگ‌تر هم Media Query مکمل Flexbox است.',
        points: [
            'ترکیب flex-wrap: wrap با flex-basis مناسب مثل flex: 1 1 260px باعث می‌شود کارت‌ها به‌طور خودکار در صفحه‌های کوچک به خط بعد بروند.',
            'min-width: 0 روی آیتم‌های Flex از سرریز محتوای طولانی مثل کد یا URL جلوگیری می‌کند؛ مقدار پیش‌فرض min-width: auto است.',
            'استفاده از gap به جای margin بین آیتم‌ها فاصله‌ها را در حالت چندخطی هم درست و یکدست نگه می‌دارد.',
            'برای تغییر جهت نوار ناوبری یا سایدبار، Media Query با تغییر flex-direction از row به column خوانایی بهتری می‌دهد.',
            'در صفحه‌های بزرگ می‌توان با flex-grow و max-width جلوی کشیده شدن بیش از حد کارت‌ها را گرفت و محتوا را خوانا نگه داشت.'
        ],
        table: {
            headers: ['هدف', 'الگو', 'نکته'],
            rows: [
                ['کارت واکنش‌گرا', 'flex: 1 1 260px', 'با wrap به خط بعد می‌رود'],
                ['کنترل سرریز', 'min-width: 0', 'برای متن یا کد طولانی'],
                ['فاصله یکدست', 'gap: 16px', 'در چندخطی هم درست است'],
                ['نوار ناوبری', 'flex-wrap: wrap', 'بدون Media Query'],
                ['سایدبار موبایل', 'flex-direction: column', 'در Media Query']
            ]
        },
        code: {
            caption: 'کارت‌های واکنش‌گرا، نوار ابزار و تبدیل چیدمان',
            lang: 'css',
            source: `.cards {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
}

.cards .card {
    flex: 1 1 260px;
    min-width: 0;
    max-width: 420px;
    padding: 20px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.cards .card h2 {
    margin-top: 0;
    font-size: 1.2rem;
}

.toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: 10px;
    background-color: #f1f5f9;
}

.toolbar .search {
    flex: 1 1 220px;
    min-width: 0;
    padding: 10px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font: inherit;
}

.layout {
    display: flex;
    gap: 24px;
    align-items: flex-start;
}

.layout .sidebar {
    flex: 0 0 240px;
}

.layout .content {
    flex: 1 1 0;
    min-width: 0;
}

@media (max-width: 760px) {
    .layout {
        flex-direction: column;
    }

    .layout .sidebar {
        flex-basis: auto;
        width: 100%;
    }

    .layout .content {
        width: 100%;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="toolbar">
    <strong>محصولات</strong>
    <input class="search" type="search" placeholder="جستجو در محصولات...">
    <button type="button">فیلتر</button>
</div>

<section class="cards">
    <article class="card"><h2>کارت اول</h2><p>توضیح کوتاه محصول.</p></article>
    <article class="card"><h2>کارت دوم</h2><p>توضیح کوتاه محصول.</p></article>
    <article class="card"><h2>کارت سوم</h2><p>توضیح کوتاه محصول.</p></article>
</section>

<div class="layout">
    <aside class="sidebar">فیلترها</aside>
    <main class="content">فهرست محصولات</main>
</div>`
        },
        tip: 'اگر کارت‌ها با flex-basis ثابت در موبایل از کادر بیرون می‌زنند، عرض پایه را با min() یا درصد تنظیم کنید و flex-wrap را فراموش نکنید؛ برای کنترل دقیق‌تر تعداد ستون‌ها، Grid با auto-fit جایگزین خوبی است.'
    }
);
