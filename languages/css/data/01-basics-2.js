COURSE_LESSONS.push(
    {
        id: 'css-errors',
        num: '5.1',
        title: 'CSS Errors',
        group: 'CSS Basics',
        summary: 'خطاهای CSS معمولاً باعث از کار افتادن کل صفحه نمی‌شوند؛ مرورگر قاعده یا ویژگی نامعتبر را نادیده می‌گیرد و بقیه استایل‌ها را اعمال می‌کند. شناخت انواع خطا و ابزارهای پیدا کردن آن‌ها به شما کمک می‌کند سریع‌تر مشکل را رفع کنید.',
        points: [
            'خطای سینتکسی مثل جا افتادن آکولاد، سمی‌کالن یا کوتیشن باعث می‌شود مرورگر بخشی از قاعده را نامعتبر بداند و از آن رد شود.',
            'نام اشتباه ویژگی یا مقدار نامعتبر برای آن ویژگی نیز نادیده گرفته می‌شود؛ مثلاً color: #12 یا padding: -10px.',
            'خطاهای منطقی سینتکس را نمی‌شکنند اما نتیجه اشتباه می‌دهند؛ مثل specificity پایین‌تر، ترتیب اشتباه فایل‌ها یا مقدار پیش‌فرضی که انتظارش را نداشتید.',
            'در DevTools بخش Console خطاهای CSS و در تب Styles اعلان‌های خط‌خورده را ببینید؛ پنل Issues هم مشکلات سازگاری و دسترس‌پذیری را گزارش می‌دهد.',
            'برای اعتبارسنجی رسمی می‌توانید فایل CSS را در سرویس W3C CSS Validator بررسی کنید و در پروژه‌های بزرگ از linter مثل Stylelint استفاده کنید.'
        ],
        table: {
            headers: ['نوع خطا', 'نمونه', 'نتیجه'],
            rows: [
                ['جا افتادن سمی‌کالن', 'color: red background: white;', 'ویژگی بعدی نامعتبر می‌شود'],
                ['آکولاد باز یا بسته اشتباه', 'body { color: red;', 'بقیه فایل ممکن است نادیده گرفته شود'],
                ['مقدار نامعتبر', 'width: auto-fill;', 'فقط همان اعلان نادیده گرفته می‌شود'],
                ['نام ویژگی اشتباه', 'colour: red;', 'اعلان نادیده گرفته می‌شود'],
                ['خطای منطقی', 'قاعده ضعیف‌تر بعد از قوی‌تر', 'سینتکس درست اما نتیجه اشتباه']
            ]
        },
        code: {
            caption: 'نمونه خطاهای رایج و نسخه اصلاح‌شده',
            lang: 'css',
            source: `/* خطا: سمی‌کالن جا افتاده و ویژگی بعدی نامعتبر می‌شود */
.card {
    color: #1f2937
    background-color: #ffffff;
}

/* درست */
.card-fixed {
    color: #1f2937;
    background-color: #ffffff;
}

/* خطا: مقدار منفی برای padding مجاز نیست */
.box {
    padding: -10px;
}

/* خطا: پرانتز بسته نشده */
.title {
    font-size: clamp(1.5rem, 2vw, 2rem;
}

/* درست */
.title-fixed {
    font-size: clamp(1.5rem, 2vw, 2rem);
}`
        },
        extra: {
            caption: 'بررسی خطا در DevTools',
            lang: 'html',
            source: `<link rel="stylesheet" href="styles.css">

<!-- در DevTools:
     1. تب Console را برای خطاهای CSS باز کنید.
     2. در تب Elements روی عنصر کلیک کنید و در Styles خط‌خورده‌ها را ببینید.
     3. در تب Issues هشدارهای سازگاری و دسترس‌پذیری را بررسی کنید. -->`
        },
        tip: 'اگر یک ویژگی اعمال نمی‌شود، اول مطمئن شوید نام ویژگی و مقدار درست است و بعد در DevTools ببینید آیا قاعده خط خورده یا قاعده قوی‌تری آن را بازنویسی کرده است.'
    },
    {
        id: 'css-colors',
        num: '6',
        title: 'CSS Colors',
        group: 'CSS Basics',
        summary: 'رنگ‌ها در CSS هم برای متن (color) و هم برای پس‌زمینه (background-color) و سایر بخش‌های عنصر مانند کادر استفاده می‌شوند. CSS چند روش استاندارد برای تعریف رنگ دارد: نام رنگ، هگز، RGB و HSL.',
        points: [
            'ویژگی color رنگ متن را تعیین می‌کند و به فرزندان عنصر به ارث می‌رسد؛ background-color رنگ پس‌زمینه را تنظیم می‌کند و ارث نمی‌رسد.',
            'نام‌های استاندارد مثل red یا rebeccapurple ساده‌ترین راه هستند، اما برای طراحی دقیق معمولاً از کد هگز یا توابع رنگی استفاده می‌شود.',
            'کد هگز شش‌رقمی مثل #2563eb از سه جفت مقدار قرمز، سبز و آبی تشکیل شده است؛ شکل کوتاه #26e معادل #2266ee است.',
            'توابع rgb() و hsl() خوانایی بیشتری دارند و نسخه‌های rgba() و hsla() یا سینتکس اسلش، شفافیت رنگ (alpha) را بین 0 و 1 کنترل می‌کنند.',
            'کنتراست متن و پس‌زمینه باید کافی باشد تا خوانایی حفظ شود؛ برای تأکید هرگز فقط به رنگ تکیه نکنید و از متن یا آیکون هم استفاده کنید.'
        ],
        table: {
            headers: ['روش', 'نمونه', 'توضیح'],
            rows: [
                ['نام رنگ', 'color: tomato;', 'رنگ‌های نام‌دار استاندارد CSS'],
                ['هگز', 'color: #2563eb;', 'پرکاربردترین فرمت در طراحی وب'],
                ['RGB', 'color: rgb(37 99 235);', 'مقادیر 0 تا 255 برای سه کانال'],
                ['RGBA', 'background: rgb(37 99 235 / 50%);', 'همراه با شفافیت'],
                ['HSL', 'color: hsl(221 83% 53%);', 'مبتنی بر رنگ، اشباع و روشنایی']
            ]
        },
        code: {
            caption: 'تعریف رنگ متن و پس‌زمینه با روش‌های مختلف',
            lang: 'css',
            source: `body {
    color: #1f2937;
    background-color: #f8fafc;
}

.note {
    color: hsl(221 83% 43%);
    background-color: hsl(214 100% 96%);
    border-inline-start: 4px solid currentColor;
    padding: 12px 16px;
}

.alert-danger {
    color: rgb(185 28 28);
    background-color: rgb(254 226 226 / 80%);
    padding: 12px 16px;
    border-radius: 8px;
}`
        },
        extra: {
            caption: 'ساختار HTML متناظر',
            lang: 'html',
            source: `<p class="note">این نکته با رنگ آبی نمایش داده می‌شود.</p>
<div class="alert-danger">خطا: اتصال به سرور برقرار نشد.</div>`
        },
        tip: 'برای بررسی کنتراست رنگ‌ها از ابزار DevTools مرورگر یا وب‌سایت WebAIM Contrast Checker استفاده کنید؛ نسبت 4.5:1 برای متن معمولی حد قابل قبول است.'
    },
    {
        id: 'css-colors-values',
        num: '6.1',
        title: 'Color Values',
        group: 'CSS Basics',
        parent: 'css-colors',
        summary: 'مقادیر رنگ در CSS فقط برای متن نیستند؛ در پس‌زمینه، کادر، سایه، گرادیان و متغیرها هم به کار می‌روند. شناخت فرمت‌های هگز، RGB، HSL و کلیدواژه‌های ویژه به شما امکان می‌دهد رنگ‌ها را دقیق‌تر و خواناتر بنویسید.',
        points: [
            'هگز هشت‌رقمی مثل #2563ebcc شامل شفافیت هم هست؛ دو رقم آخر مقدار alpha را مشخص می‌کنند.',
            'در سینتکس مدرن rgb(37 99 235 / 0.5) و hsl(221 83% 53% / 50%) نیازی به کاما نیست و اسلش بخش شفافیت را جدا می‌کند.',
            'کلیدواژه transparent معادل رنگ کاملاً شفاف است و currentColor رنگ متن عنصر را برمی‌گرداند.',
            'تابع color-mix() در مرورگرهای جدید دو رنگ را با درصد مشخص ترکیب می‌کند؛ برای پروژه‌های واقعی پشتیبانی مرورگرها را بررسی کنید.',
            'HSL برای ساخت پالت آسان‌تر است: با تغییر روشنایی (L) می‌توان طیف تیره و روشن یک رنگ را ساخت.'
        ],
        code: {
            caption: 'فرمت‌های پیشرفته‌تر رنگ',
            lang: 'css',
            source: `:root {
    --brand: hsl(221 83% 53%);
}

.badge {
    background-color: hsl(221 83% 53% / 12%);
    color: var(--brand);
}

.glass {
    background-color: rgb(255 255 255 / 70%);
    border: 1px solid rgb(255 255 255 / 60%);
}

.ghost {
    color: inherit;
    border-color: currentColor;
}

.mixed {
    background-color: color-mix(in srgb, var(--brand) 20%, white);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<span class="badge">جدید</span>
<div class="glass">پنل نیمه‌شفاف</div>
<button class="ghost">دکمه شبح</button>`
        },
        tip: 'اگر رنگ اصلی پروژه را در یک متغیر CSS نگه دارید، می‌توانید با color-mix یا alpha همان رنگ، نسخه‌های روشن و شفاف آن را بدون تعریف رنگ جدید بسازید.'
    },
    {
        id: 'css-color-keywords',
        num: '6.2',
        title: 'Color Keywords',
        group: 'CSS Basics',
        parent: 'css-colors',
        summary: 'CSS مجموعه‌ای از رنگ‌های نام‌دار استاندارد را ارائه می‌دهد که می‌توان به‌جای کدهای عددی از آن‌ها استفاده کرد. کلیدواژه‌های ویژه مثل transparent و currentColor هم در طراحی کاربردهای مهمی دارند.',
        points: [
            'رنگ‌های نام‌دار استاندارد مثل black، white، tomato، gold و rebeccapurple برای خوانایی و پروتوتایپ سریع مناسب‌اند.',
            'کلیدواژه transparent معادل رنگ کاملاً شفاف است و برای پس‌زمینه دکمه‌های خطی یا پاک کردن رنگ پیش‌فرض مفید است.',
            'currentColor رنگ متن فعلی عنصر را برمی‌گرداند؛ با آن می‌توان کادر، آیکون یا پس‌زمینه را هم‌رنگ متن کرد و با تغییر رنگ متن، همه هماهنگ عوض شوند.',
            'رنگ‌های سیستمی مثل Canvas و CanvasText برای هماهنگی با تم سیستم یا حالت کنتراست بالا در مرورگرهای جدید قابل استفاده‌اند.',
            'برای پروژه واقعی معمولاً رنگ‌های نام‌دار به‌عنوان مقدار متغیر CSS یا رنگ پشتیبان به کار می‌روند و پالت اصلی با هگز یا HSL تعریف می‌شود.'
        ],
        code: {
            caption: 'استفاده از رنگ‌های نام‌دار و currentColor',
            lang: 'css',
            source: `.alert {
    color: crimson;
    background-color: mistyrose;
    border: 1px solid currentColor;
    border-radius: 8px;
    padding: 12px 14px;
}

.btn-outline {
    color: royalblue;
    background-color: transparent;
    border: 2px solid currentColor;
    padding: 8px 14px;
    border-radius: 8px;
}

.icon-box {
    color: rebeccapurple;
}

.icon-box svg {
    width: 20px;
    height: 20px;
    stroke: currentColor;
    fill: none;
}

.system-note {
    color: CanvasText;
    background-color: Canvas;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p class="alert">رنگ کادر با currentColor هماهنگ با متن است.</p>
<button class="btn-outline" type="button">دکمه خطی</button>

<div class="icon-box">
    <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8"></circle>
    </svg>
    آیکون هم‌رنگ متن
</div>`
        },
        tip: 'رنگ‌های نام‌دار برای وایرفریم و نمونه اولیه عالی‌اند، اما برای پالت نهایی پروژه از متغیرهای معنادار مثل --brand و --danger استفاده کنید تا تغییر رنگ سراسری ساده باشد.'
    },
    {
        id: 'css-backgrounds',
        num: '7',
        title: 'CSS Backgrounds',
        group: 'CSS Basics',
        summary: 'ویژگی‌های background پس‌زمینه عناصر را کنترل می‌کنند: رنگ، تصویر، تکرار، موقعیت و اندازه. ترکیب درست این ویژگی‌ها پایه ساخت هدرهای تصویری، کارت‌ها و بخش‌های جذاب صفحه است.',
        points: [
            'background-color رنگ پس‌زمینه را تعیین می‌کند و مقدار پیش‌فرض آن transparent است؛ بنابراین پس‌زمینه والد از زیر آن دیده می‌شود.',
            'background-image تصویر یا گرادیان پس‌زمینه را تعریف می‌کند و با url() مسیر فایل مشخص می‌شود.',
            'background-repeat کنترل می‌کند تصویر تکرار شود یا نه؛ مقدارهای رایج repeat، no-repeat، repeat-x و repeat-y هستند.',
            'background-position محل قرارگیری تصویر و background-size اندازه آن را تعیین می‌کند؛ cover کل ناحیه را پر می‌کند و contain تصویر را کامل نشان می‌دهد.',
            'background-attachment: fixed تصویر را نسبت به ویوپورت ثابت نگه می‌دارد، هرچند در موبایل رفتار آن محدود است و در طراحی مدرن کمتر استفاده می‌شود.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'کاربرد'],
            rows: [
                ['background-color', 'background-color: #0f172a;', 'رنگ پشت عنصر'],
                ['background-image', 'background-image: url("hero.jpg");', 'تصویر یا گرادیان'],
                ['background-repeat', 'background-repeat: no-repeat;', 'عدم تکرار تصویر'],
                ['background-position', 'background-position: center;', 'موقعیت تصویر'],
                ['background-size', 'background-size: cover;', 'پر کردن کل ناحیه']
            ]
        },
        code: {
            caption: 'پس‌زمینه رنگی، تصویری و گرادیانی',
            lang: 'css',
            source: `.page {
    background-color: #f1f5f9;
    min-height: 100vh;
}

.hero {
    min-height: 320px;
    padding: 48px 24px;
    color: #ffffff;
    background-image: linear-gradient(rgb(15 23 42 / 65%), rgb(15 23 42 / 65%)), url("hero.jpg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
}

.pattern {
    background-color: #ffffff;
    background-image: url("dots.svg");
    background-repeat: repeat-x;
    background-position: top;
}`
        },
        extra: {
            caption: 'ساختار HTML متناظر',
            lang: 'html',
            source: `<main class="page">
    <section class="hero">
        <h1>یادگیری CSS از پایه</h1>
        <p>ساخت رابط‌های زیبا و واکنش‌گرا</p>
    </section>
</main>`
        },
        tip: 'اگر تصویر پس‌زمینه بارگذاری نشد، متن روی رنگ background-color نمایان می‌شود؛ بنابراین همیشه یک رنگ پشتیبان کنار background-image تعریف کنید.'
    },
    {
        id: 'css-backgrounds-image',
        num: '7.1',
        title: 'Background Image',
        group: 'CSS Basics',
        parent: 'css-backgrounds',
        summary: 'تصویر پس‌زمینه با background-image اضافه می‌شود و با ویژگی‌های تکمیلی مانند background-size و background-position کنترل می‌شود. مسیر تصویر نسبت به محل قرارگیری فایل CSS محاسبه می‌شود، نه فایل HTML.',
        points: [
            'مسیر url() نسبت به فایل CSS محاسبه می‌شود؛ مثلاً در css/style.css مسیر url("../images/bg.jpg") به پوشه images در ریشه پروژه اشاره می‌کند.',
            'background-size: cover ناحیه را کامل پر می‌کند و ممکن است بخشی از تصویر بریده شود؛ contain کل تصویر را نشان می‌دهد اما ممکن است فضای خالی باقی بماند.',
            'با background-position می‌توان نقطه تمرکز تصویر را تعیین کرد؛ مقادیری مثل center، top right یا 50% 20% رایج هستند.',
            'اگر چند تصویر یا گرادیان بدهید، لایه‌ها با کاما جدا می‌شوند و لایه اول روی بقیه قرار می‌گیرد؛ می‌توان روی تصویر اصلی سایه یا گرادیان گذاشت.',
            'برای تصاویر تزئینی خالص می‌توان از CSS استفاده کرد، اما اگر تصویر بخشی از محتواست از تگ img با متن جایگزین بهره ببرید.'
        ],
        code: {
            caption: 'پوشش کامل، جایگاه تمرکز و چند لایه پس‌زمینه',
            lang: 'css',
            source: `.cover {
    height: 360px;
    background-image: url("../images/cover.jpg");
    background-repeat: no-repeat;
    background-position: center 30%;
    background-size: cover;
}

.overlay {
    padding: 32px;
    color: #ffffff;
    background-image:
        linear-gradient(90deg, rgb(0 0 0 / 70%), rgb(0 0 0 / 10%)),
        url("../images/city.jpg");
    background-size: cover;
    background-position: center;
}

.logo-tile {
    width: 120px;
    height: 120px;
    background-image: url("../images/logo.png");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="cover"></section>
<section class="overlay">
    <h2>شهر در شب</h2>
</section>
<div class="logo-tile" role="img" aria-label="لوگوی شرکت"></div>`
        },
        tip: 'برای تصاویر پس‌زمینه‌ای که محتوای معناداری دارند، حتماً رنگ جایگزین یا متن جایگزین در نظر بگیرید تا در صورت بارگذاری نشدن تصویر، اطلاعات از دست نرود.'
    },
    {
        id: 'css-backgrounds-shorthand',
        num: '7.2',
        title: 'Background Shorthand',
        group: 'CSS Basics',
        parent: 'css-backgrounds',
        summary: 'ویژگی کوتاه‌نویس background می‌تواند چند خصوصیت پس‌زمینه را در یک خط تعریف کند. این خلاصه‌نویسی کد را کوتاه‌تر می‌کند، اما اگر با دقت استفاده نشود ویژگی‌های تعیین‌نشده را به مقدار اولیه برمی‌گرداند.',
        points: [
            'ترتیب پیشنهادی در shorthand شامل رنگ، تصویر، تکرار، موقعیت/اندازه و اتصال است؛ مرورگر ترتیب نسبتاً منعطفی را می‌پذیرد.',
            'موقعیت و اندازه با اسلش از هم جدا می‌شوند: background: url("bg.jpg") center / cover no-repeat;',
            'هر خصوصیتی که در shorthand نیاورید به مقدار اولیه خود بازمی‌گردد؛ مثلاً اگر color را ننویسید پس‌زمینه شفاف می‌شود.',
            'برای چند پس‌زمینه، لایه‌ها را با کاما جدا کنید و shorthand هر لایه را جداگانه بنویسید.',
            'در کدهای تیمی، برای پس‌زمینه‌های پیچیده یا چندلایه، استفاده از ویژگی‌های جداگانه خواناتر و کم‌خطاتر است.'
        ],
        table: {
            headers: ['مقدار در shorthand', 'معنای دقیق'],
            rows: [
                ['url("bg.jpg")', 'background-image'],
                ['center / cover', 'background-position / background-size'],
                ['no-repeat', 'background-repeat'],
                ['fixed', 'background-attachment'],
                ['#0f172a', 'background-color']
            ]
        },
        code: {
            caption: 'مقایسه کوتاه‌نویس و بلندنویس',
            lang: 'css',
            source: `/* کوتاه‌نویس */
.banner {
    background: #0f172a url("banner.jpg") center / cover no-repeat;
}

/* معادل بلندنویس و خواناتر */
.banner-long {
    background-color: #0f172a;
    background-image: url("banner.jpg");
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
}

/* چند لایه با shorthand */
.multi {
    background:
        linear-gradient(rgb(0 0 0 / 55%), rgb(0 0 0 / 55%)) center / cover no-repeat,
        url("photo.jpg") center / cover no-repeat;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="banner">بنر اصلی</section>
<section class="multi">تصویر با لایه تیره</section>`
        },
        tip: 'اگر بعد از نوشتن shorthand خواستید یک ویژگی مثل background-repeat را جداگانه تغییر دهید، مطمئن شوید ویژگی‌های دیگری که در shorthand نبودند ناخواسته ریست نشده‌اند.'
    },
    {
        id: 'css-backgrounds-attachment',
        num: '7.3',
        title: 'Background Attachment',
        group: 'CSS Basics',
        parent: 'css-backgrounds',
        summary: 'ویژگی background-attachment مشخص می‌کند تصویر پس‌زمینه با اسکرول صفحه حرکت کند، ثابت بماند یا با محتوای عنصر اسکرول شود. مقدار fixed افکت پارالاکس ساده می‌سازد، اما در موبایل محدودیت‌هایی دارد.',
        points: [
            'مقدار scroll پیش‌فرض است؛ تصویر با عنصر اسکرول می‌شود و نسبت به ناحیه پس‌زمینه ثابت می‌ماند.',
            'مقدار fixed تصویر را نسبت به ویوپورت ثابت نگه می‌دارد و هنگام اسکرول صفحه، محتوا روی آن حرکت می‌کند.',
            'مقدار local تصویر را نسبت به محتوای خود عنصر ثابت می‌کند؛ اگر خود عنصر اسکرول داخلی داشته باشد، تصویر با محتوای آن جابه‌جا می‌شود.',
            'در مرورگرهای موبایل، fixed گاهی به‌صورت خودکار شبیه scroll رفتار می‌کند و می‌تواند هزینه رندر داشته باشد؛ برای افکت پایدارتر روی موبایل از یک عنصر position: fixed یا background ثابت‌شده در بخش استفاده کنید.',
            'background-attachment بخشی از کوتاه‌نویس background است ولی برای وضوح بهتر می‌توان آن را جداگانه نوشت.'
        ],
        table: {
            headers: ['مقدار', 'رفتار', 'کاربرد'],
            rows: [
                ['scroll', 'حرکت با عنصر', 'حالت پیش‌فرض'],
                ['fixed', 'ثابت نسبت به ویوپورت', 'افکت پارالاکس ساده'],
                ['local', 'حرکت با محتوای اسکرول‌شونده', 'باکس دارای اسکرول داخلی']
            ]
        },
        code: {
            caption: 'پس‌زمینه ثابت و مقایسه با حالت پیش‌فرض',
            lang: 'css',
            source: `.parallax {
    min-height: 420px;
    color: #ffffff;
    background-image:
        linear-gradient(rgb(15 23 42 / 55%), rgb(15 23 42 / 55%)),
        url("../images/mountain.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
}

.scroll-section {
    min-height: 320px;
    background-image: url("../images/pattern.svg");
    background-repeat: repeat;
    background-attachment: scroll;
}

.scroll-box {
    height: 220px;
    overflow: auto;
    padding: 16px;
    background-image: url("../images/dots.svg");
    background-attachment: local;
}

@media (max-width: 700px) {
    .parallax {
        background-attachment: scroll;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="parallax">
    <h2>بخش با پس‌زمینه ثابت</h2>
</section>
<section class="scroll-section">پس‌زمینه معمولی</section>
<div class="scroll-box">
    <p>محتوای بلند برای اسکرول داخلی...</p>
</div>`
        },
        tip: 'افکت fixed در موبایل می‌تواند کند باشد و در برخی مرورگرها نادیده گرفته شود؛ در Media Query صفحه‌های کوچک آن را به scroll تغییر دهید تا تجربه یکدست‌تر باشد.'
    },
    {
        id: 'css-backgrounds-size-origin-clip',
        num: '7.4',
        title: 'Background Size, Origin and Clip',
        group: 'CSS Basics',
        parent: 'css-backgrounds',
        summary: 'ویژگی‌های اندازه، مبدأ و برش پس‌زمینه کنترل دقیق‌تری روی تصویر و رنگ پس‌زمینه می‌دهند. با آن‌ها می‌توان تعیین کرد تصویر چطور مقیاس شود، از کدام ناحیه جعبه شروع شود و تا کجا دیده شود.',
        points: [
            'background-size مقادیر auto، cover، contain یا طول و درصد می‌پذیرد؛ با دو مقدار می‌توان عرض و ارتفاع را جدا تعیین کرد.',
            'background-origin مشخص می‌کند تصویر پس‌زمینه از کدام ناحیه جعبه شروع شود: padding-box (پیش‌فرض)، border-box یا content-box.',
            'background-clip تعیین می‌کند پس‌زمینه تا کدام ناحیه بریده شود؛ مقدار text پس‌زمینه را فقط داخل حروف نمایش می‌دهد.',
            'ترکیب background-clip: text با color: transparent افکت متن گرادیانی می‌سازد و در مرورگرهای قدیمی‌تر به -webkit-background-clip نیاز دارد.',
            'background-clip روی رنگ پس‌زمینه و تصویر هر دو اثر می‌گذارد، در حالی که background-origin فقط محل شروع تصویر را تغییر می‌دهد.'
        ],
        table: {
            headers: ['ویژگی', 'مقدار', 'نتیجه'],
            rows: [
                ['background-size', 'cover', 'پر کردن کامل ناحیه با برش اضافه'],
                ['background-size', 'contain', 'نمایش کامل تصویر'],
                ['background-origin', 'content-box', 'شروع تصویر از ناحیه محتوا'],
                ['background-clip', 'padding-box', 'برش پس‌زمینه تا لبه padding'],
                ['background-clip', 'text', 'پس‌زمینه داخل متن']
            ]
        },
        code: {
            caption: 'کنترل اندازه، مبدأ و برش پس‌زمینه',
            lang: 'css',
            source: `.banner {
    padding: 24px;
    border: 10px solid #e2e8f0;
    background-image: url("../images/photo.jpg");
    background-repeat: no-repeat;
    background-size: cover;
    background-origin: content-box;
    background-clip: padding-box;
}

.framed {
    padding: 20px;
    border: 12px solid rgb(37 99 235 / 20%);
    background-color: #f8fafc;
    background-clip: padding-box;
}

.gradient-title {
    display: inline-block;
    font-size: clamp(2rem, 5vw, 3.5rem);
    background-image: linear-gradient(90deg, #2563eb, #7c3aed, #db2777);
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
}

.contain-box {
    height: 180px;
    padding: 16px;
    background-image: url("../images/logo.png");
    background-repeat: no-repeat;
    background-position: center;
    background-size: contain;
    background-origin: content-box;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="banner">پس‌زمینه با برش و مبدأ مشخص</section>
<div class="framed">پس‌زمینه فقط تا محدوده padding دیده می‌شود</div>
<h1 class="gradient-title">عنوان گرادیانی</h1>
<div class="contain-box" role="img" aria-label="لوگوی کامل"></div>`
        },
        tip: 'در background-clip: text حتماً یک رنگ پشتیبان روی عنصر تعیین کنید؛ در مرورگرهایی که این ویژگی را پشتیبانی نمی‌کنند متن شفاف ممکن است دیده نشود.'
    },
    {
        id: 'css-multiple-backgrounds',
        num: '7.5',
        title: 'Multiple Backgrounds',
        group: 'CSS Basics',
        parent: 'css-backgrounds',
        summary: 'CSS اجازه می‌دهد چند تصویر یا گرادیان را همزمان روی یک عنصر قرار دهید. لایه‌ها با کاما از هم جدا می‌شوند و اولین لایه بالاترین لایه قرار می‌گیرد؛ این قابلیت برای ترکیب تصویر و لایه خوانایی بسیار مفید است.',
        points: [
            'ترتیب لایه‌ها از بالا به پایین است: اولین لایه روی همه لایه‌های بعدی قرار می‌گیرد.',
            'می‌توان برای هر لایه ویژگی جداگانه مثل background-size، background-position و background-repeat داد؛ اگر تعداد مقادیر کمتر باشد، بین لایه‌ها تکرار می‌شوند.',
            'استفاده از background-color فقط یک رنگ دارد و همیشه زیر همه تصاویر لایه‌ها قرار می‌گیرد.',
            'برای ساخت افکت‌های تزئینی می‌توان چند گرادیان را با هم ترکیب کرد؛ به عنوان مثال گرادیان تیره روی عکس برای خوانایی متن.',
            'لایه‌های زیاد و تصاویر سنگین می‌توانند هزینه رندر و بارگذاری داشته باشند؛ تعداد لایه‌ها را کم و از گرادیان‌های سبک استفاده کنید.'
        ],
        table: {
            headers: ['لایه', 'مثال', 'موقعیت'],
            rows: [
                ['لایه اول', 'linear-gradient(...)', 'روی همه'],
                ['لایه دوم', 'url("overlay.svg")', 'زیر لایه اول'],
                ['لایه سوم', 'url("photo.jpg")', 'پایین‌ترین تصویر'],
                ['رنگ', 'background-color', 'زیر همه تصاویر']
            ]
        },
        code: {
            caption: 'ترکیب گرادیان، الگو و تصویر در چند لایه',
            lang: 'css',
            source: `.hero {
    min-height: 440px;
    padding: 48px 24px;
    color: #ffffff;
    background-image:
        linear-gradient(90deg, rgb(15 23 42 / 80%) 0%, rgb(15 23 42 / 15%) 60%),
        url("../images/dots.svg"),
        url("../images/hero.jpg");
    background-position: center, top left, center;
    background-size: cover, 240px 240px, cover;
    background-repeat: no-repeat, repeat, no-repeat;
    background-color: #0f172a;
}

.card-pattern {
    padding: 24px;
    border-radius: 16px;
    background-image:
        radial-gradient(circle at top right, rgb(96 165 250 / 25%), transparent 45%),
        linear-gradient(135deg, #1e293b, #0f172a);
    color: #ffffff;
}

.fallback {
    background-color: #1d4ed8;
    background-image:
        linear-gradient(120deg, transparent 40%, rgb(255 255 255 / 15%) 40% 60%, transparent 60%),
        url("../images/stripes.png");
    background-size: cover, 80px 80px;
    background-repeat: no-repeat, repeat;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="hero">
    <h1>لایه‌بندی پس‌زمینه</h1>
    <p>متن روی گرادیان تیره خوانا است.</p>
</section>

<article class="card-pattern">
    <h2>کارت با گرادیان چندلایه</h2>
</article>`
        },
        tip: 'اگر پس‌زمینه چندلایه به هر دلیل بارگذاری نشود، رنگ background-color به‌عنوان پشتیبان نمایش داده می‌شود؛ پس همیشه یک رنگ پایه مناسب انتخاب کنید.'
    }
);
