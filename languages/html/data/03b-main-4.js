COURSE_LESSONS.push(
    {
        id: 'html-dialog',
        num: '34',
        title: 'HTML Dialog',
        group: 'Main HTML',
        summary: 'عنصر dialog یک پنجره بازشو (مودال یا غیرمودال) بومی HTML است که برای نمایش پیام، فرم یا تأییدیه بدون ساختار پیچیده استفاده می‌شود.',
        points: [
            'برای نمایش مودال از متد showModal() و برای حالت غیرمودال از show() استفاده کنید.',
            'مودال به‌طور خودکار پس‌زمینه را غیرفعال می‌کند و با کلید Escape بسته می‌شود.',
            'فرم داخل dialog با method="dialog" هنگام ارسال، مقدار returnValue را تنظیم و پنجره را می‌بندد.',
            'صفت open پنجره را به‌صورت پیش‌فرض باز نمایش می‌دهد و ::backdrop پس‌زمینه مودال را استایل می‌دهد.'
        ],
        code: {
            caption: 'مودال با dialog',
            lang: 'html',
            source: `<button id="openBtn" type="button">باز کردن پنجره</button>

<dialog id="confirmDialog">
    <h2>تأیید حذف</h2>
    <p>آیا از حذف این مورد مطمئن هستید؟</p>
    <form method="dialog">
        <button value="cancel">انصراف</button>
        <button value="confirm">حذف</button>
    </form>
</dialog>

<style>
    dialog { border: 0; border-radius: 14px; padding: 20px; }
    dialog::backdrop { background: rgba(15, 23, 42, 0.5); }
</style>

<script>
    const dialog = document.getElementById('confirmDialog');
    document.getElementById('openBtn').addEventListener('click', () => {
        dialog.showModal();
    });
    dialog.addEventListener('close', () => {
        console.log('نتیجه:', dialog.returnValue);
    });
</script>`
        }
    },
    {
        id: 'html-details',
        num: '35',
        title: 'HTML Details',
        group: 'Main HTML',
        summary: 'عنصر details یک بخش بازشو و بسته‌شو بومی می‌سازد که کاربر می‌تواند با کلیک محتوای آن را نمایش دهد یا پنهان کند. این عنصر همراه summary برای بخش‌های پرسش‌های متداول بسیار مناسب است.',
        points: [
            'summary عنوان قابل کلیک است و باید اولین فرزند details باشد.',
            'صفت open باعث می‌شود محتوا به‌صورت پیش‌فرض باز نمایش داده شود.',
            'در HTML مدرن صفت name روی details چند آکاردئون را هم‌گروه می‌کند؛ با باز شدن یکی، بقیه همان گروه بسته می‌شوند.',
            'مرورگر باز و بسته شدن را بدون JavaScript مدیریت می‌کند.',
            'می‌توان detailsها را تودرتو کرد و با CSS و ::marker ظاهرشان را تغییر داد.'
        ],
        code: {
            caption: 'بخش پرسش‌های متداول با details',
            lang: 'html',
            source: `<details open>
    <summary>HTML چیست؟</summary>
    <p>HTML زبان نشانه‌گذاری ساختار صفحات وب است.</p>
</details>

<details>
    <summary>تفاوت HTML و CSS چیست؟</summary>
    <p>HTML ساختار و CSS ظاهر صفحه را تعیین می‌کند.</p>
</details>

<details>
    <summary>آیا برای باز و بسته شدن به JavaScript نیاز است؟</summary>
    <p>خیر، مرورگر این کار را به‌صورت بومی انجام می‌دهد.</p>
</details>`
        }
    },
    {
        id: 'html-style-guide',
        num: '36',
        title: 'HTML Style Guide',
        group: 'Main HTML',
        summary: 'رعایت یک سبک یکدست در نوشتن HTML خوانایی، نگهداری و همکاری تیمی را بهبود می‌بخشد. این اصول ساده در همه پروژه‌ها قابل استفاده‌اند.',
        points: [
            'نام تگ‌ها و صفت‌ها را با حروف کوچک بنویسید.',
            'مقادیر صفت‌ها را در کوتیشن دوگانه قرار دهید و صفت‌ها را با فاصله از هم جدا کنید.',
            'برای هر سطح تودرتویی از تورفتگی یکدست (معمولاً دو یا چهار فاصله) استفاده کنید.',
            'از صفات style درون‌خطی تا حد امکان پرهیز کنید و استایل‌ها را به CSS بسپارید.',
            'برای کلاس‌ها و شناسه‌ها نام‌های معنادار و توصیفی انتخاب کنید و از نام‌های عمومی مثل box یا style بپرهیزید.'
        ],
        code: {
            caption: 'نمونه کد تمیز و استاندارد',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>صفحه نمونه</title>
    <link rel="stylesheet" href="styles/main.css">
</head>
<body>
    <header class="site-header">
        <h1 class="site-title">عنوان سایت</h1>
    </header>

    <main class="page-content">
        <p>یک پاراگراف خوانا با ساختار درست.</p>
    </main>

    <script src="scripts/app.js" defer></script>
</body>
</html>`
        },
        tip: 'برای بررسی خطاهای ساختاری HTML از اعتبارسنج W3C در validator.w3.org و برای بررسی زنده عناصر از پنل Elements در DevTools مرورگر استفاده کنید.'
    },
    {
        id: 'html-entities',
        num: '37',
        title: 'HTML Entities',
        group: 'Main HTML',
        summary: 'موجودیت‌ها (Entities) کاراکترهای ویژه‌ای را نمایش می‌دهند که در HTML معنای خاصی دارند یا روی صفحه‌کلید به‌راحتی در دسترس نیستند. هر موجودیت با & شروع و با ; پایان می‌یابد.',
        points: [
            'برای نمایش خود کاراکترهای <، > و & باید از &lt;، &gt; و &amp; استفاده کنید.',
            '&quot; برای کوتیشن دوگانه، &apos; برای کوتیشن تک و &nbsp; برای فاصله بدون شکست است.',
            'موجودیت‌های نام‌دار مثل &copy; و &euro; خواناتر از کدهای عددی هستند.',
            'موجودیت عددی به شکل &#169; یا &#xA9; نیز معتبر است.'
        ],
        table: {
            headers: ['موجودیت', 'خروجی', 'کاربرد'],
            rows: [
                ['&lt;', '<', 'نمایش علامت کوچکتر'],
                ['&gt;', '>', 'نمایش علامت بزرگتر'],
                ['&amp;', '&', 'نمایش آمپرسند'],
                ['&quot;', '"', 'نمایش کوتیشن دوگانه'],
                ['&nbsp;', ' ', 'فاصله بدون شکست خط'],
                ['&copy;', '©', 'علامت کپی‌رایت'],
                ['&euro;', '€', 'نماد یورو'],
                ['&#169;', '©', 'فرم عددی موجودیت']
            ]
        },
        code: {
            caption: 'استفاده از موجودیت‌ها',
            lang: 'html',
            source: `<p>برای نمایش تگ &lt;div&gt; از موجودیت استفاده می‌کنیم.</p>
<p>شرکت &copy; 1404 — قیمت: 10&euro;</p>
<p>متن&nbsp;بدون&nbsp;شکست در یک خط می‌ماند.</p>
<p>عبارت &quot;HTML&quot; و &lt;strong&gt;مهم&lt;/strong&gt;</p>`
        }
    },
    {
        id: 'html-symbols',
        num: '38',
        title: 'HTML Symbols',
        group: 'Main HTML',
        summary: 'HTML مجموعه بزرگی از موجودیت‌ها برای نمادهای ریاضی، فنی، ارزی و فلش‌ها دارد که با فونت استاندارد UTF-8 در همه مرورگرها نمایش داده می‌شوند.',
        points: [
            'نمادهای ارزی مثل &euro;، &pound;، &yen; و &cent; پشتیبانی می‌شوند.',
            'نمادهای ریاضی مثل &sum;، &prod;، &infin;، &radic; و &pi; وجود دارند.',
            'فلش‌ها با &larr;، &rarr;، &uarr; و &darr; و نمادهای تجاری با &trade;، &copy; و &reg; نمایش داده می‌شوند.',
            'می‌توان کاراکتر یونیکد را مستقیم در متن UTF-8 نیز نوشت؛ اما موجودیت‌ها خوانایی کد را بهتر می‌کنند.'
        ],
        table: {
            headers: ['موجودیت', 'نماد', 'توضیح'],
            rows: [
                ['&copy;', '©', 'کپی‌رایت'],
                ['&reg;', '®', 'علامت ثبت‌شده'],
                ['&trade;', '™', 'نماد تجاری'],
                ['&euro;', '€', 'یورو'],
                ['&pound;', '£', 'پوند'],
                ['&yen;', '¥', 'ین'],
                ['&infin;', '∞', 'بی‌نهایت'],
                ['&pi;', 'π', 'عدد پی'],
                ['&larr;', '←', 'فلش چپ'],
                ['&rarr;', '→', 'فلش راست']
            ]
        },
        code: {
            caption: 'نمادها در متن',
            lang: 'html',
            source: `<p>قیمت: 25&euro; — تخفیف ویژه &trade;</p>
<p>مساحت دایره: &pi; &times; r<sup>2</sup></p>
<p>مجموع: &sum; x<sub>i</sub> = 10</p>
<p>مرحله بعد &rarr; ثبت اطلاعات</p>`
        }
    },
    {
        id: 'html-emojis',
        num: '39',
        title: 'HTML Emojis',
        group: 'Main HTML',
        summary: 'ایموجی‌ها کاراکترهای یونیکد هستند و در HTML با انکودینگ UTF-8 مستقیماً در متن یا با کد عددی نمایش داده می‌شوند.',
        points: [
            'برای نمایش صحیح ایموجی‌ها باید <meta charset="UTF-8"> در head وجود داشته باشد.',
            'ایموجی را می‌توان مستقیم نوشت یا از موجودیت عددی مثل &#128512; استفاده کرد.',
            'توجه کنید که ایموجی‌ها در مرورگر و سیستم‌عامل‌های مختلف ظاهر متفاوتی دارند و برای انتقال معنا نباید تنها به آن‌ها تکیه کرد.',
            'در صفحه‌خوان‌ها ایموجی ممکن است خوانده شود؛ برای آیکون‌های تزئینی از aria-hidden استفاده کنید.'
        ],
        code: {
            caption: 'ایموجی به دو روش',
            lang: 'html',
            source: `<head>
    <meta charset="UTF-8">
</head>
<body>
    <p>ایموجی مستقیم: 😀 🚀 ❤️</p>
    <p>ایموجی با کد عددی: &#128512; &#128640;</p>
    <p>اندازه بزرگ‌تر:</p>
    <p style="font-size: 32px;">😀</p>
    <button type="button">ذخیره <span aria-hidden="true">💾</span></button>
</body>`
        }
    },
    {
        id: 'html-character-sets',
        num: '40',
        title: 'HTML Character Sets',
        group: 'Main HTML',
        summary: 'مجموعه کاراکترها (Character Set) تعیین می‌کند مرورگر بایت‌های فایل را چگونه به حروف، اعداد و نمادها تبدیل کند. انکودینگ UTF-8 تقریباً همه زبان‌ها را پشتیبانی می‌کند.',
        points: [
            'اعلان <meta charset="UTF-8"> باید در ابتدای head قرار گیرد تا مرورگر زودتر انکودینگ را تشخیص دهد.',
            'ASCII فقط 128 کاراکتر انگلیسی اولیه را پوشش می‌دهد و برای فارسی کافی نیست.',
            'ISO-8859-1 کاراکترهای اروپای غربی و Windows-1256 کاراکترهای عربی/فارسی را پوشش می‌دهند، اما UTF-8 استاندارد جهانی است.',
            'همیشه فایل را واقعاً با همان انکودینگی که در متا اعلام کردید ذخیره کنید.'
        ],
        table: {
            headers: ['مجموعه کاراکتر', 'پوشش', 'وضعیت'],
            rows: [
                ['ASCII', 'انگلیسی پایه', 'قدیمی و محدود'],
                ['ISO-8859-1', 'اروپای غربی', 'قدیمی'],
                ['Windows-1256', 'عربی و فارسی', 'منطقه‌ای'],
                ['UTF-8', 'کل یونیکد و همه زبان‌ها', 'استاندارد توصیه‌شده']
            ]
        },
        code: {
            caption: 'اعلام UTF-8',
            lang: 'html',
            source: `<head>
    <meta charset="UTF-8">
    <title>صفحه فارسی</title>
</head>
<body>
    <p>سلام! این متن فارسی، عربی، انگلیسی و ژاپنی را پشتیبانی می‌کند: こんにちは</p>
</body>`
        }
    },
    {
        id: 'html-languages',
        num: '41',
        title: 'HTML Languages',
        group: 'Main HTML',
        summary: 'صفت lang زبان محتوای عنصر را مشخص می‌کند و صفت dir جهت متن را تعیین می‌کند. این دو برای تلفظ صحیح صفحه‌خوان‌ها، ترجمه و چیدمان صحیح متن حیاتی هستند.',
        points: [
            'کدهای رایج زبان: fa برای فارسی، en برای انگلیسی، ar برای عربی.',
            'lang را روی html قرار دهید و برای بخش‌های زبان متفاوت روی همان عنصر مشخص کنید.',
            'dir مقادیر rtl، ltr و auto را می‌پذیرد؛ auto جهت را از محتوا تشخیص می‌دهد.',
            'عنصر bdi برای جداکردن متنی با جهت مخالف و bdo برای بازنویسی اجباری جهت کاربرد دارد.'
        ],
        code: {
            caption: 'زبان و جهت متن',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>زبان‌ها</title>
</head>
<body>
    <p>این یک متن فارسی راست‌به‌چپ است.</p>
    <p lang="en" dir="ltr">This is an English paragraph.</p>
    <p>کلمه <bdi>Hello</bdi> داخل متن فارسی درست نمایش داده می‌شود.</p>
    <p><bdo dir="ltr">متن با جهت اجباری چپ‌به‌راست</bdo></p>
</body>
</html>`
        }
    },
    {
        id: 'html-url-encoding',
        num: '42',
        title: 'HTML URL Encoding',
        group: 'Main HTML',
        summary: 'آدرس‌های URL فقط می‌توانند شامل کاراکترهای مجاز باشند. URL Encoding کاراکترهای خاص، فاصله و حروف غیرانگلیسی را به قالب درصدی (Percent-Encoding) تبدیل می‌کند.',
        points: [
            'هر کاراکتر غیرمجاز با علامت % و دو رقم هگزادسیمال جایگزین می‌شود؛ مثل فاصله → %20.',
            'کاراکترهای رزروشده مثل ?، &، = و / نقش جداکننده دارند و اگر بخشی از داده باشند باید کدگذاری شوند.',
            'در JavaScript توابع encodeURIComponent برای مقادیر کوئری و encodeURI برای کل آدرس استفاده می‌شوند.',
            'اطلاعات حساس را در URL قرار ندهید، چون در تاریخچه مرورگر و لاگ سرور ثبت می‌شود.'
        ],
        table: {
            headers: ['کاراکتر', 'کدگذاری', 'نکته'],
            rows: [
                ['فاصله', '%20', 'یا + در فرم‌ها'],
                ['&', '%26', 'جداکننده پارامتر در URL'],
                ['=', '%3D', 'مقدار پارامتر'],
                ['?', '%3F', 'شروع بخش کوئری'],
                ['#', '%23', 'شروع fragment'],
                ['/', '%2F', 'جداکننده مسیر'],
                ['فارسی «س»', '%D8%B3', 'UTF-8 کدگذاری‌شده']
            ]
        },
        code: {
            caption: 'کدگذاری URL در JavaScript',
            lang: 'html',
            source: `<a href="search.html?q=%D8%A2%D9%85%D9%88%D8%B2%D8%B4%20HTML">جستجوی آموزش HTML</a>

<script>
    const query = 'آموزش HTML & CSS';
    const url = 'https://example.com/search?q=' + encodeURIComponent(query);
    console.log(url);
    console.log(decodeURIComponent('%D8%B3%D9%84%D8%A7%D9%85'));
</script>`
        }
    },
    {
        id: 'html-performance',
        num: '43',
        title: 'HTML Performance',
        group: 'Main HTML',
        summary: 'سرعت بارگذاری صفحه بر تجربه کاربری، نرخ پرش و رتبه در جستجو تاثیر مستقیم دارد. بخش بزرگی از بهینه‌سازی از خود HTML و ترتیب بارگذاری منابع آغاز می‌شود.',
        points: [
            'از loading="lazy" برای تصاویر و iframeهای پایین صفحه استفاده کنید و برای عناصر مهم بالای صفحه loading="eager" یا fetchpriority="high" قرار دهید.',
            'تعیین width و height برای تصاویر از پرش چیدمان (CLS) جلوگیری می‌کند.',
            'اسکریپت‌ها را با defer یا async بارگذاری کنید تا رندر صفحه مسدود نشود.',
            'برای منابع حیاتی مثل فونت و CSS از preconnect و preload استفاده کنید و CSS بحرانی را درون‌خطی قرار دهید.',
            'حجم HTML را با حذف کامنت‌ها و کد اضافه کم کنید و از تصاویر فرمت مدرن مثل WebP/AVIF استفاده کنید.'
        ],
        code: {
            caption: 'بهینه‌سازی بارگذاری منابع',
            lang: 'html',
            source: `<head>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preload" href="fonts/main.woff2" as="font" type="font/woff2" crossorigin>
    <script src="app.js" defer></script>
</head>
<body>
    <img src="hero.webp" alt="بخش اصلی" width="1200" height="600" fetchpriority="high">
    <img src="gallery-1.webp" alt="تصویر گالری" width="600" height="400" loading="lazy">
    <img src="gallery-2.webp" alt="تصویر گالری" width="600" height="400" loading="lazy">
</body>`
        }
    },
    {
        id: 'html-seo',
        num: '44',
        title: 'HTML SEO',
        group: 'Main HTML',
        summary: 'سئوی فنی با HTML معنایی، متادیتای درست و ساختار قابل‌فهم برای خزنده‌ها آغاز می‌شود. موتورهای جستجو از HTML برای درک محتوا و ارتباط صفحات استفاده می‌کنند.',
        points: [
            'برای هر صفحه عنوان یکتا (title) و توضیح مناسب (meta description) بنویسید.',
            'از ساختار سلسله‌مراتبی تیترها با یک h1 در هر صفحه استفاده کنید.',
            'عناصر معنایی مثل header، nav، main، article و footer به خزنده‌ها در تشخیص بخش‌های صفحه کمک می‌کنند.',
            'برای تصاویر متن alt توصیفی بنویسید و برای جلوگیری از محتوای تکراری از link rel="canonical" استفاده کنید.',
            'با داده ساختاریافته (Schema.org به‌صورت JSON-LD) می‌توانید اطلاعات محصول، مقاله و پرسش‌ها را به موتور جستجو معرفی کنید.'
        ],
        code: {
            caption: 'متادیتای سئو و داده ساختاریافته',
            lang: 'html',
            source: `<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>آموزش HTML از صفر تا پیشرفته | آکادمی وب</title>
    <meta name="description" content="آموزش کامل HTML با مثال‌های عملی برای شروع طراحی وب.">
    <link rel="canonical" href="https://example.com/html-tutorial">
    <meta property="og:title" content="آموزش HTML">
    <meta property="og:description" content="دوره کامل HTML برای مبتدیان">
    <meta property="og:image" content="https://example.com/cover.jpg">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://example.com/html-tutorial">
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "آموزش HTML از صفر تا پیشرفته",
        "author": { "@type": "Person", "name": "علی رضایی" }
    }
    </script>
</head>`
        }
    }
);
