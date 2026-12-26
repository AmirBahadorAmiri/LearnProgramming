COURSE_LESSONS.push(
    {
        id: 'css-buttons',
        num: '59',
        title: 'CSS Buttons',
        group: 'CSS Advanced',
        summary: 'دکمه‌ها مهم‌ترین عناصر تعاملی فرم‌ها و رابط‌ها هستند. استایل‌دهی خوب دکمه یعنی ظاهر یکدست، سطح لمسی کافی، حالت‌های hover، focus و disabled واضح و خوانایی مناسب متن در همه اندازه‌ها.',
        points: [
            'ظاهر پیش‌فرض دکمه‌های مرورگر متفاوت است؛ با border، padding، background-color، font: inherit و cursor: pointer ظاهر آن را یکدست کنید.',
            'اندازه دکمه باید حداقل سطح لمسی راحت (حدود 44 پیکسل ارتفاع) داشته باشد؛ padding بهتر از height ثابت است چون با بزرگ شدن متن هم کار می‌کند.',
            'برای حالت‌های تعاملی، :hover را ملایم و :focus-visible را واضح تعریف کنید؛ حذف outline بدون جایگزین، دسترس‌پذیری کیبورد را از بین می‌برد.',
            'دکمه غیرفعال با :disabled و تغییر opacity یا رنگ پس‌زمینه مشخص شود و cursor: not-allowed بگیرد تا کاربر بفهمد قابل کلیک نیست.',
            'برای دکمه‌های آیکونی، اندازه قابل کلیک را حفظ کنید و با aria-label یا متن پنهان معنای دکمه را برای صفحه‌خوان مشخص کنید.'
        ],
        table: {
            headers: ['نوع دکمه', 'ویژگی‌ها', 'کاربرد'],
            rows: [
                ['اصلی', 'پس‌زمینه رنگی، متن سفید', 'اقدام اصلی فرم'],
                ['ثانویه', 'پس‌زمینه روشن یا کادر دار', 'اقدام فرعی'],
                ['خطر', 'رنگ قرمز', 'حذف یا اقدام برگشت‌ناپذیر'],
                ['آیکونی', 'عرض و ارتفاع برابر', 'نوار ابزار و کنترل‌ها'],
                ['غیرفعال', 'کاهش کنتراست، بدون hover', 'تا زمان پر شدن فرم']
            ]
        },
        code: {
            caption: 'دکمه اصلی، ثانویه، خطر و غیرفعال',
            lang: 'css',
            source: `.btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 18px;
    border: 1px solid transparent;
    border-radius: 10px;
    background-color: #2563eb;
    color: #ffffff;
    font: inherit;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.15s ease;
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

.btn-secondary {
    background-color: #ffffff;
    color: #1d4ed8;
    border-color: #bfdbfe;
}

.btn-secondary:hover {
    background-color: #eff6ff;
}

.btn-danger {
    background-color: #dc2626;
}

.btn-danger:hover {
    background-color: #b91c1c;
}

.btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
}

.btn-icon {
    width: 44px;
    height: 44px;
    padding: 0;
}

.btn-block {
    width: 100%;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<button class="btn" type="submit">ثبت سفارش</button>
<button class="btn btn-secondary" type="button">انصراف</button>
<button class="btn btn-danger" type="button">حذف</button>
<button class="btn" type="button" disabled>در انتظار تایید</button>

<button class="btn btn-icon" type="button" aria-label="بستن">
    <span aria-hidden="true">×</span>
</button>`
        },
        tip: 'اگر دکمه را از طریق تگ a می‌سازید، حتماً href بدهید و آن را مثل button استایل کنید؛ تگ a بدون href قابل فوکوس نیست و نقش دکمه را در دسترس‌پذیری درست ایفا نمی‌کند.'
    },
    {
        id: 'css-button-groups',
        num: '59.1',
        title: 'Button Groups',
        group: 'CSS Advanced',
        parent: 'css-buttons',
        summary: 'گروه دکمه‌ها مجموعه‌ای از دکمه‌های مرتبط را کنار هم و به‌صورت یکپارچه نمایش می‌دهد؛ مثل انتخابگر بازه زمانی یا ابزار ویرایش متن. با Flexbox و حذف گوشه‌های میانی می‌توان گروه را به هم چسباند و حالت فعال را مشخص کرد.',
        points: [
            'اساس کار قرار دادن دکمه‌ها در یک کانتینر با display: inline-flex است؛ gap را صفر کنید تا دکمه‌ها چسبیده باشند.',
            'برای نرمال کردن ضخامت کادرها در محل اتصال، به دکمه‌های بعدی margin-inline-start: -1px بدهید تا کادرهای تکراری روی هم بیفتند.',
            'گوشه‌های بیرونی را گرد و گوشه‌های داخلی را صاف کنید: دکمه اول گوشه ابتدایی و دکمه آخر گوشه انتهایی را نگه می‌دارد و بقیه radius صفر دارند.',
            'حالت انتخاب‌شده را با کلاس active یا aria-pressed و کنتراست واضح مشخص کنید؛ فقط تغییر رنگ ملایم برای تشخیص کافی نیست.',
            'در صفحه‌های کوچک اگر دکمه‌ها جا نمی‌شوند، با flex-wrap: wrap و فاصله کم آن‌ها را چندخطی کنید یا به یک select ساده تبدیل کنید و مطمئن شوید سطح لمسی هر دکمه کافی است.'
        ],
        code: {
            caption: 'گروه دکمه پیوسته با حالت فعال و حالت چندخطی در موبایل',
            lang: 'css',
            source: `.btn-group {
    display: inline-flex;
    flex-wrap: wrap;
}

.btn-group button,
.btn-group a {
    position: relative;
    min-height: 44px;
    padding: 10px 18px;
    border: 1px solid #cbd5e1;
    background-color: #ffffff;
    color: #334155;
    font: inherit;
    text-decoration: none;
    cursor: pointer;
}

.btn-group > :not(:first-child) {
    margin-inline-start: -1px;
    border-start-start-radius: 0;
    border-end-start-radius: 0;
    border-start-end-radius: 0;
    border-end-end-radius: 0;
}

.btn-group > :first-child {
    border-start-start-radius: 10px;
    border-end-start-radius: 10px;
}

.btn-group > :last-child {
    border-start-end-radius: 10px;
    border-end-end-radius: 10px;
}

.btn-group button:hover,
.btn-group a:hover {
    background-color: #f1f5f9;
}

.btn-group .active {
    z-index: 1;
    border-color: #2563eb;
    background-color: #2563eb;
    color: #ffffff;
    font-weight: 700;
}

.btn-group :focus-visible {
    z-index: 2;
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

@media (max-width: 560px) {
    .btn-group {
        display: flex;
        width: 100%;
    }

    .btn-group button,
    .btn-group a {
        flex: 1 1 auto;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="btn-group" role="group" aria-label="انتخاب بازه زمانی">
    <button class="active" type="button" aria-pressed="true">روز</button>
    <button type="button" aria-pressed="false">هفته</button>
    <button type="button" aria-pressed="false">ماه</button>
</div>`
        },
        tip: 'اگر از دکمه‌های واقعی button استفاده می‌کنید، margin منفی را فقط با border درست و z-index مناسب کنترل کنید؛ در غیر این صورت کادر دکمه‌های میانی ممکن است ناهموار دیده شود.'
    },
    {
        id: 'css-pagination',
        num: '60',
        title: 'CSS Pagination',
        group: 'CSS Advanced',
        summary: 'صفحه‌بندی به کاربر کمک می‌کند بین صفحه‌های نتایج، مقالات یا محصولات جابه‌جا شود. یک صفحه‌بندی خوب با فهرست معنایی، لینک‌های دارای سطح کلیک کافی، صفحه جاری مشخص و سازگاری با کیبورد ساخته می‌شود.',
        points: [
            'ساختار معنایی nav > ul > li > a است و صفحه جاری با aria-current="page" و کلاس فعال مشخص می‌شود.',
            'با Flexbox و gap لینک‌ها را کنار هم بچینید؛ هر لینک باید padding کافی و min-width مناسب برای لمس داشته باشد.',
            'صفحه فعلی نباید لینک باشد یا اگر لینک است، به شکلی واضح از بقیه متمایز شود؛ صفحه‌های غیرقابل استفاده را به صورت span یا دکمه غیرفعال نمایش دهید.',
            'برای تعداد صفحه‌های زیاد، از سه‌نقطه و صفحه‌های ابتدا و انتها استفاده کنید تا نوار شلوغ نشود.',
            'در صفحه‌های کوچک، نوار صفحه‌بندی را با flex-wrap یا اسکرول افقی مدیریت کنید تا از کادر بیرون نزند.'
        ],
        code: {
            caption: 'صفحه‌بندی با حالت فعال، غیرفعال و سازگار با موبایل',
            lang: 'css',
            source: `.pagination {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    margin: 24px 0;
    padding: 0;
    list-style: none;
}

.pagination a,
.pagination span {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 40px;
    min-height: 40px;
    padding: 0 12px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    color: #334155;
    text-decoration: none;
    background-color: #ffffff;
}

.pagination a:hover {
    background-color: #f1f5f9;
    border-color: #cbd5e1;
}

.pagination a:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.pagination .active {
    background-color: #2563eb;
    border-color: #2563eb;
    color: #ffffff;
    font-weight: 700;
}

.pagination .disabled {
    color: #94a3b8;
    background-color: #f8fafc;
    cursor: not-allowed;
}

.pagination .ellipsis {
    border-color: transparent;
    background-color: transparent;
    pointer-events: none;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<nav aria-label="صفحه‌بندی نتایج">
    <ul class="pagination">
        <li><span class="disabled">قبلی</span></li>
        <li><a class="active" aria-current="page" href="?page=1">1</a></li>
        <li><a href="?page=2">2</a></li>
        <li><a href="?page=3">3</a></li>
        <li><span class="ellipsis">…</span></li>
        <li><a href="?page=12">12</a></li>
        <li><a href="?page=2">بعدی</a></li>
    </ul>
</nav>`
        },
        tip: 'برای صفحه‌بندی عریض در موبایل، به جای کوچک کردن دکمه‌ها می‌توانید فهرست را در یک کانتینر با overflow-x: auto قرار دهید یا فقط شماره‌های اطراف صفحه فعلی را نمایش دهید.'
    },
    {
        id: 'css-multiple-columns',
        num: '61',
        title: 'CSS Multiple Columns',
        group: 'CSS Advanced',
        summary: 'چیدمان چندستونی CSS متن را مانند روزنامه یا مجله به چند ستون تقسیم می‌کند. مرورگر به‌طور خودکار شکست ستون‌ها را مدیریت می‌کند و برای متن‌های بلند، مقالات و فهرست‌های کوتاه مفید است.',
        points: [
            'column-count تعداد ستون‌ها را ثابت تعیین می‌کند و column-width حداقل عرض مطلوب هر ستون را؛ ترکیب آن‌ها می‌تواند تعداد ستون را خودکار انتخاب کند.',
            'کوتاه‌نویس columns: 260px 3 به معنی حداقل عرض 260px و حداکثر سه ستون است.',
            'column-gap فاصله بین ستون‌ها و column-rule خط جداکننده بین آن‌ها را تعیین می‌کند؛ خط جداکننده فضای چیدمان اشغال نمی‌کند.',
            'ویژگی break-inside: avoid از شکستن یک عنصر مثل تصویر یا کارت بین دو ستون جلوگیری می‌کند و column-span: all یک عنوان را روی همه ستون‌ها پهن می‌کند.',
            'در صفحه‌های کوچک ممکن است ستون‌ها بیش از حد باریک شوند؛ با Media Query تعداد ستون‌ها را یک کنید یا از minmax مرورگر کمک بگیرید.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'نقش'],
            rows: [
                ['column-count', 'column-count: 3', 'تعداد ستون‌ها'],
                ['column-width', 'column-width: 260px', 'عرض مطلوب هر ستون'],
                ['column-gap', 'column-gap: 32px', 'فاصله ستون‌ها'],
                ['column-rule', 'column-rule: 1px solid #cbd5e1', 'خط بین ستون‌ها'],
                ['column-span', 'column-span: all', 'پهن شدن روی همه ستون‌ها']
            ]
        },
        code: {
            caption: 'مقاله چندستونی با عنوان اصلی و جلوگیری از شکست کارت',
            lang: 'css',
            source: `.article {
    max-width: 980px;
    column-count: 3;
    column-width: 240px;
    column-gap: 32px;
    column-rule: 1px solid #e2e8f0;
    line-height: 1.9;
    text-align: justify;
}

.article h2 {
    column-span: all;
    margin-top: 0;
}

.article figure {
    margin: 16px 0;
    break-inside: avoid;
}

.article img {
    display: block;
    width: 100%;
    border-radius: 10px;
}

.article p {
    margin-top: 0;
    break-inside: avoid-column;
}

@media (max-width: 640px) {
    .article {
        column-count: 1;
        text-align: start;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="article">
    <h2>چیدمان روزنامه‌ای متن</h2>
    <p>پاراگراف اول مقاله که به‌طور خودکار در ستون‌ها تقسیم می‌شود.</p>
    <figure>
        <img src="photo.jpg" alt="تصویر داخل مقاله">
    </figure>
    <p>پاراگراف دوم با جلوگیری از شکست وسط کارت یا تصویر.</p>
</article>`
        },
        tip: 'ترکیب column-count و column-width باعث می‌شود مرورگر بر اساس فضای موجود تعداد ستون را کمتر کند؛ این ویژگی در طراحی واکنش‌گرا بسیار مفیدتر از تعیین ثابت تعداد ستون است.'
    },
    {
        id: 'css-user-interface',
        num: '62',
        title: 'CSS User Interface',
        group: 'CSS Advanced',
        summary: 'ویژگی‌های رابط کاربری CSS رفتار و ظاهر عناصر تعاملی را کنترل می‌کنند: تغییر اندازه، نشانگر ماوس، انتخاب متن، رنگ مکان‌نما، ظاهر پیش‌فرض کنترل‌ها و روان بودن اسکرول.',
        points: [
            'resize تعیین می‌کند کاربر بتواند اندازه textarea یا عناصر دیگر را تغییر دهد؛ ترکیب resize: vertical با max-width و min-height معمولاً بهترین تجربه را می‌دهد.',
            'cursor نوع نشانگر ماوس را تغییر می‌دهد؛ برای عناصر قابل کلیک pointer، برای متن قابل انتخاب text و برای موارد غیرقابل استفاده not-allowed مناسب است.',
            'user-select می‌تواند انتخاب متن را در بخش‌های رابط مثل دکمه‌ها یا منوها محدود کند، اما برای محتوای اصلی نباید انتخاب متن را غیرفعال کنید.',
            'استفاده از appearance: none ظاهر پیش‌فرض برخی کنترل‌ها مثل select را حذف می‌کند و باید ظاهر و فلش جایگزین را خودتان فراهم کنید.',
            'accent-color رنگ کنترل‌های بومی مثل checkbox، radio و range را تغییر می‌دهد و caret-color رنگ مکان‌نمای متن را تعیین می‌کند.'
        ],
        table: {
            headers: ['ویژگی', 'مقدار رایج', 'کاربرد'],
            rows: [
                ['cursor', 'pointer / default / not-allowed', 'نوع نشانگر'],
                ['user-select', 'none / text / all', 'کنترل انتخاب متن'],
                ['caret-color', 'رنگ', 'رنگ مکان‌نمای ورودی'],
                ['accent-color', 'رنگ', 'رنگ checkbox و radio'],
                ['resize', 'vertical / none', 'تغییر اندازه textarea'],
                ['pointer-events', 'none / auto', 'عبور کلیک از روی لایه']
            ]
        },
        code: {
            caption: 'بهبود کنترل‌های تعاملی و زمینه‌های کاربری',
            lang: 'css',
            source: `html {
    scroll-behavior: smooth;
}

textarea {
    width: 100%;
    min-height: 120px;
    max-height: 320px;
    padding: 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font: inherit;
    resize: vertical;
    caret-color: #2563eb;
}

input[type="checkbox"],
input[type="radio"],
input[type="range"] {
    accent-color: #2563eb;
}

input[type="search"] {
    appearance: none;
    padding: 10px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 999px;
    font: inherit;
}

.button-label {
    user-select: none;
}

.overlay {
    position: fixed;
    inset: 0;
    background-color: rgb(15 23 42 / 50%);
    pointer-events: none;
}

.disabled-control {
    cursor: not-allowed;
    opacity: 0.6;
}

@media (prefers-reduced-motion: reduce) {
    html {
        scroll-behavior: auto;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<textarea placeholder="توضیحات خود را بنویسید"></textarea>

<label><input type="checkbox" checked> دریافت خبرنامه</label>
<input type="range" min="0" max="100" value="40">

<button class="button-label" type="button">دکمه بدون انتخاب متن</button>`
        },
        tip: 'حذف کامل user-select در بدنه صفحه تجربه کپی کردن متن را خراب می‌کند؛ آن را فقط روی عناصر کنترلی مثل دکمه‌ها و برچسب‌ها محدود کنید.'
    },
    {
        id: 'css-variables',
        num: '63',
        title: 'CSS Variables',
        group: 'CSS Advanced',
        summary: 'متغیرهای CSS یا Custom Properties مقادیری هستند که با نام دلخواه تعریف می‌شوند و با تابع var() قابل استفاده مجدد هستند. آن‌ها رنگ‌ها، فاصله‌ها، فونت‌ها و هر مقدار دیگری را متمرکز می‌کنند و تغییر تم و ریسپانسیو را ساده می‌سازند.',
        points: [
            'متغیر با دو خط تیره تعریف می‌شود: --brand-color: #2563eb; و با var(--brand-color) خوانده می‌شود.',
            'متغیرهای سراسری معمولاً در :root تعریف می‌شوند تا در کل صفحه قابل دسترس باشند؛ اما هر عنصر می‌تواند متغیر محلی خودش را تعریف کند.',
            'متغیرها آبشاری و قابل ارث‌بری هستند؛ یعنی مقدار تعریف‌شده در والد به فرزندان ارث می‌رسد و می‌توان با Media Query یا کلاس، مقدار آن را در دامنه خاص تغییر داد.',
            'تابع var() آرگومان دوم به‌عنوان مقدار جایگزین می‌پذیرد: var(--text-color, #1f2937) و وقتی متغیر تعریف نشده باشد استفاده می‌شود.',
            'متغیرهای CSS برخلاف متغیرهای Sass در زمان اجرا در مرورگر محاسبه می‌شوند و با جاوااسکریپت هم قابل خواندن و تغییرند.'
        ],
        table: {
            headers: ['مفهوم', 'نمونه', 'نکته'],
            rows: [
                ['تعریف', '--space-4: 16px;', 'دو خط تیره الزامی است'],
                ['استفاده', 'padding: var(--space-4);', 'در هر ویژگی CSS'],
                ['مقدار جایگزین', 'var(--brand, #2563eb)', 'وقتی متغیر نیست'],
                ['دامنه', ':root / .card', 'ارث‌بری از والد'],
                ['تغییر با JS', 'setProperty("--brand", ...)', 'در زمان اجرا']
            ]
        },
        code: {
            caption: 'متغیرهای طراحی برای رنگ، فاصله و تم تیره',
            lang: 'css',
            source: `:root {
    --brand: #2563eb;
    --brand-dark: #1d4ed8;
    --bg: #f8fafc;
    --surface: #ffffff;
    --text: #0f172a;
    --muted: #64748b;
    --radius: 12px;
    --space: 1rem;
    --shadow: 0 8px 24px rgb(15 23 42 / 10%);
}

.dark-theme {
    --bg: #0f172a;
    --surface: #1e293b;
    --text: #f8fafc;
    --muted: #94a3b8;
    --shadow: 0 8px 24px rgb(0 0 0 / 35%);
}

body {
    margin: 0;
    background-color: var(--bg);
    color: var(--text);
    font-family: Tahoma, sans-serif;
}

.card {
    padding: calc(var(--space) * 1.5);
    border-radius: var(--radius);
    background-color: var(--surface);
    box-shadow: var(--shadow);
}

.btn {
    padding: 0.65rem 1.1rem;
    border: none;
    border-radius: var(--radius);
    background-color: var(--brand);
    color: #ffffff;
    cursor: pointer;
}

.btn:hover {
    background-color: var(--brand-dark);
}`
        },
        extra: {
            caption: 'ساختار HTML و تغییر متغیر با جاوااسکریپت',
            lang: 'html',
            source: `<body class="dark-theme">
    <article class="card">
        <h2>کارت با متغیرهای CSS</h2>
        <p>در تغییر تم، رنگ‌ها از یک محل عوض می‌شوند.</p>
        <button class="btn" type="button">ذخیره</button>
    </article>
</body>

<script>
    document.documentElement.style.setProperty('--brand', '#7c3aed');
</script>`
        },
        tip: 'برای متغیرهای تکراری و بی‌معنی زیاد نسازید؛ پالت رنگ، اندازه‌های فاصله، شعاع گوشه و فونت‌ها را متغیر کنید تا تغییر طراحی سریع و یکدست انجام شود.'
    },
    {
        id: 'css-custom-properties-values',
        num: '63.1',
        title: 'Custom Properties and Fallbacks',
        group: 'CSS Advanced',
        parent: 'css-variables',
        summary: 'درک جزئیات کار با var() و دامنه متغیرها به شما کمک می‌کند از خطاهای رایج مانند متغیر تعریف‌نشده یا مقدار نامعتبر جلوگیری کنید. مقدار جایگزین، محاسبات و تغییر مقدار در Media Query از قابلیت‌های کلیدی هستند.',
        points: [
            'اگر متغیر تعریف نشده باشد و مقدار جایگزین نداشته باشید، ویژگی مورد نظر نامعتبر می‌شود و مرورگر مقدار اولیه یا ارث‌رسیده را اعمال می‌کند.',
            'مقدار جایگزین در var() می‌تواند خودش شامل پردازش باشد و می‌تواند مقدار کامل یک ویژگی یا بخشی از آن باشد: border: 1px solid var(--border, #e2e8f0).',
            'متغیرها می‌توانند درون calc() و سایر توابع ریاضی استفاده شوند: padding: calc(var(--space) * 2).',
            'دقت کنید که مقدار متغیر به‌صورت متن جایگزین می‌شود؛ بنابراین --gap: 16px معتبر است اما نوشتن فقط عدد بدون واحد در جایی که واحد لازم است خطا می‌دهد.',
            'در Media Query می‌توانید مقدار متغیرها را برای صفحه‌های کوچک تغییر دهید و بدون تکرار قواعد، فاصله‌ها و اندازه‌ها را واکنش‌گرا کنید.'
        ],
        code: {
            caption: 'مقدار جایگزین، محاسبه و تغییر واکنش‌گرا',
            lang: 'css',
            source: `:root {
    --space: 24px;
    --brand: #2563eb;
    --border-color: #e2e8f0;
    --card-padding: var(--space);
}

.card {
    padding: var(--card-padding);
    border: 1px solid var(--border-color, #cbd5e1);
    border-radius: 12px;
}

.btn {
    padding: calc(var(--space) / 3) var(--space);
    background-color: var(--brand);
    color: var(--accent-text, #ffffff);
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: calc(var(--space) / 2);
}

@media (max-width: 600px) {
    :root {
        --space: 16px;
        --card-padding: 18px;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="card">
    <h2>کارت با متغیر محلی</h2>
    <p>فاصله‌های داخلی در موبایل کوچک‌تر می‌شوند.</p>
    <button class="btn" type="button">اقدام</button>
</article>`
        },
        tip: 'اگر متغیر CSS مقدار نامعتبری مثل رنگ ناشناخته داشته باشد، مرورگر آن را در زمان محاسبه نامعتبر می‌داند و مقدار جایگزین var() اعمال نمی‌شود؛ هنگام تغییر متغیرها با جاوااسکریپت، مقدار معتبر بدهید.'
    },
    {
        id: 'css-at-property',
        num: '64',
        title: 'CSS @property',
        group: 'CSS Advanced',
        summary: 'قانون @property به شما اجازه می‌دهد برای متغیرهای CSS نوع، مقدار اولیه و رفتار ارث‌بری تعیین کنید. این کار کنترل بیشتر بر متغیرها می‌دهد و امکان انیمیشن کردن برخی متغیرها و جلوگیری از خطاهای مقدار را فراهم می‌کند.',
        points: [
            '@property با نام متغیر شروع می‌شود و سه توصیف‌گر اصلی دارد: syntax (نوع مقدار)، inherits (ارث‌بری بولی) و initial-value (مقدار اولیه).',
            'syntax می‌تواند نوع‌هایی مثل <color>، <length>، <number>، <percentage> یا <angle> را مشخص کند و مقدارهای نامعتبر را رد کند.',
            'برای انیمیشن کردن یک متغیر با transition یا @keyframes، باید نوع آن با @property مشخص شده باشد؛ متغیرهای بدون نوع معمولاً قابل درون‌یابی نیستند.',
            'اگر inherits: false باشد، متغیر به فرزندان ارث نمی‌رسد و هر عنصر باید مقدار خودش را داشته باشد؛ inherits: true برای متغیرهای تم مناسب‌تر است.',
            'اگر initial-value تعیین نشود، متغیر در عنصر ریشه نامعتبر محسوب می‌شود و مقدار جایگزین var() ممکن است اعمال شود؛ برای مقدارهای رنگ و طول، مقدار اولیه را مشخص کنید.'
        ],
        code: {
            caption: 'تعریف متغیر نوع‌دار و انیمیشن زاویه گرادیان',
            lang: 'css',
            source: `@property --angle {
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
}

@property --brand-color {
    syntax: "<color>";
    inherits: true;
    initial-value: #2563eb;
}

.animated-border {
    --angle: 0deg;
    padding: 4px;
    border-radius: 16px;
    background: conic-gradient(from var(--angle), #2563eb, #7c3aed, #db2777, #2563eb);
    transition: --angle 1.2s ease;
}

.animated-border:hover {
    --angle: 180deg;
}

.animated-border-inner {
    padding: 24px;
    border-radius: 12px;
    background-color: #ffffff;
}

.theme-btn {
    padding: 10px 16px;
    border: none;
    border-radius: 8px;
    background-color: var(--brand-color);
    color: #ffffff;
    cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
    .animated-border {
        transition: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="animated-border">
    <div class="animated-border-inner">
        حاشیه گرادیانی با زاویه متحرک
    </div>
</div>

<button class="theme-btn" type="button">دکمه با متغیر نوع‌دار</button>`
        },
        tip: 'پشتیبانی @property در مرورگرهای مدرن خوب است اما در مرورگرهای قدیمی‌تر نادیده گرفته می‌شود؛ همیشه مقدار پیش‌فرض معتبر کنار var() قرار دهید تا طرح در همه مرورگرها کار کند.'
    }
);
