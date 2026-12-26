COURSE_LESSONS.push(
    {
        id: 'css-introduction',
        num: '1',
        title: 'CSS Introduction',
        group: 'CSS Basics',
        summary: 'CSS یا Cascading Style Sheets زبان استایل‌دهی صفحات وب است که تعیین می‌کند عناصر HTML چگونه دیده شوند: رنگ، فونت، فاصله، چیدمان و واکنش‌گرایی. HTML ساختار و محتوا را می‌سازد و CSS ظاهر و تجربه کاربری را کنترل می‌کند.',
        points: [
            'HTML ساختار و معنای محتوا را تعیین می‌کند، CSS ظاهر و چیدمان را و JavaScript رفتار و تعامل را.',
            '«Cascading» یعنی آبشاری: وقتی چند قاعده به یک عنصر برسند، specificity (ویژگی انتخابگر) و ترتیب منابع تعیین می‌کند کدام قاعده برنده شود.',
            'جدا بودن CSS از HTML باعث می‌شود یک فایل استایل برای چند صفحه استفاده شود و تغییر ظاهر سایت در یک نقطه انجام شود.',
            'CSS3 به ماژول‌های مستقل تقسیم شده است (Selectors، Flexbox، Grid، Colors، Media Queries و غیره) و مرورگرها هر ماژول را جداگانه پشتیبانی می‌کنند.',
            'مرورگرها با ابزار DevTools (کلید F12) اجازه می‌دهند قواعد اعمال‌شده روی هر عنصر و دلیل برنده شدن یک قاعده را ببینید.'
        ],
        table: {
            headers: ['زبان', 'نقش در صفحه وب', 'نمونه'],
            rows: [
                ['HTML', 'ساختار و محتوای معنادار', 'تیتر، پاراگراف، تصویر و فرم'],
                ['CSS', 'ظاهر، چیدمان و واکنش‌گرایی', 'رنگ، فاصله، گرید و انیمیشن'],
                ['JavaScript', 'رفتار و تعامل پویا', 'کلیک، اعتبارسنجی و دریافت داده']
            ]
        },
        code: {
            caption: 'صفحه HTML متصل به فایل استایل',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>معرفی CSS</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>سلام CSS!</h1>
    <p class="intro">این پاراگراف ظاهر خود را از فایل styles.css گرفته است.</p>
    <button class="btn">دکمه نمونه</button>
</body>
</html>`
        },
        extra: {
            caption: 'فایل styles.css که ظاهر صفحه را تعیین می‌کند',
            lang: 'css',
            source: `body {
    font-family: Tahoma, sans-serif;
    background-color: #f5f7fa;
    color: #1f2937;
    margin: 2rem;
}

h1 {
    color: #2563eb;
    font-size: 2rem;
}

.intro {
    line-height: 1.8;
}

.btn {
    background-color: #2563eb;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    padding: 0.6rem 1.2rem;
    font: inherit;
    cursor: pointer;
}

.btn:hover {
    background-color: #1d4ed8;
}`
        },
        tip: 'برای دیدن استایل، فایل HTML و CSS را در یک پوشه کنار هم بگذارید و صفحه را در مرورگر باز کنید؛ در DevTools بخش Styles نشان می‌دهد هر قاعده از کدام فایل آمده است.'
    },
    {
        id: 'css-syntax',
        num: '2',
        title: 'CSS Syntax',
        group: 'CSS Basics',
        summary: 'هر قاعده CSS از یک انتخابگر (Selector) و یک بلوک اعلان (Declaration Block) تشکیل می‌شود. انتخابگر مشخص می‌کند کدام عناصر هدف باشند و بلوک شامل جفت‌های خاصیت و مقدار است که ظاهر آن عناصر را تعیین می‌کنند.',
        points: [
            'ساختار کلی قاعده: selector { property: value; } — مثلاً p { color: red; } رنگ همه پاراگراف‌ها را قرمز می‌کند.',
            'هر اعلان از خاصیت (Property)، دونقطه، مقدار (Value) و سمی‌کالن پایانی تشکیل می‌شود؛ مثلاً font-size: 16px;',
            'بلوک اعلان‌ها بین {} قرار می‌گیرد و فاصله‌ها، شکست خطوط و تورفتگی روی نتیجه اثری ندارند و فقط برای خوانایی هستند.',
            'نام خاصیت‌ها به بزرگی و کوچکی حروف حساس نیستند و با حروف کوچک نوشته می‌شوند، اما مقدارها ممکن است حساس باشند (نام کلاس، فونت و URL).',
            'مرورگر اعلان نامعتبر را نادیده می‌گیرد و بقیه قواعد را اعمال می‌کند؛ اما جا افتادن سمی‌کالن یا } می‌تواند اعلان‌ها یا قواعد بعدی را خراب کند.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'نقش'],
            rows: [
                ['Selector', 'h1', 'انتخاب عناصر هدف'],
                ['Property', 'color', 'ویژگی مورد استایل‌دهی'],
                ['Value', '#2563eb', 'مقدار ویژگی'],
                ['Declaration', 'color: #2563eb;', 'یک خاصیت همراه با مقدارش'],
                ['Rule', 'h1 { color: #2563eb; }', 'انتخابگر به همراه بلوک اعلان‌ها']
            ]
        },
        code: {
            caption: 'اجزای یک قاعده CSS',
            lang: 'css',
            source: `/* انتخابگر: h1 | بلوک اعلان‌ها: { ... } */
h1 {
    color: #0f172a;        /* خاصیت: color | مقدار: #0f172a */
    font-size: 2rem;       /* خاصیت: font-size | مقدار: 2rem */
    text-align: center;    /* هر اعلان با سمی‌کالن تمام می‌شود */
}

p {
    color: #334155;
    line-height: 1.8;
}`
        },
        extra: {
            caption: 'عناصر HTML که هدف این قواعد هستند',
            lang: 'html',
            source: `<h1>عنوان صفحه</h1>
<p>پاراگراف اول: قواعد p روی این متن اعمال می‌شود.</p>
<p>پاراگراف دوم هم همان قواعد را می‌گیرد.</p>`
        },
        tip: 'قاعده‌ها را چندخطی بنویسید، هر اعلان در یک خط و با تورفتگی ثابت؛ این عادت اشکال‌یابی و ویرایش فایل‌های بزرگ CSS را بسیار ساده‌تر می‌کند.'
    },
    {
        id: 'css-selectors',
        num: '3',
        title: 'CSS Selectors',
        group: 'CSS Basics',
        summary: 'انتخابگرها (Selectors) الگوهایی هستند که مشخص می‌کنند یک قاعده CSS روی کدام عناصر اعمال شود. تسلط بر انتخابگرها پایه نوشتن استایل‌های دقیق، کوتاه و قابل نگهداری است.',
        points: [
            'انتخابگر ساده می‌تواند نام عنصر (p)، کلاس (.card)، شناسه (#header)، انتخابگر عمومی (*) یا صفت (a[target="_blank"]) باشد.',
            'انتخابگرهای ترکیبی رابطه بین عناصر را مشخص می‌کنند: nav a (فرزند در هر عمقی)، ul > li (فرزند مستقیم)، h2 + p (پاراگراف بلافاصله بعد از h2) و h2 ~ p (همه برادرهای بعدی).',
            'شبه‌کلاس‌ها وضعیت عنصر را هدف می‌گیرند (button:hover، input:focus، li:first-child) و شبه‌عنصرها بخشی از عنصر را می‌سازند (p::first-line، a::before).',
            'در تعارض قواعد، specificity برنده را تعیین می‌کند: استایل درون‌خطی > شناسه > کلاس، صفت و شبه‌کلاس > عنصر و شبه‌عنصر؛ در specificity برابر، قاعده‌ای که بعدتر در سورس آمده برنده است.',
            'انتخابگرهای مدرن مثل :is()، :where()، :not() و :has() قدرت را بیشتر می‌کنند؛ مرورگرهای قدیمی :has() را پشتیبانی نمی‌کنند، پس برای آن جایگزین کلاس در HTML را در نظر بگیرید.'
        ],
        table: {
            headers: ['نوع انتخابگر', 'نمونه', 'انتخاب می‌کند'],
            rows: [
                ['عنصر (Type)', 'p', 'همه عناصر p صفحه'],
                ['کلاس (Class)', '.card', 'همه عناصر دارای class="card"'],
                ['شناسه (ID)', '#site-title', 'عنصر با id="site-title"'],
                ['صفت (Attribute)', 'a[target="_blank"]', 'لینک‌هایی که صفت target="_blank" دارند'],
                ['شبه‌کلاس (Pseudo-class)', 'button:hover', 'دکمه‌ای که نشانگر ماوس روی آن است'],
                ['ترکیبی (Combinator)', 'ul > li', 'فرزندان مستقیم li داخل ul'],
                ['گروه‌بندی (Grouping)', 'h1, h2, h3', 'هر سه سطح تیتر']
            ]
        },
        code: {
            caption: 'انواع رایج انتخابگر در یک فایل CSS',
            lang: 'css',
            source: `/* انتخابگر عنصر: همه پاراگراف‌ها */
p {
    color: #334155;
}

/* انتخابگر کلاس: هر عنصری که کلاس card دارد */
.card {
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 16px;
}

/* انتخابگر شناسه: عنصر با id="site-title" */
#site-title {
    color: #0f172a;
}

/* انتخابگر صفت: لینک‌هایی که در تب جدید باز می‌شوند */
a[target="_blank"] {
    color: #2563eb;
}

/* شبه‌کلاس: وضعیت نشانگر ماوس روی دکمه */
button:hover {
    background-color: #1d4ed8;
    color: #ffffff;
}

/* ترکیبی: فقط li که فرزند مستقیم ul است */
ul > li {
    margin-bottom: 4px;
}

/* شبه‌عنصر: خط اول هر پاراگراف */
p::first-line {
    font-weight: bold;
}`
        },
        extra: {
            caption: 'ساختار HTML که انتخابگرها هدف می‌گیرند',
            lang: 'html',
            source: `<h1 id="site-title">فهرست محصولات</h1>
<p>برای مشاهده جزئیات روی هر کارت کلیک کنید.</p>

<div class="card">
    <h2>لپ‌تاپ</h2>
    <p>پردازنده سریع و حافظه ۱۶ گیگابایت</p>
    <a href="https://example.com" target="_blank">مشاهده در سایت فروشنده</a>
</div>

<button>افزودن به سبد خرید</button>

<ul>
    <li>ارسال رایگان</li>
    <li>گارانتی ۱۸ ماهه</li>
</ul>`
        },
        tip: 'برای استایل‌دهی از کلاس استفاده کنید و شناسه را برای لنگر (anchor) یا جاوااسکریپت نگه دارید؛ specificity بالای #id بازنویسی استایل را در آینده سخت می‌کند.'
    },
    {
        id: 'css-selectors-basic',
        num: '3.1',
        title: 'Selectors',
        group: 'CSS Basics',
        parent: 'css-selectors',
        summary: 'انتخابگرهای ساده (Simple Selectors) پایه‌ای‌ترین روش هدف‌گیری عناصر هستند: با نام عنصر، شناسه، کلاس، صفت یا انتخابگر عمومی ستاره می‌توانید دقیقاً مشخص کنید کدام عناصر استایل بگیرند.',
        points: [
            'انتخابگر عمومی * همه عناصر صفحه را هدف می‌گیرد؛ رایج‌ترین کاربردش * { box-sizing: border-box; } است.',
            'نام عنصر مثل p همه تگ‌های آن نوع را انتخاب می‌کند، #id عنصر با شناسه یکتا را و .class همه عناصر دارای آن کلاس را.',
            'یک عنصر می‌تواند چند کلاس داشته باشد: class="card featured" و هر کلاس جداگانه قابل هدف‌گیری است؛ .card.featured (بدون فاصله) عناصری را انتخاب می‌کند که هر دو کلاس را دارند.',
            'انتخابگر صفت بر اساس وجود یا بخشی از مقدار صفت کار می‌کند: input[type="email"]، a[href^="https"] (شروع با)، a[href$=".pdf"] (پایان با) و a[href*="example"] (شامل).',
            'نام کلاس و شناسه در HTML به بزرگی و کوچکی حروف حساس است؛ .Card با .card یکی نیست، اما نام عنصرها مثل p و P یکی هستند.'
        ],
        table: {
            headers: ['انتخابگر', 'نمونه', 'نتیجه'],
            rows: [
                ['عمومی', '*', 'همه عناصر'],
                ['نام عنصر', 'p', 'همه پاراگراف‌ها'],
                ['شناسه', '#main-title', 'عنصر با id="main-title"'],
                ['کلاس', '.card', 'همه عناصر دارای کلاس card'],
                ['ترکیب کلاس‌ها', '.card.featured', 'عناصری که هر دو کلاس را دارند'],
                ['صفت دقیق', 'input[type="email"]', 'ورودی‌هایی با type="email"'],
                ['شروع مقدار صفت', 'a[href^="https"]', 'لینک‌هایی که با https شروع می‌شوند']
            ]
        },
        code: {
            caption: 'انتخابگرهای ساده',
            lang: 'css',
            source: `/* عمومی: همه عناصر */
* {
    box-sizing: border-box;
}

/* نام عنصر */
h2 {
    color: #0f172a;
}

/* شناسه */
#main-title {
    font-size: 2rem;
}

/* کلاس */
.card {
    padding: 16px;
    border: 1px solid #e2e8f0;
}

/* دو کلاس روی یک عنصر */
.card.featured {
    border-color: #2563eb;
}

/* صفت: لینک‌هایی که با https شروع می‌شوند */
a[href^="https"] {
    color: #0369a1;
}`
        },
        extra: {
            caption: 'HTML متناظر با انتخابگرهای بالا',
            lang: 'html',
            source: `<h1 id="main-title">حساب کاربری</h1>
<h2>اطلاعات پروفایل</h2>

<div class="card featured">
    <p>این کارت هر دو کلاس card و featured را دارد.</p>
</div>

<div class="card">
    <p>این کارت فقط کلاس card را دارد.</p>
</div>

<p>وب‌سایت ما: <a href="https://example.com">example.com</a></p>`
        },
        tip: 'برای یکدست کردن اندازه‌ها از *, *::before, *::after { box-sizing: border-box; } استفاده کنید؛ این قاعده رایج‌ترین کاربرد انتخابگر عمومی است.'
    },
    {
        id: 'css-selectors-grouping',
        num: '3.2',
        title: 'Grouping Selectors',
        group: 'CSS Basics',
        parent: 'css-selectors',
        summary: 'گروه‌بندی انتخابگرها (Selector Grouping) با کاما به شما اجازه می‌دهد چند انتخابگر را در یک قاعده بنویسید تا استایل مشترک یک بار تعریف شود. این کار تکرار کد را کم و تغییر استایل را ساده می‌کند.',
        points: [
            'سینتکس: h1, h2, h3 { color: navy; } — هر سه انتخابگر همان بلوک اعلان‌ها را دریافت می‌کنند.',
            'کاما را با فاصله اشتباه نگیرید: h1, h2 دو عنصر مستقل را انتخاب می‌کند، اما h1 h2 فقط h2های داخل h1 را هدف می‌گیرد.',
            'specificity هر انتخابگر در لیست جداگانه حساب می‌شود؛ در قاعده h1, .title هر دو گروه استایل می‌گیرند و در تعارض، .title به خاطر کلاس بودن قوی‌تر است.',
            'اگر یکی از انتخابگرها نامعتبر باشد یا مرورگر آن را نشناسد (مثلاً :has() در مرورگر قدیمی)، کل قاعده نامعتبر می‌شود؛ برای انتخابگرهای مدرن از :is() استفاده کنید.',
            ':is(h1, h2, h3) همان گروه‌بندی را انجام می‌دهد و specificity آن برابر قوی‌ترین انتخابگر داخلش است؛ :where() هیچ specificity اضافه نمی‌کند (صفر).'
        ],
        code: {
            caption: 'گروه‌بندی انتخابگرها با کاما و جایگزین‌های مدرن',
            lang: 'css',
            source: `/* یک استایل مشترک برای هر سه سطح تیتر */
h1, h2, h3 {
    color: #0f172a;
    font-family: Tahoma, sans-serif;
    line-height: 1.4;
}

/* گروه‌بندی دو کلاس دکمه */
.btn-primary, .btn-secondary {
    display: inline-block;
    padding: 8px 16px;
    border-radius: 8px;
    font: inherit;
    cursor: pointer;
}

/* نسخه مدرن گروه‌بندی؛ specificity برابر قوی‌ترین انتخابگر داخل آن است */
:is(ul, ol) {
    padding-inline-start: 1.5rem;
}

/* :where() specificity صفر دارد و در resetها کاربرد دارد */
:where(ul, ol) {
    margin-block: 0 1rem;
}`
        },
        extra: {
            caption: 'HTML متناظر با قواعد گروه‌بندی‌شده',
            lang: 'html',
            source: `<h1>گروه‌بندی انتخابگرها</h1>
<h2>تیتر دوم</h2>
<h3>تیتر سوم</h3>

<button class="btn-primary">ثبت</button>
<button class="btn-secondary">انصراف</button>

<ul>
    <li>مورد اول</li>
    <li>مورد دوم</li>
</ul>`
        },
        tip: 'برای استایل‌های پایه که نمی‌خواهید specificity را بالا ببرند از :where(h1, h2, h3) استفاده کنید؛ برای مثال در reset یا استایل‌های پیش‌فرض.'
    },
    {
        id: 'css-how-to',
        num: '4',
        title: 'CSS How To',
        group: 'CSS Basics',
        summary: 'سه روش برای افزودن CSS به یک صفحه HTML وجود دارد: فایل خارجی (External)، استایل داخلی (Internal) و استایل درون‌خطی (Inline). انتخاب روش درست روی نگهداری کد، کش شدن استایل و نحوه حل تعارض قواعد اثر می‌گذارد.',
        points: [
            'استایل خارجی با تگ link در head به یک فایل .css جدا متصل می‌شود و بهترین انتخاب برای پروژه‌های چندصفحه‌ای و واقعی است.',
            'استایل داخلی با تگ style در head قواعد را داخل همان صفحه نگه می‌دارد و برای صفحه‌های تک‌نمایشی یا استایل‌های اختصاصی یک صفحه مناسب است.',
            'استایل درون‌خطی با صفت style روی خود عنصر نوشته می‌شود، specificity بالایی دارد، تکرار را زیاد می‌کند و روش پیش‌فرض مناسبی نیست.',
            'ترتیب آبشاری (Cascade): استایل درون‌خطی بر قواعد معمولی فایل‌ها مقدم است؛ بین internal و external با specificity برابر، هر کدام بعدتر در سند بیاید برنده است.',
            'استایل پیش‌فرض مرورگر (User-Agent) کمترین اولویت را دارد؛ به همین دلیل reset یا normalize کردن استایل‌ها قبل از استایل خودتان رایج است.'
        ],
        steps: [
            'یک فایل HTML با ساختار پایه و یک فایل styles.css در همان پوشه بسازید.',
            'قواعد CSS را در styles.css بنویسید و آن را با انکودینگ UTF-8 ذخیره کنید.',
            'در head صفحه HTML تگ <link rel="stylesheet" href="styles.css"> را قرار دهید.',
            'برای استایل‌های مخصوص یک صفحه، تگ style را داخل head همان صفحه بنویسید.',
            'برای تغییر سریع یک عنصر خاص می‌توانید از صفت style استفاده کنید، اما در نهایت آن را به کلاس در فایل CSS منتقل کنید.',
            'صفحه را در مرورگر باز کنید و در DevTools (پنل Elements و بخش Styles) بارگذاری درست قواعد را بررسی کنید.'
        ],
        table: {
            headers: ['روش', 'مکان در سند', 'بهترین کاربرد'],
            rows: [
                ['External (خارجی)', 'تگ link در head', 'پروژه‌های واقعی و چندصفحه‌ای'],
                ['Internal (داخلی)', 'تگ style در head', 'استایل مخصوص یک صفحه یا صفحه تک'],
                ['Inline (درون‌خطی)', 'صفت style روی عنصر', 'موارد خاص و آزمایش سریع؛ نه روش اصلی']
            ]
        },
        code: {
            caption: 'هر سه روش در یک صفحه HTML',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>سه روش افزودن CSS</title>

    <!-- ۱) استایل خارجی -->
    <link rel="stylesheet" href="styles.css">

    <!-- ۲) استایل داخلی -->
    <style>
        .internal-demo {
            color: #b45309;
            font-weight: bold;
        }
    </style>
</head>
<body>
    <h1>سه روش افزودن CSS</h1>
    <p class="external-demo">این متن با فایل خارجی styles.css استایل گرفته است.</p>
    <p class="internal-demo">این متن با تگ style داخلی استایل گرفته است.</p>

    <!-- ۳) استایل درون‌خطی -->
    <p style="color: #dc2626;">این متن با صفت style درون‌خطی استایل گرفته است.</p>
</body>
</html>`
        },
        extra: {
            caption: 'فایل خارجی styles.css',
            lang: 'css',
            source: `body {
    font-family: Tahoma, sans-serif;
    line-height: 1.8;
    margin: 2rem;
}

.external-demo {
    color: #047857;
    font-weight: bold;
}`
        },
        tip: 'استایل خارجی را به خاطر کش شدن و امکان استفاده در چند صفحه، روش پیش‌فرض قرار دهید؛ internal و inline را فقط برای موارد خاص به کار ببرید.'
    },
    {
        id: 'css-how-to-external',
        num: '4.1',
        title: 'Add External CSS',
        group: 'CSS Basics',
        parent: 'css-how-to',
        summary: 'استایل خارجی (External CSS) در فایل جداگانه‌ای با پسوند .css قرار می‌گیرد و با تگ link در head به صفحه متصل می‌شود. این رایج‌ترین و توصیه‌شده‌ترین روش اتصال CSS است، چون یک فایل در چند صفحه استفاده می‌شود و مرورگر آن را کش می‌کند.',
        points: [
            'ساختار: <link rel="stylesheet" href="styles.css"> در head؛ تگ link یک عنصر خالی است و تگ پایانی ندارد.',
            'صفت rel="stylesheet" نوع رابطه را مشخص می‌کند و بدون آن مرورگر فایل را به عنوان استایل اعمال نمی‌کند.',
            'href مسیر فایل است و مسیر نسبی (مثل styles.css یا css/styles.css) نسبت به محل فایل HTML محاسبه می‌شود.',
            'یک فایل CSS خارجی در چند صفحه قابل استفاده و توسط مرورگر قابل کش شدن است، بنابراین سرعت بارگذاری صفحات بعدی بهتر می‌شود.',
            'قرار دادن link در head و قبل از اسکریپت‌ها از نمایش صفحه بدون استایل (FOUC) جلوگیری می‌کند؛ صفت media هم شرایط اعمال استایل را محدود می‌کند (مثلاً media="print").'
        ],
        code: {
            caption: 'اتصال فایل CSS خارجی با تگ link',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>استایل خارجی</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <h1>صفحه با CSS خارجی</h1>
    <p class="note">این صفحه استایل خود را از فایل styles.css می‌گیرد.</p>
</body>
</html>`
        },
        extra: {
            caption: 'محتوای فایل styles.css در همان پوشه',
            lang: 'css',
            source: `body {
    font-family: Tahoma, sans-serif;
    background-color: #f8fafc;
    color: #1e293b;
    margin: 2rem;
}

h1 {
    color: #1d4ed8;
}

.note {
    border-inline-start: 4px solid #1d4ed8;
    padding-inline-start: 12px;
}`
        },
        tip: 'اگر استایل اعمال نشد، مسیر href و نام فایل را در پنل Network در DevTools بررسی کنید؛ روی سرورهای لینوکسی بزرگی و کوچکی حروف در نام فایل مهم است.'
    },
    {
        id: 'css-how-to-internal',
        num: '4.2',
        title: 'Add Internal CSS',
        group: 'CSS Basics',
        parent: 'css-how-to',
        summary: 'استایل داخلی (Internal CSS) قواعد را داخل خود صفحه و در تگ style می‌نویسد. این روش برای صفحه‌های تک‌نمایشی، صفحه‌هایی با استایل اختصاصی یا آموزش سریع مفید است، اما در پروژه‌های چندصفحه‌ای تکرار و پراکندگی کد می‌آورد.',
        points: [
            'تگ style در head قرار می‌گیرد و محتوایش کد CSS است؛ مرورگر آن را به عنوان CSS تفسیر می‌کند، نه به عنوان HTML.',
            'در HTML5 نوشتن صفت type="text/css" لازم نیست چون مقدار پیش‌فرض است؛ صفت media در صورت نیاز شرایط اعمال قواعد را محدود می‌کند.',
            'قواعد استایل داخلی فقط همان صفحه را استایل می‌دهند و برخلاف فایل خارجی جداگانه کش یا در صفحات دیگر استفاده نمی‌شوند.',
            'ترکیب internal و external مجاز است؛ در specificity برابر، هر قاعده یا فایلی که بعدتر در سند قرار گرفته باشد برنده می‌شود.',
            'طبق استاندارد HTML، تگ style باید در head باشد؛ اگرچه مرورگرها آن را در body هم اجرا می‌کنند، قرار دادن در head از پرش ظاهری و پراکندگی کد جلوگیری می‌کند.'
        ],
        code: {
            caption: 'استایل داخلی با تگ style در head',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>استایل داخلی</title>
    <style>
        body {
            font-family: Tahoma, sans-serif;
            line-height: 1.8;
            margin: 24px;
        }

        h1 {
            color: #7c3aed;
        }

        .alert {
            background-color: #fef3c7;
            border: 1px solid #f59e0b;
            border-radius: 8px;
            padding: 12px;
        }
    </style>
</head>
<body>
    <h1>استایل داخلی</h1>
    <p class="alert">این کادر با قواعد تگ style در همین صفحه استایل گرفته است.</p>
</body>
</html>`
        },
        tip: 'اگر یک صفحه فقط چند قاعده استایل دارد، تگ style کوتاه و سریع است؛ اما به محض اینکه استایل بین صفحات مشترک شد، آن را به فایل CSS خارجی منتقل کنید.'
    },
    {
        id: 'css-how-to-inline',
        num: '4.3',
        title: 'Add Inline Style',
        group: 'CSS Basics',
        parent: 'css-how-to',
        summary: 'استایل درون‌خطی (Inline CSS) با صفت style مستقیماً روی یک عنصر HTML نوشته می‌شود و فقط همان عنصر را استایل می‌دهد. برای آزمایش سریع یا تغییر پویا با جاوااسکریپت مفید است، اما در پروژه‌های بزرگ تکرار و سختی نگهداری ایجاد می‌کند.',
        points: [
            'ساختار: <p style="color: red; font-size: 18px;">متن</p> — چند اعلان با سمی‌کالن از هم جدا می‌شوند و نیازی به انتخابگر، آکولاد و تگ style نیست.',
            'استایل درون‌خطی از هر انتخابگر معمولی قوی‌تر است (specificity بالا) و فقط قواعد دارای !important می‌توانند آن را بازنویسی کنند؛ همین کار نگهداری را سخت می‌کند.',
            'با صفت style نمی‌توان :hover، :focus، ::before، media query یا تعریف @keyframes را نوشت، بنابراین برای طراحی تعاملی و واکنش‌گرا مناسب نیست.',
            'جاوااسکریپت برای تغییر وضعیت یک عنصر یا مقدارهای محاسبه‌شده اغلب از element.style استفاده می‌کند؛ این یکی از کاربردهای درست inline style است.',
            'در ایمیل‌های HTML و برخی خروجی‌های سیستم‌های مدیریت محتوا، استایل درون‌خطی رایج است چون همه کلاینت‌ها فایل CSS خارجی را بارگذاری نمی‌کنند.'
        ],
        code: {
            caption: 'استایل درون‌خطی روی چند عنصر',
            lang: 'html',
            source: `<h1 style="color: #0f172a; font-size: 2rem;">عنوان صفحه</h1>

<p style="color: #334155; line-height: 1.8;">
    این پاراگراف رنگ، اندازه و فاصله خطوط خود را از صفت style گرفته است.
</p>

<button style="background-color: #2563eb; color: #ffffff; border: none; padding: 8px 16px; border-radius: 8px;">
    ثبت سفارش
</button>

<div style="background-color: #fef2f2; border: 1px solid #ef4444; border-radius: 8px; padding: 12px;">
    خطا: ایمیل وارد شده معتبر نیست.
</div>`
        },
        extra: {
            caption: 'معادل کلاس‌محور همین استایل‌ها (روش توصیه‌شده)',
            lang: 'css',
            source: `/* به جای تکرار صفت style، این کلاس‌ها را در فایل CSS تعریف کنید */
.alert-error {
    background-color: #fef2f2;
    border: 1px solid #ef4444;
    border-radius: 8px;
    padding: 12px;
}

.btn-primary {
    background-color: #2563eb;
    color: #ffffff;
    border: none;
    padding: 8px 16px;
    border-radius: 8px;
    cursor: pointer;
}`
        },
        tip: 'برای تست سریع در DevTools می‌توانید استایل درون‌خطی را موقتاً تغییر دهید، اما در کد نهایی آن را به کلاس در فایل CSS منتقل کنید.'
    },
    {
        id: 'css-how-to-multiple',
        num: '4.4',
        title: 'Multiple Style Sheets',
        group: 'CSS Basics',
        parent: 'css-how-to',
        summary: 'با چند تگ link می‌توانید چند فایل CSS را همزمان به یک صفحه متصل کنید. قواعد همه فایل‌ها با هم اعمال می‌شوند و در صورت تعارض، specificity و ترتیب قرار گرفتن فایل‌ها در سند تعیین می‌کند کدام استایل برنده شود.',
        points: [
            'هر تگ link اضافه در head یک فایل استایل جداگانه بارگذاری می‌کند؛ در specificity برابر، فایلی که پایین‌تر (بعدتر) قرار دارد قواعد فایل‌های قبلی را بازنویسی می‌کند.',
            'به همین دلیل ترتیب منطقی رایج این است: reset یا base، سپس layout، سپس components و در آخر استایل مخصوص صفحه.',
            'specificity از ترتیب مهم‌تر است: یک #id در فایل اول می‌تواند کلاس فایل آخر را بازنویسی کند؛ ترتیب فقط وقتی تعیین‌کننده است که specificity برابر باشد.',
            'به جای تگ link زیاد یا @import، فایل‌ها را دسته‌بندی کنید؛ @import باید در ابتدای فایل CSS بیاید و بارگذاری را زنجیره‌ای و کندتر می‌کند.',
            'اگر تعداد فایل‌ها زیاد شود، ابزارهای build مثل Vite یا webpack آن‌ها را در یک فایل ترکیب و minify می‌کنند؛ در پروژه‌های کوچک چند link ساده کافی است.'
        ],
        table: {
            headers: ['ترتیب', 'نمونه فایل', 'نقش'],
            rows: [
                ['۱ (اول)', 'base.css', 'reset و متغیرهای سراسری'],
                ['۲', 'layout.css', 'ساختار صفحه مثل هدر و گرید'],
                ['۳', 'components.css', 'دکمه‌ها، کارت‌ها و فرم‌ها'],
                ['۴ (آخر)', 'home.css', 'اصلاحات مخصوص همان صفحه']
            ]
        },
        code: {
            caption: 'اتصال چند فایل CSS با ترتیب مشخص',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>چند فایل CSS</title>

    <!-- ترتیب مهم است: پایه، سپس کامپوننت، سپس استایل صفحه -->
    <link rel="stylesheet" href="css/base.css">
    <link rel="stylesheet" href="css/components.css">
    <link rel="stylesheet" href="css/home.css">
</head>
<body>
    <h1>فروشگاه کتاب</h1>
    <p class="lead">همه فایل‌های بالا با هم روی این صفحه اعمال می‌شوند.</p>
    <a class="btn" href="/books">مشاهده کتاب‌ها</a>
</body>
</html>`
        },
        extra: {
            caption: 'تعارض بین دو فایل: فایلی که بعدتر لینک شده برنده است',
            lang: 'css',
            source: `/* css/base.css — اول بارگذاری می‌شود */
.btn {
    display: inline-block;
    padding: 8px 16px;
    border-radius: 8px;
    background-color: #64748b;
    color: #ffffff;
}

/* css/home.css — بعدتر بارگذاری می‌شود، پس در تعارض برنده است */
.btn {
    background-color: #2563eb;
}`
        },
        tip: '@import باید پیش از هر قاعده دیگری در ابتدای فایل CSS نوشته شود و بارگذاری را زنجیره‌ای می‌کند؛ ترجیحاً به جای آن از تگ link استفاده کنید.'
    },
    {
        id: 'css-comments',
        num: '5',
        title: 'CSS Comments',
        group: 'CSS Basics',
        summary: 'کامنت‌ها یادداشت‌هایی در کد CSS هستند که مرورگر آن‌ها را نادیده می‌گیرد. برای توضیح بخش‌های استایل، غیرفعال کردن موقت قواعد و مستندسازی تصمیم‌های طراحی استفاده می‌شوند.',
        points: [
            'کامنت CSS با /* شروع و با */ تمام می‌شود و می‌تواند یک‌خطی یا چندخطی باشد.',
            'برخلاف جاوااسکریپت، CSS کامنت تک‌خطی با // ندارد؛ اگر // بنویسید مرورگر آن را نامعتبر می‌داند (مگر داخل کامنت یا داخل URL مثل https://).',
            'کامنت‌ها را نمی‌توان تودرتو نوشت؛ اولین */ کامنت را می‌بندد و متن بعد از آن نامعتبر می‌شود.',
            'از کامنت برای توضیح تصمیم‌های غیربدیهی (مثلاً دلیل استفاده از یک z-index خاص) یا غیرفعال کردن موقت یک قاعده استفاده کنید، نه برای تکرار obvious نام خاصیت‌ها.',
            'کامنت‌ها در فایل CSS ارسالی به مرورگر دیده می‌شوند؛ پس هرگز اطلاعات حساس یا رمز در آن‌ها ننویسید و برای کاهش حجم نهایی، فایل را minify کنید.'
        ],
        table: {
            headers: ['زبان', 'سینتکس کامنت', 'ملاحظه'],
            rows: [
                ['CSS', '/* ... */', 'چندخطی؛ کامنت تک‌خطی // ندارد'],
                ['HTML', '<!-- ... -->', 'در بدنه صفحه؛ داخل تگ style کاربرد ندارد'],
                ['JavaScript', '// ... یا /* ... */', 'داخل تگ script یا فایل JS']
            ]
        },
        code: {
            caption: 'کامنت تک‌خطی، چندخطی و غیرفعال کردن موقت یک قاعده',
            lang: 'css',
            source: `/* این یک کامنت تک‌خطی است */

/*
    این کامنت چندخطی است.
    مرورگر تمام این متن را نادیده می‌گیرد.
*/

/* استایل سرصفحه اصلی */
header {
    background-color: #1f2937;
    color: #ffffff;
    padding: 16px;
}

/*
    این قاعده موقتاً غیرفعال شده است؛
    برای فعال کردن دوباره، علامت‌های کامنت را بردارید.
.card {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}
*/`
        },
        extra: {
            caption: 'تفاوت کامنت HTML با کامنت CSS داخل تگ style',
            lang: 'html',
            source: `<!-- این کامنت HTML است و در مرورگر دیده نمی‌شود -->
<link rel="stylesheet" href="styles.css">

<style>
    /* داخل تگ style باید از کامنت CSS استفاده کنید، نه کامنت HTML */
    p {
        color: #334155;
    }
</style>`
        },
        tip: 'برای غیرفعال کردن موقت یک قاعده در DevTools کافی است تیک کنار آن قاعده را بردارید؛ این کار از کامنت کردن دستی کد سریع‌تر است.'
    }
);
