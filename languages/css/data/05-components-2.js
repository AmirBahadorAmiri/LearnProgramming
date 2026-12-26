COURSE_LESSONS.push(
    {
        id: 'css-image-sprites',
        num: '37',
        title: 'CSS Image Sprites',
        group: 'CSS Components',
        summary: 'Image Sprite تکنیکی است که چند تصویر کوچک را در یک فایل تصویری بزرگ‌تر کنار هم می‌چیند و با background-position بخش موردنیاز را نمایش می‌دهد. این کار تعداد درخواست‌های شبکه را کم می‌کند و برای مجموعه آیکون‌ها و حالت‌های hover مفید است.',
        points: [
            'همه تصاویر در یک فایل sprite قرار می‌گیرند و هر آیکون با background-image مشترک و background-position متفاوت نمایش داده می‌شود.',
            'اندازه آیکون را با width و height ثابت تعیین کنید تا بخش‌های اضافی تصویر دیده نشون.',
            'برای حالت hover کافی است background-position را به مختصات تصویر دوم تغییر دهید؛ بدون بارگذاری فایل جدید.',
            'مزیت اصلی کاهش تعداد درخواست‌های HTTP است؛ در HTTP/2 و با آیکون‌های SVG، بخشی از این مزیت کم‌رنگ شده و نگهداری sprite سنتی سخت‌تر است.',
            'امروزه برای آیکون‌ها معمولاً SVG Sprite یا فونت‌آیکون بهتر است، چون در بزرگ‌نمایی کیفیت بهتری دارد و تغییر رنگ آن با CSS ساده‌تر است.'
        ],
        table: {
            headers: ['روش', 'مزیت', 'محدودیت'],
            rows: [
                ['PNG Sprite', 'کاهش درخواست‌ها', 'کیفیت در بزرگ‌نمایی کم می‌شود'],
                ['SVG Sprite', 'مقیاس‌پذیر و رنگ‌پذیر', 'نیاز به ساختار symbol'],
                ['Font Icon', 'کنترل با color و font-size', 'دسترس‌پذیری و بارگذاری فونت'],
                ['SVG Inline', 'کنترل کامل و کیفیت بالا', 'حجم HTML بیشتر می‌شود']
            ]
        },
        code: {
            caption: 'نمایش چند آیکون از یک sprite و تغییر حالت hover',
            lang: 'css',
            source: `.sprite {
    display: inline-block;
    width: 32px;
    height: 32px;
    background-image: url("../images/icons-sprite.png");
    background-repeat: no-repeat;
}

.icon-home {
    background-position: 0 0;
}

.icon-search {
    background-position: -32px 0;
}

.icon-user {
    background-position: -64px 0;
}

.sprite-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 14px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background-color: #ffffff;
    cursor: pointer;
}

.sprite-btn:hover .icon-home {
    background-position: 0 -32px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<span class="sprite icon-home" aria-hidden="true"></span>
<span class="sprite icon-search" aria-hidden="true"></span>

<button class="sprite-btn" type="button">
    <span class="sprite icon-home" aria-hidden="true"></span>
    خانه
</button>`
        },
        tip: 'مختصات منفی background-position به این معنی است که تصویر به سمت بالا یا چپ جابه‌جا می‌شود؛ برای محاسبه دقیق مختصات، ابعاد هر آیکون و فاصله‌ها را در فایل sprite ثابت نگه دارید.'
    },
    {
        id: 'css-attr-selectors',
        num: '38',
        title: 'CSS Attr Selectors',
        group: 'CSS Components',
        summary: 'انتخابگرهای صفت (Attribute Selectors) عناصر را بر اساس وجود یا مقدار یک صفت انتخاب می‌کنند. این انتخابگرها برای استایل‌دهی فرم‌ها، لینک‌های خارجی، وضعیت عناصر و داده‌های ساختاری بدون افزودن کلاس زیاد کاربرد دارند.',
        points: [
            '[attr] هر عنصری را که آن صفت را دارد انتخاب می‌کند؛ مثل [disabled] برای همه عناصر غیرفعال.',
            '[attr="value"] مقدار دقیق را می‌گیرد و [attr~="value"] عناصری را انتخاب می‌کند که آن مقدار یکی از کلمات جداشده با فاصله باشد.',
            '[attr^="value"] شروع مقدار، [attr$="value"] پایان مقدار و [attr*="value"] وجود آن در هر جای مقدار را بررسی می‌کند.',
            '[attr|="value"] وقتی به کار می‌رود که مقدار دقیقاً برابر باشد یا با value و خط تیره شروع شود؛ مناسب زبان‌ها مثل lang="fa-IR".',
            'با افزودن پرچم i در انتهای انتخابگر مثل [type="email" i] مقایسه به بزرگی و کوچکی حروف حساس نخواهد بود.'
        ],
        table: {
            headers: ['انتخابگر', 'معنا', 'نمونه'],
            rows: [
                ['[disabled]', 'وجود صفت', 'input[disabled]'],
                ['[type="email"]', 'برابری دقیق', 'input[type="email"]'],
                ['[class~="card"]', 'یکی از کلمات', '[class~="card"]'],
                ['[lang|="fa"]', 'برابر یا با خط تیره', '[lang|="fa"]'],
                ['[href^="https"]', 'شروع با', 'a[href^="https"]'],
                ['[href$=".pdf"]', 'پایان با', 'a[href$=".pdf"]'],
                ['[title*="CSS"]', 'شامل بودن', '[title*="CSS"]'],
                ['[type="text" i]', 'بدون حساسیت به بزرگی و کوچکی', 'input[type="email" i]']
            ]
        },
        code: {
            caption: 'استایل‌دهی لینک‌ها و ورودی‌ها با صفت‌ها',
            lang: 'css',
            source: `a[href^="https"]::after {
    content: " ↗";
    font-size: 0.8em;
}

a[href$=".pdf"]::before {
    content: "PDF ";
    padding: 2px 6px;
    border-radius: 4px;
    background-color: #fee2e2;
    color: #b91c1c;
    font-size: 0.75em;
}

a[target="_blank"] {
    font-weight: 600;
}

input[type="text"],
input[type="email"],
input[type="password"] {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
}

input[type="checkbox"],
input[type="radio"] {
    accent-color: #2563eb;
}

input[disabled] {
    background-color: #f1f5f9;
    cursor: not-allowed;
}

[lang|="fa"] {
    direction: rtl;
    text-align: start;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<a href="https://example.com" target="_blank">سایت بیرونی</a>
<a href="/files/guide.pdf">راهنمای PDF</a>

<form>
    <input type="email" placeholder="ایمیل">
    <input type="password" placeholder="رمز عبور">
    <input type="text" disabled value="قابل ویرایش نیست">
    <label><input type="checkbox" checked> مرا به خاطر بسپار</label>
</form>`
        },
        tip: 'انتخابگرهای صفت قدرت زیادی دارند، اما اگر مقدار صفت‌ها در آینده تغییر کند استایل‌ها وابسته به داده می‌شوند؛ برای وضعیت‌های منطقی مهم، کلاس یا شبه‌کلاس مناسب‌تر است.'
    },
    {
        id: 'css-forms',
        num: '39',
        title: 'CSS Forms',
        group: 'CSS Components',
        summary: 'فرم‌ها نقطه تعامل کاربر با سایت هستند و ظاهر پیش‌فرض آن‌ها بین مرورگرها متفاوت است. با CSS می‌توان ورودی‌ها، برچسب‌ها، انتخاب‌گرها و دکمه‌ها را یکدست، خوانا و دسترس‌پذیر کرد.',
        points: [
            'ورودی‌ها به‌صورت پیش‌فرض فونت و box-sizing یکسانی ندارند؛ با font: inherit و box-sizing: border-box ظاهر آن‌ها را هماهنگ کنید.',
            'هر ورودی باید label مرتبط داشته باشد؛ label را block و با فاصله مناسب نمایش دهید تا فرم خواناتر شود.',
            'برای حالت فوکوس از :focus-visible با outline واضح استفاده کنید و آن را حذف نکنید؛ کاربر کیبورد باید بداند کجا قرار دارد.',
            'شبه‌کلاس‌های :valid، :invalid، :disabled و :placeholder-shown می‌توانند بازخورد بصری بدون جاوااسکریپت بدهند، اما پیام خطا را هم به‌صورت متنی ارائه دهید.',
            'برای چک‌باکس و رادیو ساده‌ترین راه مدرن، accent-color است؛ برای کنترل کامل‌تر می‌توانید ظاهر پیش‌فرض را با appearance: none بازنویسی کنید.'
        ],
        table: {
            headers: ['بخش فرم', 'نکته استایل', 'دسترس‌پذیری'],
            rows: [
                ['label', 'block، font-weight، فاصله', 'for برابر id ورودی'],
                ['input / textarea', 'padding، border، border-radius', 'placeholder جای label را نمی‌گیرد'],
                ['focus', 'outline واضح با offset', 'هرگز حذف نشود'],
                ['خطا', 'border قرمز و پیام متنی', 'فقط رنگ کافی نیست'],
                ['دکمه', 'padding کافی و cursor pointer', 'نوع button / submit مشخص']
            ]
        },
        code: {
            caption: 'فرم یکدست با حالت فوکوس و چیدمان شبکه‌ای',
            lang: 'css',
            source: `.form {
    display: grid;
    gap: 16px;
    max-width: 480px;
    margin-inline: auto;
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 14px;
    background-color: #ffffff;
}

.field {
    display: grid;
    gap: 6px;
}

.field label {
    font-weight: 600;
    color: #1f2937;
}

.field input,
.field select,
.field textarea {
    width: 100%;
    padding: 11px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    background-color: #ffffff;
    color: #0f172a;
    font: inherit;
    box-sizing: border-box;
}

.field textarea {
    min-height: 110px;
    resize: vertical;
}

.field input:focus-visible,
.field select:focus-visible,
.field textarea:focus-visible {
    outline: 3px solid #bfdbfe;
    outline-offset: 1px;
    border-color: #2563eb;
}

.field input:user-invalid {
    border-color: #ef4444;
}

.field input::placeholder {
    color: #94a3b8;
}

.submit-btn {
    padding: 12px 20px;
    border: none;
    border-radius: 10px;
    background-color: #2563eb;
    color: #ffffff;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
}

.submit-btn:hover {
    background-color: #1d4ed8;
}

.submit-btn:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 2px;
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<form class="form">
    <div class="field">
        <label for="name">نام و نام خانوادگی</label>
        <input id="name" name="name" type="text" placeholder="مثلاً سارا احمدی" required>
    </div>
    <div class="field">
        <label for="email">ایمیل</label>
        <input id="email" name="email" type="email" placeholder="name@example.com" required>
    </div>
    <div class="field">
        <label for="message">پیام</label>
        <textarea id="message" name="message"></textarea>
    </div>
    <button class="submit-btn" type="submit">ارسال</button>
</form>`
        },
        tip: 'برای دکمه‌ها و ورودی‌ها حتماً font: inherit قرار دهید؛ در غیر این صورت مرورگر فونت پیش‌فرض خودش را اعمال می‌کند و ظاهر فرم با بقیه صفحه ناهماهنگ می‌شود.'
    },
    {
        id: 'css-project-7',
        num: '39.1',
        title: 'CSS Project VII',
        group: 'CSS Components',
        summary: 'در این پروژه یک صفحه فرود محصول می‌سازیم که نوار ناوبری، بخش معرفی، فهرست ویژگی‌ها، جدول مقایسه و فرم سفارش را با هم ترکیب می‌کند. هدف تمرین استایل‌دهی یکپارچه کامپوننت‌ها و حفظ خوانایی در صفحه‌های کوچک است.',
        points: [
            'نوار ناوبری را با Flexbox بسازید، لینک‌ها را دارای سطح کلیک کافی قرار دهید و در موبایل با flex-wrap چیدمان را حفظ کنید.',
            'بخش معرفی را با Grid دوستونه در دسکتاپ و یک‌ستونه در موبایل طراحی کنید و برای تصویر از aspect-ratio و object-fit استفاده کنید.',
            'فرم سفارش را با label مرتبط، فاصله کافی، حالت focus-visible واضح و دکمه اصلی تمام‌عرض در موبایل استایل دهید.',
            'برای فهرست ویژگی‌ها از list-style: none و نشانگر سفارشی استفاده کنید و آیکون‌های تزئینی را از صفحه‌خوان پنهان کنید.',
            'جدول مقایسه را در wrapper با overflow-x: auto قرار دهید و جدول را فقط برای داده مقایسه‌ای به کار ببرید؛ در نهایت صفحه را در عرض‌های ۳۲۰ تا ۱۴۴۰ پیکسل تست کنید.'
        ],
        code: {
            caption: 'استایل صفحه فرود محصول',
            lang: 'css',
            source: `*, *::before, *::after {
    box-sizing: border-box;
}

body {
    margin: 0;
    font-family: Tahoma, sans-serif;
    line-height: 1.8;
    color: #1f2937;
    background-color: #f8fafc;
}

.container {
    width: min(100% - 32px, 1080px);
    margin-inline: auto;
}

.site-header {
    background-color: #ffffff;
    border-bottom: 1px solid #e2e8f0;
}

.nav {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding-block: 12px;
}

.nav ul {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin: 0;
    padding: 0;
    list-style: none;
}

.nav a {
    display: block;
    padding: 10px 14px;
    border-radius: 8px;
    color: #334155;
    text-decoration: none;
}

.nav a:hover {
    background-color: #f1f5f9;
}

.hero {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 32px;
    align-items: center;
    padding-block: 56px;
}

.hero h1 {
    font-size: clamp(2rem, 4vw, 3rem);
    line-height: 1.25;
    margin: 0 0 12px;
}

.hero img {
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 18px;
    box-shadow: 0 18px 40px rgb(15 23 42 / 15%);
}

.features {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 8px;
}

.features li {
    display: flex;
    align-items: center;
    gap: 10px;
}

.features li::before {
    content: "✓";
    color: #16a34a;
    font-weight: 700;
}

.order {
    max-width: 480px;
    padding: 24px;
    border: 1px solid #e2e8f0;
    border-radius: 16px;
    background-color: #ffffff;
}

.field {
    display: grid;
    gap: 6px;
    margin-bottom: 14px;
}

.field input,
.field select {
    width: 100%;
    padding: 11px 12px;
    border: 1px solid #cbd5e1;
    border-radius: 8px;
    font: inherit;
}

.field input:focus-visible,
.field select:focus-visible {
    outline: 3px solid #93c5fd;
    outline-offset: 1px;
    border-color: #2563eb;
}

.submit {
    width: 100%;
    min-height: 46px;
    border: none;
    border-radius: 10px;
    background-color: #2563eb;
    color: #ffffff;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
}

.submit:hover {
    background-color: #1d4ed8;
}

@media (max-width: 720px) {
    .hero {
        grid-template-columns: 1fr;
        padding-block: 32px;
    }

    .nav {
        align-items: flex-start;
    }
}`
        },
        extra: {
            caption: 'ساختار HTML',
            lang: 'html',
            source: `<header class="site-header">
    <div class="container nav">
        <strong>دوره‌ساز</strong>
        <nav aria-label="ناوبری اصلی">
            <ul>
                <li><a href="#features">ویژگی‌ها</a></li>
                <li><a href="#order">سفارش</a></li>
            </ul>
        </nav>
    </div>
</header>

<main class="container">
    <section class="hero">
        <div>
            <h1>صفحه فرود ساده برای محصول شما</h1>
            <ul class="features" id="features">
                <li>طراحی واکنش‌گرا</li>
                <li>دسترس‌پذیر با کیبورد</li>
                <li>کد CSS قابل نگهداری</li>
            </ul>
        </div>
        <img src="product.jpg" alt="نمای محصول">
    </section>

    <section class="order" id="order">
        <h2>ثبت سفارش</h2>
        <form>
            <div class="field">
                <label for="name">نام</label>
                <input id="name" name="name" type="text" required>
            </div>
            <div class="field">
                <label for="plan">پلن</label>
                <select id="plan" name="plan">
                    <option>پایه</option>
                    <option>حرفه‌ای</option>
                </select>
            </div>
            <button class="submit" type="submit">ثبت سفارش</button>
        </form>
    </section>
</main>`
        },
        tip: 'قبل از تکمیل پروژه، متن‌ها را با بزرگ‌نمایی ۲۰۰ درصد و کیبورد تست کنید؛ اگر فقط با رنگ وضعیت‌ها را نشان می‌دهید یا دکمه‌ها خیلی کوچک‌اند، تجربه کاربری برای بخشی از کاربران ناقص می‌شود.'
    }
);
