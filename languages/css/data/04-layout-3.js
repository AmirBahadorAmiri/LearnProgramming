COURSE_LESSONS.push(
    {
        id: 'css-pseudo-classes',
        num: '31',
        title: 'CSS Pseudo-classes',
        group: 'CSS Layout',
        summary: 'شبه‌کلاس‌ها حالتی خاص از عنصر را انتخاب می‌کنند؛ حالتی که در HTML قابل نوشتن نیست مثل قرار گرفتن نشانگر روی عنصر، فوکوس کیبورد، لینک بازدیدشده یا انتخاب بودن چک‌باکس. با شبه‌کلاس‌ها می‌توان تعامل و بازخورد بصری بدون جاوااسکریپت ساخت.',
        points: [
            'شبه‌کلاس‌ها با یک دونقطه (:) شروع می‌شوند و بعد از انتخابگر می‌آیند: a:hover یا input:focus-visible',
            'برای لینک‌ها ترتیب LVHA را رعایت کنید: :link، :visited، :hover، :active؛ با :focus-visible هم وضعیت کیبورد را مشخص کنید.',
            'حالت‌های فرم مثل :disabled، :checked، :required، :valid و :invalid ظاهر ورودی‌ها را بدون کلاس اضافه کنترل می‌کنند.',
            ':not(selector) عناصر غیرمنطبق را انتخاب می‌کند و :is() یا :where() انتخابگرهای طولانی را کوتاه می‌کنند؛ :where() specificity صفر دارد.',
            'شبه‌کلاس :has() در مرورگرهای جدید امکان انتخاب والد بر اساس وجود فرزند را می‌دهد؛ برای پروژه‌های واقعی پشتیبانی آن را با دقت بررسی کنید.'
        ],
        table: {
            headers: ['شبه‌کلاس', 'کاربرد', 'نمونه'],
            rows: [
                [':hover', 'نشانگر روی عنصر', '.btn:hover'],
                [':focus-visible', 'فوکوس با کیبورد', 'input:focus-visible'],
                [':disabled', 'ورودی غیرفعال', 'button:disabled'],
                [':checked', 'چک‌باکس یا رادیو انتخاب‌شده', 'input:checked'],
                [':not()', 'حذف موارد مشخص', 'li:not(.active)'],
                [':is()', 'گروه‌بندی انتخابگرها', 'h1:is(.title, .hero)']
            ]
        },
        code: {
            caption: 'تعامل دکمه، فرم و حذف موارد خاص',
            lang: 'css',
            source: `.btn {
    padding: 10px 18px;
    border: none;
    border-radius: 8px;
    background-color: #2563eb;
    color: #ffffff;
    cursor: pointer;
    transition: background-color 0.2s ease;
}

.btn:hover {
    background-color: #1d4ed8;
}

.btn:active {
    transform: translateY(1px);
}

.btn:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

input:focus-visible {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
}

input:invalid:not(:placeholder-shown) {
    border-color: #ef4444;
}

.nav-item:not(.active) {
    color: #475569;
}

h1:is(.page-title, .hero-title) {
    font-weight: 800;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<button class="btn" type="button">ثبت</button>
<button class="btn" type="button" disabled>غیرفعال</button>
<input type="email" placeholder="ایمیل">
<nav>
    <a class="nav-item active" href="/">خانه</a>
    <a class="nav-item" href="/about">درباره ما</a>
</nav>`
        },
        tip: 'برای عناصر تعاملی، به جای حذف کامل outline، حتماً یک استایل :focus-visible تعریف کنید؛ این حالت به کاربران کیبورد نشان می‌دهد کدام عنصر انتخاب شده است.'
    },
    {
        id: 'css-structural-pseudo-classes',
        num: '31.1',
        title: 'Structural Pseudo-classes',
        group: 'CSS Layout',
        parent: 'css-pseudo-classes',
        summary: 'شبه‌کلاس‌های ساختاری عناصر را بر اساس جایگاهشان در درخت DOM انتخاب می‌کنند؛ مثلاً اولین ردیف، ردیف‌های زوج یا تنها فرزند یک والد. این ابزار برای جدول‌ها، فهرست‌ها و گریدهای تکراری بسیار کاربردی است.',
        points: [
            ':first-child، :last-child و :only-child عناصر را بر اساس جایگاه میان خواهر و برادرها انتخاب می‌کنند.',
            ':nth-child(n) همه فرزندان را می‌شمارد، در حالی که :nth-of-type(n) فقط عناصر هم‌نوع را می‌شمارد؛ تفاوت آن‌ها وقتی محتوای ترکیبی دارید مهم است.',
            'در nth-child می‌توان از فرمول‌هایی مثل odd، even، 2n+1 و 3n استفاده کرد؛ برای ردیف‌های جدول یا ستون‌های گرید عالی است.',
            ':empty عنصری را انتخاب می‌کند که هیچ فرزند یا متن قابل مشاهده‌ای ندارد و :root عنصر ریشه سند یعنی html را هدف می‌گیرد.',
            'اگر بخواهید والد را بر اساس فرزند انتخاب کنید، :has() در مرورگرهای جدید کارساز است؛ مثلاً فرمی که ورودی نامعتبر دارد.'
        ],
        table: {
            headers: ['شبه‌کلاس', 'انتخاب می‌کند', 'نمونه'],
            rows: [
                [':first-child', 'اولین فرزند والد', 'li:first-child'],
                [':nth-child(even)', 'فرزندان زوج', 'tr:nth-child(even)'],
                [':nth-of-type(2)', 'دومین عنصر از همان نوع', 'p:nth-of-type(2)'],
                [':not(:last-child)', 'همه به‌جز آخرین', 'li:not(:last-child)'],
                [':empty', 'عنصر بدون محتوا', 'p:empty'],
                [':has(img)', 'والدی که تصویر دارد', 'figure:has(img)']
            ]
        },
        code: {
            caption: 'ردیف‌های جدول، فهرست بدون فاصله و کارت‌های تک‌وتوک',
            lang: 'css',
            source: `.data-table tr:nth-child(even) {
    background-color: #f8fafc;
}

.data-table tr:first-child {
    font-weight: 700;
}

.stack > * + * {
    margin-top: 12px;
}

.card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
}

.card-grid .card:only-child {
    max-width: 420px;
}

.list li:last-child {
    border-bottom: none;
}

figure:has(figcaption) {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 8px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<table class="data-table">
    <tr><th>نام</th><th>نمره</th></tr>
    <tr><td>سارا</td><td>19</td></tr>
    <tr><td>امیر</td><td>17</td></tr>
</table>

<ul class="list">
    <li>مورد اول</li>
    <li>مورد آخر</li>
</ul>`
        },
        tip: 'در ساختارهایی که ممکن است عناصر غیرمنتظره مثل متن یا کامنت بین فرزندان باشند، :nth-of-type قابل پیش‌بینی‌تر از :nth-child است.'
    },
    {
        id: 'css-pseudo-elements',
        num: '32',
        title: 'CSS Pseudo-elements',
        group: 'CSS Layout',
        summary: 'شبه‌عنصرها بخشی از عنصر را انتخاب می‌کنند یا محتوای تزئینی به آن اضافه می‌کنند، بدون اینکه تگ جدیدی در HTML بنویسید. پرکاربردترین آن‌ها ::before و ::after برای افزودن محتوا و ::placeholder برای استایل جای‌نگهدار ورودی است.',
        points: [
            'شبه‌عنصرها با دو دونقطه (::) نوشته می‌شوند: ::before، ::after، ::first-line، ::first-letter، ::selection، ::placeholder و ::marker',
            'برای اینکه ::before و ::after نمایش داده شوند باید ویژگی content داشته باشند، حتی اگر مقدار آن رشته خالی باشد.',
            'محتوای ساخته‌شده با ::before و ::after در DOM واقعی قابل انتخاب نیست و بهتر است برای تزئین استفاده شود نه اطلاعات مهم.',
            'این شبه‌عنصرها به‌صورت فرزند درون‌خطی عنصر قرار می‌گیرند؛ برای سیستم شناور یا لایه بالایی باید position آن‌ها را تنظیم کنید.',
            'شبه‌عنصر ::selection ظاهر متن انتخاب‌شده کاربر را تغییر می‌دهد و ::placeholder رنگ و استایل متن راهنمای ورودی‌ها را کنترل می‌کند.'
        ],
        table: {
            headers: ['شبه‌عنصر', 'انتخاب می‌کند', 'کاربرد'],
            rows: [
                ['::before', 'محتوای قبل از عنصر', 'آیکون، نشانگر، تزئین'],
                ['::after', 'محتوای بعد از عنصر', 'پاک‌کننده، خط، برچسب'],
                ['::first-letter', 'اولین حرف', 'حروف بزرگ تزئینی (Drop Cap)'],
                ['::selection', 'متن انتخاب‌شده', 'رنگ انتخاب'],
                ['::placeholder', 'متن راهنمای ورودی', 'استایل placeholder'],
                ['::marker', 'نشانگر فهرست', 'رنگ و اندازه نشانگر']
            ]
        },
        code: {
            caption: 'افزودن آیکون، خط تزئینی و استایل متن انتخاب‌شده',
            lang: 'css',
            source: `.title {
    position: relative;
    padding-inline-start: 16px;
}

.title::before {
    content: "";
    position: absolute;
    inset-block: 4px;
    inset-inline-start: 0;
    width: 4px;
    border-radius: 999px;
    background-color: #2563eb;
}

.link::after {
    content: " ↗";
    font-size: 0.85em;
}

.note::before {
    content: "نکته: ";
    font-weight: 700;
    color: #1d4ed8;
}

.article::first-letter {
    font-size: 2.5em;
    font-weight: 800;
    float: inline-start;
    margin-inline-end: 6px;
}

::selection {
    background-color: #bfdbfe;
    color: #1e3a8a;
}

input::placeholder {
    color: #94a3b8;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<h2 class="title">عنوان بخش</h2>
<p class="note">این متن با شبه‌عنصر برچسب نکته گرفته است.</p>
<p class="article">متن مقاله با حرف اول بزرگ و تزئینی.</p>
<a class="link" href="/more">مطالعه بیشتر</a>
<input type="text" placeholder="نام خود را وارد کنید">`
        },
        tip: 'برای اطلاعات معنایی مهم مثل متن دکمه یا لینک، از content در ::before استفاده نکنید؛ صفحه‌خوان‌ها ممکن است آن را نخوانند. محتوای معنایی را در HTML واقعی قرار دهید.'
    },
    {
        id: 'css-opacity',
        num: '33',
        title: 'CSS Opacity',
        group: 'CSS Layout',
        summary: 'ویژگی opacity شفافیت کل عنصر را بین 0 (کاملاً نامرئی) تا 1 (کاملاً مات) کنترل می‌کند. این ویژگی با رنگ‌های نیمه‌شفاف (alpha در rgba یا hsl) تفاوت دارد، چون روی تمام محتوای عنصر اثر می‌گذارد.',
        points: [
            'در opacity: 0.5 خود عنصر و همه فرزندانش نیمه‌شفاف می‌شوند؛ برای شفاف کردن فقط پس‌زمینه از background-color: rgb(... / 50%) استفاده کنید.',
            'عنصر با opacity: 0 هنوز فضای خود را در صفحه اشغال می‌کند و ممکن است با کیبورد قابل انتخاب بماند؛ برای حذف کامل از visibility: hidden یا display: none استفاده کنید.',
            'ترکیب opacity با transition برای محو شدن نرم روی hover یا نمایش تدریجی پیام‌ها رایج است.',
            'opacity کمتر از 1 یک لایه جدید (Stacking Context) می‌سازد و می‌تواند روی ترتیب z-index فرزندان اثر بگذارد.',
            'برای تصاویر تزئینی محو شده یا حالت غیرفعال دکمه‌ها، opacity روش ساده‌ای است اما باید خوانایی و کنتراست متن داخل آن حفظ شود.'
        ],
        table: {
            headers: ['روش', 'شفافیت چه چیزی را تغییر می‌دهد؟', 'کاربرد'],
            rows: [
                ['opacity: 0.5', 'کل عنصر و فرزندان', 'محو شدن کل کارت یا دکمه'],
                ['background-color: rgb(... / 50%)', 'فقط رنگ پس‌زمینه', 'پنل شیشه‌ای'],
                ['visibility: hidden', 'نامرئی شدن', 'حفظ فضا'],
                ['display: none', 'حذف از چیدمان', 'حذف کامل عنصر']
            ]
        },
        code: {
            caption: 'دکمه غیرفعال، پنل شیشه‌ای و محو شدن نرم',
            lang: 'css',
            source: `.btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
}

.glass {
    background-color: rgb(255 255 255 / 65%);
    border: 1px solid rgb(255 255 255 / 70%);
    backdrop-filter: blur(8px);
    border-radius: 16px;
    padding: 24px;
}

.fade-in {
    opacity: 0;
    transition: opacity 0.3s ease;
}

.fade-in.visible {
    opacity: 1;
}

.overlay {
    position: fixed;
    inset: 0;
    opacity: 0.6;
    background-color: #0f172a;
}

.dimmed {
    opacity: 0.4;
    transition: opacity 0.2s ease;
}

.dimmed:hover {
    opacity: 1;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<button class="btn" type="button" disabled>ارسال</button>
<div class="glass">پنل نیمه‌شفاف با بلور</div>
<div class="fade-in visible">پیام محو شونده</div>`
        },
        tip: 'اگر متن داخل پنل نیمه‌شفاف کم‌خوانا شده است، شفافیت را روی پس‌زمینه با رنگ‌های alpha اعمال کنید نه روی opacity کل عنصر.'
    },
    {
        id: 'css-project-6',
        num: '33.1',
        title: 'CSS Project VI',
        group: 'CSS Layout',
        summary: 'در این پروژه یک داشبورد ساده و واکنش‌گرا می‌سازیم که چیدمان Grid، نوار کناری چسبان، هدر sticky، کارت‌های آماری و یک اعلان شناور را با position و z-index ترکیب می‌کند.',
        points: [
            'ساختار اصلی داشبورد را با Grid تعریف کنید: یک ستون کناری و یک ستون محتوا، و در موبایل به یک ستون تبدیل شود.',
            'نوار کناری را با position: sticky و inset-block-start در بالای ویوپورت نگه دارید تا هنگام اسکرول محتوا همراه کاربر بماند.',
            'کارت‌های آماری را با Grid خودتنظیم بچینید و برای متن‌های بلند min-width: 0 و overflow-wrap: anywhere در نظر بگیرید.',
            'اعلان شناور را با position: fixed، فاصله از پایین و z-index بالاتر از بقیه عناصر قرار دهید و در موبایل عرض آن را محدود کنید.',
            'با استفاده از رنگ‌های نیمه‌شفاف و پس‌زمینه‌های روشن، سلسله‌مراتب بصری و خوانایی را حفظ کنید و در Media Query چیدمان را برای صفحه‌های کوچک ساده کنید.'
        ],
        code: {
            caption: 'استایل داشبورد واکنش‌گرا',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    line-height: 1.7;
    color: #1f2937;
    background-color: #f1f5f9;
}

.dashboard {
    display: grid;
    grid-template-columns: 240px minmax(0, 1fr);
    gap: 20px;
    width: min(100% - 32px, 1180px);
    margin-inline: auto;
    padding-block: 24px;
}

.sidebar {
    position: sticky;
    top: 20px;
    align-self: start;
    padding: 20px;
    border-radius: 16px;
    background-color: #0f172a;
    color: #e2e8f0;
}

.sidebar nav {
    display: grid;
    gap: 6px;
    margin-top: 16px;
}

.sidebar a {
    display: block;
    padding: 8px 10px;
    border-radius: 8px;
    color: inherit;
    text-decoration: none;
}

.sidebar a:hover,
.sidebar a:focus-visible {
    background-color: rgb(255 255 255 / 10%);
    outline: none;
}

.main {
    min-width: 0;
    display: grid;
    gap: 20px;
}

.topbar {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 12px;
    background-color: rgb(255 255 255 / 90%);
    backdrop-filter: blur(8px);
}

.stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(180px, 100%), 1fr));
    gap: 16px;
}

.stat {
    padding: 20px;
    border-radius: 14px;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
}

.stat strong {
    display: block;
    font-size: 1.7rem;
    color: #1d4ed8;
}

.activity {
    padding: 20px;
    border-radius: 14px;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    max-height: 320px;
    overflow-y: auto;
}

.toast {
    position: fixed;
    inset-block-end: 20px;
    inset-inline-end: 20px;
    z-index: 100;
    max-width: min(320px, calc(100% - 40px));
    padding: 12px 16px;
    border-radius: 12px;
    background-color: #0f172a;
    color: #ffffff;
    box-shadow: 0 16px 36px rgb(15 23 42 / 28%);
}

@media (max-width: 760px) {
    .dashboard {
        grid-template-columns: 1fr;
    }

    .sidebar {
        position: static;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="dashboard">
    <aside class="sidebar">
        <strong>پنل مدیریت</strong>
        <nav aria-label="منوی داشبورد">
            <a href="#">نمای کلی</a>
            <a href="#">سفارش‌ها</a>
            <a href="#">گزارش‌ها</a>
        </nav>
    </aside>

    <main class="main">
        <header class="topbar">
            <h1>نمای کلی</h1>
            <input type="search" placeholder="جستجو...">
        </header>

        <section class="stats">
            <article class="stat"><strong>۱۲۴</strong>سفارش جدید</article>
            <article class="stat"><strong>۸۷٪</strong>رضایت مشتری</article>
            <article class="stat"><strong>۴۵</strong>تیکت باز</article>
        </section>

        <section class="activity">
            <h2>فعالیت‌های اخیر</h2>
            <p>فهرست فعالیت‌ها با اسکرول داخلی نمایش داده می‌شود.</p>
        </section>
    </main>
</div>

<div class="toast" role="status">تغییرات ذخیره شد.</div>`
        },
        tip: 'در Grid اگر یک ستون محتوایی منوی کناری را کنار می‌زند، به جای 1fr از minmax(0, 1fr) استفاده کنید و روی فرزندها min-width: 0 بگذارید؛ همچنین sticky تنها وقتی کار می‌کند که والد ارتفاع کافی داشته باشد.'
    }
);
