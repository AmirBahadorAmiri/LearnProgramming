COURSE_LESSONS.push(
    {
        id: 'css-borders',
        num: '8',
        title: 'CSS Borders',
        group: 'CSS Box Model',
        summary: 'ویژگی border کادر دور عنصر را مشخص می‌کند و از سه بخش عرض، سبک خط و رنگ تشکیل شده است. کادرها می‌توانند هر ضلع جداگانه داشته باشند و با border-radius گوشه‌ها گرد شوند.',
        points: [
            'کوتاه‌نویس border نیاز به هر سه مقدار دارد: عرض، سبک و رنگ؛ مثال: border: 2px solid #cbd5e1;',
            'اگر border-style را تعیین نکنید، کادر نمایش داده نمی‌شود حتی اگر عرض و رنگ مشخص باشد؛ مقدار پیش‌فرض style برابر none است.',
            'برای هر ضلع ویژگی‌های جداگانه مثل border-top، border-inline-start یا border-bottom-width وجود دارد.',
            'border برخلاف outline فضای جعبه را اشغال می‌کند و در محاسبه width و height در حالت border-box لحاظ می‌شود.',
            'border-radius گوشه‌ها را گرد می‌کند و می‌تواند مقدار درصدی یا طولی بگیرد؛ مقدار 50% روی مربع آن را به دایره تبدیل می‌کند.'
        ],
        table: {
            headers: ['ویژگی', 'نمونه', 'نتیجه'],
            rows: [
                ['border', 'border: 1px solid #94a3b8;', 'کادر یک‌پیکسلی توپر'],
                ['border-top', 'border-top: 4px dashed #ef4444;', 'فقط ضلع بالا'],
                ['border-radius', 'border-radius: 12px;', 'گوشه‌های گرد'],
                ['border-inline', 'border-inline: 2px solid #2563eb;', 'دو ضلع نوشتار (راست و چپ در RTL)']
            ]
        },
        code: {
            caption: 'کادرهای ساده، ضلعی و گرد',
            lang: 'css',
            source: `.panel {
    border: 1px solid #cbd5e1;
    border-radius: 12px;
    padding: 20px;
    background-color: #ffffff;
}

.callout {
    border: 1px solid #93c5fd;
    border-inline-start: 6px solid #2563eb;
    border-radius: 8px;
    padding: 12px 16px;
    background-color: #eff6ff;
}

.divider {
    border: none;
    border-top: 2px dashed #94a3b8;
    margin: 24px 0;
}`
        },
        extra: {
            caption: 'ساختار HTML متناظر',
            lang: 'html',
            source: `<section class="panel">
    <h2>خلاصه سفارش</h2>
    <p>مبلغ نهایی: ۴۵۰٬۰۰۰ تومان</p>
</section>

<p class="callout">کد تخفیف تا پایان امشب معتبر است.</p>
<hr class="divider">`
        },
        tip: 'برای دکمه یا ورودی‌هایی که می‌خواهید بدون تغییر اندازه، کادر رنگی بگیرند، به جای border از outline استفاده کنید؛ چون outline در چیدمان جا اشغال نمی‌کند.'
    },
    {
        id: 'css-border-style',
        num: '8.1',
        title: 'Border Style',
        group: 'CSS Box Model',
        parent: 'css-borders',
        summary: 'ویژگی border-style نوع خط کادر را تعیین می‌کند و بدون آن هیچ کادری دیده نمی‌شود. این ویژگی را می‌توان برای هر چهار ضلع یا به‌صورت جداگانه تنظیم کرد.',
        points: [
            'مقادیر رایج border-style شامل solid، dashed، dotted، double، groove، ridge، inset و outset هستند.',
            'مقدار none یا hidden کادر را حذف می‌کند؛ در جدول‌ها hidden برای مرزهای مشترک کاربرد دارد.',
            'اگر یک مقدار بدهید برای هر چهار ضلع اعمال می‌شود؛ با چهار مقدار می‌توانید بالا، راست، پایین و چپ را جدا تعیین کنید.',
            'کوتاه‌نویس border-style نیز از قانون یک تا چهار مقدار پشتیبانی می‌کند؛ مثلاً solid dashed یعنی بالا و پایین توپر و کناره‌ها خط‌چین.',
            'برای خط‌چین‌های ظریف‌تر می‌توانید border-style: dashed را با عرض دلخواه ترکیب کنید؛ الگوی خط‌چین توسط مرورگر تعیین می‌شود.'
        ],
        table: {
            headers: ['مقدار', 'ظاهر', 'کاربرد رایج'],
            rows: [
                ['solid', 'خط ممتد', 'کادر عمومی و دکمه‌ها'],
                ['dashed', 'خط‌چین بلند', 'کادر ناحیه کشیدن و رها کردن'],
                ['dotted', 'خط نقطه‌چین', 'کادر جایگزین یا تزئینی'],
                ['double', 'دو خط موازی', 'کادر تزئینی'],
                ['none', 'بدون کادر', 'حذف کادر پیش‌فرض']
            ]
        },
        code: {
            caption: 'انواع سبک کادر و تعیین جداگانه ضلع‌ها',
            lang: 'css',
            source: `.box {
    border-style: solid;
    border-top-style: dashed;
    border-bottom-style: dotted;
}

.rail {
    border-style: solid none;
    border-width: 1px 0;
    border-color: #cbd5e1;
}

.dropzone {
    border: 2px dashed #60a5fa;
    border-radius: 12px;
    padding: 32px;
    text-align: center;
    background-color: #eff6ff;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="box">کادر با ضلع‌های متفاوت</div>
<section class="rail">ردیف جداکننده</section>
<div class="dropzone">فایل‌ها را اینجا رها کنید</div>`
        },
        tip: 'اگر کادر شما دیده نمی‌شود، اول border-style را بررسی کنید؛ در کوتاه‌نویس border اگر style را جا بیندازید، مرورگر کل کادر را نامعتبر در نظر می‌گیرد.'
    },
    {
        id: 'css-border-radius',
        num: '8.2',
        title: 'Border Radius',
        group: 'CSS Box Model',
        parent: 'css-borders',
        summary: 'ویژگی border-radius گوشه‌های عنصر را گرد می‌کند و برای ساخت دکمه‌های نرم، کارت‌ها، آواتارهای دایره‌ای و پیل‌ها استفاده می‌شود. این ویژگی می‌تواند تا چهار گوشه را جداگانه کنترل کند.',
        points: [
            'یک مقدار مثل border-radius: 12px چهار گوشه را به یک اندازه گرد می‌کند.',
            'با اسلش می‌توان شعاع افقی و عمودی را جدا داد: border-radius: 50% / 20% یک بیضی می‌سازد.',
            'مقادیر درصدی نسبت به عرض و ارتفاع عنصر محاسبه می‌شوند؛ برای آواتار مربعی، border-radius: 50% دایره کامل می‌سازد.',
            'برای ساخت دکمه کپسولی مقدار بزرگی مثل 999px یا 9999px کافی است تا گوشه‌ها کاملاً گرد شوند.',
            'ویژگی‌های border-top-left-radius و مشابه آن برای کنترل تک‌تک گوشه‌ها به کار می‌روند و منطق چهار مقدار مانند border-style است.'
        ],
        code: {
            caption: 'کارت، آواتار، پیل و گوشه‌های نامتقارن',
            lang: 'css',
            source: `.card {
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    padding: 20px;
}

.avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
}

.pill {
    display: inline-block;
    padding: 6px 14px;
    border-radius: 999px;
    background-color: #dcfce7;
    color: #166534;
}

.bubble {
    padding: 12px 16px;
    background-color: #f1f5f9;
    border-radius: 16px 16px 16px 4px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="card">
    <img class="avatar" src="avatar.jpg" alt="تصویر کاربر">
    <span class="pill">فعال</span>
    <p class="bubble">سلام! چطور می‌توانم کمک کنم؟</p>
</article>`
        },
        tip: 'اگر تصویر داخل گوشه‌های گرد بیرون زد، روی خود تصویر یا عنصر والد overflow: hidden قرار دهید تا به شکل کادر بریده شود.'
    },
    {
        id: 'css-margins',
        num: '9',
        title: 'CSS Margins',
        group: 'CSS Box Model',
        summary: 'ویژگی margin فاصله بیرون عنصر تا عناصر مجاور را کنترل می‌کند و بخشی از مدل جعبه است. برخلاف padding، margin فضای شفاف بیرون کادر است و پس‌زمینه عنصر در آن دیده نمی‌شود.',
        points: [
            'margin چهار ضلع را می‌تواند با یک تا چهار مقدار کنترل کند؛ ترتیب کوتاه‌نویس بالا، راست، پایین و چپ است (top right bottom left).',
            'برای وسط‌چین کردن افقی یک بلوک با عرض مشخص، از margin-inline: auto یا margin: 0 auto استفاده کنید؛ عنصر باید width کمتر از والد داشته باشد.',
            'margin می‌تواند منفی باشد و برای هم‌پوشانی یا جابه‌جایی جزئی عناصر به کار می‌رود، اما معمولاً بهتر است از روش‌های چیدمان مدرن استفاده شود.',
            'در نوشتار راست‌به‌چپ، ویژگی‌های منطقی مثل margin-inline-start و margin-inline-end خوانا‌تر و مقاوم‌تر از margin-left و margin-right هستند.',
            'مقادیر درصدی margin نسبت به عرض بلوک دربرگیرنده محاسبه می‌شوند؛ حتی margin-top و margin-bottom درصدی هم به عرض والد وابسته‌اند.'
        ],
        table: {
            headers: ['نوشتار', 'چهار مقدار', 'نتیجه'],
            rows: [
                ['margin: 10px;', 'همه 10px', 'چهار ضلع برابر'],
                ['margin: 10px 20px;', 'بالا/پایین 10، چپ/راست 20', 'محور عمودی و افقی'],
                ['margin: 10px 20px 30px;', 'بالا 10، چپ/راست 20، پایین 30', 'سه مقدار'],
                ['margin: 10px 20px 30px 40px;', 'بالا 10، راست 20، پایین 30، چپ 40', 'چهار ضلع جدا']
            ]
        },
        code: {
            caption: 'فاصله‌گذاری و وسط‌چین کردن با margin',
            lang: 'css',
            source: `.section {
    margin-block: 32px;
}

.container {
    width: min(100% - 32px, 1100px);
    margin-inline: auto;
}

.note {
    margin: 16px 0;
    margin-inline-start: 24px;
}

.overlap {
    margin-top: -8px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="section">
    <div class="container">
        <p class="note">این پاراگراف از سمت شروع نوشتار فاصله دارد.</p>
    </div>
</section>`
        },
        tip: 'برای وسط‌چین کردن، به جای margin: auto از margin-inline: auto استفاده کنید تا در چیدمان‌های راست‌به‌چپ و چپ‌به‌راست رفتار یکسانی داشته باشد.'
    },
    {
        id: 'css-margin-collapse',
        num: '9.1',
        title: 'Margin Collapse',
        group: 'CSS Box Model',
        parent: 'css-margins',
        summary: 'در چیدمان معمولی بلوکی، marginهای عمودی مجاور با هم ادغام می‌شوند و به جای جمع شدن، بزرگ‌ترین مقدار اعمال می‌شود. این رفتار به نام Margin Collapse شناخته می‌شود و منبع رایج اشتباه در فاصله‌گذاری است.',
        points: [
            'اگر دو عنصر بلوکی پشت سر هم margin-bottom و margin-top داشته باشند، فاصله نهایی برابر بزرگ‌ترین آن دو است، نه مجموع آن‌ها.',
            'این ادغام در marginهای افقی رخ نمی‌دهد و همچنین در عناصر inline-block، flex item و grid item اتفاق نمی‌افتد.',
            'بین والد و اولین فرزند نیز ممکن است margin ادغام شود و باعث شود فاصله از بالای والد به بیرون منتقل شود.',
            'برای جلوگیری از ادغام می‌توانید والد را به display: flow-root تبدیل کنید، padding یا border کوچکی به والد بدهید یا از Flexbox و Grid استفاده کنید.',
            'در چیدمان‌های مدرن معمولاً با gap در Flexbox و Grid فاصله‌گذاری می‌کنید تا دیگر درگیر رفتار margin collapse نشوید.'
        ],
        code: {
            caption: 'مشاهده ادغام margin و راه‌های جلوگیری از آن',
            lang: 'css',
            source: `/* فاصله بین دو پاراگراف 24px می‌شود، نه 16 + 24 = 40px */
p {
    margin-block: 16px;
}

.first {
    margin-bottom: 16px;
}

.second {
    margin-top: 24px;
}

/* جلوگیری از ادغام margin والد با فرزند */
.wrapper {
    display: flow-root;
    background-color: #f8fafc;
}

/* جایگزین مدرن: فاصله‌گذاری با gap */
.stack {
    display: flex;
    flex-direction: column;
    gap: 16px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<p class="first">پاراگراف اول</p>
<p class="second">پاراگراف دوم با فاصله ادغام‌شده</p>

<div class="wrapper">
    <h2>عنوانی که margin بالایی‌اش از والد بیرون نمی‌زند</h2>
</div>`
        },
        tip: 'اگر فاصله بین عناصر کمتر از انتظار شماست، احتمالاً Margin Collapse است؛ در DevTools مقدار نهایی margin را ببینید و در طراحی‌های تازه از gap استفاده کنید.'
    },
    {
        id: 'css-padding',
        num: '10',
        title: 'CSS Padding',
        group: 'CSS Box Model',
        summary: 'ویژگی padding فاصله داخل عنصر بین محتوا و کادر را تعیین می‌کند. پس‌زمینه و تصویر عنصر در ناحیه padding هم کشیده می‌شوند، بنابراین padding برای خوانایی و فضای نفس‌کشیدن محتوا بسیار مهم است.',
        points: [
            'padding از بالا، راست، پایین و چپ (طبق کوتاه‌نویس یک تا چهار مقدار) قابل تنظیم است و مقدار منفی نمی‌پذیرد.',
            'padding در محاسبه اندازه جعبه در حالت content-box به width و height اضافه می‌شود؛ با box-sizing: border-box داخل همان اندازه می‌ماند.',
            'مقادیر درصدی padding نسبت به عرض بلوک دربرگیرنده محاسبه می‌شوند، حتی برای padding-top و padding-bottom.',
            'ویژگی‌های منطقی مثل padding-inline و padding-block برای فاصله‌گذاری بر اساس جهت نوشتار مناسب‌ترند.',
            'برای دکمه‌ها و برچسب‌ها معمولاً padding افقی بیشتر از عمودی است تا سطح قابل کلیک بزرگ‌تر و ظاهر متعادل‌تر شود.'
        ],
        table: {
            headers: ['ناحیه', 'کاربرد', 'مقدار رایج'],
            rows: [
                ['padding: 16px;', 'فضای داخلی برابر', 'کارت‌ها و پنل‌ها'],
                ['padding: 12px 20px;', 'عمودی 12، افقی 20', 'دکمه‌ها و ورودی‌ها'],
                ['padding-inline: 24px;', 'فقط چپ و راست منطقی', 'بخش‌های صفحه'],
                ['padding-block: 48px;', 'فقط بالا و پایین', 'فاصله بخش‌ها']
            ]
        },
        code: {
            caption: 'padding در کارت، دکمه و ورودی',
            lang: 'css',
            source: `.card {
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background-color: #ffffff;
}

.btn {
    display: inline-block;
    padding: 10px 18px;
    border: none;
    border-radius: 8px;
    background-color: #2563eb;
    color: #ffffff;
    cursor: pointer;
}

.field {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font: inherit;
}

.section {
    padding-block: 64px;
    padding-inline: 24px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<section class="section">
    <article class="card">
        <h2>عنوان کارت</h2>
        <p>متن با فضای داخلی کافی و خوانا.</p>
        <button class="btn" type="button">ادامه</button>
    </article>
    <input class="field" type="text" placeholder="نام شما">
</section>`
        },
        tip: 'اگر padding روی عنصر inline مثل span اثر کامل نداشت، آن را به display: inline-block تغییر دهید؛ عناصر inline فقط فاصله افقی را به‌درستی اعمال می‌کنند.'
    },
    {
        id: 'css-box-sizing',
        num: '11',
        title: 'CSS Box Sizing',
        group: 'CSS Box Model',
        summary: 'ویژگی box-sizing تعیین می‌کند width و height عنصر شامل padding و border باشد یا فقط ناحیه محتوا. انتخاب border-box محاسبات اندازه را ساده و قابل پیش‌بینی می‌کند و در پروژه‌های واقعی تقریباً همیشه توصیه می‌شود.',
        points: [
            'در مقدار پیش‌فرض content-box، اگر width: 300px بدهید، padding و border به آن اضافه می‌شوند و اندازه واقعی بزرگ‌تر می‌شود.',
            'با box-sizing: border-box، padding و border از همان width و height کم می‌شوند و کل جعبه دقیقاً همان اندازه تعیین‌شده باقی می‌ماند.',
            'تنظیم سراسری *, *::before, *::after { box-sizing: border-box; } از به‌هم‌ریختن اندازه‌ها در فرم‌ها و گریدها جلوگیری می‌کند.',
            'ورودی‌ها، دکمه‌ها و textarea معمولاً اندازه‌های پیش‌فرض متفاوتی دارند؛ border-box رفتار آن‌ها را یکدست می‌کند.',
            'box-sizing روی min-width، max-width، min-height و max-height هم اثر می‌گذارد و محدوده‌ها را شامل padding و border می‌کند.'
        ],
        table: {
            headers: ['ویژگی', 'content-box', 'border-box'],
            rows: [
                ['width: 300px', 'عرض محتوا 300px', 'کل جعبه 300px'],
                ['padding: 20px', 'به عرض اضافه می‌شود', 'از عرض کم می‌شود'],
                ['border: 2px', 'به عرض اضافه می‌شود', 'از عرض کم می‌شود'],
                ['اندازه نهایی', '344px', '300px']
            ]
        },
        code: {
            caption: 'تفاوت content-box و border-box و تنظیم سراسری',
            lang: 'css',
            source: `/* پیشنهاد می‌شود در ابتدای هر پروژه */
*, *::before, *::after {
    box-sizing: border-box;
}

.content-box {
    box-sizing: content-box;
    width: 300px;
    padding: 20px;
    border: 2px solid #94a3b8;
    /* اندازه نهایی: 344px */
}

.border-box {
    box-sizing: border-box;
    width: 300px;
    padding: 20px;
    border: 2px solid #94a3b8;
    /* اندازه نهایی: 300px */
}

.input {
    width: 100%;
    padding: 12px;
    border: 1px solid #cbd5e1;
    /* با border-box از والد بیرون نمی‌زند */
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="content-box">جعبه content-box</div>
<div class="border-box">جعبه border-box</div>
<form>
    <input class="input" type="email" placeholder="ایمیل شما">
</form>`
        },
        tip: 'در DevTools بخش Computed یا Box Model را باز کنید تا ببینید مرورگر اندازه واقعی هر جعبه را چطور محاسبه کرده است.'
    },
    {
        id: 'css-project-1',
        num: '12',
        title: 'CSS Project I',
        group: 'CSS Box Model',
        summary: 'در اولین پروژه CSS یک کارت معرفی محصول می‌سازیم و آموخته‌های رنگ‌ها، پس‌زمینه، کادر، margin، padding و box-sizing را کنار هم به کار می‌بریم. هدف این است که یک کامپوننت تمیز، خوانا و آماده استفاده در صفحه واقعی بسازید.',
        steps: [
            'ساختار HTML کارت را با article، تصویر یا نشان، عنوان، توضیح و دکمه بنویسید.',
            'در ابتدای فایل CSS قانون box-sizing سراسری را قرار دهید و رنگ‌ها را با متغیر CSS تعریف کنید.',
            'برای کارت پس‌زمینه، border، border-radius و padding مناسب تعیین کنید و آن را با margin وسط‌چین کنید.',
            'نشان (badge) را با border-radius کپسولی و رنگ‌های نرم از پس‌زمینه جدا کنید.',
            'دکمه را با padding و border مشخص بسازید و حالت hover را برایش تعریف کنید تا تعامل حس شود.'
        ],
        table: {
            headers: ['بخش', 'ویژگی‌های کلیدی'],
            rows: [
                ['کارت', 'width: min(100%, 380px)، padding، border، border-radius'],
                ['وسط‌چینی', 'margin-inline: auto'],
                ['نشان', 'padding کوچک، border-radius: 999px، پس‌زمینه روشن'],
                ['دکمه', 'padding: 12px 20px، border: none، border-radius: 10px'],
                ['فاصله‌ها', 'margin-block در عنوان و پاراگراف‌ها']
            ]
        },
        code: {
            caption: 'فایل index.html پروژه',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>کارت محصول</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <article class="product-card">
        <span class="product-badge">پیشنهاد ویژه</span>
        <h2 class="product-title">دوره جامع CSS</h2>
        <p class="product-desc">
            از مفاهیم پایه تا طراحی چیدمان‌های واکنش‌گرا با Flexbox و Grid.
        </p>
        <button class="product-btn" type="button">خرید دوره</button>
    </article>
</body>
</html>`
        },
        extra: {
            caption: 'فایل style.css پروژه',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

:root {
    --brand: #2563eb;
    --brand-dark: #1d4ed8;
    --ink: #0f172a;
    --muted: #64748b;
}

body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 32px 16px;
    font-family: Tahoma, sans-serif;
    background-color: #f1f5f9;
}

.product-card {
    width: min(100%, 380px);
    margin-inline: auto;
    padding: 28px;
    background-color: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 18px;
}

.product-badge {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 999px;
    background-color: #dcfce7;
    color: #166534;
    font-size: 13px;
}

.product-title {
    margin: 18px 0 8px;
    color: var(--ink);
    font-size: 24px;
}

.product-desc {
    margin: 0 0 24px;
    color: var(--muted);
    line-height: 1.8;
}

.product-btn {
    width: 100%;
    padding: 12px 20px;
    border: none;
    border-radius: 10px;
    background-color: var(--brand);
    color: #ffffff;
    font: inherit;
    font-weight: bold;
    cursor: pointer;
}

.product-btn:hover {
    background-color: var(--brand-dark);
}`
        },
        tip: 'قبل از ادامه درس‌ها، این پروژه را در مرورگر باز کنید و با تغییر مقدارهای padding، border-radius و رنگ‌ها در DevTools ببینید چطور ظاهر کارت عوض می‌شود.'
    }
);
