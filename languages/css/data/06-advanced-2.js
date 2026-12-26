COURSE_LESSONS.push(
    {
        id: 'css-border-images',
        num: '45.3',
        title: 'CSS Border Images',
        group: 'CSS Advanced',
        summary: 'ویژگی border-image به شما اجازه می‌دهد به‌جای خط ساده، تصویر یا گرادیان را به‌عنوان کادر دور عنصر استفاده کنید. تصویر با برش (slice) به نُه بخش تقسیم می‌شود و گوشه‌ها و لبه‌ها به‌صورت کشسان یا تکرارشونده روی کادر قرار می‌گیرند.',
        points: [
            'برای استفاده از border-image باید border-style و border-width هم مشخص شده باشند؛ border-image فقط ظاهر کادر را جایگزین می‌کند.',
            'border-image-source منبع تصویر یا گرادیان را تعیین می‌کند و border-image-slice محل برش تصویر را مشخص می‌کند؛ عدد بدون واحد به معنی پیکسل در تصویر منبع است.',
            'مقدار fill در slice باعث می‌شود بخش میانی تصویر هم داخل جعبه نمایش داده شود؛ معمولاً بدون fill فقط قاب دیده می‌شود.',
            'border-image-repeat رفتار لبه‌ها را کنترل می‌کند: stretch (کشیدن)، repeat (تکرار) یا round (تکرار با تنظیم اندازه) انتخاب‌های رایج هستند.',
            'همچنین می‌توان از گرادیان به‌عنوان border-image-source استفاده کرد؛ این روش برای حاشیه‌های گرادیانی بدون تصویر اضافه عالی است.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'نقش'],
            rows: [
                ['border-image-source', 'url("border.png")', 'تصویر یا گرادیان'],
                ['border-image-slice', '30 fill', 'برش ناحیه‌ها'],
                ['border-image-width', '12px', 'ضخامت نمایش'],
                ['border-image-outset', '4px', 'بیرون زدن از جعبه'],
                ['border-image-repeat', 'round / stretch', 'رفتار لبه‌ها']
            ]
        },
        code: {
            caption: 'کادر تصویری و کادر گرادیانی',
            lang: 'css',
            source: `.pattern-card {
    padding: 24px;
    border: 18px solid transparent;
    border-image-source: url("../images/border-pattern.png");
    border-image-slice: 30 fill;
    border-image-width: 18px;
    border-image-repeat: round;
    background-color: #ffffff;
}

.gradient-frame {
    padding: 20px;
    border: 6px solid transparent;
    border-image-source: linear-gradient(135deg, #2563eb, #7c3aed, #db2777);
    border-image-slice: 1;
}

.rounded-frame {
    padding: 18px;
    border: 10px solid #2563eb;
    border-image-source: linear-gradient(45deg, #2563eb, #06b6d4);
    border-image-slice: 1;
    border-radius: 14px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="pattern-card">
    کارت با کادر تصویری تزئینی
</article>

<div class="gradient-frame">
    کادر گرادیانی بدون تصویر
</div>`
        },
        tip: 'border-image و border-radius معمولاً با هم خوب کار نمی‌کنند و تصویر کادر گوشه‌ها را گرد نمی‌کند؛ اگر به گوشه گرد نیاز دارید، از یک لایه پس‌زمینه با padding و border-radius استفاده کنید.'
    },
    {
        id: 'css-gradients',
        num: '46',
        title: 'CSS Gradients',
        group: 'CSS Advanced',
        summary: 'گرادیان‌ها انتقال نرم بین دو یا چند رنگ هستند و به‌جای تصویر، با CSS ساخته می‌شوند. گرادیان در واقع یک background-image است؛ بنابراین می‌توان آن را با پس‌زمینه‌های دیگر ترکیب کرد، بدون نیاز به فایل تصویری اضافه.',
        points: [
            'گرادیان باید در background-image یا background قرار بگیرد، نه background-color؛ چون مقدار آن از نوع تصویر است.',
            'سه خانواده اصلی وجود دارد: linear-gradient (خطی)، radial-gradient (شعاعی) و conic-gradient (مخروطی).',
            'رنگ‌ها می‌توانند موقعیت داشته باشند: linear-gradient(90deg, #2563eb 0%, #7c3aed 50%, #db2777 100%).',
            'می‌توان با رنگ‌های نیمه‌شفاف روی تصویر، لایه تیره یا محو بسازید و خوانایی متن را افزایش دهید.',
            'استفاده از گرادیان به‌جای تصویر، حجم صفحه را کم می‌کند اما در انیمیشن بین دو گرادیان، مرورگر نمی‌تواند به‌خوبی interpolate کند؛ به جای آن از opacity یا کلاس‌های لایه‌ای استفاده کنید.'
        ],
        table: {
            headers: ['نوع', 'ویژگی', 'کاربرد'],
            rows: [
                ['linear-gradient', 'خطی در یک جهت', 'پس‌زمینه دکمه و بنر'],
                ['radial-gradient', 'شعاعی از یک نقطه', 'هاله و نور'],
                ['conic-gradient', 'چرخشی вокруг نقطه', 'نمودار و افکت‌های چرخشی'],
                ['repeating-...', 'تکرار الگو', 'نوارهای تزئینی']
            ]
        },
        code: {
            caption: 'گرادیان برای پس‌زمینه، دکمه و لایه خوانایی',
            lang: 'css',
            source: `.brand-bg {
    background-image: linear-gradient(135deg, #2563eb, #7c3aed 55%, #db2777);
    color: #ffffff;
}

.hero {
    padding: 64px 24px;
    color: #ffffff;
    background-image:
        linear-gradient(rgb(15 23 42 / 65%), rgb(15 23 42 / 15%)),
        url("hero.jpg");
    background-size: cover;
    background-position: center;
}

.glow {
    width: 220px;
    height: 220px;
    border-radius: 50%;
    background-image: radial-gradient(circle, rgb(59 130 246 / 55%), transparent 70%);
}

.cta-btn {
    padding: 12px 22px;
    border: none;
    border-radius: 10px;
    color: #ffffff;
    background-image: linear-gradient(90deg, #2563eb, #06b6d4);
    cursor: pointer;
}

.chart {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background-image: conic-gradient(#2563eb 0 40%, #22c55e 0 75%, #e2e8f0 0);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="hero">
    <h1>به سایت ما خوش آمدید</h1>
    <button class="cta-btn" type="button">شروع کنید</button>
</section>
<div class="glow"></div>
<div class="chart" role="img" aria-label="نمودار ۴۰ درصد آبی، ۳۵ درصد سبز و ۲۵ درصد خاکستری"></div>`
        },
        tip: 'برای اینکه گرادیان به‌صورت تصویر تصادفی تکه‌تکه نشود، background-repeat: no-repeat و background-size: cover را در صورت نیاز تنظیم کنید؛ گرادیان به‌صورت پیش‌فرض کل ناحیه را پر می‌کند.'
    },
    {
        id: 'css-linear-gradients',
        num: '46.1',
        title: 'Linear Gradients',
        group: 'CSS Advanced',
        parent: 'css-gradients',
        summary: 'گرادیان خطی رنگ را در امتداد یک خط مستقیم تغییر می‌دهد. جهت را می‌توان با کلیدواژه‌هایی مثل to right یا زاویه‌هایی مثل 135deg تعیین کرد و موقعیت هر رنگ را با درصد یا طول مشخص ساخت.',
        points: [
            'جهت پیش‌فرض to bottom است؛ یعنی رنگ اول در بالا و رنگ آخر در پایین قرار می‌گیرد.',
            'کلیدواژه‌هایی مثل to top، to bottom right و to left کار می‌کنند؛ زاویه‌ها با 0deg به سمت بالا و 90deg به سمت راست تعریف می‌شوند.',
            'هر رنگ می‌تواند یک یا دو موقعیت داشته باشد؛ موقعیت دوگانه یک رنگ تخت در آن بازه می‌سازد: #2563eb 20%, #2563eb 40%.',
            'با repeating-linear-gradient می‌توان الگوهای نوارهای تکرارشونده ساخت.',
            'اگر بخواهید گرادیان فقط در بخشی از عنصر باشد، background-size و background-position را همراه no-repeat به کار ببرید.'
        ],
        code: {
            caption: 'جهت‌ها، موقعیت رنگ و گرادیان تکرارشونده',
            lang: 'css',
            source: `.banner {
    padding: 40px 24px;
    color: #ffffff;
    background-image: linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #38bdf8 100%);
}

.sunset {
    height: 180px;
    background-image: linear-gradient(to bottom, #f97316, #facc15);
}

.sharp-stripes {
    height: 24px;
    background-image: linear-gradient(
        90deg,
        #2563eb 0 25%,
        #ffffff 25% 50%,
        #16a34a 50% 75%,
        #ffffff 75% 100%
    );
}

.repeating-bar {
    height: 32px;
    background-image: repeating-linear-gradient(
        45deg,
        #e2e8f0 0 10px,
        #f8fafc 10px 20px
    );
}

.underline {
    padding-bottom: 6px;
    background-image: linear-gradient(90deg, #2563eb, #7c3aed);
    background-repeat: no-repeat;
    background-size: 100% 3px;
    background-position: bottom;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="banner">گرادیان زاویه‌ای</header>
<div class="sunset"></div>
<div class="sharp-stripes"></div>
<div class="repeating-bar"></div>
<h2 class="underline">عنوان با خط گرادیانی</h2>`
        },
        tip: 'برای خط زیر عنوان با گرادیان، بهتر است background-size را روی ارتفاع خط (مثلاً 3px) و position را bottom بگذارید تا نوار فقط زیر متن ظاهر شود.'
    },
    {
        id: 'css-radial-gradients',
        num: '46.2',
        title: 'Radial Gradients',
        group: 'CSS Advanced',
        parent: 'css-gradients',
        summary: 'گرادیان شعاعی از یک نقطه مرکزی به سمت بیرون شروع می‌شود و می‌تواند دایره‌ای یا بیضوی باشد. با تعیین موقعیت مرکز، شکل و اندازه ناحیه انتهایی، افکت‌های نور، هاله و برجستگی زیبایی ساخت.',
        points: [
            'سینتکس پایه radial-gradient(circle, #fff 0%, #2563eb 100%) است؛ شکل می‌تواند circle یا ellipse باشد.',
            'موقعیت مرکز با at تعیین می‌شود: radial-gradient(circle at top right, #ffffff, #bfdbfe) و می‌تواند درصد یا کلیدواژه باشد.',
            'اندازه ناحیه پایانی با کلیدواژه‌هایی مثل closest-side، farthest-corner، closest-corner و farthest-side کنترل می‌شود.',
            'رنگ‌های نیمه‌شفاف و واسط transparent افکت محو ایجاد می‌کنند؛ برای هاله بهتر است رنگ نهایی به transparent با درصد مشخص برسد.',
            'گرادیان مخروطی conic-gradient برای نمودارها و افکت‌های چرخشی مناسب است و با at و from زاویه شروع تنظیم می‌شود.'
        ],
        code: {
            caption: 'هاله، دکمه برجسته و نمودار مخروطی',
            lang: 'css',
            source: `.orb {
    width: 240px;
    height: 240px;
    border-radius: 50%;
    background-image: radial-gradient(circle at 35% 30%, #93c5fd, #2563eb 55%, #1e3a8a);
}

.spotlight {
    padding: 48px 24px;
    color: #ffffff;
    background-color: #0f172a;
    background-image: radial-gradient(
        ellipse at top,
        rgb(59 130 246 / 45%),
        transparent 65%
    );
}

.btn-glow {
    padding: 12px 20px;
    border: none;
    border-radius: 999px;
    color: #ffffff;
    background-image: radial-gradient(circle at top, #60a5fa, #2563eb);
}

.pie {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    background-image: conic-gradient(from 0deg, #2563eb 0 45%, #22c55e 45% 80%, #e2e8f0 80% 100%);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="orb"></div>
<section class="spotlight">
    <h2>نور پس‌زمینه</h2>
</section>
<button class="btn-glow" type="button">دکمه درخشان</button>
<div class="pie" role="img" aria-label="نمودار دایره‌ای"></div>`
        },
        tip: 'در گرادیان‌های شعاعی با رنگ نیمه‌شفاف، به جای transparent خالص از rgba یا rgb(... / 0%) استفاده کنید تا انتشار رنگ‌های میانی بهتر و بدون طیف خاکستری انجام شود.'
    },
    {
        id: 'css-conic-gradients',
        num: '46.3',
        title: 'Conic Gradients',
        group: 'CSS Advanced',
        parent: 'css-gradients',
        summary: 'گرادیان مخروطی رنگ را به‌صورت چرخشی دور یک نقطه مرکزی تغییر می‌دهد، مانند نمودار دایره‌ای یا دایره رنگ. با conic-gradient می‌توان نمودار درصدی، هاله چرخشی و الگوهای دایره‌ای بدون تصویر ساخت.',
        points: [
            'سینتکس پایه conic-gradient(from 0deg at center, red, yellow, blue) است؛ from زاویه شروع و at مرکز چرخش را تعیین می‌کند.',
            'برای ساخت نمودار دایره‌ای، هر رنگ را با دو موقعیت درصدی بنویسید تا مرز تیز ایجاد شود: #2563eb 0 40%, #22c55e 40% 75%, #e2e8f0 75% 100%.',
            'برای اینکه مرزهای نمودار کمی گرد یا جدا شوند، می‌توان از رنگ سفید یا transparent در بین بازه‌ها استفاده کرد.',
            'با repeating-conic-gradient می‌توان الگوهای چرخشی مثل خط‌های راداری یا تخته‌شطرنجی دایره‌ای ساخت.',
            'گرادیان مخروطی را می‌توان با @property و متغیر زاویه انیمیت کرد؛ برای دایره کامل باید border-radius: 50% بگذارید.'
        ],
        code: {
            caption: 'نمودار دایره‌ای، حلقه پیشرفت و الگوی چرخشی',
            lang: 'css',
            source: `.pie {
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background-image: conic-gradient(
        #2563eb 0 45%,
        #22c55e 45% 75%,
        #f59e0b 75% 90%,
        #e2e8f0 90% 100%
    );
}

.donut {
    width: 160px;
    height: 160px;
    border-radius: 50%;
    background-image: conic-gradient(#2563eb 0 68%, #e2e8f0 68% 100%);
    display: grid;
    place-items: center;
}

.donut::after {
    content: "68%";
    width: 112px;
    height: 112px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background-color: #ffffff;
    font-weight: 800;
    color: #1d4ed8;
}

.radar {
    width: 180px;
    height: 180px;
    border-radius: 50%;
    background-image: repeating-conic-gradient(
        from 0deg,
        #dbeafe 0deg 10deg,
        #f8fafc 10deg 20deg
    );
}

.conic-progress {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background-image: conic-gradient(from 180deg, #7c3aed, #2563eb, #06b6d4, #7c3aed);
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="pie" role="img" aria-label="نمودار سهم ۴۵ درصد آبی، ۳۰ درصد سبز، ۱۵ درصد زرد و ۱۰ درصد خاکستری"></div>

<div class="donut" role="img" aria-label="پیشرفت ۶۸ درصد"></div>
<div class="radar"></div>`
        },
        tip: 'برای صفحه‌خوان‌ها، معنی نمودار را در aria-label یا متن کنار آن بنویسید؛ گرادیان مخروطی فقط ظاهر است و اطلاعات را منتقل نمی‌کند.'
    },
    {
        id: 'css-shadow-effects',
        num: '47',
        title: 'CSS Shadow Effects',
        group: 'CSS Advanced',
        summary: 'سایه‌ها به عناصر عمق و به متن برجستگی می‌دهند. ویژگی box-shadow سایه کادر عنصر را می‌سازد و text-shadow سایه متن را کنترل می‌کند؛ هر دو می‌توانند چند لایه سایه داشته باشند.',
        points: [
            'سینتکس box-shadow: offset-x offset-y blur spread color است؛ مقدار inset سایه را به داخل جعبه می‌آورد.',
            'سایه box-shadow فضای چیدمان اشغال نمی‌کند؛ می‌توان چند سایه را با کاما ترکیب کرد تا سایه طبیعی‌تری ساخته شود.',
            'text-shadow فقط offset-x، offset-y، blur و color می‌پذیرد و spread ندارد؛ برای متن روشن روی تصویر تیره خوانایی خوبی می‌دهد.',
            'سایه‌های بسیار بزرگ و تار می‌توانند هزینه رندر بالایی داشته باشند؛ در انیمیشن‌ها بهتر است opacity یا transform را تغییر دهید نه shadow را.',
            'برای دکمه‌ها و کارت‌ها از سایه ظریف استفاده کنید و در حالت hover با تغییر سایه بازخورد ملایم بدهید؛ سایه طولانی همه‌جا حس قدیمی می‌دهد.'
        ],
        table: {
            headers: ['ویژگی', 'مقدارها', 'نکته'],
            rows: [
                ['box-shadow', 'x y blur spread color', 'چند سایه با کاما'],
                ['box-shadow inset', 'x y blur color inset', 'سایه داخلی'],
                ['text-shadow', 'x y blur color', 'بدون spread'],
                ['drop-shadow()', 'در filter', 'برای PNG/SVG شفاف']
            ]
        },
        code: {
            caption: 'سایه کارت، حالت hover و سایه متن',
            lang: 'css',
            source: `.card {
    padding: 24px;
    border-radius: 14px;
    background-color: #ffffff;
    box-shadow:
        0 1px 2px rgb(15 23 42 / 8%),
        0 12px 28px rgb(15 23 42 / 12%);
    transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.card:hover {
    transform: translateY(-2px);
    box-shadow:
        0 2px 4px rgb(15 23 42 / 8%),
        0 18px 36px rgb(15 23 42 / 16%);
}

.inset {
    padding: 16px;
    border-radius: 10px;
    background-color: #f8fafc;
    box-shadow: inset 0 2px 6px rgb(15 23 42 / 12%);
}

.hero-title {
    color: #ffffff;
    text-shadow: 0 2px 12px rgb(0 0 0 / 45%);
}

.glow-text {
    color: #ffffff;
    text-shadow:
        0 0 4px #60a5fa,
        0 0 16px rgb(37 99 235 / 80%);
}

.logo-drop {
    filter: drop-shadow(0 4px 10px rgb(15 23 42 / 25%));
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<h1 class="hero-title">سایه متن روی تصویر</h1>
<article class="card">
    <h2>کارت دارای سایه</h2>
    <p>عمق ملایم و طبیعی.</p>
</article>
<div class="inset">فیلد فرورفته</div>`
        },
        tip: 'روی تصاویر PNG یا SVG با پس‌زمینه شفاف، box-shadow مستطیل پشت تصویر را سایه می‌اندازد؛ برای سایه دقیق روی شکل خود تصویر از filter: drop-shadow() استفاده کنید.'
    },
    {
        id: 'css-text-effects',
        num: '48',
        title: 'CSS Text Effects',
        group: 'CSS Advanced',
        summary: 'جلوه‌های متنی CSS به کنترل شکستن خطوط بلند، توازن خطوط عنوان، سایه متن و حتی متن گرادیانی کمک می‌کنند. این ویژگی‌ها خوانایی و زیبایی متن را در دستگاه‌ها و زبان‌های مختلف بالا می‌برند.',
        points: [
            'overflow-wrap: anywhere یا break-word از بیرون زدن کلمات بلند مثل آدرس URL از کادر جلوگیری می‌کند.',
            'word-break: break-all می‌تواند متن را در هر جایی بشکند ولی برای متن‌های طولانی معمولی مطلوب نیست؛ overflow-wrap انتخاب سالم‌تری است.',
            'text-wrap: balance عنوان‌های کوتاه را در چند خط متوازن می‌کند و text-wrap: pretty برای پاراگراف‌ها شکست‌های بهتری انتخاب می‌کند.',
            'برای متن گرادیانی از background-image همراه background-clip: text و color: transparent استفاده می‌شود؛ در این حالت رنگ پشتیبان و کنتراست را بررسی کنید.',
            'hyphens: auto شکستن هجایی کلمات را در زبان‌های پشتیبانی‌شده فعال می‌کند و text-shadow سایه ملایم به متن می‌دهد.'
        ],
        table: {
            headers: ['ویژگی', 'مقدار', 'کاربرد'],
            rows: [
                ['overflow-wrap', 'break-word / anywhere', 'شکستن کلمه بلند'],
                ['text-wrap', 'balance / pretty', 'توازن خطوط عنوان و پاراگراف'],
                ['hyphens', 'auto / manual', 'هجابندی خودکار'],
                ['background-clip', 'text', 'متن گرادیانی'],
                ['text-overflow', 'ellipsis', 'کوتاه کردن تک‌خطی']
            ]
        },
        code: {
            caption: 'شکستن کلمه بلند، متن گرادیانی و عنوان متوازن',
            lang: 'css',
            source: `.url {
    max-width: 260px;
    overflow-wrap: anywhere;
    padding: 10px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    direction: ltr;
    text-align: left;
}

.title {
    max-width: 14ch;
    text-wrap: balance;
    font-size: clamp(1.8rem, 4vw, 3rem);
    line-height: 1.25;
}

.gradient-text {
    display: inline-block;
    background-image: linear-gradient(90deg, #2563eb, #7c3aed, #db2777);
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
    font-weight: 800;
}

.paragraph {
    max-width: 68ch;
    text-wrap: pretty;
    line-height: 1.9;
}

.long-token {
    word-break: keep-all;
    overflow-wrap: anywhere;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<h1 class="title">یادگیری CSS از صفر تا حرفه‌ای</h1>
<p class="gradient-text">طراحی مدرن با CSS</p>
<p class="paragraph">متن پاراگراف با شکست خطوط زیباتر و خوانایی بیشتر.</p>
<div class="url">https://example.com/very/long/path/that/does/not/fit/in/the/box</div>`
        },
        tip: 'در متن گرادیانی حتماً مقدار پشتیبان color را برای مرورگرهایی که background-clip: text را پشتیبانی نمی‌کنند در نظر بگیرید، وگرنه ممکن است متن نامرئی شود.'
    },
    {
        id: 'css-web-fonts',
        num: '49',
        title: 'CSS Web Fonts',
        group: 'CSS Advanced',
        summary: 'فونت‌های وب به شما اجازه می‌دهند فونت دلخواه خود را همراه سایت بارگذاری کنید تا روی همه دستگاه‌ها یکسان دیده شود. این کار با @font-face انجام می‌شود و نیازمند توجه به فرمت، بارگذاری و دسترس‌پذیری است.',
        points: [
            '@font-face یک خانواده فونت سفارشی تعریف می‌کند و در آن با src مسیر فایل فونت را مشخص می‌کنید.',
            'فرمت woff2 سبک‌ترین و پرکاربردترین فرمت مدرن است؛ می‌توانید چند فرمت و مسیر local() را با کاما به عنوان جایگزین بدهید.',
            'ویژگی font-display: swap باعث می‌شود متن ابتدا با فونت پشتیبان نمایش داده شود و پس از بارگذاری، فونت اصلی جای آن را بگیرد.',
            'تعریف وزن و سبک (font-weight و font-style) در @font-face به مرورگر کمک می‌کند نسخه درست فونت را انتخاب کند؛ فونت‌های Variable می‌توانند چند وزن را در یک فایل ارائه دهند.',
            'فونت‌های وب باید از نظر مجوز استفاده قانونی باشند و برای کاهش درخواست، فقط وزن‌ها و کاراکترهای موردنیاز را بارگذاری کنید؛ preload هم می‌تواند زمان نمایش را بهبود دهد.'
        ],
        table: {
            headers: ['گزینه', 'مقدار', 'توضیح'],
            rows: [
                ['formats', 'woff2, woff, ttf, otf', 'woff2 اولویت اول'],
                ['font-display', 'swap / optional', 'مدیریت زمان نمایش'],
                ['font-weight', '400 / 700 / 100 900', 'وزن‌های موجود'],
                ['unicode-range', 'بازه یونیکد', 'بارگذاری بخشی از فونت'],
                ['src: local()', 'فونت نصب‌شده سیستم', 'اجتناب از دانلود اضافه']
            ]
        },
        code: {
            caption: 'تعریف فونت وب محلی با woff2 و font-display',
            lang: 'css',
            source: `@font-face {
    font-family: "Vazirmatn";
    src:
        url("../fonts/Vazirmatn-Regular.woff2") format("woff2"),
        url("../fonts/Vazirmatn-Regular.woff") format("woff");
    font-weight: 400;
    font-style: normal;
    font-display: swap;
}

@font-face {
    font-family: "Vazirmatn";
    src: url("../fonts/Vazirmatn-Bold.woff2") format("woff2");
    font-weight: 700;
    font-style: normal;
    font-display: swap;
}

@font-face {
    font-family: "Vazirmatn Variable";
    src: url("../fonts/Vazirmatn-Variable.woff2") format("woff2-variations");
    font-weight: 100 900;
    font-display: swap;
}

body {
    font-family: "Vazirmatn", Tahoma, sans-serif;
    line-height: 1.8;
}

.headline {
    font-family: "Vazirmatn Variable", Tahoma, sans-serif;
    font-weight: 800;
}

@supports not (font-variation-settings: normal) {
    .headline {
        font-family: "Vazirmatn", Tahoma, sans-serif;
    }
}`
        },
        extra: {
            caption: 'پیش‌بارگذاری فونت در HTML',
            lang: 'html',
            source: `<link rel="preload" href="fonts/Vazirmatn-Regular.woff2" as="font" type="font/woff2" crossorigin>

<h1 class="headline">عنوان با فونت وزیرمتن</h1>
<p>متن بدنه صفحه با فونت بارگذاری‌شده محلی.</p>`
        },
        tip: 'تا وقتی فونت وب بارگذاری نشده، مرورگر تا مدتی متن را پنهان می‌کند؛ font-display: swap این تأخیر را کم می‌کند اما ممکن است پرش ظاهری ایجاد شود، پس فونت پشتیبان با ابعاد نزدیک انتخاب کنید.'
    }
);
