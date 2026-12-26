COURSE_LESSONS.push(
    {
        id: 'css-float',
        num: '27',
        title: 'CSS Float',
        group: 'CSS Layout',
        summary: 'ویژگی float عنصر را به سمت چپ یا راست می‌راند و محتوای درون‌خطی بعدی را دور آن می‌پیچد. امروزه برای چیدمان اصلی از Flexbox و Grid استفاده می‌شود، اما float هنوز برای قرار دادن تصویر داخل متن و بعضی الگوهای خاص کاربرد دارد.',
        points: [
            'مقادیر float شامل left، right، none و inline-start/inline-end هستند؛ برای تصویر داخل متن فارسی از inline-start استفاده کنید تا با جهت نوشتار هماهنگ باشد.',
            'عنصر شناور از جریان عادی خارج می‌شود و والدش ارتفاع آن را در محاسبه خودکار لحاظ نمی‌کند؛ به همین دلیل ممکن است والد روی آن بیفتد.',
            'ویژگی clear روی عنصر بعدی (با مقدار left، right، both) مانع از قرار گرفتن آن در کنار عنصر شناور می‌شود.',
            'روش کلاسیک clearfix با ::after و clear: both ارتفاع والد را حفظ می‌کند؛ روش مدرن‌تر display: flow-root روی والد است.',
            'برای چیدمان ستونی، منوها و کارت‌ها از Flexbox یا Grid استفاده کنید و float را فقط برای جریان متن کنار تصویر نگه دارید.'
        ],
        table: {
            headers: ['ویژگی', 'مقدار', 'رفتار'],
            rows: [
                ['float', 'inline-start', 'شناور در سمت شروع نوشتار'],
                ['float', 'right', 'شناور در سمت راست'],
                ['clear', 'both', 'پایین هر دو نوع شناور'],
                ['display', 'flow-root', 'والد شامل شناورها می‌شود']
            ]
        },
        code: {
            caption: 'تصویر شناور کنار متن و پاک‌سازی شناور',
            lang: 'css',
            source: `.article {
    display: flow-root;
    max-width: 70ch;
}

.article img {
    float: inline-start;
    width: 180px;
    height: auto;
    margin-inline-end: 16px;
    margin-block-end: 8px;
    border-radius: 12px;
}

.footer {
    clear: both;
}

/* روش کلاسیک clearfix */
.clearfix::after {
    content: "";
    display: block;
    clear: both;
}

.badge {
    float: inline-end;
}

.reset {
    float: none;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<article class="article">
    <img src="author.jpg" alt="نویسنده">
    <p>این متن دور تصویر شناور می‌پیچد و پس از پایان متن، خطوط به عرض کامل برمی‌گردند.</p>
    <p class="footer">پایان مقاله</p>
</article>`
        },
        tip: 'اگر والد عناصر شناور ارتفاع ندارد، به‌جای هک‌های مختلف clearfix، مقدار display: flow-root را روی والد امتحان کنید؛ ساده‌ترین راه حل مدرن است.'
    },
    {
        id: 'css-inline-block',
        num: '28',
        title: 'CSS Inline-block',
        group: 'CSS Layout',
        summary: 'مقدار display: inline-block عنصر را مانند inline در یک خط با بقیه محتوا قرار می‌دهد، اما اجازه می‌دهد width، height، padding و margin عمودی روی آن اثر کنند. این ترکیب برای دکمه‌ها، برچسب‌ها و کارت‌های کوچک مفید است.',
        points: [
            'عناصر inline معمولی مثل span و a اندازه width و height را نمی‌پذیرند؛ inline-block این محدودیت را حل می‌کند.',
            'inline-block در خط متن قرار می‌گیرد و مانند inline با خط پایه (baseline) تراز می‌شود؛ vertical-align تراز آن را با متن اطراف تنظیم می‌کند.',
            'فاصله خالی بین عناصر inline-block در HTML به‌صورت یک فاصله متنی دیده می‌شود؛ این موضوع گاهی باعث فاصله ناخواسته بین کارت‌ها می‌شود.',
            'display: none عنصر را کاملاً از صفحه و از دسترس صفحه‌خوان خارج می‌کند، اما visibility: hidden فضا را نگه می‌دارد و فقط آن را نامرئی می‌کند.',
            'در چیدمان‌های مدرن، برای کنار هم قرار دادن کارت‌ها یا دکمه‌ها Flexbox و Grid انتخاب بهتری از inline-block هستند.'
        ],
        table: {
            headers: ['display', 'در یک خط؟', 'width/height؟', 'فضا در جریان'],
            rows: [
                ['block', 'خیر', 'بله', 'کل خط'],
                ['inline', 'بله', 'خیر', 'فقط محتوا'],
                ['inline-block', 'بله', 'بله', 'ابعاد خودش'],
                ['none', 'خیر', 'خیر', 'حذف می‌شود']
            ]
        },
        code: {
            caption: 'دکمه و کارت inline-block همراه با تراز عمودی',
            lang: 'css',
            source: `.tag {
    display: inline-block;
    padding: 4px 12px;
    border-radius: 999px;
    background-color: #e0f2fe;
    color: #0369a1;
    vertical-align: middle;
}

.btn-group {
    display: flex;
    gap: 8px;
}

.btn {
    display: inline-block;
    padding: 10px 18px;
    border: none;
    border-radius: 8px;
    background-color: #2563eb;
    color: #ffffff;
    text-decoration: none;
    vertical-align: middle;
}

.icon-box {
    display: inline-block;
    width: 40px;
    height: 40px;
    line-height: 40px;
    text-align: center;
    border-radius: 10px;
    background-color: #f1f5f9;
}

.hidden {
    visibility: hidden;
}

.removed {
    display: none;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<span class="tag">CSS</span>
<span class="tag">Layout</span>

<div class="btn-group">
    <a class="btn" href="/save">ذخیره</a>
    <button class="btn" type="button">انصراف</button>
</div>

<span class="icon-box" aria-hidden="true">★</span>`
        },
        tip: 'اگر بین چند عنصر inline-block فضای ناخواسته می‌بینید، علت احتمالاً فاصله یا خط جدید در HTML است؛ با Flexbox و gap این مشکل به‌طور کامل حل می‌شود.'
    },
    {
        id: 'css-align',
        num: '29',
        title: 'CSS Align',
        group: 'CSS Layout',
        summary: 'ترازبندی عناصر در محور افقی و عمودی یکی از پرتکرارترین کارهای طراحی است. بسته به اینکه عنصر بلوکی، متنی یا آیتم یک چیدمان باشد، روش مناسب متفاوت است: margin خودکار، text-align، Flexbox، Grid یا position.',
        points: [
            'برای وسط‌چین کردن افقی یک بلوک با عرض مشخص، margin-inline: auto روی همان عنصر کافی است؛ عنصر باید عرض کمتر از والد داشته باشد.',
            'text-align: center برای محتوای درون‌خطی مثل متن، لینک و تصویر داخل بلوک کار می‌کند و روی خود بلوک اثری ندارد.',
            'در Flexbox با justify-content تراز محور اصلی، align-items تراز محور عمود و place-items خلاصه‌نویس هر دو است.',
            'در Grid با place-items: center می‌توان یک عنصر را در هر دو محور وسط‌چین کرد؛ روی والد display: grid و place-items: center قرار دهید.',
            'برای وسط‌چین کردن مطلق بدون وابستگی به ابعاد فرزند، ترکیب position: absolute با inset: 0 و margin: auto یا transform: translate(-50%, -50%) کار می‌کند.'
        ],
        table: {
            headers: ['هدف', 'روش مدرن', 'نکته'],
            rows: [
                ['وسط افقی بلوک', 'margin-inline: auto', 'نیاز به عرض مشخص'],
                ['وسط متن', 'text-align: center', 'فقط محتوای درون‌خطی'],
                ['وسط در هر دو محور', 'display: grid; place-items: center', 'روی والد'],
                ['تراز آیتم‌های Flex', 'justify-content / align-items', 'کنترل کامل محورها'],
                ['وسط مطلق', 'position: absolute; inset: 0; margin: auto', 'نیاز به ابعاد مشخص']
            ]
        },
        code: {
            caption: 'روش‌های رایج وسط‌چین کردن',
            lang: 'css',
            source: `.box {
    width: min(100% - 32px, 420px);
    margin-inline: auto;
}

.center-text {
    text-align: center;
}

.center-screen {
    min-height: 100vh;
    display: grid;
    place-items: center;
}

.flex-center {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.absolute-center {
    position: absolute;
    inset: 0;
    width: 200px;
    height: 80px;
    margin: auto;
    display: grid;
    place-items: center;
    background-color: #ffffff;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<div class="center-screen">
    <section class="box center-text">
        <h1>خوش آمدید</h1>
        <p>این کارت در وسط صفحه قرار دارد.</p>
    </section>
</div>`
        },
        tip: 'در چیدمان راست‌به‌چپ، برای وسط‌چین کردن افقی از margin-inline: auto استفاده کنید تا کد شما مستقل از جهت نوشتار درست کار کند.'
    },
    {
        id: 'css-combinators',
        num: '30',
        title: 'CSS Combinators',
        group: 'CSS Layout',
        summary: 'ترکیب‌کننده‌ها (Combinators) رابطه بین انتخابگرها را مشخص می‌کنند و به شما اجازه می‌دهند عناصر را بر اساس جایگاهشان در ساختار HTML انتخاب کنید. با این ابزار می‌توان بدون افزودن کلاس زیاد، استایل‌های دقیق‌تری نوشت.',
        points: [
            'ترکیب‌کننده نسل (فاصله) همه عناصر داخل یک عنصر را در هر عمقی انتخاب می‌کند: article p',
            'ترکیب‌کننده فرزند (>) فقط فرزندان مستقیم را هدف می‌گیرد: nav > ul > li',
            'ترکیب‌کننده خواهر مجاور (+) اولین عنصر بعدی در همان سطح را انتخاب می‌کند: h2 + p',
            'ترکیب‌کننده خواهر عمومی (~) همه خواهرهای بعدی را انتخاب می‌کند: h2 ~ p',
            'برای جلوگیری از پیچیدگی و specificity بالا، ترکیب‌کننده‌ها را کم‌عمق نگه دارید و وقتی ساختار معنایی روشن است از کلاس‌ها استفاده کنید.'
        ],
        table: {
            headers: ['ترکیب‌کننده', 'نماد', 'انتخاب می‌کند'],
            rows: [
                ['نسل', 'A B', 'همه Bهای داخل A'],
                ['فرزند', 'A > B', 'فقط Bهای مستقیم A'],
                ['خواهر مجاور', 'A + B', 'B بلافاصله بعد از A'],
                ['خواهر عمومی', 'A ~ B', 'همه Bهای بعد از A']
            ]
        },
        code: {
            caption: 'انتخاب عناصر با ترکیب‌کننده‌های مختلف',
            lang: 'css',
            source: `/* همه لینک‌های داخل منو */
nav a {
    text-decoration: none;
    color: #1f2937;
}

/* فقط آیتم‌های مستقیم لیست اصلی */
.menu > li {
    display: inline-block;
    padding: 8px 12px;
}

/* پاراگرافی که بلافاصله بعد از عنوان می‌آید */
h2 + p {
    margin-top: 0;
    color: #475569;
}

/* همه پاراگراف‌های هم‌سطح بعد از عنوان */
h2 ~ p {
    line-height: 1.9;
}

/* برچسب ورودی داخل فرم */
.form-group > label {
    display: block;
    margin-bottom: 6px;
    font-weight: 600;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<nav>
    <ul class="menu">
        <li><a href="/">خانه</a></li>
        <li><a href="/blog">وبلاگ</a></li>
    </ul>
</nav>

<h2>عنوان بخش</h2>
<p>پاراگراف اول که رنگ متفاوتی دارد.</p>
<p>پاراگراف دوم با فاصله خط مناسب.</p>`
        },
        tip: 'ترکیب‌کننده‌ها قدرت زیادی دارند اما انتخابگرهای طولانی و تودرتو باعث افزایش specificity و شکنندگی استایل می‌شوند؛ تا حد ممکن انتخابگر را کوتاه و واضح نگه دارید.'
    }
);
