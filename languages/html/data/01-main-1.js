COURSE_LESSONS.push(
    {
        id: 'html-introduction',
        num: '1',
        title: 'HTML Introduction',
        group: 'Main HTML',
        summary: 'HTML یا HyperText Markup Language زبان استاندارد نشانه‌گذاری صفحات وب است. HTML ساختار و معنای محتوا را تعیین می‌کند، در حالی که CSS ظاهر و JavaScript رفتار صفحه را کنترل می‌کنند.',
        points: [
            'HTML یک زبان برنامه‌نویسی نیست؛ زبان نشانه‌گذاری است و از تگ‌ها برای توصیف ساختار محتوا استفاده می‌کند.',
            'هر سند HTML از عناصر تودرتو تشکیل می‌شود که مرورگر آن‌ها را می‌خواند و درخت DOM را می‌سازد.',
            'HTML ساختار، CSS استایل و JavaScript تعامل صفحه را بر عهده دارد.',
            'HTML یک Living Standard است و توسط WHATWG نگهداری می‌شود.'
        ],
        code: {
            caption: 'اولین صفحه HTML',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>اولین صفحه من</title>
</head>
<body>
    <h1>سلام دنیا!</h1>
    <p>این اولین صفحه HTML من است.</p>
</body>
</html>`
        },
        tip: 'برای دیدن خروجی کافی است فایل را با پسوند .html ذخیره کنید و در مرورگر باز کنید.'
    },
    {
        id: 'html-editors',
        num: '2',
        title: 'HTML Editors',
        group: 'Main HTML',
        summary: 'برای نوشتن HTML به یک ویرایشگر متن نیاز دارید. ویرایشگرهای حرفه‌ای امکاناتی مثل رنگ‌آمیزی سینتکس، تکمیل خودکار و پیش‌نمایش زنده ارائه می‌دهند.',
        points: [
            'ویرایشگرهای سبک مثل Notepad یا TextEdit برای شروع کافی هستند، اما برای پروژه واقعی از VS Code، Sublime Text یا JetBrains استفاده کنید.',
            'افزونه Live Server در VS Code صفحه را با هر تغییر به‌صورت خودکار در مرورگر رفرش می‌کند.',
            'پسوند فایل باید .html یا .htm باشد و فایل را با انکودینگ UTF-8 ذخیره کنید.'
        ],
        steps: [
            'یک پوشه برای پروژه بسازید.',
            'فایل index.html را در آن ایجاد کنید.',
            'کد HTML را بنویسید و ذخیره کنید.',
            'فایل را در مرورگر باز کنید یا از Live Server استفاده کنید.'
        ],
        table: {
            headers: ['ویرایشگر', 'ویژگی شاخص'],
            rows: [
                ['VS Code', 'رایگان، محبوب، افزونه‌های فراوان و Live Server'],
                ['Sublime Text', 'سبک و سریع با یادگیری آسان'],
                ['Notepad++', 'سبک برای ویندوز'],
                ['CodePen / JSFiddle', 'ویرایشگر آنلاین برای آزمایش سریع کد']
            ]
        },
        code: {
            caption: 'اولین فایل index.html',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>اولین صفحه من</title>
</head>
<body>
    <h1>سلام دنیا!</h1>
    <p>اولین صفحه HTML من در ویرایشگر ساخته شد.</p>
</body>
</html>`
        }
    },
    {
        id: 'html-basic',
        num: '3',
        title: 'HTML Basic',
        group: 'Main HTML',
        summary: 'هر سند HTML یک ساختار پایه دارد: اعلان doctype، عنصر html، بخش head برای اطلاعات صفحه و بخش body برای محتوای قابل مشاهده.',
        points: [
            '<!DOCTYPE html> نوع سند را HTML5 اعلام می‌کند و باید اولین خط فایل باشد.',
            '<html> عنصر ریشه است و صفت lang زبان محتوا را مشخص می‌کند.',
            '<head> اطلاعاتی مثل عنوان، انکودینگ و فایل‌های استایل را نگه می‌دارد.',
            '<body> تمام محتوای قابل مشاهده مثل متن، تصویر، لینک و فرم را در بر می‌گیرد.'
        ],
        code: {
            caption: 'نمونه مینیمال صفحه',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>صفحه پایه</title>
</head>
<body>
    <h1>عنوان اصلی</h1>
    <p>یک پاراگراف متنی.</p>
    <a href="https://example.com">یک لینک</a>
    <img src="image.jpg" alt="توضیح تصویر">
</body>
</html>`
        }
    },
    {
        id: 'html-elements',
        num: '4',
        title: 'HTML Elements',
        group: 'Main HTML',
        summary: 'عنصر HTML از تگ شروع، محتوا و تگ پایان تشکیل می‌شود. برخی عناصر خالی هستند و محتوا یا تگ پایانی ندارند.',
        points: [
            'ساختار کلی: <tagname>محتوا</tagname>؛ تگ پایانی اسلش دارد.',
            'عناصر می‌توانند تودرتو باشند، اما باید به‌درستی بسته شوند.',
            'عناصر خالی (Void) مثل br، hr، img، input، meta و link تگ پایانی ندارند.',
            'نام تگ‌ها به بزرگی و کوچکی حروف حساس نیست، اما نوشتن با حروف کوچک توصیه می‌شود.'
        ],
        table: {
            headers: ['نوع عنصر', 'نمونه', 'توضیح'],
            rows: [
                ['عنصر معمولی', '<p>متن</p>', 'تگ شروع + محتوا + تگ پایان'],
                ['عنصر تودرتو', '<div><p>متن</p></div>', 'عنصری درون عنصر دیگر'],
                ['عنصر خالی', '<br>', 'بدون محتوا و تگ پایانی'],
                ['عنصر ریشه', '<html>', 'والد همه عناصر صفحه']
            ]
        },
        code: {
            caption: 'مثال عناصر تودرتو و خالی',
            lang: 'html',
            source: `<p>این یک <strong>متن مهم</strong> است.</p>
<p>خط اول<br>خط دوم</p>
<hr>
<img src="photo.jpg" alt="عکس نمونه">`
        }
    },
    {
        id: 'html-attributes',
        num: '5',
        title: 'HTML Attributes',
        group: 'Main HTML',
        summary: 'صفت‌ها (Attributes) اطلاعات اضافی درباره عناصر HTML ارائه می‌دهند و همیشه در تگ شروع می‌آیند.',
        points: [
            'ساختار صفت به شکل name="value" است و مقدار آن معمولاً در کوتیشن دوگانه قرار می‌گیرد.',
            'هر عنصر می‌تواند چند صفت داشته باشد، اما نام صفت‌ها نباید تکراری باشد.',
            'lang زبان، href آدرس لینک، src منبع تصویر و alt متن جایگزین تصویر را مشخص می‌کنند.',
            'صفت‌های بولی مثل disabled، required و hidden فقط با وجود نام فعال می‌شوند.'
        ],
        code: {
            caption: 'استفاده از صفت‌ها',
            lang: 'html',
            source: `<p lang="en" dir="ltr">This text is left-to-right</p>
<a href="https://example.com" target="_blank" rel="noopener noreferrer" title="سایت نمونه">لینک</a>
<img src="logo.png" alt="لوگوی سایت" width="120" height="40">
<input type="text" placeholder="نام خود را بنویسید" aria-label="نام" required>
<button type="button" disabled>غیرفعال</button>`
        }
    },
    {
        id: 'html-headings',
        num: '6',
        title: 'HTML Headings',
        group: 'Main HTML',
        summary: 'تگ‌های h1 تا h6 شش سطح تیتر را تعریف می‌کنند و به ساختار و سلسله‌مراتب محتوا معنا می‌دهند.',
        points: [
            'h1 مهم‌ترین تیتر و h6 کم‌اهمیت‌ترین آن است؛ از روی ظاهر، سطح اهمیت را انتخاب نکنید.',
            'هر صفحه بهتر است یک h1 داشته باشد و سطوح بعدی را به ترتیب به کار ببرید.',
            'موتورهای جستجو و صفحه‌خوان‌ها از تیترها برای درک ساختار صفحه استفاده می‌کنند.',
            'اندازه و ظاهر تیترها را باید با CSS کنترل کرد، نه با رفتن به سراغ تگ بزرگ‌تر.'
        ],
        code: {
            caption: 'سلسله‌مراتب تیترها',
            lang: 'html',
            source: `<h1>راهنمای جامع وب</h1>
<h2>فصل اول: HTML</h2>
<h3>ساختار سند</h3>
<h4>اعلان DOCTYPE</h4>
<h5>نکته‌های تکمیلی</h5>
<h6>جزئیات کم‌اهمیت‌تر</h6>`
        }
    },
    {
        id: 'html-paragraphs',
        num: '7',
        title: 'HTML Paragraphs',
        group: 'Main HTML',
        summary: 'تگ p برای تعریف پاراگراف استفاده می‌شود. مرورگر فاصله‌های اضافی، خطوط خالی و شکست خط در کد را نادیده می‌گیرد.',
        points: [
            'مرورگر قبل و بعد از هر پاراگراف فاصله عمودی می‌افزاید.',
            '<br> شکست خط اجباری ایجاد می‌کند و <hr> یک خط جداکننده است.',
            '<pre> متن را با فاصله‌ها و شکست خط دقیقاً همان‌طور که نوشته شده نمایش می‌دهد.',
            'برای ایجاد پاراگراف جدید از p استفاده کنید و از br پشت‌سرهم برای فاصله‌دهی استفاده نکنید.'
        ],
        code: {
            caption: 'پاراگراف، شکست خط و متن پیش‌قالب‌بندی‌شده',
            lang: 'html',
            source: `<p>این پاراگراف اول است.</p>
<p>این پاراگراف دوم است و<br>اینجا شکست خط داریم.</p>
<hr>
<pre>
این متن
    دقیقاً با                فاصله‌ها
نمایش داده می‌شود.
</pre>`
        }
    },
    {
        id: 'html-styles',
        num: '8',
        title: 'HTML Styles',
        group: 'Main HTML',
        summary: 'با صفت style می‌توان استایل‌های ساده CSS را مستقیماً به یک عنصر اعمال کرد. این روش برای استایل‌های کوچک و آزمایشی مناسب است، اما برای پروژه‌ها CSS جداگانه بهتر است.',
        points: [
            'ساختار: style="property: value;" و می‌توان چند ویژگی را با سمی‌کالن جدا کرد.',
            'ویژگی‌های رایج: color، background-color، font-size، text-align و border.',
            'استایل درون‌خطی اولویت بالایی دارد و کد HTML را شلوغ می‌کند؛ برای نگهداری بهتر از کلاس‌ها استفاده کنید.'
        ],
        code: {
            caption: 'استایل درون‌خطی',
            lang: 'html',
            source: `<p style="color: #047857; font-size: 18px;">متن سبز بزرگ‌تر</p>
<div style="background-color: #f1f5f9; padding: 16px; border-radius: 8px;">
    یک کادر با پس‌زمینه روشن
</div>
<h2 style="text-align: center; color: navy;">تیتر وسط‌چین</h2>`
        }
    },
    {
        id: 'html-project-1',
        num: '9',
        title: 'HTML Project I',
        group: 'Main HTML',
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
    <title>معرفی شخصی</title>
</head>
<body style="font-family: Tahoma, sans-serif; max-width: 600px; margin: 40px auto;">
    <h1>سلام، من سارا هستم</h1>
    <img src="avatar.jpg" alt="تصویر پروفایل سارا" width="120"
         style="border-radius: 50%;">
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
        id: 'html-formatting',
        num: '10',
        title: 'HTML Formatting',
        group: 'Main HTML',
        summary: 'عناصر قالب‌بندی متن به محتوا معنای معنایی یا ظاهری می‌دهند؛ از strong، em، mark، small، del و ins برای انتقال درست مفهوم استفاده کنید.',
        points: [
            'strong اهمیت و em تاکید را نشان می‌دهند و بار معنایی (semantic) دارند؛ b و i فقط ظاهری هستند.',
            'mark متن را هایلایت می‌کند، small متن جانبی و del حذف‌شده و ins اضافه‌شده را نشان می‌دهد.',
            'sub و sup برای زیرنویس و بالانویس مثل H₂O و x² کاربرد دارند.',
            'u متن را زیرخط‌دار می‌کند، اما چون با لینک اشتباه می‌شود کمتر استفاده می‌شود.'
        ],
        code: {
            caption: 'نمونه عناصر فرمت‌بندی',
            lang: 'html',
            source: `<p><strong>هشدار:</strong> این بخش <em>بسیار مهم</em> است.</p>
<p>قیمت قبلی: <del>500,000</del> تومان — قیمت جدید: <ins>420,000</ins> تومان</p>
<p>این جمله را <mark>هایلایت</mark> کنید.</p>
<p>فرمول آب: H<sub>2</sub>O و توان: x<sup>2</sup></p>
<p><small>این متن ریز است.</small> <abbr title="HyperText Markup Language">HTML</abbr></p>`
        }
    },
    {
        id: 'html-quotations',
        num: '11',
        title: 'HTML Quotations',
        group: 'Main HTML',
        summary: 'برای نمایش نقل‌قول‌ها و ارجاع به منابع از عناصر معنایی blockquote، q، cite، abbr، address و bdo استفاده می‌شود.',
        points: [
            'blockquote برای نقل‌قول بلند و چندخطی است و مرورگر آن را با تورفتگی نمایش می‌دهد.',
            'q برای نقل‌قول کوتاه درون‌متنی است و معمولاً کوتیشن اضافه می‌کند.',
            'cite عنوان اثر مرجع، abbr اختصار و address اطلاعات تماس را مشخص می‌کند.',
            'صفت cite در نقل‌قول آدرس منبع را نگه می‌دارد.'
        ],
        code: {
            caption: 'نقل‌قول و ارجاع',
            lang: 'html',
            source: `<blockquote cite="https://example.com/quote">
    دانش قدرت است و هیچ چیز به اندازه یادگیری پایدار نیست.
</blockquote>

<p>استیو جابز گفت: <q>نوآوری مرز بین رهبر و پیرو را مشخص می‌کند.</q></p>
<p>کتاب <cite>Clean Code</cite> نوشته رابرت مارتین است.</p>
<p><abbr title="World Wide Web Consortium">W3C</abbr> معیارهای CSS و ARIA را توسعه می‌دهد.</p>
<address>تهران، خیابان آزادی — info@example.com</address>
<p>جهت اجباری: <bdo dir="rtl">This text is forced right-to-left</bdo></p>`
        }
    },
    {
        id: 'html-comments',
        num: '12',
        title: 'HTML Comments',
        group: 'Main HTML',
        summary: 'کامنت‌ها توضیحات غیرقابل‌نمایش در کد هستند که برای مستندسازی و یادداشت‌گذاری برای خود یا هم‌تیمی‌ها استفاده می‌شوند.',
        points: [
            'ساختار کامنت: <!-- متن کامنت --> و در خروجی مرورگر نمایش داده نمی‌شود.',
            'کامنت‌ها در کد منبع صفحه قابل مشاهده‌اند؛ هرگز اطلاعات حساس را در آن‌ها ننویسید.',
            'از کامنت تودرتو استفاده نکنید، چون HTML پشتیبانی نمی‌کند.',
            'برای مخفی‌کردن موقت بخشی از کد در هنگام دیباگ مفید است، اما کد مرده را بهتر است حذف کنید.'
        ],
        code: {
            caption: 'کامنت در کد HTML',
            lang: 'html',
            source: `<!-- این بخش سربرگ صفحه است -->
<header>
    <h1>عنوان سایت</h1>
</header>

<!-- <p>این پاراگراف موقتاً غیرفعال شده است</p> -->

<footer>
    <!-- آخرین به‌روزرسانی: 1404/09/01 -->
    <p>حقوق محفوظ است.</p>
</footer>`
        }
    },
    {
        id: 'html-colors',
        num: '13',
        title: 'HTML Colors',
        group: 'Main HTML',
        summary: 'رنگ در HTML از طریق CSS تعیین می‌شود. رنگ‌ها را می‌توان با نام، مقادیر RGB، HEX یا HSL مشخص کرد و در رنگ متن، پس‌زمینه و کادرها به کار برد.',
        points: [
            'ویژگی‌های رایج رنگ: color برای متن، background-color برای پس‌زمینه و border-color برای کادرها.',
            'نام‌های استاندارد مثل red، teal و tomato ساده‌اند، اما برای دقت رنگی بهتر است از کدهای عددی استفاده کنید.',
            'فرمت‌های اصلی رنگ: RGB/RGBA (قرمز، سبز، آبی)، HEX (کد هگزادسیمال) و HSL (رنگ، اشباع، روشنایی).',
            'مقدار alpha برای شفافیت از 0 تا 1 یا به‌صورت درصدی است.'
        ],
        table: {
            headers: ['روش', 'نمونه', 'کاربرد'],
            rows: [
                ['نام رنگ', 'color: tomato;', 'ساده و خوانا برای رنگ‌های رایج'],
                ['RGB', 'color: rgb(255, 99, 71);', 'کنترل مستقیم کانال‌های قرمز، سبز و آبی'],
                ['HEX', 'color: #ff6347;', 'رایج‌ترین فرمت در طراحی وب'],
                ['HSL', 'color: hsl(9, 100%, 64%);', 'تغییر آسان روشنایی و اشباع']
            ]
        },
        code: {
            caption: 'اعمال رنگ‌ها',
            lang: 'html',
            source: `<h1 style="color: #0f172a;">تیتر تیره</h1>
<p style="color: rgb(4, 120, 87);">متن سبز</p>
<div style="background-color: hsl(210, 40%, 96%); padding: 12px; border-radius: 8px;">
    کادر با پس‌زمینه روشن
</div>
<p style="color: rgba(0, 0, 0, 0.6);">متن با شفافیت شصت درصد</p>`
        }
    },
    {
        id: 'html-colors-rgb',
        num: '13.1',
        title: 'RGB',
        group: 'Main HTML',
        parent: 'html-colors',
        summary: 'فرمت RGB رنگ را با ترکیب سه کانال قرمز، سبز و آبی و مقداری بین 0 تا 255 می‌سازد. نسخه چهارم RGBA مقدار شفافیت را اضافه می‌کند.',
        points: [
            'rgb(255, 0, 0) قرمز خالص، rgb(0, 255, 0) سبز و rgb(0, 0, 255) آبی است.',
            'ترکیب سه کانال با مقدار برابر 255 رنگ سفید و با مقدار صفر رنگ سیاه می‌دهد.',
            'در rgba آلفا بین 0 (کاملاً شفاف) و 1 (کاملاً مات) است؛ در CSS جدید از rgb با اسلش هم می‌توان آلفا داد.'
        ],
        code: {
            caption: 'نمونه RGB و RGBA',
            lang: 'html',
            source: `<p style="color: rgb(220, 38, 38);">متن قرمز</p>
<p style="color: rgb(22, 163, 74);">متن سبز</p>
<div style="background-color: rgba(37, 99, 235, 0.12); padding: 12px;">
    پس‌زمینه آبی کم‌رنگ
</div>`
        }
    },
    {
        id: 'html-colors-hex',
        num: '13.2',
        title: 'HEX',
        group: 'Main HTML',
        parent: 'html-colors',
        summary: 'کد HEX رایج‌ترین روش نمایش رنگ در وب است و از علامت # و سه یا شش رقم هگزادسیمال (0-9 و a-f) تشکیل می‌شود.',
        points: [
            'ساختار #RRGGBB است و هر جفت رقم مقدار قرمز، سبز و آبی را از 00 تا FF تعیین می‌کند.',
            'فرم کوتاه #RGB معادل #RRGGBB است؛ مثلاً #0f0 همان #00ff00 است.',
            'فرم هشت‌رقمی #RRGGBBAA شفافیت را در دو رقم آخر مشخص می‌کند.',
            'حروف کوچک و بزرگ فرقی ندارند، اما یکدست‌نوشتن توصیه می‌شود.'
        ],
        table: {
            headers: ['HEX', 'رنگ'],
            rows: [
                ['#000000', 'سیاه'],
                ['#FFFFFF', 'سفید'],
                ['#FF0000', 'قرمز'],
                ['#10B981', 'سبز زمردی'],
                ['#0F172A80', 'سرمه‌ای با شفافیت حدوداً ۵۰٪']
            ]
        },
        code: {
            caption: 'نمونه کدهای HEX',
            lang: 'html',
            source: `<div style="background-color: #0f172a; color: #ffffff; padding: 14px;">
    پس‌زمینه سرمه‌ای و متن سفید
</div>
<div style="background-color: #10b98133; color: #047857; padding: 14px;">
    پس‌زمینه سبز نیمه‌شفاف
</div>`
        }
    },
    {
        id: 'html-colors-hsl',
        num: '13.3',
        title: 'HSL',
        group: 'Main HTML',
        parent: 'html-colors',
        summary: 'HSL رنگ را با سه مؤلفه Hue (زاویه رنگ 0 تا 360)، Saturation (اشباع درصدی) و Lightness (روشنایی درصدی) توصیف می‌کند و تغییر روشنایی یا اشباع را ساده می‌کند.',
        points: [
            'Hue روی چرخه رنگ است: 0 قرمز، 120 سبز، 240 آبی و 360 دوباره قرمز.',
            'اشباع 0٪ خاکستری و 100٪ رنگ خالص است؛ روشنایی 0٪ سیاه و 100٪ سفید است.',
            'hsla نسخه دارای کانال آلفا است و در CSS جدید می‌توان از hsl با اسلش استفاده کرد.'
        ],
        code: {
            caption: 'نمونه HSL و HSLA',
            lang: 'html',
            source: `<p style="color: hsl(200, 90%, 35%);">آبی پررنگ</p>
<p style="color: hsl(145, 60%, 40%);">سبز</p>
<div style="background-color: hsla(45, 100%, 50%, 0.2); padding: 12px;">
    پس‌زمینه زرد کم‌رنگ
</div>`
        }
    },
    {
        id: 'html-css',
        num: '14',
        title: 'HTML CSS',
        group: 'Main HTML',
        summary: 'CSS یا Cascading Style Sheets مسئول ظاهر و چیدمان صفحات HTML است. استایل‌ها را می‌توان درون‌خطی، در تگ style یا در فایل جداگانه اعمال کرد.',
        points: [
            'استایل درون‌خطی با صفت style بهترین گزینه برای آزمایش‌های کوچک است ولی قابلیت استفاده مجدد ندارد.',
            'استایل داخلی درون <style> در بخش head قرار می‌گیرد و برای یک صفحه مناسب است.',
            'استایل خارجی با <link rel="stylesheet" href="style.css"> در صفحات متعدد قابل استفاده است و نگهداری را ساده می‌کند.',
            'انتخابگرها شامل عنصر (p)، کلاس (.card) و شناسه (#main) هستند؛ اولویت با شناسه و سپس کلاس است.'
        ],
        table: {
            headers: ['روش', 'محل قرارگیری', 'اولویت'],
            rows: [
                ['درون‌خطی', 'صفت style عنصر', 'بالاترین (مگر با !important)'],
                ['داخلی', 'تگ style در head', 'یکسان با خارجی؛ ترتیب مهم است'],
                ['خارجی', 'فایل css و تگ link', 'یکسان با داخلی؛ ترتیب مهم است']
            ]
        },
        code: {
            caption: 'استایل داخلی و خارجی',
            lang: 'html',
            source: `<head>
    <style>
        .card {
            background: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 16px;
        }
        .card h2 { color: #047857; }
    </style>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="card">
        <h2>عنوان کارت</h2>
        <p>محتوای کارت</p>
    </div>
</body>`
        }
    },
    {
        id: 'html-project-2',
        num: '15',
        title: 'HTML Project II',
        group: 'Main HTML',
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
    <title>کارت پروفایل</title>
    <style>
        body {
            font-family: Vazirmatn, Tahoma, sans-serif;
            background: #f1f5f9;
            display: flex;
            justify-content: center;
            padding: 40px 16px;
        }
        .card {
            width: 320px;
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
    }
);
