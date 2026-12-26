COURSE_LESSONS.push(
    {
        id: 'js-l39',
        num: '39',
        title: 'JavaScript Function Path',
        group: 'JavaScript Functions',
        summary: 'تابع‌ها بلوک‌های ساختمان اصلی هر برنامهٔ جاوااسکریپت هستند؛ کدی که یک بار نوشته می‌شود و بارها با ورودی‌های مختلف اجرا می‌گردد. در این مسیر از تعریف سادهٔ تابع شروع می‌کنیم و به فراخوانی، پارامترها، مقدار بازگشتی، آرگومان‌ها، توابع پیکانی و تایمرها می‌رسیم.',
        points: [
            'تابع قطعه‌کدی با نام است که با فراخوانی آن، بدنه‌اش اجرا می‌شود و می‌تواند ورودی بگیرد و خروجی برگرداند.',
            'کاربرد تابع: حذف تکرار (DRY)، شکستن مسئله به بخش‌های کوچک، خوانایی و تست‌پذیری بهتر کد.',
            'در جاوااسکریپت تابع یک «شیء درجه‌یک» است؛ یعنی می‌توان آن را در متغیر ریخت، به تابع دیگر پاس داد یا از تابع برگرداند.',
            'مسیر یادگیری این گروه: معرفی ← فراخوانی ← پارامترها ← return ← arguments ← Function Expression ← Arrow Function ← Timers.',
            'قاعدهٔ نام‌گذاری: نام تابع معمولاً فعل و با camelCase (حرف اول کوچک، کلمات بعدی بزرگ) انتخاب می‌شود، مثل calculateTotal یا getUserName.'
        ],
        table: {
            headers: ['درس', 'موضوع', 'خروجی کلیدی'],
            rows: [
                ['40', 'Function Introduction', 'تعریف تابع و ساختار آن'],
                ['41', 'Function Invocation', 'اجرای تابع و توقف در return'],
                ['42', 'Function Parameters', 'ورودی‌های تعریف‌شده و مقدار پیش‌فرض'],
                ['43', 'Function Returns', 'برگرداندن مقدار و توقف اجرا'],
                ['44', 'Function Arguments', 'شیء arguments و تعداد آرگومان‌ها'],
                ['45', 'Function Expressions', 'اختصاص تابع به متغیر'],
                ['46', 'Arrow Functions', 'نحو کوتاه‌تر و تفاوت this'],
                ['47', 'Timers', 'setTimeout و setInterval']
            ]
        },
        code: {
            caption: 'نمای کلی یک تابع و فراخوانی آن',
            lang: 'javascript',
            source: `function greet(name) {
    return 'سلام، ' + name + '!';
}

const message = greet('سارا');
console.log(message); // سلام، سارا!

// تابع می‌تواند چند بار با ورودی‌های مختلف صدا زده شود
console.log(greet('علی')); // سلام، علی!`
        },
        tip: 'به‌جای کپی کردن یک منطق در چند نقطه، آن را در یک تابع بنویسید؛ اگر فقط یک جا تغییر کند، همهٔ فراخوانی‌ها به‌روز می‌شوند.'
    },
    {
        id: 'js-l40',
        num: '40',
        title: 'JavaScript Function Introduction',
        group: 'JavaScript Functions',
        summary: 'تابع با کلیدواژهٔ function تعریف می‌شود و از نام، لیست پارامترها و بدنه تشکیل شده است. تابع تا زمانی که فراخوانی نشود اجرا نمی‌شود و درون بدنهٔ آن با return می‌توان مقداری به کد فراخوانی‌کننده برگرداند.',
        points: [
            'ساختار: function name(parameters) { statements; } — در جاوااسکریپت نوع بازگشتی جداگانه نوشته نمی‌شود.',
            'تعریف تابع آن را اجرا نمی‌کند؛ اجرا فقط در لحظهٔ فراخوانی با name(...) رخ می‌دهد.',
            'تابع بدون return مقدار undefined برمی‌گرداند؛ return می‌تواند وسط تابع باشد و اجرای ادامهٔ بدنه را متوقف کند.',
            'متغیرهای تعریف‌شده با let/const درون تابع فقط داخل همان تابع دیده می‌شوند (دامنهٔ محلی).',
            'برای کار با DOM و رخدادها از توابع استفاده می‌شود، مثلاً تغییر متن یک عنصر هنگام کلیک.'
        ],
        code: {
            caption: 'تعریف و استفاده از تابع ساده',
            lang: 'javascript',
            source: `function showMessage() {
    console.log('این تابع اجرا شد!');
}

showMessage(); // این تابع اجرا شد!

function add(a, b) {
    const sum = a + b;
    return sum;
}

console.log(add(4, 5)); // 9

function logOnly(message) {
    console.log(message);
    // بدون return
}

console.log(logOnly('سلام')); // ابتدا سلام چاپ می‌شود، سپس undefined`
        },
        tip: 'تابع‌هایی که کار مشخص و نام گویا دارند، کد را شبیه به متن روان می‌کنند: calculateDiscount بهتر از calc1 است.'
    },
    {
        id: 'js-l41',
        num: '41',
        title: 'JavaScript Function Invocation',
        group: 'JavaScript Functions',
        summary: 'فراخوانی تابع یعنی اجرای بدنهٔ آن. وقتی کدی به نام تابع و پرانتز می‌رسد، جاوااسکریپت کنترل را به بدنهٔ تابع می‌دهد، پارامترها را مقداردهی می‌کند و پس از رسیدن به return یا پایان تابع، به نقطهٔ فراخوانی برمی‌گردد.',
        points: [
            'فراخوانی با نوشتن name(args) انجام می‌شود؛ نوشتن نام تابع بدون پرانتز فقط به تابع اشاره می‌کند و آن را اجرا نمی‌کند.',
            'اگر تابع به‌صورت ساده (مثل greet()) صدا زده شود، this به شیء خاصی وابسته نیست: در حالت strict برابر undefined و در حالت غیر strict برابر شیء سراسری است؛ در روش شیء (obj.method()) this همان obj می‌شود و در new، call و apply هم بسته به نحوهٔ فراخوانی متفاوت است.',
            'پس از اجرای بدنه، هر مقدار برگشتی جایگزین عبارت فراخوانی در کد فراخواننده می‌شود.',
            'فراخوانی تابع می‌تواند داخل تابع دیگری باشد و به‌صورت بازگشتی (recursion) خودش را صدا بزند.',
            'در JavaScript، تابع تعریف‌شده به شکل function declaration قبل از اجرای اسکریپت بالا می‌آید (hoisting)، پس می‌توان قبل از تعریف آن را صدا زد.'
        ],
        code: {
            caption: 'نحوهٔ اجرای تابع و جایگزینی مقدار بازگشتی',
            lang: 'javascript',
            source: `function square(x) {
    return x * x;
}

const result = square(6); // تابع اجرا و مقدار 36 برگردانده می‌شود
console.log(result);      // 36

console.log(square(2) + square(3)); // 4 + 9 = 13

function start() {
    const value = square(10);
    console.log('مربع 10 برابر است با ' + value);
}

start(); // مربع 10 برابر است با 100`
        },
        tip: 'اگر تابعی را بدون پرانتز به متغیر بدهید (const f = square;)، تابع اجرا نمی‌شود؛ فقط ارجاع به آن تابع ذخیره می‌شود.'
    },
    {
        id: 'js-l42',
        num: '42',
        title: 'JavaScript Function Parameters',
        group: 'JavaScript Functions',
        summary: 'پارامترها متغیرهای محلی‌اند که در زمان تعریف تابع داخل پرانتز نوشته می‌شوند و مقدارشان هنگام فراخوانی از آرگومان‌ها پر می‌شود. جاوااسکریپت از مقدار پیش‌فرض، پارامتر rest و destructuring هم پشتیبانی می‌کند.',
        points: [
            'اگر تعداد آرگومان‌ها کمتر باشد، پارامترهای بی‌مقدار undefined می‌شوند؛ اگر بیشتر باشد، آرگومان‌های اضافه در بدنه در دسترس نیستند مگر از arguments یا rest.',
            'مقدار پیش‌فرض پارامتر با علامت مساوی تعیین می‌شود: function greet(name = "کاربر") و فقط وقتی اعمال می‌شود که مقدار undefined باشد.',
            'پارامتر rest با سه‌نقطه (...args) باقی آرگومان‌ها را به‌صورت یک آرایهٔ واقعی جمع می‌کند و باید آخرین پارامتر باشد.',
            'پارامترهای تابع با نوع مرجع (مثل شیء و آرایه) می‌توانند بدنه را تغییر دهند و این تغییر بیرون از تابع هم دیده می‌شود.',
            'از ES6 به بعد، پارامترها می‌توانند ساختارشکنی (destructuring) داشته باشند، مثل function show({ title, price }).'
        ],
        code: {
            caption: 'پارامتر پیش‌فرض و پارامتر rest',
            lang: 'javascript',
            source: `function greet(name = 'کاربر') {
    return 'سلام ' + name;
}

console.log(greet());        // سلام کاربر
console.log(greet('مریم'));  // سلام مریم

function sum(...numbers) {
    let total = 0;
    for (const n of numbers) {
        total += n;
    }
    return total;
}

console.log(sum(1, 2, 3));       // 6
console.log(sum(10, 20, 30, 40)); // 100

function describe({ title, price = 0 }) {
    return title + ': ' + price + ' تومان';
}

console.log(describe({ title: 'کتاب', price: 85000 }));`
        },
        tip: 'ترتیب پارامترها مهم است؛ برای پارامترهایی که ممکن است ارسال نشوند بهتر است از انتهای لیست و همراه با مقدار پیش‌فرض استفاده کنید.'
    },
    {
        id: 'js-l43',
        num: '43',
        title: 'JavaScript Function Returns',
        group: 'JavaScript Functions',
        summary: 'دستور return مقدار نهایی تابع را تعیین می‌کند و اجرای تابع را در همان خط متوقف می‌سازد. اگر تابع return نداشته باشد یا return خالی باشد، خروجی undefined است. بازگرداندن چند مقدار با آرایه یا شیء انجام می‌شود.',
        points: [
            'return در هر جای بدنه می‌تواند باشد؛ به محض اجرای آن، بقیهٔ دستورهای تابع اجرا نمی‌شوند.',
            'تابع بدون return یا با return; مقدار undefined برمی‌گرداند.',
            'برای برگرداندن چند مقدار، آن‌ها را در آرایه یا شیء قرار دهید: return [a, b] یا return { min, max }.',
            'اگر return و مقدار آن در خط جدید نوشته شود، جاوااسکریپت بعد از return نقطه‌ویرگول خودکار درج می‌کند و مقدار برگردانده نمی‌شود؛ پس return و مقدار باید در یک خط باشند.',
            'توابعی که فقط console.log می‌کنند چیزی برنمی‌گردانند؛ اگر به خروجی آن‌ها نیاز دارید باید return کنید.'
        ],
        code: {
            caption: 'برگرداندن مقدار، توقف اجرا و برگرداندن چند مقدار',
            lang: 'javascript',
            source: `function checkAge(age) {
    if (age < 18) {
        return 'کودک';
    }
    return 'بزرگسال';
}

console.log(checkAge(15)); // کودک
console.log(checkAge(22)); // بزرگسال

function minMax(numbers) {
    return {
        min: Math.min(...numbers),
        max: Math.max(...numbers)
    };
}

const range = minMax([4, 9, 1, 7]);
console.log(range.min, range.max); // 1 9

function earlyExit(value) {
    if (value === 0) return 'صفر';
    return 'غیرصفر';
    console.log('این خط هرگز اجرا نمی‌شود');
}

console.log(earlyExit(0)); // صفر`
        },
        tip: 'از خطای رایج return با شکستن خط پرهیز کنید؛ درست: return { ok: true }; نادرست: return و در خط بعد { ok: true }.'
    },
    {
        id: 'js-l44',
        num: '44',
        title: 'JavaScript Function Arguments',
        group: 'JavaScript Functions',
        summary: 'آرگومان‌ها مقادیری هستند که هنگام فراخوانی به تابع پاس داده می‌شوند. جاوااسکریپت شیء شبه‌آرایهٔ arguments را در هر تابع معمولی فراهم می‌کند که همهٔ آرگومان‌های ارسالی را در خود دارد و به شما اجازه می‌دهد تابعی با تعداد متغیر ورودی بنویسید.',
        points: [
            'arguments داخل تابع‌های معمولی در دسترس است، طول دارد (arguments.length) و شبیه آرایه با اندیس قابل دسترسی است ولی آرایهٔ واقعی نیست.',
            'arguments با پارامترهای نام‌دار همگام است (در حالت غیر strict) و تغییر آن‌ها بر هم اثر می‌گذارد.',
            'در توابع پیکانی (Arrow) شیء arguments وجود ندارد؛ باید از پارامتر rest (...) استفاده کرد.',
            'تفاوت پارامتر و آرگومان: پارامتر نام متغیر در تعریف تابع است و آرگومان مقدار واقعی ارسالی هنگام فراخوانی.',
            'جاوااسکریپت بررسی نوع یا تعداد آرگومان‌ها را در زمان فراخوانی انجام نمی‌دهد؛ بررسی را خودتان با شرایط یا مقدار پیش‌فرض انجام دهید.'
        ],
        table: {
            headers: ['ویژگی', 'پارامتر', 'آرگومان'],
            rows: [
                ['محل تعریف', 'داخل پرانتز تعریف تابع', 'داخل پرانتز هنگام فراخوانی'],
                ['نقش', 'نام متغیر محلی برای دریافت مقدار', 'مقدار واقعی ارسال‌شده'],
                ['تعداد', 'ثابت در تعریف', 'می‌تواند کمتر یا بیشتر باشد'],
                ['دسترسی', 'با نام پارامتر', 'با arguments یا rest']
            ]
        },
        code: {
            caption: 'استفاده از arguments در تابع معمولی',
            lang: 'javascript',
            source: `function total() {
    let sum = 0;
    for (let i = 0; i < arguments.length; i++) {
        sum += arguments[i];
    }
    return sum;
}

console.log(total(1, 2, 3));       // 6
console.log(total(5, 10, 15, 20)); // 50

function showCount() {
    console.log('تعداد آرگومان‌ها: ' + arguments.length);
}

showCount('a', 'b', 'c'); // تعداد آرگومان‌ها: 3

// در تابع پیکانی arguments وجود ندارد؛ از rest استفاده کنید
const listItems = (...items) => items.length;
console.log(listItems('x', 'y')); // 2`
        },
        tip: 'در کد جدید به‌جای arguments از پارامتر rest استفاده کنید؛ آرایهٔ واقعی است و متدهایی مثل map و reduce را دارد.'
    },
    {
        id: 'js-l45',
        num: '45',
        title: 'JavaScript Function Expressions',
        group: 'JavaScript Functions',
        summary: 'Function Expression تابعی است که در قالب یک عبارت نوشته و به متغیر، خاصیت شیء یا آرایه اختصاص داده می‌شود. این نوع تابع نام اختیاری دارد و برخلاف Function Declaration قبل از خط تعریف قابل فراخوانی نیست.',
        points: [
            'ساختار: const greet = function(name) { return ...; }; — تابع بدون نام (anonymous) یا با نام اختیاری.',
            'مقدار تابع Function Expression hoisting نمی‌شود؛ تا خط اختصاص، تابع در دسترس نیست: با var نام به‌صورت undefined بالا می‌رود (فراخوانی زودهنگام TypeError می‌دهد) و با let/const در TDZ است (ReferenceError).',
            'می‌توان تابع را بلافاصله اجرا کرد: (function() { ... })() که IIFE نام دارد و برای ساخت دامنهٔ مستقل به کار می‌رود.',
            'تابع می‌تواند به‌عنوان خاصیت شیء ذخیره شود و با obj.method() صدا زده شود؛ در این حالت this به همان شیء اشاره دارد.',
            'تابع نام‌دار درون Function Expression فقط داخل بدنهٔ خودش قابل ارجاع است (برای بازگشت بازگشتی).'
        ],
        code: {
            caption: 'Function Expression، IIFE و متد شیء',
            lang: 'javascript',
            source: `const multiply = function (a, b) {
    return a * b;
};

console.log(multiply(3, 4)); // 12

// تابع نام‌دار برای فراخوانی بازگشتی
const factorial = function fact(n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
};

console.log(factorial(5)); // 120

// IIFE: اجرای فوری تابع
(function () {
    const secret = 'فقط داخل همین تابع';
    console.log(secret);
})();

// ذخیره به‌عنوان متد شیء
const calculator = {
    value: 10,
    double: function () {
        return this.value * 2;
    }
};

console.log(calculator.double()); // 20`
        },
        tip: 'قبل از استفاده از Function Expression مطمئن شوید خط اختصاص اجرا شده است؛ اگر قبل از تعریف صدایش بزنید خطای TypeError دریافت می‌کنید.'
    },
    {
        id: 'js-l46',
        num: '46',
        title: 'JavaScript Arrow Functions',
        group: 'JavaScript Functions',
        summary: 'تابع پیکانی (Arrow Function) نحو کوتاه‌تری برای نوشتن تابع است که در ES6 معرفی شد. این تابع this و arguments مخصوص خودش را ندارد و از تابع دربرگیرندهٔ خود به ارث می‌برد، پس برای callbackها بسیار مناسب است.',
        points: [
            'نحو: const add = (a, b) => a + b; برای بدنهٔ تک‌عبارتی return ضمنی است و پرانتز برای یک پارامتر اختیاری است.',
            'برای بدنهٔ چندخطی باید از آکولاد استفاده کرد و مقدار برگشتی را با return مشخص نمود.',
            'تابع پیکانی this، arguments، super و new.target خودش را ندارد؛ this آن به دامنهٔ محیطی بسته می‌شود (lexical this).',
            'با new قابل فراخوانی نیست و نمی‌تواند به‌عنوان constructor استفاده شود.',
            'برگرداندن یک شیء به‌صورت مستقیم باید داخل پرانتز باشد: () => ({ ok: true })؛ بدون پرانتز آکولادها بدنهٔ تابع در نظر گرفته می‌شوند.'
        ],
        code: {
            caption: 'انواع نحو تابع پیکانی و رفتار this',
            lang: 'javascript',
            source: `const double = n => n * 2;
console.log(double(5)); // 10

const add = (a, b) => a + b;
console.log(add(3, 7)); // 10

const greet = (name) => {
    const text = 'سلام ' + name;
    return text;
};
console.log(greet('نازنین')); // سلام نازنین

// برگرداندن شیء
const makeUser = (id) => ({ id: id, active: true });
console.log(makeUser(7)); // { id: 7, active: true }

// this در تابع پیکانی از محیط بیرون می‌آید
const timer = {
    seconds: 5,
    start() {
        return [1, 2, 3].map(n => n * this.seconds);
    }
};
console.log(timer.start()); // [5, 10, 15]`
        },
        tip: 'در متدهای شیء که به this نیاز دارید از تابع معمولی یا نحو کوتاه متد (start() {}) استفاده کنید، نه تابع پیکانی.'
    },
    {
        id: 'js-l47',
        num: '47',
        title: 'JavaScript Timers',
        group: 'JavaScript Functions',
        summary: 'تایمرها امکان اجرای کد پس از یک تأخیر یا به‌صورت تکرارشونده در بازه‌های زمانی را می‌دهند. setTimeout یک بار و setInterval با فاصلهٔ ثابت تابع را صدا می‌زند و هر دو شناسه‌ای برمی‌گردانند که با clearTimeout و clearInterval قابل لغو است.',
        points: [
            'setTimeout(callback, delay) تابع را پس از delay میلی‌ثانیه یک بار اجرا می‌کند؛ مقدار پیش‌فرض delay صفر است.',
            'setInterval(callback, delay) تابع را هر delay میلی‌ثانیه تکرار می‌کند تا با clearInterval(id) متوقف شود.',
            'تایمرها غیرهمزمان‌اند: کد بعد از setTimeout بلافاصله اجرا می‌شود و callback بعداً در صف رخداد قرار می‌گیرد؛ delay تضمین زمان دقیق نیست.',
            'برای لغو، شناسهٔ برگشتی را در متغیر نگه دارید و clearTimeout/clearInterval را صدا بزنید؛ پس از لغو، callback اجرا نمی‌شود.',
            'وقتی لازم است آرگومان به callback پاس شود، آن‌ها را بعد از delay بنویسید: setTimeout(show, 1000, "پیام").'
        ],
        table: {
            headers: ['تابع', 'کار', 'لغو'],
            rows: [
                ['setTimeout', 'اجرای یک بار پس از تأخیر', 'clearTimeout(id)'],
                ['setInterval', 'اجرای تکرارشونده در هر بازه', 'clearInterval(id)'],
                ['requestAnimationFrame', 'اجرا هماهنگ با نوسازی نمایش', 'cancelAnimationFrame(id)']
            ]
        },
        code: {
            caption: 'اجرای تأخیری، تکرار و لغو تایمر',
            lang: 'javascript',
            source: `const timeoutId = setTimeout(() => {
    console.log('این پیام بعد از ۲ ثانیه نمایش داده می‌شود');
}, 2000);

// لغو تایمر قبل از اجرا
function cancelExample() {
    clearTimeout(timeoutId);
    console.log('تایمر لغو شد');
}

cancelExample();

let count = 0;
const intervalId = setInterval(() => {
    count++;
    console.log('شمارش: ' + count);
    if (count === 3) {
        clearInterval(intervalId);
        console.log('پایان تایمر');
    }
}, 1000);

setTimeout((msg) => console.log(msg), 500, 'سلام از تایمر');`
        },
        tip: 'برای انیمیشن‌های روان به‌جای setInterval از requestAnimationFrame استفاده کنید و همیشه تایمرهای فعال را در پایان کار لغو کنید.'
    }
);
