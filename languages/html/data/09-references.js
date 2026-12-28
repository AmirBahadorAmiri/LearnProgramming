COURSE_LESSONS.push(
    {
        id: 'html-tag-list',
        num: '97',
        title: 'HTML Tag List',
        group: 'HTML References',
        summary: 'این مرجع دسته‌بندی‌شده عناصر HTML را بر اساس نقش آن‌ها نشان می‌دهد: ساختار سند، بخش‌بندی صفحه، متن، لینک، جدول، فرم، رسانه، گرافیک و تعامل. عناصر منسوخ مثل font، center، frame و marquee را در کد جدید استفاده نکنید.',
        points: [
            'نام تگ‌ها به بزرگی و کوچکی حروف حساس نیست، اما نوشتن با حروف کوچک استاندارد و خواناتر است.',
            'عناصر خالی (Void) مثل br، hr، img، input، meta، link، source، track، area، base، col، embed، param و wbr تگ پایانی ندارند.',
            'عناصر معنایی مثل header، nav، main، article، section، aside و footer را به‌جای div عمومی انتخاب کنید.',
            'برای ساخت عنصر سفارشی از نام دارای خط‌تیره مثل user-card استفاده کنید؛ نام‌های بدون خط‌تیره به عناصر استاندارد آینده اختصاص دارند.',
            'این فهرست عناصر رایج و مدرن را پوشش می‌دهد؛ برای همه عناصر و وضعیت پشتیبانی، مستندات HTML Living Standard و MDN را ببینید.',
            'عناصر منسوخ یا قدیمی مثل big، blink، center، font، frame، frameset، strike، tt و marquee با HTML و CSS مدرن جایگزین شده‌اند.'
        ],
        table: {
            headers: ['دسته', 'تگ', 'کاربرد کوتاه'],
            rows: [
                ['سند', '<!DOCTYPE>', 'اعلان نوع سند؛ باید اول صفحه بیاید'],
                ['سند', '<html>', 'عنصر ریشه صفحه با صفت‌های lang و dir'],
                ['سند', '<head>', 'نگهداری متادیتای صفحه'],
                ['سند', '<title>', 'عنوان صفحه در تب مرورگر و نتایج جستجو'],
                ['سند', '<meta>', 'متادیتا مثل charset، viewport و description'],
                ['سند', '<link>', 'اتصال به CSS، فاوآیکون، فونت و منابع خارجی'],
                ['سند', '<style>', 'تعریف CSS داخلی صفحه'],
                ['سند', '<base>', 'تعیین آدرس پایه برای لینک‌های نسبی'],
                ['سند', '<script>', 'افزودن یا بارگذاری کد JavaScript'],
                ['سند', '<noscript>', 'محتوای جایگزین وقتی JavaScript غیرفعال است'],
                ['سند', '<template>', 'نگهداری قطعه HTML برای کلون شدن با JavaScript'],
                ['سند', '<slot>', 'محل قرارگیری محتوای ارسالی در Web Component'],
                ['ساختار', '<body>', 'محتوای قابل مشاهده صفحه'],
                ['ساختار', '<header>', 'سربرگ صفحه یا یک بخش'],
                ['ساختار', '<nav>', 'مجموعه لینک‌های ناوبری'],
                ['ساختار', '<main>', 'محتوای اصلی و یکتای صفحه'],
                ['ساختار', '<section>', 'بخش موضوعی با عنوان مشخص'],
                ['ساختار', '<article>', 'محتوای مستقل و قابل بازاستفاده مثل پست یا خبر'],
                ['ساختار', '<aside>', 'محتوای جانبی یا مرتبط'],
                ['ساختار', '<footer>', 'پابرگ صفحه یا یک بخش'],
                ['ساختار', '<h1> تا <h6>', 'شش سطح تیتر با سلسله‌مراتب معنایی'],
                ['ساختار', '<hgroup>', 'گروه‌بندی تیتر و زیرتیترهای مرتبط'],
                ['ساختار', '<search>', 'بخش جستجو یا مجموعه کنترل‌های جستجو'],
                ['ساختار', '<address>', 'اطلاعات تماس صاحب محتوا'],
                ['متن', '<p>', 'پاراگراف متن'],
                ['متن', '<hr>', 'خط جداکننده معنایی بین موضوع‌ها'],
                ['متن', '<pre>', 'متن با حفظ فاصله‌ها و شکست خط'],
                ['متن', '<blockquote>', 'نقل‌قول بلند از منبع دیگر'],
                ['متن', '<div>', 'ظرف بلوکی عمومی برای گروه‌بندی'],
                ['متن', '<span>', 'ظرف درون‌خطی عمومی برای بخشی از متن'],
                ['لیست', '<ul>', 'لیست نامرتب'],
                ['لیست', '<ol>', 'لیست مرتب با شماره یا ترتیب'],
                ['لیست', '<menu>', 'لیست تعاملی یا مجموعه آیتم‌ها'],
                ['لیست', '<li>', 'آیتم لیست'],
                ['لیست', '<dl>', 'لیست توصیفی'],
                ['لیست', '<dt>', 'اصطلاح در لیست توصیفی'],
                ['لیست', '<dd>', 'توضیح اصطلاح در لیست توصیفی'],
                ['متن درون‌خطی', '<a>', 'لینک به صفحه، بخش، ایمیل یا فایل'],
                ['متن درون‌خطی', '<strong>', 'اهمیت جدی محتوا'],
                ['متن درون‌خطی', '<em>', 'تأکید بر محتوا'],
                ['متن درون‌خطی', '<mark>', 'هایلایت یا برجسته‌سازی'],
                ['متن درون‌خطی', '<small>', 'نکته جانبی یا حقوقی'],
                ['متن درون‌خطی', '<s>', 'محتوای دیگر معتبر یا صحیح نیست'],
                ['متن درون‌خطی', '<del>', 'محتوای حذف‌شده'],
                ['متن درون‌خطی', '<ins>', 'محتوای اضافه‌شده'],
                ['متن درون‌خطی', '<abbr>', 'اختصار همراه با عنوان کامل'],
                ['متن درون‌خطی', '<cite>', 'عنوان اثر یا منبع'],
                ['متن درون‌خطی', '<q>', 'نقل‌قول کوتاه درون‌متنی'],
                ['متن درون‌خطی', '<dfn>', 'اصطلاح در حال تعریف'],
                ['متن درون‌خطی', '<data>', 'مقدار ماشین‌خوان همراه با متن قابل مشاهده'],
                ['متن درون‌خطی', '<time>', 'تاریخ یا زمان با صفت datetime'],
                ['متن درون‌خطی', '<code>', 'قطعه کد'],
                ['متن درون‌خطی', '<var>', 'متغیر ریاضی یا برنامه‌نویسی'],
                ['متن درون‌خطی', '<samp>', 'خروجی برنامه یا سیستم'],
                ['متن درون‌خطی', '<kbd>', 'ورودی صفحه‌کلید کاربر'],
                ['متن درون‌خطی', '<sub>, <sup>', 'زیرنویس و بالانویس'],
                ['متن درون‌خطی', '<i>, <b>, <u>', 'تمایز ظاهری بدون تأکید معنایی قوی'],
                ['متن درون‌خطی', '<ruby>, <rt>, <rp>', 'حاشیه‌نویسی آوایی یا ترجمه‌ای'],
                ['متن درون‌خطی', '<bdi>, <bdo>', 'جداسازی یا بازنویسی جهت متن'],
                ['متن درون‌خطی', '<br>, <wbr>', 'شکست خط اجباری و نقطه شکست پیشنهادی'],
                ['تصویر', '<img>', 'درج تصویر با src و alt'],
                ['تصویر', '<picture>', 'انتخاب منبع تصویر بر اساس شرایط نمایشگر یا فرمت'],
                ['تصویر', '<source>', 'منبع جایگزین در picture، video و audio'],
                ['تصویر', '<map>, <area>', 'نقشه تصویر و نواحی قابل کلیک'],
                ['تصویر', '<figure>, <figcaption>', 'تصویر یا محتوای همراه با شرح'],
                ['رسانه', '<video>', 'پخش ویدئو با کنترل‌های بومی'],
                ['رسانه', '<audio>', 'پخش فایل صوتی'],
                ['رسانه', '<track>', 'زیرنویس، توضیح یا فصل‌های ویدئو'],
                ['رسانه', '<iframe>', 'جاسازی صفحه یا محتوای خارجی'],
                ['رسانه', '<embed>, <object>', 'جاسازی محتوای خارجی یا فایل'],
                ['گرافیک', '<canvas>', 'سطح ترسیم پیکسلی با JavaScript'],
                ['گرافیک', '<svg>', 'گرافیک برداری درون HTML'],
                ['گرافیک', '<math>', 'نمایش فرمول‌های ریاضی'],
                ['جدول', '<table>', 'ظرف داده جدولی'],
                ['جدول', '<caption>', 'عنوان جدول'],
                ['جدول', '<colgroup>, <col>', 'گروه‌بندی و استایل ستون‌های جدول'],
                ['جدول', '<thead>, <tbody>, <tfoot>', 'بخش سرستون، بدنه و جمع‌بندی جدول'],
                ['جدول', '<tr>', 'ردیف جدول'],
                ['جدول', '<th>', 'سلول سرستون با معنای عنوان'],
                ['جدول', '<td>', 'سلول داده'],
                ['فرم', '<form>', 'ظرف فرم و تنظیم مقصد و روش ارسال'],
                ['فرم', '<label>', 'برچسب کنترل فرم و اتصال آن با for/id'],
                ['فرم', '<input>', 'کنترل ورودی تک‌خطی با انواع مختلف'],
                ['فرم', '<textarea>', 'ورودی متن چندخطی'],
                ['فرم', '<button>', 'دکمه ارسال، بازنشانی یا اقدام'],
                ['فرم', '<select>', 'لیست کشویی گزینه‌ها'],
                ['فرم', '<optgroup>, <option>', 'گروه‌بندی و گزینه‌های select'],
                ['فرم', '<datalist>', 'لیست پیشنهاد برای input'],
                ['فرم', '<output>', 'نمایش نتیجه محاسبه'],
                ['فرم', '<progress>', 'نمایش پیشرفت کار'],
                ['فرم', '<meter>', 'نمایش مقدار در یک بازه مشخص'],
                ['فرم', '<fieldset>, <legend>', 'گروه‌بندی فیلدها و عنوان گروه'],
                ['تعاملی', '<details>', 'بخش بازشو و بسته‌شو'],
                ['تعاملی', '<summary>', 'عنوان قابل کلیک برای details'],
                ['تعاملی', '<dialog>', 'پنجره بازشو مودال یا غیرمودال']
            ]
        },
        code: {
            caption: 'نمونه استفاده از عناصر کلیدی در یک صفحه',
            lang: 'html',
            source: `<header>
    <h1>عنوان سایت</h1>
    <nav aria-label="ناوبری اصلی"><a href="#content">محتوا</a></nav>
</header>
<main id="content">
    <article>
        <h2>عنوان مقاله</h2>
        <p>متن مقاله با <strong>تأکید</strong> و <em>نکته مهم</em>.</p>
        <figure>
            <img src="image.jpg" alt="توضیح تصویر">
            <figcaption>شرح تصویر</figcaption>
        </figure>
        <details>
            <summary>جزئیات بیشتر</summary>
            <p>محتوای بازشو.</p>
        </details>
    </article>
</main>
<footer><p>© ۱۴۰۴</p></footer>`
        },
        tip: 'وقتی بین دو عنصر شک داشتید، عنصری را انتخاب کنید که معنای دقیق‌تری به محتوا می‌دهد. اگر هیچ عنصر معنایی مناسبی نبود، div یا span گزینه درست است.'
    },
    {
        id: 'html-attributes-reference',
        num: '98',
        title: 'HTML Attributes',
        group: 'HTML References',
        summary: 'صفت‌ها اطلاعات و تنظیمات اضافی را به عناصر HTML می‌دهند. این مرجع صفت‌های رایج مخصوص عناصر را دسته‌بندی می‌کند؛ صفت‌های سراسری که روی همه عناصر کار می‌کنند در درس بعدی آمده‌اند.',
        points: [
            'صفت همیشه در تگ شروع می‌آید و به شکل name="value" نوشته می‌شود؛ نام صفت‌ها به بزرگی و کوچکی حروف حساس نیستند.',
            'صفت‌های بولی مثل disabled، required، checked، selected، open، async، defer، loop، muted و multiple فقط با وجود نام فعال می‌شوند و مقداردهی لازم ندارند.',
            'نام صفت در یک عنصر نباید تکراری باشد و مقدار باید در کوتیشن دوگانه قرار گیرد.',
            'صفت‌های form* رفتار فرم را برای یک کنترل یا دکمه خاص بازنویسی می‌کنند و صفت form کنترل را از بیرون به فرم متصل می‌کند.',
            'برای درج داده کاربر در صفت‌های HTML، مثل مقدار value، باید در سمت سرور و قالب‌بندی سایت به‌درستی کدگذاری شوند تا XSS رخ ندهد.',
            'برخی صفت‌ها فقط برای عناصر جایگزین (replaced) مثل img، video و iframe معنا دارند و روی div بی‌اثرند.'
        ],
        table: {
            headers: ['صفت', 'عنصر نمونه', 'نقش و نکته'],
            rows: [
                ['action', '<form>', 'آدرس مقصد ارسال فرم'],
                ['method', '<form>', 'روش ارسال؛ get یا post (و dialog برای فرم داخل دیالوگ)'],
                ['enctype', '<form>', 'نوع کدگذاری داده‌ها؛ برای آپلود multipart/form-data'],
                ['novalidate', '<form>', 'خاموش کردن اعتبارسنجی خودکار مرورگر'],
                ['autocomplete', '<form>, <input>', 'کنترل تکمیل خودکار مرورگر'],
                ['for', '<label>', 'شناسه (id) کنترل مرتبط با برچسب'],
                ['name', '<input>, <form>, <meta>', 'نام فیلد در ارسال فرم یا نام متادیتا'],
                ['value', '<input>, <option>', 'مقدار اولیه یا مقدار ارسالی کنترل'],
                ['type', '<input>, <button>, <script>, <link>, <source>', 'نوع کنترل، دکمه، اسکریپت یا منبع'],
                ['placeholder', '<input>, <textarea>', 'راهنمای موقت داخل فیلد؛ جای label را نمی‌گیرد'],
                ['required', '<input>, <select>, <textarea>', 'الزام پر کردن فیلد برای ارسال معتبر'],
                ['minlength / maxlength', '<input>, <textarea>', 'حداقل و حداکثر تعداد کاراکتر'],
                ['min / max / step', '<input>, <meter>, <progress>', 'محدوده مقدار و گام تغییر'],
                ['pattern', '<input>', 'الگوی عبارت باقاعده برای اعتبارسنجی مقدار'],
                ['multiple', '<input>, <select>', 'اجازه انتخاب چند مقدار یا فایل'],
                ['checked / selected', '<input>, <option>', 'انتخاب اولیه checkbox/radio یا گزینه select'],
                ['readonly / disabled', '<input>, <textarea>, <button>', 'فقط‌خواندنی یا غیرفعال؛ مقدار disabled ارسال نمی‌شود'],
                ['autofocus', '<input>, <button>, <select>, <textarea>', 'فوکوس اولیه؛ در یک صفحه بیشتر از یک مورد توصیه نمی‌شود'],
                ['list', '<input>', 'شناسه datalist پیشنهادها'],
                ['accept', '<input type="file">', 'محدود کردن نوع فایل قابل انتخاب'],
                ['form', '<input>, <button>, <select>, <textarea>', 'اتصال کنترل به فرم با شناسه فرم'],
                ['formaction', '<button>, <input>', 'تغییر آدرس ارسال برای آن کنترل خاص'],
                ['formmethod', '<button>, <input>', 'تغییر روش ارسال برای آن کنترل خاص'],
                ['formenctype', '<button>, <input>', 'تغییر نوع کدگذاری برای آن کنترل خاص'],
                ['formnovalidate', '<button>, <input>', 'غیرفعال کردن اعتبارسنجی برای آن ارسال'],
                ['formtarget', '<button>, <input>', 'تغییر مقصد نمایش پاسخ فرم'],
                ['href', '<a>, <link>, <base>', 'آدرس مقصد لینک یا منبع'],
                ['target', '<a>, <form>, <base>', 'محل باز شدن مقصد؛ _self، _blank یا نام قاب'],
                ['rel', '<a>, <link>', 'رابطه با مقصد مثل noopener، noreferrer، stylesheet یا canonical'],
                ['download', '<a>', 'پیشنهاد دانلود فایل به‌جای باز کردن آن'],
                ['hreflang', '<a>, <link>', 'زبان منبع مقصد'],
                ['src', '<img>, <script>, <iframe>, <video>, <audio>, <source>', 'آدرس منبع محتوا'],
                ['srcset / sizes', '<img>, <source>', 'ارائه چند نسخه تصویر و اندازه نمایش'],
                ['alt', '<img>, <area>, <input type="image">', 'متن جایگزین معنادار برای تصویر'],
                ['width / height', '<img>, <video>, <canvas>, <iframe>, <svg>', 'ابعاد نمایش برای جلوگیری از پرش چیدمان'],
                ['loading', '<img>, <iframe>', 'بارگذاری eager یا lazy'],
                ['decoding', '<img>', 'راهنمای رمزگشایی همگام یا ناهمگام تصویر'],
                ['fetchpriority', '<img>, <script>, <link>', 'اولویت درخواست منبع؛ high، low یا auto'],
                ['usemap', '<img>', 'اتصال تصویر به نقشه map با #name'],
                ['shape / coords', '<area>', 'شکل و مختصات ناحیه قابل کلیک نقشه تصویر'],
                ['cite', '<blockquote>, <q>', 'آدرس منبع نقل‌قول'],
                ['datetime', '<time>, <ins>, <del>', 'تاریخ یا زمان ماشین‌خوان'],
                ['start / reversed', '<ol>', 'عدد شروع و ترتیب معکوس لیست'],
                ['colspan / rowspan', '<th>, <td>', 'گسترش سلول در چند ستون یا چند سطر'],
                ['scope / headers', '<th>, <td>', 'ارتباط سرستون با سلول‌های جدول'],
                ['span', '<col>, <colgroup>', 'تعداد ستون‌های پوشش‌داده‌شده'],
                ['controls', '<video>, <audio>', 'نمایش کنترل‌های پخش'],
                ['autoplay / muted / loop', '<video>, <audio>', 'پخش خودکار، بی‌صدا و تکرار؛ autoplay معمولاً به muted نیاز دارد'],
                ['poster', '<video>', 'تصویر پیش‌نمایش پیش از پخش'],
                ['preload', '<video>, <audio>', 'میزان بارگذاری اولیه: none، metadata یا auto'],
                ['playsinline', '<video>', 'پخش درون‌خطی در موبایل به‌جای تمام‌صفحه'],
                ['kind', '<track>', 'نوع متن: captions، subtitles، descriptions، chapters یا metadata'],
                ['srclang / label / default', '<track>', 'زبان، نام منو و فعال بودن پیش‌فرض زیرنویس'],
                ['allow / allowfullscreen', '<iframe>', 'مجوزهای قابلیت‌ها و تمام‌صفحه'],
                ['sandbox', '<iframe>', 'محدودسازی قابلیت‌های iframe؛ بسیار مهم برای محتوای خارجی'],
                ['srcdoc', '<iframe>', 'محتوای HTML مستقیم به‌جای آدرس src'],
                ['referrerpolicy', '<iframe>, <img>, <a>, <script>', 'کنترل اطلاعات Referer ارسالی'],
                ['integrity', '<script>, <link>', 'هش SRI برای اطمینان از دست‌نخوردن فایل CDN'],
                ['crossorigin', '<script>, <link>, <img>, <video>', 'نحوه ارسال اعتبار و CORS برای منبع'],
                ['async / defer', '<script>', 'دانلود بدون بلاک کردن؛ defer ترتیب را حفظ می‌کند'],
                ['charset', '<meta>', 'انکودینگ سند؛ UTF-8'],
                ['name / content', '<meta>', 'نام و مقدار متادیتا مثل description'],
                ['http-equiv', '<meta>', 'دستور شبه‌هدر مثل refresh یا Content-Security-Policy'],
                ['open', '<details>, <dialog>', 'باز بودن اولیه بخش بازشو یا دیالوگ'],
                ['popovertarget / popovertargetaction', '<button>, <input>', 'اتصال دکمه به عنصر popover و انتخاب show/hide/toggle'],
                ['src / data', '<embed>, <object>', 'منبع محتوای جاسازی‌شده'],
                ['rows / cols', '<textarea>', 'ابعاد اولیه textarea بر حسب تعداد خط و کاراکتر'],
                ['wrap', '<textarea>', 'رفتار شکستن خط در ارسال فرم: soft یا hard']
            ]
        },
        code: {
            caption: 'ترکیب صفت‌های رایج در یک صفحه',
            lang: 'html',
            source: `<form action="/signup" method="post" autocomplete="on">
    <label for="email">ایمیل:</label>
    <input id="email" name="email" type="email" required autocomplete="email"
           placeholder="name@example.com" maxlength="120">

    <label for="avatar">تصویر پروفایل:</label>
    <input id="avatar" name="avatar" type="file" accept="image/*">

    <button type="submit" formaction="/preview" formtarget="_blank">پیش‌نمایش</button>
</form>

<img src="images/team.webp" alt="تیم طراحی در جلسه" width="800" height="450"
     loading="lazy" decoding="async">

<a href="https://example.com" target="_blank" rel="noopener noreferrer">سایت خارجی</a>

<video controls muted loop preload="metadata" poster="cover.jpg" playsinline>
    <source src="clip.mp4" type="video/mp4">
    <track kind="captions" src="fa.vtt" srclang="fa" label="فارسی" default>
</video>`
        },
        tip: 'برای صفت‌هایی که مقدارشان true/false است، یادتان باشد وجود نام صفت یعنی true؛ نوشتن disabled="false" هم عنصر را غیرفعال می‌کند. برای غیرفعال نکردن، صفت را کلاً ننویسید.'
    },
    {
        id: 'html-global-attributes-reference',
        num: '99',
        title: 'HTML Global Attributes',
        group: 'HTML References',
        summary: 'صفت‌های سراسری روی همه عناصر HTML قابل استفاده‌اند. این صفت‌ها اطلاعات عمومی مثل شناسه، زبان، جهت، استایل، دسترس‌پذیری، داده سفارشی و رفتار تعاملی را کنترل می‌کنند.',
        points: [
            'id باید در کل سند یکتا باشد؛ class می‌تواند روی چند عنصر تکرار شود و چند نام با فاصله بپذیرد.',
            'lang زبان محتوا و dir جهت آن را تعیین می‌کند؛ dir="auto" جهت را از اولین کاراکتر قوی متن تشخیص می‌دهد.',
            'hidden عنصر را از نمایش مخفی می‌کند، inert آن را از تعامل و دسترسی صفحه‌خوان خارج می‌کند و contenteditable محتوا را قابل ویرایش می‌کند.',
            'صفت‌های data-* داده سفارشی را نگه می‌دارند و در JavaScript با dataset خوانده می‌شوند؛ نام‌ها به خط تیره تبدیل می‌شوند.',
            'tabindex ترتیب فوکوس را کنترل می‌کند؛ مقدار 0 به ترتیب طبیعی اضافه می‌کند، -1 فقط فوکوس برنامه‌ای می‌دهد و مقدار مثبت توصیه نمی‌شود.',
            'title راهنمای ابزار است و جای label یا alt را نمی‌گیرد؛ برای اطلاعات مهم به آن تکیه نکنید.',
            'accesskey میانبر کیبورد تعریف می‌کند اما با میانبرهای مرورگر و سیستم‌عامل تعارض دارد و به‌تنهایی جایگزین ناوبری استاندارد نیست.'
        ],
        table: {
            headers: ['صفت', 'مقادیر رایج', 'کاربرد و نکته'],
            rows: [
                ['accesskey', 'یک کاراکتر', 'میانبر صفحه‌کلید؛ با احتیاط و به‌ندرت استفاده شود'],
                ['autocapitalize', 'off, none, sentences, words, characters', 'کنترل حروف بزرگ خودکار در ورودی موبایل'],
                ['autofocus', 'بولین', 'فوکوس اولیه؛ در هر صفحه فقط یک عنصر توصیه می‌شود'],
                ['class', 'نام یا چند نام', 'گروه‌بندی برای CSS و JavaScript'],
                ['contenteditable', 'true, false, plaintext-only', 'قابل ویرایش کردن محتوای عنصر'],
                ['data-*', 'هر مقدار متنی', 'داده سفارشی قابل خواندن با dataset'],
                ['dir', 'ltr, rtl, auto', 'جهت متن عنصر'],
                ['draggable', 'true, false', 'فعال کردن کشیدن عنصر با Drag and Drop API'],
                ['enterkeyhint', 'enter, done, go, next, previous, search, send', 'تغییر برچسب کلید Enter در کیبورد موبایل'],
                ['exportparts', 'نام‌ها', 'صدور بخش‌های Shadow DOM برای استایل‌دهی بیرونی'],
                ['hidden', 'بولین یا until-found', 'مخفی کردن عنصر؛ until-found برای جستجو در صفحه قابل کشف است'],
                ['id', 'نام یکتا', 'شناسه یکتا برای CSS، JavaScript، لینک داخلی و label'],
                ['inert', 'بولین', 'غیرفعال کردن تعامل، فوکوس و دسترسی فناوری کمکی به زیردرخت'],
                ['inputmode', 'text, decimal, numeric, tel, search, email, url, none', 'راهنمای نوع کیبورد مجازی موبایل'],
                ['is', 'نام عنصر سفارشی', 'ساخت عنصر سفارشی‌شده (Customized Built-in)'],
                ['itemid / itemprop / itemref / itemscope / itemtype', 'متن یا آدرس', 'صفت‌های Microdata برای داده ساختاریافته'],
                ['lang', 'کد زبان BCP 47 مثل fa-IR', 'زبان محتوا برای تلفظ، ترجمه و صفحه‌خوان'],
                ['nonce', 'مقدار تصادفی', 'مجوز اجرای استایل یا اسکریپت در CSP مبتنی بر nonce'],
                ['part', 'نام یا چند نام', 'اجازه استایل‌دهی به بخشی از Shadow DOM از بیرون'],
                ['popover', 'auto, manual', 'تبدیل عنصر به popover بومی'],
                ['slot', 'نام اسلات', 'تعیین محل قرارگیری عنصر در Shadow DOM'],
                ['spellcheck', 'true, false', 'فعال یا غیرفعال کردن غلط‌یاب املایی'],
                ['style', 'اعلان‌های CSS', 'استایل درون‌خطی؛ برای پروژه بزرگ توصیه نمی‌شود'],
                ['tabindex', '0, -1, عدد مثبت', 'کنترل ترتیب و امکان فوکوس با کیبورد'],
                ['title', 'متن توضیحی', 'راهنمای ابزار؛ جایگزین نام قابل دسترس نیست'],
                ['translate', 'yes, no', 'درخواست ترجمه یا عدم ترجمه محتوا توسط ابزارهای ترجمه'],
                ['writingsuggestions', 'true, false', 'کنترل پیشنهاد نوشتن مرورگر در فیلدهای قابل ویرایش']
            ]
        },
        code: {
            caption: 'استفاده از صفت‌های سراسری',
            lang: 'html',
            source: `<p lang="en" dir="ltr" title="English sentence">Hello world</p>

<div id="editor" class="panel" contenteditable="true"
     spellcheck="true" data-saved="false">
    این متن قابل ویرایش است.
</div>

<p hidden>این پیام فعلاً مخفی است.</p>
<button type="button" data-user-id="42" data-role="admin">جزئیات کاربر</button>

<div inert>
    <button type="button">این دکمه در دسترس نیست</button>
</div>

<script>
    const editor = document.getElementById('editor');
    const userId = document.querySelector('button').dataset.userId;
    console.log(userId); // 42
    editor.addEventListener('input', () => {
        editor.dataset.saved = 'false';
    });
</script>`
        },
        tip: 'برای مخفی کردن عنصری که بعداً با JavaScript نمایش می‌دهید، hidden ساده‌ترین گزینه است. اگر عنصر باید در صفحه بماند اما از دسترس کیبورد و صفحه‌خوان خارج شود، inert مناسب‌تر است.'
    },
    {
        id: 'html-browser-support',
        num: '100',
        title: 'HTML Browser Support',
        group: 'HTML References',
        summary: 'پشتیبانی مرورگر یعنی یک قابلیت HTML، CSS یا JavaScript در مرورگر و نسخه‌ای که کاربر استفاده می‌کند کار کند. به‌جای حدس زدن، پشتیبانی را با منابع معتبر بررسی و در کد با Feature Detection مدیریت کنید.',
        points: [
            'برای بررسی وضعیت قابلیت‌ها از MDN Browser Compatibility و caniuse.com استفاده کنید؛ تاریخ بروزرسانی و محدوده نسخه‌ها را ببینید.',
            'Feature Detection یعنی وجود قابلیت را در زمان اجرا بررسی کنید: مثلاً "showPopover" in HTMLElement.prototype یا CSS.supports("display", "grid").',
            'به‌جای تشخیص نام و نسخه مرورگر (UA Sniffing)، قابلیت را تست کنید؛ چون مرورگرها و نسخه‌ها سریع تغییر می‌کنند.',
            'Progressive Enhancement یعنی محتوای پایه و معنایی اول کار کند و قابلیت‌های جدید بعداً اضافه شوند؛ Graceful Degradation یعنی تجربه کامل با جایگزین ساده‌تر برای مرورگرهای قدیمی.',
            'Polyfill یا کتابخانه جایگزین می‌تواند شکاف قابلیت‌ها را پر کند، اما هزینه حجم و پیچیدگی دارد؛ فقط برای قابلیت‌هایی استفاده کنید که واقعاً لازم‌اند.',
            'HTML معنایی پایه در همه مرورگرهای مدرن پشتیبانی می‌شود؛ چالش اصلی در APIهای جدیدتر مثل Popover، dialog، Web Components و برخی صفت‌هاست.',
            'همیشه روی مرورگرها و دستگاه‌های واقعی یا معتبرترین شبیه‌سازها تست کنید؛ ابزارهای سازگاری کامل نیستند.'
        ],
        table: {
            headers: ['قابلیت', 'وضعیت امروز', 'راهکار جایگزین یا نکته'],
            rows: [
                ['عناصر معنایی HTML5', 'پشتیبانی گسترده در همه مرورگرهای مدرن', 'برای مرورگرهای بسیار قدیمی polyfill سبک یا CSS ساده'],
                ['متا viewport و طراحی واکنش‌گرا', 'پشتیبانی گسترده', 'طراحی موبایل‌اول و استفاده از max-width'],
                ['Flexbox و Grid', 'پشتیبانی گسترده در مرورگرهای مدرن', 'برای نسخه‌های خیلی قدیمی fallback با float یا display: table'],
                ['<dialog> و showModal()', 'در مرورگرهای مدرن پشتیبانی می‌شود', 'تشخیص با HTMLDialogElement؛ جایگزین مودال دسترس‌پذیر'],
                ['Popover API', 'در مرورگرهای جدید پشتیبانی می‌شود', 'تشخیص با showPopover؛ جایگزین منوی details یا dropdown دسترس‌پذیر'],
                ['loading="lazy"', 'در مرورگرهای مدرن پشتیبانی می‌شود', 'بارگذاری عادی بدون صفت؛ مرورگر قدیمی آن را نادیده می‌گیرد'],
                ['Web Components', 'پشتیبانی گسترده در مرورگرهای مدرن', 'برای محیط‌های قدیمی polyfill یا کامپوننت ساده‌تر'],
                ['Canvas و SVG', 'پشتیبانی گسترده', 'محتوای جایگزین داخل تگ بنویسید'],
                ['Web Workers و SSE', 'پشتیبانی گسترده', 'تشخیص وجود API و نمایش پیام جایگزین'],
                ['CSS :focus-visible', 'در مرورگرهای مدرن پشتیبانی می‌شود', 'قاعده :focus ساده به‌عنوان پشتیبان']
            ]
        },
        code: {
            caption: 'تشخیص قابلیت پیش از استفاده',
            lang: 'html',
            source: `<button id="openInfo" type="button" popovertarget="info">اطلاعات</button>
<div id="info" popover>این یک popover بومی است.</div>

<p id="status" role="status"></p>

<script>
    const statusEl = document.getElementById('status');

    if ('showPopover' in HTMLElement.prototype) {
        statusEl.textContent = 'Popover API پشتیبانی می‌شود.';
    } else {
        statusEl.textContent = 'مرورگر شما Popover را پشتیبانی نمی‌کند؛ از جایگزین ساده استفاده کنید.';
    }

    if (window.CSS && CSS.supports('display', 'grid')) {
        console.log('CSS Grid پشتیبانی می‌شود.');
    }

    if ('loading' in HTMLImageElement.prototype) {
        console.log('بارگذاری تنبل تصویر پشتیبانی می‌شود.');
    }
</script>`
        },
        tip: 'برای تصمیم‌گیری درباره پشتیبانی، نیاز واقعی کاربران خود را در نظر بگیرید. اگر درصد کمی از کاربران مرورگر قدیمی دارند، لازم نیست تجربه همه را پیچیده کنید؛ یک جایگزین ساده و قابل استفاده کافی است.'
    },
    {
        id: 'html-event-attributes',
        num: '101',
        title: 'HTML Event Attributes',
        group: 'HTML References',
        summary: 'رویدادها اتفاق‌هایی هستند که در صفحه رخ می‌دهند؛ مثل کلیک، ورود متن، ارسال فرم، بارگذاری تصویر یا فشردن کلید. HTML صفت‌های on* برای اتصال کد به رویداد دارد، اما استفاده از addEventListener در JavaScript روش مدرن و توصیه‌شده است.',
        points: [
            'صفت‌های رویداد مثل onclick، oninput و onsubmit کد JavaScript را مستقیماً در HTML اجرا می‌کنند و کد را با ساختار مخلوط می‌کنند.',
            'استفاده از addEventListener امکان جدا نگه داشتن HTML و JavaScript، افزودن چند شنونده و حذف با removeEventListener را فراهم می‌کند.',
            'صفت‌های رویداد درون‌خطی با CSP سخت‌گیرانه (بدون unsafe-inline) مسدود می‌شوند و در پروژه‌های واقعی توصیه نمی‌شوند.',
            'برای رویدادهای فرم و لینک، رفتار پیش‌فرض را با event.preventDefault() متوقف کنید و مراقب ارسال یا ناوبری ناخواسته باشید.',
            'رویدادهای focus و blur حباب نمی‌کنند؛ focusin و focusout حباب می‌کنند. رویدادهای mouseenter و mouseleave هم حباب نمی‌کنند.',
            'برای عناصر پویا می‌توان از Event Delegation استفاده کرد: یک شنونده روی والد مشترک به جای شنونده جدا برای هر فرزند.',
            'رویدادهای لمسی و ماوسی را می‌توان با Pointer Events یکپارچه کرد؛ pointerdown، pointermove و pointerup برای ماوس، قلم و لمس کار می‌کنند.'
        ],
        table: {
            headers: ['صفت رویداد', 'زمان رخ دادن', 'عنصر رایج'],
            rows: [
                ['onclick', 'کلیک کاربر روی عنصر', 'button, a, input'],
                ['ondblclick', 'دوبار کلیک روی عنصر', 'همه عناصر'],
                ['onmousedown / onmouseup', 'فشردن یا رها کردن دکمه ماوس', 'همه عناصر'],
                ['onmouseenter / onmouseleave', 'ورود یا خروج اشاره‌گر؛ حباب نمی‌کند', 'همه عناصر'],
                ['onmouseover / onmouseout', 'ورود یا خروج اشاره‌گر؛ حباب می‌کند', 'همه عناصر'],
                ['onkeydown / onkeyup', 'فشردن یا رها کردن کلید', 'input, body, عناصر قابل فوکوس'],
                ['oninput', 'تغییر مقدار ورودی در همان لحظه', 'input, textarea, select'],
                ['onchange', 'تغییر مقدار و تأیید آن (مثلاً خروج از فیلد)', 'input, select, textarea'],
                ['onsubmit', 'ارسال فرم', 'form'],
                ['onreset', 'بازنشانی فرم', 'form'],
                ['onfocus / onblur', 'گرفتن یا از دست دادن فوکوس؛ حباب نمی‌کند', 'input, button, a'],
                ['onfocusin / onfocusout', 'گرفتن یا از دست دادن فوکوس؛ حباب می‌کند', 'همه عناصر'],
                ['onload', 'بارگذاری کامل صفحه یا منبع', 'body, img, iframe, script'],
                ['onerror', 'خطا در بارگذاری منبع', 'img, script, link, window'],
                ['onresize', 'تغییر اندازه پنجره', 'window / body'],
                ['onscroll', 'اسکرول شدن عنصر یا صفحه', 'window, عناصر قابل اسکرول'],
                ['onwheel', 'چرخاندن چرخ ماوس', 'همه عناصر'],
                ['onpointerdown / onpointerup', 'تعامل با ماوس، قلم یا لمس', 'همه عناصر'],
                ['ondragstart', 'شروع کشیدن عنصر draggable', 'عناصر draggable'],
                ['ondragover', 'عبور عنصر کشیده‌شده روی مقصد', 'مقصد drop'],
                ['ondrop', 'رها کردن عنصر روی مقصد', 'مقصد drop'],
                ['onplay / onpause / onended', 'کنترل چرخه پخش رسانه', 'video, audio'],
                ['ontimeupdate', 'به‌روزرسانی زمان پخش', 'video, audio'],
                ['oninvalid', 'نامعتبر بودن فیلد هنگام اعتبارسنجی فرم', 'input, select, textarea']
            ]
        },
        code: {
            caption: 'مقایسه صفت درون‌خطی با addEventListener',
            lang: 'html',
            source: `<!-- روش قدیمی و درون‌خطی -->
<button type="button" onclick="alert('سلام')">کلیک</button>

<!-- روش توصیه‌شده -->
<button id="greetBtn" type="button">سلام</button>
<p id="output" role="status"></p>

<script>
    const btn = document.getElementById('greetBtn');
    const output = document.getElementById('output');

    btn.addEventListener('click', () => {
        output.textContent = 'سلام! دکمه با کیبورد هم کار می‌کند.';
    });
</script>`
        },
        extra: {
            caption: 'Event Delegation برای دکمه‌های پویا',
            lang: 'html',
            source: `<ul id="todoList">
    <li><button type="button" data-action="done">انجام شد</button></li>
    <li><button type="button" data-action="delete">حذف</button></li>
</ul>

<script>
    const list = document.getElementById('todoList');

    list.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]');
        if (!button) return;

        if (button.dataset.action === 'delete') {
            button.closest('li').remove();
        } else {
            button.closest('li').classList.toggle('done');
        }
    });
</script>`
        },
        tip: 'برای عناصر تعاملی از button یا a با href استفاده کنید تا رویدادهای کیبورد به‌صورت بومی کار کنند. اگر onclick را روی div می‌گذارید، باید خودتان role، tabindex و پشتیبانی Enter/Space را اضافه کنید؛ معمولاً کار درستی نیست.'
    },
    {
        id: 'html-colors-reference',
        num: '102',
        title: 'HTML Colors',
        group: 'HTML References',
        summary: 'رنگ در HTML با CSS تعیین می‌شود. این مرجع فرمت‌های اصلی رنگ، نمونه‌های نام‌دار و نکات کنتراست را کنار هم می‌آورد تا انتخاب رنگ برای متن، پس‌زمینه و کادرها ساده‌تر شود.',
        points: [
            'فرمت‌های اصلی CSS: نام رنگ، HEX (#RRGGBB یا #RGB و نسخه آلفا)، rgb()/rgba()، hsl()/hsla() و فرمت‌های مدرن مثل hwb()، lab()، lch() و oklch().',
            'در HEX هر جفت رقم کانال‌های قرمز، سبز و آبی را از 00 تا FF نشان می‌دهد؛ در فرم هشت‌رقمی دو رقم آخر شفافیت است.',
            'در rgb() می‌توان از اعداد 0 تا 255 یا درصد استفاده کرد؛ در CSS مدرن جداکننده فاصله و اسلش برای آلفا رایج است: rgb(4 120 87 / 50%).',
            'در hsl() مقدار Hue زاویه 0 تا 360، Saturation و Lightness درصد هستند؛ تغییر روشنایی با HSL ساده‌تر است.',
            'برای متن روی پس‌زمینه رنگی، کنتراست WCAG را رعایت کنید: حداقل 4.5:1 برای متن معمولی و 3:1 برای متن بزرگ.',
            'رنگ را تنها حامل اطلاعات نکنید؛ خطای فرم یا وضعیت را با متن، آیکون یا الگو هم نشان دهید.',
            'برای یکدستی و پشتیبانی از حالت تیره، رنگ‌ها را در متغیرهای CSS تعریف کنید و در media query مربوط به prefers-color-scheme بازتعریف کنید.'
        ],
        table: {
            headers: ['نام رنگ', 'HEX', 'RGB', 'HSL', 'نمونه کاربرد'],
            rows: [
                ['black', '#000000', 'rgb(0, 0, 0)', 'hsl(0, 0%, 0%)', 'متن اصلی در حالت روشن'],
                ['white', '#FFFFFF', 'rgb(255, 255, 255)', 'hsl(0, 0%, 100%)', 'پس‌زمینه کارت'],
                ['red', '#FF0000', 'rgb(255, 0, 0)', 'hsl(0, 100%, 50%)', 'هشدار یا خطا همراه با متن'],
                ['green', '#008000', 'rgb(0, 128, 0)', 'hsl(120, 100%, 25%)', 'پیام موفقیت با کنتراست کافی'],
                ['blue', '#0000FF', 'rgb(0, 0, 255)', 'hsl(240, 100%, 50%)', 'لینک پیش‌فرض مرورگر'],
                ['yellow', '#FFFF00', 'rgb(255, 255, 0)', 'hsl(60, 100%, 50%)', 'هایلایت با متن تیره'],
                ['orange', '#FFA500', 'rgb(255, 165, 0)', 'hsl(39, 100%, 50%)', 'نشانگر هشدار غیربحاتی'],
                ['purple', '#800080', 'rgb(128, 0, 128)', 'hsl(300, 100%, 25%)', 'رنگ برند یا لینک بازدیدشده'],
                ['teal', '#008080', 'rgb(0, 128, 128)', 'hsl(180, 100%, 25%)', 'رنگ برند آرام'],
                ['navy', '#000080', 'rgb(0, 0, 128)', 'hsl(240, 100%, 25%)', 'پس‌زمینه تیره و متن روشن'],
                ['gray', '#808080', 'rgb(128, 128, 128)', 'hsl(0, 0%, 50%)', 'متن کم‌اهمیت با احتیاط کنتراست'],
                ['tomato', '#FF6347', 'rgb(255, 99, 71)', 'hsl(9, 100%, 64%)', 'رنگ تاکیدی گرم'],
                ['rebeccapurple', '#663399', 'rgb(102, 51, 153)', 'hsl(270, 50%, 40%)', 'رنگ تاکیدی با کنتراست خوب'],
                ['slategray', '#708090', 'rgb(112, 128, 144)', 'hsl(210, 13%, 50%)', 'متن فرعی روی پس‌زمینه روشن']
            ]
        },
        code: {
            caption: 'متغیرهای رنگ و کنتراست در CSS',
            lang: 'html',
            source: `<style>
    :root {
        --bg: #f8fafc;
        --surface: #ffffff;
        --text: #1e293b;
        --muted: #475569;
        --brand: #047857;
        --brand-contrast: #ffffff;
        --danger: #b91c1c;
    }

    body {
        background: var(--bg);
        color: var(--text);
    }

    .card {
        background: var(--surface);
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        padding: 18px;
    }

    .btn-primary {
        background: var(--brand);
        color: var(--brand-contrast);
    }

    .error {
        color: var(--danger);
        font-weight: 600;
    }
</style>

<div class="card">
    <p>متن اصلی با کنتراست بالا روی کارت روشن.</p>
    <p class="error">⚠ این فیلد الزامی است.</p>
    <button class="btn-primary" type="button">ذخیره</button>
</div>`
        },
        tip: 'نام رنگ‌ها و کدهای HEX را از یک ابزار معتبر انتخاب کنید و همیشه کنتراست نهایی را با پس‌زمینه واقعی بسنجید. رنگ پس‌زمینه تصویر یا گرادیان با رنگ ثابت یکسان رفتار نمی‌کند.'
    },
    {
        id: 'html-canvas-reference',
        num: '103',
        title: 'HTML Canvas',
        group: 'HTML References',
        summary: 'Canvas یک سطح ترسیم پیکسلی است که با JavaScript و Context آن شکل‌ها، متن، تصاویر و انیمیشن‌ها را می‌کشید. این مرجع متدها و ویژگی‌های پرکاربرد 2D Context را همراه با نکات اندازه، دسترس‌پذیری و کارایی مرور می‌کند.',
        points: [
            'Canvas به‌تنهایی محتوا ندارد؛ باید با getContext("2d") یا WebGL آن را ترسیم کنید.',
            'مختصات از گوشه بالا-چپ (0,0) شروع می‌شود و محور x به راست و y به پایین است.',
            'بین ترسیم شکل‌های جداگانه با beginPath() مسیر جدید شروع کنید؛ در غیر این صورت مسیرهای قبلی دوباره رسم می‌شوند.',
            'برای نمایش شارپ در نمایشگرهای پرتراکم (Retina)، اندازه بوم را با devicePixelRatio بزرگ کنید و سپس context را مقیاس دهید.',
            'Canvas برای صفحه‌خوان محتوای معنایی ندارد؛ نقش و برچسب مناسب بگذارید و داده یا توضیح جایگزین در متن صفحه ارائه دهید.',
            'در انیمیشن‌ها از requestAnimationFrame استفاده کنید و در صورت تغییر اندازه یا پاک کردن، وضعیت را با save/restore مدیریت کنید.',
            'برای تصاویر خارجی روی canvas از مبدأ امن استفاده کنید؛ تصاویر crossorigin بدون CORS مناسب ممکن است canvas را آلوده کنند و خواندن پیکسل را محدود کنند.'
        ],
        table: {
            headers: ['عضو Canvas 2D', 'نوع', 'کارکرد'],
            rows: [
                ['getContext("2d")', 'متد', 'دریافت شیء ترسیم دوبعدی'],
                ['fillStyle / strokeStyle', 'ویژگی', 'رنگ یا گرادیان پر کردن و خط دور'],
                ['lineWidth / lineCap / lineJoin', 'ویژگی', 'ضخامت و شکل انتهای خط'],
                ['globalAlpha', 'ویژگی', 'شفافیت کلی ترسیم'],
                ['font / textAlign / textBaseline', 'ویژگی', 'تنظیمات متن'],
                ['fillRect(x, y, w, h)', 'متد', 'رسم مستطیل پر'],
                ['strokeRect(x, y, w, h)', 'متد', 'رسم کادر مستطیل'],
                ['clearRect(x, y, w, h)', 'متد', 'پاک کردن بخشی از بوم'],
                ['beginPath() / closePath()', 'متد', 'شروع و بستن مسیر جدید'],
                ['moveTo(x, y) / lineTo(x, y)', 'متد', 'حرکت و رسم خط در مسیر'],
                ['arc(x, y, r, start, end, ccw)', 'متد', 'رسم کمان یا دایره'],
                ['rect(x, y, w, h)', 'متد', 'افزودن مستطیل به مسیر'],
                ['fill() / stroke()', 'متد', 'پر کردن یا ترسیم خط دور مسیر'],
                ['fillText(text, x, y)', 'متد', 'رسم متن پر'],
                ['measureText(text)', 'متد', 'اندازه‌گیری عرض متن'],
                ['drawImage(image, dx, dy, dw, dh)', 'متد', 'رسم تصویر یا canvas دیگر'],
                ['createLinearGradient()', 'متد', 'ساخت گرادیان خطی'],
                ['translate() / rotate() / scale()', 'متد', 'تبدیل مختصات ترسیم'],
                ['save() / restore()', 'متد', 'ذخیره و بازگردانی وضعیت ترسیم'],
                ['shadowColor / shadowBlur / shadowOffsetX/Y', 'ویژگی', 'افزودن سایه'],
                ['clip()', 'متد', 'محدود کردن ترسیم به مسیر جاری'],
                ['requestAnimationFrame()', 'API مرتبط', 'هماهنگ کردن انیمیشن با نرخ تازه‌سازی نمایشگر'],
                ['toDataURL() / toBlob()', 'متد Canvas', 'خروجی گرفتن از بوم به‌صورت تصویر']
            ]
        },
        code: {
            caption: 'بوم با پشتیبانی نمایشگر پرتراکم',
            lang: 'html',
            source: `<canvas id="salesChart" width="600" height="300"
        role="img" aria-label="نمودار میله‌ای فروش سه ماه: فروردین ۴۰، اردیبهشت ۵۵، خرداد ۷۰">
    نمودار فروش: فروردین ۴۰، اردیبهشت ۵۵، خرداد ۷۰
</canvas>

<script>
    const canvas = document.getElementById('salesChart');
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const width = 600;
    const height = 300;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.scale(dpr, dpr);

    const data = [
        { label: 'فروردین', value: 40 },
        { label: 'اردیبهشت', value: 55 },
        { label: 'خرداد', value: 70 }
    ];

    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, width, height);

    data.forEach((item, index) => {
        const barHeight = item.value * 3;
        const x = 70 + index * 160;
        const y = height - 50 - barHeight;

        ctx.fillStyle = '#047857';
        ctx.fillRect(x, y, 90, barHeight);

        ctx.fillStyle = '#1e293b';
        ctx.font = '14px Tahoma';
        ctx.textAlign = 'center';
        ctx.fillText(item.label, x + 45, height - 20);
        ctx.fillText(String(item.value), x + 45, y - 10);
    });
</script>`
        },
        tip: 'اگر شکل شما اطلاعات مهمی را نشان می‌دهد، همان اطلاعات را در متن اطراف یا جدول هم ارائه دهید. Canvas به‌خودی‌خود برای صفحه‌خوان قابل خواندن نیست و متن جایگزین داخل تگ فقط در مرورگرهای بدون پشتیبانی نمایش داده می‌شود.'
    },
    {
        id: 'html-media-reference',
        num: '104',
        title: 'HTML Audio/Video',
        group: 'HTML References',
        summary: 'این مرجع عناصر video، audio، source و track و صفت‌ها، متدها، رویدادها و فرمت‌های رایج رسانه را مرور می‌کند. هدف ارائه رسانه با کنترل کاربر، زیرنویس و منابع جایگزین است.',
        points: [
            'برای هر رسانه حداقل یک منبع جایگزین با source و type معرفی کنید و متن fallback داخل تگ بنویسید.',
            'صفت controls برای دسترسی کاربر ضروری است؛ پخش خودکار فقط در صورت نیاز واقعی و معمولاً همراه muted مجاز است.',
            'زیرنویس را با track و فایل WebVTT ارائه دهید؛ kind="captions" برای گفتار و صداهای مهم و kind="subtitles" برای ترجمه است.',
            'برای جلوگیری از پرش چیدمان، width و height یا aspect-ratio تعیین کنید و poster تصویر پیش‌نمایش ویدئو را مشخص کند.',
            'فرمت‌های رایج ویدئو: MP4 با کدک‌های H.264/AAC پشتیبانی گسترده، WebM با VP8/VP9/Opus و Ogg با Theora/Vorbis پشتیبانی محدودتر.',
            'فرمت‌های رایج صدا: MP3، OGG و WAV؛ MP3 گسترده‌ترین پشتیبانی را دارد و WAV حجم بیشتری می‌گیرد.',
            'برای دسترسی به کنترل‌ها با JavaScript از متدهای play()، pause()، load() و رویدادهای play، pause، ended و timeupdate استفاده کنید؛ play() ممکن است Promise برگرداند و رد شود.'
        ],
        table: {
            headers: ['مورد', 'نوع', 'توضیح'],
            rows: [
                ['<video>', 'عنصر', 'پخش ویدئو با امکان controls، poster، width/height'],
                ['<audio>', 'عنصر', 'پخش فایل صوتی؛ رابط کاربری فقط با controls دیده می‌شود'],
                ['<source>', 'عنصر', 'منبع جایگزین با src و type'],
                ['<track>', 'عنصر', 'افزودن زیرنویس، توضیح، فصل یا متادیتا'],
                ['controls', 'صفت', 'نمایش کنترل‌های بومی پخش'],
                ['autoplay', 'صفت', 'پخش خودکار؛ معمولاً فقط با muted مجاز است'],
                ['muted', 'صفت', 'شروع بی‌صدا'],
                ['loop', 'صفت', 'تکرار پخش پس از پایان'],
                ['poster', 'صفت video', 'تصویر پیش‌نمایش قبل از پخش'],
                ['preload', 'صفت', 'none، metadata یا auto برای میزان بارگذاری اولیه'],
                ['playsinline', 'صفت video', 'پخش درون‌خطی در مرورگرهای موبایل'],
                ['crossorigin', 'صفت', 'نحوه ارسال اعتبار برای منابع CORS'],
                ['kind', 'صفت track', 'captions، subtitles، descriptions، chapters یا metadata'],
                ['src / srclang / label / default', 'صفت track', 'فایل زیرنویس، زبان، نام منو و فعال بودن پیش‌فرض'],
                ['play() / pause()', 'متد', 'شروع و توقف پخش'],
                ['load()', 'متد', 'بارگذاری مجدد منبع رسانه'],
                ['canPlayType(type)', 'متد', 'بررسی تقریبی پشتیبانی فرمت'],
                ['currentTime / duration', 'ویژگی', 'زمان جاری و طول رسانه بر حسب ثانیه'],
                ['volume / muted / playbackRate', 'ویژگی', 'صدا، بی‌صدا بودن و سرعت پخش'],
                ['paused / ended', 'ویژگی', 'وضعیت توقف یا پایان پخش'],
                ['loadedmetadata', 'رویداد', 'آماده شدن اطلاعات ابعاد و مدت'],
                ['canplay / canplaythrough', 'رویداد', 'قابل پخش بودن رسانه'],
                ['play / pause / ended', 'رویداد', 'تغییر وضعیت پخش'],
                ['timeupdate', 'رویداد', 'به‌روزرسانی زمان جاری'],
                ['error', 'رویداد', 'خطا در بارگذاری یا پخش'],
                ['MP4 (H.264/AAC)', 'فرمت ویدئو', 'پشتیبانی بسیار گسترده در مرورگرها و دستگاه‌ها'],
                ['WebM (VP8/VP9/Opus)', 'فرمت ویدئو', 'باز و مناسب وب؛ پشتیبانی گسترده در مرورگرهای مدرن'],
                ['MP3 / OGG / WAV', 'فرمت صدا', 'MP3 گسترده؛ OGG باز؛ WAV بدون فشرده‌سازی سنگین'],
                ['WebVTT (.vtt)', 'فرمت زیرنویس', 'متن زمان‌بندی‌شده برای track']
            ]
        },
        code: {
            caption: 'ویدئو و صدا با منابع جایگزین و زیرنویس',
            lang: 'html',
            source: `<video controls width="640" height="360"
       poster="media/poster.jpg" preload="metadata" playsinline>
    <source src="media/lesson.mp4" type="video/mp4">
    <source src="media/lesson.webm" type="video/webm">
    <track kind="captions" src="media/lesson-fa.vtt"
           srclang="fa" label="فارسی" default>
    <track kind="subtitles" src="media/lesson-en.vtt"
           srclang="en" label="English">
    مرورگر شما از ویدئو پشتیبانی نمی‌کند.
    <a href="media/lesson.mp4">دانلود ویدئو</a>
</video>

<audio controls preload="metadata">
    <source src="media/podcast.mp3" type="audio/mpeg">
    <source src="media/podcast.ogg" type="audio/ogg">
    مرورگر شما از صدا پشتیبانی نمی‌کند.
    <a href="media/podcast.mp3">دانلود فایل صوتی</a>
</audio>`
        },
        extra: {
            caption: 'کنترل پخش با JavaScript و مدیریت خطا',
            lang: 'html',
            source: `<button id="playBtn" type="button">پخش / توقف</button>
<video id="player" controls width="480" preload="metadata">
    <source src="media/clip.mp4" type="video/mp4">
</video>
<p id="status" role="status"></p>

<script>
    const player = document.getElementById('player');
    const playBtn = document.getElementById('playBtn');
    const statusEl = document.getElementById('status');

    playBtn.addEventListener('click', async () => {
        if (player.paused) {
            try {
                await player.play();
                statusEl.textContent = 'در حال پخش';
            } catch (error) {
                statusEl.textContent = 'پخش ممکن نشد؛ دوباره تلاش کنید.';
            }
        } else {
            player.pause();
            statusEl.textContent = 'متوقف شد';
        }
    });
</script>`
        },
        tip: 'برای ویدئوی آموزشی، زیرنویس را همیشه ارائه دهید و آن را با صفحه‌خوان تست کنید. صفت autoplay را فقط وقتی به کار ببرید که کاربر انتظار پخش خودکار دارد و همیشه امکان توقف را فراهم کنید.'
    },
    {
        id: 'html-doctypes',
        num: '105',
        title: 'HTML Doctypes',
        group: 'HTML References',
        summary: 'اعلان DOCTYPE به مرورگر می‌گوید سند با کدام نسخه HTML نوشته شده و صفحه در کدام حالت پردازش شود. در HTML5 این اعلان بسیار ساده است: <!DOCTYPE html> و مرورگر را وارد حالت استاندارد می‌کند.',
        points: [
            '<!DOCTYPE html> باید اولین خط سند و قبل از عنصر html باشد؛ به بزرگی و کوچکی حروف حساس نیست، اما نوشتن lowercase رایج است.',
            'DOCTYPE در HTML5 یک اعلان است، نه تگ HTML؛ تگ پایانی ندارد و محتوای داخل آن تفسیر نمی‌شود.',
            'اگر DOCTYPE نباشد یا قدیمی و نادرست باشد، مرورگر ممکن است صفحه را در Quirks Mode پردازش کند؛ جعبه‌مدل CSS، اندازه‌ها و برخی ویژگی‌ها متفاوت می‌شوند.',
            'DOCTYPEهای طولانی HTML 4 و XHTML فقط برای نگهداری اسناد قدیمی معنا دارند؛ برای پروژه جدید از HTML5 استفاده کنید.',
            'DOCTYPE تعیین‌کننده انکودینگ یا زبان صفحه نیست؛ این کارها را به‌ترتیب meta charset و صفت lang روی html انجام می‌دهید.',
            'در XHTML قدیمی اعلان XML هم نوشته می‌شد، اما در HTML5 به آن نیازی نیست و می‌تواند مرورگرهای قدیمی را وارد Quirks Mode کند.'
        ],
        table: {
            headers: ['نوع سند', 'اعلان رایج', 'وضعیت'],
            rows: [
                ['HTML5', '<!DOCTYPE html>', 'استاندارد و توصیه‌شده برای همه پروژه‌های جدید'],
                ['HTML 4.01 Strict', '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">', 'قدیمی؛ فقط برای نگهداری اسناد تاریخی'],
                ['HTML 4.01 Transitional', '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN" "http://www.w3.org/TR/html4/loose.dtd">', 'قدیمی؛ اجازه عناصر ظاهری منسوخ را می‌داد'],
                ['XHTML 1.0 Strict', '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">', 'قدیمی؛ نیازمند سند XML well-formed'],
                ['XHTML 1.1', '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">', 'قدیمی و منسوخ'],
                ['بدون DOCTYPE', 'ندارد', 'مرورگر ممکن است وارد Quirks Mode شود']
            ]
        },
        code: {
            caption: 'ساختار درست ابتدای سند HTML5',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>سند استاندارد HTML5</title>
</head>
<body>
    <h1>سلام دنیا</h1>
</body>
</html>`
        },
        tip: 'اگر صفحه‌ای قدیمی رفتار عجیبی در اندازه‌ها و padding دارد، اول وجود DOCTYPE را در اولین خط بررسی کنید. همچنین DOCTYPE را داخل کامنت یا بعد از تگ html قرار ندهید.'
    },
    {
        id: 'html-character-sets-reference',
        num: '106',
        title: 'HTML Character Sets',
        group: 'HTML References',
        summary: 'مجموعه کاراکتر یا انکودینگ مشخص می‌کند مرورگر بایت‌های فایل را چگونه به کاراکترهای قابل نمایش تبدیل کند. UTF-8 استاندارد توصیه‌شده برای وب است و تقریباً همه زبان‌ها و نمادها را پوشش می‌دهد.',
        points: [
            'اعلان <meta charset="UTF-8"> باید در بخش head و در اوایل سند (در ۱۰۲۴ بایت اول) قرار گیرد تا مرورگر قبل از تفسیر محتوا انکودینگ را بداند.',
            'فایل را واقعاً با همان انکودینگی ذخیره کنید که در meta اعلام می‌کنید؛ عدم تطابق باعث کاراکترهای خراب یا mojibake می‌شود.',
            'ASCII فقط ۱۲۸ کاراکتر پایه انگلیسی را پوشش می‌دهد و برای فارسی، عربی و بیشتر زبان‌ها کافی نیست.',
            'UTF-8 یک انکودینگ یونیکد است و هر کاراکتر را با یک تا چهار بایت ذخیره می‌کند؛ برای فارسی معمولاً دو بایت برای هر حرف استفاده می‌شود.',
            'ISO-8859-1 و Windows-1252 برای زبان‌های اروپای غربی و Windows-1256 برای عربی/فارسی طراحی شده‌اند، اما استاندارد جهانی نیستند و نگهداری را سخت می‌کنند.',
            'UTF-16 کاراکترها را در دو بایت یا بیشتر ذخیره می‌کند و در وب برای فایل‌های HTML معمولاً توصیه نمی‌شود.',
            'BOM یا نشانه ترتیب بایت در UTF-8 اختیاری است؛ مرورگرها UTF-8 را بدون BOM هم تشخیص می‌دهند اگر meta درست باشد.'
        ],
        table: {
            headers: ['مجموعه کاراکتر', 'نوع / اندازه', 'پوشش', 'کاربرد امروز'],
            rows: [
                ['ASCII', '۷ بیت', 'حروف انگلیسی، اعداد و علائم پایه', 'پایه تاریخی؛ برای وب مدرن کافی نیست'],
                ['ISO-8859-1', '۸ بیت', 'اروپای غربی', 'قدیمی؛ در عمل مرورگرها آن را شبیه Windows-1252 تفسیر می‌کنند'],
                ['Windows-1252', '۸ بیت', 'اروپای غربی و علائم نگارشی', 'میراثی؛ برای پروژه جدید استفاده نشود'],
                ['Windows-1256', '۸ بیت', 'عربی و فارسی', 'منطقه‌ای و قدیمی؛ UTF-8 بهتر است'],
                ['UTF-8', '۱ تا ۴ بایت', 'کل یونیکد و همه زبان‌ها', 'استاندارد توصیه‌شده وب'],
                ['UTF-16', '۲ یا ۴ بایت', 'کل یونیکد', 'در وب HTML رایج نیست؛ برای برخی فرمت‌های داخلی'],
                ['UTF-8 با BOM', '۱ تا ۴ بایت + BOM', 'کل یونیکد', 'معمولاً لازم نیست و می‌تواند در برخی ابزارها مشکل بسازد']
            ]
        },
        code: {
            caption: 'اعلان UTF-8 و نمایش چندزبانه',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>نمایش چندزبانه</title>
</head>
<body>
    <p>سلام! این متن فارسی است.</p>
    <p lang="ar" dir="rtl">مرحبا! هذه فقرة عربیة.</p>
    <p lang="en" dir="ltr">Hello! This is an English paragraph.</p>
    <p lang="ja">こんにちは</p>
    <p>نمادها: € © ™ ✓ — 😀</p>
</body>
</html>`
        },
        tip: 'اگر کاراکترهای فارسی به‌صورت علامت سؤال یا حروف نامفهوم دیده می‌شوند، اول بررسی کنید فایل با UTF-8 ذخیره شده باشد، سپس meta charset در head قرار داشته باشد. کپی کردن متن از منابع مختلف می‌تواند کاراکترهای نامرئی یا جهتشکن وارد متن کند.'
    },
    {
        id: 'html-url-encode',
        num: '107',
        title: 'HTML URL Encode',
        group: 'HTML References',
        summary: 'URL Encoding یا Percent-Encoding کاراکترهای غیرمجاز، رزروشده و غیرانگلیسی را به شکل امن در آدرس تبدیل می‌کند. هر کاراکتر با علامت درصد و بایت‌های هگزادسیمال UTF-8 آن نمایش داده می‌شود.',
        points: [
            'کاراکترهای بدون محدودیت در URL شامل حروف انگلیسی A-Z و a-z، ارقام 0-9 و علائم - _ . ~ هستند.',
            'فاصله در URL معمولاً %20 می‌شود؛ در داده‌های فرم و query string، + هم می‌تواند نمایش فاصله باشد.',
            'کاراکترهای رزروشده مثل : / ? # [ ] @ ! $ & \' ( ) * + , ; = نقش نحوی دارند و اگر بخشی از داده باشند باید کدگذاری شوند.',
            'کاراکترهای غیرASCII مثل حروف فارسی در UTF-8 به چند بایت تبدیل و هر بایت با درصد کدگذاری می‌شود؛ مثلاً «س» می‌شود %D8%B3.',
            'در JavaScript از encodeURIComponent برای مقادیر کوئری و مسیرها و از encodeURI برای کل آدرس استفاده کنید؛ encodeURI کاراکترهای رزروشده را دست‌نخورده می‌گذارد.',
            'برای ساخت query string امن‌تر از URLSearchParams استفاده کنید و برای خواندن پارامترها هم همان API یا decodeURIComponent را به کار ببرید.',
            'URL Encoding روش رمزنگاری یا امنیت نیست؛ داده حساس را در URL قرار ندهید چون در تاریخچه مرورگر، لاگ سرور و Referer ممکن است ثبت شود.'
        ],
        table: {
            headers: ['کاراکتر', 'کدگذاری', 'توضیح'],
            rows: [
                ['فاصله', '%20', 'یا + در application/x-www-form-urlencoded'],
                ['!', '%21', 'کاراکتر رزروشده'],
                ['"', '%22', 'در کوئری و HTML باید کدگذاری شود'],
                ['#', '%23', 'شروع fragment در URL'],
                ['$', '%24', 'کاراکتر رزروشده'],
                ['%', '%25', 'خود درصد هم کدگذاری می‌شود'],
                ['&', '%26', 'جداکننده پارامترها'],
                ['\'', '%27', 'کاراکتر رزروشده'],
                ['( )', '%28 %29', 'کاراکترهای رزروشده'],
                ['+', '%2B', 'در query string به معنی فاصله تفسیر می‌شود'],
                ['/', '%2F', 'جداکننده مسیر'],
                [':', '%3A', 'جداکننده پروتکل و پورت'],
                [';', '%3B', 'جداکننده پارامتر'],
                ['=', '%3D', 'جداکننده نام و مقدار'],
                ['?', '%3F', 'شروع query string'],
                ['@', '%40', 'جداکننده اطلاعات کاربری'],
                ['[ ]', '%5B %5D', 'کاراکترهای رزروشده'],
                ['س', '%D8%B3', 'حرف فارسی در UTF-8'],
                ['آ', '%D8%A2', 'حرف فارسی در UTF-8'],
                ['سلام', '%D8%B3%D9%84%D8%A7%D9%85', 'کلمه فارسی در UTF-8'],
                ['آموزش', '%D8%A2%D9%85%D9%88%D8%B2%D8%B4', 'کلمه فارسی در UTF-8']
            ]
        },
        code: {
            caption: 'کدگذاری و رمزگشایی URL در JavaScript',
            lang: 'html',
            source: `<a href="search.html?q=%D8%A2%D9%85%D9%88%D8%B2%D8%B4%20HTML">
    جستجوی آموزش HTML
</a>

<script>
    const query = 'آموزش HTML & CSS';

    const encodedComponent = encodeURIComponent(query);
    console.log(encodedComponent);

    const url = new URL('https://example.com/search');
    url.searchParams.set('q', query);
    console.log(url.toString());

    const decoded = decodeURIComponent(encodedComponent);
    console.log(decoded);

    const params = new URLSearchParams('q=HTML+%D9%81%D8%A7%D8%B1%D8%B3%DB%8C');
    console.log(params.get('q')); // HTML فارسی
</script>`
        },
        tip: 'برای هر مقدار جداگانه از encodeURIComponent استفاده کنید، نه برای کل آدرس؛ وگرنه جداکننده‌هایی مثل & و = هم کدگذاری می‌شوند و ساختار query از بین می‌رود. در سمت سرور هم پارامترها را پس از decode اعتبارسنجی کنید.'
    },
    {
        id: 'html-language-codes',
        num: '108',
        title: 'HTML Language Codes',
        group: 'HTML References',
        summary: 'کد زبان مشخص می‌کند محتوای عنصر با چه زبانی نوشته شده است. HTML از تگ‌های زبان BCP 47 مثل fa، en-US یا zh-Hans استفاده می‌کند و آن را در صفت lang عنصر html یا عناصر داخلی قرار می‌دهد.',
        points: [
            'کدهای دوسطبی ISO 639-1 رایج‌ترین شکل هستند: fa برای فارسی، en برای انگلیسی، ar برای عربی، fr برای فرانسوی و de برای آلمانی.',
            'BCP 47 امکان ترکیب زبان و منطقه را می‌دهد: fa-IR فارسی ایران، en-US انگلیسی آمریکا، en-GB انگلیسی بریتانیا و pt-BR پرتغالی برزیل.',
            'برای زبان‌های دارای چند خط یا گونه، زیربرچسب خط یا گونه اضافه می‌شود: zh-Hans چینی ساده‌شده، zh-Hant سنتی و sr-Latn صربی لاتین.',
            'صفت lang روی html زبان کل صفحه را تعیین می‌کند و برای بخش‌های زبان متفاوت، روی همان عنصر والد یا متن قرار می‌گیرد.',
            'lang و dir دو مفهوم جدا هستند: lang زبان را می‌گوید و dir جهت متن را؛ fa و ar معمولاً با dir="rtl" و en با dir="ltr" استفاده می‌شوند.',
            'صفت lang به تلفظ صحیح صفحه‌خوان، انتخاب فونت، ترجمه خودکار و SEO کمک می‌کند؛ آن را حذف نکنید.',
            'برای متن‌های ناشناخته یا ورودی کاربر می‌توان از dir="auto" استفاده کرد تا جهت از محتوا تشخیص داده شود.'
        ],
        table: {
            headers: ['کد', 'زبان', 'جهت رایج متن', 'نمونه منطقه'],
            rows: [
                ['fa', 'فارسی', 'rtl', 'fa-IR'],
                ['en', 'انگلیسی', 'ltr', 'en-US, en-GB'],
                ['ar', 'عربی', 'rtl', 'ar-SA, ar-EG'],
                ['he', 'عبری', 'rtl', 'he-IL'],
                ['ur', 'اردو', 'rtl', 'ur-PK'],
                ['ps', 'پشتو', 'rtl', 'ps-AF'],
                ['ckb', 'کردی سورانی', 'rtl', 'ckb-IQ'],
                ['az', 'ترکی آذربایجانی', 'ltr', 'az-AZ'],
                ['tr', 'ترکی استانبولی', 'ltr', 'tr-TR'],
                ['fr', 'فرانسوی', 'ltr', 'fr-FR, fr-CA'],
                ['de', 'آلمانی', 'ltr', 'de-DE, de-AT'],
                ['es', 'اسپانیایی', 'ltr', 'es-ES, es-MX'],
                ['it', 'ایتالیایی', 'ltr', 'it-IT'],
                ['pt', 'پرتغالی', 'ltr', 'pt-BR, pt-PT'],
                ['nl', 'هلندی', 'ltr', 'nl-NL'],
                ['sv', 'سوئدی', 'ltr', 'sv-SE'],
                ['ru', 'روسی', 'ltr', 'ru-RU'],
                ['uk', 'اوکراینی', 'ltr', 'uk-UA'],
                ['hi', 'هندی', 'ltr', 'hi-IN'],
                ['zh', 'چینی', 'ltr', 'zh-CN, zh-Hans'],
                ['ja', 'ژاپنی', 'ltr', 'ja-JP'],
                ['ko', 'کره‌ای', 'ltr', 'ko-KR'],
                ['id', 'اندونزیایی', 'ltr', 'id-ID'],
                ['el', 'یونانی', 'ltr', 'el-GR'],
                ['pl', 'لهستانی', 'ltr', 'pl-PL']
            ]
        },
        code: {
            caption: 'زبان و جهت صفحه و بخش‌های چندزبانه',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa-IR" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>صفحه چندزبانه</title>
</head>
<body>
    <h1>سلام! این صفحه فارسی است.</h1>

    <p lang="en" dir="ltr">This paragraph is in English.</p>

    <p>
        کلمه انگلیسی
        <span lang="en" dir="ltr">accessibility</span>
        در متن فارسی جهت درست را حفظ می‌کند.
    </p>

    <p lang="ar" dir="rtl">هذه فقرة باللغة العربية.</p>

    <p>نام کاربر: <bdi>Ahmed_2025</bdi></p>
</body>
</html>`
        },
        tip: 'کد زبان را از فهرست رسمی IANA Language Subtag Registry یا نمونه‌های MDN بردارید. برای فارسی، fa کافی است؛ افزودن IR فقط وقتی لازم است که منطقه اهمیت داشته باشد، مثل تفاوت نویسه‌ها یا تاریخ.'
    },
    {
        id: 'html-country-codes',
        num: '109',
        title: 'HTML Country Codes',
        group: 'HTML References',
        summary: 'کد کشورهای ISO 3166-1 alpha-2 کدهای دوسطبی مثل IR، US و DE هستند. در HTML معمولاً به‌عنوان بخش منطقه در تگ زبان BCP 47 مثل fa-IR یا en-US استفاده می‌شوند، نه به‌عنوان کد تلفن یا کد پستی.',
        points: [
            'کد کشور دو حرفی ISO 3166-1 alpha-2 استاندارد رایج در وب است؛ کد سه‌حرفی alpha-3 و کد عددی هم وجود دارد.',
            'در تگ زبان BCP 47، کد کشور بعد از خط تیره می‌آید: fa-IR، en-US، ar-SA، pt-BR.',
            'کد کشور در HTML صفت مخصوصی ندارد؛ کاربرد اصلی آن در مقدار lang، داده‌های ساختاریافته، فرم‌ها و APIهاست.',
            'کد کشور با پیشوند تلفن بین‌المللی یکی نیست: مثلاً IR کد کشور ایران است اما پیشوند تلفن ایران +98 است.',
            'اگر فقط زبان اهمیت دارد و منطقه مهم نیست از کد دوحرفی زبان استفاده کنید؛ مثلاً lang="fa" ساده‌تر از fa-IR است.',
            'کد کشور را از فهرست رسمی ISO یا منابع معتبر مثل کتابخانه‌های استاندارد کشورها بگیرید و در داده‌های خود ثابت نگه دارید.'
        ],
        table: {
            headers: ['کد', 'کشور / منطقه', 'نمونه تگ زبان'],
            rows: [
                ['IR', 'ایران', 'fa-IR'],
                ['AF', 'افغانستان', 'fa-AF, ps-AF'],
                ['IQ', 'عراق', 'ar-IQ, ckb-IQ'],
                ['SA', 'عربستان سعودی', 'ar-SA'],
                ['AE', 'امارات متحده عربی', 'ar-AE'],
                ['QA', 'قطر', 'ar-QA'],
                ['KW', 'کویت', 'ar-KW'],
                ['OM', 'عمان', 'ar-OM'],
                ['TR', 'ترکیه', 'tr-TR'],
                ['AZ', 'جمهوری آذربایجان', 'az-AZ'],
                ['PK', 'پاکستان', 'ur-PK, en-PK'],
                ['IN', 'هند', 'hi-IN, en-IN'],
                ['US', 'ایالات متحده آمریکا', 'en-US'],
                ['GB', 'بریتانیا', 'en-GB'],
                ['CA', 'کانادا', 'en-CA, fr-CA'],
                ['DE', 'آلمان', 'de-DE'],
                ['FR', 'فرانسه', 'fr-FR'],
                ['IT', 'ایتالیا', 'it-IT'],
                ['ES', 'اسپانیا', 'es-ES'],
                ['NL', 'هلند', 'nl-NL'],
                ['SE', 'سوئد', 'sv-SE'],
                ['CH', 'سوئیس', 'de-CH, fr-CH, it-CH'],
                ['RU', 'روسیه', 'ru-RU'],
                ['UA', 'اوکراین', 'uk-UA'],
                ['PL', 'لهستان', 'pl-PL'],
                ['EG', 'مصر', 'ar-EG'],
                ['LB', 'لبنان', 'ar-LB'],
                ['SY', 'سوریه', 'ar-SY'],
                ['JO', 'اردن', 'ar-JO'],
                ['PS', 'فلسطین', 'ar-PS'],
                ['CN', 'چین', 'zh-CN'],
                ['JP', 'ژاپن', 'ja-JP'],
                ['KR', 'کره جنوبی', 'ko-KR'],
                ['AU', 'استرالیا', 'en-AU'],
                ['BR', 'برزیل', 'pt-BR'],
                ['MX', 'مکزیک', 'es-MX']
            ]
        },
        code: {
            caption: 'استفاده از کد کشور در تگ زبان و فرم',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa-IR" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>نمونه کد کشور</title>
</head>
<body>
    <p lang="en-US">This text uses American English.</p>
    <p lang="en-GB">This text uses British English.</p>
    <p lang="ar-SA" dir="rtl">هذا النص بالعربية السعودية.</p>

    <label for="country">کشور محل سکونت:</label>
    <select id="country" name="country" autocomplete="country">
        <option value="IR">ایران</option>
        <option value="DE">آلمان</option>
        <option value="CA">کانادا</option>
        <option value="US">ایالات متحده</option>
    </select>
</body>
</html>`
        },
        tip: 'در فرم‌ها مقدار value را همان کد استاندارد دوحرفی بگذارید و متن نمایشی را فارسی بنویسید؛ این کار پردازش داده در سرور و یکدستی با APIها را ساده می‌کند. برای کد کشور و کد زبان از یک منبع معتبر استفاده کنید و حدس نزنید.'
    },
    {
        id: 'http-status-codes',
        num: '110',
        title: 'HTTP Status Codes',
        group: 'HTML References',
        summary: 'کدهای وضعیت HTTP پاسخ سرور را به مرورگر یا کلاینت توصیف می‌کنند: درخواست موفق بود، به جای دیگری منتقل شد، خطای کلاینت رخ داد یا خطای سرور. این کدها بخشی از HTML نیستند اما در تعامل فرم‌ها، لینک‌ها و Fetch API نقش کلیدی دارند.',
        points: [
            'کد وضعیت یک عدد سه‌رقمی است که در خط اول پاسخ HTTP می‌آید و همراه متن توضیحی است؛ مثلاً 200 OK.',
            'گروه 1xx اطلاعاتی، 2xx موفقیت، 3xx تغییر مسیر، 4xx خطای کلاینت و 5xx خطای سرور هستند.',
            '200 موفقیت عمومی، 201 ساخته شدن منبع، 204 موفقیت بدون محتوا و 304 استفاده از کش مرورگر هستند.',
            '301 و 308 انتقال دائمی و 302 و 307 انتقال موقت هستند؛ 307 و 308 روش و بدنه درخواست را حفظ می‌کنند.',
            '400 درخواست نامعتبر، 401 نیاز به احراز هویت، 403 عدم اجازه، 404 پیدا نشدن منبع، 409 تعارض، 422 داده نامعتبر و 429 محدودیت نرخ درخواست هستند.',
            '500 خطای داخلی سرور، 502 پاسخ نامعتبر از سرور بالادستی، 503 سرویس در دسترس نیست و 504 مهلت پاسخ سرور بالادستی تمام شده است.',
            'در JavaScript، fetch برای کدهای 4xx و 5xx خطا پرتاب نمی‌کند؛ باید خودتان response.ok یا response.status را بررسی کنید و متن خطا را امن نمایش دهید.'
        ],
        table: {
            headers: ['کد', 'نام رایج', 'معنی و کاربرد'],
            rows: [
                ['100', 'Continue', 'ادامه ارسال بدنه درخواست (اطلاعاتی)'],
                ['200', 'OK', 'درخواست موفق بود و پاسخ محتوا دارد'],
                ['201', 'Created', 'منبع جدید با موفقیت ساخته شد (مثلاً پس از POST)'],
                ['204', 'No Content', 'موفق بود اما بدنه پاسخ ندارد (مثلاً پس از DELETE)'],
                ['301', 'Moved Permanently', 'منبع برای همیشه به آدرس جدید منتقل شده است'],
                ['302', 'Found', 'انتقال موقت به آدرس دیگر'],
                ['304', 'Not Modified', 'محتوای کش‌شده هنوز معتبر است'],
                ['307', 'Temporary Redirect', 'انتقال موقت با حفظ روش و بدنه درخواست'],
                ['308', 'Permanent Redirect', 'انتقال دائمی با حفظ روش و بدنه درخواست'],
                ['400', 'Bad Request', 'ساختار درخواست یا داده ارسالی نامعتبر است'],
                ['401', 'Unauthorized', 'احراز هویت لازم است یا اعتبارنامه نامعتبر است'],
                ['403', 'Forbidden', 'سرور درخواست را فهمید اما اجازه دسترسی نمی‌دهد'],
                ['404', 'Not Found', 'منبع در آدرس درخواستی پیدا نشد'],
                ['405', 'Method Not Allowed', 'روش HTTP برای این مسیر مجاز نیست'],
                ['408', 'Request Timeout', 'کلاینت در مهلت تعیین‌شده درخواست را کامل نکرد'],
                ['409', 'Conflict', 'تعارض با وضعیت فعلی منبع (مثلاً ایمیل تکراری)'],
                ['410', 'Gone', 'منبع حذف شده و دیگر در دسترس نیست'],
                ['415', 'Unsupported Media Type', 'نوع محتوای ارسالی پشتیبانی نمی‌شود'],
                ['422', 'Unprocessable Content', 'ساختار درست است اما معنای داده نامعتبر است'],
                ['429', 'Too Many Requests', 'تعداد درخواست‌ها بیش از حد مجاز است؛ Retry-After را ببینید'],
                ['500', 'Internal Server Error', 'خطای پیش‌بینی‌نشده در سرور'],
                ['502', 'Bad Gateway', 'پاسخ نامعتبر از سرور واسط یا بالادستی'],
                ['503', 'Service Unavailable', 'سرور موقتاً آماده پاسخ‌دهی نیست یا بار زیادی دارد'],
                ['504', 'Gateway Timeout', 'سرور بالادستی در مهلت مقرر پاسخ نداد']
            ]
        },
        code: {
            caption: 'بررسی وضعیت پاسخ در Fetch API',
            lang: 'html',
            source: `<p id="status" role="status"></p>

<script>
    async function loadProfile() {
        const statusEl = document.getElementById('status');
        statusEl.textContent = 'در حال بارگذاری...';

        try {
            const response = await fetch('/api/profile');

            if (response.status === 401) {
                statusEl.textContent = 'برای مشاهده پروفایل ابتدا وارد شوید.';
                return;
            }

            if (response.status === 404) {
                statusEl.textContent = 'پروفایل پیدا نشد.';
                return;
            }

            if (!response.ok) {
                throw new Error('HTTP ' + response.status);
            }

            const data = await response.json();
            statusEl.textContent = 'پروفایل ' + data.name + ' بارگذاری شد.';
        } catch (error) {
            statusEl.textContent = 'ارتباط با سرور برقرار نشد یا پاسخ نامعتبر بود.';
            console.error(error);
        }
    }

    loadProfile();
</script>`
        },
        tip: 'کد وضعیت درست را انتخاب کنید تا کلاینت‌ها و ابزارهای پایش رفتار درست را بفهمند؛ مثلاً برای خطای اعتبارسنجی فرم معمولاً 422 یا 400 مناسب است، نه 200 با متن خطا. پیام خطای خام سرور را بدون بررسی به کاربر نشان ندهید.'
    },
    {
        id: 'http-request-methods',
        num: '111',
        title: 'HTTP Request Methods',
        group: 'HTML References',
        summary: 'متد HTTP مشخص می‌کند کلاینت می‌خواهد چه کاری روی منبع انجام دهد: خواندن، ساخت، جایگزینی، ویرایش یا حذف. HTML فرم‌ها فقط GET و POST دارند، اما JavaScript با Fetch می‌تواند از متدهای دیگر هم استفاده کند.',
        points: [
            'GET داده را می‌خواند و پارامترها را در URL می‌فرستد؛ نباید تغییر ایجاد کند و برای داده غیرحساس و قابل کش مناسب است.',
            'POST داده را در بدنه درخواست می‌فرستد و برای ساخت منبع یا عملیات غیرidempotent استفاده می‌شود؛ POST به‌تنهایی رمزنگاری یا امنیت ایجاد نمی‌کند.',
            'PUT منبع را به‌طور کامل جایگزین می‌کند و DELETE آن را حذف می‌کند؛ PATCH تغییرات جزئی را اعمال می‌کند.',
            'متدهای امن (Safe) مثل GET، HEAD و OPTIONS فقط خواندنی هستند؛ متدهای idempotent مثل GET، PUT، DELETE، HEAD و OPTIONS با تکرار همان نتیجه را می‌دهند (POST و PATCH معمولاً نه).',
            'HEAD مثل GET است اما فقط هدرها را برمی‌گرداند و برای بررسی وجود منبع یا اندازه فایل کاربرد دارد.',
            'OPTIONS قابلیت‌های ارتباطی سرور و درخواست‌های CORS preflight را بررسی می‌کند؛ CONNECT برای تونل‌سازی و TRACE برای تشخیص استفاده می‌شود و معمولاً غیرفعال است.',
            'در فرم HTML صفت method فقط GET و POST (و dialog برای بستن دیالوگ) را پشتیبانی می‌کند؛ برای PUT/PATCH/DELETE از Fetch یا فرم‌های پشتیبانی‌شده توسط فریم‌ورک استفاده کنید.'
        ],
        table: {
            headers: ['متد', 'بدنه دارد؟', 'امن؟', 'Idempotent؟', 'کاربرد اصلی'],
            rows: [
                ['GET', 'خیر (معمولاً)', 'بله', 'بله', 'خواندن منبع یا جستجو با پارامترهای URL'],
                ['POST', 'بله', 'خیر', 'خیر', 'ساخت منبع، ثبت‌نام، ارسال فرم'],
                ['PUT', 'بله', 'خیر', 'بله', 'جایگزینی کامل منبع در آدرس مشخص'],
                ['PATCH', 'بله', 'خیر', 'معمولاً خیر', 'اعمال تغییرات جزئی روی منبع'],
                ['DELETE', 'اختیاری', 'خیر', 'بله', 'حذف منبع'],
                ['HEAD', 'خیر', 'بله', 'بله', 'دریافت هدرها بدون بدنه پاسخ'],
                ['OPTIONS', 'خیر', 'بله', 'بله', 'بررسی متدهای مجاز و CORS preflight'],
                ['CONNECT', 'خیر', 'خیر', 'خیر', 'ساخت تونل شبکه (پراکسی)'],
                ['TRACE', 'خیر', 'بله', 'بله', 'بازتاب درخواست برای عیب‌یابی؛ معمولاً غیرفعال']
            ]
        },
        code: {
            caption: 'درخواست‌های GET، POST، PUT و DELETE با Fetch',
            lang: 'html',
            source: `<script>
    async function request(url, options) {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }
        return response.status === 204 ? null : response.json();
    }

    // خواندن
    const users = await request('/api/users');

    // ساخت منبع جدید
    const created = await request('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'سارا', email: 'sara@example.com' })
    });

    // جایگزینی کامل منبع
    await request('/api/users/42', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'سارا محمدی', email: 'sara@example.com' })
    });

    // حذف منبع
    await request('/api/users/42', { method: 'DELETE' });
</script>`
        },
        tip: 'قبل از استفاده از متدهای غیر GET/POST، پشتیبانی سمت سرور و CORS را بررسی کنید. فرم‌های حساس را با HTTPS و محافظت CSRF ارسال کنید؛ روش HTTP به‌تنهایی جلوی حملات را نمی‌گیرد.'
    },
    {
        id: 'px-to-em-converter',
        num: '112',
        title: 'PX to EM Converter',
        group: 'HTML References',
        summary: 'پیکسل (px) واحد مطلق CSS و em واحدی نسبی بر اساس اندازه فونت است. تبدیل px به em به اندازه فونت پایه وابسته است: مقدار em برابر است با مقدار px تقسیم بر فونت پایه. این درس فرمول، جدول تبدیل و یک مبدل کوچک قابل اجرا را ارائه می‌دهد.',
        points: [
            'px در CSS یک واحد مطلق منطقی است و معمولاً با اندازه پیکسل نمایشگر مرتبط است؛ برای ابعاد ریز مثل border و سایه رایج است.',
            'برای ویژگی font-size، هر 1em برابر اندازه فونت عنصر والد است؛ برای ویژگی‌های دیگر مثل width و padding، 1em برابر اندازه فونت خود عنصر است.',
            'rem همیشه نسبت به اندازه فونت عنصر ریشه html است و به همین دلیل پیش‌بینی‌پذیرتر از em در ساختارهای تودرتوست.',
            'اگر font-size ریشه را روی html تغییر دهید، remها تنظیم می‌شوند؛ این ویژگی برای احترام به تنظیمات بزرگ‌نمایی کاربر مفید است.',
            'فرمول تبدیل در پایه ۱۶ پیکسل: em = px / 16. مثلاً 24px برابر 1.5em و 14px برابر 0.875em است.',
            'اعداد em را گرد نکنید مگر در نمایش نهایی؛ گرد کردن زیاد در تودرتویی باعث خطای انباشته می‌شود.',
            'در em تودرتو، مقدارها ضرب می‌شوند: اگر والد 1.25em (20px) و فرزند 1.2em باشد، اندازه فرزند 24px می‌شود.',
            'اندازه فونت پیش‌فرض مرورگر معمولاً 16px است، اما کاربر می‌تواند آن را تغییر دهد؛ برای طراحی دسترس‌پذیر به 16px به‌عنوان مقدار ثابت تکیه نکنید.'
        ],
        table: {
            headers: ['px (پایه 16)', 'em', 'rem', 'کاربرد نمونه'],
            rows: [
                ['8px', '0.5em', '0.5rem', 'فاصله کوچک'],
                ['10px', '0.625em', '0.625rem', 'متن ریز جانبی'],
                ['12px', '0.75em', '0.75rem', 'یادداشت و caption'],
                ['14px', '0.875em', '0.875rem', 'متن فرعی و برچسب'],
                ['16px', '1em', '1rem', 'متن پایه'],
                ['18px', '1.125em', '1.125rem', 'متن کمی بزرگ‌تر'],
                ['20px', '1.25em', '1.25rem', 'تیتر کوچک یا فاصله'],
                ['24px', '1.5em', '1.5rem', 'فاصله بخش و تیتر'],
                ['32px', '2em', '2rem', 'تیتر اصلی'],
                ['48px', '3em', '3rem', 'فاصله بزرگ']
            ]
        },
        code: {
            caption: 'مبدل تعاملی PX به EM و REM',
            lang: 'html',
            source: `<form id="converter">
    <label for="pxValue">مقدار پیکسل:</label>
    <input id="pxValue" name="pxValue" type="number" min="0" step="0.5" value="24">

    <label for="baseValue">اندازه فونت پایه (px):</label>
    <input id="baseValue" name="baseValue" type="number" min="1" step="0.5" value="16">

    <button type="submit">تبدیل</button>
    <output id="result" for="pxValue baseValue">1.5em / 1.5rem</output>
</form>

<script>
    const form = document.getElementById('converter');
    const pxInput = document.getElementById('pxValue');
    const baseInput = document.getElementById('baseValue');
    const result = document.getElementById('result');

    function convert() {
        const px = Number(pxInput.value);
        const base = Number(baseInput.value);

        if (!Number.isFinite(px) || !Number.isFinite(base) || base <= 0 || px < 0) {
            result.textContent = 'مقادیر معتبر وارد کنید.';
            return;
        }

        const em = px / base;
        result.textContent = em.toFixed(3).replace(/\.?0+$/, '') + 'em / ' +
            (px / 16).toFixed(3).replace(/\.?0+$/, '') + 'rem';
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        convert();
    });

    pxInput.addEventListener('input', convert);
    baseInput.addEventListener('input', convert);
    convert();
</script>`
        },
        extra: {
            caption: 'تبدیل در CSS با calc و متغیرها',
            lang: 'html',
            source: `<style>
    :root {
        --base: 16px;
    }

    .card {
        padding: 1rem;
        border-radius: 0.75rem;
        font-size: 1rem;
    }

    .card h2 {
        font-size: 1.5rem;
        margin-bottom: 0.5rem;
    }

    .card .meta {
        /* معادل 14px در پایه 16 */
        font-size: 0.875rem;
        color: #475569;
    }
</style>

<article class="card">
    <h2>عنوان کارت</h2>
    <p class="meta">متن جانبی با اندازه نسبی</p>
</article>`
        },
        tip: 'برای فاصله‌ها و اندازه فونت‌های کل صفحه، rem را ترجیح دهید تا تودرتویی em را ساده‌تر کند. اگر از em استفاده می‌کنید، همیشه اندازه والد را در نظر بگیرید و در DevTools مقدار محاسبه‌شده Computed font-size را بررسی کنید.'
    },
    {
        id: 'keyboard-shortcuts',
        num: '113',
        title: 'Keyboard Shortcuts',
        group: 'HTML References',
        summary: 'میانبرهای کیبورد کار با مرورگر، ویرایشگر کد و DevTools را سریع‌تر می‌کنند و برای کاربران کیبوردمحور حیاتی‌اند. این مرجع میانبرهای رایج ویندوز/لینوکس و macOS را همراه با نکات دسترس‌پذیری مرور می‌کند.',
        points: [
            'میانبرها بین مرورگرها، سیستم‌عامل‌ها و ویرایشگرها متفاوت‌اند و بعضی از آن‌ها در تنظیمات قابل تغییرند.',
            'برای کاربران صفحه‌خوان و کیبورد، Tab برای حرکت بین عناصر تعاملی، Shift+Tab برای بازگشت، Enter یا Space برای فعال‌سازی و Escape برای بستن لایه‌ها پایه‌ای است.',
            'در صفحه خودتان میانبرهای استاندارد مرورگر را بازنویسی نکنید؛ مثلاً جلوی Ctrl+F یا Ctrl+L را نگیرید.',
            'صفت accesskey در HTML میانبر سفارشی می‌سازد، اما با میانبرهای موجود تعارض دارد و در همه مرورگرها یکسان نیست؛ معمولاً جایگزین ناوبری استاندارد نیست.',
            'در صفحه راهنما یا دکمه‌ها، نام کلیدها را با تگ kbd نمایش دهید و در aria-keyshortcuts میانبرهای سفارشی را برای فناوری‌های کمکی معرفی کنید.',
            'در ویرایشگر کد، میانبرهای پرکاربرد مثل جستجو، جابه‌جایی خط، تکرار خط و باز کردن پنل دستور را یاد بگیرید تا کمتر از ماوس استفاده کنید.'
        ],
        table: {
            headers: ['کار', 'Windows / Linux', 'macOS'],
            rows: [
                ['تب جدید', 'Ctrl + T', 'Cmd + T'],
                ['بستن تب', 'Ctrl + W', 'Cmd + W'],
                ['بازگرداندن تب بسته‌شده', 'Ctrl + Shift + T', 'Cmd + Shift + T'],
                ['رفتن به نوار آدرس', 'Ctrl + L', 'Cmd + L'],
                ['بارگذاری مجدد', 'Ctrl + R یا F5', 'Cmd + R'],
                ['بارگذاری مجدد بدون کش', 'Ctrl + Shift + R', 'Cmd + Shift + R'],
                ['جستجو در صفحه', 'Ctrl + F', 'Cmd + F'],
                ['ذخیره صفحه / افزودن نشانک', 'Ctrl + D', 'Cmd + D'],
                ['بزرگ‌نمایی', 'Ctrl + +', 'Cmd + +'],
                ['کوچک‌نمایی', 'Ctrl + -', 'Cmd + -'],
                ['بازنشانی بزرگ‌نمایی', 'Ctrl + 0', 'Cmd + 0'],
                ['باز کردن DevTools', 'F12 یا Ctrl + Shift + I', 'Cmd + Option + I'],
                ['بازرسی عنصر', 'Ctrl + Shift + C', 'Cmd + Shift + C'],
                ['نمایش سورس صفحه', 'Ctrl + U', 'Cmd + Option + U'],
                ['رفتن به صفحه قبل / بعد', 'Alt + ← / Alt + →', 'Cmd + [ / Cmd + ]'],
                ['جستجوی سریع فایل در VS Code', 'Ctrl + P', 'Cmd + P'],
                ['پنل دستورها در VS Code', 'Ctrl + Shift + P', 'Cmd + Shift + P'],
                ['نمایش / مخفی کردن ترمینال', 'Ctrl + `', 'Ctrl + `'],
                ['تغییر نمایش نوار کناری', 'Ctrl + B', 'Cmd + B'],
                ['باز کردن پنل Explorer', 'Ctrl + Shift + E', 'Cmd + Shift + E'],
                ['کامنت / آنکامنت خط', 'Ctrl + /', 'Cmd + /'],
                ['جابه‌جایی خط به بالا / پایین', 'Alt + ↑ / Alt + ↓', 'Option + ↑ / Option + ↓'],
                ['تکرار خط به پایین', 'Shift + Alt + ↓', 'Shift + Option + ↓'],
                ['انتخاب همه موارد مشابه', 'Ctrl + Shift + L', 'Cmd + Shift + L'],
                ['قالب‌بندی سند', 'Shift + Alt + F', 'Shift + Option + F'],
                ['ذخیره فایل', 'Ctrl + S', 'Cmd + S'],
                ['واگرد / ازنو', 'Ctrl + Z / Ctrl + Y', 'Cmd + Z / Cmd + Shift + Z'],
                ['حرکت به عنصر بعدی / قبلی', 'Tab / Shift + Tab', 'Tab / Shift + Tab'],
                ['فعال‌سازی دکمه یا لینک', 'Enter یا Space', 'Enter یا Space'],
                ['بستن منو یا دیالوگ', 'Escape', 'Escape']
            ]
        },
        code: {
            caption: 'نمایش میانبرهای کیبورد با تگ kbd',
            lang: 'html',
            source: `<style>
    kbd {
        display: inline-block;
        padding: 2px 7px;
        border: 1px solid #cbd5e1;
        border-bottom-width: 2px;
        border-radius: 6px;
        background: #f8fafc;
        font-family: Consolas, monospace;
        font-size: 0.85em;
        direction: ltr;
    }
</style>

<p>
    برای ذخیره فایل
    <kbd>Ctrl</kbd> + <kbd>S</kbd>
    را بزنید. در macOS به‌جای Ctrl از
    <kbd>Cmd</kbd>
    استفاده کنید.
</p>

<button type="button" aria-keyshortcuts="Control+S Meta+S">
    راهنمای ذخیره
</button>`
        },
        tip: 'میانبرهای سفارشی را فقط برای اقدام‌های پرتکرار و بدون تعارض تعریف کنید و همیشه راهی با ماوس یا کیبورد استاندارد هم باقی بگذارید. برای کاربران کیبورد، مهم‌تر از میانبرهای زیاد، ترتیب منطقی فوکوس و ظاهر واضح :focus-visible است.'
    }
);
