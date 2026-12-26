COURSE_LESSONS.push(
    {
        id: 'js-l130',
        num: '130',
        title: 'JavaScript Counter',
        group: 'JavaScript Projects',
        summary: 'در این پروژه یک شمارنده ساده می‌سازیم که با دکمه‌های افزایش، کاهش و ریست مقدار خود را تغییر می‌دهد. هدف، تمرین انتخاب عنصر با DOM، گوش‌دادن به رویداد کلیک و به‌روزرسانی متن صفحه است.',
        points: [
            'مقدار شمارنده را در یک متغیر نگه می‌داریم و بعد از هر تغییر، متن عنصر را با textContent به‌روز می‌کنیم.',
            'به جای نوشتن onclick در HTML، از addEventListener برای هر دکمه استفاده می‌کنیم تا رفتار از ساختار جدا بماند.',
            'کد اسکریپت را بعد از عناصر HTML یا داخل رویداد DOMContentLoaded قرار می‌دهیم تا عناصر قبل از اجرا در دسترس باشند.',
            'برای جلوگیری از منفی‌شدن یا محدودکردن بازه، شرط را قبل از تغییر مقدار بررسی می‌کنیم.',
            'خواندن و تبدیل مقدار با Number یا parseInt انجام می‌شود وقتی مقدار از ورودی گرفته شود.'
        ],
        code: {
            caption: 'شمارنده کامل با افزایش، کاهش و ریست',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>شمارنده</title>
</head>
<body>
    <h1>شمارنده</h1>
    <p id="count">0</p>
    <button id="increase">افزایش</button>
    <button id="decrease">کاهش</button>
    <button id="reset">ریست</button>

    <script>
        const countEl = document.getElementById('count');
        let count = 0;

        function update() {
            countEl.textContent = count;
        }

        document.getElementById('increase').addEventListener('click', () => {
            count++;
            update();
        });

        document.getElementById('decrease').addEventListener('click', () => {
            if (count > 0) {
                count--;
                update();
            }
        });

        document.getElementById('reset').addEventListener('click', () => {
            count = 0;
            update();
        });
    </script>
</body>
</html>`
        },
        tip: 'اگر چند دکمه رفتار مشابه دارند می‌توانید با ویژگی data-action و یک شنونده روی والد مشترک، کد را کوتاه‌تر کنید (Event Delegation).'
    },
    {
        id: 'js-l131',
        num: '131',
        title: 'JavaScript Event Listener',
        group: 'JavaScript Projects',
        summary: 'Event Listener یعنی گوش‌دهنده رویداد؛ تابعی که وقتی اتفاقی مثل کلیک، تایپ یا ارسال فرم رخ می‌دهد اجرا می‌شود. در این پروژه چند نوع رویداد را با addEventListener مدیریت می‌کنیم و شیء event را می‌شناسیم.',
        points: [
            'addEventListener(event, handler) رویداد را به عنصر متصل می‌کند و اجازه می‌دهد چند شنونده روی یک رویداد داشته باشیم.',
            'شیء event اطلاعات رویداد را دارد: event.target عنصر مبدأ، event.type نوع رویداد و event.preventDefault() جلوگیری از رفتار پیش‌فرض.',
            'برای حذف شنونده باید تابع نام‌دار را به removeEventListener بدهیم؛ توابع بی‌نام مستقیم در حذف کار نمی‌کنند.',
            'با event.key در رویداد keydown می‌توان کلیدهای خاصی مثل Enter یا Escape را تشخیص داد.',
            'رویدادهای رایج: click، input، change، submit، keydown، mouseenter، focus و blur.'
        ],
        code: {
            caption: 'مدیریت کلیک، تایپ و ارسال فرم با addEventListener',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>Event Listener</title>
</head>
<body>
    <button id="btn">کلیک کن</button>
    <input id="nameInput" placeholder="نام خود را بنویسید">
    <p id="output">هنوز چیزی ننوشته‌اید.</p>

    <form id="myForm">
        <input id="text" placeholder="متن">
        <button type="submit">ارسال</button>
    </form>

    <script>
        const btn = document.getElementById('btn');
        const output = document.getElementById('output');
        const input = document.getElementById('nameInput');

        function handleClick(event) {
            output.textContent = 'روی دکمه کلیک شد!';
        }
        btn.addEventListener('click', handleClick);

        input.addEventListener('input', event => {
            output.textContent = 'سلام ' + (event.target.value || 'کاربر');
        });

        document.getElementById('myForm').addEventListener('submit', event => {
            event.preventDefault();
            console.log('فرم ارسال شد بدون بارگذاری مجدد صفحه');
        });
    </script>
</body>
</html>`
        }
    },
    {
        id: 'js-l132',
        num: '132',
        title: 'JavaScript To-Do List',
        group: 'JavaScript Projects',
        summary: 'پروژه لیست کارها یک تمرین کامل برای کار با آرایه‌ها، ساخت عناصر DOM و رویدادها است. کاربر کار جدید اضافه می‌کند، با کلیک روی کار وضعیت انجام‌شدن را تغییر می‌دهد و می‌تواند آن را حذف کند.',
        points: [
            'وضعیت برنامه را در یک آرایه از شیءها نگه می‌داریم؛ هر کار شامل متن و وضعیت انجام‌شدن است.',
            'هر بار پس از تغییر داده‌ها، تابع render لیست را از نو می‌سازد تا صفحه با داده هم‌گام بماند.',
            'برای ساختن آیتم‌ها از createElement و textContent استفاده می‌کنیم؛ این روش در برابر تزریق HTML امن‌تر از innerHTML با متن کاربر است.',
            'رویداد کلیک دکمه حذف باید با stopPropagation از کلیک روی خود آیتم جدا شود.',
            'مقدار ورودی را با trim پاک می‌کنیم و از افزودن کار خالی جلوگیری می‌کنیم.'
        ],
        code: {
            caption: 'لیست کارهای کامل با افزودن، انجام‌شدن و حذف',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>لیست کارها</title>
</head>
<body>
    <h1>لیست کارها</h1>
    <input id="taskInput" placeholder="کار جدید...">
    <button id="addBtn">افزودن</button>
    <ul id="taskList"></ul>

    <script>
        const input = document.getElementById('taskInput');
        const addBtn = document.getElementById('addBtn');
        const list = document.getElementById('taskList');
        let tasks = [];

        function render() {
            list.innerHTML = '';
            tasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.textContent = task.text + ' ';
                li.style.cursor = 'pointer';
                li.style.textDecoration = task.done ? 'line-through' : 'none';

                li.addEventListener('click', () => {
                    tasks[index].done = !tasks[index].done;
                    render();
                });

                const del = document.createElement('button');
                del.textContent = 'حذف';
                del.addEventListener('click', event => {
                    event.stopPropagation();
                    tasks.splice(index, 1);
                    render();
                });

                li.appendChild(del);
                list.appendChild(li);
            });
        }

        addBtn.addEventListener('click', () => {
            const text = input.value.trim();
            if (!text) return;
            tasks.push({ text: text, done: false });
            input.value = '';
            render();
        });
    </script>
</body>
</html>`
        },
        tip: 'برای ماندگاری کارها بعد از بستن صفحه می‌توانید آرایه tasks را با JSON.stringify در localStorage ذخیره و در شروع با JSON.parse بازیابی کنید.'
    },
    {
        id: 'js-l133',
        num: '133',
        title: 'JavaScript Modal Popup',
        group: 'JavaScript Projects',
        summary: 'پنجره مودال (Modal) یک پنجره روی محتوای صفحه است که تا بسته‌شدن، تعامل با بقیه صفحه را مسدود می‌کند. در این پروژه از عنصر dialog و متدهای showModal و close استفاده می‌کنیم که مدیریت فوکوس و لایه پشتی را خود مرورگر انجام می‌دهد.',
        points: [
            'عنصر dialog به‌صورت پیش‌فرض پنهان است و با showModal به شکل مودال باز می‌شود.',
            'در حالت مودال، مرورگر فوکوس را داخل پنجره نگه می‌دارد و کلید Escape آن را می‌بندد.',
            'برای بستن با کلیک روی پس‌زمینه، بررسی می‌کنیم که event.target خود عنصر dialog باشد.',
            'متد close پنجره را می‌بندد و رویداد close قابل شنیدن است.',
            'اگر dialog را با show باز کنید مودال نیست؛ برای مسدودکردن پس‌زمینه همیشه showModal مناسب است.'
        ],
        code: {
            caption: 'مودال ساده با عنصر dialog',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>مودال</title>
    <style>
        dialog::backdrop {
            background: rgba(0, 0, 0, 0.5);
        }
        dialog {
            border: none;
            border-radius: 10px;
            padding: 24px;
            max-width: 360px;
        }
    </style>
</head>
<body>
    <button id="openBtn">باز کردن پنجره</button>

    <dialog id="modal">
        <h2>عنوان پنجره</h2>
        <p>این یک مودال است و تا بسته‌شدن، با صفحه پشت آن کار نمی‌شود.</p>
        <button id="closeBtn">بستن</button>
    </dialog>

    <script>
        const modal = document.getElementById('modal');

        document.getElementById('openBtn').addEventListener('click', () => {
            modal.showModal();
        });

        document.getElementById('closeBtn').addEventListener('click', () => {
            modal.close();
        });

        modal.addEventListener('click', event => {
            if (event.target === modal) {
                modal.close();
            }
        });
    </script>
</body>
</html>`
        }
    },
    {
        id: 'js-l134',
        num: '134',
        title: 'JavaScript Form Validation',
        group: 'JavaScript Projects',
        summary: 'اعتبارسنجی فرم یعنی بررسی درستی داده‌های ورودی قبل از ارسال. در این پروژه با شنیدن رویداد submit، جلوگیری از ارسال پیش‌فرض فرم و بررسی شرط‌ها، پیام خطای مناسب را زیر هر فیلد نشان می‌دهیم.',
        points: [
            'با event.preventDefault() جلوی ارسال فرم به سرور را می‌گیریم تا ابتدا داده‌ها را بررسی کنیم.',
            'مقدار فیلدها را با input.value و بعد از trim بررسی می‌کنیم تا فاصله‌های اضافی باعث خطا نشوند.',
            'برای ایمیل از یک الگوی ساده استفاده می‌کنیم و در صورت نامعتبر بودن، متن خطا را نمایش می‌دهیم.',
            'اعتبارسنجی سمت کاربر تجربه را بهتر می‌کند، اما امنیت واقعی نیازمند اعتبارسنجی مجدد در سرور است.',
            'با صفت novalidate اعتبارسنجی خودکار مرورگر را خاموش می‌کنیم تا پیام‌های دلخواه خودمان را نشان دهیم.'
        ],
        code: {
            caption: 'اعتبارسنجی ایمیل و رمز عبور با پیام خطای فارسی',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>اعتبارسنجی فرم</title>
    <style>
        .error { color: red; font-size: 13px; }
        .success { color: green; }
    </style>
</head>
<body>
    <form id="signupForm" novalidate>
        <div>
            <label for="email">ایمیل:</label>
            <input id="email" type="email">
            <span id="emailError" class="error"></span>
        </div>
        <div>
            <label for="password">رمز عبور:</label>
            <input id="password" type="password">
            <span id="passwordError" class="error"></span>
        </div>
        <button type="submit">ثبت</button>
        <p id="result" class="success"></p>
    </form>

    <script>
        const form = document.getElementById('signupForm');
        const email = document.getElementById('email');
        const password = document.getElementById('password');
        const emailError = document.getElementById('emailError');
        const passwordError = document.getElementById('passwordError');
        const result = document.getElementById('result');
        const emailPattern = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

        form.addEventListener('submit', event => {
            event.preventDefault();
            let valid = true;
            result.textContent = '';

            if (!emailPattern.test(email.value.trim())) {
                emailError.textContent = 'ایمیل معتبر وارد کنید.';
                valid = false;
            } else {
                emailError.textContent = '';
            }

            if (password.value.length < 8) {
                passwordError.textContent = 'رمز عبور باید حداقل ۸ کاراکتر باشد.';
                valid = false;
            } else {
                passwordError.textContent = '';
            }

            if (valid) {
                result.textContent = 'فرم با موفقیت ثبت شد!';
            }
        });
    </script>
</body>
</html>`
        }
    },
    {
        id: 'js-l135',
        num: '135',
        title: 'JavaScript 2027',
        group: 'JavaScript Versions',
        summary: 'نسخه 2027 هنوز نهایی نشده است و پیشنهادهای مختلفی در مرحله بررسی و آزمایش هستند. به جای قطعی‌گویی درباره یک سال آینده، در این درس نگاه می‌کنیم که پیشنهادهای در جریان چه چیزهایی هستند و چطور باید با احتیاط از آن‌ها استفاده کرد.',
        points: [
            'نسخه‌های سالانه ECMAScript فقط وقتی نهایی می‌شوند که پیشنهادها به مرحله ۴ (Finished) برسند؛ بنابراین فهرست 2027 قطعی نیست.',
            'پیشنهادهایی مثل Pattern Matching، Pipeline Operator و Records & Tuples هنوز در حال بررسی‌اند و نحو آن‌ها ممکن است تغییر کند.',
            'برای استفاده از قابلیت‌های جدید، وضعیت پشتیبانی مرورگرها را در Can I Use یا MDN بررسی کنید و از Polyfill و transpiler در صورت نیاز بهره بگیرید.',
            'قابلیت‌هایی مثل Decorators و Explicit Resource Management در راه نهایی‌شدن هستند و ممکن است در نسخه‌های 2026 یا 2027 نهایی شوند.',
            'به‌روزرسانی‌های سالانه را از طریق وب‌سایت رسمی TC39 و انتشارات ECMAScript دنبال کنید.'
        ],
        code: {
            caption: 'نمونه فرضی از نحو پیشنهادی Pattern Matching (در حال بررسی، ممکن است تغییر کند)',
            lang: 'javascript',
            source: `// توجه: این نحو یک پیشنهاد در حال بررسی است و هنوز در همه مرورگرها اجرا نمی‌شود.
const status = 'ok';

const message = match (status) {
    when 'ok' => 'عملیات موفق بود',
    when 'error' => 'خطایی رخ داد',
    when 'loading' => 'در حال بارگذاری...',
    otherwise => 'وضعیت نامشخص'
};

console.log(message);`
        },
        tip: 'برای کد تولیدی در سال 2027 روی قابلیت‌هایی حساب کنید که مرحله ۴ را گذرانده و در مرورگرهای هدف پشتیبانی می‌شوند؛ پیشنهادهای در حال بررسی را در آزمایشگاه امتحان کنید.'
    },
    {
        id: 'js-l136',
        num: '136',
        title: 'JavaScript 2026',
        group: 'JavaScript Versions',
        summary: 'نسخه 2026 شامل قابلیت‌هایی است که در سال‌های اخیر به مرحلهٔ نهایی (Stage 4) رسیده‌اند. مهم‌ترین آن‌ها مدیریت خودکار منابع با using، Decorators و کدگذاری Base64 روی Uint8Array هستند.',
        points: [
            'مدیریت منابع با using و await using: منابعی که متد Symbol.dispose دارند در پایان بلوک به‌صورت خودکار آزاد می‌شوند.',
            'Decorators امکان افزودن رفتار به کلاس‌ها و اعضای آن‌ها را با نحو @decorator فراهم می‌کند.',
            'کدگذاری Base64 روی Uint8Array با متدهای toBase64، toHex و fromBase64 فراهم می‌شود.',
            'پشتیبانی مرورگرها از این قابلیت‌ها هنوز کامل نیست؛ پیش از استفاده، جدول پشتیبانی را بررسی کنید.'
        ],
        code: {
            caption: 'آزادسازی خودکار منابع با using (نمایشی؛ پشتیبانی را بررسی کنید)',
            lang: 'javascript',
            source: `class FileResource {
    constructor(name) {
        this.name = name;
        console.log('باز کردن فایل:', name);
    }

    read() {
        return 'محتوای ' + this.name;
    }

    [Symbol.dispose]() {
        console.log('بستن فایل:', this.name);
    }
}

function processFile() {
    using file = new FileResource('data.txt');
    console.log(file.read());
    // در پایان تابع، متد dispose به‌صورت خودکار اجرا می‌شود
}

processFile();`
        }
    },
    {
        id: 'js-l137',
        num: '137',
        title: 'JavaScript 2025',
        group: 'JavaScript Versions',
        summary: 'نسخه 2025 با مجموعه‌ای از بهبودهای عملی برای کار با مجموعه‌ها و تکرارگرها منتشر شد: Iterator Helpers، متدهای جدید Set، Promise.try، RegExp.escape و صفت‌های import. این قابلیت‌ها کدهای تکراری را کمتر می‌کنند.',
        points: [
            'Iterator Helpers متدهایی مثل map، filter، take، drop و toArray را روی تکرارگرها اضافه می‌کند.',
            'Array.fromAsync یک iterable یا async iterable را به آرایه تبدیل می‌کند و نتیجه را به‌صورت Promise برمی‌گرداند.',
            'متدهای Set شامل union، intersection، difference، symmetricDifference، isSubsetOf، isSupersetOf و isDisjointFrom است.',
            'Promise.try اجرای یک تابع (همگام یا async) را داخل Promise می‌پیچد و خطاهای همگام را هم به catch می‌رساند.',
            'RegExp.escape کاراکترهای ویژه regex را در متن ورودی فرار می‌دهد تا ساخت الگو امن باشد.',
            'Import Attributes با نحو with { type: "json" } امکان واردکردن JSON را به‌صورت ماژول فراهم می‌کند.'
        ],
        code: {
            caption: 'کار با Iterator Helpers و متدهای Set',
            lang: 'javascript',
            source: `// Iterator Helpers
const numbers = [1, 2, 3, 4, 5, 6];
const evenSquares = numbers.values()
    .filter(n => n % 2 === 0)
    .map(n => n * n)
    .take(2)
    .toArray();

console.log(evenSquares); // [4, 16]

// متدهای Set
const frontend = new Set(['HTML', 'CSS', 'JavaScript']);
const backend = new Set(['JavaScript', 'Python', 'SQL']);

console.log(frontend.union(backend));
// Set { 'HTML', 'CSS', 'JavaScript', 'Python', 'SQL' }

console.log(frontend.intersection(backend));
// Set { 'JavaScript' }

console.log(frontend.isDisjointFrom(new Set(['Rust'])));
// true`
        }
    },
    {
        id: 'js-l138',
        num: '138',
        title: 'JavaScript 2024',
        group: 'JavaScript Versions',
        summary: 'نسخه 2024 بر گروه‌بندی داده‌ها و کارهای ناهمگام متمرکز بود: Object.groupBy و Map.groupBy، Promise.withResolvers، متدهای بررسی رشته سالم و پرچم v در Regex.',
        points: [
            'Object.groupBy آرایه را بر اساس تابع بازگشتی در یک شیء گروه‌بندی می‌کند و Map.groupBy همان کار را با Map انجام می‌دهد.',
            'Promise.withResolvers یک Promise به همراه توابع resolve و reject آن را در یک شیء برمی‌گرداند.',
            'متدهای String.prototype.isWellFormed و toWellFormed سلامت رشته از نظر جفت‌های Unicode را بررسی و اصلاح می‌کنند.',
            'پرچم v (unicodeSets) در Regex امکان تطبیق پیشرفته‌تر مجموعه‌های یونیکد را فراهم می‌کند.',
            'Atomics.waitAsync برای همگام‌سازی ناهمگام در SharedArrayBuffer اضافه شد.'
        ],
        code: {
            caption: 'گروه‌بندی با Object.groupBy و ساخت Promise با withResolvers',
            lang: 'javascript',
            source: `const products = [
    { name: 'کیبورد', category: 'سخت‌افزار' },
    { name: 'ماوس', category: 'سخت‌افزار' },
    { name: 'آنتی‌ویروس', category: 'نرم‌افزار' }
];

const grouped = Object.groupBy(products, item => item.category);
console.log(grouped);

// Promise.withResolvers
const { promise, resolve, reject } = Promise.withResolvers();

setTimeout(() => resolve('انجام شد'), 1000);
promise.then(value => console.log(value));`
        }
    },
    {
        id: 'js-l139',
        num: '139',
        title: 'JavaScript 2023',
        group: 'JavaScript Versions',
        summary: 'نسخه 2023 متدهای جدید آرایه‌ها را معرفی کرد که بدون تغییر آرایه اصلی، نسخه تغییر‌یافته را برمی‌گردانند و جستجو از انتهای آرایه را ساده می‌کنند. همچنین گرامر Hashbang برای فایل‌های اجرایی اضافه شد.',
        points: [
            'متدهای findLast و findLastIndex آرایه را از انتها جستجو می‌کنند.',
            'متدهای toReversed، toSorted و toSpliced نسخه کپی و تغییر‌یافته آرایه را برمی‌گردانند و آرایه اصلی را تغییر نمی‌دهند.',
            'متد with جایگزین امن برای آرایه[index] = value است و آرایه جدید برمی‌گرداند.',
            'Hashbang با #! در ابتدای فایل اجازه اجرای مستقیم اسکریپت در محیط‌های شبیه یونیکس را می‌دهد.',
            'نمادها (Symbols) می‌توانند به‌عنوان کلید WeakMap استفاده شوند.'
        ],
        code: {
            caption: 'جستجو و تغییر آرایه بدون دست‌کاری آرایه اصلی',
            lang: 'javascript',
            source: `const scores = [12, 18, 25, 30, 18];

console.log(scores.findLast(n => n > 15)); // 18
console.log(scores.findLastIndex(n => n > 15)); // 4

const sorted = scores.toSorted((a, b) => a - b);
console.log(sorted); // [12, 18, 18, 25, 30]
console.log(scores); // [12, 18, 25, 30, 18] - بدون تغییر

const reversed = scores.toReversed();
const replaced = scores.with(0, 99);
console.log(reversed);
console.log(replaced); // [99, 18, 25, 30, 18]`
        }
    },
    {
        id: 'js-l140',
        num: '140',
        title: 'JavaScript 2022',
        group: 'JavaScript Versions',
        summary: 'نسخه 2022 زبان را در سطح ماژول‌ها و کلاس‌ها تقویت کرد: top-level await، فیلدها و متدهای خصوصی کلاس، بلوک‌های استاتیک، Error cause، Object.hasOwn و متد at برای آرایه‌ها و رشته‌ها.',
        points: [
            'Top-level await اجازه می‌دهد در سطح بالای ماژول از await استفاده کنید.',
            'کلاس‌ها فیلدهای عمومی و خصوصی (#field)، متدهای خصوصی و بلوک‌های static { } گرفتند.',
            'Error cause با گزینه cause علت اصلی خطا را در شیء خطا نگه می‌دارد.',
            'Object.hasOwn(obj, key) جایگزین امن‌تری برای obj.hasOwnProperty(key) است.',
            'متد at(index) ایندکس منفی را پشتیبانی می‌کند: arr.at(-1) آخرین عضو آرایه است.'
        ],
        code: {
            caption: 'کلاس با فیلد خصوصی، بلوک استاتیک و قابلیت‌های دیگر ES2022',
            lang: 'javascript',
            source: `class BankAccount {
    #balance = 0;
    static #count = 0;

    static {
        console.log('کلاس BankAccount بارگذاری شد');
    }

    constructor(owner) {
        this.owner = owner;
        BankAccount.#count++;
    }

    deposit(amount) {
        this.#balance += amount;
        return this;
    }

    get balance() {
        return this.#balance;
    }

    static get count() {
        return BankAccount.#count;
    }
}

const acc = new BankAccount('سارا').deposit(500);
console.log(acc.balance); // 500
console.log(BankAccount.count); // 1

const items = ['a', 'b', 'c'];
console.log(items.at(-1)); // 'c'
console.log(Object.hasOwn({ x: 1 }, 'x')); // true`
        }
    },
    {
        id: 'js-l141',
        num: '141',
        title: 'JavaScript 2021',
        group: 'JavaScript Versions',
        summary: 'نسخه 2021 امکانات کاربردی برای رشته‌ها، وعده‌ها و اعداد اضافه کرد: replaceAll، Promise.any، عملگرهای تخصیص منطقی، جداکننده عددی و WeakRef.',
        points: [
            'String.prototype.replaceAll همه رخدادهای یک زیررشته یا الگو را جایگزین می‌کند.',
            'Promise.any اولین Promise موفق را برمی‌گرداند و اگر همه رد شوند AggregateError می‌دهد.',
            'عملگرهای تخصیص منطقی ||=، &&= و ??= مقدار را فقط در صورت نیاز تغییر می‌دهند.',
            'جداکننده عددی با _ خوانایی اعداد بزرگ را بهتر می‌کند: 1_000_000.',
            'WeakRef و FinalizationRegistry امکان نگهداری ارجاع ضعیف به شیءها را فراهم می‌کنند.'
        ],
        code: {
            caption: 'قابلیت‌های پرکاربرد ES2021',
            lang: 'javascript',
            source: `const text = 'جاوا اسکریپت یک زبان است؛ جاوا اسکریپت در مرورگر اجرا می‌شود.';
console.log(text.replaceAll('جاوا اسکریپت', 'JavaScript'));

const slow = new Promise(resolve => setTimeout(() => resolve('کند'), 500));
const fast = Promise.resolve('سریع');
const failed = Promise.reject(new Error('خطا'));

Promise.any([slow, fast, failed]).then(value => {
    console.log('برنده:', value); // سریع
});

let username = '';
username ||= 'مهمان';
console.log(username); // مهمان

const price = 1_250_000;
console.log(price);`
        }
    },
    {
        id: 'js-l142',
        num: '142',
        title: 'JavaScript 2020',
        group: 'JavaScript Versions',
        summary: 'نسخه 2020 یکی از پرکاربردترین نسخه‌ها است: BigInt، optional chaining، nullish coalescing، Promise.allSettled، import پویا و globalThis.',
        points: [
            'BigInt اعداد صحیح بزرگ‌تر از محدوده safe integer را با پسوند n پشتیبانی می‌کند.',
            'Optional chaining با ?. از خطای دسترسی به ویژگی شیء undefined یا null جلوگیری می‌کند.',
            'Nullish coalescing با ?? فقط وقتی مقدار null یا undefined باشد از مقدار جایگزین استفاده می‌کند.',
            'Promise.allSettled نتیجه همه Promiseها را حتی در صورت رد شدن برمی‌گرداند.',
            'import() امکان بارگذاری پویای ماژول و globalThis دسترسی یکسان به شیء سراسری را فراهم می‌کند.'
        ],
        code: {
            caption: 'Optional chaining، nullish coalescing و BigInt',
            lang: 'javascript',
            source: `const user = {
    name: 'علی',
    address: {
        city: 'تهران'
    }
};

console.log(user.address?.city); // تهران
console.log(user.profile?.email); // undefined بدون خطا

const count = 0;
console.log(count ?? 10); // 0 چون 0 null یا undefined نیست
console.log(null ?? 'پیش‌فرض'); // پیش‌فرض

const big = 9007199254740993n;
console.log(big + 1n); // 9007199254740994n

(async () => {
    const results = await Promise.allSettled([
        Promise.resolve('موفق'),
        Promise.reject(new Error('ناموفق'))
    ]);
    console.log(results);
})();`
        }
    },
    {
        id: 'js-l143',
        num: '143',
        title: 'JavaScript 2019',
        group: 'JavaScript Versions',
        summary: 'نسخه 2019 با متدهای ساده‌سازی آرایه‌ها و اشیاء منتشر شد: flat، flatMap، Object.fromEntries، trimStart و trimEnd و اختیاری‌شدن catch binding.',
        points: [
            'Array.prototype.flat آرایه‌های تودرتو را با عمق مشخص صاف می‌کند.',
            'Array.prototype.flatMap ابتدا map و سپس یک سطح flat انجام می‌دهد.',
            'Object.fromEntries یک آرایه از جفت‌های کلید و مقدار را به شیء تبدیل می‌کند.',
            'trimStart و trimEnd فاصله‌های ابتدا و انتهای رشته را جداگانه حذف می‌کنند.',
            'در try/catch می‌توان متغیر خطا را حذف کرد: catch { }'
        ],
        code: {
            caption: 'کار با flat، flatMap و Object.fromEntries',
            lang: 'javascript',
            source: `const nested = [1, [2, [3, [4]]]];
console.log(nested.flat(2)); // [1, 2, 3, [4]]

const words = ['سلام دنیا', 'خداحافظ دنیا'];
console.log(words.flatMap(s => s.split(' ')));
// ['سلام', 'دنیا', 'خداحافظ', 'دنیا']

const entries = [['name', 'مریم'], ['age', 25]];
console.log(Object.fromEntries(entries));
// { name: 'مریم', age: 25 }

console.log('   متن   '.trimStart());
console.log('   متن   '.trimEnd());

try {
    JSON.parse('نامعتبر');
} catch {
    console.log('خطای تجزیه JSON');
}`
        }
    },
    {
        id: 'js-l144',
        num: '144',
        title: 'JavaScript 2018',
        group: 'JavaScript Versions',
        summary: 'نسخه 2018 تکرار ناهمگام، rest/spread برای اشیاء، Promise.finally و بهبودهای regex را اضافه کرد.',
        points: [
            'for await...of امکان پیمایش ناهمگام روی async iterableها را فراهم می‌کند.',
            'Rest/Spread برای اشیاء: const copy = { ...obj } و const { a, ...rest } = obj.',
            'Promise.prototype.finally هم در موفقیت و هم در شکست اجرا می‌شود.',
            'Regex پرچم s (dotAll) برای تطبیق dot با خط‌های جدید گرفت.',
            'گروه‌های نام‌دار (?<name>...) و lookbehind (?<=...) به regex اضافه شدند.'
        ],
        code: {
            caption: 'کپی شیء، Promise.finally و گروه‌های نام‌دار regex',
            lang: 'javascript',
            source: `const settings = { theme: 'dark', lang: 'fa', fontSize: 14 };
const updated = { ...settings, fontSize: 16 };
const { theme, ...rest } = settings;

console.log(updated);
console.log(theme, rest);

Promise.resolve('داده')
    .then(value => console.log(value))
    .finally(() => console.log('پایان پردازش'));

const date = '2025-05-10';
const match = date.match(/(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/);
console.log(match.groups.year); // 2025`
        }
    },
    {
        id: 'js-l145',
        num: '145',
        title: 'JavaScript 2017',
        group: 'JavaScript Versions',
        summary: 'نسخه 2017 با async/await کار با کدهای ناهمگام را بسیار خوانا کرد. Object.values و Object.entries و متدهای padStart و padEnd نیز اضافه شدند.',
        points: [
            'async/await امکان نوشتن کد ناهمگام به شکل کد همگام را می‌دهد و روی Promise ساخته شده است.',
            'Object.values و Object.entries مقادیر و جفت‌های کلید-مقدار شیء را برمی‌گردانند.',
            'Object.getOwnPropertyDescriptors توصیفگر همه ویژگی‌های اختصاصی شیء را برمی‌گرداند.',
            'padStart و padEnd رشته را تا طول مشخص با کاراکتر دیگر پر می‌کنند.',
            'کاماهای انتهایی در پارامترهای تابع و فراخوانی‌ها مجاز شدند.'
        ],
        code: {
            caption: 'استفاده از async/await و Object.entries',
            lang: 'javascript',
            source: `function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchData() {
    console.log('شروع...');
    await wait(500);
    return { name: 'داده نمونه', status: 'ok' };
}

async function main() {
    try {
        const data = await fetchData();
        console.log(data.name);
    } catch (error) {
        console.error(error);
    }
}

main();

const user = { name: 'رضا', age: 30 };
console.log(Object.values(user)); // ['رضا', 30]
console.log(Object.entries(user)); // [['name', 'رضا'], ['age', 30]]

const id = '42';
console.log(id.padStart(5, '0')); // '00042'
console.log('سلام'.padEnd(8, '*'));`
        }
    },
    {
        id: 'js-l146',
        num: '146',
        title: 'JavaScript 2016',
        group: 'JavaScript Versions',
        summary: 'نسخه 2016 کوچک بود اما دو قابلیت پرکاربرد داشت: متد includes برای آرایه‌ها و عملگر توان **.',
        points: [
            'Array.prototype.includes بررسی می‌کند آیا مقدار مشخصی در آرایه وجود دارد و true یا false برمی‌گرداند (نسخهٔ رشته‌ای آن یعنی String.prototype.includes از ES2015 است).',
            'عملگر توان ** جایگزین Math.pow شد: 2 ** 3 برابر 8 است.',
            'متد includes با NaN درست کار می‌کند، برخلاف indexOf.',
            'عملگر ** هم راستا است، یعنی 2 ** 3 ** 2 برابر 2 ** 9 است.'
        ],
        code: {
            caption: 'includes و عملگر توان',
            lang: 'javascript',
            source: `const fruits = ['سیب', 'موز', 'پرتقال'];
console.log(fruits.includes('موز')); // true
console.log(fruits.includes('انگور')); // false

console.log(2 ** 3); // 8
console.log(2 ** 3 ** 2); // 512

const values = [1, NaN, 3];
console.log(values.includes(NaN)); // true
console.log(values.indexOf(NaN)); // -1`
        }
    },
    {
        id: 'js-l147',
        num: '147',
        title: 'JavaScript 2015 (ES6)',
        group: 'JavaScript Versions',
        summary: 'ES6 بزرگ‌ترین تغییر تاریخ جاوا اسکریپت بود و پایه زبان مدرن را ساخت: let و const، توابع پیکانی، کلاس‌ها، رشته‌های قالبی، تخریب‌سازی، ماژول‌ها، Promise و بسیاری دیگر.',
        points: [
            'let و const جایگزین var شدند و حوزه بلوکی دارند.',
            'توابع پیکانی (arrow functions) نحو کوتاه‌تر و رفتار درست this را در اختیار می‌گذارند.',
            'کلاس‌های ES6 نحو تمیزتر برای وراثت و متدها فراهم کردند.',
            'template literals با بک‌تیک امکان رشته‌های چندخطی و درج عبارت را می‌دهند.',
            'destructuring، default parameters، rest/spread، modules، Promise، Map/Set، Symbol و for...of از دیگر قابلیت‌های ES6 هستند.'
        ],
        code: {
            caption: 'نمونه‌ای از قابلیت‌های اصلی ES6',
            lang: 'javascript',
            source: `const name = 'مریم';

const greet = (user = 'کاربر') => {
    return 'سلام ' + user;
};
console.log(greet(name));

const person = { name: 'علی', age: 28 };
const { name: personName, age } = person;
console.log(personName, age);

class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {
        return this.name + ' صدا می‌دهد';
    }
}

class Dog extends Animal {
    speak() {
        return this.name + ' پارس می‌کند';
    }
}

console.log(new Dog('بلک').speak());

const numbers = [1, 2, 3];
const doubled = numbers.map(n => n * 2);
console.log(doubled); // [2, 4, 6]`
        }
    },
    {
        id: 'js-l148',
        num: '148',
        title: 'JavaScript 2009 (ES5)',
        group: 'JavaScript Versions',
        summary: 'ES5 نسخه‌ای بود که جاوا اسکریپت را برای پروژه‌های جدی‌تر آماده کرد: حالت سخت‌گیرانه، JSON، متدهای آرایه مثل map و filter و reduce و getter/setter.',
        points: [
            'حالت سخت‌گیرانه با "use strict" برخی خطاهای خاموش را به خطای واقعی تبدیل می‌کند.',
            'JSON.parse و JSON.stringify برای تبدیل امن داده‌های JSON اضافه شدند.',
            'متدهای آرایه شامل forEach، map، filter، reduce، some و every اضافه شدند.',
            'Object.keys، Object.create و Object.defineProperty برای کار بهتر با اشیاء آمدند.',
            'getter/setter، Function.prototype.bind و متدهای رشته مثل trim نیز در ES5 معرفی شدند.'
        ],
        code: {
            caption: 'متدهای ES5 شامل map، filter، reduce و bind (نمونه با نحو مدرن)',
            lang: 'javascript',
            source: `'use strict';

const numbers = [1, 2, 3, 4, 5, 6];

const even = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((total, n) => total + n, 0);
console.log(even); // [2, 4, 6]
console.log(sum); // 21

const json = JSON.stringify({ name: 'سینا', score: 95 });
const data = JSON.parse(json);
console.log(data.name);

const user = {
    firstName: 'نگار',
    fullName() {
        return this.firstName;
    }
};
const fn = user.fullName.bind(user);
console.log(fn());`
        }
    },
    {
        id: 'js-l149',
        num: '149',
        title: 'JavaScript 1999 (ES3)',
        group: 'JavaScript Versions',
        summary: 'ES3 سومین ویرایش استاندارد ECMAScript بود که زبان را پایدار کرد و قابلیت‌هایی مثل try/catch، switch، عبارات باقاعده و متدهای کار با اعداد را آورد.',
        points: [
            'try/catch/finally امکان مدیریت خطا را در زبان فراهم کرد.',
            'دستور switch و do...while برای انتخاب چندشاخه‌ای و تکرار با شرط انتهایی اضافه شدند.',
            'عبارات باقاعده (RegExp) به‌صورت استاندارد در زبان قرار گرفتند.',
            'متدهایی مثل toFixed، toExponential و toPrecision برای اعداد استاندارد شدند.',
            'مقایسه سخت‌گیرانه === و !== و عملگرهای in و instanceof در ES3 تثبیت شدند.'
        ],
        code: {
            caption: 'نمونه‌ای از قابلیت‌های ES3',
            lang: 'javascript',
            source: `function divide(a, b) {
    try {
        if (b === 0) {
            throw new Error('تقسیم بر صفر مجاز نیست');
        }
        return a / b;
    } catch (error) {
        console.log('خطا:', error.message);
        return null;
    } finally {
        console.log('پایان بررسی');
    }
}

divide(10, 0);

var day = 2;
switch (day) {
    case 1:
        console.log('شنبه');
        break;
    case 2:
        console.log('یکشنبه');
        break;
    default:
        console.log('روز دیگر');
}

var pattern = /^[0-9]+$/;
console.log(pattern.test('12345')); // true

console.log((3.14159).toFixed(2)); // '3.14'`
        }
    },
    {
        id: 'js-l150',
        num: '150',
        title: 'JavaScript Versions',
        group: 'JavaScript Versions',
        summary: 'جاوا اسکریپت از سال 2015 به بعد هر سال یک نسخه جدید می‌گیرد که ES2015 تا ES2025 و پس از آن نام‌گذاری می‌شود. هر نسخه مجموعه‌ای از پیشنهادهای نهایی‌شده در TC39 است که مرورگرها به‌تدریج از آن‌ها پشتیبانی می‌کنند.',
        points: [
            'از 2015 به بعد ECMAScript نسخه سالانه منتشر می‌کند؛ نام قدیمی ES6 با ES2015 یکی است.',
            'در نسخه‌های سالانه فقط تغییرات آماده و نهایی‌شده به زبان اضافه می‌شوند تا ثبات حفظ شود.',
            'پشتیبانی مرورگرها با نسخه‌های مختلف متفاوت است؛ ابزارهایی مثل Babel کد جدید را برای مرورگرهای قدیمی‌تر تبدیل می‌کنند.',
            'جدول زیر نسخه‌های مهم و شاخص‌ترین قابلیت‌های هر کدام را خلاصه می‌کند.',
            'نسخه‌های 2026 و 2027 هنوز به‌طور کامل نهایی نشده‌اند و فهرست آن‌ها ممکن است تغییر کند.'
        ],
        table: {
            headers: ['نسخه', 'سال', 'شاخص‌ترین قابلیت‌ها'],
            rows: [
                ['ES1', '1997', 'استاندارد اولیه'],
                ['ES2', '1998', 'ویرایش تحریریه، هم‌سو با ISO'],
                ['ES3', '1999', 'try/catch، switch، regex'],
                ['ES4', '—', 'هرگز منتشر نشد'],
                ['ES5', '2009', 'use strict، JSON، map/filter/reduce'],
                ['ES6 / ES2015', '2015', 'let/const، کلاس، arrow، Promise، ماژول'],
                ['ES2016', '2016', 'includes، عملگر **'],
                ['ES2017', '2017', 'async/await، Object.values/entries'],
                ['ES2018', '2018', 'async iteration، object spread، finally'],
                ['ES2019', '2019', 'flat/flatMap، fromEntries'],
                ['ES2020', '2020', 'BigInt، ?.، ??، allSettled'],
                ['ES2021', '2021', 'replaceAll، Promise.any، ||='],
                ['ES2022', '2022', 'top-level await، فیلد خصوصی کلاس، at()'],
                ['ES2023', '2023', 'findLast، toSorted، toReversed'],
                ['ES2024', '2024', 'groupBy، withResolvers، isWellFormed'],
                ['ES2025', '2025', 'Iterator Helpers، متدهای Set، Array.fromAsync، Promise.try'],
                ['ES2026', '2026', 'using، Decorators، Base64 روی Uint8Array']
            ]
        },
        code: {
            caption: 'تشخیص پشتیبانی قابلیت‌ها در زمان اجرا',
            lang: 'javascript',
            source: `console.log('includes:', typeof Array.prototype.includes === 'function');
console.log('at:', typeof Array.prototype.at === 'function');
console.log('groupBy:', typeof Object.groupBy === 'function');
console.log('BigInt:', typeof BigInt === 'function');

if (typeof Object.groupBy !== 'function') {
    console.log('برای این مرورگر به polyfill نیاز است');
}`
        }
    },
    {
        id: 'js-l151',
        num: '151',
        title: 'JavaScript History',
        group: 'JavaScript Versions',
        summary: 'جاوا اسکریپت در سال 1995 توسط برندن آیک در شرکت Netscape به وجود آمد و در 10 روز اولیه نوشته شد. بعدها استانداردسازی آن به ECMAScript سپرده شد و امروز یکی از پرکاربردترین زبان‌های دنیاست.',
        points: [
            'برندن آیک در سال 1995 نسخه اولیه زبان را با نام Mocha و سپس LiveScript ساخت و در نهایت JavaScript نام گرفت.',
            'نام JavaScript از روی محبوبیت زبان جاوا انتخاب شد، در حالی که از نظر فنی ارتباطی با جاوا ندارد.',
            'در سال 1997 استاندارد ECMAScript 1 توسط Ecma International منتشر شد.',
            'در سال 2009 ES5 و در سال 2015 ES6 منتشر شد که نقطه عطف مدرن‌سازی زبان بود.',
            'از 2015 به بعد نسخه‌ها سالانه و توسط کمیته TC39 منتشر می‌شوند.'
        ],
        table: {
            headers: ['سال', 'رویداد'],
            rows: [
                ['1995', 'ساخت زبان توسط برندن آیک برای مرورگر Netscape Navigator'],
                ['1996', 'ورود JScript به Internet Explorer'],
                ['1997', 'انتشار ECMAScript 1'],
                ['1998', 'انتشار ECMAScript 2'],
                ['1999', 'انتشار ECMAScript 3'],
                ['2005', 'محبوب‌شدن Ajax و Web 2.0'],
                ['2009', 'انتشار ECMAScript 5 و Node.js'],
                ['2015', 'انتشار ECMAScript 2015 (ES6) و آغاز نسخه‌بندی سالانه'],
                ['2025', 'انتشار ECMAScript 2025 و نسخه‌های سالانه بعدی']
            ]
        },
        code: {
            caption: 'اولین سلام دنیا در جاوا اسکریپت',
            lang: 'html',
            source: `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>تاریخ جاوا اسکریپت</title>
</head>
<body>
    <button id="helloBtn">کلیک کن</button>
    <p id="message"></p>

    <script>
        document.getElementById('helloBtn').addEventListener('click', function () {
            document.getElementById('message').textContent = 'سلام دنیا! جاوا اسکریپت متولد شد.';
        });
    </script>
</body>
</html>`
        },
        tip: 'این دوره از 1995 تا امروز، جاوا اسکریپت از یک زبان ساده مرورگری به زبان اصلی وب، سرور (Node.js)، موبایل و هوش مصنوعی تبدیل شده است.'
    }
);
