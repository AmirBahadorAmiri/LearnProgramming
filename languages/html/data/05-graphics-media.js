COURSE_LESSONS.push(
    {
        id: 'html-canvas',
        num: '60',
        title: 'HTML Canvas',
        group: 'HTML Graphics',
        summary: 'عنصر canvas بومی مرورگر یک سطح ترسیم پیکسلی در اختیار می‌گذارد که با JavaScript شکل‌ها، نمودارها، بازی‌ها و انیمیشن‌ها را روی آن می‌کشید.',
        points: [
            'canvas به‌تنهایی محتوا ندارد؛ باید با getContext("2d") یا WebGL روی آن ترسیم کنید.',
            'مختصات از گوشه بالا-چپ (0,0) شروع می‌شود و محور x به راست و y به پایین است.',
            'عملیات رایج: fillRect، strokeRect، beginPath، arc، moveTo، lineTo و fillText.',
            'برای نمایش صحیح در نمایشگرهای با تراکم بالا اندازه بوم را با devicePixelRatio تنظیم کنید.'
        ],
        code: {
            caption: 'ترسیم شکل با Canvas',
            lang: 'html',
            source: `<canvas id="myCanvas" width="300" height="150" role="img" aria-label="نمونه ترسیم شکل">
    مرورگر شما از canvas پشتیبانی نمی‌کند.
</canvas>

<script>
    const canvas = document.getElementById('myCanvas');
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#0f172a';
    ctx.fillRect(10, 10, 120, 60);

    ctx.beginPath();
    ctx.arc(210, 60, 40, 0, Math.PI * 2);
    ctx.fillStyle = '#10b981';
    ctx.fill();

    ctx.font = '16px Tahoma';
    ctx.fillStyle = '#334155';
    ctx.fillText('Hello Canvas', 60, 130);
</script>`
        }
    },
    {
        id: 'html-svg',
        num: '61',
        title: 'HTML SVG',
        group: 'HTML Graphics',
        summary: 'SVG یک قالب برداری XML برای نمایش گرافیک است. برخلاف Canvas، شکل‌های SVG عناصر DOM هستند و با تغییر اندازه کیفیت خود را از دست نمی‌دهند.',
        points: [
            'SVG را می‌توان مستقیم در HTML قرار داد یا به‌صورت فایل .svg از طریق img و object بارگذاری کرد.',
            'عناصر رایج SVG: rect، circle، ellipse، line، polyline، polygon، path و text.',
            'viewBox مقیاس‌پذیری و مختصات داخلی را تعیین می‌کند و width/height اندازه نمایش را.',
            'SVG برای لوگو، آیکون، نمودار و تصاویر برداری و Canvas برای بازی، پردازش تصویر و انیمیشن‌های پیچیده پیکسلی مناسب‌تر است.'
        ],
        table: {
            headers: ['ویژگی', 'Canvas', 'SVG'],
            rows: [
                ['نوع گرافیک', 'پیکسلی (Raster)', 'برداری (Vector)'],
                ['تغییر اندازه', 'افت کیفیت دارد', 'کیفیت را حفظ می‌کند'],
                ['دسترسی به عناصر', 'ندارد (فقط پیکسل)', 'هر شکل یک عنصر DOM است'],
                ['مناسب برای', 'بازی، نمودار پویا، پردازش تصویر', 'لوگو، آیکون، دیاگرام']
            ]
        },
        code: {
            caption: 'شکل‌های SVG درون HTML',
            lang: 'html',
            source: `<svg width="260" height="150" viewBox="0 0 260 150" role="img" aria-labelledby="svgTitle">
    <title id="svgTitle">نمونه شکل‌های هندسی</title>
    <rect x="10" y="20" width="80" height="60" rx="10" fill="#0f172a" />
    <circle cx="140" cy="50" r="35" fill="#10b981" />
    <line x1="10" y1="110" x2="250" y2="110" stroke="#64748b" stroke-width="3" />
    <polygon points="200,15 235,80 170,80" fill="#f59e0b" />
    <text x="10" y="140" font-size="14" fill="#334155">SVG در HTML</text>
</svg>`
        }
    },
    {
        id: 'html-media',
        num: '62',
        title: 'HTML Media',
        group: 'HTML Media',
        summary: 'HTML امکانات بومی برای پخش ویدئو، صدا و جاسازی محتوای چندرسانه‌ای دارد. انتخاب روش مناسب به نوع رسانه و کنترل‌های موردنیاز بستگی دارد.',
        points: [
            'عنصر video و audio برای پخش فایل‌های رسانه‌ای بومی مرورگر هستند و کنترل‌های پخش را ارائه می‌دهند.',
            'iframe برای جاسازی محتوای پلتفرم‌های دیگر مثل YouTube و Vimeo استفاده می‌شود.',
            'embed و object می‌توانند محتوای خارجی یا افزونه‌ها را بارگذاری کنند ولی کمتر توصیه می‌شوند.',
            'فرمت‌های رایج: MP4 (H.264) و WebM برای ویدئو، MP3 و OGG برای صدا.'
        ],
        table: {
            headers: ['عنصر', 'کاربرد'],
            rows: [
                ['<video>', 'پخش ویدئو با کنترل‌های بومی'],
                ['<audio>', 'پخش فایل صوتی'],
                ['<source>', 'ارائه فرمت‌های جایگزین'],
                ['<track>', 'زیرنویس و توضیحات متنی'],
                ['<iframe>', 'جاسازی ویدئو از پلتفرم‌های خارجی'],
                ['<embed>/<object>', 'محتوای خارجی یا افزونه']
            ]
        },
        code: {
            caption: 'نمونه خلاصه رسانه‌های بومی و جاسازی‌شده',
            lang: 'html',
            source: `<video controls width="480" poster="poster.jpg">
    <source src="clip.mp4" type="video/mp4">
    مرورگر شما از ویدئو پشتیبانی نمی‌کند.
</video>

<audio controls>
    <source src="sound.mp3" type="audio/mpeg">
</audio>

<iframe src="https://www.youtube.com/embed/VIDEO_ID"
        title="ویدئوی آموزشی" width="480" height="270" loading="lazy">
</iframe>

<object data="report.pdf" type="application/pdf" width="480" height="320">
    <a href="report.pdf">دانلود فایل PDF</a>
</object>`
        }
    },
    {
        id: 'html-video',
        num: '63',
        title: 'HTML Video',
        group: 'HTML Media',
        summary: 'عنصر video ویدئو را مستقیماً در صفحه پخش می‌کند. با controls نوار پخش، با poster تصویر پیش‌نمایش و با source چند فرمت جایگزین ارائه می‌شود.',
        points: [
            'صفت controls کنترل‌های پخش (پخش، توقف، صدا و تمام‌صفحه) را نمایش می‌دهد؛ بدون آن معمولاً کاربر راهی برای کنترل پخش ندارد.',
            'autoplay در بسیاری از مرورگرها فقط زمانی کار می‌کند که ویدئو muted باشد.',
            'loop پخش را تکرار می‌کند، preload میزان بارگذاری اولیه را تنظیم می‌کند و poster تصویر اولیه است.',
            'تعیین width و height یا نسبت ابعاد از پرش چیدمان جلوگیری می‌کند و متن داخل تگ برای مرورگرهای قدیمی نمایش داده می‌شود.'
        ],
        code: {
            caption: 'ویدئوی کامل با منبع و زیرنویس',
            lang: 'html',
            source: `<video controls width="640" height="360"
       poster="images/video-poster.jpg"
       preload="metadata" playsinline>
    <source src="videos/intro.mp4" type="video/mp4">
    <source src="videos/intro.webm" type="video/webm">
    <track kind="captions" src="videos/intro-fa.vtt"
           srclang="fa" label="فارسی" default>
    مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.
    <a href="videos/intro.mp4">دانلود ویدئو</a>
</video>`
        }
    },
    {
        id: 'html-video-captions',
        num: '63.1',
        title: 'Video Captions',
        group: 'HTML Media',
        parent: 'html-video',
        summary: 'زیرنویس‌ها با عنصر track و فایل WebVTT ارائه می‌شوند و دسترس‌پذیری ویدئو را برای کاربران ناشنوا و افرادی که زبان را متوجه نمی‌شوند افزایش می‌دهند.',
        points: [
            'kind نوع متن را تعیین می‌کند: captions برای زیرنویس گفتار و صداها، subtitles برای ترجمه، descriptions برای توضیح تصویر.',
            'srclang زبان و label نامی است که در منوی زیرنویس نمایش داده می‌شود.',
            'صفت default زیرنویس پیش‌فرض را فعال می‌کند.',
            'فایل .vtt با هدر WEBVTT و زمان‌بندی به فرمت ساعت:دقیقه:ثانیه.میلی‌ثانیه نوشته می‌شود.'
        ],
        code: {
            caption: 'فایل زیرنویس WebVTT',
            lang: 'vtt',
            source: `WEBVTT

00:00:00.000 --> 00:00:03.500
سلام! به درس HTML خوش آمدید.

00:00:03.600 --> 00:00:07.000
در این بخش با تگ video آشنا می‌شویم.`
        },
        extra: {
            caption: 'اتصال زیرنویس به video',
            lang: 'html',
            source: `<video controls width="640" src="videos/intro.mp4">
    <track kind="captions" src="videos/intro-fa.vtt"
           srclang="fa" label="فارسی" default>
</video>`
        }
    },
    {
        id: 'html-audio',
        num: '64',
        title: 'HTML Audio',
        group: 'HTML Media',
        summary: 'عنصر audio فایل صوتی را در صفحه پخش می‌کند و با صفت‌های controls، loop، muted و source پشتیبانی از فرمت‌های مختلف را فراهم می‌کند.',
        points: [
            'صفت controls نوار پخش صوتی را نمایش می‌دهد.',
            'چند source با type متفاوت برای پشتیبانی از MP3، OGG و WAV قرار دهید.',
            'autoplay فقط همراه با muted در مرورگرهای مدرن قابل اعتماد است و پخش خودکار ممکن است مسدود شود.',
            'متن داخل audio در مرورگرهای بدون پشتیبانی نمایش داده می‌شود.'
        ],
        code: {
            caption: 'پخش‌کننده صوتی',
            lang: 'html',
            source: `<audio controls preload="metadata">
    <source src="audio/podcast.mp3" type="audio/mpeg">
    <source src="audio/podcast.ogg" type="audio/ogg">
    مرورگر شما از پخش صدا پشتیبانی نمی‌کند.
    <a href="audio/podcast.mp3">دانلود فایل صوتی</a>
</audio>

<audio controls loop>
    <source src="audio/background.mp3" type="audio/mpeg">
</audio>`
        }
    },
    {
        id: 'html-youtube',
        num: '65',
        title: 'HTML YouTube',
        group: 'HTML Media',
        summary: 'برای نمایش ویدئوی YouTube در صفحه از iframe استفاده می‌شود، چون خود YouTube امکان جاسازی از طریق آدرس embed را فراهم می‌کند و پخش و مقیاس‌پذیری را خودش مدیریت می‌کند.',
        points: [
            'آدرس embed به شکل https://www.youtube.com/embed/VIDEO_ID است.',
            'پارامترهای کوئری مثل ?start=30 شروع از ثانیه مشخص و ?controls=0 کنترل‌ها را مخفی می‌کند.',
            'صفت title، allowfullscreen و allow با مقادیر لازم را تنظیم کنید و اگر ویدئوی خارجی است sandbox را بررسی کنید.',
            'برای حفظ حریم خصوصی بیشتر می‌توان از دامنه youtube-nocookie.com استفاده کرد.'
        ],
        code: {
            caption: 'جاسازی ویدئوی YouTube',
            lang: 'html',
            source: `<iframe
    width="560"
    height="315"
    src="https://www.youtube-nocookie.com/embed/VIDEO_ID?start=10"
    title="ویدئوی آموزشی معرفی"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
    loading="lazy">
</iframe>

<style>
    iframe { max-width: 100%; border: 0; border-radius: 12px; }
</style>`
        }
    },
    {
        id: 'html-project-8',
        num: '66',
        title: 'HTML Project VIII',
        group: 'HTML Media',
        summary: 'در این پروژه یک صفحه گالری رسانه‌ای می‌سازید که شامل پخش‌کننده ویدئو با زیرنویس، یک فایل صوتی و چند تصویر در چیدمان شبکه‌ای است.',
        steps: [
            'یک ویدئوی اصلی با controls، poster و track زیرنویس قرار دهید.',
            'یک پخش‌کننده صوتی و یک گالری تصاویر با figure و figcaption اضافه کنید.',
            'با CSS Grid گالری تصاویر را واکنش‌گرا بچینید.',
            'تصاویر را با loading="lazy" و ویدئو و صدا را با preload="metadata" بهینه کنید.'
        ],
        code: {
            caption: 'راه‌حل پروژه گالری رسانه',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>گالری رسانه</title>
    <style>
        body { font-family: Tahoma, sans-serif; background: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
        .wrap { max-width: 820px; margin: 0 auto; }
        video { width: 100%; border-radius: 14px; background: #000; }
        audio { width: 100%; margin: 20px 0; }
        .gallery {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: 12px;
        }
        figure { margin: 0; }
        figure img { width: 100%; height: 130px; object-fit: cover; border-radius: 12px; display: block; }
        figcaption { font-size: 12px; color: #64748b; margin-top: 4px; }
    </style>
</head>
<body>
    <div class="wrap">
        <h1>گالری رسانه</h1>

        <video controls poster="media/cover.jpg" preload="metadata">
            <source src="media/tour.mp4" type="video/mp4">
            <track kind="captions" src="media/tour-fa.vtt" srclang="fa" label="فارسی" default>
        </video>

        <audio controls preload="metadata">
            <source src="media/podcast.mp3" type="audio/mpeg">
        </audio>

        <div class="gallery">
            <figure>
                <img src="media/photo-1.jpg" alt="منظره کوهستان" loading="lazy">
                <figcaption>کوهستان در صبح</figcaption>
            </figure>
            <figure>
                <img src="media/photo-2.jpg" alt="خیابان شهر" loading="lazy">
                <figcaption>خیابان اصلی شهر</figcaption>
            </figure>
            <figure>
                <img src="media/photo-3.jpg" alt="جنگل بارانی" loading="lazy">
                <figcaption>جنگل پس از باران</figcaption>
            </figure>
        </div>
    </div>
</body>
</html>`
        }
    }
);
