COURSE_LESSONS.push(
    {
        id: 'js-l237',
        num: '237',
        title: 'Async Study Path',
        group: 'Asynchronous JavaScript',
        summary: 'در این گروه یاد می‌گیرید JavaScript چگونه کارهای زمان‌بر مثل درخواست شبکه و تایمر را بدون قفل کردن صفحه مدیریت می‌کند. مسیر از callback و Promise شروع می‌شود و به async/await، event loop، fetch، مدیریت خطا و Web Worker می‌رسد.',
        points: [
            'پیش‌نیاز این گروه، آشنایی با توابع، callbackها و شیء Promise در سطح مقدماتی است.',
            'مسیر پیشنهادی: Async Programming ← Async Callbacks ← Async Promises ← Async Await ← Async Parallel ← Async Event Loop ← Async Fetch API ← Async Mistakes ← Async Debugging ← Async AbortControl ← Async Web Workers ← Async Reference.',
            'سه ابزار اصلی مدیریت غیرهمزمانی callback، Promise و async/await هستند که در نهایت همه بر Promise و event loop بنا شده‌اند.',
            'برای اجرای موازی کارهای مستقل از Promise.all استفاده کنید؛ Promise.allSettled وقتی شکست یکی نباید کل کار را متوقف کند مفید است.',
            'همیشه خطاهای شبکه و درخواست‌های لغوشده را مدیریت کنید و برای درخواست‌های قابل لغو از AbortController استفاده کنید.'
        ],
        table: {
            headers: ['درس', 'موضوع', 'خروجی کلیدی'],
            rows: [
                ['238', 'Async Programming', 'تفاوت کد همزمان و غیرهمزمان'],
                ['239', 'Async Callbacks', 'مدیریت کار با callback'],
                ['240', 'Async Promises', 'ساخت و مصرف Promise'],
                ['241', 'Async Await', 'نحو خوانا برای کد غیرهمزمان'],
                ['242', 'Async Parallel', 'اجرای موازی با Promise combinators'],
                ['243', 'Async Event Loop', 'ترتیب اجرای microtask و macrotask'],
                ['244', 'Async Fetch API', 'درخواست HTTP و مدیریت پاسخ'],
                ['245', 'Async Mistakes', 'اشتباه‌های رایج async/await'],
                ['246', 'Async Debugging', 'اشکال‌زدایی کد غیرهمزمان'],
                ['247', 'Async AbortControl', 'لغو درخواست با AbortController'],
                ['248', 'Async Web Workers', 'محاسبات سنگین در رشتهٔ جدا'],
                ['249', 'Async Reference', 'مرجع سریع APIهای غیرهمزمان']
            ]
        },
        code: {
            caption: 'ترتیب اجرای کد همزمان، Promise و تایمر',
            lang: 'javascript',
            source: `console.log('شروع');

setTimeout(() => {
    console.log('پس از 100 میلی‌ثانیه');
}, 100);

Promise.resolve('نتیجهٔ Promise')
    .then(value => console.log(value));

console.log('پایان کد همزمان');
// ترتیب: شروع، پایان کد همزمان، نتیجهٔ Promise، پس از 100 میلی‌ثانیه`
        },
        tip: 'برای دیدن جزئیات ترتیب اجرا، مثال بالا را در Console اجرا کنید؛ Promiseها در صف microtask و تایمرها در صف macrotask قرار می‌گیرند.'
    },
    {
        id: 'js-l238',
        num: '238',
        title: 'Async Programming',
        group: 'Asynchronous JavaScript',
        summary: 'برنامه‌نویسی غیرهمزمان یعنی کدی که نتیجهٔ آن بعداً آماده می‌شود (مثل دریافت داده از سرور) بدون اینکه بقیهٔ برنامه منتظر آن بماند. جاوااسکریپت تک‌رشته‌ای است و برای کارهای زمان‌بر از callback، Promise و async/await استفاده می‌کند.',
        points: [
            'جاوااسکریپت یک رشتهٔ اصلی دارد؛ کارهای سنگین همزمان صفحه را قفل می‌کنند.',
            'عملیات غیرهمزمان شامل fetch، تایمر، خواندن فایل و رویدادها است.',
            'سه نسل راه‌حل: callback، Promise و async/await.',
            'کد غیرهمزمان «بعداً» اجرا می‌شود؛ ترتیب ظاهری کد با ترتیب اجرا فرق دارد.',
            'Web Worker برای کارهای سنگین در رشتهٔ جدا استفاده می‌شود.'
        ],
        table: {
            headers: ['روش', 'سال', 'وضعیت'],
            rows: [
                ['Callback', 'از ابتدا', 'هنوز در رویدادها و برخی APIها'],
                ['Promise', 'ES6 (2015)', 'پایهٔ fetch و بیشتر APIها'],
                ['async/await', 'ES2017', 'روش پیشنهادی برای خوانایی'],
                ['Web Worker', 'HTML5', 'رشتهٔ جدا برای کار سنگین']
            ]
        },
        code: {
            caption: 'همزمان در برابر غیرهمزمان',
            lang: 'javascript',
            source: `console.log('۱: شروع');

setTimeout(() => {
    console.log('۲: بعد از ۱ ثانیه (غیرهمزمان)');
}, 1000);

console.log('۳: پایان');

// خروجی: ۱، ۳، ۲
// یعنی setTimeout اجرای بقیهٔ کد را متوقف نمی‌کند.`
        },
        tip: 'قاعده: هر عملیاتی که منتظر شبکه، دیسک یا کاربر است، غیرهمزمان است.'
    },
    {
        id: 'js-l239',
        num: '239',
        title: 'Async Callbacks',
        group: 'Asynchronous JavaScript',
        summary: 'قدیمی‌ترین روش مدیریت کار غیرهمزمان، پاس‌دادن یک تابع callback است که بعد از پایان کار اجرا می‌شود. مشکل اصلی این روش، تودرتوی شدید (callback hell) و مدیریت سخت خطاست.',
        points: [
            'callback بعد از پایان عملیات غیرهمزمان اجرا می‌شود.',
            'قرارداد error-first در Node.js: callback(error, result).',
            'چند عملیات پشت سر هم به callbackهای تودرتو می‌انجامد.',
            'مدیریت خطا در هر سطح باید جداگانه انجام شود.',
            'امروزه به‌جای callback از Promise و async/await استفاده می‌شود.'
        ],
        code: {
            caption: 'callback تودرتو (callback hell)',
            lang: 'javascript',
            source: `// شبیه‌سازی دریافت داده با callback
function getUser(id, cb) {
    setTimeout(() => cb(null, { id, name: 'علی' }), 300);
}
function getOrders(user, cb) {
    setTimeout(() => cb(null, [{ id: 1, owner: user.id }]), 300);
}

// تودرتو: هر مرحله داخل مرحلهٔ قبل
getUser(1, (err, user) => {
    if (err) return console.error(err);
    getOrders(user, (err, orders) => {
        if (err) return console.error(err);
        console.log(orders);
    });
});

// رویدادها هم callback هستند
document.querySelector('button')
    .addEventListener('click', () => console.log('کلیک'));`
        }
    },
    {
        id: 'js-l240',
        num: '240',
        title: 'Async Promises',
        group: 'Asynchronous JavaScript',
        summary: 'Promise شیئی است که نتیجهٔ یک عملیات غیرهمزمان را در آینده نگه می‌دارد. Promise سه وضعیت دارد: pending (در انتظار)، fulfilled (موفق) و rejected (رد شده). با then و catch می‌توان به نتیجه واکنش نشان داد.',
        points: [
            'new Promise((resolve, reject) => { ... }) یک Promise می‌سازد.',
            'وضعیت‌ها: pending، fulfilled و rejected؛ تغییر وضعیت یک‌بار اتفاق می‌افتد.',
            'then(onFulfilled, onRejected) و catch(onRejected) زنجیره‌پذیر هستند.',
            'Promise.resolve(v) و Promise.reject(e) Promise آماده می‌سازند.',
            'هر then یک Promise جدید برمی‌گرداند؛ خطاها در زنجیره تا catch بعدی حرکت می‌کنند.'
        ],
        table: {
            headers: ['متد', 'کار'],
            rows: [
                ['then(fn)', 'اجرا هنگام موفقیت'],
                ['catch(fn)', 'گرفتن خطا'],
                ['finally(fn)', 'اجرا در هر دو حالت'],
                ['Promise.resolve(v)', 'Promise موفق آماده'],
                ['Promise.reject(e)', 'Promise ردشده آماده']
            ]
        },
        code: {
            caption: 'ساخت و مصرف Promise',
            lang: 'javascript',
            source: `function fetchUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() > 0.2
                ? resolve({ name: 'سارا' })
                : reject(new Error('خطای شبکه'));
        }, 300);
    });
}

fetchUser()
    .then(user => {
        console.log(user.name);
        return 'ساخته‌شده از ' + user.name;
    })
    .then(text => console.log(text))
    .catch(err => console.error(err.message))
    .finally(() => console.log('تمام'));`
        }
    },
    {
        id: 'js-l241',
        num: '241',
        title: 'Async Await',
        group: 'Asynchronous JavaScript',
        summary: 'async/await روشی برای نوشتن کد غیرهمزمان است که شبیه کد همزمان خوانده می‌شود. تابع async همیشه یک Promise برمی‌گرداند و await قبل از یک Promise منتظر می‌ماند تا نتیجه آماده شود.',
        points: [
            'async function همیشه Promise برمی‌گرداند، حتی اگر مقدار ساده return شود.',
            'await فقط داخل تابع async (یا بالای ماژول) مجاز است.',
            'await منتظر می‌ماند و سپس مقدار fulfilled را می‌دهد.',
            'خطاها با try/catch معمولی گرفته می‌شوند.',
            'await پشت سر هم یعنی اجرای ترتیبی؛ برای موازی بودن از Promise.all استفاده کنید.'
        ],
        code: {
            caption: 'async/await با مدیریت خطا',
            lang: 'javascript',
            source: `function fetchUser() {
    return new Promise(resolve =>
        setTimeout(() => resolve({ name: 'سارا' }), 300)
    );
}

async function show() {
    try {
        const user = await fetchUser();    // منتظر می‌ماند
        console.log(user.name);            // سارا
        return 'آماده';
    } catch (err) {
        console.error(err.message);
    } finally {
        console.log('تمام');
    }
}

show().then(result => console.log(result)); // آماده
console.log(show() instanceof Promise);     // true`
        },
        tip: 'هر جا Promise دارید و می‌خواهید کد خطی و خوانا باشد، async/await را انتخاب کنید.'
    },
    {
        id: 'js-l242',
        num: '242',
        title: 'Async Parallel',
        group: 'Asynchronous JavaScript',
        summary: 'وقتی چند عملیات غیرهمزمان به هم وابسته نیستند، بهتر است همزمان شروع شوند. Promise.all، Promise.allSettled، Promise.race و Promise.any روش‌های اجرای موازی و ترکیب نتیجه‌ها هستند.',
        points: [
            'await پشت سر هم عملیات را ترتیبی می‌کند؛ برای موازی بودن اول Promiseها را بسازید.',
            'Promise.all([...]) منتظر همه می‌ماند؛ با اولین خطا رد می‌شود.',
            'Promise.allSettled([...]) منتظر همه می‌ماند و نتیجهٔ هرکدام را جدا می‌دهد.',
            'Promise.race([...]) نتیجهٔ اولین Promise (موفق یا ردشده) را می‌دهد.',
            'Promise.any([...]) اولین Promise موفق را می‌دهد؛ اگر همه رد شوند AggregateError.'
        ],
        table: {
            headers: ['متد', 'برمی‌گرداند', 'اولین خطا'],
            rows: [
                ['Promise.all', 'آرایهٔ همهٔ مقادیر', 'رد می‌شود'],
                ['Promise.allSettled', 'آرایهٔ { status, value/reason }', 'اثری ندارد'],
                ['Promise.race', 'نتیجهٔ اولین تمام‌شده', 'اگر اول باشد، رد'],
                ['Promise.any', 'اولین مقدار موفق', 'نادیده؛ AggregateError در پایان']
            ]
        },
        code: {
            caption: 'اجرای موازی',
            lang: 'javascript',
            source: `const wait = (ms, v) =>
    new Promise(r => setTimeout(() => r(v), ms));

async function sequential() {
    // ترتیبی: حدود ۳ ثانیه
    const a = await wait(1000, 'a');
    const b = await wait(2000, 'b');
    return [a, b];
}

async function parallel() {
    // موازی: حدود ۲ ثانیه
    const [a, b] = await Promise.all([wait(1000, 'a'), wait(2000, 'b')]);
    return [a, b];
}

parallel().then(console.log);   // ['a', 'b']

Promise.allSettled([wait(100, 1), Promise.reject('x')])
    .then(console.log);
// [{ status: 'fulfilled', value: 1 }, { status: 'rejected', reason: 'x' }]`
        }
    },
    {
        id: 'js-l243',
        num: '243',
        title: 'Async Event Loop',
        group: 'Asynchronous JavaScript',
        summary: 'Event loop موتوری است که تصمیم می‌گیرد کدام کد و چه زمانی اجرا شود. کارهای همزمان روی call stack اجرا می‌شوند، callbackها در صف‌های macrotask و microtask قرار می‌گیرند و event loop آن‌ها را به ترتیب برمی‌دارد.',
        points: [
            'Call stack: جایی که کد همزمان اجرا می‌شود.',
            'Macrotaskها: setTimeout، setInterval و رویدادها.',
            'Microtaskها: Promise (then/catch/finally) و queueMicrotask؛ اولویت بالاتر.',
            'بعد از هر macrotask، همهٔ microtaskها خالی می‌شوند.',
            'پس Promiseها همیشه قبل از setTimeout بعدی اجرا می‌شوند.'
        ],
        code: {
            caption: 'ترتیب اجرا: microtask قبل از macrotask',
            lang: 'javascript',
            source: `console.log('1: همزمان');

setTimeout(() => console.log('4: macrotask'), 0);

Promise.resolve()
    .then(() => console.log('3: microtask'))
    .then(() => console.log('3b: microtask بعدی'));

console.log('2: همزمان');

// خروجی: 1، 2، 3، 3b، 4`
        },
        tip: 'یک کار سنگین همزمان، کل صفحه را تا پایان آن قفل می‌کند؛ آن را به تکه‌ها یا Worker بسپارید.'
    },
    {
        id: 'js-l244',
        num: '244',
        title: 'Async Fetch API',
        group: 'Asynchronous JavaScript',
        summary: 'fetch() روش مدرن برای درخواست HTTP است و یک Promise برمی‌گرداند. پاسخ باید با json() یا text() خوانده شود و خطای HTTP (مثل 404) به‌صورت reject نیست؛ باید response.ok را بررسی کرد.',
        points: [
            'fetch(url) یک Promise از Response برمی‌گرداند.',
            'برای خواندن بدنه: await response.json() یا await response.text().',
            'خطای HTTP مثل 404 یا 500 reject نمی‌شود؛ response.ok و response.status را بررسی کنید.',
            'فقط خطاهای شبکه (قطع اتصال، CORS) reject می‌شوند.',
            'گزینه‌های method، headers و body برای ارسال داده در آبجکت تنظیمات.'
        ],
        code: {
            caption: 'GET و POST با fetch',
            lang: 'javascript',
            source: `async function loadUser() {
    const res = await fetch('https://api.example.com/user/1');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
}

async function createUser(data) {
    const res = await fetch('https://api.example.com/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    return res.json();
}

loadUser()
    .then(user => console.log(user))
    .catch(err => console.error(err.message));`
        }
    },
    {
        id: 'js-l245',
        num: '245',
        title: 'Async Mistakes',
        group: 'Asynchronous JavaScript',
        summary: 'کار با کد غیرهمزمان اشتباه‌های رایجی دارد: فراموش‌کردن await، اجرای ترتیبی به‌جای موازی، نبودن catch، استفاده از forEach با async و جاماندن متغیر حلقه در callback.',
        points: [
            'فراموش‌کردن await باعث می‌شود به‌جای مقدار، Promise بگیرید.',
            'await داخل حلقه اجرای ترتیبی می‌سازد؛ از Promise.all استفاده کنید.',
            'هر Promise باید catch داشته باشد؛ در async/await از try/catch.',
            'Array.forEach با callback async منتظر نمی‌ماند؛ از for...of یا Promise.all با map.',
            'در حلقه با let تعریف کنید تا هر تکرار متغیر خودش را داشته باشد.'
        ],
        code: {
            caption: 'اشتباه و راه درست',
            lang: 'javascript',
            source: `const wait = ms => new Promise(r => setTimeout(r, ms));

// 1) فراموش await
async function bad1() {
    const v = wait(10);        // Promise، نه مقدار
    const ok = await wait(10); // undefined بعد از انتظار
    return [v instanceof Promise, ok];
}

// 2) ترتیبی به‌جای موازی
async function bad2(urls) {
    const out = [];
    for (const u of urls) out.push(await fetch(u)); // آهسته
    return out;
}
async function good2(urls) {
    return Promise.all(urls.map(u => fetch(u)));    // موازی
}

// 3) forEach منتظر نمی‌ماند
async function bad3() {
    [1, 2].forEach(async n => { await wait(10); }); // برنمی‌گردد و منتظر نمی‌ماند
}
async function good3() {
    await Promise.all([1, 2].map(async n => { await wait(10); }));
}`
        }
    },
    {
        id: 'js-l246',
        num: '246',
        title: 'Async Debugging',
        group: 'Asynchronous JavaScript',
        summary: 'اشکال‌زدایی کد غیرهمزمان سخت‌تر است چون stack trace معمولی گم می‌شود. ابزارهای اصلی: breakpoint در Sources، نمایش Promiseها در console، برچسب‌گذاری با نام و لاگ مرحله‌ای.',
        points: [
            'در DevTools روی خطوط await breakpoint بگذارید و Call Stack را ببینید.',
            'با Async stack traces (فعال به‌صورت پیش‌فرض) زنجیرهٔ awaitها دیده می‌شود.',
            'console.log در هر مرحله یا یک تابع log با برچسب بنویسید.',
            'خطای ردشدهٔ بی‌صدا: unhandledrejection را در window گوش دهید.',
            'برای کد در حال تولید، خطاها را به یک سرویس گزارش بفرستید.'
        ],
        code: {
            caption: 'تکنیک‌های اشکال‌زدایی',
            lang: 'javascript',
            source: `const tag = (name, v) => (console.log(name, v), v);

async function load() {
    const res = await fetch('/api/data');
    tag('status', res.status);
    const data = await res.json();
    tag('data', data);
    return data;
}

// خطاهای بی‌صدا
window.addEventListener('unhandledrejection', e => {
    console.error('Promise ردشدهٔ بدون catch:', e.reason);
});

// زمان‌سنجی
async function timed(fn) {
    const t0 = performance.now();
    const out = await fn();
    console.log('ms:', Math.round(performance.now() - t0));
    return out;
}
timed(load);`
        }
    },
    {
        id: 'js-l247',
        num: '247',
        title: 'Async AbortControl',
        group: 'Asynchronous JavaScript',
        summary: 'AbortController امکان لغو یک عملیات غیرهمزمان (مثل fetch) را می‌دهد. یک signal ساخته، به fetch داده و با abort() درخواست لغو می‌شود؛ در نتیجه Promise با AbortError رد می‌شود.',
        points: [
            'const ctrl = new AbortController() یک کنترل‌کننده با ctrl.signal می‌سازد.',
            'fetch(url, { signal: ctrl.signal }) درخواست را به signal وصل می‌کند.',
            'ctrl.abort() درخواست را لغو می‌کند و Promise با AbortError رد می‌شود.',
            'ctrl.signal.aborted و ctrl.signal.reason وضعیت لغو را می‌دهند.',
            'کاربرد: لغو جست‌وجوی تایپی، لغو هنگام ترک صفحه و مهلت زمانی (timeout).'
        ],
        code: {
            caption: 'لغو fetch با AbortController',
            lang: 'javascript',
            source: `const controller = new AbortController();

async function load() {
    try {
        const res = await fetch('https://api.example.com/big', {
            signal: controller.signal
        });
        return await res.json();
    } catch (err) {
        if (err.name === 'AbortError') {
            console.log('لغو شد');
            return null;
        }
        throw err;
    }
}

// کاربر چیزی تایپ کرد؛ درخواست قبلی لغو شود
// controller.abort();

// مهلت زمانی
function fetchWithTimeout(url, ms) {
    const c = new AbortController();
    const timer = setTimeout(() => c.abort(), ms);
    return fetch(url, { signal: c.signal })
        .finally(() => clearTimeout(timer));
}`
        },
        tip: 'یک signal را می‌توان به چند fetch داد و همه را با یک abort لغو کرد.'
    },
    {
        id: 'js-l248',
        num: '248',
        title: 'Async Web Workers',
        group: 'Asynchronous JavaScript',
        summary: 'Web Worker اسکریپتی است که در رشته‌ای جدا از رشتهٔ اصلی اجرا می‌شود و برای کارهای سنگین محاسباتی بدون قفل‌کردن صفحه استفاده می‌شود. ارتباط با postMessage و رویداد message انجام می‌شود.',
        points: [
            "new Worker('worker.js') یک رشتهٔ جدا می‌سازد.",
            'worker به DOM دسترسی ندارد؛ فقط محاسبه و شبکه.',
            'ارتباط دوطرفه با postMessage(data) و onmessage.',
            'داده‌ها کپی (structured clone) می‌شوند، نه اشتراک مرجع؛ مگر SharedArrayBuffer.',
            'terminate() کار worker را پایان می‌دهد.'
        ],
        code: {
            caption: 'کار سنگین در worker',
            lang: 'javascript',
            source: `// main.js
const worker = new Worker('worker.js');

worker.postMessage({ count: 1e9 });

worker.onmessage = e => {
    console.log('نتیجه:', e.data);
    worker.terminate();
};

worker.onerror = e => console.error(e.message);

// ------------------------------------------------
// worker.js
// onmessage = e => {
//     let sum = 0;
//     for (let i = 0; i < e.data.count; i++) sum += i;
//     postMessage(sum);
// };`
        },
        tip: 'قاعده: اگر کاری بیشتر از حدود ۵۰ میلی‌ثانیه طول می‌کشد، صفحه را قفل می‌کند؛ آن را به Worker بسپارید.'
    },
    {
        id: 'js-l249',
        num: '249',
        title: 'Async Reference',
        group: 'Asynchronous JavaScript',
        summary: 'این درس مرجع سریع کد غیرهمزمان است: Promise و متدهایش، async/await، متدهای ترکیب Promise، fetch، AbortController و Worker.',
        points: [
            'Promise: then، catch، finally و وضعیت‌های pending/fulfilled/rejected.',
            'async/await: تابع async همیشه Promise برمی‌گرداند؛ await منتظر می‌ماند.',
            'ترکیب: all، allSettled، race و any.',
            'fetch: درخواست HTTP؛ response.ok را بررسی کنید.',
            'AbortController برای لغو، Worker برای رشتهٔ جدا.'
        ],
        table: {
            headers: ['نیاز', 'ابزار'],
            rows: [
                ['یک عملیات غیرهمزمان', 'new Promise / async function'],
                ['نتیجه یا خطا', 'then / catch / try-catch'],
                ['همهٔ نتیجه‌ها', 'Promise.all'],
                ['همه، حتی خطاها', 'Promise.allSettled'],
                ['اولین نتیجه', 'Promise.race'],
                ['اولین موفق', 'Promise.any'],
                ['درخواست HTTP', 'fetch'],
                ['لغو', 'AbortController'],
                ['رشتهٔ جدا', 'Worker']
            ]
        },
        code: {
            caption: 'یک تابع کمکی کامل',
            lang: 'javascript',
            source: `async function getJSON(url, { timeout = 5000 } = {}) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout);
    try {
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
    } finally {
        clearTimeout(timer);
    }
}

(async () => {
    const urls = ['/a.json', '/b.json'];
    const results = await Promise.allSettled(urls.map(u => getJSON(u)));
    for (const r of results) {
        console.log(r.status, r.status === 'fulfilled' ? r.value : r.reason);
    }
})();`
        }
    },
    {
        id: 'js-l250',
        num: '250',
        title: 'Modules Introduction',
        group: 'JavaScript Modules',
        summary: 'ماژول (ES Modules) روش استاندارد تقسیم کد به فایل‌های جداگانه است. هر فایل ماژول scope خودش را دارد، با import و export ارتباط برقرار می‌کند و به‌صورت پیش‌فرض در strict mode اجرا می‌شود.',
        points: [
            'ماژول با <script type="module"> یا import/export در فایل‌های .js فعال می‌شود.',
            'متغیرهای هر ماژول خصوصی‌اند و فقط با export بیرون دیده می‌شوند.',
            'ماژول‌ها فقط یک بار اجرا می‌شوند، حتی اگر چند بار import شوند.',
            'importها به‌صورت پیش‌فرض defer عمل می‌کنند (بعد از HTML).',
            'ماژول باید از سرور (http/https) بارگذاری شود، نه file://.'
        ],
        table: {
            headers: ['ویژگی', 'Script معمولی', 'Module'],
            rows: [
                ['scope', 'سراسری (تا حدی)', 'مخصوص فایل'],
                ['اجرای پیش‌فرض', 'فوری', 'defer'],
                ['strict mode', 'اختیاری', 'همیشه'],
                ['import/export', 'ندارد', 'دارد'],
                ['this در سطح بالا', 'window', 'undefined']
            ]
        },
        code: {
            caption: 'ساختار سادهٔ ماژول',
            lang: 'html',
            source: `<!-- index.html -->
<script type="module" src="main.js"></script>
<!-- یا بدون فایل جداگانه، مستقیم داخل HTML: -->
<script type="module">
    import { add } from './math.js';
    console.log(add(2, 3)); // 5
</script>`
        },
        tip: 'برای پروژه‌های واقعی از ابزار باندل مثل Vite استفاده کنید تا ماژول‌ها بهینه شوند.'
    },
    {
        id: 'js-l251',
        num: '251',
        title: 'Modules Export',
        group: 'JavaScript Modules',
        summary: 'export باعث می‌شود متغیر، تابع یا کلاس از یک ماژول بیرون دیده شود. دو نوع export وجود دارد: named (چند مورد با نام) و default (یک مورد اصلی در هر فایل).',
        points: [
            'export const x = 1 و export function f() {} export نام‌دار است.',
            'export default مقدار پیش‌فرض ماژول است؛ هر فایل فقط یک default دارد.',
            'می‌توان در انتها فهرست کرد: export { a, b as c }.',
            "re-export با export { x } from './other.js' انجام می‌شود.",
            "export * from './other.js' همهٔ namedها را منتقل می‌کند (بدون default)."
        ],
        code: {
            caption: 'نوع‌های export',
            lang: 'javascript',
            source: `// math.js
export const PI = 3.14;
export function add(a, b) { return a + b; }
export class Calc { }

const secret = 'hidden';          // خصوصی

export default function subtract(a, b) { return a - b; }

// فهرست در انتها
const timeout = 1000;
export { timeout as DEFAULT_TIMEOUT };

// در فایل دیگری (utils/index.js) می‌توان re-export کرد:
// export { add, PI } from './math.js';
// export * as math from './math.js';`
        }
    },
    {
        id: 'js-l252',
        num: '252',
        title: 'Modules Import',
        group: 'JavaScript Modules',
        summary: 'import چیزی را که ماژول دیگری export کرده به ماژول فعلی می‌آورد. import نام‌دار داخل {} و import پیش‌فرض بدون {} نوشته می‌شود و مسیر نسبی فایل با ./ یا ../ شروع می‌شود (نام بدون مسیر مثل lodash فقط با ابزار باندل کار می‌کند).',
        points: [
            "import { add, PI } from './math.js' نام‌دارها را می‌گیرد.",
            "import sub from './math.js' export پیش‌فرض را با نام دلخواه می‌گیرد.",
            'import { add as sum } نام را در این فایل عوض می‌کند.',
            'import * as math همهٔ namedها را در یک شیء می‌ریزد.',
            'مسیر نسبی با ./ شروع می‌شود و پسوند .js لازم است (در مرورگر).'
        ],
        table: {
            headers: ['در ماژول', 'نحو import'],
            rows: [
                ['export const a', 'import { a }'],
                ['export default fn', 'import fn (نام دلخواه)'],
                ['export { a as b }', 'import { b }'],
                ['چند named', 'import { a, b, c }'],
                ['همه', 'import * as ns']
            ]
        },
        code: {
            caption: 'نوع‌های import',
            lang: 'javascript',
            source: `import subtract, { add, PI, Calc } from './math.js';
import { default as sub2 } from './math.js';
import * as math from './math.js';

console.log(add(1, 2));      // 3
console.log(subtract(5, 2)); // 3
console.log(math.PI);        // 3.14

// فقط برای side effect (مثل CSS یا polyfill)
import './polyfill.js';

// ترکیب default و named
import myDefault, { a, b as renamed } from './mod.js';`
        }
    },
    {
        id: 'js-l253',
        num: '253',
        title: 'Modules Namespace',
        group: 'JavaScript Modules',
        summary: 'Namespace import یعنی همهٔ exportهای نام‌دار یک ماژول در یک شیء جمع می‌شوند. این روش برای کتابخانه‌های بزرگ و جلوگیری از تداخل نام‌ها مناسب است. namespaceهای import فقط‌خواندنی و در strict mode غیرقابل تغییر هستند.',
        points: [
            "import * as math from './math.js' یک شیء namespace می‌سازد.",
            'دسترسی با math.add و math.PI؛ default در math.default قرار می‌گیرد.',
            'namespace ثابت است؛ تخصیص به آن در ماژول خطا می‌دهد.',
            "export * as ns from './x.js' یک namespace از فایل دیگر را export می‌کند.",
            'namespaceها live binding هستند: تغییر مقدار در ماژول مبدأ دیده می‌شود.'
        ],
        code: {
            caption: 'کار با namespace',
            lang: 'javascript',
            source: `// math.js
// export const PI = 3.14;
// export function add(a, b) { return a + b; }
// export default function mul(a, b) { return a * b; }

// main.js
import * as math from './math.js';

console.log(math.PI);       // 3.14
console.log(math.add(1, 2)); // 3
console.log(math.default(2, 3)); // 6

// math = {};            // TypeError: انتساب به const
// math.PI = 4;          // TypeError: فقط‌خواندنی

// export namespace از یک فایل دیگر
// lib.js:
// export * as math from './math.js';
// main.js:
// import { math } from './lib.js';`
        }
    },
    {
        id: 'js-l254',
        num: '254',
        title: 'Modules Dynamic',
        group: 'JavaScript Modules',
        summary: 'import() پویا مثل تابع عمل می‌کند و یک Promise برمی‌گرداند. با آن می‌توان ماژول را در زمان اجرا و فقط وقتی لازم شد بارگذاری کرد؛ این پایهٔ code splitting و lazy loading است.',
        points: [
            "import('./mod.js') یک Promise برمی‌گرداند؛ نتیجه در .then یا await گرفته می‌شود.",
            'نتیجه یک شیء ماژول است: default و namedها.',
            'برخلاف import استاتیک، می‌تواند داخل شرط، حلقه و تابع باشد.',
            'مسیر می‌تواند متغیر باشد؛ ولی برای باندلر بهتر است بخشی ثابت باشد.',
            'کاربرد: بارگذاری یک‌به‌یک صفحه‌ها، دیالوگ‌ها و کتابخانه‌های سنگین.'
        ],
        code: {
            caption: 'import پویا با await',
            lang: 'javascript',
            source: `// بارگذاری مشروط
if (user.isAdmin) {
    const { openPanel } = await import('./admin.js');
    openPanel();
}

// بارگذاری در رویداد
button.addEventListener('click', async () => {
    const module = await import('./chart.js');
    module.default.render(document.querySelector('#chart'));
});

// با مسیر متغیر و مدیریت خطا
async function loadLang(code) {
    try {
        const m = await import(\`./langs/\${code}.js\`);
        return m.default;
    } catch {
        const m = await import('./langs/en.js');
        return m.default;
    }
}`
        },
        tip: 'برای مسیرهای کاملاً پویا، باندلرها نمی‌توانند فایل‌ها را پیش‌بینی کنند؛ مسیر را با یک الگوی ثابت شروع کنید.'
    }
);
