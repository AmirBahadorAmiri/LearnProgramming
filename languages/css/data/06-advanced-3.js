COURSE_LESSONS.push(
    {
        id: 'css-2d-transforms',
        num: '50',
        title: 'CSS 2D Transforms',
        group: 'CSS Advanced',
        summary: 'تبدیل‌های دوبعدی به شما اجازه می‌دهند عناصر را بدون تغییر چیدمان جابه‌جا، چرخانده، بزرگ یا کوچک و کج کنید. این تبدیل‌ها پایه ساخت افکت‌های hover، انیمیشن‌ها و تعامل‌های نرم رابط کاربری هستند.',
        points: [
            'translate(x, y) عنصر را در محور افقی و عمودی جابه‌جا می‌کند و برخلاف top/left فضای چیدمان را تغییر نمی‌دهد.',
            'rotate(deg) عنصر را حول نقطه مرجع می‌چرخاند، scale(k) اندازه آن را تغییر می‌دهد و skew(deg) آن را کج می‌کند.',
            'می‌توان چند تابع را در یک transform ترکیب کرد؛ ترتیب توابع مهم است چون هر تبدیل نسبت به مختصات تبدیل‌شده قبلی اعمال می‌شود.',
            'ویژگی transform-origin نقطه مرجع تبدیل را تعیین می‌کند؛ مقدار پیش‌فرض center است و برای چرخش از گوشه باید تغییر کند.',
            'برای حرکت‌های نرم از transform به همراه transition استفاده کنید و در صورت نیاز به دسترس‌پذیری، با prefers-reduced-motion آن را کاهش دهید.'
        ],
        table: {
            headers: ['تابع', 'اثر', 'نمونه'],
            rows: [
                ['translate()', 'جابه‌جایی', 'translateY(-4px)'],
                ['rotate()', 'چرخش', 'rotate(45deg)'],
                ['scale()', 'بزرگ/کوچک کردن', 'scale(1.05)'],
                ['skew()', 'کج کردن', 'skewX(-10deg)'],
                ['matrix()', 'ترکیب کامل تبدیل‌ها', 'matrix(a, b, c, d, tx, ty)']
            ]
        },
        code: {
            caption: 'افکت hover کارت، دکمه و چرخش نشانگر',
            lang: 'css',
            source: `.card {
    padding: 20px;
    border-radius: 14px;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover {
    transform: translateY(-6px) scale(1.01);
    box-shadow: 0 16px 30px rgb(15 23 42 / 14%);
}

.btn {
    padding: 10px 18px;
    border: none;
    border-radius: 8px;
    background-color: #2563eb;
    color: #ffffff;
    cursor: pointer;
    transition: transform 0.15s ease;
}

.btn:active {
    transform: scale(0.97);
}

.arrow {
    display: inline-block;
    transition: transform 0.2s ease;
}

.card:hover .arrow {
    transform: translateX(4px);
}

.badge {
    display: inline-block;
    padding: 4px 10px;
    background-color: #dcfce7;
    transform: rotate(-3deg);
    transform-origin: top left;
}

@media (prefers-reduced-motion: reduce) {
    .card,
    .btn,
    .arrow {
        transition: none;
    }

    .card:hover {
        transform: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="card">
    <span class="badge">جدید</span>
    <h2>کارت تعاملی</h2>
    <a class="link" href="/more">بیشتر <span class="arrow">→</span></a>
</article>
<button class="btn" type="button">کلیک کنید</button>`
        },
        tip: 'برای حرکت نرم و بدون پرش در انیمیشن‌ها، به جای تغییر top و left عنصر، از transform: translate استفاده کنید؛ مرورگر این تبدیل را روی لایه گرافیکی سریع‌تر پردازش می‌کند.'
    },
    {
        id: 'css-3d-transforms',
        num: '51',
        title: 'CSS 3D Transforms',
        group: 'CSS Advanced',
        summary: 'تبدیل‌های سه‌بعدی با اضافه کردن محور z عمق می‌سازند و امکان چرخش، جابه‌جایی و افکت‌های فضایی مثل کارت چرخان را فراهم می‌کنند. برای دیدن عمق باید perspective روی والد یا تابع تبدیل تنظیم شود.',
        points: [
            'perspective فاصله بین بیننده و صفحه سه‌بعدی را تعیین می‌کند؛ مقدار کمتر اعوجاج و عمق بیشتری ایجاد می‌کند.',
            'توابع rotateX()، rotateY() و rotateZ() عنصر را حول محورهای مربوطه می‌چرخانند و translateZ() آن را در عمق جابه‌جا می‌کند.',
            'ویژگی transform-style: preserve-3d باعث می‌شود فرزندان عنصر در همان فضای سه‌بعدی والد رندر شوند؛ بدون آن افکت‌های چندلایه تخت می‌شوند.',
            'backface-visibility: hidden پشت عنصر را هنگام چرخش پنهان می‌کند و برای کارت‌های دوطرفه ضروری است.',
            'استفاده زیاد از افکت‌های سه‌بعدی می‌تواند روی دستگاه‌های ضعیف کند باشد؛ همیشه صفحات تخت جایگزین و احترام به prefers-reduced-motion را در نظر بگیرید.'
        ],
        code: {
            caption: 'کارت چرخان سه‌بعدی با دو رو',
            lang: 'css',
            source: `.flip-card {
    width: 260px;
    height: 160px;
    perspective: 1000px;
}

.flip-inner {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.6s ease;
}

.flip-card:hover .flip-inner,
.flip-card:focus-within .flip-inner {
    transform: rotateY(180deg);
}

.flip-face {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    border-radius: 14px;
    backface-visibility: hidden;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
}

.flip-back {
    transform: rotateY(180deg);
    background-color: #2563eb;
    color: #ffffff;
}

.tilt {
    transition: transform 0.2s ease;
    transform: perspective(600px) rotateX(8deg) rotateY(-8deg);
}

.tilt:hover {
    transform: perspective(600px) rotateX(0deg) rotateY(0deg);
}

@media (prefers-reduced-motion: reduce) {
    .flip-inner {
        transition: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="flip-card" tabindex="0">
    <div class="flip-inner">
        <div class="flip-face">روی کارت</div>
        <div class="flip-face flip-back">پشت کارت</div>
    </div>
</div>

<div class="tilt">کارت مایل</div>`
        },
        tip: 'برای اینکه کارت چرخان با کیبورد هم کار کند، روی کارت tabindex="0" بگذارید و به جای :hover از :focus-within هم استفاده کنید.'
    },
    {
        id: 'css-3d-cube',
        num: '51.1',
        title: '3D Cube',
        group: 'CSS Advanced',
        parent: 'css-3d-transforms',
        summary: 'مکعب سه‌بعدی با شش وجه ساخته می‌شود که هر کدام با transform در فضای سه‌بعدی جابه‌جا و چرخانده می‌شوند. این پروژه کوچک درک عمیقی از perspective، rotateX/rotateY و translateZ ایجاد می‌کند و پایه ساخت کارت‌ها و صحنه‌های سه‌بعدی است.',
        points: [
            'روی صحنه باید perspective تعیین شود و روی عنصر مکعب transform-style: preserve-3d قرار بگیرد تا وجه‌ها در فضای سه‌بعدی حفظ شوند.',
            'هر وجه با position: absolute و inset: 0 هم‌اندازه می‌شود و با translateZ یا چرخش به جایگاه خود در مکعب می‌رود.',
            'برای مکعب با ضلع 200px، فاصله هر وجه از مرکز برابر نصف ضلع یعنی 100px است؛ همان مقدار در translateZ استفاده می‌شود.',
            'می‌توان مکعب را با چرخش‌های X و Y و انیمیشن keyframe یا کنترل hover بچرخانید تا همه وجه‌ها دیده شوند.',
            'در prefers-reduced-motion چرخش خودکار را متوقف کنید و حالت ثابت یا کنترل‌شده با کلیک/فوکوس نمایش دهید.'
        ],
        code: {
            caption: 'مکعب سه‌بعدی چرخان با شش وجه',
            lang: 'css',
            source: `.scene {
    width: 220px;
    height: 220px;
    perspective: 900px;
    margin: 40px auto;
}

.cube {
    position: relative;
    width: 200px;
    height: 200px;
    margin: 10px;
    transform-style: preserve-3d;
    animation: spin-cube 10s linear infinite;
}

.face {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    border: 1px solid rgb(255 255 255 / 60%);
    background-color: rgb(37 99 235 / 75%);
    color: #ffffff;
    font-size: 1.5rem;
    font-weight: 700;
}

.front { transform: translateZ(100px); }
.back { transform: rotateY(180deg) translateZ(100px); }
.right { transform: rotateY(90deg) translateZ(100px); }
.left { transform: rotateY(-90deg) translateZ(100px); }
.top { transform: rotateX(90deg) translateZ(100px); }
.bottom { transform: rotateX(-90deg) translateZ(100px); }

@keyframes spin-cube {
    from {
        transform: rotateX(-20deg) rotateY(0deg);
    }
    to {
        transform: rotateX(-20deg) rotateY(360deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .cube {
        animation: none;
        transform: rotateX(-20deg) rotateY(35deg);
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="scene">
    <div class="cube">
        <div class="face front">جلو</div>
        <div class="face back">پشت</div>
        <div class="face right">راست</div>
        <div class="face left">چپ</div>
        <div class="face top">بالا</div>
        <div class="face bottom">پایین</div>
    </div>
</div>`
        },
        tip: 'اگر وجه‌ها روی هم می‌افتند، مطمئن شوید transform-style: preserve-3d روی خود مکعب است و وجه‌ها فرزند مستقیم آن هستند؛ همچنین perspective را روی والد صحنه بگذارید نه روی وجه‌ها.'
    },
    {
        id: 'css-3d-carousel',
        num: '51.2',
        title: '3D Carousel',
        group: 'CSS Advanced',
        parent: 'css-3d-transforms',
        summary: 'کاروسل سه‌بعدی مجموعه‌ای از کارت‌ها را روی یک استوانه فرضی دور محور Y می‌چیند و هر کارت را با rotateY و translateZ در فضا قرار می‌دهد. با چرخاندن کل صحنه، کارت‌ها یکی‌یکی به جلو می‌آیند و افکت فضایی جذابی می‌سازند.',
        points: [
            'برای تعداد n کارت، زاویه هر کارت 360/n درجه است و فاصله آن از مرکز با فرمول شعاع = نیم‌عرض / tan(π/n) محاسبه می‌شود.',
            'هر کارت باید transform: rotateY(angle) translateZ(radius) بگیرد و ترتیب اعمال توابع مهم است؛ اول چرخش و بعد جابه‌جایی در امتداد Z محلی.',
            'روی کانتینر کارت‌ها transform-style: preserve-3d قرار دهید و روی صحنه perspective بگذارید تا عمق دیده شود.',
            'برای چرخاندن کاروسل می‌توانید از انیمیشن یا rotation دستی با متغیر CSS و hover/focus استفاده کنید؛ اگر کاربر روی کارت فوکوس کند چرخش را متوقف کنید.',
            'در صفحه‌های کوچک و حالت کاهش حرکت، کاروسل را به چیدمان ساده یا اسکرول افقی تبدیل کنید تا خوانایی و دسترس‌پذیری حفظ شود.'
        ],
        code: {
            caption: 'کاروسل چهار وجهی با چرخش خودکار',
            lang: 'css',
            source: `.carousel-scene {
    height: 280px;
    display: grid;
    place-items: center;
    perspective: 900px;
}

.carousel {
    position: relative;
    width: 220px;
    height: 160px;
    transform-style: preserve-3d;
    animation: rotate-carousel 14s linear infinite;
}

.carousel:hover,
.carousel:focus-within {
    animation-play-state: paused;
}

.carousel-item {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    border-radius: 14px;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    box-shadow: 0 12px 28px rgb(15 23 42 / 12%);
    backface-visibility: hidden;
}

.carousel-item:nth-child(1) { transform: rotateY(0deg) translateZ(160px); }
.carousel-item:nth-child(2) { transform: rotateY(90deg) translateZ(160px); }
.carousel-item:nth-child(3) { transform: rotateY(180deg) translateZ(160px); }
.carousel-item:nth-child(4) { transform: rotateY(270deg) translateZ(160px); }

@keyframes rotate-carousel {
    from {
        transform: rotateY(0deg);
    }
    to {
        transform: rotateY(360deg);
    }
}

@media (prefers-reduced-motion: reduce) {
    .carousel {
        animation: none;
        transform: rotateY(25deg);
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="carousel-scene">
    <div class="carousel" tabindex="0" aria-label="کاروسل نمونه کارها">
        <article class="carousel-item">پروژه اول</article>
        <article class="carousel-item">پروژه دوم</article>
        <article class="carousel-item">پروژه سوم</article>
        <article class="carousel-item">پروژه چهارم</article>
    </div>
</div>`
        },
        tip: 'برای تعداد زیاد کارت، rotateY خودکار و backface-visibility: hidden می‌تواند باعث پرش یا پنهان شدن ناخواسته شود؛ مقدار translateZ را طوری تنظیم کنید که کارت‌ها روی هم نیفتند.'
    },
    {
        id: 'css-transitions',
        num: '52',
        title: 'CSS Transitions',
        group: 'CSS Advanced',
        summary: 'ترنزیشن به تغییر ناگهانی مقدار ویژگی‌ها انیمیشن نرم اضافه می‌کند. با تعیین ویژگی، مدت، منحنی سرعت و تأخیر می‌توانید تغییر رنگ دکمه، حرکت کارت و باز شدن منو را طبیعی کنید.',
        points: [
            'کوتاه‌نویس transition: property duration timing-function delay است؛ مثلاً transition: opacity 0.3s ease 0.1s.',
            'فقط ویژگی‌هایی که قابل درون‌یابی (interpolatable) هستند انیمیشن می‌شوند؛ opacity، transform، color، background-color و width نمونه‌های رایج‌اند.',
            'به جای transition: all ویژگی‌های مشخص را لیست کنید تا رفتار غیرمنتظره و هزینه رندر کاهش یابد.',
            'منحنی‌های آماده مثل ease، linear و ease-in-out وجود دارند و با cubic-bezier() می‌توانید حرکت‌های سفارشی بسازید.',
            'ترنزیشن وقتی فعال می‌شود که مقدار ویژگی تغییر کند، مثلاً با :hover یا افزودن کلاس؛ برای انیمیشن‌های پیچیده‌تر و تکرارشونده از animation استفاده کنید.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'نقش'],
            rows: [
                ['property', 'transform, opacity', 'ویژگی‌های متحرک'],
                ['duration', '0.3s / 300ms', 'مدت تغییر'],
                ['timing-function', 'ease / cubic-bezier(...)', 'سرعت حرکت'],
                ['delay', '0.1s', 'تأخیر شروع'],
                ['all', 'transition: all 0.3s', 'پرهیز کنید']
            ]
        },
        code: {
            caption: 'ترنزیشن دکمه، کارت و منوی کشویی',
            lang: 'css',
            source: `.btn {
    padding: 10px 18px;
    border: none;
    border-radius: 8px;
    background-color: #2563eb;
    color: #ffffff;
    cursor: pointer;
    transition: background-color 0.2s ease, transform 0.2s ease;
}

.btn:hover {
    background-color: #1d4ed8;
    transform: translateY(-2px);
}

.btn:active {
    transform: translateY(0);
}

.card {
    opacity: 0.85;
    transform: scale(0.98);
    transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.card:hover {
    opacity: 1;
    transform: scale(1);
}

.input {
    border: 1px solid #cbd5e1;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.input:focus-visible {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgb(37 99 235 / 20%);
    outline: none;
}

.menu {
    opacity: 0;
    transform: translateY(-6px);
    transition: opacity 0.2s ease, transform 0.2s ease;
}

.menu.open {
    opacity: 1;
    transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
    .btn,
    .card,
    .input,
    .menu {
        transition: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<button class="btn" type="button">ذخیره</button>
<article class="card">کارت با ترنزیشن نرم</article>
<input class="input" type="text" placeholder="نام شما">
<nav class="menu open">منوی بازشده</nav>`
        },
        tip: 'اگر می‌خواهید عنصر با hover بزرگ شود اما فضای اطرافش تغییر نکند، از transform: scale استفاده کنید؛ چون scale در چیدمان تأثیری ندارد و فقط ظاهر را تغییر می‌دهد.'
    },
    {
        id: 'css-transition-timing',
        num: '52.1',
        title: 'Transition Timing',
        group: 'CSS Advanced',
        parent: 'css-transitions',
        summary: 'زمان‌بندی ترنزیشن تعیین می‌کند تغییر ویژگی در طول مدت مشخص چطور سرعت بگیرد یا کند شود. با انتخاب درست timing-function و delay می‌توانید حرکت‌هایی طبیعی و حرفه‌ای بسازید.',
        points: [
            'مقادیر آماده easing شامل ease، linear، ease-in، ease-out و ease-in-out هستند؛ ease-in-out برای حرکت‌های رفت و برگشت ملایم مناسب است.',
            'تابع cubic-bezier(x1, y1, x2, y2) کنترل کامل منحنی سرعت را می‌دهد؛ مقادیر y می‌توانند از 0 تا 1 بیشتر یا کمتر باشند و افکت کشسانی بسازند.',
            'تابع steps(n, jump-end) حرکت را به پله‌های مجزا تقسیم می‌کند و برای انیمیشن‌های فریم‌به‌فریم یا تایمر مناسب است.',
            'transition-delay زمان شروع را عقب می‌اندازد و می‌توان برای هر ویژگی مقدار جداگانه با کاما تعیین کرد.',
            'برای حرکت‌های ورود و خروج، easing متفاوت برای حالت عادی و hover یا بازگشت تعریف کنید تا حس طبیعی‌تری ایجاد شود؛ همچنین prefers-reduced-motion را پشتیبانی کنید.'
        ],
        table: {
            headers: ['مقدار', 'حس حرکت', 'کاربرد'],
            rows: [
                ['linear', 'سرعت ثابت', 'نوار پیشرفت، چرخش'],
                ['ease-out', 'شروع سریع و پایان نرم', 'ورود منو و کارت'],
                ['ease-in', 'شروع آرام و پایان تند', 'خروج و بستن'],
                ['cubic-bezier(...)', 'کنترل سفارشی', 'افکت‌های برند'],
                ['steps(4, end)', 'حرکت پله‌ای', 'انیمیشن فریمی'],
                ['transition-delay', 'تأخیر شروع', 'ورود مرحله‌ای']
            ]
        },
        code: {
            caption: 'منحنی سرعت سفارشی و تأخیر مرحله‌ای',
            lang: 'css',
            source: `:root {
    --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
    --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

.menu {
    opacity: 0;
    transform: translateY(-8px);
    transition:
        opacity 0.25s var(--ease-out-soft),
        transform 0.35s var(--ease-out-soft);
}

.menu.open {
    opacity: 1;
    transform: translateY(0);
}

.card {
    transition: transform 0.25s var(--ease-spring), box-shadow 0.25s ease;
}

.card:hover {
    transform: translateY(-6px) scale(1.02);
}

.stagger-item {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 0.3s ease, transform 0.3s ease;
}

.list.show .stagger-item:nth-child(1) { transition-delay: 0.05s; opacity: 1; transform: none; }
.list.show .stagger-item:nth-child(2) { transition-delay: 0.12s; opacity: 1; transform: none; }
.list.show .stagger-item:nth-child(3) { transition-delay: 0.19s; opacity: 1; transform: none; }

.stepper {
    transition: width 0.4s steps(5, end);
}

@media (prefers-reduced-motion: reduce) {
    .menu,
    .card,
    .stagger-item,
    .stepper {
        transition: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<nav class="menu open">منوی بازشده</nav>
<article class="card">کارت با حرکت کشسان</article>
<ul class="list show">
    <li class="stagger-item">آیتم اول</li>
    <li class="stagger-item">آیتم دوم</li>
    <li class="stagger-item">آیتم سوم</li>
</ul>`
        },
        tip: 'مقدار cubic-bezier با y بزرگ‌تر از 1 می‌تواند حرکت را بیش از حد کشسان کند و برای کاربران حساس به حرکت ناخوشایند باشد؛ همیشه نسخه prefers-reduced-motion را فراموش نکنید.'
    },
    {
        id: 'css-animations',
        num: '53',
        title: 'CSS Animations',
        group: 'CSS Advanced',
        summary: 'انیمیشن‌های CSS با تعریف @keyframes و اتصال آن به عنصر ساخته می‌شوند و می‌توانند به‌صورت خودکار، تکرارشونده و با کنترل کامل زمان‌بندی اجرا شوند. برخلاف ترنزیشن، برای شروع نیازی به تغییر حالت ندارند.',
        points: [
            '@keyframes نام انیمیشن را تعریف می‌کند و در آن مراحل from/0% تا to/100% یا درصدهای میانی مقدار ویژگی‌ها را مشخص می‌کنید.',
            'ویژگی‌های animation-name، animation-duration، animation-timing-function، animation-iteration-count و animation-direction رفتار انیمیشن را کنترل می‌کنند.',
            'animation-fill-mode مشخص می‌کند بعد از پایان انیمیشن، عنصر مقدار اول یا آخر را نگه دارد؛ مقدار forwards برای حفظ حالت نهایی رایج است.',
            'می‌توان روی یک عنصر چند انیمیشن را با کاما ترکیب کرد و با animation-play-state: paused آن را متوقف کرد.',
            'برای دسترس‌پذیری، در prefers-reduced-motion انیمیشن‌های تزئینی را غیرفعال یا کوتاه کنید و برای انیمیشن‌های طولانی امکان توقف در نظر بگیرید.'
        ],
        table: {
            headers: ['ویژگی', 'مقدار رایج', 'توضیح'],
            rows: [
                ['animation-duration', '1s', 'مدت کل چرخه'],
                ['animation-iteration-count', 'infinite / 3', 'تعداد تکرار'],
                ['animation-direction', 'alternate / reverse', 'جهت تکرار'],
                ['animation-fill-mode', 'forwards / both', 'حفظ وضعیت نهایی'],
                ['animation-delay', '0.2s', 'تأخیر شروع']
            ]
        },
        code: {
            caption: 'اسپینر، نبض و ورود نرم با keyframes',
            lang: 'css',
            source: `@keyframes spin {
    to {
        transform: rotate(360deg);
    }
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
        transform: scale(1);
    }
    50% {
        opacity: 0.6;
        transform: scale(0.96);
    }
}

@keyframes fade-in-up {
    from {
        opacity: 0;
        transform: translateY(12px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.spinner {
    width: 32px;
    height: 32px;
    border: 4px solid #dbeafe;
    border-top-color: #2563eb;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
}

.dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: #22c55e;
    animation: pulse 1.6s ease-in-out infinite;
}

.toast {
    padding: 12px 16px;
    border-radius: 10px;
    background-color: #0f172a;
    color: #ffffff;
    animation: fade-in-up 0.35s ease both;
}

@media (prefers-reduced-motion: reduce) {
    .spinner,
    .dot,
    .toast {
        animation: none;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="spinner" role="status" aria-label="در حال بارگذاری"></div>
<span class="dot"></span>
<div class="toast">اطلاعات با موفقیت ذخیره شد.</div>`
        },
        tip: 'برای انیمیشن‌های تکرارشونده طولانی مثل اسپینر، از prefers-reduced-motion استفاده کنید تا برای کاربرانی که به حرکت حساس‌اند نمایش متوقف یا ساده شود.'
    }
);
