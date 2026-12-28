COURSE_LESSONS.push(
    {
        id: 'html-project-1',
        num: '45',
        title: 'HTML Project I',
        group: 'HTML Projects',
        summary: 'پروژه اول یک صفحه معرفی شخصی ساده است تا مفاهیم ساختار سند، تیترها، پاراگراف‌ها، تصویر، لینک و استایل درون‌خطی را تمرین کنید.',
        steps: [
            'صفحه را با ساختار پایه HTML5 و زبان فارسی و جهت rtl بسازید.',
            'یک h1 برای نام و یک تصویر پروفایل با alt مناسب قرار دهید.',
            'در چند پاراگراف درباره مهارت‌ها و علاقه‌مندی‌ها بنویسید.',
            'یک لینک به ایمیل یا شبکه اجتماعی اضافه کنید و از style برای زیبایی استفاده کنید.'
        ],
        code: {
            caption: 'راه‌حل پیشنهادی پروژه اول',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>معرفی شخصی</title>
</head>
<body style="font-family: Tahoma, sans-serif; max-width: 600px; margin: 40px auto;">
    <h1>سلام، من سارا هستم</h1>
    <img src="avatar.jpg" alt="تصویر پروفایل سارا" width="120" height="120"
         style="border-radius: 50%; object-fit: cover;">
    <p>دانشجوی مهندسی کامپیوتر و علاقه‌مند به توسعه وب.</p>
    <h2>مهارت‌ها</h2>
    <p>HTML، CSS و JavaScript.</p>
    <p>
        <a href="mailto:sara@example.com">ارسال ایمیل</a>
    </p>
</body>
</html>`
        },
        tip: 'متن alt تصویر برای صفحه‌خوان‌ها و زمانی که تصویر بارگذاری نمی‌شود ضروری است.'
    },
    {
        id: 'html-project-2',
        num: '46',
        title: 'HTML Project II',
        group: 'HTML Projects',
        summary: 'در این پروژه یک کارت پروفایل استایل‌دار می‌سازید و مفاهیم رنگ‌ها، CSS داخلی، کلاس‌ها و تصویر را کنار هم تمرین می‌کنید.',
        steps: [
            'یک بخش کارت با کلاس card بسازید و تصویر پروفایل گرد با CSS داخل آن قرار دهید.',
            'نام، عنوان شغلی و توضیح کوتاه را با تیترها و پاراگراف بنویسید.',
            'با استایل داخلی پس‌زمینه، سایه، گردی گوشه‌ها و رنگ‌ها را تنظیم کنید.',
            'یک دکمه یا لینک تماس با رنگ هماهنگ اضافه کنید.'
        ],
        code: {
            caption: 'راه‌حل پروژه کارت پروفایل',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>کارت پروفایل</title>
    <style>
        body {
            box-sizing: border-box;
            font-family: Vazirmatn, Tahoma, sans-serif;
            background: #f1f5f9;
            display: flex;
            justify-content: center;
            padding: 40px 16px;
        }
        .card {
            box-sizing: border-box;
            width: 100%;
            max-width: 320px;
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 18px;
            padding: 24px;
            text-align: center;
            box-shadow: 0 10px 25px rgba(15, 23, 42, 0.08);
        }
        .card img {
            width: 96px;
            height: 96px;
            border-radius: 50%;
            object-fit: cover;
        }
        .card h1 { margin: 12px 0 4px; color: #0f172a; font-size: 22px; }
        .card .role { color: #047857; font-size: 13px; margin: 0 0 12px; }
        .card p { color: #475569; font-size: 13px; line-height: 1.9; }
        .card a {
            display: inline-block;
            margin-top: 12px;
            padding: 8px 18px;
            border-radius: 10px;
            background: #0f172a;
            color: #ffffff;
            font-size: 13px;
        }
    </style>
</head>
<body>
    <div class="card">
        <img src="avatar.jpg" alt="تصویر پروفایل">
        <h1>علی رضایی</h1>
        <p class="role">توسعه‌دهنده فرانت‌اند</p>
        <p>علاقه‌مند به ساخت رابط‌های کاربری سریع، ساده و دسترس‌پذیر.</p>
        <a href="mailto:ali@example.com">تماس با من</a>
    </div>
</body>
</html>`
        }
    },
    {
        id: 'html-project-3',
        num: '47',
        title: 'HTML Project III',
        group: 'HTML Projects',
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
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>برنامه هفتگی</title>
    <style>
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: right; }
        th { background: #f1f5f9; }
        tbody tr:nth-child(even) { background: #f8fafc; }
    </style>
</head>
<body>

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
</ol>
</body>
</html>`
        }
    },
    {
        id: 'html-project-4',
        num: '48',
        title: 'HTML Project IV',
        group: 'HTML Projects',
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
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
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
        id: 'html-project-5',
        num: '49',
        title: 'HTML Project V',
        group: 'HTML Projects',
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
        id: 'html-project-6',
        num: '50',
        title: 'HTML Project VI',
        group: 'HTML Projects',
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
