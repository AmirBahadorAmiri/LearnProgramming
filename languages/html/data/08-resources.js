COURSE_LESSONS.push(
    {
        id: 'html-certificate',
        num: '84',
        title: 'HTML Certificate',
        group: 'HTML Certificate',
        summary: 'مدرک HTML نشان می‌دهد مبانی ساختار صفحه، فرم‌ها، دسترس‌پذیری و اصول وب را تمرین کرده‌اید. این مدرک برای غربالگری رزومه مفید است، اما جایگزین نمونه‌کار واقعی، کد تمیز و توانایی حل مسئله نمی‌شود.',
        points: [
            'هیچ مدرک HTML واحدی که همه شرکت‌ها آن را الزام کنند وجود ندارد؛ ارائه‌دهندگان مختلف مثل W3Schools، freeCodeCamp و پلتفرم‌های آموزشی آزمون‌های مستقل دارند.',
            'قبل از ثبت‌نام، سرفصل رسمی، سطح، هزینه، تعداد تلاش‌ها، مدت اعتبار و زبان آزمون را از سایت خود ارائه‌دهنده بررسی کنید.',
            'آزمون‌های پایه معمولاً ساختار سند، عناصر و صفت‌ها، متن، لینک، تصویر، جدول، لیست، فرم‌ها، عناصر معنایی و مبانی دسترس‌پذیری را می‌سنجند.',
            'برخی آزمون‌های جدیدتر مفاهیم پیشرفته‌تر مثل Canvas، SVG، رسانه، Web Components، Web APIs، امنیت مقدماتی و SEO را هم پوشش می‌دهند.',
            'مدرک بدون نمونه‌کار ارزش کمی دارد؛ در کنار آن یک صفحه معرفی، یک فرم ثبت‌نام و یک صفحه واکنش‌گرا را در گیت‌هاب یا فضای وب منتشر کنید.',
            'در آزمون‌های عملی زمان‌بندی مهم است: ابتدا ساختار معنایی را کامل کنید، سپس استایل و تعامل را اضافه کنید و در پایان کد را اعتبارسنجی کنید.'
        ],
        steps: [
            'درس‌های ۱ تا ۸۳ را با اجرای واقعی کد تمرین کنید و اشتباه‌های پرتکرار خود را یادداشت کنید.',
            'ساختار سند، عناصر معنایی، جدول، فرم و دسترس‌پذیری را یک بار بدون کمک از روی سفید بازنویسی کنید.',
            'چند پروژه کوچک را کامل کنید و آن‌ها را با W3C Validator و ابزار بررسی دسترس‌پذیری مرورگر تست کنید.',
            'آزمون‌های آزمایشی را با زمان محدود بدهید و سؤال‌های غلط را به درس مربوطه برگردانید.',
            'قبل از آزمون اصلی محیط آزمون، قوانین تقلب و تجهیزات موردنیاز را بررسی کنید.'
        ],
        table: {
            headers: ['حوزه آزمون', 'مهارت مورد انتظار', 'شاهد عملی پیشنهادی'],
            rows: [
                ['ساختار سند', 'doctype، lang، head، meta و ساختار درست', 'صفحه‌ای که بدون خطا در W3C Validator تأیید شود'],
                ['متن و لینک', 'تیترهای سلسله‌مراتبی، پاراگراف، نقل‌قول و لینک امن', 'مقاله کوتاه با فهرست مطالب و لینک‌های داخلی'],
                ['تصویر و جدول', 'alt معنادار، figure، caption، scope و ادغام سلول', 'جدول نمرات خوانا برای صفحه‌خوان'],
                ['فرم‌ها', 'label، نوع ورودی مناسب، fieldset و اعتبارسنجی', 'فرم ثبت‌نام دسترس‌پذیر'],
                ['چیدمان و واکنش‌گرایی', 'Flexbox، Grid، media query و viewport', 'صفحه‌ای که در موبایل و دسکتاپ درست نمایش داده شود'],
                ['دسترس‌پذیری', 'کیبورد، کنتراست، landmark و ARIA حداقلی', 'عبور کامل با Tab و نمایش واضح فوکوس'],
                ['رسانه و گرافیک', 'video، audio، track، canvas و svg', 'گالری رسانه با زیرنویس فارسی'],
                ['امنیت و APIها', 'textContent، sandbox، CSP، Storage و Fetch', 'چک‌لیست امنیتی صفحه و مدیریت خطای درخواست']
            ]
        },
        code: {
            caption: 'آزمون خودارزیابی — هر مورد را قبل از دیدن پاسخ‌ها پیاده‌سازی کنید',
            lang: 'html',
            source: `<!-- 1) ساختار سند را با lang="fa"، dir="rtl"، charset، viewport و title یکتا کامل کنید. -->
<!-- 2) یک article معنایی با h1، دو h2، figure/figcaption و alt معنادار بسازید. -->
<!-- 3) یک جدول نمرات با caption، thead، th scope="col" و یک سلول colspan="2" بنویسید. -->
<!-- 4) یک فرم تماس با label، ایمیل required، textarea و دکمه submit بسازید. -->
<!-- 5) یک لینک پرش به محتوا و یک دکمه بسازید که فقط با کیبورد هم کار کند. -->
<!-- 6) یک ویدئو با controls، poster، source جایگزین و track زیرنویس قرار دهید. -->
<!-- 7) کدی بنویسید که متن ورودی کاربر را با textContent در صفحه درج کند، نه innerHTML. -->
<!-- 8) یک منوی بازشو با details و یک راهنما با popover بسازید. -->

<!-- معیار قبولی: کد بدون خطای ساختاری باشد، با Tab قابل استفاده باشد و در عرض ۳۲۰ پیکسل اسکرول افقی نداشته باشد. -->`
        },
        tip: 'مدرک را هدف نهایی ندانید. اگر بتوانید یک صفحه را از صفر طراحی، پیاده‌سازی، تست و منتشر کنید، هم آزمون برایتان ساده‌تر است و هم در مصاحبه عملی بهتر عمل می‌کنید.'
    },
    {
        id: 'html-examples',
        num: '85',
        title: 'HTML Examples',
        group: 'HTML Examples & Learning Resources',
        summary: 'مثال‌های این دوره برای دیدن خروجی نهایی نیستند؛ برای تمرین چرخه «پیش‌بینی، تایپ، اجرا، بررسی و تغییر» نوشته شده‌اند. هر مثال را در فایل خودتان اجرا کنید و بعد از فهمیدن، آن را تغییر دهید.',
        points: [
            'قبل از اجرا حدس بزنید خروجی چه شکلی می‌شود؛ سپس کد را تایپ کنید (نه کپی صرف) و نتیجه را مقایسه کنید.',
            'برای دیدن تغییرات، کد را عمداً خراب کنید: یک تگ پایانی را بردارید، alt را عوض کنید یا صفت required را حذف کنید و دلیل رفتار مرورگر را ببینید.',
            'در هر مثال، بخش‌های HTML، CSS و JavaScript را جدا کنید و ببینید هر بخش چه مسئولیتی دارد.',
            'در پنل Elements مرورگر ساختار DOM را بررسی کنید؛ مثلاً ببینید مرورگر تگ‌های جدول یا پاراگراف را چگونه تکمیل می‌کند.',
            'مثال‌هایی که به تصویر، ویدئو یا فایل خارجی اشاره می‌کنند تا وقتی فایل واقعی نداشته باشید ممکن است جایگزین یا متن alt نمایش دهند.',
            'کدهای نمونه را در پروژه واقعی بدون بررسی نیاز تکرار نکنید؛ کوچک‌ترین قطعه‌ای را بردارید که مسئله شما را حل می‌کند.'
        ],
        table: {
            headers: ['مفهوم', 'مثال پیشنهادی', 'تمرین بعد از اجرا'],
            rows: [
                ['ساختار سند', 'صفحه HTML5 با head و body', 'زبان صفحه را انگلیسی کنید و dir را به ltr تغییر دهید'],
                ['متن و نقل‌قول', 'مقاله کوتاه با h2، blockquote و cite', 'یک نقل‌قول با منبع و یک واژه اختصاری اضافه کنید'],
                ['لینک و تصویر', 'article با figure و لینک داخلی', 'لینک را به بخش دیگری از همان صفحه وصل کنید'],
                ['جدول', 'جدول نمرات با thead و tbody', 'یک سرستون گروهی با colspan اضافه کنید'],
                ['لیست‌ها', 'لیست نامرتب تودرتو و لیست مرتب', 'یک لیست توصیفی برای واژه‌ها بسازید'],
                ['فرم', 'فرم تماس با label و validation', 'یک فیلد انتخابی با fieldset اضافه کنید'],
                ['رسانه', 'video با track و poster', 'subtitle فارسی و منبع WebM اضافه کنید'],
                ['تعامل', 'دکمه شمارنده و پیام status', 'دکمه را با کیبورد تست کنید و پیام را برای صفحه‌خوان بررسی کنید']
            ]
        },
        code: {
            caption: 'مثال جامع: صفحه مقاله با تصویر، جزئیات بازشو و لینک',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>مثال جامع HTML</title>
    <style>
        body {
            font-family: Tahoma, sans-serif;
            max-width: 720px;
            margin: 32px auto;
            padding: 0 16px;
            line-height: 1.9;
            color: #1e293b;
        }
        img { max-width: 100%; height: auto; border-radius: 12px; }
        a { color: #047857; }
        details { margin-top: 16px; padding: 12px; background: #f8fafc; border-radius: 10px; }
    </style>
</head>
<body>
    <header>
        <h1>مثال جامع HTML</h1>
        <p>این صفحه چند مفهوم پایه را کنار هم نشان می‌دهد.</p>
    </header>

    <main>
        <article>
            <h2>تصویر همراه با شرح</h2>
            <figure>
                <img src="images/sample.jpg" alt="نمای یک مسیر کوهستانی در صبح" width="800" height="450">
                <figcaption>تصویر نمونه؛ مسیر را با فایل واقعی خود عوض کنید.</figcaption>
            </figure>

            <p>
                برای تمرین بیشتر به
                <a href="#practice">بخش تمرین همین صفحه</a>
                بروید.
            </p>

            <details>
                <summary>چرا ساختار معنایی مهم است؟</summary>
                <p>صفحه‌خوان‌ها و موتورهای جستجو از تگ‌های معنایی برای فهم بخش‌های صفحه استفاده می‌کنند.</p>
            </details>
        </article>

        <section id="practice">
            <h2>تمرین کنید</h2>
            <ol>
                <li>عنوان مقاله را تغییر دهید.</li>
                <li>یک پاراگراف جدید با تگ mark اضافه کنید.</li>
                <li>لینک را به بخش دیگری از صفحه وصل کنید.</li>
            </ol>
        </section>
    </main>

    <footer>
        <p>ساخته‌شده برای تمرین HTML.</p>
    </footer>
</body>
</html>`
        },
        tip: 'بهترین مثال، مثالی است که خودتان تغییر داده و خراب کرده‌اید و بعد درستش کرده‌اید. بعد از هر مثال یک ویژگی جدید به آن اضافه کنید تا کد برایتان حفظ‌شدنی شود.'
    },
    {
        id: 'html-videos',
        num: '86',
        title: 'HTML Videos',
        group: 'HTML Examples & Learning Resources',
        summary: 'ویدئوهای آموزشی برای دیدن روند کار، ابزارها و اشتباه‌های رایج مفیدند، اما یادگیری فقط با تماشا اتفاق نمی‌افتد. هر ویدئو باید به کدنویسی هم‌زمان و یک تمرین کوچک بدون کمک ختم شود.',
        points: [
            'ویدئوی متناسب با موضوع فعلی انتخاب کنید و قبل از تماشا، سرفصل‌ها و مدت آن را ببینید؛ ویدئوهای ۵ تا ۱۵ دقیقه‌ای برای شروع بهترند.',
            'اگر ویدئو زیرنویس یا متن پیاده‌شده دارد از آن استفاده کنید؛ سرعت پخش را کم یا زیاد کنید تا از کد عقب نمانید.',
            'هر چند دقیقه ویدئو را متوقف کنید و همان بخش را از صفر بنویسید؛ فقط تماشای کد باعث توهم یادگیری می‌شود.',
            'به تاریخ انتشار ویدئو توجه کنید؛ قابلیت‌هایی مثل popover، dialog و برخی APIها تغییر کرده‌اند و ویدئوی قدیمی ممکن است روش منسوخ نشان دهد.',
            'بعد از ویدئو، مستندات معتبر مثل MDN را برای جزئیات دقیق صفت‌ها و سازگاری مرورگرها ببینید.',
            'صورت‌جلسه بنویسید: چه چیزی یاد گرفتید، چه خطایی گرفتید و چطور حل شد؛ این یادداشت برای مرور بعدی ارزش زیادی دارد.'
        ],
        steps: [
            'موضوع جلسه را مشخص کنید و یک ویدئوی کوتاه با زیرنویس یا متن پیدا کنید.',
            'ویدئو را تا اولین توقف منطقی ببینید و پنجره را ببندید.',
            'همان قطعه را از حافظه در فایل خودتان پیاده‌سازی کنید.',
            'ویدئو را دوباره ببینید و تفاوت‌ها را یادداشت کنید.',
            'یک قابلیت کوچک به مثال اضافه کنید که در ویدئو نبوده است.'
        ],
        table: {
            headers: ['موضوع ویدئو', 'چه چیزی را نشان می‌دهد', 'تمرین بعد از تماشا'],
            rows: [
                ['ساختار و متن', 'ساخت فایل HTML و اجرای آن در مرورگر', 'صفحه معرفی شخصی با تیتر و پاراگراف'],
                ['جدول و لیست', 'سرستون، ادغام سلول و لیست تودرتو', 'جدول برنامه هفتگی واکنش‌گرا'],
                ['فرم‌ها', 'label، انواع ورودی و اعتبارسنجی', 'فرم ثبت‌نام با پیام خطای متنی'],
                ['چیدمان', 'Flexbox، Grid و media query', 'گالری کارت با تغییر چیدمان در موبایل'],
                ['دسترس‌پذیری', 'ناوبری با کیبورد و بررسی کنتراست', 'اصلاح یک صفحه ناقص با چک‌لیست دسترس‌پذیری'],
                ['رسانه', 'video، track و زیرنویس WebVTT', 'ویدئوی کوتاه با زیرنویس و متن جایگزین'],
                ['ابزار مرورگر', 'Elements، Console و Network', 'پیدا کردن یک عنصر و تغییر موقت استایل آن']
            ]
        },
        code: {
            caption: 'صفحه درس ویدئویی با زیرنویس و متن پیاده‌شده',
            lang: 'html',
            source: `<article class="video-lesson">
    <h2>درس ۱: ساختار صفحه HTML</h2>

    <figure>
        <video controls preload="metadata" width="640" height="360"
               poster="media/lesson-1-poster.jpg">
            <source src="media/lesson-1.mp4" type="video/mp4">
            <source src="media/lesson-1.webm" type="video/webm">
            <track kind="captions" src="media/lesson-1-fa.vtt"
                   srclang="fa" label="فارسی" default>
            مرورگر شما از پخش ویدئو پشتیبانی نمی‌کند.
            <a href="media/lesson-1.mp4">دانلود ویدئو</a>
        </video>
        <figcaption>مدت ویدئو: ۸ دقیقه — زیرنویس فارسی فعال است.</figcaption>
    </figure>

    <details>
        <summary>متن پیاده‌شده ویدئو</summary>
        <p>در این درس با doctype، عنصر html، بخش head و body آشنا می‌شویم.</p>
    </details>

    <h3>تمرین این درس</h3>
    <ol>
        <li>یک فایل index.html بسازید.</li>
        <li>عنوان و پاراگراف اول را بنویسید.</li>
        <li>صفحه را اعتبارسنجی کنید.</li>
    </ol>
</article>`
        },
        tip: 'اگر ویدئویی زیرنویس ندارد و محتوایش برایتان مهم است، از سازنده یا جایگزین متنی استفاده کنید. برای ویدئوی خودتان همیشه زیرنویس و متن جایگزین در نظر بگیرید.'
    },
    {
        id: 'html-editor',
        num: '87',
        title: 'HTML Editor',
        group: 'HTML Examples & Learning Resources',
        summary: 'برای نوشتن HTML به ویرایشگر متن نیاز دارید. ویرایشگرهای کد امکاناتی مثل رنگ‌آمیزی سینتکس، تکمیل خودکار، قالب‌بندی و پیش‌نمایش زنده دارند و ویرایشگرهای آنلاین برای آزمایش سریع مناسب‌اند.',
        points: [
            'ویرایشگر دسکتاپ مثل VS Code، Sublime Text یا JetBrains برای پروژه واقعی بهتر است؛ چون فایل‌ها را روی دستگاه خودتان ذخیره می‌کنید.',
            'افزونه Live Server در VS Code یا ابزار مشابه، صفحه را هنگام ذخیره به‌روز می‌کند و نیاز به رفرش دستی را کم می‌کند.',
            'ابزارهای آنلاین مثل CodePen، JSFiddle و JSBin برای اشتراک قطعه‌کد خوب‌اند، اما کد شما ممکن است عمومی باشد؛ اطلاعات حساس و خصوصی را آنجا قرار ندهید.',
            'برای یک ویرایشگر کوچک درون صفحه می‌توان از textarea برای ورودی و iframe با srcdoc برای پیش‌نمایش استفاده کرد؛ iframe باید sandbox داشته باشد.',
            'هرگز sandbox را با allow-scripts و allow-same-origin هم‌زمان برای کد نامطمئن به کار نبرید، چون محدودیت امنیتی عملاً از بین می‌رود.',
            'ابزارهای DevTools مرورگر (Elements، Console، Network و Device Toolbar) مکمل ویرایشگرند و برای بررسی خروجی و خطاها ضروری‌اند.'
        ],
        table: {
            headers: ['ابزار', 'مناسب برای', 'محدودیت یا نکته'],
            rows: [
                ['VS Code', 'پروژه‌های واقعی و چندفایلی', 'نیاز به نصب و تنظیم افزونه‌ها دارد'],
                ['Sublime Text / Notepad++', 'ویرایش سریع و سبک', 'پیش‌نمایش زنده و ابزار کامل ندارد'],
                ['CodePen / JSFiddle', 'آزمایش و اشتراک قطعه‌کد', 'عمومی بودن محتوا و وابستگی به اینترنت'],
                ['Notepad / TextEdit', 'شروع سریع بدون نصب', 'رنگ‌آمیزی و تکمیل خودکار ندارد'],
                ['DevTools مرورگر', 'بررسی و تغییر موقت صفحه', 'جایگزین ذخیره کد منبع نیست']
            ]
        },
        code: {
            caption: 'ویرایشگر کوچک HTML با پیش‌نمایش sandbox شده',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ویرایشگر کوچک HTML</title>
    <style>
        body { font-family: Tahoma, sans-serif; max-width: 760px; margin: 24px auto; padding: 0 16px; }
        textarea {
            width: 100%;
            box-sizing: border-box;
            font-family: Consolas, monospace;
            font-size: 14px;
            direction: ltr;
            padding: 12px;
            border: 1px solid #cbd5e1;
            border-radius: 10px;
        }
        button { margin: 10px 0; padding: 8px 18px; border: 0; border-radius: 8px; background: #0f172a; color: #fff; cursor: pointer; }
        iframe { width: 100%; height: 200px; border: 1px solid #cbd5e1; border-radius: 10px; background: #fff; }
    </style>
</head>
<body>
    <h1>ویرایشگر کوچک HTML</h1>
    <label for="codeInput">کد HTML خود را بنویسید:</label>
    <textarea id="codeInput" rows="8" spellcheck="false">&lt;h2&gt;سلام&lt;/h2&gt;
&lt;p style="color: #047857;"&gt;این کد را تغییر بده.&lt;/p&gt;</textarea>
    <button id="runBtn" type="button">اجرای کد</button>
    <iframe id="preview" title="پیش‌نمایش خروجی" sandbox="allow-scripts"></iframe>

    <script>
        const input = document.getElementById('codeInput');
        const preview = document.getElementById('preview');
        const runBtn = document.getElementById('runBtn');

        runBtn.addEventListener('click', () => {
            preview.srcdoc =
                '<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8">' +
                '<style>body{font-family:Tahoma,sans-serif;padding:12px}</style></head><body>' +
                input.value + '</body></html>';
        });

        runBtn.click();
    </script>
</body>
</html>`
        },
        tip: 'کد خود را همیشه در فایل واقعی نگه دارید و از ویرایشگر آنلاین به‌عنوان آزمایشگاه موقت استفاده کنید. برای پروژه جدی، از کنترل نسخه مثل Git هم کمک بگیرید.'
    },
    {
        id: 'html-quiz',
        num: '88',
        title: 'HTML Quiz',
        group: 'HTML Examples & Learning Resources',
        summary: 'این آزمون کوتاه دانش پایه HTML را در ساختار سند، متن، جدول، فرم، دسترس‌پذیری، امنیت و APIها می‌سنجد. ابتدا بدون دیدن پاسخ‌ها جواب دهید، سپس پاسخ‌ها را بررسی و اشتباه‌ها را در درس مربوطه تمرین کنید.',
        points: [
            'پاسخ‌ها را قبل از خواندن ستون توضیح بنویسید؛ هدف پیدا کردن نقطه ضعف است، نه گرفتن نمره کامل.',
            'سؤال‌هایی که غلط زدید را به درس مربوطه برگردانید و همان مثال را دوباره از صفر پیاده‌سازی کنید.',
            'برای هر پاسخ درست باید بتوانید دلیل آن را در یک جمله توضیح دهید؛ حفظ کردن نام تگ کافی نیست.',
            'پس از مرور درس‌ها، آزمون را دوباره بدهید و زمان صرف‌شده را با بار اول مقایسه کنید.'
        ],
        table: {
            headers: ['سؤال', 'پاسخ درست', 'توضیح کوتاه'],
            rows: [
                ['برای محتوای اصلی و یکتای صفحه از چه عنصری استفاده می‌کنیم؟', 'main', 'هر صفحه باید یک main اصلی داشته باشد؛ header، nav و aside نقش‌های دیگری دارند.'],
                ['برای تصویر کاملاً تزئینی چه alt بنویسیم؟', 'alt=""', 'متن خالی به صفحه‌خوان می‌گوید تصویر تزئینی است و باید نادیده گرفته شود.'],
                ['چگونه تگ div را به‌صورت متن در صفحه نمایش دهیم؟', '&lt;div&gt;', 'کاراکترهای کوچکتر و بزرگتر باید به موجودیت HTML تبدیل شوند.'],
                ['تفاوت اصلی th و td چیست؟', 'th سلول سرستون است', 'th معنای عنوان دارد و معمولاً با scope برای ارتباط با سلول‌ها استفاده می‌شود.'],
                ['آیا type="email" جای اعتبارسنجی سرور را می‌گیرد؟', 'خیر', 'اعتبارسنجی مرورگر فقط برای تجربه کاربری است و قابل دور زدن؛ سرور باید داده را بررسی کند.'],
                ['همراه target="_blank" چه rel توصیه می‌شود؟', 'noopener noreferrer', 'برای محدود کردن دسترسی صفحه مقصد به window.opener و جلوگیری از نشت اطلاعات ارجاع.'],
                ['برای بخش پرسش‌های بازشو کدام عنصر مناسب است؟', 'details همراه summary', 'باز و بسته شدن بدون JavaScript توسط مرورگر مدیریت می‌شود.'],
                ['کدام ویژگی بارگذاری تصاویر پایین صفحه را به تأخیر می‌اندازد؟', 'loading="lazy"', 'مرورگر تصویر را تا نزدیک شدن به viewport به تعویق می‌اندازد.'],
                ['آیا ذخیره رمز عبور در localStorage امن است؟', 'خیر', 'داده‌های Web Storage برای کاربر قابل مشاهده و تغییرند و نباید اطلاعات حساس در آن‌ها ذخیره شود.'],
                ['showModal() روی dialog چه رفتاری ایجاد می‌کند؟', 'مودال با backdrop', 'پس‌زمینه غیرفعال می‌شود، تمرکز داخل دیالوگ محدود می‌شود و Escape آن را می‌بندد.'],
                ['برای درج متن کاربر در DOM کدام روش امن‌تر است؟', 'textContent', 'textContent متن را به‌صورت متن می‌گذارد و برخلاف innerHTML آن را به HTML اجرایی تبدیل نمی‌کند.'],
                ['عنصر picture چه کاری انجام می‌دهد؟', 'انتخاب منبع مناسب تصویر', 'مرورگر بر اساس media، type و srcset مناسب‌ترین source را انتخاب می‌کند و img نقش fallback دارد.'],
                ['صفت defer روی script چه تأثیری دارد؟', 'اجرا پس از آماده شدن DOM', 'اسکریپت بدون بلاک کردن تجزیه HTML دانلود و پس از پایان تجزیه به ترتیب اجرا می‌شود.'],
                ['sandbox در iframe چه می‌کند؟', 'محدودسازی قابلیت‌های iframe', 'اجرای اسکریپت، فرم، دسترسی هم‌مبدأ و سایر قابلیت‌ها را محدود می‌کند.'],
                ['برای اتصال label به input از چه صفتی استفاده می‌کنیم؟', 'for برابر id ورودی', 'با این اتصال، کلیک روی برچسب روی کنترل فوکوس می‌کند و نام قابل دسترس فراهم می‌شود.']
            ]
        },
        code: {
            caption: 'آزمون تعاملی کوچک با HTML و JavaScript',
            lang: 'html',
            source: `<form id="quiz">
    <fieldset>
        <legend>۱) برای محتوای اصلی و یکتا کدام عنصر مناسب است؟</legend>
        <label><input type="radio" name="q1" value="main"> main</label>
        <label><input type="radio" name="q1" value="div"> div</label>
        <label><input type="radio" name="q1" value="section"> section</label>
    </fieldset>

    <fieldset>
        <legend>۲) همراه target="_blank" کدام مقدار rel توصیه می‌شود؟</legend>
        <label><input type="radio" name="q2" value="noopener noreferrer"> noopener noreferrer</label>
        <label><input type="radio" name="q2" value="nofollow"> nofollow</label>
        <label><input type="radio" name="q2" value="noreferrer-only"> noreferrer-only</label>
    </fieldset>

    <fieldset>
        <legend>۳) درج امن متن کاربر در DOM با کدام روش انجام می‌شود؟</legend>
        <label><input type="radio" name="q3" value="innerHTML"> innerHTML</label>
        <label><input type="radio" name="q3" value="textContent"> textContent</label>
        <label><input type="radio" name="q3" value="outerHTML"> outerHTML</label>
    </fieldset>

    <button type="submit">بررسی پاسخ‌ها</button>
    <p id="result" role="status"></p>
</form>

<script>
    const form = document.getElementById('quiz');
    const result = document.getElementById('result');
    const answers = { q1: 'main', q2: 'noopener noreferrer', q3: 'textContent' };

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const data = new FormData(form);
        let score = 0;

        for (const name in answers) {
            if (data.get(name) === answers[name]) score += 1;
        }

        result.textContent = 'نتیجه: ' + score + ' از ' + Object.keys(answers).length;
    });
</script>`
        },
        tip: 'اگر نمره کامل گرفتید، آزمون را با ساختن یک صفحه واقعی امتحان کنید؛ اگر نقطه ضعفی پیدا شد، همان درس را دوباره تمرین کنید تا بتوانید بدون نگاه کردن به نمونه، کد را بنویسید.'
    },
    {
        id: 'html-exercises',
        num: '89',
        title: 'HTML Exercises',
        group: 'HTML Examples & Learning Resources',
        summary: 'تمرین‌های عملی زیر هر کدام یک مهارت مشخص را با معیار پذیرش روشن می‌سنجند. ابتدا خودتان کد را بنویسید، سپس با راه‌حل مقایسه کنید و تفاوت‌ها را توضیح دهید.',
        points: [
            'برای هر تمرین یک پوشه جدا بسازید: index.html، style.css و در صورت نیاز پوشه assets.',
            'اول ساختار معنایی HTML را کامل کنید؛ CSS و JavaScript را بعد از درست شدن ساختار اضافه کنید.',
            'قبل از مقایسه با راه‌حل، کد را در W3C Validator بررسی کنید و با Tab فقط از طریق کیبورد استفاده کنید.',
            'معیار پذیرش را جدی بگیرید: کدی که فقط «در مرورگر من کار می‌کند» کافی نیست؛ باید قابل خواندن، دسترس‌پذیر و واکنش‌گرا باشد.',
            'اگر بیش از ۱۵ دقیقه گیر کردید، مسئله را به بخش کوچک‌تر تقسیم کنید یا فقط راهنمای همان بخش را ببینید، نه کل راه‌حل را.'
        ],
        table: {
            headers: ['تمرین', 'مهارت‌ها', 'معیار پذیرش'],
            rows: [
                ['صفحه معرفی شخصی', 'ساختار سند، تیتر، پاراگراف، تصویر', 'doctype و lang درست، یک h1، alt معنادار و بدون خطای ساختاری'],
                ['مقاله کوتاه', 'عناصر معنایی، figure، لینک داخلی', 'header/nav/main/article/footer، فهرست مطالب و لینک پرش'],
                ['جدول نمرات', 'caption، thead، scope، colspan', 'ارتباط سرستون با سلول‌ها روشن و جدول در موبایل بدون شکستگی'],
                ['فرم تماس', 'label، انواع ورودی، validation', 'همه فیلدها label دارند، ارسال نامعتبر متوقف و پیام خطا متنی است'],
                ['گالری تصاویر', 'picture، figure، lazy loading', 'چند منبع تصویر، alt مناسب، ابعاد مشخص و چیدمان واکنش‌گرا'],
                ['صفحه FAQ', 'details، summary، گروه‌بندی با name', 'باز و بسته شدن با کیبورد و متن واضح برای هر پرسش'],
                ['منوی بازشو', 'popover یا dialog، فوکوس، Escape', 'باز شدن با دکمه، بستن با Escape و بازگشت فوکوس به دکمه']
            ]
        },
        code: {
            caption: 'راه‌حل تمرین مقاله کوتاه',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="مقاله کوتاه درباره ساختار معنایی HTML">
    <title>مقاله کوتاه | تمرین HTML</title>
    <style>
        body { font-family: Tahoma, sans-serif; max-width: 760px; margin: 0 auto; padding: 20px; line-height: 1.9; }
        nav a { margin-inline-end: 12px; }
        figure { margin: 20px 0; }
        img { max-width: 100%; height: auto; border-radius: 12px; }
        figcaption { font-size: 13px; color: #64748b; }
        a:focus-visible { outline: 3px solid #047857; outline-offset: 2px; }
    </style>
</head>
<body>
    <a href="#article">رفتن به مقاله</a>

    <header>
        <h1>وبلاگ تمرینی</h1>
        <nav aria-label="ناوبری اصلی">
            <a href="#article">مقاله</a>
            <a href="#related">مطالب مرتبط</a>
        </nav>
    </header>

    <main>
        <article id="article">
            <h2>چرا ساختار معنایی مهم است؟</h2>
            <p>عناصر معنایی به مرورگر، موتور جستجو و صفحه‌خوان کمک می‌کنند بخش‌های صفحه را تشخیص دهند.</p>

            <figure>
                <img src="images/structure.jpg" alt="نمودار بخش‌های اصلی یک صفحه وب" width="800" height="450">
                <figcaption>بخش‌های اصلی یک صفحه: header، nav، main، article و footer</figcaption>
            </figure>

            <h3>مزایا</h3>
            <ul>
                <li>خوانایی بیشتر برای توسعه‌دهندگان</li>
                <li>بهبود دسترس‌پذیری</li>
                <li>کمک به درک بهتر محتوا توسط موتورهای جستجو</li>
            </ul>
        </article>
    </main>

    <aside id="related">
        <h2>مطالب مرتبط</h2>
        <ul>
            <li><a href="accessibility.html">آشنایی با دسترس‌پذیری</a></li>
            <li><a href="forms.html">فرم‌های دسترس‌پذیر</a></li>
        </ul>
    </aside>

    <footer>
        <p>ساخته‌شده برای تمرین HTML.</p>
    </footer>
</body>
</html>`
        },
        extra: {
            caption: 'راه‌حل تمرین فرم تماس با اعتبارسنجی سفارشی',
            lang: 'html',
            source: `<form id="contactForm" novalidate>
    <fieldset>
        <legend>فرم تماس</legend>

        <label for="name">نام:</label>
        <input id="name" name="name" type="text" required minlength="2" autocomplete="name">

        <label for="email">ایمیل:</label>
        <input id="email" name="email" type="email" required autocomplete="email">

        <label for="message">پیام:</label>
        <textarea id="message" name="message" rows="4" required></textarea>

        <button type="submit">ارسال</button>
        <p id="formStatus" role="status"></p>
    </fieldset>
</form>

<script>
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            statusEl.textContent = 'لطفاً خطاهای فرم را برطرف کنید.';
            form.reportValidity();
            return;
        }

        statusEl.textContent = 'فرم معتبر است؛ حالا داده را به سرور بفرستید.';
    });
</script>`
        },
        tip: 'بعد از هر تمرین، یک بار دیگر بدون نگاه کردن به راه‌حل همان صفحه را بسازید. اگر این بار فقط با راهنمای کوتاه موفق شدید، آن مهارت را واقعاً یاد گرفته‌اید.'
    },
    {
        id: 'html-challenges',
        num: '90',
        title: 'HTML Challenges',
        group: 'HTML Examples & Learning Resources',
        summary: 'چالش‌ها تمرین‌های بازتری هستند که چند مفهوم را هم‌زمان ترکیب می‌کنند. برای هر چالش فقط صورت مسئله و ملاک ارزیابی داده شده است؛ طراحی و پیاده‌سازی راه‌حل با شماست.',
        points: [
            'قبل از کدنویسی، محتوا و ساختار صفحه را روی کاغذ طراحی کنید و فهرست نیازهای چالش را بنویسید.',
            'راه‌حل را در یک فایل یا پوشه کوچک بسازید و بعد از هر مرحله در مرورگر بررسی کنید.',
            'حداقل یک بار هر چالش را در عرض ۳۲۰ پیکسل و یک بار فقط با کیبورد تست کنید.',
            'برای هر چالش یک قابلیت کوچک فراتر از صورت مسئله اضافه کنید؛ مثلاً حالت خالی، پیام خطا یا ذخیره محلی تنظیمات.',
            'کد را طوری بنویسید که شخص دیگری بدون توضیح شما بفهمد هر بخش چه کاری انجام می‌دهد.'
        ],
        table: {
            headers: ['چالش', 'صورت مسئله', 'ملاک ارزیابی'],
            rows: [
                ['صفحه محصول', 'صفحه معرفی محصول با ناوبری، سه ویژگی و فرم اطلاع‌رسانی', 'ساختار معنایی، بدون اسکرول افقی در موبایل، فرم برچسب‌دار'],
                ['جدول مقایسه', 'جدولی برای مقایسه سه محصول با سرستون گروهی و راهنمای قیمت', 'caption، scope، واکنش‌گرایی و خوانایی اعداد'],
                ['گالری رسانه', 'گالری با picture، ویدئوی زیرنویس‌دار و یک فایل صوتی', 'منابع جایگزین، زیرنویس، lazy loading و alt'],
                ['FAQ تعاملی', 'بخش پرسش‌های متداول با details و امکان باز شدن یکی در هر گروه', 'کار با کیبورد و رفتار درست گروه آکاردئون'],
                ['فرم پیشرفته', 'فرم استخدام با فیلدهای گروه‌بندی‌شده و ارسال با Fetch به API آزمایشی', 'پیام وضعیت، غیرفعال شدن دکمه حین ارسال و مدیریت خطا'],
                ['مبدل واحد', 'مبدلی که پیکسل را به em و rem تبدیل کند و ورودی نامعتبر را مدیریت کند', 'برچسب‌گذاری، خروجی زنده و کار با کیبورد']
            ]
        },
        code: {
            caption: 'راه‌حل نمونه چالش صفحه محصول',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>صفحه محصول | چالش HTML</title>
    <style>
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Tahoma, sans-serif; background: #f8fafc; color: #1e293b; }
        header { background: #0f172a; color: #fff; padding: 14px 20px; display: flex; justify-content: space-between; align-items: center; }
        header a { color: #fff; }
        main { max-width: 960px; margin: 0 auto; padding: 24px 16px; }
        .hero { padding: 28px; background: #ecfdf5; border-radius: 18px; }
        .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin: 24px 0; }
        .card { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 18px; }
        form { background: #fff; border: 1px solid #e2e8f0; border-radius: 14px; padding: 20px; max-width: 520px; }
        label { display: block; margin: 10px 0 4px; }
        input { width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
        button { margin-top: 14px; padding: 10px 18px; border: 0; border-radius: 8px; background: #047857; color: #fff; cursor: pointer; }
        :focus-visible { outline: 3px solid #047857; outline-offset: 2px; }
        footer { text-align: center; padding: 24px; color: #64748b; font-size: 13px; }
    </style>
</head>
<body>
    <a href="#main">رفتن به محتوای اصلی</a>

    <header>
        <strong>ابزار من</strong>
        <nav aria-label="ناوبری اصلی">
            <a href="#features">ویژگی‌ها</a>
            <a href="#contact">اطلاع‌رسانی</a>
        </nav>
    </header>

    <main id="main" tabindex="-1">
        <section class="hero">
            <h1>مدیریت کارها، ساده و امن</h1>
            <p>برنامه‌ای سبک برای ثبت کارهای روزانه و پیگیری پیشرفت.</p>
        </section>

        <section id="features" aria-labelledby="featuresTitle">
            <h2 id="featuresTitle">ویژگی‌های اصلی</h2>
            <div class="features">
                <article class="card"><h3>سریع</h3><p>رابط سبک و بدون پیچیدگی.</p></article>
                <article class="card"><h3>دسترس‌پذیر</h3><p>قابل استفاده با کیبورد و صفحه‌خوان.</p></article>
                <article class="card"><h3>واکنش‌گرا</h3><p>نمایش مناسب در موبایل و دسکتاپ.</p></article>
            </div>
        </section>

        <section id="contact" aria-labelledby="contactTitle">
            <h2 id="contactTitle">در خبرنامه عضو شوید</h2>
            <form action="/newsletter" method="post">
                <label for="email">ایمیل:</label>
                <input id="email" name="email" type="email" required autocomplete="email">
                <button type="submit">عضویت</button>
            </form>
        </section>
    </main>

    <footer>
        <p>ساخته‌شده برای چالش HTML.</p>
    </footer>
</body>
</html>`
        },
        tip: 'چالش را وقتی تمام‌شده بدانید که علاوه بر ظاهر، ساختار HTML، دسترس‌پذیری و رفتار در موبایل را هم بررسی کرده باشید. راه‌حل خود را با یک هم‌تیمی یا دوست بازبینی کنید.'
    },
    {
        id: 'html-projects',
        num: '91',
        title: 'HTML Projects',
        group: 'HTML Examples & Learning Resources',
        summary: 'پروژه‌ها جایی هستند که مفاهیم جدا از هم به یک صفحه واقعی تبدیل می‌شوند. این دوره هشت پروژه گام‌به‌گام دارد و در این درس می‌توانید نقشه آن‌ها، ساختار پوشه استاندارد و روش ارائه پروژه را ببینید.',
        points: [
            'پروژه‌های I تا VI در گروه HTML Projects، پروژه VII در بخش فرم‌ها و پروژه VIII در بخش رسانه قرار دارند.',
            'هر پروژه را در یک پوشه مستقل با index.html، پوشه css یا style.css و پوشه assets بسازید؛ مسیرهای نسبی را مرتب نگه دارید.',
            'برای هر پروژه یک README کوتاه بنویسید: هدف، امکانات، نحوه اجرا و چیزهایی که یاد گرفته‌اید.',
            'معیار پذیرش پروژه فقط زیبایی نیست: ساختار معنایی، واکنش‌گرایی، دسترس‌پذیری و اعتبارسنجی HTML هم مهم است.',
            'بعد از تکمیل، پروژه را روی یک میزبان استاتیک مثل GitHub Pages یا Netlify منتشر کنید تا در نمونه‌کار قابل مشاهده باشد.',
            'پروژه‌ها را بزرگ‌تر از نیاز شروع نکنید؛ اول نسخه ساده را کامل کنید، سپس یک قابلیت مشخص اضافه کنید.'
        ],
        steps: [
            'پروژه را انتخاب کنید و نیازها را به چند کار کوچک قابل بررسی تقسیم کنید.',
            'ساختار HTML را کامل و معنایی بنویسید و بدون CSS هم آن را بررسی کنید.',
            'استایل، چیدمان واکنش‌گرا و در صورت نیاز تعامل را اضافه کنید.',
            'صفحه را با کیبورد، صفحه‌خوان یا ابزار دسترس‌پذیری و W3C Validator تست کنید.',
            'پروژه را منتشر کنید و لینک و توضیح کوتاه آن را در نمونه‌کار قرار دهید.'
        ],
        table: {
            headers: ['پروژه', 'موضوع', 'خروجی کلیدی', 'مهارت‌های تمرین‌شده'],
            rows: [
                ['HTML Project I', 'معرفی شخصی', 'صفحه پروفایل ساده', 'ساختار سند، تیتر، پاراگراف، تصویر و لینک'],
                ['HTML Project II', 'کارت پروفایل', 'کارت استایل‌دار با CSS داخلی', 'رنگ، کلاس، تصویر و CSS'],
                ['HTML Project III', 'برنامه هفتگی', 'جدول برنامه و لیست اولویت‌ها', 'ادغام سلول، جدول و لیست'],
                ['HTML Project IV', 'صفحه فرود محصول', 'صفحه معرفی با بخش‌های مختلف', 'div، کلاس، id و Flexbox'],
                ['HTML Project V', 'محصول واکنش‌گرا', 'صفحه چندستونه در دسکتاپ و تک‌ستونه در موبایل', 'media query، Grid و تصویر واکنش‌گرا'],
                ['HTML Project VI', 'مقاله معنایی', 'مقاله با ساختار کامل سمانتیک', 'landmark، figure، time و متادیتا'],
                ['HTML Project VII', 'فرم ثبت‌نام', 'فرم گروه‌بندی‌شده با اعتبارسنجی', 'fieldset، انواع ورودی، validation و بازخورد'],
                ['HTML Project VIII', 'گالری رسانه', 'ویدئو، صدا و گالری تصاویر', 'video، track، audio، figure و Grid']
            ]
        },
        code: {
            caption: 'ساختار پیشنهادی پوشه پروژه',
            lang: 'text',
            source: `my-project/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── assets/
│   ├── images/
│   ├── fonts/
│   └── media/
└── README.md`
        },
        extra: {
            caption: 'قالب README پروژه',
            lang: 'text',
            source: `# نام پروژه

## هدف
در یک یا دو خط توضیح دهید پروژه چه مشکلی را حل می‌کند.

## امکانات
- ساختار معنایی و واکنش‌گرا
- دسترس‌پذیری با کیبورد
- فرم/رسانه/تعامل (در صورت وجود)

## اجرا
فایل index.html را در مرورگر باز کنید یا از Live Server استفاده کنید.

## آنچه یاد گرفتم
- ...
- ...`
        },
        tip: 'برای نمونه‌کار، کیفیت دو یا سه پروژه کامل بهتر از هشت پروژه نیمه‌کاره است. پروژه‌های ساده را بعد از تکمیل با هم ترکیب کنید تا یک وب‌سایت کامل‌تر بسازید.'
    },
    {
        id: 'html-website',
        num: '92',
        title: 'HTML Website',
        group: 'HTML Examples & Learning Resources',
        summary: 'ساخت یک وب‌سایت کامل یعنی تبدیل محتوا به چند بخش یا صفحه، ایجاد ناوبری روشن، طراحی واکنش‌گرا و آماده‌سازی برای انتشار. در این درس یک صفحه اصلی کامل برای وب‌سایت شخصی می‌سازید و مسیر گسترش آن را می‌بینید.',
        points: [
            'قبل از کدنویسی مشخص کنید سایت برای چه کسی است، چه صفحاتی دارد و کاربر در هر صفحه چه کاری باید انجام دهد.',
            'صفحه اصلی معمولاً از skip link، header با nav، main با بخش‌های معرفی/پروژه‌ها/تماس و footer تشکیل می‌شود.',
            'برای سایت چندصفحه‌ای، نام فایل‌ها را ساده و معنادار بگذارید: index.html، about.html، projects.html و contact.html.',
            'از متغیرهای CSS برای رنگ و فاصله استفاده کنید تا تغییر ظاهر سایت ساده باشد و در همه صفحات یکدستی حفظ شود.',
            'متادیتای هر صفحه (title، description، favicon و Open Graph) را جداگانه و توصیفی بنویسید.',
            'برای انتشار، خروجی استاتیک را روی GitHub Pages، Netlify یا Cloudflare Pages قرار دهید؛ مسیرهای نسبی و HTTPS را بررسی کنید.'
        ],
        steps: [
            'نقشه سایت و محتوای هر بخش را روی کاغذ بنویسید.',
            'ساختار HTML صفحه اصلی را با عناصر معنایی کامل کنید.',
            'استایل واکنش‌گرا را با CSS اضافه کنید و در عرض‌های مختلف تست کنید.',
            'فرم تماس را به یک سرویس یا endpoint امن وصل کنید؛ اعتبارسنجی سرور را فراموش نکنید.',
            'سایت را اعتبارسنجی، تست و سپس روی میزبان استاتیک منتشر کنید.'
        ],
        code: {
            caption: 'صفحه اصلی کامل وب‌سایت شخصی',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="وب‌سایت شخصی سارا محمدی؛ توسعه‌دهنده فرانت‌اند">
    <title>سارا محمدی | توسعه‌دهنده فرانت‌اند</title>
    <style>
        :root {
            --bg: #f8fafc;
            --surface: #ffffff;
            --text: #1e293b;
            --muted: #64748b;
            --brand: #047857;
            --border: #e2e8f0;
        }
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { margin: 0; font-family: Tahoma, sans-serif; background: var(--bg); color: var(--text); line-height: 1.8; }
        .skip-link { position: absolute; top: -60px; right: 16px; background: #0f172a; color: #fff; padding: 8px 14px; border-radius: 8px; }
        .skip-link:focus { top: 12px; }
        header { background: var(--surface); border-bottom: 1px solid var(--border); }
        .wrap { max-width: 920px; margin: 0 auto; padding: 0 16px; }
        header .wrap { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding-block: 14px; }
        nav ul { display: flex; gap: 16px; list-style: none; margin: 0; padding: 0; }
        a { color: var(--brand); }
        main { padding: 24px 0 40px; }
        .hero { padding: 40px 0 24px; }
        .hero h1 { margin: 0 0 8px; font-size: clamp(26px, 4vw, 40px); }
        .hero p { color: var(--muted); max-width: 60ch; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
        .card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 18px; }
        .card h3 { margin-top: 0; }
        form { max-width: 520px; background: var(--surface); border: 1px solid var(--border); border-radius: 14px; padding: 20px; }
        label { display: block; margin: 10px 0 4px; }
        input, textarea { width: 100%; font: inherit; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
        button { margin-top: 14px; padding: 10px 20px; border: 0; border-radius: 8px; background: var(--brand); color: #fff; font: inherit; cursor: pointer; }
        :focus-visible { outline: 3px solid var(--brand); outline-offset: 2px; }
        footer { border-top: 1px solid var(--border); padding: 24px 0; color: var(--muted); font-size: 13px; text-align: center; }
    </style>
</head>
<body>
    <a class="skip-link" href="#main">رفتن به محتوای اصلی</a>

    <header>
        <div class="wrap">
            <strong>سارا محمدی</strong>
            <nav aria-label="ناوبری اصلی">
                <ul>
                    <li><a href="#projects">پروژه‌ها</a></li>
                    <li><a href="#about">درباره من</a></li>
                    <li><a href="#contact">تماس</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <main id="main" tabindex="-1">
        <div class="wrap">
            <section class="hero" aria-labelledby="heroTitle">
                <h1 id="heroTitle">رابط‌های وب ساده، سریع و دسترس‌پذیر می‌سازم</h1>
                <p>توسعه‌دهنده فرانت‌اند با علاقه به HTML معنایی، CSS مدرن و تجربه کاربری روشن.</p>
            </section>

            <section id="projects" aria-labelledby="projectsTitle">
                <h2 id="projectsTitle">پروژه‌های منتخب</h2>
                <div class="cards">
                    <article class="card">
                        <h3>فروشگاه گیاهان</h3>
                        <p>صفحه محصول واکنش‌گرا با فرم سفارش و گالری تصاویر.</p>
                        <a href="projects/plants.html">مشاهده پروژه</a>
                    </article>
                    <article class="card">
                        <h3>وبلاگ فنی</h3>
                        <p>ساختار معنایی، حالت تیره و فهرست مطالب قابل دسترس.</p>
                        <a href="projects/blog.html">مشاهده پروژه</a>
                    </article>
                    <article class="card">
                        <h3>داشبورد وظایف</h3>
                        <p>مدیریت کارها با localStorage و طراحی واکنش‌گرا.</p>
                        <a href="projects/tasks.html">مشاهده پروژه</a>
                    </article>
                </div>
            </section>

            <section id="about" aria-labelledby="aboutTitle">
                <h2 id="aboutTitle">درباره من</h2>
                <p>چند سال است با HTML، CSS و JavaScript کار می‌کنم و به ساخت صفحه‌های تمیز و قابل استفاده اهمیت می‌دهم.</p>
            </section>

            <section id="contact" aria-labelledby="contactTitle">
                <h2 id="contactTitle">تماس با من</h2>
                <form action="/contact" method="post">
                    <label for="name">نام:</label>
                    <input id="name" name="name" type="text" required autocomplete="name">

                    <label for="email">ایمیل:</label>
                    <input id="email" name="email" type="email" required autocomplete="email">

                    <label for="message">پیام:</label>
                    <textarea id="message" name="message" rows="4" required></textarea>

                    <button type="submit">ارسال پیام</button>
                </form>
            </section>
        </div>
    </main>

    <footer>
        <p>© ۱۴۰۴ سارا محمدی — ساخته‌شده با HTML و CSS</p>
    </footer>
</body>
</html>`
        },
        tip: 'قبل از انتشار، لینک‌های نسبی و فرم را تست کنید و مطمئن شوید هیچ توکن یا اطلاعات خصوصی در فایل‌های عمومی قرار نگرفته است. سرعت و دسترس‌پذیری را بعد از انتشار هم با ابزارهای مرورگر بررسی کنید.'
    },
    {
        id: 'html-syllabus',
        num: '93',
        title: 'HTML Syllabus',
        group: 'HTML Examples & Learning Resources',
        summary: 'برنامه درسی این دوره ۱۱ بخش دارد و از مبانی ساختار صفحه شروع می‌شود و به پروژه، فرم، رسانه، دسترس‌پذیری، APIها، منابع و مرجع‌ها می‌رسد. این نقشه به شما کمک می‌کند مسیر یادگیری و پیشرفت خود را ببینید.',
        points: [
            'ترتیب پیشنهادی: آموزش پایه، پروژه‌های اول، فرم‌ها، گرافیک و رسانه، دسترس‌پذیری، APIها، مباحث پیشرفته و سپس مرجع‌ها.',
            'بخش مرجع (۹۷ تا ۱۱۳) برای مطالعه خطی نیست؛ وقتی به جزئیات یک تگ، کد وضعیت یا ویژگی نیاز داشتید به آن مراجعه کنید.',
            'پروژه‌های I تا VIII را حذف نکنید؛ هر پروژه چند مفهوم را در یک خروجی قابل ارائه ترکیب می‌کند.',
            'برای هر بخش یک خروجی کوچک تعریف کنید: صفحه، فرم، گالری یا گزارش تست؛ یادگیری بدون خروجی زود فراموش می‌شود.',
            'اگر زمان محدودی دارید، بخش‌های ۱ تا ۷ و ۱۰ را کامل کنید و بخش‌های ۸، ۹ و ۱۱ را در دور بعدی عمیق‌تر بخوانید.'
        ],
        table: {
            headers: ['بخش', 'شماره دروس', 'محتوا', 'خروجی پیشنهادی'],
            rows: [
                ['HTML Tutorial', '1 تا 44', 'ساختار، متن، رنگ، CSS، لینک، تصویر، جدول، لیست، چیدمان، واکنش‌گرایی، سمانتیک، SEO', 'صفحه مقاله کامل و واکنش‌گرا'],
                ['HTML Projects', '45 تا 50', 'شش پروژه گام‌به‌گام از معرفی شخصی تا مقاله معنایی', 'دو پروژه کامل‌شده در گیت‌هاب'],
                ['HTML Forms', '51 تا 59', 'فرم، صفت‌ها، عناصر، انواع ورودی، اعتبارسنجی، progress و meter', 'فرم ثبت‌نام دسترس‌پذیر'],
                ['HTML Graphics', '60 تا 61', 'Canvas و SVG', 'یک نمودار یا آیکون برداری'],
                ['HTML Media', '62 تا 66', 'رسانه، ویدئو، زیرنویس، صدا و جاسازی YouTube', 'گالری رسانه با زیرنویس'],
                ['Web Accessibility', '67 تا 72', 'WCAG، ARIA، فوکوس، Landmark، Skip Link و کنتراست', 'گزارش اصلاح دسترس‌پذیری'],
                ['Web APIs', '73 تا 79', 'Geolocation، Drag and Drop، Popover، Storage، Workers و SSE', 'یک ابزار کوچک تعاملی'],
                ['HTML Advanced', '80 تا 83', 'DOM، Web Components، امنیت و فرم‌های پیشرفته', 'کامپوننت یا فرم ارسال با Fetch'],
                ['HTML Certificate', '84', 'آمادگی آزمون و خودارزیابی', 'نتیجه آزمون آزمایشی'],
                ['Examples & Learning Resources', '85 تا 96', 'مثال، ویدئو، ویرایشگر، آزمون، تمرین، چالش، پروژه، وب‌سایت، برنامه مطالعه و مصاحبه', 'وب‌سایت شخصی و چک‌لیست مرور'],
                ['HTML References', '97 تا 113', 'تگ‌ها، صفت‌ها، پشتیبانی مرورگر، رویدادها، رنگ، رسانه، Doctype، کاراکترها، URL، زبان، کشور، HTTP، مبدل واحد و میانبرهای کیبورد', 'مراجعه سریع هنگام کدنویسی']
            ]
        },
        code: {
            caption: 'مسیر پیشنهادی هشت هفته‌ای',
            lang: 'text',
            source: `هفته ۱: دروس 1 تا 11 + پروژه I
هفته ۲: دروس 12 تا 19 + پروژه II و III
هفته ۳: دروس 20 تا 33 + پروژه IV، V و VI
هفته ۴: دروس 34 تا 50 + مرور پروژه‌ها
هفته ۵: دروس 51 تا 59 + پروژه VII
هفته ۶: دروس 60 تا 66 + پروژه VIII
هفته ۷: دروس 67 تا 79
هفته ۸: دروس 80 تا 96 + آزمون و انتشار وب‌سایت
مرجع‌ها (97 تا 113) در تمام هفته‌ها به‌صورت موردی استفاده شوند.`
        },
        tip: 'سرعت را با دیگری مقایسه نکنید. ملاک پیشرفت این است که بتوانید هر بخش را بدون کمک به یک خروجی قابل تست تبدیل کنید؛ اگر بخشی سخت بود، فقط همان بخش را تکرار کنید.'
    },
    {
        id: 'html-study-plan',
        num: '94',
        title: 'HTML Study Plan',
        group: 'HTML Examples & Learning Resources',
        summary: 'یک برنامه مطالعه مؤثر ترکیبی از یادگیری کوتاه، تمرین هم‌زمان، مرور فاصله‌دار و ساختن خروجی است. برنامه هشت‌هفته‌ای زیر برای حدود ۵ تا ۷ ساعت در هفته طراحی شده و می‌توانید آن را با سرعت خود تنظیم کنید.',
        points: [
            'جلسه‌های ۴۵ تا ۶۰ دقیقه‌ای را به دو بخش تقسیم کنید: نیمی مطالعه و نیمی کدنویسی واقعی.',
            'بعد از هر جلسه، در سه خط بنویسید چه یاد گرفتید، چه خطایی دیدید و قدم بعدی چیست.',
            'مرور فاصله‌دار مهم است: درس‌های هفته قبل را در ابتدای جلسه بعد با یک تمرین کوتاه مرور کنید.',
            'هر هفته باید یک خروجی قابل مشاهده داشته باشید؛ حتی یک صفحه کوچک بهتر از چند ساعت تماشای ویدئو است.',
            'اگر یک روز از برنامه عقب افتادید، برنامه را فشرده نکنید؛ یک تمرین را حذف یا به هفته بعد منتقل کنید.',
            'اشتباه‌ها را در یک دفتر خطا ثبت کنید؛ بیشتر خطاهای تکراری در HTML مربوط به تگ بسته‌نشده، صفت اشتباه و عدم تطابق label با id هستند.'
        ],
        table: {
            headers: ['هفته', 'موضوع', 'تمرین اصلی', 'خروجی قابل ارائه'],
            rows: [
                ['۱', 'ساختار سند، متن، نقل‌قول و کامنت', 'نوشتن صفحه معرفی و مقاله کوتاه', 'پروژه I'],
                ['۲', 'رنگ، CSS، لینک، تصویر، جدول و لیست', 'ساخت کارت پروفایل و برنامه هفتگی', 'پروژه II و III'],
                ['۳', 'چیدمان، واکنش‌گرایی، سمانتیک و فرم‌های پایه', 'ساخت صفحه فرود و مقاله معنایی', 'پروژه IV تا VI'],
                ['۴', 'dialog، details، سبک‌نویسی، موجودیت‌ها، کاراکترست، عملکرد و SEO', 'بازبینی و بهبود همه پروژه‌های قبلی', 'چک‌لیست بهبود پروژه‌ها'],
                ['۵', 'فرم‌ها، انواع ورودی، اعتبارسنجی و progress/meter', 'ساخت فرم ثبت‌نام کامل', 'پروژه VII'],
                ['۶', 'Canvas، SVG، ویدئو، صدا، زیرنویس و YouTube', 'ساخت گالری رسانه و یک شکل SVG یا Canvas', 'پروژه VIII'],
                ['۷', 'دسترس‌پذیری، ARIA، فوکوس، Popover، Storage، Workers و SSE', 'اصلاح پروژه‌ها با چک‌لیست دسترس‌پذیری و ساخت ابزار کوچک', 'گزارش دسترس‌پذیری + ابزار تعاملی'],
                ['۸', 'DOM، Web Components، امنیت، فرم پیشرفته و مرور کل دوره', 'ساخت وب‌سایت شخصی، آزمون و تمرین مصاحبه', 'وب‌سایت منتشرشده']
            ]
        },
        code: {
            caption: 'قالب گزارش مطالعه هفتگی با HTML',
            lang: 'html',
            source: `<article class="study-log">
    <h2>گزارش هفته ۱</h2>
    <p>پیشرفت: <progress value="5" max="7">۵ از ۷ جلسه</progress></p>

    <h3>آنچه یاد گرفتم</h3>
    <ul>
        <li>ساختار پایه سند و نقش head و body</li>
        <li>نوشتن تیترهای سلسله‌مراتبی</li>
    </ul>

    <h3>خطاهای این هفته</h3>
    <ol>
        <li>فراموش کردن alt برای تصویر</li>
        <li>بسته‌نکردن تگ پاراگراف</li>
    </ol>

    <details>
        <summary>برنامه هفته بعد</summary>
        <p>تمرین لینک، تصویر و جدول و تکمیل پروژه II.</p>
    </details>
</article>`
        },
        tip: 'برنامه را با زندگی واقعی خود تطبیق دهید. تداوم روزانه ۳۰ دقیقه‌ای معمولاً از یک جلسه هفت‌ساعته پراکنده اثر بیشتری دارد؛ مهم این است که هر جلسه یک خروجی کوچک داشته باشد.'
    },
    {
        id: 'html-interview-prep',
        num: '95',
        title: 'HTML Interview Prep',
        group: 'HTML Examples & Learning Resources',
        summary: 'مصاحبه HTML فقط حفظ کردن تعریف تگ‌ها نیست؛ مصاحبه‌کننده می‌خواهد ببیند ساختار معنایی، دسترس‌پذیری، فرم‌ها، رفتار مرورگر و امنیت را چگونه در تصمیم‌های واقعی به کار می‌برید. پاسخ خوب کوتاه، دقیق و همراه با مثال است.',
        points: [
            'پاسخ را با تعریف یک‌خطی شروع کنید، بعد یک مثال یا تفاوت مهم بگویید و در پایان کاربرد یا نکته دسترس‌پذیری را اضافه کنید.',
            'برای سؤال‌های کدنویسی، اول ساختار HTML را بنویسید و بلند فکر کنید؛ نام‌گذاری معنایی و labelها را فراموش نکنید.',
            'اگر پاسخ را نمی‌دانید، حدس بی‌ربط نزنید؛ بگویید چه چیزی را می‌دانید و چگونه بررسی می‌کنید.',
            'سؤال‌های رفتاری را با پروژه‌های واقعی پاسخ دهید: چه ساختم، چه مشکلی بود، چه تصمیمی گرفتم و نتیجه چه شد.',
            'قبل از مصاحبه، یک صفحه نمونه را روی تخته یا کاغذ بدون IDE بنویسید و آن را از نظر معنایی و دسترس‌پذیری توضیح دهید.'
        ],
        table: {
            headers: ['پرسش مصاحبه', 'پاسخ کوتاه و دقیق'],
            rows: [
                ['HTML چیست و زبان برنامه‌نویسی است؟', 'زبان نشانه‌گذاری برای ساختار و معنای محتوای وب است؛ منطق اجرایی ندارد و زبان برنامه‌نویسی محسوب نمی‌شود.'],
                ['تفاوت عناصر بلوکی و درون‌خطی چیست؟', 'بلوکی از خط جدید شروع می‌شود و عرض موجود را می‌گیرد؛ درون‌خطی در جریان متن می‌ماند. رفتار نمایش با CSS هم قابل تغییر است.'],
                ['چه زمانی از class و چه زمانی از id استفاده می‌کنید؟', 'class برای گروه‌بندی چند عنصر و استایل مشترک؛ id برای شناسه یکتا، لینک داخلی و اتصال label/ARIA.'],
                ['تفاوت alt و title چیست؟', 'alt متن جایگزین و ضروری برای دسترس‌پذیری است؛ title راهنمای تکمیلی است و جای alt را نمی‌گیرد.'],
                ['چرا استفاده از عناصر معنایی مهم است؟', 'به صفحه‌خوان‌ها، موتورهای جستجو و توسعه‌دهندگان ساختار صفحه را می‌فهمانند و خوانایی و نگهداری کد را بهتر می‌کنند.'],
                ['تفاوت GET و POST در فرم‌ها چیست؟', 'GET داده را در URL می‌فرستد و برای جستجو و داده غیرحساس است؛ POST داده را در بدنه می‌فرستد و برای تغییر وضعیت استفاده می‌شود. POST به‌تنهایی امنیت ایجاد نمی‌کند و HTTPS لازم است.'],
                ['چگونه فرم را دسترس‌پذیر می‌کنید؟', 'هر کنترل را با label و for/id به برچسب وصل می‌کنم، از fieldset/legend برای گروه‌ها استفاده می‌کنم و خطاها را متنی و قابل درک نمایش می‌دهم.'],
                ['DOCTYPE چه کاری انجام می‌دهد؟', 'به مرورگر می‌گوید سند HTML5 است و آن را در حالت استاندارد (Standards Mode) پردازش کند.'],
                ['تفاوت defer و async در script چیست؟', 'هر دو اسکریپت را بدون بلاک کردن تجزیه HTML دانلود می‌کنند؛ defer پس از پایان تجزیه و به ترتیب اجرا می‌شود، async هر وقت آماده شد.'],
                ['چگونه از XSS در درج داده کاربر جلوگیری می‌کنید؟', 'برای متن از textContent استفاده می‌کنم، از innerHTML با داده نامطمئن پرهیز می‌کنم، CSP اعمال می‌کنم و ورودی را در سرور هم اعتبارسنجی می‌کنم.'],
                ['تفاوت localStorage و sessionStorage چیست؟', 'localStorage بین جلسات و تب‌ها ماندگار است؛ sessionStorage فقط تا بستن تب همان جلسه باقی می‌ماند. هیچ‌کدام برای داده حساس مناسب نیستند.'],
                ['ARIA را چه زمانی استفاده می‌کنید؟', 'وقتی HTML بومی معنای کافی ندارد؛ اولویت با عنصر بومی درست است. ARIA نادرست می‌تواند از نبود آن بدتر باشد.'],
                ['تفاوت Canvas و SVG چیست؟', 'Canvas پیکسلی است و با JavaScript ترسیم می‌شود؛ SVG برداری و مبتنی بر DOM است و با تغییر اندازه کیفیت را حفظ می‌کند.'],
                ['چرا برای تصویر تزئینی alt خالی می‌گذاریم؟', 'تا صفحه‌خوان آن را نادیده بگیرد و متن بی‌ربط تزئینی را نخواند؛ تصویر معنادار باید alt توصیفی داشته باشد.'],
                ['عنصر picture چه مزیتی دارد؟', 'امکان انتخاب منبع بر اساس اندازه صفحه یا فرمت پشتیبانی‌شده را می‌دهد و img داخل آن نقش fallback دارد.'],
                ['چگونه یک صفحه را واکنش‌گرا می‌کنید؟', 'با متا viewport، واحدهای نسبی، تصاویر max-width:100%، چیدمان Flex/Grid و media query برای تغییر چیدمان در اندازه‌های مختلف.']
            ]
        },
        code: {
            caption: 'سؤال کدنویسی مصاحبه: فرم ثبت‌نام دسترس‌پذیر',
            lang: 'html',
            source: `<form id="signup" action="/register" method="post" novalidate>
    <fieldset>
        <legend>حساب کاربری</legend>

        <label for="email">ایمیل:</label>
        <input id="email" name="email" type="email" required autocomplete="email">

        <label for="password">رمز عبور (حداقل ۸ کاراکتر):</label>
        <input id="password" name="password" type="password" required minlength="8" autocomplete="new-password">

        <label>
            <input type="checkbox" name="terms" required>
            قوانین را می‌پذیرم
        </label>

        <button type="submit">ثبت‌نام</button>
        <p id="status" role="status"></p>
    </fieldset>
</form>

<script>
    const form = document.getElementById('signup');
    const statusEl = document.getElementById('status');

    form.addEventListener('submit', (event) => {
        if (!form.checkValidity()) {
            event.preventDefault();
            statusEl.textContent = 'لطفاً فیلدهای الزامی را کامل کنید.';
            form.reportValidity();
        }
    });
</script>`
        },
        tip: 'پاسخ‌ها را بلند تمرین کنید و برای هر کدام یک مثال از پروژه‌های خودتان آماده داشته باشید. مصاحبه‌کننده معمولاً از ادامه سؤال شما می‌فهمد که موضوع را واقعاً تجربه کرده‌اید یا فقط حفظ کرده‌اید.'
    },
    {
        id: 'html-summary',
        num: '96',
        title: 'HTML Summary',
        group: 'HTML Examples & Learning Resources',
        summary: 'این درس جمع‌بندی کل دوره است: اصول ساختار سند، معنای عناصر، فرم‌ها، دسترس‌پذیری، چیدمان، رسانه، APIها و امنیت. از این صفحه به‌عنوان چک‌لیست نهایی قبل از ساخت و انتشار صفحه استفاده کنید.',
        points: [
            'هر سند از <!DOCTYPE html> شروع می‌شود، عنصر html با lang و dir دارد و head شامل charset، viewport، title و متادیتای لازم است.',
            'ساختار معنایی را مقدم بر div بدانید: header، nav، main، section، article، aside و footer.',
            'هر صفحه یک h1 منطقی و سلسله‌مراتب درست تیترها دارد؛ سطح تیتر را با CSS تغییر دهید، نه با انتخاب تگ اشتباه.',
            'برای هر تصویر alt مناسب، برای هر کنترل فرم label و برای هر بخش پویا وضعیت قابل اعلام به صفحه‌خوان فراهم کنید.',
            'جدول‌ها فقط برای داده جدولی‌اند و باید caption، سرستون و در صورت نیاز scope داشته باشند.',
            'چیدمان را با Flexbox و Grid بسازید، واکنش‌گرایی را با viewport، واحدهای نسبی و media query مدیریت کنید.',
            'داده نامطمئن را با textContent درج کنید، iframe خارجی را sandbox کنید و اعتبارسنجی و امنیت را در سرور هم انجام دهید.',
            'قبل از انتشار، HTML را اعتبارسنجی کنید، با کیبورد تست کنید، کنتراست را بررسی کنید و رفتار صفحه را در موبایل ببینید.'
        ],
        table: {
            headers: ['حوزه', 'قانون کلیدی', 'اشتباه رایج'],
            rows: [
                ['ساختار سند', 'doctype، lang، dir، charset، viewport، title', 'فراموش کردن viewport یا title یکتا'],
                ['عناصر و صفت‌ها', 'تگ‌ها بسته شوند و صفت‌ها در تگ شروع باشند', 'صفت تکراری یا کوتیشن‌گذاری ناقص'],
                ['معناشناسی', 'عنصر معنایی مناسب به‌جای div عمومی', 'استفاده از div برای دکمه یا ناوبری'],
                ['لینک و تصویر', 'لینک قابل تشخیص، target امن، alt معنادار', 'لینک «اینجا کلیک کنید» و نبود alt'],
                ['جدول و لیست', 'caption، thead، th با scope، ساختار درست', 'استفاده از جدول برای چیدمان صفحه'],
                ['فرم‌ها', 'label، نوع ورودی مناسب، اعتبارسنجی دوطرفه', 'اتکا فقط به اعتبارسنجی مرورگر'],
                ['چیدمان', 'Flex برای یک‌بعدی، Grid برای دوبعدی، طراحی موبایل‌اول', 'عرض ثابت پیکسلی و اسکرول افقی'],
                ['دسترس‌پذیری', 'کیبورد، فوکوس واضح، کنتراست، ARIA حداقلی', 'حذف outline بدون جایگزین'],
                ['رسانه و گرافیک', 'منبع جایگزین، زیرنویس، ابعاد مشخص', 'autoplay بدون muted و بدون کنترل'],
                ['امنیت و API', 'textContent، sandbox، CSP، HTTPS', 'innerHTML با ورودی کاربر'],
                ['کیفیت', 'اعتبارسنجی، تست موبایل، بررسی دسترس‌پذیری', 'انتشار بدون تست کیبورد و کنتراست']
            ]
        },
        code: {
            caption: 'اسکلت نهایی یک صفحه استاندارد',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="توضیح کوتاه و یکتای صفحه">
    <title>عنوان یکتای صفحه | نام سایت</title>
    <style>
        .skip-link { position: absolute; top: -60px; right: 16px; padding: 8px 14px; background: #0f172a; color: #fff; border-radius: 8px; }
        .skip-link:focus { top: 12px; }
        :focus-visible { outline: 3px solid #047857; outline-offset: 2px; }
    </style>
</head>
<body>
    <a class="skip-link" href="#main">رفتن به محتوای اصلی</a>

    <header>
        <h1>نام سایت</h1>
        <nav aria-label="ناوبری اصلی">
            <a href="#main">خانه</a>
            <a href="#contact">تماس</a>
        </nav>
    </header>

    <main id="main" tabindex="-1">
        <article>
            <h2>عنوان محتوا</h2>
            <p>متن اصلی صفحه.</p>
        </article>
    </main>

    <footer id="contact">
        <p>© ۱۴۰۴ نام سایت</p>
    </footer>
</body>
</html>`
        },
        extra: {
            caption: 'چک‌لیست نهایی پیش از انتشار',
            lang: 'text',
            source: `[ ] HTML با W3C Validator بدون خطای مهم تأیید شد.
[ ] عنوان و description هر صفحه یکتا است.
[ ] فقط یک h1 و سلسله‌مراتب تیترها درست است.
[ ] همه تصاویر معنادار alt دارند و تصاویر تزئینی alt="" دارند.
[ ] فرم‌ها label دارند و خطاها متنی نمایش داده می‌شوند.
[ ] صفحه فقط با کیبورد قابل استفاده است و فوکوس دیده می‌شود.
[ ] کنتراست متن و دکمه‌ها بررسی شده است.
[ ] در عرض ۳۲۰ پیکسل اسکرول افقی وجود ندارد.
[ ] لینک‌های خارجی با target="_blank" دارای rel="noopener noreferrer" هستند.
[ ] هیچ داده حساسی در HTML، JavaScript یا localStorage قرار ندارد.`
        },
        tip: 'این دوره را با ساختن و منتشر کردن یک وب‌سایت کوچک تمام کنید. بعد از آن می‌توانید سراغ CSS پیشرفته‌تر، JavaScript و فریم‌ورک‌ها بروید؛ پایه‌ای که اینجا ساخته‌اید در همه آن‌ها به کارتان می‌آید.'
    }
);
