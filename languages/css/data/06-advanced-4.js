COURSE_LESSONS.push(
    {
        id: 'css-tooltips',
        num: '54',
        title: 'CSS Tooltips',
        group: 'CSS Advanced',
        summary: 'تولتیپ یا راهنمای شناور، توضیح کوتاهی را هنگام hover یا فوکوس روی یک عنصر نشان می‌دهد. می‌توان آن را فقط با CSS و شبه‌عنصرها ساخت، اما برای دسترس‌پذیری باید حالت فوکوس، ارتباط معنایی و دستگاه‌های لمسی را هم در نظر گرفت.',
        points: [
            'الگوی رایج استفاده از صفت data-tooltip="" روی عنصر و نمایش آن با ::after و content: attr(data-tooltip) است.',
            'والد باید position: relative داشته باشد و تولتیپ position: absolute با offset مناسب بالای عنصر قرار گیرد.',
            'برای انیمیشن نرم از opacity و visibility به همراه transition استفاده کنید؛ display: none انیمیشن را سخت می‌کند.',
            'نمایش با :hover به تنهایی کافی نیست؛ :focus-visible روی عنصر قابل فوکوس یا :focus-within روی والد را هم اضافه کنید.',
            'محتوای تولتیپ برای صفحه‌خوان‌ها خودکار قابل خواندن نیست؛ اطلاعات ضروری را در متن یا با aria-describedby هم ارائه دهید و برای لمس، جایگزین بدون hover داشته باشید.'
        ],
        code: {
            caption: 'تولتیپ ساده با CSS و پشتیبانی از فوکوس',
            lang: 'css',
            source: `.tooltip {
    position: relative;
    display: inline-block;
    border-bottom: 1px dashed #94a3b8;
    cursor: help;
}

.tooltip::after {
    content: attr(data-tooltip);
    position: absolute;
    inset-inline-start: 50%;
    inset-block-end: calc(100% + 10px);
    transform: translateX(-50%) translateY(4px);
    width: max-content;
    max-width: 220px;
    padding: 8px 10px;
    border-radius: 8px;
    background-color: #0f172a;
    color: #ffffff;
    font-size: 0.8rem;
    line-height: 1.5;
    text-align: center;
    white-space: normal;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
    pointer-events: none;
    z-index: 20;
}

.tooltip::before {
    content: "";
    position: absolute;
    inset-inline-start: 50%;
    inset-block-end: calc(100% + 4px);
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: #0f172a;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease, visibility 0.2s;
}

.tooltip:hover::after,
.tooltip:hover::before,
.tooltip:focus-visible::after,
.tooltip:focus-visible::before {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0);
}

.tooltip:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 3px;
    border-radius: 4px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p>
    هزینه ارسال
    <span class="tooltip" tabindex="0" data-tooltip="برای سفارش‌های بالای ۵۰۰ هزار تومان رایگان است">
        چطور محاسبه می‌شود؟
    </span>
</p>`
        },
        tip: 'برای اطمینان از خواندن تولتیپ توسط صفحه‌خوان، می‌توانید متن راهنما را در یک عنصر مخفی یا با aria-describedby به عنصر مرتبط کنید؛ صفت data-tooltip به‌تنهایی برای فناوری‌های کمکی کافی نیست.'
    },
    {
        id: 'css-image-styling',
        num: '55',
        title: 'CSS Image Styling',
        group: 'CSS Advanced',
        summary: 'تصاویر بخش بزرگی از تجربه بصری وب را می‌سازند. با CSS می‌توان اندازه و برش، گوشه‌های گرد، کادر، سایه، فیلتر و لایه‌های روی تصویر را کنترل کرد تا تصاویر با طراحی هماهنگ شوند و در دستگاه‌های مختلف درست نمایش داده شوند.',
        points: [
            'برای واکنش‌گرا بودن تصویر، img { display: block; max-width: 100%; height: auto; } پایه‌ای‌ترین قانون است.',
            'aspect-ratio همراه با object-fit: cover باعث می‌شود تصاویر با نسبت‌های مختلف در یک قاب یکدست دیده شوند.',
            'border-radius، border و box-shadow ظاهر قاب تصویر را تعیین می‌کنند و filter می‌تواند رنگ و روشنایی را تغییر دهد.',
            'فیلترهایی مثل grayscale، sepia، brightness، contrast و blur روی تصاویر و عناصر کار می‌کنند؛ روی hover می‌توان آن‌ها را نرم تغییر داد.',
            'برای متن روی تصویر، یک لایه گرادیان یا پس‌زمینه نیمه‌شفاف اضافه کنید تا کنتراست کافی حفظ شود.'
        ],
        table: {
            headers: ['هدف', 'ویژگی', 'نمونه'],
            rows: [
                ['واکنش‌گرایی', 'max-width / height', 'max-width: 100%; height: auto'],
                ['قاب یکدست', 'aspect-ratio / object-fit', 'aspect-ratio: 16 / 9; object-fit: cover'],
                ['گرد کردن', 'border-radius', 'border-radius: 16px'],
                ['افکت رنگی', 'filter', 'filter: grayscale(1)'],
                ['لایه روی تصویر', 'position + gradient', 'linear-gradient(...)']
            ]
        },
        code: {
            caption: 'تصویر کارت با قاب، فیلتر و لایه خوانایی',
            lang: 'css',
            source: `.avatar {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #ffffff;
    box-shadow: 0 4px 12px rgb(15 23 42 / 20%);
}

.media {
    position: relative;
    overflow: hidden;
    border-radius: 16px;
}

.media img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    transition: transform 0.3s ease, filter 0.3s ease;
}

.media:hover img {
    transform: scale(1.04);
    filter: brightness(0.9);
}

.media-caption {
    position: absolute;
    inset-inline: 0;
    inset-block-end: 0;
    padding: 28px 16px 12px;
    color: #ffffff;
    background: linear-gradient(transparent, rgb(15 23 42 / 80%));
}

.gallery-img {
    display: block;
    max-width: 100%;
    height: auto;
    border-radius: 12px;
    filter: grayscale(0.8) contrast(1.05);
    transition: filter 0.25s ease;
}

.gallery-img:hover {
    filter: grayscale(0) contrast(1);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<img class="avatar" src="avatar.jpg" alt="تصویر پروفایل">

<figure class="media">
    <img src="cover.jpg" alt="نمای کوهستان در غروب">
    <figcaption class="media-caption">کوهستان در غروب</figcaption>
</figure>

<img class="gallery-img" src="photo.jpg" alt="عکس نمونه">`
        },
        tip: 'همیشه width و height واقعی تصویر یا aspect-ratio را تعیین کنید تا هنگام بارگذاری تصویر، چیدمان صفحه ناگهان جابه‌جا نشود و CLS کاهش یابد.'
    },
    {
        id: 'css-image-centering',
        num: '55.1',
        title: 'CSS Image Centering',
        group: 'CSS Advanced',
        summary: 'وسط‌چین کردن تصویر در یک کانتینر با ابعاد مشخص یا در صفحه، یکی از کارهای پرتکرار طراحی است. بسته به اینکه تصویر داخل جریان عادی باشد یا در قاب ثابت، روش‌های grid، flex، margin خودکار و position کار می‌کنند.',
        points: [
            'برای وسط‌چین کردن افقی تصویر داخل متن، کافی است img را display: block و margin-inline: auto کنید و max-width: 100% بگذارید.',
            'روش مدرن و کوتاه برای وسط‌چین کردن در هر دو محور، قرار دادن تصویر در والدی با display: grid و place-items: center است.',
            'اگر کانتینر ارتفاع ثابت و تصویر نسبت متفاوت دارد، با object-fit: contain و object-position: center تصویر کامل و وسط‌چین نمایش داده می‌شود.',
            'برای وسط‌چین کردن مطلق در صفحه یا نسبت به والد، والد باید position: relative باشد و تصویر با position: absolute، inset: 0 و margin: auto (همراه با ابعاد مشخص) یا transform: translate(-50%, -50%) قرار گیرد.',
            'در چیدمان راست‌به‌چپ از margin-inline: auto استفاده کنید تا کد به جهت نوشتار وابسته نباشد.'
        ],
        code: {
            caption: 'چهار روش وسط‌چین کردن تصویر',
            lang: 'css',
            source: `.block-image {
    display: block;
    max-width: 100%;
    height: auto;
    margin-inline: auto;
}

.hero {
    min-height: 320px;
    display: grid;
    place-items: center;
    padding: 24px;
    background-color: #f1f5f9;
}

.cover-frame {
    width: 280px;
    height: 200px;
    display: block;
    object-fit: contain;
    background-color: #e2e8f0;
    border-radius: 12px;
}

.absolute-box {
    position: relative;
    height: 220px;
    background-color: #eff6ff;
    border-radius: 12px;
}

.absolute-box img {
    position: absolute;
    inset: 0;
    width: 120px;
    height: 90px;
    margin: auto;
    object-fit: contain;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="hero">
    <img class="block-image" src="banner.jpg" alt="تصویر میانی">
</section>

<img class="cover-frame" src="photo.jpg" alt="تصویر کامل داخل قاب">

<div class="absolute-box">
    <img src="logo.png" alt="لوگو در مرکز کادر">
</div>`
        },
        tip: 'اگر تصویر وسط‌چین نشد، اول بررسی کنید والد واقعاً فضای کافی دارد و خود img به‌صورت inline فضای پایه خط را اشغال نمی‌کند؛ display: block معمولاً مشکل را حل می‌کند.'
    },
    {
        id: 'css-image-filters',
        num: '55.2',
        title: 'CSS Image Filters',
        group: 'CSS Advanced',
        summary: 'فیلترهای CSS جلوه‌های بصری مثل سیاه‌وسفید، محو، افزایش روشنایی و تغییر رنگ را بدون ویرایش فایل تصویر اعمال می‌کنند. این ویژگی‌ها روی img، پس‌زمینه و حتی کل عناصر کار می‌کنند و روی hover قابل انیمیشن هستند.',
        points: [
            'تابع filter چند مقدار را با فاصله می‌پذیرد: filter: grayscale(1) contrast(1.1) brightness(0.95).',
            'توابع رایج شامل blur()، brightness()، contrast()، grayscale()، sepia()، saturate()، hue-rotate() و drop-shadow() هستند.',
            'برای سایه دقیق روی شکل PNG یا SVG شفاف از drop-shadow() به جای box-shadow استفاده کنید.',
            'backdrop-filter افکت را فقط روی ناحیه پشت عنصر اعمال می‌کند و برای پنل‌های شیشه‌ای و نوارهای شناور مناسب است، اما باید پشتیبانی مرورگر و fallback را در نظر بگیرید.',
            'فیلترها روی تصاویر بزرگ می‌توانند هزینه GPU داشته باشند؛ در انیمیشن‌ها از تغییر ملایم filter یا ترکیب با opacity استفاده کنید و در حالت prefers-reduced-motion حرکت اضافی را حذف کنید.'
        ],
        table: {
            headers: ['تابع', 'اثر', 'نمونه'],
            rows: [
                ['grayscale()', 'سیاه‌وسفید', 'grayscale(1)'],
                ['brightness()', 'روشنایی', 'brightness(1.2)'],
                ['contrast()', 'کنتراست', 'contrast(1.15)'],
                ['blur()', 'محو کردن', 'blur(4px)'],
                ['drop-shadow()', 'سایه شکل‌دار', 'drop-shadow(0 6px 12px rgb(0 0 0 / 25%))'],
                ['backdrop-filter', 'افکت پشت عنصر', 'blur(12px) saturate(150%)']
            ]
        },
        code: {
            caption: 'افکت hover سیاه‌وسفید، سایه شفاف و پنل شیشه‌ای',
            lang: 'css',
            source: `.photo {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 14px;
    filter: grayscale(1) contrast(1.05);
    transition: filter 0.3s ease, transform 0.3s ease;
}

.photo:hover {
    filter: grayscale(0) saturate(1.1) contrast(1);
    transform: scale(1.02);
}

.logo {
    filter: drop-shadow(0 8px 16px rgb(15 23 42 / 25%));
}

.dimmed {
    filter: brightness(0.75) sepia(0.25);
}

.glass-bar {
    position: sticky;
    top: 0;
    padding: 12px 20px;
    background-color: rgb(255 255 255 / 70%);
    backdrop-filter: blur(12px) saturate(150%);
    -webkit-backdrop-filter: blur(12px) saturate(150%);
}

@supports not (backdrop-filter: blur(12px)) {
    .glass-bar {
        background-color: #ffffff;
    }
}

@media (prefers-reduced-motion: reduce) {
    .photo {
        transition: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<img class="photo" src="architecture.jpg" alt="نمای ساختمان">
<img class="logo" src="logo.svg" alt="لوگوی شرکت">
<header class="glass-bar">نوار شیشه‌ای بالای صفحه</header>`
        },
        tip: 'فیلتر blur روی عناصر بزرگ می‌تواند مصرف حافظه و پردازنده گرافیکی را زیاد کند؛ از blurهای سنگین روی کل صفحه یا تعداد زیاد لایه هم‌زمان خودداری کنید.'
    },
    {
        id: 'css-image-shapes',
        num: '55.3',
        title: 'CSS Image Shapes',
        group: 'CSS Advanced',
        summary: 'CSS این امکان را می‌دهد تصویر را به شکل‌های غیرمستطیلی مثل دایره، بیضی، چندضلعی یا قاب گرد نمایش دهید و متن را کنار آن شکل بچرخانید. ابزارهای اصلی clip-path، border-radius و shape-outside هستند.',
        points: [
            'border-radius: 50% تصویر مربعی را به دایره و تصویر مستطیلی را به بیضی تبدیل می‌کند؛ برای قاب‌های کارت، مقدار شعاع مشخص مثل 16px کافی است.',
            'تابع clip-path: circle(50%) یا clip-path: ellipse(45% 60% at center) تصویر را به شکل هندسی برش می‌دهد.',
            'clip-path: polygon(...) امکان ساخت شکل‌های دلخواه مثل شش‌ضلعی، ستاره یا قاب مورب را با نقاط درصدی فراهم می‌کند.',
            'shape-outside همراه با float باعث می‌شود متن اطراف تصویر، شکل تصویر را دنبال کند؛ برای دایره از shape-outside: circle(50%) و برای تصویر PNG شفاف از shape-outside: url(...) استفاده کنید.',
            'clip-path محتوا را فقط از نظر بصری برش می‌دهد و تصویر در DOM کامل می‌ماند؛ برای دسترس‌پذیری alt و توضیح مناسب را حفظ کنید و در صورت نیاز به انیمیشن شکل از polygon هم‌تعداد نقطه استفاده کنید.'
        ],
        code: {
            caption: 'برش دایره‌ای، چندضلعی و متن دور تصویر',
            lang: 'css',
            source: `.circle-avatar {
    width: 160px;
    height: 160px;
    object-fit: cover;
    border-radius: 50%;
}

.hexagon {
    width: 200px;
    height: 220px;
    object-fit: cover;
    clip-path: polygon(
        50% 0%,
        100% 25%,
        100% 75%,
        50% 100%,
        0% 75%,
        0% 25%
    );
}

.slanted {
    width: 240px;
    height: 180px;
    object-fit: cover;
    clip-path: polygon(0 0, 100% 0, 100% 82%, 0 100%);
}

.wrap-image {
    float: inline-start;
    width: 180px;
    height: 180px;
    margin-inline-end: 16px;
    margin-block-end: 8px;
    border-radius: 50%;
    object-fit: cover;
    shape-outside: circle(50%);
}

.article {
    display: flow-root;
    max-width: 65ch;
    line-height: 1.9;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="article">
    <img class="wrap-image" src="author.jpg" alt="تصویر نویسنده">
    <h2>متن دور تصویر دایره‌ای</h2>
    <p>متن اطراف تصویر بر اساس شکل دایره‌ای آن جریان می‌یابد و خوانایی بهتری ایجاد می‌شود.</p>
</article>

<img class="hexagon" src="team.jpg" alt="عضو تیم در قاب شش‌ضلعی">
<img class="slanted" src="project.jpg" alt="تصویر پروژه با برش مورب">`
        },
        tip: 'shape-outside فقط روی عناصر شناور (float) اثر دارد و برای تصویرهای شفاف با پس‌زمینه نامنظم، alpha را هم در نظر بگیرید؛ در غیر این صورت از circle/ellipse ساده استفاده کنید.'
    },
    {
        id: 'css-image-modal',
        num: '55.4',
        title: 'CSS Image Modal',
        group: 'CSS Advanced',
        summary: 'مودال تصویر یا لایت‌باکس، تصویر را در اندازه بزرگ‌تر روی صفحه نمایش می‌دهد و پس‌زمینه را تیره می‌کند. می‌توان نسخه ساده آن را فقط با CSS و شبه‌کلاس :target ساخت که بدون جاوااسکریپت کار می‌کند.',
        points: [
            'ساختار رایج شامل یک لینک به شناسه مودال (href="#image-modal") و یک عنصر با id برابر ان شناسه است؛ شبه‌کلاس :target وقتی لینک فعال شود استایل نمایش را اعمال می‌کند.',
            'مودال با position: fixed و inset: 0 روی کل صفحه می‌نشیند و با display: grid و place-items: center تصویر را وسط‌چین می‌کند.',
            'برای انیمیشن نرم به جای display از opacity و visibility استفاده کنید؛ visibility: hidden از تعامل و فوکوس خارج می‌کند.',
            'لینک بستن با href="#close" یا href="#" می‌تواند :target را غیرفعال کند؛ همچنین دکمه بستن باید برچسب دسترس‌پذیر و ناحیه کلیک کافی داشته باشد.',
            'در HTML معنایی‌تر می‌توان از عنصر dialog با نمایش از طریق متد showModal جاوااسکریپت استفاده کرد؛ اگر مودال CSS خالص می‌سازید، بستن با کلید Escape را در نظر بگیرید و تصویر را با alt مناسب ارائه دهید.'
        ],
        code: {
            caption: 'لایت‌باکس تصویر با :target',
            lang: 'css',
            source: `.lightbox {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    padding: 24px;
    background-color: rgb(15 23 42 / 85%);
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.25s ease, visibility 0.25s;
}

.lightbox:target {
    opacity: 1;
    visibility: visible;
}

.lightbox img {
    max-width: min(92vw, 1000px);
    max-height: 82vh;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 20px 60px rgb(0 0 0 / 45%);
}

.lightbox-close {
    position: absolute;
    inset-block-start: 16px;
    inset-inline-end: 16px;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background-color: #ffffff;
    color: #0f172a;
    font-size: 1.4rem;
    text-decoration: none;
}

.thumb img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 12px;
}

@media (prefers-reduced-motion: reduce) {
    .lightbox {
        transition: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<a class="thumb" href="#image-modal" aria-label="نمایش بزرگ تصویر کوهستان">
    <img src="mountain-small.jpg" alt="نمای کوهستان در غروب">
</a>

<div class="lightbox" id="image-modal" role="dialog" aria-modal="true" aria-label="نمایش تصویر">
    <a class="lightbox-close" href="#close" aria-label="بستن">×</a>
    <img src="mountain-large.jpg" alt="نمای کوهستان در غروب">
</div>`
        },
        tip: 'نسخه CSS خالص با :target فوکوس را مدیریت نمی‌کند و بستن با Escape نیاز به جاوااسکریپت یا dialog دارد؛ برای مودال‌های مهم دسترس‌پذیری، عنصر dialog و مدیریت فوکوس را ترجیح دهید.'
    },
    {
        id: 'css-object-fit',
        num: '56',
        title: 'CSS object-fit',
        group: 'CSS Advanced',
        summary: 'ویژگی object-fit مشخص می‌کند تصویر یا ویدیو چطور درون قاب تعیین‌شده خود جا شود، بدون اینکه نسبت ابعاد اصلی‌اش به هم بخورد. این ویژگی هنگام ساخت کارت، آواتار و گالری با قاب‌های هم‌اندازه ضروری است.',
        points: [
            'object-fit روی عناصر جایگزین‌شونده مثل img، video و iframe کار می‌کند و نیاز دارد width و height یا aspect-ratio روی عنصر تعیین شده باشد.',
            'مقدار fill پیش‌فرض است و تصویر را می‌کشد تا قاب را پر کند؛ نسبت ابعاد اصلی ممکن است به هم بخورد.',
            'contain کل تصویر را داخل قاب نگه می‌دارد و ممکن است فضای خالی ایجاد شود؛ cover قاب را کامل پر می‌کند و بخشی از تصویر را می‌برد.',
            'none تصویر را در اندازه اصلی نگه می‌دارد و ممکن است بیرون بزند؛ scale-down بین none و contain اندازه کوچک‌تر را انتخاب می‌کند.',
            'بسیاری از افراد object-fit را با background-size اشتباه می‌گیرند؛ برای تصاویر معنادار و قابل دسترس از img با object-fit و برای تصاویر صرفاً تزئینی از background-size استفاده کنید.'
        ],
        table: {
            headers: ['مقدار', 'نسبت ابعاد', 'نتیجه'],
            rows: [
                ['fill', 'کشیده می‌شود', 'پرکردن قاب، احتمال اعوجاج'],
                ['contain', 'حفظ می‌شود', 'کل تصویر، فضای خالی احتمالی'],
                ['cover', 'حفظ می‌شود', 'پرکردن قاب، برش اضافه'],
                ['none', 'حفظ می‌شود', 'اندازه اصلی، احتمال برش'],
                ['scale-down', 'حفظ می‌شود', 'کوچک‌تر از none و contain']
            ]
        },
        code: {
            caption: 'یک قاب برای نسبت‌های مختلف تصویر',
            lang: 'css',
            source: `.thumb {
    width: 240px;
    height: 160px;
    border-radius: 12px;
    border: 1px solid #e2e8f0;
}

.cover {
    object-fit: cover;
}

.contain {
    object-fit: contain;
    background-color: #f1f5f9;
}

.fill {
    object-fit: fill;
}

.avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
    object-position: center top;
}

.video-box {
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: 14px;
    background-color: #0f172a;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<img class="thumb cover" src="wide.jpg" alt="تصویر افقی با برش cover">
<img class="thumb contain" src="wide.jpg" alt="تصویر کامل با contain">
<img class="avatar" src="portrait.jpg" alt="تصویر پروفایل">
<video class="video-box" src="intro.mp4" controls></video>`
        },
        tip: 'اگر تصویر با object-fit: cover گوشه‌هایش بیرون زد یا قاب گرد نبود، مطمئن شوید border-radius روی خود img قرار دارد و overflow: hidden را هم در صورت نیاز روی والد بگذارید.'
    },
    {
        id: 'css-object-position',
        num: '57',
        title: 'CSS object-position',
        group: 'CSS Advanced',
        summary: 'ویژگی object-position مشخص می‌کند تصویر یا ویدیو درون قاب object-fit در چه نقطه‌ای تراز شود. وقتی تصویر با cover برش می‌خورد، این ویژگی تعیین می‌کند کدام بخش مهم تصویر در دید بماند.',
        points: [
            'object-position با کلیدواژه‌هایی مثل center، top، bottom، left و right یا ترکیب آن‌ها تعیین می‌شود؛ پیش‌فرض center center است.',
            'می‌توان از درصد یا طول استفاده کرد؛ مثلاً object-position: 50% 20% بخش بالایی تصویر را نشان می‌دهد.',
            'این ویژگی بیشترین کاربرد را با object-fit: cover دارد؛ در contain و none هم جابه‌جایی تصویر داخل قاب ممکن است.',
            'برای پرتره‌ها معمولاً object-position: center top یا 50% 25% انتخاب خوبی است تا چهره در کادر بماند.',
            'می‌توانید در hover مقدار object-position را با transition تغییر دهید تا کاربر بخش‌های مختلف تصویر را ببیند.'
        ],
        code: {
            caption: 'تمرکز روی چهره و حرکت آرام افقی در hover',
            lang: 'css',
            source: `.portrait {
    width: 180px;
    height: 220px;
    object-fit: cover;
    object-position: 50% 20%;
    border-radius: 14px;
}

.landscape {
    width: 100%;
    height: 280px;
    object-fit: cover;
    object-position: center bottom;
    border-radius: 16px;
}

.pan {
    width: 320px;
    height: 200px;
    object-fit: cover;
    object-position: 0% 50%;
    border-radius: 12px;
    transition: object-position 1.2s ease;
}

.pan:hover {
    object-position: 100% 50%;
}

.sprite {
    width: 64px;
    height: 64px;
    object-fit: none;
    object-position: -64px 0;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<img class="portrait" src="person.jpg" alt="پرتره کاربر">
<img class="landscape" src="city.jpg" alt="خط افق شهر">
<img class="pan" src="panorama.jpg" alt="نمای پانورامای شهر">`
        },
        tip: 'برای تنظیم دقیق برش، درصدها را در DevTools تغییر دهید و نتیجه را ببینید؛ عدد دقیق به محل قرارگیری سوژه در فایل اصلی تصویر بستگی دارد.'
    },
    {
        id: 'css-masking',
        num: '58',
        title: 'CSS Masking',
        group: 'CSS Advanced',
        summary: 'ماسک‌گذاری (Masking) بخش‌هایی از عنصر یا تصویر را نمایان و بخش‌های دیگر را پنهان می‌کند. برخلاف برش ساده، ماسک می‌تواند با تصویر، گرادیان یا SVG شکل‌های نرم و پیچیده بسازد و برای افکت محو شدن لبه‌ها عالی است.',
        points: [
            'ویژگی mask-image منبع ماسک را تعیین می‌کند؛ هر جا ماسک شفاف باشد، محتوای زیرین پنهان می‌شود و هر جا مات باشد دیده می‌شود.',
            'ویژگی‌های mask-repeat، mask-position، mask-size و mask-mode رفتار ماسک را کنترل می‌کنند، مشابه ویژگی‌های پس‌زمینه.',
            'برای سازگاری بیشتر با مرورگرهای قدیمی‌تر، نسخه پیشوندی -webkit-mask-image را هم در کنار نسخه استاندارد بنویسید.',
            'ماسک گرادیانی برای محو کردن نرم لبه تصاویر یا متن استفاده می‌شود و نیازی به تصویر PNG شفاف ندارد.',
            'clip-path شکل برش سخت‌تری ایجاد می‌کند، در حالی که mask-image می‌تواند شفافیت و لبه‌های نرم داشته باشد؛ برای دسترس‌پذیری توجه کنید محتوای بریده‌شده هنوز در DOM باقی است.'
        ],
        table: {
            headers: ['ویژگی', 'نقش', 'نمونه'],
            rows: [
                ['mask-image', 'منبع ماسک', 'linear-gradient(...) / url(mask.svg)'],
                ['mask-size', 'اندازه ماسک', 'cover / contain'],
                ['mask-position', 'جای ماسک', 'center'],
                ['mask-repeat', 'تکرار ماسک', 'no-repeat'],
                ['clip-path', 'برش برداری', 'circle(50%) / polygon(...)']
            ]
        },
        code: {
            caption: 'محو کردن لبه تصویر و برش دایره‌ای',
            lang: 'css',
            source: `.fade-image {
    width: 100%;
    height: 280px;
    object-fit: cover;
    -webkit-mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000 60%, transparent 100%);
}

.fade-sides {
    width: 100%;
    overflow: hidden;
    -webkit-mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
    mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
}

.circle-mask {
    width: 180px;
    height: 180px;
    object-fit: cover;
    -webkit-mask-image: radial-gradient(circle, #000 60%, transparent 61%);
    mask-image: radial-gradient(circle, #000 60%, transparent 61%);
}

.clip-avatar {
    width: 120px;
    height: 120px;
    object-fit: cover;
    clip-path: circle(50%);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<img class="fade-image" src="mountain.jpg" alt="تصویر کوه با محو شدن پایین">
<article class="fade-sides">محتوای دارای لبه‌های محو</article>
<img class="circle-mask" src="portrait.jpg" alt="تصویر پروفایل با ماسک دایره‌ای">
<img class="clip-avatar" src="portrait.jpg" alt="آواتار با برش دایره‌ای">`
        },
        tip: 'برای ماسک روی تصاویری که معنای مهمی دارند، متن جایگزین و توضیح کافی بدهید؛ ماسک ممکن است بخشی از تصویر را پنهان کند اما اطلاعات را از DOM حذف نمی‌کند.'
    },
    {
        id: 'css-masking-png-svg',
        num: '58.1',
        title: 'Masking with PNG and SVG',
        group: 'CSS Advanced',
        parent: 'css-masking',
        summary: 'ماسک می‌تواند از فایل PNG با کانال شفاف یا از SVG استفاده کند تا شکل‌های دقیق و لبه‌های نرم ایجاد شود. ماسک PNG بر اساس شفافیت تصویر کار می‌کند و ماسک SVG با روشنایی یا کانال آلفا شکل را تعیین می‌کند.',
        points: [
            'برای ماسک PNG، تصویر ماسک باید پس‌زمینه شفاف داشته باشد؛ جاهایی که شفاف است محتوای زیرین پنهان می‌شود و جاهای مات دیده می‌شود.',
            'می‌توان از یک SVG درون‌خطی یا فایل SVG با mask-image: url("mask.svg") استفاده کرد؛ SVG برای شکل‌های برداری و مقیاس‌پذیر بهترین کیفیت را دارد.',
            'ویژگی‌های mask-repeat، mask-position، mask-size و mask-mode شبیه پس‌زمینه عمل می‌کنند؛ mask-mode: alpha بر اساس شفافیت و luminance بر اساس روشنایی ماسک عمل می‌کند.',
            'با mask-image: url("sprite.svg#mask-id") می‌توان به یک نماد مشخص داخل فایل SVG ارجاع داد و از آن به عنوان ماسک استفاده کرد.',
            'برای سازگاری با مرورگرهای قدیمی‌تر، نسخه پیشوندی -webkit-mask-image را نیز بنویسید؛ همچنین ماسک فقط ظاهر را تغییر می‌دهد و در دسترس‌پذیری و متن جایگزین تأثیری ندارد.'
        ],
        code: {
            caption: 'ماسک با PNG شفاف، SVG برداری و ارجاع به نماد SVG',
            lang: 'css',
            source: `.masked-png {
    width: 280px;
    height: 280px;
    object-fit: cover;
    -webkit-mask-image: url("../images/blob-mask.png");
    mask-image: url("../images/blob-mask.png");
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
}

.masked-svg {
    width: 260px;
    height: 260px;
    background-image: linear-gradient(135deg, #2563eb, #db2777);
    -webkit-mask-image: url("../images/star-mask.svg");
    mask-image: url("../images/star-mask.svg");
    -webkit-mask-size: contain;
    mask-size: contain;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
}

.masked-symbol {
    width: 220px;
    height: 220px;
    background-color: #0f172a;
    -webkit-mask-image: url("../images/masks.svg#circle");
    mask-image: url("../images/masks.svg#circle");
    -webkit-mask-size: cover;
    mask-size: cover;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
}

.avatar-frame {
    width: 160px;
    height: 160px;
    object-fit: cover;
    -webkit-mask-image: radial-gradient(circle, #000 62%, transparent 64%);
    mask-image: radial-gradient(circle, #000 62%, transparent 64%);
}`
        },
        extra: {
            caption: 'نمونه SVG ماسک و ساختار HTML',
            lang: 'html',
            source: `<svg width="0" height="0" aria-hidden="true">
    <defs>
        <mask id="circle-mask">
            <circle cx="50" cy="50" r="50" fill="white"/>
        </mask>
    </defs>
</svg>

<img class="masked-png" src="photo.jpg" alt="تصویر با ماسک فایل PNG">
<div class="masked-svg" role="img" aria-label="شکل ستاره با ماسک SVG"></div>
<img class="avatar-frame" src="portrait.jpg" alt="تصویر پروفایل با ماسک دایره‌ای">`
        },
        tip: 'ماسک PNG را با پس‌زمینه شفاف ذخیره کنید؛ اگر پس‌زمینه سفید یا مشکی باشد، نتیجه ماسک بر اساس روشنایی ممکن است برعکس یا ناقص ظاهر شود. در SVG هم مقدار fill شکل ماسک را مشخص کنید.'
    }
);
