COURSE_LESSONS.push(
    {
        id: 'html-links',
        num: '16',
        title: 'HTML Links',
        group: 'Main HTML',
        summary: 'تگ a برای ایجاد لینک به صفحات دیگر، بخشی از همان صفحه، فایل‌ها یا آدرس‌های خارجی استفاده می‌شود و مهم‌ترین عنصر ناوبری وب است.',
        points: [
            'صفت href مقصد لینک را مشخص می‌کند و بدون آن تگ a لینک محسوب نمی‌شود.',
            'target="_blank" صفحه مقصد را در تب جدید باز می‌کند؛ همراه آن از rel="noopener noreferrer" استفاده کنید.',
            'لینک می‌تواند متن، تصویر، ایمیل (mailto:)، شماره تلفن (tel:) یا فایل قابل دانلود باشد.',
            'مسیر نسبی به فایل‌های همان سایت و مسیر مطلق به آدرس کامل اشاره می‌کند.'
        ],
        code: {
            caption: 'انواع لینک',
            lang: 'html',
            source: `<a href="https://example.com">سایت نمونه</a>
<a href="about.html">درباره ما</a>
<a href="https://example.com" target="_blank" rel="noopener noreferrer">باز کردن در تب جدید</a>
<a href="mailto:info@example.com">ارسال ایمیل</a>
<a href="tel:+982112345678">تماس تلفنی</a>
<a href="guide.pdf" download>دانلود راهنما</a>
<a href="index.html"><img src="logo.png" alt="بازگشت به خانه"></a>`
        }
    },
    {
        id: 'html-link-colors',
        num: '16.1',
        title: 'Link Colors',
        group: 'Main HTML',
        parent: 'html-links',
        summary: 'رنگ لینک‌ها را می‌توان با CSS در وضعیت‌های مختلف تغییر داد تا کاربر وضعیت بازدید یا هاور را تشخیص دهد.',
        points: [
            'a:link لینک بازدیدنشده، a:visited بازدیدشده، a:hover هنگام قرار گرفتن ماوس و a:active هنگام کلیک است.',
            'ترتیب تعریف این چهار حالت مهم است: link، visited، hover، active.',
            'برای دسترس‌پذیری، لینک‌ها نباید فقط با رنگ از متن اطراف متمایز شوند؛ زیرخط یا وزن متفاوت کمک می‌کند.'
        ],
        code: {
            caption: 'استایل وضعیت‌های لینک',
            lang: 'html',
            source: `<style>
    a:link    { color: #2563eb; }
    a:visited { color: #7c3aed; }
    a:hover   { color: #047857; text-decoration: underline; }
    a:active  { color: #dc2626; }
    a:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
</style>

<p>برای مطالعه <a href="lesson.html">درس بعدی</a> کلیک کنید.</p>`
        }
    },
    {
        id: 'html-link-bookmarks',
        num: '16.2',
        title: 'Link Bookmarks',
        group: 'Main HTML',
        parent: 'html-links',
        summary: 'با شناسه (id) روی عناصر و لینک با # به همان بخش از صفحه پرش می‌کنید؛ این روش برای فهرست مطالب و دکمه بازگشت به بالا رایج است.',
        points: [
            'عنصر مقصد را با id نام‌گذاری کنید و لینک را به شکل href="#section-id" بسازید.',
            'برای پرش به بالای صفحه از href="#top" یا href="#" استفاده می‌شود.',
            'اگر id در صفحه دیگری باشد، آدرس به شکل page.html#section-id نوشته می‌شود.'
        ],
        code: {
            caption: 'فهرست مطالب با لینک داخلی',
            lang: 'html',
            source: `<a href="#intro">مقدمه</a> |
<a href="#features">ویژگی‌ها</a>

<h2 id="intro">مقدمه</h2>
<p>متن بخش مقدمه...</p>

<h2 id="features">ویژگی‌ها</h2>
<p>متن بخش ویژگی‌ها...</p>

<a href="#top">بازگشت به بالا</a>`
        }
    },
    {
        id: 'html-images',
        num: '17',
        title: 'HTML Images',
        group: 'Main HTML',
        summary: 'تگ img تصاویر را در صفحه قرار می‌دهد. این عنصر خالی است و src منبع تصویر و alt متن جایگزین را تعیین می‌کند.',
        points: [
            'صفت alt برای دسترس‌پذیری و زمانی که تصویر بارگذاری نمی‌شود ضروری است؛ برای تصاویر تزئینی خالی بگذارید.',
            'تعیین width و height از پرش چیدمان صفحه هنگام بارگذاری جلوگیری می‌کند و نسبت تصویر را حفظ می‌کند.',
            'loading="lazy" بارگذاری تصاویر پایین صفحه را تا رسیدن کاربر به آن‌ها به تاخیر می‌اندازد.',
            'برای واکنش‌گرایی تصویر، در CSS از max-width: 100% و height: auto استفاده کنید.'
        ],
        code: {
            caption: 'تصویر با متن جایگزین و بارگذاری تنبل',
            lang: 'html',
            source: `<img src="images/city.jpg"
     alt="نمای شبانه شهر از روی پل"
     width="800"
     height="450"
     loading="lazy">

<img src="images/logo.svg" alt="لوگوی شرکت">

<style>
    img { max-width: 100%; height: auto; display: block; }
</style>`
        }
    },
    {
        id: 'html-image-map',
        num: '17.1',
        title: 'Image Map',
        group: 'Main HTML',
        parent: 'html-images',
        summary: 'نقشه تصویر با تگ map و area بخش‌های قابل کلیک روی یک تصویر واحد می‌سازد و هر قسمت می‌تواند لینک جداگانه داشته باشد.',
        points: [
            'map با صفت name نام‌گذاری می‌شود و img با usemap="#name" به آن وصل می‌شود.',
            'شکل هر ناحیه با shape مشخص می‌شود: rect، circle و poly و مختصات در صفت coords قرار می‌گیرد.',
            'مختصات بر حسب پیکسل نسبت به گوشه بالا-چپ تصویر اصلی هستند؛ برای تصاویر واکنش‌گرا باید با دقت مدیریت شوند.'
        ],
        code: {
            caption: 'نقشه تصویر ساده',
            lang: 'html',
            source: `<img src="planets.jpg" alt="نقشه سیارات" usemap="#planetmap" width="400" height="250">

<map name="planetmap">
    <area shape="rect" coords="0,0,120,250"
          href="sun.html" alt="خورشید" title="خورشید">
    <area shape="circle" coords="200,120,45"
          href="earth.html" alt="زمین" title="زمین">
    <area shape="poly" coords="300,40,380,40,340,140"
          href="mars.html" alt="مریخ" title="مریخ">
</map>`
        }
    },
    {
        id: 'html-background-images',
        num: '17.2',
        title: 'Background Images',
        group: 'Main HTML',
        parent: 'html-images',
        summary: 'برای قرار دادن تصویر در پس‌زمینه یک عنصر یا صفحه از ویژگی background-image در CSS استفاده می‌شود، نه صفت قدیمی background در HTML.',
        points: [
            'background-size: cover تصویر را بدون کشیدگی کل کادر را پر می‌کند و background-repeat: no-repeat تکرار را حذف می‌کند.',
            'background-position: center و background-attachment: fixed محل و رفتار تصویر را تعیین می‌کنند.',
            'متن روی تصویر پس‌زمینه باید کنتراست کافی داشته باشد؛ استفاده از لایه تیره نیمه‌شفاف کمک می‌کند.'
        ],
        code: {
            caption: 'پس‌زمینه تصویری تمام‌صفحه',
            lang: 'html',
            source: `<style>
    .hero {
        min-height: 320px;
        padding: 32px;
        color: #ffffff;
        background-image: linear-gradient(rgba(15, 23, 42, 0.55), rgba(15, 23, 42, 0.55)),
                          url("images/hero.jpg");
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
    }
</style>

<section class="hero">
    <h1>به سایت ما خوش آمدید</h1>
</section>`
        }
    },
    {
        id: 'html-picture-element',
        num: '17.3',
        title: 'The Picture Element',
        group: 'Main HTML',
        parent: 'html-images',
        summary: 'عنصر picture به شما امکان می‌دهد برای شرایط مختلف نمایشگر یا فرمت تصویر، منابع متفاوتی معرفی کنید و مرورگر مناسب‌ترین را انتخاب کند.',
        points: [
            'picture شامل چند source و یک img به‌عنوان fallback نهایی است.',
            'صفت media در source بر اساس عرض صفحه یا ویژگی‌های نمایشگر تصمیم می‌گیرد.',
            'صفت srcset و type برای انتخاب فرمت‌های مدرن مثل webp یا avif و تصاویر با تراکم پیکسلی مختلف کاربرد دارد.',
            'مرورگرها معمولاً اولین source سازگار را انتخاب می‌کنند، پس ترتیب را از خاص به عام بچینید.'
        ],
        code: {
            caption: 'تصویر واکنش‌گرا با picture',
            lang: 'html',
            source: `<picture>
    <source media="(min-width: 800px)" srcset="images/banner-wide.webp"
            type="image/webp">
    <source media="(min-width: 800px)" srcset="images/banner-wide.jpg"
            type="image/jpeg">
    <source srcset="images/banner-small.webp" type="image/webp">
    <img src="images/banner-small.jpg"
         alt="نمای کوه‌های پوشیده از برف"
         width="800" height="400">
</picture>`
        }
    },
    {
        id: 'html-favicon',
        num: '18',
        title: 'HTML Favicon',
        group: 'Main HTML',
        summary: 'فاوآیکون تصویر کوچک کنار عنوان صفحه در تب مرورگر، بوکمارک‌ها و تب‌های موبایل است و به شناسایی سایت کمک می‌کند.',
        points: [
            'فاوآیکون در head با تگ link و rel="icon" تعریف می‌شود.',
            'فرمت‌های رایج شامل ico، png و svg هستند؛ svg در مرورگرهای مدرن کیفیت بهتری در اندازه‌های مختلف دارد.',
            'می‌توان چند اندازه معرفی کرد و برای دستگاه‌های اپل از apple-touch-icon استفاده کرد.'
        ],
        code: {
            caption: 'تعریف فاوآیکون در head',
            lang: 'html',
            source: `<head>
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <title>سایت من</title>
</head>`
        }
    },
    {
        id: 'html-page-title',
        num: '19',
        title: 'HTML Page Title',
        group: 'Main HTML',
        summary: 'عنوان صفحه در تگ title داخل head تعریف می‌شود و در تب مرورگر، نتایج جستجو و بوکمارک‌ها دیده می‌شود.',
        points: [
            'هر صفحه باید عنوان یکتا و توصیفی داشته باشد؛ برای صفحه اصلی نام سایت و برای صفحات دیگر نام صفحه را اضافه کنید.',
            'عنوان مؤثر معمولاً بین 50 تا 60 کاراکتر است تا در نتایج جستجو کامل نمایش داده شود.',
            'تگ title برای دسترس‌پذیری مهم است و صفحه‌خوان‌ها آن را به کاربر اعلام می‌کنند.',
            'برای طولانی‌نشدن عنوان در نتایج گوگل، از تکرار بی‌مورد نام سایت در همه صفحات پرهیز کنید.'
        ],
        code: {
            caption: 'عنوان صفحه',
            lang: 'html',
            source: `<head>
    <meta charset="UTF-8">
    <title>آموزش HTML برای مبتدیان | آکادمی وب</title>
</head>`
        }
    },
    {
        id: 'html-tables',
        num: '20',
        title: 'HTML Tables',
        group: 'Main HTML',
        summary: 'جدول‌ها برای نمایش داده‌های جدولی و ارتباط بین سطرها و ستون‌ها استفاده می‌شوند. از جدول برای چیدمان کل صفحه استفاده نکنید.',
        points: [
            'ساختار پایه شامل table، tr برای هر سطر و td برای سلول داده است.',
            'از th برای سلول عنوان استفاده کنید تا معنای سرستون مشخص شود.',
            'تگ caption عنوان جدول را توصیف می‌کند و بخش thead، tbody و tfoot ساختار معنایی می‌دهد.',
            'جدول‌ها برای صفحه‌خوان‌ها باید سرستون مناسب با scope یا headers داشته باشند.'
        ],
        code: {
            caption: 'جدول پایه',
            lang: 'html',
            source: `<table>
    <caption>نمرات دانش‌آموزان</caption>
    <thead>
        <tr>
            <th scope="col">نام</th>
            <th scope="col">درس</th>
            <th scope="col">نمره</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>مریم</td>
            <td>ریاضی</td>
            <td>18</td>
        </tr>
        <tr>
            <td>حسین</td>
            <td>ریاضی</td>
            <td>16</td>
        </tr>
    </tbody>
</table>`
        }
    },
    {
        id: 'html-table-borders',
        num: '20.1',
        title: 'Table Borders',
        group: 'Main HTML',
        parent: 'html-tables',
        summary: 'با ویژگی border در CSS می‌توان برای جدول و سلول‌ها کادر تعریف کرد. border-collapse: collapse خطوط دوگانه بین سلول‌ها را به یک خط تبدیل می‌کند.',
        points: [
            'border-collapse بهترین گزینه برای جدول‌های مدرن است.',
            'می‌توان برای کل جدول و برای سلول‌ها به‌صورت جداگانه border تعریف کرد.',
            'گرد کردن گوشه‌های جدول با border-radius معمولاً نیاز به overflow: hidden روی ظرف بیرونی دارد.'
        ],
        code: {
            caption: 'کادر جدول با CSS',
            lang: 'html',
            source: `<style>
    table, th, td {
        border: 1px solid #cbd5e1;
        border-collapse: collapse;
    }
    th, td { padding: 10px 14px; }
</style>

<table>
    <tr><th>شهر</th><th>جمعیت</th></tr>
    <tr><td>تهران</td><td>۹ میلیون</td></tr>
    <tr><td>شیراز</td><td>۱.۵ میلیون</td></tr>
</table>`
        }
    },
    {
        id: 'html-table-sizes',
        num: '20.2',
        title: 'Table Sizes',
        group: 'Main HTML',
        parent: 'html-tables',
        summary: 'اندازه جدول و ستون‌ها را می‌توان با CSS بر حسب پیکسل یا درصد تعیین کرد؛ درصدها جدول را با عرض ظرف سازگار می‌کنند.',
        points: [
            'برای جدول واکنش‌گرا از width: 100% استفاده کنید تا در عرض در دسترس کشیده شود.',
            'عرض ستون‌های مشخص را با تنظیم th یا td در ردیف اول تعیین کنید.',
            'ارتفاع ردیف‌ها معمولاً با padding بهتر کنترل می‌شود تا با height ثابت.',
            'جدول‌های عریض را درون ظرفی با overflow-x: auto قرار دهید.'
        ],
        code: {
            caption: 'عرض و ارتفاع جدول',
            lang: 'html',
            source: `<style>
    table { width: 100%; border-collapse: collapse; }
    th, td {
        border: 1px solid #e2e8f0;
        padding: 12px;
    }
    .col-name { width: 40%; }
    .col-age  { width: 20%; }
</style>

<table>
    <tr><th class="col-name">نام</th><th class="col-age">سن</th><th>شهر</th></tr>
    <tr><td>سارا</td><td>24</td><td>اصفهان</td></tr>
    <tr><td>امیر</td><td>31</td><td>تهران</td></tr>
</table>`
        }
    },
    {
        id: 'html-table-headers',
        num: '20.3',
        title: 'Table Headers',
        group: 'Main HTML',
        parent: 'html-tables',
        summary: 'سلول‌های سرستون با تگ th مشخص می‌شوند. صفت scope مشخص می‌کند سرستون مربوط به سطر (row) است یا ستون (col) و به صفحه‌خوان‌ها در درک جدول کمک می‌کند.',
        points: [
            'th معمولاً پررنگ و وسط‌چین نمایش داده می‌شود، اما استایل آن را با CSS کنترل کنید.',
            'thead سرستون‌های اصلی و tbody داده‌های اصلی را از هم جدا می‌کنند.',
            'برای جدول‌های پیچیده می‌توان از headers و id برای ارتباط سلول با چند سرستون استفاده کرد.'
        ],
        code: {
            caption: 'سرستون‌های سطری و ستونی',
            lang: 'html',
            source: `<table>
    <thead>
        <tr>
            <th scope="col">دانش‌آموز</th>
            <th scope="col">ریاضی</th>
            <th scope="col">علوم</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">نگار</th>
            <td>19</td>
            <td>17</td>
        </tr>
        <tr>
            <th scope="row">رضا</th>
            <td>15</td>
            <td>18</td>
        </tr>
    </tbody>
</table>`
        }
    },
    {
        id: 'html-table-padding-spacing',
        num: '20.4',
        title: 'Padding & Spacing',
        group: 'Main HTML',
        parent: 'html-tables',
        summary: 'padding فاصله محتوا تا کادر سلول را زیاد می‌کند و border-spacing فاصله بین سلول‌ها را کنترل می‌کند؛ این دو با هم اشتباه نشوند.',
        points: [
            'padding روی th و td برای خوانایی سلول‌ها ضروری است.',
            'border-spacing فقط زمانی کار می‌کند که border-collapse روی separate باشد.',
            'در حالت border-collapse: collapse فاصله بین سلول‌ها وجود ندارد و border-spacing بی‌اثر است.'
        ],
        code: {
            caption: 'پدینگ سلول و فاصله بین سلول‌ها',
            lang: 'html',
            source: `<style>
    table {
        border-collapse: separate;
        border-spacing: 6px;
    }
    th, td {
        border: 1px solid #cbd5e1;
        padding: 12px 16px;
        border-radius: 8px;
    }
</style>

<table>
    <tr><th>محصول</th><th>قیمت</th></tr>
    <tr><td>کتاب</td><td>۱۲۰ هزار</td></tr>
    <tr><td>دفتر</td><td>۴۵ هزار</td></tr>
</table>`
        }
    },
    {
        id: 'html-colspan-rowspan',
        num: '20.5',
        title: 'Colspan & Rowspan',
        group: 'Main HTML',
        parent: 'html-tables',
        summary: 'صفت colspan یک سلول را در چند ستون گسترش می‌دهد و rowspan آن را در چند سطر ادغام می‌کند؛ برای سرستون‌های گروهی و جدول‌های ترکیبی کاربرد دارند.',
        points: [
            'colspan="2" یعنی سلول معادل دو ستون عرض می‌گیرد و همان ردیف باید تعداد سلول کمتری داشته باشد.',
            'rowspan="2" یعنی سلول دو سطر ارتفاع می‌گیرد و در سطر بعد باید آن ستون حذف شود.',
            'اعداد را با محتوای واقعی جدول تطبیق دهید تا ستون‌ها جابه‌جا نشوند.'
        ],
        code: {
            caption: 'ادغام سلول‌ها',
            lang: 'html',
            source: `<style>
    table, th, td { border: 1px solid #cbd5e1; border-collapse: collapse; }
    th, td { padding: 8px 12px; }
</style>

<table>
    <tr>
        <th rowspan="2">نام</th>
        <th colspan="2">نمرات</th>
    </tr>
    <tr>
        <th>ریاضی</th>
        <th>فیزیک</th>
    </tr>
    <tr>
        <td>مریم</td>
        <td>18</td>
        <td>17</td>
    </tr>
    <tr>
        <td>حسین</td>
        <td>15</td>
        <td>16</td>
    </tr>
</table>`
        }
    },
    {
        id: 'html-table-styling',
        num: '20.6',
        title: 'Table Styling',
        group: 'Main HTML',
        parent: 'html-tables',
        summary: 'با CSS می‌توان جدول‌ها را خواناتر کرد: رنگ سرستون، راه‌راه کردن سطرها، هاور و گوشه‌های گرد از رایج‌ترین تکنیک‌ها هستند.',
        points: [
            'استفاده از nth-child(even) برای راه‌راه کردن سطرها خوانایی را افزایش می‌دهد.',
            'hover روی tr به ردیابی راحت‌تر سطر در جدول‌های شلوغ کمک می‌کند.',
            'برای جدول‌های واکنش‌گرا آن را درون div با overflow-x: auto قرار دهید.',
            'اعداد یک ستون را هم‌راستا (مثلاً text-align: left) و با font-variant-numeric: tabular-nums هم‌عرض کنید تا مقایسه راحت‌تر شود.'
        ],
        code: {
            caption: 'جدول استایل‌دار واکنش‌گرا',
            lang: 'html',
            source: `<style>
    .table-wrap { overflow-x: auto; }
    table {
        width: 100%;
        border-collapse: collapse;
        font-size: 14px;
    }
    th {
        background: #0f172a;
        color: #ffffff;
        text-align: right;
        padding: 10px 12px;
    }
    td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; }
    tbody tr:nth-child(even) { background: #f8fafc; }
    tbody tr:hover { background: #ecfdf5; }
</style>

<div class="table-wrap">
    <table>
        <thead><tr><th>نام</th><th>نقش</th><th>وضعیت</th></tr></thead>
        <tbody>
            <tr><td>سارا</td><td>طراح</td><td>فعال</td></tr>
            <tr><td>علی</td><td>برنامه‌نویس</td><td>در مرخصی</td></tr>
            <tr><td>مینا</td><td>تست‌کننده</td><td>فعال</td></tr>
        </tbody>
    </table>
</div>`
        }
    },
    {
        id: 'html-table-colgroup',
        num: '20.7',
        title: 'Table Colgroup',
        group: 'Main HTML',
        parent: 'html-tables',
        summary: 'عناصر colgroup و col برای اعمال استایل روی کل یک ستون بدون تکرار استایل در هر سلول استفاده می‌شوند.',
        points: [
            'colgroup بعد از caption و قبل از thead در جدول قرار می‌گیرد.',
            'هر col می‌تواند span داشته باشد تا چند ستون را با هم پوشش دهد.',
            'ویژگی‌های محدودی مثل background، width و border روی col اعمال می‌شود؛ برای استایل‌های دیگر ممکن است به سلول‌ها نیاز داشته باشید.'
        ],
        code: {
            caption: 'رنگ‌آمیزی ستون‌ها با colgroup',
            lang: 'html',
            source: `<table>
    <colgroup>
        <col style="background-color: #f8fafc; width: 40%;">
        <col style="background-color: #ecfdf5; width: 30%;">
        <col style="background-color: #eff6ff; width: 30%;">
    </colgroup>
    <tr><th>نام</th><th>شهر</th><th>شغل</th></tr>
    <tr><td>سارا</td><td>تهران</td><td>طراح</td></tr>
    <tr><td>علی</td><td>شیراز</td><td>برنامه‌نویس</td></tr>
</table>`
        }
    },
    {
        id: 'html-lists',
        num: '21',
        title: 'HTML Lists',
        group: 'Main HTML',
        summary: 'لیست‌ها برای نمایش مجموعه‌ای از آیتم‌ها استفاده می‌شوند. HTML سه نوع لیست دارد: نامرتب، مرتب و توصیفی.',
        points: [
            'لیست نامرتب (ul) برای آیتم‌هایی که ترتیب خاصی ندارند و با نقطه یا شکل نمایش داده می‌شوند.',
            'لیست مرتب (ol) برای مراحل یا آیتم‌های دارای ترتیب که معمولاً شماره‌گذاری می‌شوند.',
            'لیست توصیفی (dl) برای جفت‌های اصطلاح و توضیح مثل واژه‌نامه به کار می‌رود.',
            'لیست‌ها را می‌توان تودرتو ساخت و با CSS نوع نشانگر را تغییر داد.'
        ],
        code: {
            caption: 'سه نوع لیست',
            lang: 'html',
            source: `<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ul>

<ol>
    <li>فایل را باز کنید</li>
    <li>کد را ویرایش کنید</li>
    <li>ذخیره کنید</li>
</ol>

<dl>
    <dt>DOM</dt>
    <dd>مدل شیء سند برای دسترسی به عناصر صفحه</dd>
    <dt>ARIA</dt>
    <dd>ویژگی‌های دسترس‌پذیری برای رابط‌های وب</dd>
</dl>`
        }
    },
    {
        id: 'html-unordered-lists',
        num: '21.1',
        title: 'Unordered Lists',
        group: 'Main HTML',
        parent: 'html-lists',
        summary: 'لیست نامرتب با تگ ul ساخته می‌شود و هر آیتم آن درون li قرار می‌گیرد. نشانگر پیش‌فرض آن یک دایره توپر است.',
        points: [
            'ویژگی list-style-type شکل نشانگر را عوض می‌کند: disc، circle، square یا none.',
            'برای منوهای ناوبری معمولاً list-style: none و padding: 0 اعمال می‌شود.',
            'لیست تودرتو با قرار دادن ul دیگر داخل یک li ساخته می‌شود.'
        ],
        code: {
            caption: 'لیست نامرتب و تغییر نشانگر',
            lang: 'html',
            source: `<ul style="list-style-type: square;">
    <li>فرانت‌اند
        <ul style="list-style-type: circle;">
            <li>HTML</li>
            <li>CSS</li>
        </ul>
    </li>
    <li>بک‌اند</li>
    <li>دواپس</li>
</ul>`
        }
    },
    {
        id: 'html-ordered-lists',
        num: '21.2',
        title: 'Ordered Lists',
        group: 'Main HTML',
        parent: 'html-lists',
        summary: 'لیست مرتب با تگ ol ساخته می‌شود و برای مراحل، رتبه‌بندی و هر چیزی که ترتیب آن اهمیت دارد مناسب است.',
        points: [
            'صفت type نوع شماره‌گذاری را تعیین می‌کند: 1 عددی، A و a حروف، I و i اعداد رومی.',
            'صفت start عدد شروع و صفت reversed ترتیب معکوس را مشخص می‌کند.',
            'برای تغییر type در CSS می‌توان از list-style-type استفاده کرد.'
        ],
        code: {
            caption: 'لیست مرتب با شماره‌گذاری سفارشی',
            lang: 'html',
            source: `<ol type="A" start="3">
    <li>نصب ویرایشگر</li>
    <li>ایجاد فایل HTML</li>
    <li>باز کردن در مرورگر</li>
</ol>

<ol reversed>
    <li>مقام سوم</li>
    <li>مقام دوم</li>
    <li>مقام اول</li>
</ol>`
        }
    },
    {
        id: 'html-description-lists',
        num: '21.3',
        title: 'Description Lists',
        group: 'Main HTML',
        parent: 'html-lists',
        summary: 'لیست توصیفی با dl ساخته می‌شود و هر آیتم از یک اصطلاح (dt) و توضیح آن (dd) تشکیل می‌شود؛ مناسب واژه‌نامه و مشخصات.',
        points: [
            'dl ظرف اصلی، dt تعریف اصطلاح و dd توضیح آن است.',
            'هر dt می‌تواند چند dd داشته باشد و یک dl می‌تواند چند جفت اصطلاح و توضیح داشته باشد.',
            'برای استایل‌دهی معمولاً dd را با margin-inline-start تنظیم می‌کنند.'
        ],
        code: {
            caption: 'واژه‌نامه با dl',
            lang: 'html',
            source: `<dl>
    <dt>HTML</dt>
    <dd>زبان نشانه‌گذاری ساختار صفحات وب</dd>

    <dt>CSS</dt>
    <dd>زبان استایل‌دهی به صفحات وب</dd>

    <dt>JavaScript</dt>
    <dd>زبان برنامه‌نویسی سمت مرورگر برای تعامل صفحه</dd>
</dl>`
        }
    },
    {
        id: 'html-project-3',
        num: '22',
        title: 'HTML Project III',
        group: 'Main HTML',
        summary: 'در این پروژه یک صفحه برنامه هفتگی با جدول و فهرست وظایف می‌سازید تا جدول‌ها، ادغام سلول‌ها و لیست‌ها را در عمل تمرین کنید.',
        steps: [
            'یک جدول با ستون‌های روز، صبح و عصر بسازید.',
            'سرستون گروهی با colspan یا rowspan به کار ببرید.',
            'یک لیست نامرتب برای اولویت‌های هفته و یک لیست مرتب برای مراحل آماده‌سازی قرار دهید.',
            'جدول را با CSS ساده راه‌راه و خوانا کنید.'
        ],
        code: {
            caption: 'راه‌حل پروژه برنامه هفتگی',
            lang: 'html',
            source: `<style>
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: right; }
    th { background: #f1f5f9; }
    tbody tr:nth-child(even) { background: #f8fafc; }
</style>

<h1>برنامه هفتگی</h1>
<table>
    <thead>
        <tr>
            <th rowspan="2">روز</th>
            <th colspan="2">بازه کاری</th>
        </tr>
        <tr><th>صبح</th><th>عصر</th></tr>
    </thead>
    <tbody>
        <tr><th scope="row">شنبه</th><td>جلسه تیم</td><td>کدنویسی</td></tr>
        <tr><th scope="row">یکشنبه</th><td>بازبینی کد</td><td>مطالعه</td></tr>
        <tr><th scope="row">دوشنبه</th><td>توسعه قابلیت</td><td>رفع باگ</td></tr>
    </tbody>
</table>

<h2>اولویت‌های هفته</h2>
<ul>
    <li>تکمیل صفحه اصلی</li>
    <li>بهینه‌سازی تصاویر</li>
    <li>نوشتن راهنمای کاربر</li>
</ul>

<h2>مراحل انتشار</h2>
<ol>
    <li>آزمایش نهایی</li>
    <li>بارگذاری روی سرور</li>
    <li>بررسی لینک‌ها</li>
</ol>`
        }
    }
);
