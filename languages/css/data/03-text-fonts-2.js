COURSE_LESSONS.push(
    {
        id: 'css-links',
        num: '20',
        title: 'CSS Links',
        group: 'CSS Text and Fonts',
        summary: 'لینک‌ها یکی از تعاملی‌ترین عناصر هر صفحه هستند و CSS می‌تواند ظاهر آن‌ها را در حالت‌های مختلف مثل بازدیدشده، hover و فوکوس تغییر دهد. استایل‌دهی واضح لینک‌ها به کاربر کمک می‌کند قابل کلیک بودن آن‌ها را تشخیص دهد.',
        points: [
            'حالت‌های لینک با شبه‌کلاس‌هایی مثل a:link، a:visited، a:hover و a:active کنترل می‌شوند؛ ترتیب رایج LVHA است.',
            'اگر hover را قبل از visited بنویسید، برخی حالت‌ها به‌درستی اعمال نمی‌شوند؛ همین‌طور focus-visible باید دیده شود و آن را حذف نکنید.',
            'زیرخط لینک به کاربر کمک می‌کند آن را از متن عادی تشخیص دهد؛ اگر آن را حذف می‌کنید، باید با رنگ، وزن یا زمینه این تمایز را حفظ کنید.',
            'برای لینک‌های داخل پاراگراف می‌توان از text-underline-offset برای فاصله بهتر زیرخط استفاده کرد.',
            'لینک‌ها باید سطح لمسی کافی داشته باشند؛ برای لینک‌های ناوبری padding یا min-height مناسب تعیین کنید.'
        ],
        table: {
            headers: ['شبه‌کلاس', 'معنا', 'نکته'],
            rows: [
                [':link', 'لینک بازدید نشده', 'حالت پیش‌فرض'],
                [':visited', 'لینک بازدیدشده', 'محدودیت رنگ‌های امنیتی'],
                [':hover', 'نشانگر روی لینک', 'فقط برای دستگاه‌های دارای نشانگر'],
                [':focus-visible', 'فوکوس با کیبورد', 'نباید حذف شود'],
                [':active', 'لحظه کلیک', 'تنظیمات کوتاه']
            ]
        },
        code: {
            caption: 'استایل‌دهی کامل لینک متنی و لینک دکمه‌ای',
            lang: 'css',
            source: `.content a {
    color: #1d4ed8;
    text-decoration: underline;
    text-underline-offset: 3px;
}

.content a:visited {
    color: #6d28d9;
}

.content a:hover {
    color: #1e40af;
    text-decoration-thickness: 2px;
}

.content a:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
    border-radius: 4px;
}

.btn-link {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    padding: 0 16px;
    border-radius: 8px;
    background-color: #2563eb;
    color: #ffffff;
    text-decoration: none;
}

.btn-link:hover {
    background-color: #1d4ed8;
}

.btn-link:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p class="content">
    برای مشاهده مستندات <a href="/docs">صفحه راهنما</a> را باز کنید.
</p>
<a class="btn-link" href="/start">شروع یادگیری</a>`
        },
        tip: 'اگر outline پیش‌فرض را حذف می‌کنید، حتماً یک استایل focus-visible جایگزین بگذارید؛ کاربران کیبورد باید ببینند کدام لینک انتخاب شده است.'
    },
    {
        id: 'css-lists',
        num: '21',
        title: 'CSS Lists',
        group: 'CSS Text and Fonts',
        summary: 'CSS ظاهر فهرست‌های مرتب و نامرتب را کنترل می‌کند: نوع نشانگر، محل قرارگیری و تصویر نشانگر. با حذف استایل پیش‌فرض و بازسازی آن می‌توان منوهای ناوبری و فهرست‌های سفارشی ساخت.',
        points: [
            'list-style-type نوع نشانگر را تعیین می‌کند؛ مقادیر رایج include disc، circle، square، decimal، lower-alpha و none هستند.',
            'list-style-image می‌تواند تصویر دلخواهی به‌جای نشانگر قرار دهد، اما ::marker و SVG معمولاً کنترل بهتری می‌دهند.',
            'list-style-position مشخص می‌کند نشانگر بیرون یا داخل جعبه محتوا قرار گیرد؛ مقدار outside رایج‌تر است.',
            'فهرست‌ها به‌صورت پیش‌فرض padding-inline-start و margin دارند؛ برای منوهای ناوبری آن‌ها را ریست کنید و list-style: none بگذارید.',
            'در فهرست‌های سفارشی می‌توانید li را به display: flex تغییر دهید تا نشانگر و محتوا در یک ردیف تراز شوند و فاصله‌بندی با gap کنترل شود.'
        ],
        code: {
            caption: 'فهرست سفارشی و منوی بدون نشانگر',
            lang: 'css',
            source: `.features {
    padding-inline-start: 1.25rem;
    list-style-type: square;
    color: #334155;
    line-height: 2;
}

.features li::marker {
    color: #2563eb;
}

.steps {
    counter-reset: step;
    list-style: none;
    padding: 0;
    display: grid;
    gap: 12px;
}

.steps li {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    counter-increment: step;
}

.steps li::before {
    content: counter(step);
    width: 28px;
    height: 28px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background-color: #dbeafe;
    color: #1d4ed8;
    font-weight: bold;
}

.nav-list {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    gap: 16px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<ul class="features">
    <li>چیدمان واکنش‌گرا</li>
    <li>پشتیبانی از RTL</li>
</ul>

<ol class="steps">
    <li>عنوان را بنویسید</li>
    <li>استایل را اضافه کنید</li>
</ol>`
        },
        tip: 'برای حذف نشانگر پیش‌فرض و گلوله‌های کناری منو، هم list-style: none لازم است و هم padding و margin را ریست کنید؛ در غیر این صورت فضای خالی باقی می‌ماند.'
    },
    {
        id: 'css-list-markers',
        num: '21.1',
        title: 'List Markers and Position',
        group: 'CSS Text and Fonts',
        parent: 'css-lists',
        summary: 'نشانگرهای فهرست را می‌توان دقیق‌تر از حالت پیش‌فرض کنترل کرد. شبه‌عنصر ::marker رنگ و فونت نشانگر را تغییر می‌دهد و list-style-position جای آن را نسبت به متن مشخص می‌کند.',
        points: [
            'list-style-position: outside نشانگر را بیرون جعبه محتوا قرار می‌دهد و متن در خط‌های بعدی زیر خودش تراز می‌شود.',
            'با list-style-position: inside نشانگر داخل جعبه می‌آید و در صورت چندخطی شدن، خطوط بعدی زیر نشانگر شروع می‌شوند.',
            'شبه‌عنصر ::marker امکان تغییر color، font-size و font-weight نشانگر را بدون تغییر متن می‌دهد.',
            'برای نشانگرهای تصویری یا کاملاً سفارشی، list-style: none را روی li بگذارید و با ::before محتوای دلخواه بسازید.',
            'اگر نشانگر در حالت outside بریده شد، احتمالاً padding یا overflow والد کم است؛ یا padding را افزایش دهید یا از inside استفاده کنید.'
        ],
        code: {
            caption: 'کنترل نشانگر با ::marker و ::before',
            lang: 'css',
            source: `.outside {
    list-style-position: outside;
    padding-inline-start: 24px;
}

.inside {
    list-style-position: inside;
}

.check-list {
    list-style: none;
    padding: 0;
}

.check-list li {
    position: relative;
    padding-inline-start: 28px;
    margin-block: 8px;
}

.check-list li::before {
    content: "✓";
    position: absolute;
    inset-inline-start: 0;
    color: #16a34a;
    font-weight: bold;
}

.blue-markers li::marker {
    color: #2563eb;
    font-size: 1.1em;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<ul class="blue-markers outside">
    <li>نشانگر آبی رنگ بیرون جعبه</li>
    <li>خط دوم متن زیر خط اول تراز می‌شود</li>
</ul>

<ul class="check-list">
    <li>نشانگر کاملاً سفارشی</li>
    <li>کنترل کامل با CSS</li>
</ul>`
        },
        tip: 'پشتیبانی ::marker در مرورگرهای مدرن خوب است، اما اگر به ویژگی‌های بیشتری نیاز دارید (مثل پس‌زمینه یا حاشیه دور نشانگر) از ::before روی li استفاده کنید.'
    },
    {
        id: 'css-project-4',
        num: '21.2',
        title: 'CSS Project IV',
        group: 'CSS Text and Fonts',
        summary: 'در این پروژه یک صفحه گزارش فروش می‌سازیم که فهرست ویژگی‌ها، لینک‌های دانلود و جدول داده‌ها را ترکیب می‌کند. هدف تمرین استایل‌دهی لینک‌ها، فهرست‌های سفارشی و جدول خوانا در کنار هم است.',
        points: [
            'لینک‌های داخل محتوا باید رنگ قابل تشخیص، underline خوانا و حالت focus-visible واضح داشته باشند؛ دکمه‌های دانلود را مثل دکمه استایل دهید.',
            'برای فهرست ویژگی‌ها list-style: none را ریست کنید و با ::before یا flex نشانگر سفارشی بسازید تا فاصله و تراز یکدست شود.',
            'جدول داده‌ها را با border-collapse: collapse، padding کافی در سلول و پس‌زمینه ملایم برای سرستون و ردیف‌های زوج خوانا کنید.',
            'اعداد و مبالغ را در جدول با text-align: end تراز کنید و ستون‌های عددی را با font-variant-numeric: tabular-nums هم‌عرض نگه دارید.',
            'جدول را داخل wrapper با overflow-x: auto قرار دهید تا در صفحه‌های کوچک کل صفحه اسکرول افقی نگیرد.'
        ],
        code: {
            caption: 'استایل صفحه گزارش با فهرست، لینک و جدول',
            lang: 'css',
            source: `.report {
    max-width: 860px;
    margin-inline: auto;
    padding: 24px;
    font-family: Tahoma, sans-serif;
    color: #1f2937;
    line-height: 1.8;
}

.download {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 16px;
    border-radius: 10px;
    background-color: #2563eb;
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
}

.download:hover {
    background-color: #1d4ed8;
}

.download:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.features {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 8px;
}

.features li {
    display: flex;
    align-items: center;
    gap: 10px;
}

.features li::before {
    content: "✓";
    color: #16a34a;
    font-weight: 700;
}

.table-wrap {
    overflow-x: auto;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
}

.sales {
    width: 100%;
    min-width: 520px;
    border-collapse: collapse;
    background-color: #ffffff;
}

.sales th,
.sales td {
    padding: 12px 16px;
    border-bottom: 1px solid #e2e8f0;
    text-align: start;
}

.sales th {
    background-color: #f1f5f9;
    font-weight: 700;
}

.sales tbody tr:nth-child(even) {
    background-color: #f8fafc;
}

.sales td:last-child,
.sales th:last-child {
    text-align: end;
    font-variant-numeric: tabular-nums;
}

.sales tbody tr:hover {
    background-color: #eff6ff;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<main class="report">
    <h1>گزارش فروش ماهانه</h1>
    <ul class="features">
        <li>فروش کل: ۱۲٬۴۵۰٬۰۰۰ تومان</li>
        <li>تعداد سفارش: ۳۴۰</li>
    </ul>

    <a class="download" href="/files/report.pdf">دانلود گزارش PDF</a>

    <div class="table-wrap">
        <table class="sales">
            <caption>فروش بر اساس محصول</caption>
            <thead>
                <tr>
                    <th scope="col">محصول</th>
                    <th scope="col">تعداد</th>
                    <th scope="col">مبلغ</th>
                </tr>
            </thead>
            <tbody>
                <tr><td>دفتر</td><td>۱۲۰</td><td>۴٬۲۰۰٬۰۰۰</td></tr>
                <tr><td>خودکار</td><td>۲۲۰</td><td>۲٬۸۵۰٬۰۰۰</td></tr>
            </tbody>
        </table>
    </div>
</main>`
        },
        tip: 'در جدول‌های داده‌ای همیشه caption یا عنوان واضح بگذارید و برای سلول‌های سرستون از th و scope استفاده کنید؛ این کار هم خوانایی و هم دسترس‌پذیری را بهتر می‌کند.'
    },
    {
        id: 'css-tables',
        num: '22',
        title: 'CSS Tables',
        group: 'CSS Text and Fonts',
        summary: 'جدول‌ها برای نمایش داده‌های ساختاریافته استفاده می‌شوند و CSS ظاهر آن‌ها را کنترل می‌کند: فاصله سلول‌ها، کادر، ترازبندی و رنگ ردیف‌ها. یک جدول خوب خوانا، کم‌حاشیه و در صفحه‌های کوچک قابل مشاهده است.',
        points: [
            'border-collapse: collapse کادرهای مجاور سلول‌ها را ادغام می‌کند و ظاهر یکدست‌تری می‌سازد؛ در حالت separate با border-spacing فاصله بین سلول‌ها کنترل می‌شود.',
            'padding سلول‌ها خوانایی را تعیین می‌کند و برای جدول‌های داده‌ای مقدار عمودی و افقی مناسب بهتر از سلول‌های فشرده است.',
            'width: 100% جدول را در عرض والد پخش می‌کند؛ table-layout: fixed می‌تواند توزیع ستون‌ها را قابل پیش‌بینی‌تر کند.',
            'رنگ پس‌زمینه ردیف‌های زوج یا hover به ردیابی چشم در جدول‌های طولانی کمک می‌کند.',
            'برای جلوگیری از سرریز جدول‌های عریض در موبایل، آن را در یک wrapper با overflow-x: auto قرار دهید نه اینکه کل صفحه اسکرول افقی بگیرد.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'کاربرد'],
            rows: [
                ['border-collapse', 'border-collapse: collapse;', 'ادغام کادرها'],
                ['border-spacing', 'border-spacing: 8px;', 'فاصله سلول‌ها در حالت separate'],
                ['text-align', 'text-align: start;', 'تراز محتوای سلول'],
                ['vertical-align', 'vertical-align: middle;', 'تراز عمودی سلول'],
                ['table-layout', 'table-layout: fixed;', 'عرض ستون‌های ثابت']
            ]
        },
        code: {
            caption: 'جدول داده‌ای خوانا و واکنش‌گرا',
            lang: 'css',
            source: `.table-wrap {
    width: 100%;
    overflow-x: auto;
}

.data-table {
    width: 100%;
    min-width: 560px;
    border-collapse: collapse;
    background-color: #ffffff;
    font-size: 0.95rem;
}

.data-table th,
.data-table td {
    padding: 12px 16px;
    text-align: start;
    border-bottom: 1px solid #e2e8f0;
}

.data-table th {
    background-color: #f8fafc;
    color: #334155;
    font-weight: 700;
    white-space: nowrap;
}

.data-table tbody tr:nth-child(even) {
    background-color: #f9fafb;
}

.data-table tbody tr:hover {
    background-color: #eff6ff;
}

.data-table caption {
    padding-bottom: 8px;
    text-align: start;
    color: #64748b;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="table-wrap">
    <table class="data-table">
        <caption>نمرات دانشجویان</caption>
        <thead>
            <tr><th>نام</th><th>درس</th><th>نمره</th></tr>
        </thead>
        <tbody>
            <tr><td>سارا</td><td>ریاضی</td><td>19</td></tr>
            <tr><td>امیر</td><td>ریاضی</td><td>17</td></tr>
        </tbody>
    </table>
</div>`
        },
        tip: 'از جدول فقط برای داده‌های واقعاً جدولی استفاده کنید، نه برای چیدمان کل صفحه؛ برای چیدمان از CSS Grid و Flexbox استفاده کنید.'
    },
    {
        id: 'css-table-borders',
        num: '22.1',
        title: 'Table Borders and Collapse',
        group: 'CSS Text and Fonts',
        parent: 'css-tables',
        summary: 'کادرهای جدول رفتار ویژه‌ای دارند چون سلول‌ها کنار هم قرار می‌گیرند. با border-collapse و border-spacing می‌توانید انتخاب کنید که کادرها ادغام شوند یا بین سلول‌ها فاصله باقی بماند.',
        points: [
            'در مقدار پیش‌فرض border-collapse: separate، هر سلول کادر جداگانه دارد و بین آن‌ها فاصله border-spacing دیده می‌شود.',
            'با border-collapse: collapse کادرهای مجاور به یک خط تبدیل می‌شوند و عرض جدول را دقیق‌تر و ظاهر آن را تمیزتر می‌کند.',
            'وقتی کادرها ادغام می‌شوند، تعارض کادر سلول‌های مجاور با قوانین اولویت border-collapse حل می‌شود؛ برای کنترل ساده، کادر را فقط به سلول‌ها بدهید.',
            'ویژگی empty-cells در حالت separate تعیین می‌کند کادر و پس‌زمینه سلول خالی نمایش داده شود یا نه.',
            'برای جدول‌های بدون کادر عمودی، کافی است فقط border-bottom یا border-top به سلول‌ها بدهید؛ این الگو در رابط‌های مدرن رایج است.'
        ],
        table: {
            headers: ['مقدار', 'نتیجه', 'کجا استفاده شود'],
            rows: [
                ['border-collapse: collapse', 'کادرهای مجاور یکی می‌شوند', 'جدول‌های داده‌ای مدرن'],
                ['border-collapse: separate', 'هر سلول کادر جدا دارد', 'جدول‌های کارتی با فاصله'],
                ['border-spacing: 8px', 'فاصله بین سلول‌ها', 'فقط در حالت separate'],
                ['empty-cells: hide', 'پنهان کردن سلول خالی', 'جدول‌های تنک']
            ]
        },
        code: {
            caption: 'تفاوت collapse و separate',
            lang: 'css',
            source: `.collapsed {
    border-collapse: collapse;
}

.collapsed th,
.collapsed td {
    border: 1px solid #cbd5e1;
    padding: 10px;
}

.separated {
    border-collapse: separate;
    border-spacing: 6px;
}

.separated th,
.separated td {
    border: 1px solid #cbd5e1;
    padding: 10px;
    border-radius: 8px;
}

.lines-only {
    border-collapse: collapse;
}

.lines-only th,
.lines-only td {
    border: none;
    border-bottom: 1px solid #e2e8f0;
    padding: 10px 12px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<table class="collapsed">
    <tr><th>کالا</th><th>قیمت</th></tr>
    <tr><td>دفتر</td><td>۵۰٬۰۰۰</td></tr>
</table>

<table class="lines-only">
    <tr><th>کالا</th><th>موجودی</th></tr>
    <tr><td>دفتر</td><td>۱۲</td></tr>
</table>`
        },
        tip: 'اگر border-radius روی سلول‌ها اعمال نمی‌شود، احتمالاً border-collapse: collapse فعال است؛ در حالت collapse گوشه‌های گرد سلول‌ها نمایش داده نمی‌شوند.'
    },
    {
        id: 'css-table-size-alignment',
        num: '22.2',
        title: 'Table Size and Alignment',
        group: 'CSS Text and Fonts',
        parent: 'css-tables',
        summary: 'کنترل عرض و ارتفاع جدول و تراز محتوای سلول‌ها، جدول را خوانا و قابل پیش‌بینی می‌کند. با width، table-layout و ویژگی‌های تراز می‌توان جدول را در کانتینر جا داد و ستون‌ها را سازمان داد.',
        points: [
            'width: 100% جدول را تا عرض والد پهن می‌کند و max-width یا حداقل عرض با min-width از فشرده شدن بیش از حد جلوگیری می‌کند.',
            'table-layout: fixed عرض ستون‌ها را بر اساس ردیف اول یا width تعیین‌شده ثابت می‌کند و کمک می‌کند عرض جدول در محتوای بلند تغییر نکند.',
            'text-align محتوای سلول را افقی تراز می‌کند: start/end برای متن و اعداد، center برای سرستون‌های کوتاه یا داده‌های متقارن.',
            'vertical-align تراز عمودی سلول‌ها را تعیین می‌کند: middle، top و bottom؛ برای ردیف‌های بلند معمولاً top یا middle مناسب‌تر است.',
            'caption-side محل عنوان جدول را مشخص می‌کند و caption خودش به‌صورت پیش‌فرض وسط‌چین است؛ برای تراز آن می‌توانید text-align بدهید.'
        ],
        code: {
            caption: 'جدول با عرض ثابت و ترازهای مختلف سلول',
            lang: 'css',
            source: `.scores {
    width: 100%;
    max-width: 720px;
    border-collapse: collapse;
    table-layout: fixed;
    font-size: 0.95rem;
}

.scores caption {
    caption-side: top;
    text-align: start;
    padding-bottom: 10px;
    font-weight: 700;
    color: #334155;
}

.scores th,
.scores td {
    padding: 12px 14px;
    border: 1px solid #e2e8f0;
    overflow-wrap: anywhere;
}

.scores th {
    text-align: center;
    background-color: #f1f5f9;
}

.scores td:first-child {
    text-align: start;
    font-weight: 600;
}

.scores td:not(:first-child) {
    text-align: center;
    font-variant-numeric: tabular-nums;
}

.scores td:nth-child(2) {
    vertical-align: middle;
}

.scores td:last-child {
    width: 30%;
    vertical-align: top;
}

@media (max-width: 520px) {
    .scores {
        display: block;
        overflow-x: auto;
        min-width: 0;
    }

    .scores thead,
    .scores tbody,
    .scores tr {
        display: table;
        width: 100%;
        table-layout: fixed;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<table class="scores">
    <caption>نمرات تیم</caption>
    <thead>
        <tr>
            <th scope="col">نام</th>
            <th scope="col">نمره</th>
            <th scope="col">توضیح</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>سارا احمدی</td>
            <td>۹۸</td>
            <td>بهترین عملکرد فصل</td>
        </tr>
    </tbody>
</table>`
        },
        tip: 'جدول‌ها برای نمایش داده‌اند نه چیدمان صفحه؛ اگر از جدول برای چیدمان استفاده می‌کنید، در طراحی امروزی آن را با Grid یا Flexbox جایگزین کنید و جدول را به کاربرد داده‌ای محدود نگه دارید.'
    },
    {
        id: 'css-table-styling',
        num: '22.3',
        title: 'Table Styling',
        group: 'CSS Text and Fonts',
        parent: 'css-tables',
        summary: 'استایل‌دهی جدول شامل رنگ سرستون، ردیف‌های زوج و فرد، حالت hover، کادر و فاصله سلول‌ها است. یک جدول آراسته اما ساده به کاربر کمک می‌کند ردیف‌ها و ستون‌ها را سریع‌تر دنبال کند.',
        points: [
            'برای جدول‌های مدرن، border-bottom نازک و حذف کادرهای عمودی معمولاً ظاهر تمیزتری می‌سازد؛ border-collapse: collapse پایه آن است.',
            'پس‌زمینه ردیف‌های زوج و اثر :hover روی ردیف به ردیابی چشم در جدول‌های طولانی کمک می‌کند.',
            'می‌توان با :focus-within روی ردیف یا لینک‌های داخل سلول، دسترس‌پذیری کیبورد را برجسته کرد؛ فقط رنگ را تنها نشانه انتخاب نکنید.',
            'برای سلول‌های خلاصه مثل جمع کل، از tfoot با font-weight و border-top قوی‌تر استفاده کنید.',
            'از جدول‌های سفارشی با کانتینر گرد و سایه استفاده کنید اما overflow: hidden را وقتی جدول باید اسکرول شود با احتیاط به کار ببرید.'
        ],
        code: {
            caption: 'جدول مدرن با ردیف‌های راهنما و حالت hover',
            lang: 'css',
            source: `.orders-wrapper {
    overflow-x: auto;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.orders {
    width: 100%;
    min-width: 600px;
    border-collapse: collapse;
}

.orders th,
.orders td {
    padding: 12px 16px;
    border-bottom: 1px solid #e2e8f0;
    text-align: start;
}

.orders thead th {
    background-color: #0f172a;
    color: #ffffff;
    font-weight: 600;
    border-bottom: none;
}

.orders tbody tr:nth-child(even) {
    background-color: #f8fafc;
}

.orders tbody tr:hover {
    background-color: #eff6ff;
}

.orders tbody tr:focus-within {
    outline: 2px solid #93c5fd;
    outline-offset: -2px;
}

.orders tfoot td {
    border-top: 2px solid #cbd5e1;
    border-bottom: none;
    background-color: #f1f5f9;
    font-weight: 700;
}

.status {
    display: inline-block;
    padding: 2px 10px;
    border-radius: 999px;
    background-color: #dcfce7;
    color: #166534;
    font-size: 0.8rem;
    font-weight: 700;
}

.status.pending {
    background-color: #fef3c7;
    color: #92400e;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="orders-wrapper">
    <table class="orders">
        <thead>
            <tr>
                <th scope="col">سفارش</th>
                <th scope="col">مشتری</th>
                <th scope="col">وضعیت</th>
                <th scope="col">مبلغ</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><a href="/orders/1042">۱۰۴۲</a></td>
                <td>سارا احمدی</td>
                <td><span class="status">ارسال شده</span></td>
                <td>۳۵۰٬۰۰۰</td>
            </tr>
            <tr>
                <td><a href="/orders/1043">۱۰۴۳</a></td>
                <td>علی رضایی</td>
                <td><span class="status pending">در انتظار</span></td>
                <td>۱۲۰٬۰۰۰</td>
            </tr>
        </tbody>
        <tfoot>
            <tr>
                <td colspan="3">جمع کل</td>
                <td>۴۷۰٬۰۰۰</td>
            </tr>
        </tfoot>
    </table>
</div>`
        },
        tip: 'برای جدول‌های داده‌ای بزرگ، به جای استفاده از رنگ‌های زیاد، فقط یک رنگ تأکیدی برای وضعیت‌های مهم و بقیه را خنثی نگه دارید؛ کنتراست متن روی پس‌زمینه‌های رنگی را هم بررسی کنید.'
    },
    {
        id: 'css-table-responsive',
        num: '22.4',
        title: 'Responsive Tables',
        group: 'CSS Text and Fonts',
        parent: 'css-tables',
        summary: 'جدول‌های عریض در صفحه‌های کوچک به‌راحتی صفحه را می‌شکنند. دو راه اصلی برای واکنش‌گرا کردن جدول وجود دارد: اسکرول افقی داخل یک wrapper یا تبدیل ردیف‌ها به کارت با داده‌نمای برچسب‌دار.',
        points: [
            'ساده‌ترین و امن‌ترین راه، قرار دادن جدول در کانتینر با overflow-x: auto و تعیین min-width برای جدول است تا ستون‌ها خوانا بمانند و کل صفحه اسکرول نخورد.',
            'برای نشان دادن وجود اسکرول، می‌توان پس‌زمینه گرادیانی ملایم در لبه کانتینر یا متن راهنمای کوتاه اضافه کرد.',
            'در روش کارتی، با Media Query و فرمت data-label روی td، می‌توان هر سلول را به‌صورت ردیف «برچسب: مقدار» و کنار هم نمایش داد.',
            'برای تبدیل جدول به کارت، عناصر table، thead، tbody و tr را به display: block تغییر دهید و سرستون را پنهان کنید؛ td::before با content: attr(data-label) برچسب را می‌سازد.',
            'هدر جدول را برای صفحه‌خوان‌ها پنهان نکنید اگر معنای ستون از دست می‌رود؛ در روش کارتی، برچسب‌های قابل مشاهده و معنایی را حفظ کنید و از جدول‌های خیلی عریض با ستون‌های زیاد پرهیز کنید.'
        ],
        code: {
            caption: 'جدول با اسکرول افقی و نسخه کارتی در موبایل',
            lang: 'css',
            source: `.responsive-wrap {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
}

.responsive-table {
    width: 100%;
    min-width: 640px;
    border-collapse: collapse;
    background-color: #ffffff;
}

.responsive-table th,
.responsive-table td {
    padding: 12px 14px;
    border-bottom: 1px solid #e2e8f0;
    text-align: start;
}

@media (max-width: 620px) {
    .responsive-wrap {
        overflow-x: visible;
    }

    .responsive-table {
        min-width: 0;
        border-collapse: separate;
        border-spacing: 0;
        background-color: transparent;
    }

    .responsive-table thead {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
    }

    .responsive-table,
    .responsive-table tbody,
    .responsive-table tr,
    .responsive-table td {
        display: block;
        width: 100%;
    }

    .responsive-table tr {
        margin-bottom: 12px;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        background-color: #ffffff;
        overflow: hidden;
    }

    .responsive-table td {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        border-bottom: 1px solid #f1f5f9;
    }

    .responsive-table td:last-child {
        border-bottom: none;
    }

    .responsive-table td::before {
        content: attr(data-label);
        font-weight: 700;
        color: #475569;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML با data-label',
            lang: 'html',
            source: `<div class="responsive-wrap">
    <table class="responsive-table">
        <thead>
            <tr>
                <th scope="col">محصول</th>
                <th scope="col">تعداد</th>
                <th scope="col">مبلغ</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td data-label="محصول">دفتر</td>
                <td data-label="تعداد">۱۲۰</td>
                <td data-label="مبلغ">۴٬۲۰۰٬۰۰۰</td>
            </tr>
            <tr>
                <td data-label="محصول">خودکار</td>
                <td data-label="تعداد">۲۲۰</td>
                <td data-label="مبلغ">۲٬۸۵۰٬۰۰۰</td>
            </tr>
        </tbody>
    </table>
</div>`
        },
        tip: 'روش اسکرول افقی برای جدول‌های داده‌ای با ستون‌های زیاد معمولاً بهتر از تبدیل به کارت است، چون مقایسه ردیف‌ها را حفظ می‌کند؛ در روش کارتی حتماً data-label را برای همه سلول‌های داده پر کنید.'
    }
);
