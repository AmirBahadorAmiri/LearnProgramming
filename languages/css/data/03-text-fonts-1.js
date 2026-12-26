COURSE_LESSONS.push(
    {
        id: 'css-text',
        num: '17',
        title: 'CSS Text',
        group: 'CSS Text and Fonts',
        summary: 'ویژگی‌های متنی CSS ظاهر متن را کنترل می‌کنند: ترازبندی، تزئین، تبدیل حروف، فاصله بین کلمات و خطوط و مدیریت شکستن خط. این ویژگی‌ها خوانایی و سلسله‌مراتب بصری محتوا را تعیین می‌کنند.',
        points: [
            'text-align تراز افقی متن را تعیین می‌کند؛ مقدارهای start و end بر اساس جهت نوشتار عمل می‌کنند و برای متن فارسی مناسب‌ترند.',
            'text-decoration خط زیر، رو یا خط‌خورده متن را کنترل می‌کند؛ برای حذف خط زیر لینک‌ها از text-decoration: none استفاده می‌شود.',
            'text-transform ظاهر حروف را تغییر می‌دهد (uppercase، lowercase، capitalize) بدون اینکه متن اصلی در HTML تغییر کند؛ برای زبان فارسی کاربرد چندانی ندارد.',
            'line-height فاصله عمودی بین خطوط را تنظیم می‌کند و مقدار بدون واحد مثل 1.7 بهترین گزینه برای خوانایی است.',
            'letter-spacing و word-spacing فاصله حروف و کلمات را کنترل می‌کنند و white-space رفتار شکستن و فشرده‌سازی فضای خالی را مشخص می‌کند.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'اثر'],
            rows: [
                ['text-align', 'text-align: start;', 'تراز با جهت نوشتار'],
                ['text-decoration', 'text-decoration: underline;', 'خط زیر متن'],
                ['text-transform', 'text-transform: uppercase;', 'تبدیل به حروف بزرگ'],
                ['line-height', 'line-height: 1.8;', 'فاصله بین خطوط'],
                ['text-indent', 'text-indent: 2em;', 'تورفتگی خط اول']
            ]
        },
        code: {
            caption: 'استایل‌دهی متن مقاله و لینک‌ها',
            lang: 'css',
            source: `.article {
    max-width: 70ch;
    margin-inline: auto;
}

.article p {
    line-height: 1.9;
    text-align: start;
    margin-block: 0 1.2em;
}

.article h2 {
    text-align: start;
    letter-spacing: -0.01em;
}

.lead {
    font-size: 1.15rem;
    color: #475569;
    text-indent: 0;
}

.article a {
    color: #2563eb;
    text-decoration: underline;
    text-underline-offset: 4px;
}

.no-wrap {
    white-space: nowrap;
}`
        },
        extra: {
            caption: 'ساختار HTML متناظر',
            lang: 'html',
            source: `<article class="article">
    <h2>خوانایی متن در وب</h2>
    <p class="lead">فاصله خطوط مناسب، خستگی چشم را کم می‌کند.</p>
    <p>
        برای مطالعه بیشتر <a href="/guide">راهنمای طراحی</a> را ببینید.
        <span class="no-wrap">کد پیگیری: 123456</span>
    </p>
</article>`
        },
        tip: 'برای متن‌های بلند، عرض خط را بین 60 تا 75 کاراکتر نگه دارید (مثلاً max-width: 70ch) تا چشم هنگام رفتن به خط بعد راحت‌تر مسیر را پیدا کند.'
    },
    {
        id: 'css-fonts',
        num: '18',
        title: 'CSS Fonts',
        group: 'CSS Text and Fonts',
        summary: 'ویژگی‌های فونت نوع، اندازه، ضخامت و حالت متن را تعیین می‌کنند. انتخاب فونت مناسب و تعریف زنجیره جایگزین (Fallback) تضمین می‌کند صفحه در همه دستگاه‌ها خوانا و زیبا نمایش داده شود.',
        points: [
            'font-family فونت متن را تعیین می‌کند و باید چند فونت پشت سر هم و در پایان یک خانواده عمومی مثل sans-serif داشته باشد.',
            'font-size اندازه متن را با واحدهایی مثل px، rem، em، درصد یا clamp() تنظیم می‌کند؛ برای دسترس‌پذیری، اندازه متن اصلی معمولاً حداقل 16px است.',
            'font-weight ضخامت فونت را از 100 تا 900 یا با کلیدواژه‌هایی مثل normal و bold تعیین می‌کند؛ فونت باید آن وزن را داشته باشد.',
            'font-style حالت کج (italic) یا عادی را کنترل می‌کند و line-height فاصله خطوط را تنظیم می‌کند.',
            'کوتاه‌نویس font چند ویژگی را در یک خط می‌نویسد، اما برای خوانایی بیشتر و جلوگیری از ریست شدن ناخواسته، نوشتن ویژگی‌ها به‌صورت جداگانه رایج‌تر است.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'توضیح'],
            rows: [
                ['font-family', 'font-family: Vazirmatn, Tahoma, sans-serif;', 'فونت و جایگزین‌ها'],
                ['font-size', 'font-size: 1rem;', 'اندازه متن'],
                ['font-weight', 'font-weight: 700;', 'ضخامت فونت'],
                ['font-style', 'font-style: italic;', 'کج بودن متن'],
                ['line-height', 'line-height: 1.7;', 'فاصله بین خطوط']
            ]
        },
        code: {
            caption: 'تعریف فونت پایه و سلسله‌مراتب متنی',
            lang: 'css',
            source: `:root {
    font-size: 16px;
}

body {
    font-family: Vazirmatn, Tahoma, "Segoe UI", sans-serif;
    font-size: 1rem;
    line-height: 1.8;
    color: #1f2937;
}

h1 {
    font-size: clamp(1.8rem, 4vw, 2.8rem);
    font-weight: 800;
    line-height: 1.3;
}

.caption {
    font-size: 0.875rem;
    font-weight: 400;
    color: #64748b;
}

.quote {
    font-style: italic;
    font-size: 1.05rem;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<h1>آموزش طراحی رابط کاربری</h1>
<p class="caption">آخرین به‌روزرسانی: امروز</p>
<blockquote class="quote">طراحی خوب، طراحی نامرئی است.</blockquote>`
        },
        tip: 'فونت‌های فارسی معمولاً ارتفاع خط بیشتری نیاز دارند؛ مقدار line-height بین 1.7 تا 2 برای متن فارسی خواناتر از مقدارهای کوچک است.'
    },
    {
        id: 'css-font-family',
        num: '18.1',
        title: 'Font Family',
        group: 'CSS Text and Fonts',
        parent: 'css-fonts',
        summary: 'ویژگی font-family تعیین می‌کند مرورگر متن را با چه فونتی نمایش دهد. چون فونت نصب‌شده روی سیستم کاربر ممکن است وجود نداشته باشد، همیشه باید زنجیره‌ای از فونت‌های جایگزین و یک خانواده عمومی تعریف کنید.',
        points: [
            'نام فونت‌هایی که فاصله دارند باید داخل کوتیشن قرار بگیرند؛ مثل "Segoe UI" یا "Noto Sans Arabic".',
            'مرورگر فونت‌های زنجیره را به ترتیب امتحان می‌کند و اولین فونت موجود روی سیستم کاربر را استفاده می‌کند.',
            'خانواده‌های عمومی (Generic) شامل serif، sans-serif، monospace، cursive و fantasy هستند و باید در پایان زنجیره بیایند.',
            'فونت‌های سیستمی مثل system-ui و فونت‌های محلی می‌توانند سرعت بارگذاری را بهتر کنند؛ برای فونت اختصاصی از @font-face یا Web Fonts استفاده می‌شود.',
            'برای پروژه‌های فارسی، ترکیب یک فونت خوب فارسی با Tahoma و sans-serif به‌عنوان جایگزین انتخاب امنی است.'
        ],
        table: {
            headers: ['نوع فونت', 'نمونه', 'کاربرد'],
            rows: [
                ['بدون دندانه', 'Vazirmatn, Tahoma, sans-serif', 'متن رابط کاربری و بدنه'],
                ['دندانه‌دار', 'Georgia, serif', 'متون ادبی و رسمی'],
                ['تک‌فاصله', 'Consolas, monospace', 'کد و داده‌های فنی'],
                ['سیستمی', 'system-ui, sans-serif', 'رابط‌های سریع و بومی']
            ]
        },
        code: {
            caption: 'زنجیره فونت برای متن فارسی و کد',
            lang: 'css',
            source: `body {
    font-family: Vazirmatn, Tahoma, "Segoe UI", sans-serif;
}

h1, h2 {
    font-family: "Noto Naskh Arabic", Tahoma, serif;
}

code, pre {
    font-family: Consolas, "Courier New", monospace;
}

.brand-font {
    font-family: "My Custom Font", Tahoma, sans-serif;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<h1>عنوان با فونت عنوان</h1>
<p>متن اصلی با فونت بدنه صفحه.</p>
<pre><code>const total = 42;</code></pre>`
        },
        tip: 'برای اطمینان از نمایش درست، نام فونت را دقیقاً همان‌طور که در سیستم یا فایل فونت ثبت شده بنویسید؛ نام اشتباه باعث نادیده گرفتن آن فونت می‌شود.'
    },
    {
        id: 'css-font-size',
        num: '18.2',
        title: 'Font Size and Weight',
        group: 'CSS Text and Fonts',
        parent: 'css-fonts',
        summary: 'اندازه و ضخامت فونت سلسله‌مراتب بصری صفحه را می‌سازند. با واحدهای نسبی و تابع clamp() می‌توان اندازه‌ای تعریف کرد که هم در موبایل و هم در نمایشگرهای بزرگ مناسب باشد.',
        points: [
            'واحد rem نسبت به اندازه فونت ریشه (html) محاسبه می‌شود و برای مقیاس‌پذیری و دسترس‌پذیری انتخاب بهتری از px است.',
            'واحد em نسبت به اندازه فونت والد محاسبه می‌شود؛ هرچه تودرتوتر شوید اندازه‌ها ضرب می‌شوند، بنابراین باید با احتیاط استفاده شود.',
            'تابع clamp(min, preferred, max) اندازه‌ای سیال می‌سازد که با عرض صفحه تغییر می‌کند و از حداقل و حداکثر عبور نمی‌کند.',
            'font-weight مقدارهای 100 تا 900 یا کلیدواژه‌هایی مثل normal و bold را می‌پذیرد؛ فقط وزن‌هایی که فونت واقعاً دارد نمایش داده می‌شوند.',
            'برای متن‌های مهم از ضخامت بیش از حد و اندازه خیلی کوچک پرهیز کنید؛ اندازه بدنه کمتر از 16px خواندن را سخت می‌کند.'
        ],
        code: {
            caption: 'اندازه واکنش‌گرا و وزن‌های مختلف فونت',
            lang: 'css',
            source: `:root {
    font-size: 100%;
}

html {
    font-size: 16px;
}

h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
}

h2 {
    font-size: 1.5rem;
    font-weight: 700;
}

p {
    font-size: 1rem;
    font-weight: 400;
}

.strong-note {
    font-size: 0.95rem;
    font-weight: 600;
}

.small {
    font-size: 0.875rem;
    line-height: 1.5;
}

.card-title {
    font-size: 1.25em;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<h1>عنوان بزرگ و واکنش‌گرا</h1>
<h2>زیرعنوان</h2>
<p>متن معمولی با اندازه پایه.</p>
<strong class="strong-note">نکته مهم با وزن نیمه‌ضخیم</strong>
<p class="small">متن راهنما و ریز</p>`
        },
        tip: 'اندازه فونت بدنه را در html یا body تعیین کنید و بقیه اندازه‌ها را با rem بسازید؛ در این صورت کاربر با تنظیم اندازه فونت مرورگر می‌تواند کل صفحه را راحت‌تر بزرگ کند.'
    },
    {
        id: 'css-web-safe-fonts',
        num: '18.3',
        title: 'Web Safe Fonts and Fallbacks',
        group: 'CSS Text and Fonts',
        parent: 'css-fonts',
        summary: 'فونت‌های Web Safe فونت‌هایی هستند که روی بیشتر سیستم‌عامل‌ها نصب‌اند و نمایش متن را بدون بارگذاری فایل اضافه تضمین می‌کنند. تعریف زنجیره درست از این فونت‌ها و خانواده‌های عمومی، ظاهر قابل قبول در همه دستگاه‌ها می‌سازد.',
        points: [
            'فونت‌های Arial، Verdana، Tahoma، Georgia، Times New Roman و Courier New از رایج‌ترین فونت‌های امن وب هستند.',
            'خانواده‌های عمومی مثل sans-serif، serif، monospace، system-ui و ui-sans-serif به مرورگر اجازه می‌دهند آخرین گزینه را از فونت‌های سیستم انتخاب کند.',
            'ترتیب زنجیره font-family مهم است: فونت اصلی، سپس جایگزین‌های نزدیک و در پایان خانواده عمومی؛ نام‌های چندکلمه‌ای را در کوتیشن بگذارید.',
            'برای متن فارسی معمولاً Tahoma یا Vazirmatn با جایگزین sans-serif انتخاب خوبی است، اما براکت‌های فارسی را در چند فونت مختلف تست کنید.',
            'فونت‌های سیستمی با font-family: system-ui سرعت بارگذاری بالایی دارند و ظاهر بومی دستگاه را می‌سازند، اما در سیستم‌عامل‌های مختلف کمی متفاوت دیده می‌شوند.'
        ],
        table: {
            headers: ['خانواده', 'نمونه زنجیره', 'کاربرد'],
            rows: [
                ['Sans-serif', 'Tahoma, Arial, sans-serif', 'متن رابط و فارسی'],
                ['Serif', 'Georgia, "Times New Roman", serif', 'متن ادبی و رسمی'],
                ['Monospace', 'Consolas, "Courier New", monospace', 'کد و داده فنی'],
                ['System UI', 'system-ui, -apple-system, sans-serif', 'رابط بومی و سریع'],
                ['Persian/Arabic', 'Vazirmatn, Tahoma, sans-serif', 'متن فارسی']
            ]
        },
        code: {
            caption: 'زنجیره‌های فونت امن برای متن فارسی، کد و عنوان',
            lang: 'css',
            source: `body {
    font-family: Tahoma, "Segoe UI", Arial, sans-serif;
}

.article-title {
    font-family: Georgia, "Times New Roman", serif;
}

code, pre {
    font-family: Consolas, "Courier New", Courier, monospace;
}

.ui {
    font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
}

.persian {
    font-family: Vazirmatn, "Noto Sans Arabic", Tahoma, sans-serif;
    line-height: 1.9;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<h1 class="article-title">عنوان با فونت دندانه‌دار</h1>
<p class="persian">متن فارسی با زنجیره فونت مناسب و خط خوانا.</p>
<pre><code>const answer = 42;</code></pre>`
        },
        tip: 'همیشه یک خانواده عمومی در انتهای font-family بگذارید؛ اگر هیچ فونت تعیین‌شده‌ای روی دستگاه کاربر نصب نباشد، بدون آن مرورگر فونت پیش‌فرض دلخواه خودش را انتخاب می‌کند و ممکن است نمایش نامناسب شود.'
    },
    {
        id: 'css-font-style-shorthand',
        num: '18.4',
        title: 'Font Style and Shorthand',
        group: 'CSS Text and Fonts',
        parent: 'css-fonts',
        summary: 'ویژگی font-style حالت عادی، کج یا oblique متن را کنترل می‌کند و کوتاه‌نویس font چند ویژگی فونت را در یک اعلان جمع می‌کند. استفاده درست از آن‌ها کد را کوتاه‌تر می‌کند و مدیریت مقیاس متن را ساده‌تر می‌سازد.',
        points: [
            'font-style مقدارهای normal، italic و oblique را می‌پذیرد؛ italic از فونت کج واقعی استفاده می‌کند و oblique فونت عادی را کج می‌کند.',
            'font-variant می‌تواند حروف کوچک با اندازه بزرگ (small-caps) و ارقام جدولی را فعال کند؛ برای متن فارسی کاربرد کمی دارد.',
            'کوتاه‌نویس font به ترتیب شامل font-style، font-variant، font-weight، font-size/line-height و font-family است؛ دو مقدار font-size/line-height باید حتماً کنار هم بیایند.',
            'font-family و font-size در کوتاه‌نویس اجباری هستند و هر مقداری که ندهید به مقدار اولیه بازمی‌گردد؛ به همین دلیل ترتیب و کامل بودن آن مهم است.',
            'برای خوانایی بهتر در پروژه‌های واقعی، ویژگی‌های فونت را جدا بنویسید و از کوتاه‌نویس بیشتر برای بازنشانی یا سیستم‌های طراحی کوچک استفاده کنید.'
        ],
        code: {
            caption: 'حالت کج، small-caps و کوتاه‌نویس font',
            lang: 'css',
            source: `.quote {
    font-style: italic;
}

.note {
    font-style: normal;
    font-weight: 600;
}

.abbr {
    font-variant: small-caps;
    letter-spacing: 0.03em;
}

.card-title {
    font: 700 1.35rem/1.4 Tahoma, sans-serif;
}

.lead {
    font:
        italic 500 clamp(1.05rem, 2vw, 1.25rem) / 1.9
        Vazirmatn, Tahoma, sans-serif;
}

.reset-font {
    font: inherit;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<blockquote class="quote">طراحی خوب، طراحی نامرئی است.</blockquote>
<p class="note">متن با وزن نیمه‌ضخیم و حالت عادی.</p>
<p class="lead">متن پیش‌گفتار با فونت کج و فاصله خط مناسب.</p>
<h2 class="card-title">عنوان کارت</h2>`
        },
        tip: 'در کوتاه‌نویس font فراموش کردن font-family یا font-size باعث می‌شود مقدار قبلی آن‌ها به حالت پیش‌فرض برگردد؛ اگر فقط می‌خواهید اندازه یا ضخامت را عوض کنید، ویژگی جداگانه بنویسید.'
    },
    {
        id: 'css-google-fonts-pairings',
        num: '18.5',
        title: 'Google Fonts and Font Pairings',
        group: 'CSS Text and Fonts',
        parent: 'css-fonts',
        summary: 'Google Fonts کتابخانه‌ای رایگان از فونت‌های وب است که با یک لینک در HTML یا @import در CSS قابل استفاده است. انتخاب و ترکیب درست دو فونت (Pairing) به خوانایی و هویت بصری صفحه کمک می‌کند و بارگذاری بیش از حد فونت‌ها سرعت را کم می‌کند.',
        points: [
            'برای استفاده از Google Fonts، لینک stylesheet را در head قرار دهید و در CSS با font-family همان نام دقیق را صدا بزنید؛ preconnect به دامنه‌های فونت سرعت اتصال را بهتر می‌کند.',
            'بهتر است وزن‌ها و استایل‌های موردنیاز را در URL یا فونت Variable مشخص کنید تا فایل‌های اضافه بارگذاری نشوند.',
            'قاعده ساده Pairing: یک فونت برای عنوان و یک فونت برای متن کافی است؛ ترکیب serif با sans-serif یا یک فونت فارسی با یک فونت لاتین هماهنگ انتخاب کنید.',
            'برای متن فارسی، فونت‌های Vazirmatn یا Noto Sans Arabic از Google Fonts پشتیبانی خوبی دارند؛ اعداد و متن لاتین را هم بررسی کنید.',
            'فونت‌های Google را می‌توان در صورت نیاز به میزبانی محلی دانلود کرد تا سرعت و حریم خصوصی بهتری داشته باشید؛ در این حالت از @font-face محلی استفاده کنید.'
        ],
        table: {
            headers: ['نقش', 'فونت نمونه', 'نکته'],
            rows: [
                ['عنوان فارسی', 'Vazirmatn / Noto Naskh Arabic', 'وزن 700 یا 800'],
                ['متن فارسی', 'Vazirmatn / Noto Sans Arabic', 'وزن 400 و line-height بالا'],
                ['کد', 'Fira Code / JetBrains Mono', 'وزن 400 و 500'],
                ['ترکیب رایج', 'عنوان sans-serif + متن serif', 'حداکثر دو خانواده'],
                ['فونت Variable', 'Vazirmatn Variable', 'یک فایل چند وزن']
            ]
        },
        code: {
            caption: 'بارگذاری فونت Google و تعریف جفت فونت',
            lang: 'css',
            source: `:root {
    --font-heading: "Vazirmatn", Tahoma, sans-serif;
    --font-body: "Noto Sans Arabic", Tahoma, sans-serif;
}

body {
    font-family: var(--font-body);
    font-size: 1rem;
    line-height: 1.9;
    color: #1f2937;
}

h1, h2, h3 {
    font-family: var(--font-heading);
    font-weight: 800;
    line-height: 1.3;
}

code {
    font-family: "JetBrains Mono", Consolas, monospace;
    font-size: 0.9em;
}

.google-note {
    font-family: "Noto Naskh Arabic", Georgia, serif;
    font-size: 1.15rem;
}`
        },
        extra: {
            caption: 'لینک‌های Google Fonts در HTML',
            lang: 'html',
            source: `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link
    href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600&family=Noto+Naskh+Arabic:wght@400;700&family=Vazirmatn:wght@400;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
    rel="stylesheet">

<h1>عنوان با فونت وزیرمتن</h1>
<p>متن پاراگراف با فونت مناسب فارسی.</p>`
        },
        tip: 'بارگذاری سه یا چهار خانواده فونت مختلف و همه وزن‌ها حجم صفحه را زیاد می‌کند و به CLS دامن می‌زند؛ به دو خانواده اصلی محدود شوید، از display=swap استفاده کنید و فونت‌های اضافه را حذف کنید.'
    },
    {
        id: 'css-project-3',
        num: '18.6',
        title: 'CSS Project III',
        group: 'CSS Text and Fonts',
        summary: 'در این پروژه یک صفحه مقاله آموزشی با سیستم تایپوگرافی منظم می‌سازیم: عنوان‌ها با فونت متفاوت، متن بدنه خوانا، نقل‌قول کج، کد تک‌فاصله و آیکون‌های کوچک در کنار نکات. هدف تمرین سلسله‌مراتب متنی و ترکیب فونت‌ها است.',
        points: [
            'مقیاس فونت را با clamp() و چند متغیر CSS تعریف کنید تا عنوان و متن در همه اندازه‌ها هماهنگ بمانند.',
            'برای عنوان‌ها فونت خوش‌خوان و وزن بالا و برای متن بدنه وزن معمولی و line-height حدود 1.8 تا 2 انتخاب کنید.',
            'عرض متن را با max-width حدود 65ch محدود کنید و متن راست‌به‌چپ را با text-align: start تراز کنید.',
            'برای نقل‌قول و نکته‌ها از border-inline-start، پس‌زمینه روشن و font-style: italic استفاده کنید و آیکون تزئینی را aria-hidden کنید.',
            'بلوک کد را با فونت monospace، جهت ltr و اسکرول افقی در صورت طولانی بودن نمایش دهید و از text-wrap: balance برای عنوان استفاده کنید.'
        ],
        code: {
            caption: 'سیستم تایپوگرافی و استایل مقاله',
            lang: 'css',
            source: `:root {
    --font-heading: "Vazirmatn", Tahoma, sans-serif;
    --font-body: "Vazirmatn", Tahoma, sans-serif;
    --font-code: "JetBrains Mono", Consolas, monospace;
    --step-1: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);
    --step-2: clamp(1.6rem, 1.3rem + 1.2vw, 2.2rem);
}

body {
    margin: 0;
    font-family: var(--font-body);
    font-size: clamp(1rem, 0.95rem + 0.2vw, 1.075rem);
    line-height: 1.95;
    color: #1f2937;
    background-color: #f8fafc;
}

.article {
    max-width: 72ch;
    margin-inline: auto;
    padding: 40px 20px;
}

.article h1 {
    font-family: var(--font-heading);
    font-size: var(--step-2);
    line-height: 1.3;
    text-wrap: balance;
    margin-bottom: 0.6em;
}

.article h2 {
    font-size: var(--step-1);
    margin-top: 2em;
    border-bottom: 2px solid #dbeafe;
    padding-bottom: 0.3em;
}

.article p {
    margin-block: 0 1.2em;
    text-align: start;
}

.article a {
    color: #1d4ed8;
    text-underline-offset: 3px;
}

.lead {
    font-size: 1.15em;
    color: #475569;
}

.quote {
    margin: 1.5em 0;
    padding: 16px 20px;
    border-inline-start: 4px solid #2563eb;
    background-color: #eff6ff;
    font-style: italic;
    border-radius: 8px;
}

.tip {
    display: flex;
    gap: 10px;
    align-items: flex-start;
    padding: 14px 16px;
    border-radius: 10px;
    background-color: #f0fdf4;
    color: #166534;
}

.tip svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    color: #16a34a;
}

pre {
    direction: ltr;
    text-align: left;
    padding: 16px;
    border-radius: 12px;
    background-color: #0f172a;
    color: #e2e8f0;
    overflow-x: auto;
}

pre code {
    font-family: var(--font-code);
    font-size: 0.9rem;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="article">
    <h1>راهنمای خوانایی متن در وب</h1>
    <p class="lead">متن خوانا نتیجه ترکیب اندازه، فاصله خط و عرض درست خط است.</p>

    <h2>فاصله خطوط</h2>
    <p>برای متن فارسی مقدار line-height بین 1.8 تا 2 خواناتر از مقدارهای کوچک است.</p>

    <blockquote class="quote">طراحی خوب، طراحی نامرئی است.</blockquote>

    <div class="tip">
        <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2"/>
        </svg>
        <span>عرض متن را حدود ۶۵ کاراکتر نگه دارید.</span>
    </div>

    <pre><code>.article {
    max-width: 72ch;
    line-height: 1.9;
}</code></pre>
</article>`
        },
        tip: 'از بارگذاری چند وزن مختلف فونت برای هر بخش پرهیز کنید؛ یک فونت خوب با دو یا سه وزن برای عنوان، متن و تأکید معمولاً کافی است و صفحه را سبک‌تر نگه می‌دارد.'
    },
    {
        id: 'css-icons',
        num: '19',
        title: 'CSS Icons',
        group: 'CSS Text and Fonts',
        summary: 'آیکون‌ها به رابط کاربری معنا و سرعت می‌بخشند. در CSS می‌توان آیکون‌ها را با فونت‌آیکون، SVG درون‌خطی یا تصویر پس‌زمینه اضافه و با رنگ، اندازه و فاصله استایل‌دهی کرد.',
        points: [
            'فونت‌آیکون‌ها مثل Font Awesome آیکون را به شکل متن نمایش می‌دهند؛ بنابراین با color و font-size قابل تغییرند و به راحتی با متن هم‌تراز می‌شوند.',
            'آیکون‌های SVG کیفیت بهتری در بزرگ‌نمایی دارند و می‌توانند رنگ و استایل را از CSS بگیرند؛ SVG درون‌خطی رایج‌ترین روش مدرن است.',
            'برای آیکون‌های تزئینی خالص باید aria-hidden="true" بگذارید تا صفحه‌خوان‌ها آن را نخوانند؛ اگر آیکون تنها معنای دکمه است، برچسب دسترس‌پذیر لازم است.',
            'اندازه آیکون را با width و height در SVG یا font-size در فونت‌آیکون تعیین کنید و آن را با متن هم‌اندازه یا کمی کوچک‌تر نگه دارید.',
            'فاصله بین آیکون و متن را با gap در Flexbox یا margin کوچک کنترل کنید و از استفاده زیاد از آیکون‌های مختلف خودداری کنید.'
        ],
        code: {
            caption: 'استایل‌دهی فونت‌آیکون و SVG در دکمه و فهرست',
            lang: 'css',
            source: `.btn-icon {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border: none;
    border-radius: 8px;
    background-color: #2563eb;
    color: #ffffff;
    cursor: pointer;
}

.btn-icon i {
    font-size: 1rem;
}

.icon-sm {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
}

.feature-list {
    list-style: none;
    padding: 0;
}

.feature-list li {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-block: 8px;
}

.feature-list svg {
    width: 20px;
    height: 20px;
    color: #16a34a;
}`
        },
        extra: {
            caption: 'ساختار HTML با فونت‌آیکون و SVG',
            lang: 'html',
            source: `<button class="btn-icon" type="button">
    <i class="fa-solid fa-download" aria-hidden="true"></i>
    دانلود فایل
</button>

<ul class="feature-list">
    <li>
        <svg class="icon-sm" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 13l4 4L19 7" fill="none" stroke="currentColor" stroke-width="2"/>
        </svg>
        پشتیبانی کامل RTL
    </li>
</ul>`
        },
        tip: 'آیکونی که فقط تزئینی است نباید جای متن مهم را بگیرد؛ اگر دکمه فقط آیکون دارد، حتماً aria-label یا متن پنهان برای صفحه‌خوان فراهم کنید.'
    },
    {
        id: 'css-icon-libraries',
        num: '19.1',
        title: 'Icon Libraries: Font Awesome, Bootstrap, Google',
        group: 'CSS Text and Fonts',
        parent: 'css-icons',
        summary: 'به‌جای ساخت آیکون‌ها از صفر، می‌توان از کتابخانه‌های آماده مثل Font Awesome، Bootstrap Icons و Google Material Symbols استفاده کرد. هر کتابخانه روش بارگذاری و کلاس‌های خاص خودش را دارد و باید با CSS اندازه و رنگ آن را هماهنگ کرد.',
        points: [
            'Font Awesome با لینک CSS از CDN و کلاس‌هایی مثل fa-solid fa-house استفاده می‌شود؛ نسخه رایگان شامل مجموعه‌ای از آیکون‌های solid و brand است.',
            'Bootstrap Icons با لینک bootstrap-icons.css و کلاس bi bi-search کار می‌کند و آیکون‌ها مثل فونت با color و font-size قابل استایل‌دهی هستند.',
            'Google Material Symbols با لینک فونت و کلاس material-symbols-outlined استفاده می‌شود و نام آیکون را به‌صورت متن داخل عنصر قرار می‌دهید.',
            'هر سه کتابخانه فونت‌آیکون هستند؛ آیکون را مثل متن می‌توان رنگ و اندازه داد، اما بارگذاری فونت اضافه دارد و در صورت قطع CDN آیکون‌ها نمایش داده نمی‌شوند.',
            'آیکون‌های تزئینی را با aria-hidden="true" پنهان کنید و اگر آیکون تنها محتوای دکمه است، با aria-label برچسب بدهید؛ اندازه و هم‌ترازی را با flex و gap تنظیم کنید.'
        ],
        table: {
            headers: ['کتابخانه', 'لینک / کلاس', 'نکته'],
            rows: [
                ['Font Awesome', 'fa-solid fa-house', 'CDN و نسخه رایگان'],
                ['Bootstrap Icons', 'bi bi-search', 'هم‌خانواده با بوت‌استرپ'],
                ['Google Material Symbols', 'material-symbols-outlined', 'نام آیکون به‌صورت متن'],
                ['Font Awesome Brands', 'fa-brands fa-github', 'آیکون برندها'],
                ['SVG Sprite', 'use href="#icon"', 'کنترل کامل و بدون فونت']
            ]
        },
        code: {
            caption: 'هماهنگ‌سازی اندازه و رنگ آیکون کتابخانه‌ها',
            lang: 'css',
            source: `.icon-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 10px 16px;
    border: 1px solid #cbd5e1;
    border-radius: 10px;
    background-color: #ffffff;
    color: #1f2937;
    font: inherit;
    cursor: pointer;
}

.icon-btn:hover {
    background-color: #f1f5f9;
    border-color: #94a3b8;
}

.icon-btn:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}

.fa-icon,
.bi,
.material-symbols-outlined {
    font-size: 1.2rem;
    line-height: 1;
    color: #2563eb;
}

.icon-only {
    justify-content: center;
    width: 44px;
    padding: 0;
}

.material-symbols-outlined {
    font-variation-settings: "FILL" 0, "wght" 500, "GRAD" 0, "opsz" 24;
}

.material-symbols-outlined.filled {
    font-variation-settings: "FILL" 1, "wght" 500;
}`
        },
        extra: {
            caption: 'ساختار HTML با سه کتابخانه',
            lang: 'html',
            source: `<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined">

<button class="icon-btn" type="button">
    <i class="fa-solid fa-house fa-icon" aria-hidden="true"></i>
    خانه
</button>

<button class="icon-btn icon-only" type="button" aria-label="جستجو">
    <i class="bi bi-search" aria-hidden="true"></i>
</button>

<button class="icon-btn" type="button">
    <span class="material-symbols-outlined" aria-hidden="true">settings</span>
    تنظیمات
</button>`
        },
        tip: 'برای اندازه‌های بزرگ یا آیکون‌های برند، SVG درون‌خطی کیفیت و کنترل بهتری دارد؛ اگر از کتابخانه فونت‌آیکون استفاده می‌کنید، وزن فونت را روی مقدار سبک‌تر تنظیم کنید و از بارگذاری نسخه کامل فقط برای دو آیکون پرهیز کنید.'
    }
);
