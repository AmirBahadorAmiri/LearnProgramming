COURSE_LESSONS.push(
    {
        id: 'js-l290',
        num: '290',
        title: 'JavaScript Examples',
        group: 'JavaScript Examples',
        summary: 'این گروه مجموعه‌ای از مثال‌های کاربردی JavaScript را جمع می‌کند: دستکاری DOM، کار با ورودی‌ها و رویدادها، APIهای مرورگر، کنترل ویدیو، ویرایشگر کد ساده و ساخت یک وب‌سایت کوچک. هر مثال یک صفحهٔ HTML کامل است که می‌توانید آن را ذخیره و در مرورگر اجرا کنید.',
        points: [
            'برای اجرای هر مثال، کد را در فایلی با پسوند .html ذخیره کنید، با مرورگر باز کنید و Console (کلید F12) را برای دیدن خطاها بررسی کنید.',
            'مثال‌های DOM نشان می‌دهند چگونه عنصر را انتخاب، ایجاد، تغییر و حذف کنیم.',
            'مثال‌های ورودی و رویدادها به کاربر اجازه می‌دهند با فرم و صفحه تعامل کند.',
            'مثال‌های مرورگر از APIهای window، location و دیالوگ‌های ساده استفاده می‌کنند.',
            'بهتر است هر مثال را تغییر دهید، مثلاً متن‌ها یا شرط‌ها را عوض کنید و نتیجه را ببینید.'
        ],
        table: {
            headers: ['درس', 'موضوع'],
            rows: [
                ['291', 'JavaScript HTML DOM Examples'],
                ['292', 'JavaScript HTML Input Examples'],
                ['293', 'JavaScript HTML Objects Examples'],
                ['294', 'JavaScript HTML Events Examples'],
                ['295', 'JavaScript Browser Examples'],
                ['296', 'JavaScript Videos'],
                ['297', 'JavaScript Editor'],
                ['298', 'JavaScript Website']
            ]
        },
        code: {
            caption: 'اولین مثال اجرایی',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مثال JavaScript</title>
</head>
<body>
    <h1 id="title">مثال JavaScript</h1>
    <button id="btn">تغییر متن</button>
    <script>
        const btn = document.getElementById('btn');
        btn.addEventListener('click', () => {
            document.getElementById('title').textContent = 'متن تغییر کرد!';
        });
    </script>
</body>
</html>`
        },
        tip: 'کدهای این گروه نمونه‌های کوچک و مستقل‌اند؛ برای تمرین بیشتر یکی از قابلیت‌های همان صفحه را خودتان اضافه کنید.'
    },
    {
        id: 'js-l291',
        num: '291',
        title: 'JavaScript HTML DOM Examples',
        group: 'JavaScript Examples',
        summary: 'مثال‌های DOM نشان می‌دهند چگونه با JavaScript ساختار و محتوای صفحه را تغییر دهیم. در این مثال یک عنصر جدید ساخته می‌شود، به صفحه اضافه می‌شود، استایل آن تغییر می‌کند و در پایان حذف می‌شود.',
        points: [
            'getElementById یا querySelector عنصر موجود را انتخاب می‌کنند؛ یکی سریع‌تر و دیگری انعطاف‌پذیرتر است.',
            'createElement عنصر جدید می‌سازد و appendChild آن را به سند اضافه می‌کند.',
            'textContent متن امن می‌نویسد؛ اگر محتوای کاربر را با innerHTML درج کنید، ریسک XSS دارید.',
            'کلاس و استایل را با classList و style تغییر دهید تا ظاهر با CSS مدیریت شود.',
            'removeChild یا element.remove() عنصر را از DOM حذف می‌کند.'
        ],
        table: {
            headers: ['متد/ویژگی', 'کار'],
            rows: [
                ['getElementById(id)', 'انتخاب عنصر با شناسه'],
                ['querySelector(selector)', 'انتخاب اولین عنصر مطابق سلکتور'],
                ['createElement(tag)', 'ساخت عنصر جدید'],
                ['appendChild(node)', 'افزودن عنصر به انتهای والد'],
                ['remove()', 'حذف عنصر از DOM']
            ]
        },
        code: {
            caption: 'ساخت، استایل و حذف عنصر',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مثال DOM</title>
</head>
<body>
    <ul id="list"></ul>
    <button id="add">افزودن مورد</button>
    <button id="remove">حذف مورد</button>
    <script>
        const list = document.getElementById('list');
        let count = 0;

        document.getElementById('add').addEventListener('click', () => {
            count++;
            const item = document.createElement('li');
            item.textContent = \`مورد \${count}\`;
            item.style.color = count % 2 ? 'crimson' : 'navy';
            list.appendChild(item);
        });

        document.getElementById('remove').addEventListener('click', () => {
            list.lastElementChild?.remove();
            if (count > 0) count--;
        });
    </script>
</body>
</html>`
        },
        tip: 'برای کار با DOM سنگین، تغییرات را جمع کنید و یک‌بار در صفحه اعمال کنید؛ DocumentFragment گزینهٔ خوبی برای افزودن گروهی عناصر است.'
    },
    {
        id: 'js-l292',
        num: '292',
        title: 'JavaScript HTML Input Examples',
        group: 'JavaScript Examples',
        summary: 'مثال‌های ورودی نشان می‌دهند چگونه مقدار input، select، checkbox و radio را بخوانیم، اعتبارسنجی کنیم و نتیجه را در صفحه نمایش دهیم. در این مثال یک فرم کوچک نام و سن را می‌گیرد و پیام مناسب تولید می‌کند.',
        points: [
            'مقدار بیشتر ورودی‌ها به‌صورت رشته است؛ پیش از محاسبهٔ عددی با Number() یا parseInt() تبدیل کنید.',
            'برای checkbox از checked و برای radio از checked روی گزینهٔ انتخاب‌شده استفاده کنید.',
            'با event.preventDefault() در رویداد submit می‌توان از ارسال واقعی فرم جلوگیری کرد.',
            'ورودی کاربر را همیشه اعتبارسنجی کنید: خالی نباشد، عدد معتبر باشد و در بازهٔ مورد انتظار قرار گیرد.',
            'برای اتصال برچسب به ورودی از for در label و id در ورودی استفاده کنید تا دسترس‌پذیری بهتر شود.'
        ],
        table: {
            headers: ['ورودی', 'خواندن مقدار'],
            rows: [
                ['input متنی/عددی', 'input.value'],
                ['checkbox', 'input.checked'],
                ['select', 'select.value'],
                ['radio', 'input.checked']
            ]
        },
        code: {
            caption: 'خواندن و اعتبارسنجی ورودی فرم',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مثال ورودی</title>
</head>
<body>
    <form id="form">
        <label for="name">نام:</label>
        <input id="name" required>
        <label for="age">سن:</label>
        <input id="age" type="number" min="1" max="120" required>
        <button type="submit">بررسی</button>
    </form>
    <p id="result"></p>
    <script>
        document.getElementById('form').addEventListener('submit', (event) => {
            event.preventDefault();
            const name = document.getElementById('name').value.trim();
            const age = Number(document.getElementById('age').value);
            const result = document.getElementById('result');

            if (!name) {
                result.textContent = 'نام را وارد کنید.';
            } else if (!Number.isInteger(age) || age < 1 || age > 120) {
                result.textContent = 'سن باید عددی بین 1 و 120 باشد.';
            } else {
                result.textContent = \`\${name}، \${age} ساله است.\`;
            }
        });
    </script>
</body>
</html>`
        },
        tip: 'اعتبارسنجی HTML (مثل required و min) فقط کمک‌کننده است؛ همیشه در JavaScript هم ورودی را بررسی کنید چون کاربر می‌تواند آن را دور بزند.'
    },
    {
        id: 'js-l293',
        num: '293',
        title: 'JavaScript HTML Objects Examples',
        group: 'JavaScript Examples',
        summary: 'در این مثال با عنصرهای HTML مانند تصویر، پیوند و جدول کار می‌کنیم. کد ویژگی‌های src و href را تغییر می‌دهد، تعداد ردیف‌های جدول را می‌خواند و یک ردیف جدید به جدول اضافه می‌کند.',
        points: [
            'هر عنصر HTML یک شیء با ویژگی‌ها و متدهای مخصوص خود است؛ مثلاً img دارای src و alt و table دارای rows است.',
            'برای تغییر ویژگی‌ها از property یا setAttribute و برای خواندن از getAttribute استفاده کنید.',
            'مجموعه‌های زندهٔ DOM مثل table.rows و images با تغییر DOM به‌روز می‌شوند.',
            'برای پیوندهای خارجی، rel="noopener noreferrer" همراه target="_blank" امنیت را افزایش می‌دهد.',
            'به‌جای دستکاری مستقیم ویژگی‌های ظاهری، کلاس CSS را تغییر دهید.'
        ],
        table: {
            headers: ['عنصر', 'ویژگی/مجموعه مفید'],
            rows: [
                ['img', 'src, alt, width, height'],
                ['a', 'href, target, rel'],
                ['form', 'elements, submit()'],
                ['table', 'rows, insertRow(), deleteRow()']
            ]
        },
        code: {
            caption: 'کار با پیوند و جدول HTML',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مثال اشیاء HTML</title>
</head>
<body>
    <a id="link" href="https://example.com" target="_blank" rel="noopener noreferrer">پیوند</a>
    <table id="table" border="1">
        <tr><th>درس</th><th>موضوع</th></tr>
        <tr><td>1</td><td>مبانی</td></tr>
    </table>
    <button id="addRow">افزودن ردیف</button>
    <p id="info"></p>
    <script>
        const table = document.getElementById('table');
        const link = document.getElementById('link');

        console.log(table.rows.length); // 2
        console.log(link.href);         // آدرس کامل پیوند

        document.getElementById('addRow').addEventListener('click', () => {
            const row = table.insertRow();
            row.insertCell().textContent = table.rows.length - 1;
            row.insertCell().textContent = 'موضوع جدید';
            document.getElementById('info').textContent =
                \`تعداد ردیف‌ها: \${table.rows.length}\`;
        });
    </script>
</body>
</html>`
        },
        tip: 'برای کار با جدول‌ها insertRow و insertCell ایندکس‌ها و ساختار را تمیزتر مدیریت می‌کنند؛ ردیف‌های داده را از ردیف سرستون جدا نگه دارید.'
    },
    {
        id: 'js-l294',
        num: '294',
        title: 'JavaScript HTML Events Examples',
        group: 'JavaScript Examples',
        summary: 'مثال‌های رویداد نشان می‌دهند چگونه به کلیک، حرکت ماوس و فشردن کلید واکنش نشان دهیم. در این صفحه یک دکمهٔ شمارنده، ناحیهٔ حساس به ماوس و نمایش کلید فشرده‌شده داریم.',
        points: [
            'addEventListener برای هر رویداد یک شنونده ثبت می‌کند و می‌توان چند شنونده برای یک رویداد داشت.',
            'شیء event اطلاعات رویداد مثل target، clientX/clientY و key را در اختیار می‌گذارد.',
            'برای جلوگیری از رفتار پیش‌فرض مرورگر از event.preventDefault() استفاده کنید.',
            'برای رویدادهای صفحه‌کلید، key را با مقدار منطقی مقایسه کنید و در صورت نیاز از keydown روی document استفاده کنید.',
            'شنونده‌ای که دیگر لازم نیست با removeEventListener حذف کنید تا حافظه آزاد شود.'
        ],
        table: {
            headers: ['رویداد', 'چه زمانی رخ می‌دهد'],
            rows: [
                ['click', 'کلیک ماوس یا لمس'],
                ['mouseenter / mouseleave', 'ورود و خروج اشاره‌گر'],
                ['keydown', 'فشردن کلید صفحه‌کلید'],
                ['submit', 'ارسال فرم']
            ]
        },
        code: {
            caption: 'شمارش کلیک، رویداد ماوس و کلید',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مثال رویدادها</title>
    <style>
        #box { width: 160px; height: 80px; background: #e0e7ff; display: grid; place-items: center; }
    </style>
</head>
<body>
    <button id="btn">کلیک‌ها: 0</button>
    <div id="box">اینجا حرکت کنید</div>
    <p id="key">کلید: —</p>
    <script>
        let clicks = 0;
        const btn = document.getElementById('btn');
        btn.addEventListener('click', () => {
            btn.textContent = \`کلیک‌ها: \${++clicks}\`;
        });

        const box = document.getElementById('box');
        box.addEventListener('mouseenter', () => box.style.background = '#fde68a');
        box.addEventListener('mouseleave', () => box.style.background = '#e0e7ff');

        document.addEventListener('keydown', (event) => {
            document.getElementById('key').textContent = \`کلید: \${event.key}\`;
        });
    </script>
</body>
</html>`
        },
        tip: 'برای انیمیشن‌های وابسته به ماوس، رویدادهای pointer مثل pointermove را ترجیح دهید تا لمس و قلم هم پشتیبانی شوند.'
    },
    {
        id: 'js-l295',
        num: '295',
        title: 'JavaScript Browser Examples',
        group: 'JavaScript Examples',
        summary: 'مثال‌های مرورگر قابلیت‌های خود مرورگر را نشان می‌دهند: اندازهٔ پنجره، آدرس صفحه، اطلاعات مرورگر و دیالوگ‌های ساده. در این مثال اطلاعات محیط مرورگر در صفحه نمایش داده می‌شود و دکمه‌ها چند قابلیت را آزمایش می‌کنند.',
        points: [
            'window.innerWidth و innerHeight ابعاد ناحیهٔ قابل مشاهده را می‌دهند و با رویداد resize تغییر می‌کنند.',
            'location اطلاعات آدرس صفحه را دارد؛ location.reload صفحه را دوباره بارگذاری می‌کند.',
            'navigator.language زبان مرورگر را می‌دهد، اما برای تشخیص قابلیت‌ها به userAgent اعتماد نکنید.',
            'alert و confirm و prompt دیالوگ‌های مرورگر هستند و کد را تا پاسخ کاربر متوقف می‌کنند.',
            'باز کردن پنجره با window.open باید در پاسخ به کلیک کاربر باشد تا مرورگر آن را مسدود نکند.'
        ],
        table: {
            headers: ['API', 'کاربرد'],
            rows: [
                ['window.innerWidth', 'عرض ناحیهٔ نمایش'],
                ['location.href', 'آدرس کامل صفحه'],
                ['navigator.language', 'زبان مرورگر'],
                ['history.length', 'تعداد ورودی‌های تاریخچه']
            ]
        },
        code: {
            caption: 'اندازهٔ پنجره و دیالوگ ساده',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مثال مرورگر</title>
</head>
<body>
    <button id="size">نمایش اندازهٔ پنجره</button>
    <button id="hello">سلام کردن</button>
    <p id="out"></p>
    <script>
        const out = document.getElementById('out');

        document.getElementById('size').addEventListener('click', () => {
            out.textContent = \`اندازهٔ پنجره: \${window.innerWidth} × \${window.innerHeight}\`;
        });

        document.getElementById('hello').addEventListener('click', () => {
            const name = prompt('نام شما چیست؟');
            if (name !== null) {
                alert(\`سلام \${name.trim() || 'کاربر'}!\`);
            }
        });

        out.textContent = \`زبان: \${navigator.language} | صفحه: \${location.pathname}\`;
    </script>
</body>
</html>`
        },
        tip: "امروزه به‌جای تشخیص مرورگر از userAgent، پشتیبانی قابلیت‌ها را بررسی کنید؛ مثلاً typeof fetch === 'function' یا 'geolocation' in navigator."
    },
    {
        id: 'js-l296',
        num: '296',
        title: 'JavaScript Videos',
        group: 'JavaScript Examples',
        summary: 'در این درس کنترل پخش ویدیوی HTML5 با JavaScript را می‌بینیم: پخش و توقف، بی‌صدا کردن و نمایش زمان جاری. این کار با متدها و ویژگی‌های شیء video انجام می‌شود و برای ساخت پخش‌کنندهٔ سفارشی کاربردی است.',
        points: [
            'عنصر video متدهای play() و pause() دارد؛ play() یک Promise برمی‌گرداند که ممکن است به‌دلیل سیاست خودپخش مرورگر رد شود.',
            'ویژگی‌های paused، currentTime، duration، volume و muted وضعیت ویدیو را نشان می‌دهند یا تغییر می‌دهند.',
            'برای بی‌صدا کردن ویدیو، muted = true معمولاً اجازهٔ پخش خودکار را در مرورگرها ساده‌تر می‌کند.',
            'ویدیو باید یک فایل یا منبع معتبر داشته باشد؛ می‌توانید از یک ویدیوی نمونهٔ عمومی یا فایل محلی استفاده کنید.',
            'رویدادهای loadedmetadata، timeupdate و ended برای به‌روزرسانی رابط کاربری مفیدند.'
        ],
        table: {
            headers: ['متد/ویژگی', 'کار'],
            rows: [
                ['play()', 'شروع یا ادامهٔ پخش'],
                ['pause()', 'توقف پخش'],
                ['currentTime', 'زمان جاری به ثانیه'],
                ['duration', 'طول کل ویدیو به ثانیه'],
                ['muted', 'بی‌صدا بودن']
            ]
        },
        code: {
            caption: 'کنترل ویدیوی HTML5',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مثال ویدیو</title>
</head>
<body>
    <video id="video" width="320" controls muted>
        <source src="sample.mp4" type="video/mp4">
        مرورگر شما از ویدیو پشتیبانی نمی‌کند.
    </video>
    <button id="play">پخش</button>
    <button id="pause">توقف</button>
    <button id="mute">تغییر صدا</button>
    <p id="status"></p>
    <script>
        const video = document.getElementById('video');
        const status = document.getElementById('status');

        document.getElementById('play').addEventListener('click', async () => {
            try {
                await video.play();
            } catch (error) {
                status.textContent = 'پخش ممکن نشد: ' + error.message;
            }
        });

        document.getElementById('pause').addEventListener('click', () => video.pause());
        document.getElementById('mute').addEventListener('click', () => {
            video.muted = !video.muted;
        });

        video.addEventListener('timeupdate', () => {
            status.textContent = \`زمان: \${video.currentTime.toFixed(1)} از \${video.duration.toFixed(1)} ثانیه\`;
        });
    </script>
</body>
</html>`
        },
        tip: 'فایل sample.mp4 را کنار این صفحه قرار دهید یا آدرس ویدیوی دیگری بدهید؛ برای آزمودن سریع، یک ویدیوی کوتاه محلی انتخاب کنید.'
    },
    {
        id: 'js-l297',
        num: '297',
        title: 'JavaScript Editor',
        group: 'JavaScript Examples',
        summary: 'در این مثال یک ویرایشگر سادهٔ HTML/CSS/JS می‌سازیم: کاربر کد را در textarea می‌نویسد و با کلیک روی دکمه، نتیجه در iframe کنار صفحه نمایش داده می‌شود. این الگو پایهٔ ابزارهای آزمایش کد آنلاین است.',
        points: [
            'محتوای textarea را با value بخوانید و برای نمایش امن از textContent/value استفاده کنید.',
            'برای اجرای کد در iframe امن‌تر است از sandbox استفاده کنید؛ sandbox="allow-scripts" اجازهٔ اجرای اسکریپت می‌دهد.',
            'با srcdoc می‌توان یک سند کامل HTML را به‌صورت رشته به iframe داد.',
            'هر بار با تغییر کد، srcdoc را دوباره مقداردهی کنید تا نتیجهٔ جدید نمایش داده شود.',
            'برای جلوگیری از اجرای بی‌رویهٔ کد هنگام تایپ، به‌جای input از دکمه یا debounce استفاده کنید.'
        ],
        table: {
            headers: ['روش/ویژگی', 'کاربرد'],
            rows: [
                ['iframe.srcdoc', 'بارگذاری سند HTML از رشته'],
                ['sandbox', 'محدودکردن دسترسی‌های iframe'],
                ['textarea.value', 'خواندن یا نوشتن محتوای ویرایشگر'],
                ['localStorage', 'ذخیرهٔ کد بین بازدیدها (اختیاری)']
            ]
        },
        code: {
            caption: 'ویرایشگر ساده با iframe',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>ویرایشگر ساده</title>
    <style>
        body { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-family: sans-serif; }
        textarea { width: 100%; height: 240px; direction: ltr; font-family: monospace; }
        iframe { width: 100%; height: 240px; border: 1px solid #ccc; background: #fff; }
    </style>
</head>
<body>
    <textarea id="code" dir="ltr">&lt;h1&gt;سلام!&lt;/h1&gt;
&lt;p&gt;این کد را ویرایش کنید.&lt;/p&gt;</textarea>
    <iframe id="preview" sandbox="allow-scripts"></iframe>
    <button id="run">اجرای کد</button>
    <script>
        const code = document.getElementById('code');
        const preview = document.getElementById('preview');

        function run() {
            preview.srcdoc = \`<!DOCTYPE html><html lang="fa" dir="rtl">
                <body>\${code.value}</body></html>\`;
        }

        document.getElementById('run').addEventListener('click', run);
        run();
    </script>
</body>
</html>`
        },
        tip: 'کد کاربر را در iframe بدون allow-same-origin اجرا کنید تا به صفحهٔ اصلی و localStorage دسترسی نداشته باشد؛ برای آزمودن کدهای پیچیده‌تر، sandbox را دقیق محدود کنید.'
    },
    {
        id: 'js-l298',
        num: '298',
        title: 'JavaScript Website',
        group: 'JavaScript Examples',
        summary: 'در این مثال یک وب‌سایت کوچک تک‌صفحه‌ای می‌سازیم که منوی ناوبری، تغییر بخش فعال و دکمهٔ حالت تاریک دارد. با کلیک روی هر لینک، بخش مربوطه نمایش داده می‌شود و انتخاب کاربر در متغیر وضعیت نگه داشته می‌شود.',
        points: [
            'ساختار صفحه را با HTML معنایی بسازید: header، nav، main و sectionها.',
            'برای جابه‌جایی بین بخش‌ها می‌توانید کلاس active را تغییر دهید یا ویژگی hidden را روی sectionها تنظیم کنید.',
            'رویداد کلیک لینک‌ها را مدیریت کنید و در صورت نیاز از preventDefault برای جلوگیری از پرش صفحه استفاده کنید.',
            'حالت تاریک را با افزودن class روی body و تعریف استایل‌ها در CSS مدیریت کنید.',
            'برای دسترس‌پذیری، لینک فعال را با aria-current="page" مشخص کنید.'
        ],
        table: {
            headers: ['بخش', 'نقش در مثال'],
            rows: [
                ['header / nav', 'عنوان و منوی سایت'],
                ['main / section', 'محتوای هر صفحه'],
                ['class active', 'بخش و لینک فعال'],
                ['aria-current', 'اعلام صفحهٔ فعلی به صفحه‌خوان']
            ]
        },
        code: {
            caption: 'وب‌سایت تک‌صفحه‌ای با منو و حالت تاریک',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>وب‌سایت ساده</title>
    <style>
        body { font-family: sans-serif; margin: 0; }
        body.dark { background: #111; color: #eee; }
        nav a { margin: 0 8px; cursor: pointer; color: inherit; }
        nav a.active { font-weight: bold; text-decoration: underline; }
        section { display: none; padding: 20px; }
        section.active { display: block; }
    </style>
</head>
<body>
    <header>
        <h1>وب‌سایت من</h1>
        <nav>
            <a href="#home" class="active" aria-current="page">خانه</a>
            <a href="#about">درباره</a>
            <a href="#contact">تماس</a>
        </nav>
        <button id="theme">تغییر تم</button>
    </header>
    <main>
        <section id="home" class="active"><h2>خانه</h2><p>به سایت خوش آمدید.</p></section>
        <section id="about"><h2>درباره</h2><p>این یک وب‌سایت نمونه است.</p></section>
        <section id="contact"><h2>تماس</h2><p>ایمیل: info@example.com</p></section>
    </main>
    <script>
        const links = document.querySelectorAll('nav a');
        const sections = document.querySelectorAll('section');

        links.forEach(link => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const target = link.getAttribute('href').slice(1);

                links.forEach(a => {
                    a.classList.toggle('active', a === link);
                    if (a === link) a.setAttribute('aria-current', 'page');
                    else a.removeAttribute('aria-current');
                });
                sections.forEach(section => {
                    section.classList.toggle('active', section.id === target);
                });
            });
        });

        document.getElementById('theme').addEventListener('click', () => {
            document.body.classList.toggle('dark');
        });
    </script>
</body>
</html>`
        },
        tip: 'برای سایت‌های بزرگ‌تر به‌جای مدیریت دستی بخش‌ها از مسیریابی مبتنی بر hash یا History API استفاده کنید و همیشه حالت فعلی را با URL همگام نگه دارید.'
    }
);
