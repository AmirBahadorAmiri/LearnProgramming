COURSE_LESSONS.push(
    {
        id: 'css-height-width',
        num: '13',
        title: 'CSS Height / Width',
        group: 'CSS Box Model',
        summary: 'ویژگی‌های width و height ابعاد ناحیه محتوای هر عنصر را تعیین می‌کنند. تنظیم درست این دو ویژگی پایه ساخت کارت‌ها، کنترل اندازه تصاویر و طراحی چیدمان‌های واکنش‌گراست.',
        points: [
            'مقدار پیش‌فرض هر دو ویژگی auto است؛ یعنی مرورگر اندازه را بر اساس محتوا، نوع عنصر و فضای موجود محاسبه می‌کند.',
            'مقادیر رایج شامل طول ثابت مثل 300px یا 20rem، درصد نسبت به ابعاد بلوک دربرگیرنده، و واحدهای ویوپورت مثل 50vw و 100vh هستند.',
            'در مدل جعبه‌ای پیش‌فرض یعنی content-box، padding و border به width و height اضافه می‌شوند؛ با box-sizing: border-box اندازه کل جعبه ثابت می‌ماند.',
            'درصد height تنها وقتی قابل محاسبه است که ارتفاع والد مشخص باشد، وگرنه مرورگر آن را مانند auto رفتار می‌دهد.',
            'برای واکنش‌گرایی معمولاً width: 100% را همراه max-width ترکیب می‌کنند تا عنصر در صفحه‌های کوچک سرریز نکند.'
        ],
        table: {
            headers: ['واحد', 'نسبت به', 'نمونه'],
            rows: [
                ['px', 'مقدار مطلق و ثابت', 'width: 320px'],
                ['%', 'عرض یا ارتفاع بلوک دربرگیرنده', 'height: 50%'],
                ['rem', 'اندازه فونت ریشه صفحه', 'width: 20rem'],
                ['vw / vh', 'عرض یا ارتفاع ویوپورت', 'height: 100vh'],
                ['auto', 'محاسبه خودکار توسط مرورگر', 'width: auto']
            ]
        },
        code: {
            caption: 'ابعاد ثابت، درصدی و واکنش‌گرا',
            lang: 'css',
            source: `/* کارت با ابعاد ثابت */
.card {
    box-sizing: border-box;
    width: 320px;
    height: 180px;
    padding: 16px;
    border: 2px solid #cbd5e1;
    background-color: #f8fafc;
}

/* بنر با عرض درصدی و ارتفاع ثابت */
.banner {
    width: 80%;
    height: 220px;
}

/* تصویر واکنش‌گرا که از کادر بیرون نمی‌زند */
.cover {
    width: 100%;
    max-width: 480px;
    height: auto;
}`
        },
        extra: {
            caption: 'ساختار HTML متناظر',
            lang: 'html',
            source: `<div class="card">
    <h2>دوره CSS</h2>
    <p>آموزش مدل جعبه و چیدمان مدرن</p>
</div>

<div class="banner">پیشنهاد ویژه این هفته</div>

<img class="cover" src="cover.jpg" alt="کاور دوره CSS">`
        },
        tip: 'ویژگی‌های width و height روی عناصر درون‌خطی (inline) مثل span اثر ندارند؛ ابتدا display آن‌ها را به inline-block یا block تغییر دهید.'
    },
    {
        id: 'css-height-width-basic',
        num: '13.1',
        title: 'Height / Width',
        group: 'CSS Box Model',
        parent: 'css-height-width',
        summary: 'ویژگی‌های width و height شکل‌های مختلفی از مقدار را می‌پذیرند: auto، طول، درصد و مقدارهای وابسته به محتوا. شناخت این مقدارها به شما اجازه می‌دهد اندازه عناصر را دقیق یا انعطاف‌پذیر کنترل کنید.',
        points: [
            'width و height روی عناصر inline غیرجایگزین مثل span اعمال نمی‌شوند؛ برای آن‌ها از display: inline-block یا block استفاده کنید.',
            'کلیدواژه‌های fit-content، min-content و max-content اندازه را بر اساس محتوا تعیین می‌کنند؛ max-content عرض را تا جای ممکن بزرگ می‌کند.',
            'مقدار auto اجازه می‌دهد مرورگر اندازه را بر اساس محتوا و فضای موجود انتخاب کند و رایج‌ترین حالت برای height است.',
            'ترکیب aspect-ratio با یکی از width یا height بعد دیگر را خودکار محاسبه می‌کند؛ مثلاً aspect-ratio: 16 / 9 برای ویدیو و تصویر.',
            'برای پوشاندن ارتفاع صفحه از min-height: 100dvh استفاده کنید تا باز و بسته شدن نوار آدرس در موبایل مشکل ایجاد نکند.'
        ],
        code: {
            caption: 'مقدارهای مختلف width و height',
            lang: 'css',
            source: `.ratio-box {
    width: 240px;
    height: auto;
    aspect-ratio: 4 / 3;
    background-color: #e0f2fe;
}

.tag {
    width: fit-content;
    margin-inline: auto;
    padding: 8px 16px;
    background-color: #dcfce7;
}

.hero {
    width: 100%;
    min-height: 60vh;
    height: auto;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="ratio-box">نسبت ابعاد ۴ به ۳</div>
<div class="tag">برچسب وسط‌چین</div>
<section class="hero">بخش خوش‌آمدگویی</section>`
        },
        tip: 'اگر height: 100% کار نکرد، بررسی کنید والد عنصر ارتفاع مشخص داشته باشد؛ در غیر این صورت مرورگر نمی‌تواند درصد را محاسبه کند.'
    },
    {
        id: 'css-height-width-min-max',
        num: '13.2',
        title: 'Min / Max',
        group: 'CSS Box Model',
        parent: 'css-height-width',
        summary: 'ویژگی‌های min-width، max-width، min-height و max-height محدوده مجاز ابعاد عنصر را تعیین می‌کنند. این ویژگی‌ها ستون اصلی طراحی واکنش‌گرا هستند، چون اندازه را انعطاف‌پذیر نگه می‌دارند و هم‌زمان از کوچک یا بزرگ شدن بیش از حد جلوگیری می‌کنند.',
        points: [
            'min-width و min-height کمترین اندازه مجاز و max-width و max-height بیشترین اندازه مجاز عنصر را مشخص می‌کنند.',
            'اگر مقدار max کمتر از min باشد، min برنده است و عنصر از حداقل اندازه کوچک‌تر نمی‌شود.',
            'الگوی رایج واکنش‌گرایی ترکیب width: 100% با max-width: 600px است تا عنصر در صفحه کوچک سرریز نکند و در صفحه بزرگ بیش از حد کشیده نشود.',
            'max-height همراه با overflow: auto برای ساخت ناحیه اسکرول‌دار مثل لیست بلند یا منوی کشویی کاربرد دارد.',
            'در طراحی موبایل min-height: 100dvh نسبت به 100vh دقیق‌تر است، چون ارتفاع نوار آدرس مرورگر را در نظر می‌گیرد.'
        ],
        table: {
            headers: ['ویژگی', 'کنترل می‌کند', 'کاربرد رایج'],
            rows: [
                ['min-width', 'کمترین عرض', 'جلوگیری از فشرده شدن ستون کناری'],
                ['max-width', 'بیشترین عرض', 'محدود کردن عرض پاراگراف و تصویر'],
                ['min-height', 'کمترین ارتفاع', 'پایین ماندن فوتر در صفحه‌های کوتاه'],
                ['max-height', 'بیشترین ارتفاع', 'اسکرول داخلی برای لیست‌های بلند']
            ]
        },
        code: {
            caption: 'ترکیب min و max برای چیدمان انعطاف‌پذیر',
            lang: 'css',
            source: `/* عرض انعطاف‌پذیر با کف و سقف مشخص */
.container {
    width: 100%;
    max-width: 720px;
    min-width: 280px;
    margin-inline: auto;
    padding-inline: 16px;
}

/* ناحیه اسکرول‌دار با بیشترین ارتفاع */
.menu-list {
    max-height: 240px;
    overflow-y: auto;
}

/* محتوای کوتاه هم فوتر را پایین صفحه نگه می‌دارد */
.page {
    min-height: 100dvh;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<main class="page">
    <div class="container">
        <h1>فهرست درس‌ها</h1>
        <ul class="menu-list">
            <li>مدل جعبه</li>
            <li>بوردرها</li>
            <li>فاصله‌ها</li>
            <li>طرح‌بندی</li>
        </ul>
    </div>
</main>`
        },
        tip: 'برای مرکز کردن یک عنصر بلوکی با margin: auto حتماً یک width یا max-width مشخص به آن بدهید؛ عنصر بلوکی بدون عرض مشخص کل فضای موجود را پر می‌کند.'
    },
    {
        id: 'css-box-model',
        num: '14',
        title: 'CSS Box Model',
        group: 'CSS Box Model',
        summary: 'هر عنصر HTML در صفحه به شکل یک جعبه مستطیلی رندر می‌شود که از چهار لایه محتوا، padding، border و margin تشکیل شده است. درک مدل جعبه (Box Model) کلید محاسبه اندازه عناصر، فاصله‌ها و رفع مشکلات چیدمان است.',
        points: [
            'لایه‌ها از داخل به بیرون عبارت‌اند از: ناحیه محتوا، padding به‌عنوان فاصله داخلی تا border، border به‌عنوان خط دور جعبه، و margin به‌عنوان فاصله بیرونی تا عناصر دیگر.',
            'در box-sizing: content-box که مقدار پیش‌فرض است، width و height فقط اندازه ناحیه محتوا هستند و padding و border به آن‌ها اضافه می‌شوند.',
            'با box-sizing: border-box، padding و border درون width و height قرار می‌گیرند و محاسبه اندازه کل جعبه ساده‌تر می‌شود.',
            'margin جزو اندازه خود جعبه نیست، اما در فضای اشغال‌شده روی صفحه اثر دارد و بین بعضی عناصر مجاور با هم ادغام می‌شود (Margin Collapse).',
            'برای یکسان‌سازی، معمولاً در ابتدای استایل از *, *::before, *::after { box-sizing: border-box; } استفاده می‌شود.'
        ],
        table: {
            headers: ['لایه', 'نقش', 'در محاسبه width/height با border-box'],
            rows: [
                ['content', 'متن، تصویر و محتوای اصلی عنصر', 'بله'],
                ['padding', 'فاصله داخلی بین محتوا و border', 'بله'],
                ['border', 'خط دور جعبه', 'بله'],
                ['margin', 'فاصله بیرونی تا عناصر دیگر', 'خیر']
            ]
        },
        code: {
            caption: 'مقایسه content-box و border-box',
            lang: 'css',
            source: `/* مدل پیش‌فرض: padding و border اضافه می‌شوند */
.content-box {
    box-sizing: content-box;
    width: 300px;
    padding: 20px;
    border: 5px solid #94a3b8;
    margin: 10px;
    /* عرض کل: 300 + 40 + 10 = 350px */
}

/* مدل ساده‌تر: اندازه کل جعبه همان 300px است */
.border-box {
    box-sizing: border-box;
    width: 300px;
    padding: 20px;
    border: 5px solid #94a3b8;
    margin: 10px;
}

/* یکسان‌سازی مدل جعبه در کل صفحه */
*, *::before, *::after {
    box-sizing: border-box;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="content-box">مدل content-box</div>
<div class="border-box">مدل border-box</div>`
        },
        tip: 'در ابزار توسعه‌دهنده مرورگر (DevTools) بخش Box Model برای هر عنصر اندازه هر چهار لایه را به‌صورت رنگی نشان می‌دهد و برای عیب‌یابی سریع فاصله‌ها بسیار کاربردی است.'
    },
    {
        id: 'css-project-2',
        num: '15',
        title: 'CSS Project II',
        group: 'CSS Box Model',
        summary: 'در این پروژه یک کارت معرفی دوره را با تکیه بر مدل جعبه، padding، border، outline و box-sizing می‌سازید. هدف این است که اندازه و فاصله‌های یک کارت را دقیق کنترل کنید و برای لینک‌ها حلقه فوکوس (Focus Ring) خوانا بسازید.',
        steps: [
            'ساختار HTML کارت را با article، تیتر h2، پاراگراف توضیح، فهرست ویژگی‌ها و لینک دکمه بنویسید.',
            'استایل‌ها را در فایل style.css قرار دهید و با *, *::before, *::after { box-sizing: border-box; } شروع کنید.',
            'برای کارت عرض انعطاف‌پذیر width: min(100%, 420px) و margin-inline: auto بگذارید تا در صفحه‌های کوچک سرریز نکند و وسط‌چین شود.',
            'با padding فاصله داخلی، border و border-radius ظاهر کارت را کامل کنید.',
            'با outline و outline-offset یک حاشیه بیرونی بدون اشغال فضا اضافه کنید و برای حالت focus-visible لینک هم حلقه واضح تعریف کنید.'
        ],
        table: {
            headers: ['بخش کارت', 'ویژگی‌ها'],
            rows: [
                ['اندازه کل', 'width: min(100%, 420px) با box-sizing: border-box'],
                ['فاصله داخلی', 'padding: 24px'],
                ['کادر', 'border: 2px solid #e2e8f0 همراه border-radius: 16px'],
                ['حاشیه بیرونی', 'outline: 3px solid #0ea5e9 و outline-offset: 6px'],
                ['دکمه', 'padding: 10px 18px و border-radius: 10px']
            ]
        },
        code: {
            caption: 'فایل index.html پروژه دوم',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>پروژه دوم: کارت دوره</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <article class="card">
        <span class="badge">دوره رایگان</span>
        <h2>مبانی CSS</h2>
        <p>مدل جعبه، کادرها و فاصله‌ها را قدم‌به‌قدم یاد بگیرید و رابط‌های تمیز بسازید.</p>
        <ul class="features">
            <li>مدل جعبه و box-sizing</li>
            <li>بوردر، padding و outline</li>
        </ul>
        <a class="btn" href="#enroll">شروع یادگیری</a>
    </article>
</body>
</html>`
        },
        extra: {
            caption: 'فایل style.css پروژه دوم',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    padding: 48px 16px;
    font-family: Tahoma, sans-serif;
    background-color: #f8fafc;
}

.card {
    width: min(100%, 420px);
    margin-inline: auto;
    padding: 24px;
    border: 2px solid #e2e8f0;
    border-radius: 16px;
    background-color: #ffffff;
    outline: 3px solid #0ea5e9;
    outline-offset: 6px;
}

.badge {
    display: inline-block;
    padding: 4px 10px;
    border: 1px solid #bae6fd;
    border-radius: 999px;
    background-color: #e0f2fe;
    color: #0369a1;
    font-size: 13px;
}

.card h2 {
    margin: 16px 0 8px;
    color: #0f172a;
}

.card p {
    margin: 0 0 16px;
    color: #475569;
    line-height: 1.8;
}

.features {
    margin: 0 0 20px;
    padding-inline-start: 20px;
    color: #334155;
}

.btn {
    display: inline-block;
    padding: 10px 18px;
    border: 2px solid #0369a1;
    border-radius: 10px;
    background-color: #0284c7;
    color: #ffffff;
    text-decoration: none;
}

.btn:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 3px;
}`
        },
        tip: 'چون outline فضایی در چیدمان اشغال نمی‌کند، برای فاصله دادن آن از کادر کارت از outline-offset استفاده کرده‌ایم؛ border این قابلیت را ندارد و ضخامت آن روی اندازه کارت اثر می‌گذارد.'
    },
    {
        id: 'css-outline',
        num: '16',
        title: 'CSS Outline',
        group: 'CSS Box Model',
        summary: 'outline خطی است که دور عنصر و بیرون از border آن کشیده می‌شود. برخلاف border فضایی برای چیدمان اشغال نمی‌کند و بیشتر برای نمایش حالت فوکوس (Focus) روی لینک‌ها، دکمه‌ها و فیلدها به کار می‌رود.',
        points: [
            'outline بیرون از لبه border رسم می‌شود، اما در محاسبه اندازه جعبه و جریان چیدمان هیچ فضایی نمی‌گیرد.',
            'برخلاف border، outline دور همه طرف‌ها یک خط یکنواخت است و نمی‌توان برای هر طرف آن جداگانه عرض یا رنگ تعیین کرد.',
            'مرورگرها به‌طور پیش‌فرض برای عناصر فوکوس‌شده حلقه outline نمایش می‌دهند؛ آن را حذف نکنید مگر اینکه جایگزین واضحی مثل focus-visible تعریف کنید.',
            'outline از سه ویژگی outline-style، outline-width و outline-color یا شورت‌کست outline ساخته می‌شود و اگر style آن none باشد بقیه دیده نمی‌شوند.',
            'در مرورگرهای مدرن outline از border-radius پیروی می‌کند، اما در مرورگرهای قدیمی‌تر به شکل مستطیل رسم می‌شد.'
        ],
        code: {
            caption: 'حلقه فوکوس با outline',
            lang: 'css',
            source: `/* دکمه با حلقه فوکوس واضح */
button {
    padding: 10px 18px;
    border: 2px solid #0369a1;
    border-radius: 8px;
    background-color: #0284c7;
    color: #ffffff;
}

button:focus-visible {
    outline: 3px solid #f59e0b;
    outline-offset: 3px;
}

/* outline روی جعبه اثری ندارد و اندازه را تغییر نمی‌دهد */
.card {
    padding: 12px;
    border: 1px solid #cbd5e1;
    outline: 3px solid #0ea5e9;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<button type="button">ثبت سفارش</button>

<div class="card">کارت نمونه با حاشیه بیرونی</div>

<p>
    <a href="#help">راهنمای استفاده</a>
</p>`
        },
        tip: 'در برخی مرورگرها حلقه پیش‌فرض (outline: auto) با کلیک ماوس هم نمایش داده می‌شود، اما focus-visible معمولاً آن را فقط برای ناوبری با کیبورد نشان می‌دهد.'
    },
    {
        id: 'css-outline-style',
        num: '16.1',
        title: 'Outline Style',
        group: 'CSS Box Model',
        parent: 'css-outline',
        summary: 'ویژگی outline-style نوع خط حاشیه بیرونی را مشخص می‌کند و تا وقتی مقدار آن none نباشد، outline-width و outline-color اثری ندارند. مقدار پیش‌فرض این ویژگی none است.',
        points: [
            'مقدار پیش‌فرض outline-style برابر none است؛ یعنی تا وقتی style تعیین نشود هیچ outline دیده نمی‌شود.',
            'مقادیر خطی شامل dotted، dashed، solid و double هستند؛ double برای دیده شدن به ضخامت کافی نیاز دارد.',
            'مقادیر سه‌بعدی groove، ridge، inset و outset ظاهری فرورفته یا برجسته ایجاد می‌کنند و به ضخامت کافی نیاز دارند.',
            'مقدار auto حلقه استاندارد مرورگر را نشان می‌دهد و بیشتر برای حالت focus-visible استفاده می‌شود.',
            'اگر می‌خواهید outline را به‌طور کامل حذف کنید، کافی است outline-style: none بگذارید یا از شورت‌کست outline: none استفاده کنید.'
        ],
        table: {
            headers: ['مقدار', 'نتیجه'],
            rows: [
                ['none', 'هیچ خطی رسم نمی‌شود (پیش‌فرض)'],
                ['auto', 'حلقه استاندارد و بومی مرورگر'],
                ['dotted', 'خط نقطه‌چین'],
                ['dashed', 'خط‌چین'],
                ['solid', 'خط ممتد یکنواخت'],
                ['double', 'دو خط موازی'],
                ['groove / ridge / inset / outset', 'افکت سه‌بعدی فرورفته یا برجسته']
            ]
        },
        code: {
            caption: 'انواع outline-style',
            lang: 'css',
            source: `/* انواع خط برای outline */
.dotted { outline-style: dotted; }
.dashed { outline-style: dashed; }
.solid  { outline-style: solid; }
.double { outline-style: double; }
.groove { outline-style: groove; }
.ridge  { outline-style: ridge; }
.inset  { outline-style: inset; }
.outset { outline-style: outset; }

/* auto حلقه بومی مرورگر را به کار می‌گیرد */
button:focus-visible {
    outline-style: auto;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p class="dotted">نقطه‌چین</p>
<p class="dashed">خط‌چین</p>
<p class="solid">خط ممتد</p>
<p class="double">دوخطی</p>
<p class="groove">فرورفته</p>`
        },
        tip: 'برای اینکه خط‌های نقطه‌چین و دوخطی واضح دیده شوند، به عنصر padding و کمی فاصله بدهید؛ خط دقیقاً بیرون از border رسم می‌شود.'
    },
    {
        id: 'css-outline-width',
        num: '16.2',
        title: 'Outline Width',
        group: 'CSS Box Model',
        parent: 'css-outline',
        summary: 'ویژگی outline-width ضخامت خط outline را تعیین می‌کند، اما تنها زمانی قابل مشاهده است که outline-style مقدار none نداشته باشد. مقدار پیش‌فرض آن medium است.',
        points: [
            'مقادیر کلیدواژه‌ای thin، medium و thick ضخامت‌های نسبی را تعیین می‌کنند؛ medium معمولاً حدود 3 پیکسل است.',
            'مقدار طولی مثل 2px یا 0.2rem ضخامت دقیق را مشخص می‌کند و درصد برای outline-width مجاز نیست.',
            'اگر outline-style برابر none باشد، outline-width هرچقدر هم بزرگ باشد خطی نمایش داده نمی‌شود.',
            'ضخامت outline در محاسبه اندازه جعبه و چیدمان اثری ندارد و عنصر را بزرگ‌تر نمی‌کند.',
            'برای حلقه‌های فوکوس، ضخامت حدود 2 تا 3 پیکسل همراه کنتراست کافی با پس‌زمینه توصیه می‌شود.'
        ],
        table: {
            headers: ['مقدار', 'معنی'],
            rows: [
                ['thin', 'باریک، معمولاً حدود 1px'],
                ['medium', 'متوسط و پیش‌فرض، معمولاً حدود 3px'],
                ['thick', 'ضخیم، معمولاً حدود 5px'],
                ['4px یا 0.2rem', 'ضخامت دقیق بر اساس واحد طول'],
                ['0', 'بدون خط']
            ]
        },
        code: {
            caption: 'تنظیم ضخامت outline',
            lang: 'css',
            source: `.box {
    outline-style: solid;
    outline-color: #2563eb;
    outline-width: thin;
}

.notice {
    outline-style: dashed;
    outline-color: #d97706;
    outline-width: 4px;
}

.focus-ring:focus-visible {
    outline-style: solid;
    outline-color: #0ea5e9;
    outline-width: 3px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="box">خط نازک</div>
<div class="notice">خط ضخیم خط‌چین</div>
<button class="focus-ring">با کلید Tab فوکوس کنید</button>`
        },
        tip: 'مقدار دقیق thin و medium و thick در مرورگرها کمی متفاوت است؛ اگر ضخامت مشخصی می‌خواهید از واحد طول مثل px یا rem استفاده کنید.'
    },
    {
        id: 'css-outline-color',
        num: '16.3',
        title: 'Outline Color',
        group: 'CSS Box Model',
        parent: 'css-outline',
        summary: 'ویژگی outline-color رنگ خط outline را مشخص می‌کند و مقدار پیش‌فرض آن auto است؛ یعنی مرورگر رنگ مناسب را انتخاب می‌کند. برای دیده شدن این رنگ، outline-style هم باید مقداری غیر از none داشته باشد.',
        points: [
            'مقدار پیش‌فرض auto است و مرورگر رنگ مناسب را انتخاب می‌کند؛ رنگ‌های معتبر مثل نام رنگ، کد hex، rgb()، hsl() و transparent نیز پذیرفته می‌شوند.',
            'اگر outline-style: none باشد، outline-color هرچقدر هم مشخص باشد اثری دیده نمی‌شود.',
            'برای حلقه فوکوس رنگی انتخاب کنید که با پس‌زمینه و رنگ عنصر کنتراست کافی داشته باشد تا کاربران کم‌بینا آن را ببینند.',
            'می‌توانید به جای رنگ ثابت از currentColor استفاده کنید تا outline همیشه هم‌رنگ رنگ متن عنصر باشد.'
        ],
        code: {
            caption: 'رنگ‌های مختلف برای outline',
            lang: 'css',
            source: `/* رنگ نام‌دار */
.alert {
    outline-style: solid;
    outline-width: 3px;
    outline-color: crimson;
}

/* هماهنگ با رنگ متن عنصر */
.info {
    color: #0369a1;
    outline-style: solid;
    outline-color: currentColor;
}

/* رنگ با شفافیت */
.soft {
    background-color: #f1f5f9;
    outline-style: solid;
    outline-color: rgb(14 165 233 / 0.5);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p class="alert">هشدار مهم</p>
<p class="info">اطلاع‌رسانی</p>
<p class="soft">کادر روشن</p>`
        },
        tip: 'برخی مرورگرهای قدیمی مقدار auto برای outline-color را پشتیبانی نمی‌کردند؛ اگر رنگ مشخصی می‌خواهید، آن را به‌صورت صریح تعیین کنید.'
    },
    {
        id: 'css-outline-shorthand',
        num: '16.4',
        title: 'Outline Shorthand',
        group: 'CSS Box Model',
        parent: 'css-outline',
        summary: 'شورت‌کست outline سه ویژگی outline-width، outline-style و outline-color را در یک خط جمع می‌کند. ترتیب مقادیر اختیاری است، اما حتماً باید مقدار style در میان آن‌ها باشد وگرنه خطی نمایش داده نمی‌شود.',
        points: [
            'ساختار: outline: width style color؛ ترتیب اهمیت ندارد و ترتیب رایج width سپس style سپس color است.',
            'اگر style حذف شود، outline اعتبار دارد اما چون style به مقدار none برمی‌گردد خطی دیده نمی‌شود.',
            'برای حذف کامل outline از outline: none یا outline: 0 استفاده می‌شود.',
            'outline هیچ مقداری به border، box-shadow یا margin نمی‌دهد و کاملاً مستقل از آن‌هاست.',
            'با outline-offset می‌توانید فاصله خط از کادر را تنظیم کنید؛ این ویژگی در شورت‌کست outline جای ندارد.'
        ],
        table: {
            headers: ['بخش', 'ویژگی', 'مثال'],
            rows: [
                ['ضخامت', 'outline-width', '3px / thin / thick'],
                ['نوع خط', 'outline-style', 'solid / dashed / auto'],
                ['رنگ', 'outline-color', '#0ea5e9 / currentColor'],
                ['فاصله از کادر', 'outline-offset', '4px (جداگانه تنظیم می‌شود)']
            ]
        },
        code: {
            caption: 'استفاده از شورت‌کست outline',
            lang: 'css',
            source: `/* شورت‌کست کامل همراه با فاصله */
.btn:focus-visible {
    outline: 3px solid #0ea5e9;
    outline-offset: 3px;
}

/* ترتیب متفاوت، نتیجه یکسان */
.card {
    outline: #f59e0b dashed 2px;
}

/* حذف outline پیش‌فرض همراه با جایگزین واضح */
.link:focus {
    outline: 0;
    background-color: #fef9c3;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<button class="btn">ذخیره تغییرات</button>

<div class="card">کارت نمونه</div>

<p>
    <a class="link" href="#more">اطلاعات بیشتر</a>
</p>`
        },
        tip: 'اگر در سینتکس outline مقدار style را فراموش کنید، خط نمایش داده نمی‌شود؛ همیشه حداقل یک مقدار مثل solid یا dashed کنار ضخامت و رنگ بنویسید.'
    },
    {
        id: 'css-outline-offset',
        num: '16.5',
        title: 'Outline Offset',
        group: 'CSS Box Model',
        parent: 'css-outline',
        summary: 'ویژگی outline-offset فاصله بین outline و لبه border را مشخص می‌کند. مقدار پیش‌فرض آن 0 است، مقدار مثبت خط را به بیرون می‌راند و مقدار منفی آن را به داخل می‌کشد؛ این ویژگی فضای چیدمان را تغییر نمی‌دهد.',
        points: [
            'مقدار پیش‌فرض 0 است؛ عدد مثبت مثل 4px خط را بیرون از border و عدد منفی مثل -2px آن را به داخل جعبه می‌برد.',
            'فاصله ایجادشده شفاف است و پس‌زمینه عنصر یا والد از آن دیده می‌شود، بنابراین روی عناصر با پس‌زمینه رنگی جلوه خوبی دارد.',
            'outline-offset تنها با یک مقدار طول تنظیم می‌شود و در شورت‌کست outline قرار نمی‌گیرد.',
            'چون outline و offset آن فضایی در چیدمان اشغال نمی‌کنند، برای حلقه فوکوس که نباید چیدمان را جابه‌جا کند مناسب‌اند.',
            'اگر والد عنصر overflow: hidden داشته باشد، outline با offset بزرگ ممکن است بریده شود.'
        ],
        code: {
            caption: 'فاصله‌گذاری outline با outline-offset',
            lang: 'css',
            source: `/* حلقه فوکوس با کمی فاصله از کادر */
input:focus-visible {
    outline: 2px solid #0ea5e9;
    outline-offset: 2px;
}

/* فاصله بیشتر برای برجسته کردن کارت فعال */
.card.active {
    padding: 12px;
    background-color: #f8fafc;
    outline: 3px solid #22c55e;
    outline-offset: 6px;
}

/* خط به داخل جعبه کشیده می‌شود */
.badge {
    padding: 4px 10px;
    border-radius: 999px;
    background-color: #ef4444;
    outline: 2px solid #ffffff;
    outline-offset: -2px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<label for="email">ایمیل:</label>
<input id="email" type="email">

<div class="card active">کارت انتخاب‌شده</div>

<span class="badge">تخفیف ویژه</span>`
        },
        tip: 'برای ساخت حلقه فوکوس زیبا بدون تغییر اندازه دکمه، ترکیب outline: 2px solid همراه outline-offset: 3px انتخابی ساده و حرفه‌ای است.'
    }
);
