COURSE_LESSONS.push(
    {
        id: 'html-block-inline',
        num: '23',
        title: 'HTML Block & Inline',
        group: 'Main HTML',
        summary: 'عناصر HTML از نظر رفتار در چیدمان به دو دسته اصلی بلوکی و درون‌خطی تقسیم می‌شوند. این تفاوت پایه درک چیدمان صفحه است.',
        points: [
            'عنصر بلوکی از خط جدید شروع می‌شود و تمام عرض در دسترس را اشغال می‌کند؛ مثل div، p، h1 و section.',
            'عنصر درون‌خطی فقط به اندازه محتوای خود فضا می‌گیرد و درون متن جریان دارد؛ مثل span، a، strong و img.',
            'با CSS می‌توان رفتار نمایش را تغییر داد: display: block، inline، inline-block، flex یا none.',
            'div و span به‌تنهایی معنای خاصی ندارند و برای گروه‌بندی محتوا استفاده می‌شوند.'
        ],
        table: {
            headers: ['ویژگی', 'Block', 'Inline'],
            rows: [
                ['شروع خط', 'خط جدید', 'در همان خط'],
                ['عرض', 'تمام عرض موجود', 'به اندازه محتوا'],
                ['ابعاد width/height', 'قابل تنظیم', 'بی‌اثر در عناصر غیرجایگزین مثل span؛ در img اعمال می‌شود'],
                ['مثال', 'div, p, ul, header', 'span, a, strong, img']
            ]
        },
        code: {
            caption: 'مقایسه بلوکی و درون‌خطی',
            lang: 'html',
            source: `<div style="background: #eff6ff; padding: 10px;">
    این div یک عنصر بلوکی است و تمام عرض را می‌گیرد.
</div>
<p>
    درون این متن یک <span style="color: red;">span قرمز</span>
    و یک <a href="#">لینک</a> قرار دارد.
</p>`
        }
    },
    {
        id: 'html-div',
        num: '24',
        title: 'HTML Div',
        group: 'Main HTML',
        summary: 'تگ div یک ظرف بلوکی عمومی برای گروه‌بندی عناصر و ایجاد بخش‌های مختلف صفحه است و با CSS چیدمان و استایل می‌گیرد.',
        points: [
            'div به‌خودی‌خود معنایی ندارد؛ اگر معنای مناسب‌تری مثل header، main، section یا article وجود دارد از آن استفاده کنید.',
            'div ظرف رایج برای ساخت ستون‌ها، کارت‌ها، ظرف واکنش‌گرا و wrapper است.',
            'می‌توان چند div را تودرتو کرد، اما زیاده‌روی در تودرتویی ساختار را پیچیده می‌کند.'
        ],
        code: {
            caption: 'گروه‌بندی بخش‌ها با div',
            lang: 'html',
            source: `<div class="container">
    <div class="row">
        <div class="card">
            <h3>کارت اول</h3>
            <p>توضیح کوتاه</p>
        </div>
        <div class="card">
            <h3>کارت دوم</h3>
            <p>توضیح کوتاه</p>
        </div>
    </div>
</div>

<style>
    .container { max-width: 900px; margin: 0 auto; padding: 16px; }
    .row { display: flex; gap: 16px; }
    .card { flex: 1; padding: 16px; border: 1px solid #e2e8f0; border-radius: 12px; }
</style>`
        }
    },
    {
        id: 'html-classes',
        num: '25',
        title: 'HTML Classes',
        group: 'Main HTML',
        summary: 'صفت class یک یا چند نام برای گروه‌بندی عناصر مشابه تعیین می‌کند تا با CSS یا JavaScript به همه آن‌ها به‌صورت یکسان دسترسی داشته باشید.',
        points: [
            'یک عنصر می‌تواند چند کلاس داشته باشد که با فاصله از هم جدا می‌شوند: class="card featured".',
            'نام کلاس‌ها به بزرگی و کوچکی حروف حساس است.',
            'در CSS با نقطه (.card) و در JavaScript با querySelectorAll(".card") یا classList انتخاب می‌شوند.',
            'از کلاس برای عناصری که استایل مشترک دارند استفاده کنید و برای عناصر یکتا از id.'
        ],
        code: {
            caption: 'کلاس‌ها در CSS و JavaScript',
            lang: 'html',
            source: `<style>
    .note {
        padding: 12px;
        border-radius: 10px;
        background: #f8fafc;
        border: 1px solid #e2e8f0;
    }
    .note.warning {
        background: #fef9c3;
        border-color: #fde047;
    }
</style>

<p class="note">یک یادداشت ساده</p>
<p class="note warning">یک یادداشت هشدار</p>

<script>
    const items = document.querySelectorAll('.note');
    console.log('تعداد یادداشت‌ها:', items.length);
</script>`
        }
    },
    {
        id: 'html-id',
        num: '26',
        title: 'HTML Id',
        group: 'Main HTML',
        summary: 'صفت id یک شناسه یکتا برای یک عنصر در کل صفحه تعیین می‌کند. این شناسه در CSS، JavaScript و لینک‌های داخلی (#id) استفاده می‌شود.',
        points: [
            'مقدار id باید در هر سند یکتا باشد؛ دو عنصر نباید یک id مشترک داشته باشند.',
            'در CSS با #main-header و در JavaScript با getElementById انتخاب می‌شود.',
            'از id برای لینک‌های داخلی، اتصال label به input/for و برچسب aria-labelledby استفاده کنید.',
            'برای استایل‌دهی بهتر است از کلاس استفاده کنید؛ id اولویت بالاتری در CSS دارد و بازنویسی استایل را سخت می‌کند.'
        ],
        table: {
            headers: ['ویژگی', 'class', 'id'],
            rows: [
                ['تعداد مجاز در صفحه', 'چندین عنصر', 'فقط یک عنصر'],
                ['انتخابگر CSS', '.name', '#name'],
                ['انتخابگر JS', 'querySelectorAll', 'getElementById'],
                ['کاربرد اصلی', 'گروه‌بندی استایل', 'یکتا بودن و لینک داخلی']
            ]
        },
        code: {
            caption: 'استفاده از id',
            lang: 'html',
            source: `<style>
    #main-header { background: #0f172a; color: #fff; padding: 16px; }
</style>

<header id="main-header">
    <h1>عنوان سایت</h1>
</header>

<label for="username">نام کاربری:</label>
<input id="username" type="text">

<script>
    const header = document.getElementById('main-header');
    console.log(header.textContent);
</script>`
        }
    },
    {
        id: 'html-project-4',
        num: '27',
        title: 'HTML Project IV',
        group: 'Main HTML',
        summary: 'در این پروژه یک صفحه فرود (Landing) ساده برای معرفی یک محصول می‌سازید و از div، کلاس‌ها، id و ساختاردهی صفحه استفاده می‌کنید.',
        steps: [
            'یک بخش hero با id و کلاس بسازید که عنوان محصول، توضیح کوتاه و دکمه اقدام داشته باشد.',
            'سه کارت ویژگی را با div و کلاس مشترک ایجاد کنید.',
            'یک نوار پایانی یا بخش تماس اضافه کنید.',
            'با CSS ساده رنگ، فاصله‌ها و چیدمان فلکس را تنظیم کنید.'
        ],
        code: {
            caption: 'راه‌حل پروژه صفحه فرود',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>معرفی محصول</title>
    <style>
        body { font-family: Tahoma, sans-serif; margin: 0; background: #f8fafc; color: #1e293b; }
        #hero { background: #0f172a; color: #fff; padding: 56px 24px; text-align: center; }
        #hero h1 { margin: 0 0 12px; font-size: 28px; }
        .btn { display: inline-block; margin-top: 16px; padding: 10px 22px; border-radius: 10px; background: #10b981; color: #06281f; }
        .features { max-width: 900px; margin: 32px auto; padding: 0 16px; display: flex; gap: 16px; flex-wrap: wrap; }
        .feature-card { flex: 1 1 220px; background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; }
        footer { text-align: center; padding: 24px; font-size: 13px; color: #64748b; }
    </style>
</head>
<body>
    <section id="hero">
        <h1>مدیریت پروژه‌ها، ساده‌تر از همیشه</h1>
        <p>ابزاری سبک برای برنامه‌ریزی کارهای روزانه تیم شما.</p>
        <a class="btn" href="#features">دیدن ویژگی‌ها</a>
    </section>

    <section id="features" class="features">
        <div class="feature-card">
            <h2>سریع</h2>
            <p>رابط کاربری سبک و بدون پیچیدگی.</p>
        </div>
        <div class="feature-card">
            <h2>همکاری</h2>
            <p>کار هم‌زمان اعضای تیم روی پروژه.</p>
        </div>
        <div class="feature-card">
            <h2>گزارش</h2>
            <p>نمای کلی از پیشرفت کارها.</p>
        </div>
    </section>

    <footer>تماس با ما: hello@example.com</footer>
</body>
</html>`
        }
    },
    {
        id: 'html-global-attributes',
        num: '28',
        title: 'HTML Global Attributes',
        group: 'Main HTML',
        summary: 'صفت‌های سراسری روی همه عناصر HTML قابل استفاده هستند و اطلاعات عمومی مثل شناسه، زبان، استایل، راهنمای ابزار و دسترس‌پذیری را فراهم می‌کنند.',
        points: [
            'id، class، style، title و lang روی تقریباً همه عناصر کاربرد دارند.',
            'hidden عنصر را از نمایش مخفی می‌کند، contenteditable محتوا را قابل ویرایش می‌کند و inert عنصر و زیرمجموعه‌هایش را غیرفعال و از دسترس کیبورد و صفحه‌خوان خارج می‌کند.',
            'صفت‌های data-* برای نگهداری داده سفارشی در HTML و خواندن آن با dataset در JavaScript استفاده می‌شوند.',
            'accesskey میانبر صفحه‌کلید و tabindex ترتیب فوکوس را کنترل می‌کند؛ draggable و spellcheck رفتارهای دیگری را تنظیم می‌کنند.'
        ],
        table: {
            headers: ['صفت', 'کاربرد'],
            rows: [
                ['id / class', 'شناسه یکتا و گروه‌بندی استایل'],
                ['lang / dir', 'زبان و جهت متن'],
                ['title', 'راهنمای ابزار هنگام هاور'],
                ['hidden', 'مخفی کردن عنصر'],
                ['contenteditable', 'قابل ویرایش کردن محتوا'],
                ['inert', 'غیرفعال‌کردن تعامل و دسترسی به عنصر'],
                ['data-*', 'نگهداری داده سفارشی'],
                ['tabindex', 'ترتیب فوکوس با کیبورد'],
                ['draggable', 'فعال‌کردن کشیدن و رها کردن']
            ]
        },
        code: {
            caption: 'چند صفت سراسری',
            lang: 'html',
            source: `<p title="راهنمای ابزار">روی این متن هاور کنید.</p>
<div contenteditable="true" style="border: 1px dashed #94a3b8; padding: 10px;">
    این متن قابل ویرایش است.
</div>
<p hidden>این پاراگراف نمایش داده نمی‌شود.</p>
<button data-user-id="42" data-role="admin">جزئیات کاربر</button>

<script>
    const btn = document.querySelector('button');
    console.log(btn.dataset.userId); // 42
</script>`
        }
    },
    {
        id: 'html-buttons',
        num: '29',
        title: 'HTML Buttons',
        group: 'Main HTML',
        summary: 'عنصر button برای اقدامات تعاملی در صفحه استفاده می‌شود و می‌تواند فرم ارسال کند، محتوا را تغییر دهد یا رویداد JavaScript اجرا کند.',
        points: [
            'صفت type نوع دکمه را مشخص می‌کند: button (بدون رفتار پیش‌فرض)، submit (ارسال فرم) و reset (بازنشانی فرم).',
            'در فرم‌ها همیشه type را صریح بنویسید، زیرا پیش‌فرض button در فرم submit است.',
            'button می‌تواند محتوای HTML مثل تصویر و آیکون داشته باشد، در حالی که input type=button فقط متن می‌پذیرد.',
            'با disabled می‌توان دکمه را غیرفعال کرد و برای دسترس‌پذیری متن واضح قرار دهید.'
        ],
        code: {
            caption: 'انواع دکمه و رویداد کلیک',
            lang: 'html',
            source: `<button type="button">دکمه معمولی</button>
<button type="submit">ارسال فرم</button>
<button type="reset">پاک کردن فرم</button>
<button type="button" disabled>غیرفعال</button>

<button type="button" id="welcomeBtn">پیام خوش‌آمد</button>

<script>
    document.getElementById('welcomeBtn').addEventListener('click', () => {
        alert('سلام!');
    });

    const counterBtn = document.createElement('button');
    counterBtn.type = 'button';
    counterBtn.textContent = 'شمارنده: 0';
    let count = 0;
    counterBtn.addEventListener('click', () => {
        count += 1;
        counterBtn.textContent = 'شمارنده: ' + count;
    });
    document.body.appendChild(counterBtn);
</script>`
        }
    },
    {
        id: 'html-iframes',
        num: '30',
        title: 'HTML Iframes',
        group: 'Main HTML',
        summary: 'تگ iframe یک صفحه HTML دیگر را درون قاب مستقل داخل صفحه فعلی نمایش می‌دهد؛ برای جاسازی نقشه، ویدئو یا محتوای سایت دیگر کاربرد دارد.',
        points: [
            'صفت src آدرس صفحه، title توضیح دسترس‌پذیری و width/height ابعاد را تعیین می‌کنند.',
            'صفت sandbox اجرای اسکریپت‌ها و فرم‌های داخل iframe را محدود می‌کند و برای محتوای خارجی مهم است.',
            'allowfullscreen برای ویدئوها و loading="lazy" برای بارگذاری به‌تعویق‌افتاده مفید است.',
            'اگر مرورگر iframe را پشتیبانی نکند، متن داخل تگ نمایش داده می‌شود.'
        ],
        code: {
            caption: 'جاسازی یک صفحه با iframe',
            lang: 'html',
            source: `<iframe
    src="https://example.com/widget"
    title="نقشه موقعیت دفتر"
    width="600"
    height="350"
    loading="lazy"
    sandbox="allow-scripts"
    style="border: 1px solid #e2e8f0; border-radius: 12px;">
    مرورگر شما از iframe پشتیبانی نمی‌کند.
</iframe>`
        },
        tip: 'ترکیب allow-scripts و allow-same-origin برای محتوای هم‌مبدأ امنیت sandbox را از بین می‌برد؛ فقط مجوزهای لازم را بدهید و به محتوای خارجی اعتماد کامل نکنید.'
    },
    {
        id: 'html-javascript',
        num: '31',
        title: 'HTML JavaScript',
        group: 'Main HTML',
        summary: 'با تگ script می‌توان کد JavaScript را در صفحه HTML اجرا کرد و صفحه را پویا و تعاملی ساخت. JavaScript می‌تواند محتوا، استایل و رفتار عناصر را تغییر دهد.',
        points: [
            'کد درون <script> یا در فایل جداگانه با src اجرا می‌شود؛ برای پروژه‌ها فایل جدا بهتر است.',
            'قرار دادن script در انتهای body یا استفاده از defer باعث می‌شود DOM قبل از اجرای کد آماده باشد.',
            'با document.getElementById و addEventListener می‌توان به عناصر دسترسی داشت و به رویدادها پاسخ داد.',
            'تگ noscript برای کاربرانی که JavaScript را غیرفعال کرده‌اند پیام جایگزین نشان می‌دهد.'
        ],
        code: {
            caption: 'تعامل با دکمه و تغییر محتوا',
            lang: 'html',
            source: `<h2 id="title">سلام</h2>
<button id="changeBtn" type="button">تغییر متن</button>

<script>
    const title = document.getElementById('title');
    const btn = document.getElementById('changeBtn');

    btn.addEventListener('click', () => {
        title.textContent = 'متن تغییر کرد!';
        title.style.color = '#047857';
    });
</script>

<noscript>برای امکانات تعاملی، JavaScript را فعال کنید.</noscript>`
        }
    },
    {
        id: 'html-file-paths',
        num: '32',
        title: 'HTML File Paths',
        group: 'Main HTML',
        summary: 'مسیر فایل محل منابعی مثل تصویر، استایل و اسکریپت را مشخص می‌کند. مسیرها می‌توانند نسبی یا مطلق باشند.',
        points: [
            'مسیر نسبی نسبت به فایل HTML فعلی محاسبه می‌شود: image.jpg در همان پوشه و images/logo.png در پوشه زیر.',
            'با ../ به پوشه والد می‌رویم؛ مثلاً ../assets/style.css.',
            'مسیر مطلق کامل شامل پروتکل و دامنه است: https://example.com/img.jpg.',
            'مسیر شروع‌شده با / نسبت به ریشه دامنه است، نه ریشه فایل سیستم.'
        ],
        table: {
            headers: ['مسیر', 'معنی'],
            rows: [
                ['logo.png', 'فایل در همان پوشه صفحه'],
                ['images/logo.png', 'پوشه images داخل پوشه فعلی'],
                ['../style.css', 'یک پوشه بالاتر'],
                ['/assets/app.js', 'از ریشه دامنه'],
                ['https://cdn.example.com/lib.js', 'آدرس کامل خارجی']
            ]
        },
        code: {
            caption: 'نمونه مسیرها در پروژه',
            lang: 'html',
            source: `<!-- ساختار:
     project/
       index.html
       assets/style.css
       images/logo.png
       pages/about.html -->

<img src="images/logo.png" alt="لوگو">
<link rel="stylesheet" href="assets/style.css">
<script src="assets/app.js" defer></script>`
        }
    },
    {
        id: 'html-head',
        num: '33',
        title: 'HTML Head',
        group: 'Main HTML',
        summary: 'بخش head شامل اطلاعات فراداده صفحه است که مستقیماً در بدنه نمایش داده نمی‌شود اما برای مرورگر، موتورهای جستجو و دستگاه‌ها اهمیت دارد.',
        points: [
            'meta charset انکودینگ UTF-8 را تعیین می‌کند و متا viewport صفحه را واکنش‌گرا می‌کند.',
            'تگ title عنوان صفحه و meta description خلاصه آن برای نتایج جستجو است.',
            'link برای فاوآیکون، فونت و فایل CSS و style برای CSS داخلی استفاده می‌شود.',
            'base آدرس پایه لینک‌های نسبی را تعیین می‌کند و بهتر است کم استفاده شود.'
        ],
        code: {
            caption: 'ساختار کامل head',
            lang: 'html',
            source: `<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="آموزش کامل HTML از مقدماتی تا پیشرفته">
    <meta name="author" content="تیم توسعه">
    <title>آموزش HTML | آکادمی وب</title>
    <link rel="icon" href="/favicon.svg" type="image/svg+xml">
    <link rel="stylesheet" href="style.css">
    <style>
        body { margin: 0; }
    </style>
</head>`
        }
    },
    {
        id: 'html-layout',
        num: '34',
        title: 'HTML Layout',
        group: 'Main HTML',
        summary: 'چیدمان صفحه تعیین می‌کند بخش‌های مختلف مثل سربرگ، ناوبری، محتوا و پابرگ کجا قرار بگیرند. روش‌های اصلی چیدمان در وب شامل جریان عادی، float، flexbox و grid هستند.',
        points: [
            'ساختار معنایی با header، nav، main، aside و footer پایه خوبی برای هر چیدمان است.',
            'فلکس‌باکس برای چیدمان یک‌بعدی (ردیف یا ستون) و گرید برای چیدمان دوبعدی مناسب‌اند.',
            'float امروزه بیشتر برای جلوگیری از جریان متن دور تصویر استفاده می‌شود و برای چیدمان اصلی توصیه نمی‌شود.',
            'چیدمان واکنش‌گرا با ترکیب روش‌های مدرن و media query ساخته می‌شود.'
        ],
        code: {
            caption: 'اسکلت کلی چیدمان',
            lang: 'html',
            source: `<body>
    <header>سربرگ</header>
    <nav>منوی ناوبری</nav>
    <div class="content">
        <main>محتوای اصلی</main>
        <aside>نوار کناری</aside>
    </div>
    <footer>پابرگ</footer>
</body>`
        }
    },
    {
        id: 'html-layouts',
        num: '34.1',
        title: 'Layouts',
        group: 'Main HTML',
        parent: 'html-layout',
        summary: 'در چیدمان‌های کلاسیک صفحه، بخش‌های سربرگ، ناوبری، محتوا، کناری و پابرگ با CSS گرید در قالب نواحی مشخص قرار می‌گیرند.',
        points: [
            'استفاده از grid-template-areas نقشه خوانا و قابل‌تغییری از چیدمان می‌سازد.',
            'نواحی تکراری مثل سربرگ و پابرگ می‌توانند کل عرض را بگیرند و محتوا در ستون اصلی و نوار کناری در کنار آن قرار گیرد.',
            'در نمایشگر کوچک، نوار کناری زیر محتوا می‌آید و منو واکنش‌گرا می‌شود.'
        ],
        code: {
            caption: 'چیدمان کلاسیک با CSS Grid',
            lang: 'html',
            source: `<style>
    .page {
        display: grid;
        grid-template-columns: 220px 1fr 200px;
        grid-template-areas:
            "header header header"
            "nav    main   aside"
            "footer footer footer";
        gap: 12px;
        min-height: 100vh;
    }
    header { grid-area: header; background: #0f172a; color: #fff; padding: 16px; }
    nav    { grid-area: nav; background: #e2e8f0; padding: 16px; }
    main   { grid-area: main; background: #fff; padding: 16px; }
    aside  { grid-area: aside; background: #f8fafc; padding: 16px; }
    footer { grid-area: footer; background: #f1f5f9; padding: 16px; }

    @media (max-width: 700px) {
        .page {
            grid-template-columns: 1fr;
            grid-template-areas: "header" "nav" "main" "aside" "footer";
        }
    }
</style>

<div class="page">
    <header>سربرگ سایت</header>
    <nav>منوی اصلی</nav>
    <main>محتوای اصلی صفحه</main>
    <aside>نوار کناری</aside>
    <footer>پابرگ</footer>
</div>`
        }
    },
    {
        id: 'html-layout-float',
        num: '34.2',
        title: 'Layout - Float',
        group: 'Main HTML',
        parent: 'html-layout',
        summary: 'ویژگی float عنصر را به سمت چپ یا راست می‌چسباند و محتوای بعدی دور آن جریان می‌یابد. پیش از رایج‌شدن Flexbox و Grid برای ستون‌بندی استفاده می‌شد.',
        points: [
            'float: left یا right عنصر را از جریان عادی خارج می‌کند تا متن و عناصر دیگر دور آن قرار بگیرند.',
            'والد شامل عناصر شناور ارتفاع نمی‌گیرد؛ باید با clearfix یا display: flow-root آن را برطرف کرد.',
            'clear: both عنصری را مجبور می‌کند به زیر عناصر شناور منتقل شود.',
            'برای چیدمان صفحه امروزه از Flexbox و Grid استفاده کنید؛ float را برای جریان متن دور تصویر نگه دارید.'
        ],
        code: {
            caption: 'تصویر شناور و متن دور آن',
            lang: 'html',
            source: `<style>
    .article { display: flow-root; }
    .article img {
        float: left;
        margin: 0 16px 8px 0;
        width: 180px;
        border-radius: 12px;
    }
    .clear { clear: both; }
</style>

<article class="article">
    <img src="flower.jpg" alt="گل">
    <p>این متن در کنار تصویر شناور جریان پیدا می‌کند و فضای خالی باقی‌مانده را پر می‌کند.</p>
    <p>با پایان موقعیت تصویر، متن دوباره کل عرض را اشغال می‌کند.</p>
</article>
<div class="clear"></div>`
        }
    },
    {
        id: 'html-layout-flexbox',
        num: '34.3',
        title: 'Layout - Flexbox',
        group: 'Main HTML',
        parent: 'html-layout',
        summary: 'فلکس‌باکس یک مدل چیدمان یک‌بعدی است که توزیع فضا و تراز کردن آیتم‌ها در یک ردیف یا ستون را به‌سادگی ممکن می‌کند.',
        points: [
            'با display: flex روی ظرف، فرزندان مستقیم آن به‌صورت آیتم‌های انعطاف‌پذیر در یک ردیف قرار می‌گیرند.',
            'justify-content تراز در محور اصلی و align-items تراز در محور عمود بر آن (cross axis) را کنترل می‌کند.',
            'flex-direction جهت (row یا column)، gap فاصله بین آیتم‌ها و flex-wrap شکستن به خط بعد را تنظیم می‌کنند.',
            'ویژگی flex: 1 1 200px به آیتم اجازه رشد و کوچک‌شدن می‌دهد؛ flex-shrink: 0 از فشرده‌شدن جلوگیری می‌کند.'
        ],
        code: {
            caption: 'نوار ناوبری و کارت‌های فلکس',
            lang: 'html',
            source: `<style>
    .navbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 12px 20px;
        background: #0f172a;
        color: #fff;
    }
    .navbar ul {
        display: flex;
        gap: 16px;
        list-style: none;
        margin: 0;
        padding: 0;
    }
    .cards {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
        margin-top: 20px;
    }
    .cards > div {
        flex: 1 1 180px;
        padding: 16px;
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
    }
</style>

<nav class="navbar">
    <strong>سایت من</strong>
    <ul>
        <li><a href="#">خانه</a></li>
        <li><a href="#">درباره</a></li>
    </ul>
</nav>
<div class="cards">
    <div>کارت اول</div>
    <div>کارت دوم</div>
    <div>کارت سوم</div>
</div>`
        }
    },
    {
        id: 'html-layout-grid',
        num: '34.4',
        title: 'Layout - Grid',
        group: 'Main HTML',
        parent: 'html-layout',
        summary: 'CSS Grid یک سیستم چیدمان دوبعدی است که برای ساخت شبکه‌های پیچیده ردیف و ستون بسیار قدرتمند است و می‌تواند از Flexbox برای اجزای داخلی استفاده کند.',
        points: [
            'grid-template-columns و grid-template-rows اندازه ستون‌ها و ردیف‌ها را تعیین می‌کنند.',
            'تابع repeat(auto-fit, minmax(220px, 1fr)) شبکه‌ای خودتنظیم و واکنش‌گرا می‌سازد.',
            'gap فاصله بین سلول‌ها را تعیین می‌کند و grid-column/grid-row برای گسترش آیتم‌ها است.',
            'برای آیتم‌های داخلی هر سلول می‌توان از Flexbox استفاده کرد.'
        ],
        code: {
            caption: 'شبکه کارت‌های واکنش‌گرا با Grid',
            lang: 'html',
            source: `<style>
    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
        gap: 16px;
    }
    .grid .card {
        background: #fff;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 18px;
    }
    .featured {
        grid-column: span 2;
        background: #ecfdf5;
    }

    @media (max-width: 520px) {
        .featured { grid-column: auto; }
    }
</style>

<div class="grid">
    <div class="card">کارت عادی</div>
    <div class="card featured">کارت ویژه دوستونه</div>
    <div class="card">کارت عادی</div>
    <div class="card">کارت عادی</div>
</div>`
        }
    },
    {
        id: 'html-responsive',
        num: '35',
        title: 'HTML Responsive',
        group: 'Main HTML',
        summary: 'طراحی واکنش‌گرا باعث می‌شود صفحه در اندازه‌های مختلف نمایشگر از موبایل تا دسکتاپ به‌درستی نمایش داده شود. این کار با HTML معنایی، CSS واکنش‌گرا و تصاویر مناسب انجام می‌شود.',
        points: [
            'حتماً متا viewport را در head قرار دهید: width=device-width, initial-scale=1.',
            'به‌جای اندازه‌های ثابت پیکسلی تا حد امکان از درصد، max-width و واحدهای نسبی استفاده کنید.',
            'با media query چیدمان را در عرض‌های مختلف تغییر دهید: @media (max-width: 768px).',
            'تصاویر را با max-width: 100% و height: auto واکنش‌گرا کنید و از picture یا srcset استفاده کنید.',
            'از ویدئوها و iframeها نسخه واکنش‌گرا بسازید و اندازه متن را برای خواندن راحت در موبایل مناسب انتخاب کنید.'
        ],
        code: {
            caption: 'صفحه واکنش‌گرا با media query',
            lang: 'html',
            source: `<head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <style>
        .container {
            display: flex;
            gap: 16px;
            max-width: 1000px;
            margin: 0 auto;
            padding: 16px;
        }
        .container .box { flex: 1; padding: 16px; background: #fff; border: 1px solid #e2e8f0; }
        img { max-width: 100%; height: auto; }

        @media (max-width: 768px) {
            .container { flex-direction: column; }
            body { font-size: 15px; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="box">ستون اول</div>
        <div class="box">ستون دوم</div>
        <div class="box">ستون سوم</div>
    </div>
</body>`
        }
    },
    {
        id: 'html-project-5',
        num: '36',
        title: 'HTML Project V',
        group: 'Main HTML',
        summary: 'در این پروژه یک صفحه معرفی محصول واکنش‌گرا می‌سازید که در دسکتاپ چندستونه و در موبایل تک‌ستونه است.',
        steps: [
            'صفحه را با header، بخش hero، سه کارت ویژگی و footer بسازید.',
            'کارت‌ها را با Flexbox یا Grid بچینید و در media query به یک ستون تغییر دهید.',
            'تصاویر و متن‌ها را با max-width و واحدهای نسبی واکنش‌گرا کنید.',
            'در عرض‌های مختلف با ابزار موبایل مرورگر امتحان کنید.'
        ],
        code: {
            caption: 'راه‌حل پروژه صفحه محصول واکنش‌گرا',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>محصول واکنش‌گرا</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Tahoma, sans-serif; background: #f8fafc; color: #1e293b; }
        header { background: #0f172a; color: #fff; padding: 14px 20px; display: flex; justify-content: space-between; }
        header a { color: #fff; }
        .hero { padding: 40px 20px; text-align: center; }
        .hero img { max-width: 100%; height: auto; border-radius: 16px; }
        .features {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
            max-width: 960px;
            margin: 0 auto 32px;
            padding: 0 16px;
        }
        .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; }
        footer { text-align: center; padding: 24px; color: #64748b; font-size: 13px; }

        @media (max-width: 600px) {
            .hero { padding: 24px 14px; }
            .hero h1 { font-size: 21px; }
        }
    </style>
</head>
<body>
    <header>
        <strong>ابزار من</strong>
        <a href="#features">ویژگی‌ها</a>
    </header>

    <section class="hero">
        <h1>بهره‌وری بیشتر در کار روزانه</h1>
        <p>یک اپلیکیشن ساده برای مدیریت وظایف شخصی.</p>
        <img src="app-preview.jpg" alt="نمای برنامه">
    </section>

    <section id="features" class="features">
        <div class="card"><h2>سریع</h2><p>راه‌اندازی در چند ثانیه.</p></div>
        <div class="card"><h2>همگام</h2><p>دسترسی از همه دستگاه‌ها.</p></div>
        <div class="card"><h2>امن</h2><p>محافظت از داده‌های شخصی.</p></div>
    </section>

    <footer>ساخته‌شده با HTML و CSS</footer>
</body>
</html>`
        }
    },
    {
        id: 'html-computercode',
        num: '37',
        title: 'HTML Computercode',
        group: 'Main HTML',
        summary: 'برای نمایش کد برنامه‌نویسی و خروجی برنامه در صفحه از عناصر معنایی code، kbd، samp، var و pre استفاده می‌شود.',
        points: [
            'code بخشی از کد را مشخص می‌کند و معمولاً با فونت مونواسپیس نمایش داده می‌شود.',
            'kbd ورودی کاربر از کیبورد، samp خروجی برنامه و var متغیر ریاضی یا برنامه‌نویسی را نشان می‌دهد.',
            'pre فاصله‌ها و شکست خط‌ها را حفظ می‌کند و برای بلوک‌های کد چندخطی مناسب است.',
            'داخل code در HTML باید کاراکترهای < و > را با &lt; و &gt; کدگذاری کنید.'
        ],
        code: {
            caption: 'نمایش کد و خروجی',
            lang: 'html',
            source: `<p>برای کپی کردن <kbd>Ctrl</kbd> + <kbd>C</kbd> را بزنید.</p>
<p>خروجی برنامه: <samp>Hello, World!</samp></p>
<p>مساحت دایره: <var>&pi;</var> &times; <var>r</var><sup>2</sup></p>

<pre><code>function greet(name) {
    return "Hello, " + name;
}</code></pre>

<style>
    code, kbd, samp { font-family: 'Courier New', monospace; }
    kbd { padding: 2px 6px; border: 1px solid #cbd5e1; border-radius: 4px; }
</style>`
        }
    },
    {
        id: 'html-semantics',
        num: '38',
        title: 'HTML Semantics',
        group: 'Main HTML',
        summary: 'عناصر معنایی مثل header، nav، main، article، section، aside و footer به محتوای صفحه معنا می‌دهند و به موتورهای جستجو و فناوری‌های کمکی در درک ساختار کمک می‌کنند.',
        points: [
            'main محتوای اصلی و یکتا صفحه است و در هر صفحه فقط یک بار استفاده می‌شود.',
            'article محتوای مستقل و قابل استفاده مجدد مثل یک پست وبلاگ و section بخش موضوعی مرتبط است.',
            'aside محتوای جانبی مثل تبلیغات یا لینک‌های مرتبط و figure/figcaption تصویر همراه با شرح است.',
            'time تاریخ یا زمان را با صفت datetime به شکل ماشین‌خوان مشخص می‌کند و search بخش جستجو را معنایی می‌کند.',
            'استفاده از عناصر معنایی به SEO، دسترس‌پذیری و خوانایی کد کمک می‌کند.'
        ],
        table: {
            headers: ['عنصر', 'نقش'],
            rows: [
                ['<header>', 'سربرگ صفحه یا یک بخش'],
                ['<nav>', 'مجموعه لینک‌های ناوبری'],
                ['<main>', 'محتوای اصلی صفحه (یکتا)'],
                ['<article>', 'محتوای مستقل'],
                ['<section>', 'بخش موضوعی'],
                ['<aside>', 'محتوای جانبی'],
                ['<footer>', 'پابرگ صفحه یا بخش'],
                ['<figure>', 'تصویر، نمودار یا کد همراه شرح'],
                ['<time>', 'تاریخ یا زمان ماشین‌خوان با datetime'],
                ['<search>', 'بخش جستجو'],
                ['<hgroup>', 'گروه‌بندی تیتر و زیرتیتر']
            ]
        },
        code: {
            caption: 'ساختار معنایی صفحه',
            lang: 'html',
            source: `<header>
    <h1>وبلاگ فنی</h1>
    <nav>
        <a href="/">خانه</a>
        <a href="/about">درباره</a>
    </nav>
</header>
<main>
    <article>
        <header>
            <h2>معرفی HTML5</h2>
            <p>نویسنده: علی — ۱۲ آذر</p>
        </header>
        <p>HTML5 عناصر معنایی جدیدی برای ساختاردهی بهتر صفحات معرفی کرد.</p>
        <figure>
            <img src="diagram.png" alt="نمودار ساختار صفحه">
            <figcaption>ساختار معمول یک صفحه وب</figcaption>
        </figure>
    </article>
</main>
<aside>
    <h2>مطالب مرتبط</h2>
    <ul><li><a href="#">آموزش CSS</a></li></ul>
</aside>
<footer>
    <p>© 1404 وبلاگ فنی</p>
</footer>`
        }
    },
    {
        id: 'html-project-6',
        num: '39',
        title: 'HTML Project VI',
        group: 'Main HTML',
        summary: 'در این پروژه یک صفحه مقاله وبلاگ با ساختار سمانتیک کامل می‌سازید و اصول ساختاردهی معنایی، متادیتا و دسترس‌پذیری را تمرین می‌کنید.',
        steps: [
            'صفحه را با header، nav، main، article، aside و footer بسازید.',
            'در article از تیترهای سلسله‌مراتبی، پاراگراف، تصویر با figcaption و نقل‌قول استفاده کنید.',
            'در head عنوان، متا description و لینک استایل قرار دهید.',
            'بخش نظرات یا مطالب مرتبط را در aside قرار دهید.'
        ],
        code: {
            caption: 'راه‌حل پروژه مقاله سمانتیک',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="مقاله‌ای درباره اهمیت ساختار معنایی در HTML">
    <title>ساختار معنایی در HTML | وبلاگ فنی</title>
    <style>
        body { font-family: Tahoma, sans-serif; max-width: 760px; margin: 0 auto; padding: 20px; line-height: 1.9; }
        header, footer { border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; }
        footer { border-top: 1px solid #e2e8f0; border-bottom: 0; margin-top: 24px; }
        nav a { margin-inline-end: 12px; }
        figure { margin: 20px 0; }
        img { max-width: 100%; border-radius: 12px; }
        figcaption { font-size: 12px; color: #64748b; text-align: center; margin-top: 6px; }
    </style>
</head>
<body>
    <header>
        <h1>وبلاگ فنی</h1>
        <nav aria-label="ناوبری اصلی">
            <a href="/">خانه</a>
            <a href="/articles">مقالات</a>
        </nav>
    </header>

    <main>
        <article>
            <header>
                <h2>چرا ساختار معنایی HTML مهم است؟</h2>
                <p><time datetime="2025-12-03">۱۲ آذر ۱۴۰۴</time> — نوشته علی رضایی</p>
            </header>

            <p>استفاده از عناصر معنایی صفحه را برای موتورهای جستجو، صفحه‌خوان‌ها و توسعه‌دهندگان خوانا‌تر می‌کند.</p>

            <h3>مزایای اصلی</h3>
            <ul>
                <li>بهبود دسترس‌پذیری برای کاربران صفحه‌خوان</li>
                <li>بهبود سئوی محتوا</li>
                <li>کد تمیزتر و قابل‌نگهداری‌تر</li>
            </ul>

            <figure>
                <img src="semantic-layout.png" alt="نمودار بخش‌های معنایی یک صفحه">
                <figcaption>بخش‌های اصلی یک صفحه سمانتیک</figcaption>
            </figure>

            <blockquote cite="https://www.w3.org/TR/html52/introduction.html">
                HTML is the World Wide Web's core markup language.
            </blockquote>
        </article>
    </main>

    <aside>
        <h3>مطالب مرتبط</h3>
        <ul>
            <li><a href="#">آشنایی با دسترس‌پذیری وب</a></li>
            <li><a href="#">اصول طراحی واکنش‌گرا</a></li>
        </ul>
    </aside>

    <footer>
        <p>© ۱۴۰۴ وبلاگ فنی — تمامی حقوق محفوظ است.</p>
    </footer>
</body>
</html>`
        }
    }
);
