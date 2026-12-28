COURSE_LESSONS.push(
    {
        id: 'js-l111',
        num: '111',
        title: 'JavaScript Errors Introduction',
        group: 'JavaScript Errors',
        summary: 'خطا (Error) وضعیتی است که اجرای طبیعی برنامه را متوقف یا مختل می‌کند؛ مثل فراخوانی تابعی که وجود ندارد یا تفسیر JSON نامعتبر. JavaScript دو نوع خطا دارد: خطاهای زمان تفسیر (Syntax Error) که کد اصلاً اجرا نمی‌شود و خطاهای زمان اجرا (Runtime Error) که هنگام اجرای کد رخ می‌دهند و با try/catch قابل مدیریت‌اند.',
        points: [
            'خطای نحوی (SyntaxError) هنگام parse شدن کد رخ می‌دهد و قبل از اجرای برنامه جلوی آن را می‌گیرد.',
            'خطاهای زمان اجرا مثل ReferenceError، TypeError و RangeError هنگام اجرا رخ می‌دهند و برنامه را متوقف می‌کنند.',
            'خطاهای زمان اجرا را با بلوک try/catch می‌توان مدیریت کرد تا برنامه به کار خود ادامه دهد.',
            'با دستور throw می‌توان خطای سفارشی ایجاد کرد؛ حتی اگر نوع خطا Error نباشد، در catch قابل دریافت است.',
            'هرچه زودتر خطا را مدیریت کنید، ردیابی علت آن (Stack Trace) آسان‌تر است.'
        ],
        code: {
            caption: 'خطای زمان اجرا و مدیریت آن با try/catch',
            lang: 'javascript',
            source: `try {
    // ReferenceError: متغیر تعریف نشده
    console.log(username);
} catch (error) {
    console.log('نوع خطا:', error.name);    // ReferenceError
    console.log('پیام خطا:', error.message); // username is not defined
}

// ادامه اجرای برنامه بعد از خطا
console.log('برنامه ادامه پیدا کرد');`
        },
        tip: 'برای دیدن نوع خطاهای واقعی، در کنسول مرورگر عمداً یک تابع ناموجود صدا بزنید و پیام و Stack Trace را بخوانید.'
    },
    {
        id: 'js-l112',
        num: '112',
        title: 'JavaScript Silent Errors',
        group: 'JavaScript Errors',
        summary: 'برخی خطاها هرگز به صورت Exception ظاهر نمی‌شوند و بی‌صدا (Silent) برنامه را ادامه می‌دهند؛ مثلاً دسترسی به خاصیت ناموجود مقدار undefined برمی‌گرداند، تبدیل نامعتبر عدد NaN می‌دهد و بلوک catch خالی خطا را می‌بلعد. این خطاهای خاموش خطرناک‌اند چون باعث خرابی داده یا خروجی اشتباه می‌شوند بدون اینکه هشداری ببینید.',
        points: [
            'دسترسی به خاصیت ناموجود روی شیء undefined برمی‌گرداند و خطا نمی‌دهد؛ سپس ادامه کار با آن به TypeError منجر می‌شود.',
            'Number("abc") یا parseInt("abc") به جای خطا، NaN برمی‌گرداند و NaN در محاسبات پخش می‌شود.',
            'بلوک catch خالی یا finally با return، خطا را بی‌صدا می‌بلعد و ردیابی را سخت می‌کند.',
            'خطاهای Promise اگر await یا .catch() نداشته باشند به Unhandled Rejection تبدیل می‌شوند.',
            'برای جلوگیری از خطاهای خاموش، ورودی‌ها را اعتبارسنجی کنید و در catch خطا را لاگ کنید.'
        ],
        code: {
            caption: 'نمونه‌هایی از خطاهای بی‌صدا و راه مقابله',
            lang: 'javascript',
            source: `const user = { name: 'سارا' };

// خطای بی‌صدا: خاصیت ناموجود -> undefined
console.log(user.age); // undefined

// ادامه کار با undefined -> TypeError واقعی
try {
    console.log(user.age.toString());
} catch (error) {
    console.log('خطای واقعی:', error.name); // TypeError
}

// خطای خاموش در تبدیل عدد
const count = Number('ده');
console.log(count, Number.isNaN(count)); // NaN true

// catch خالی خطا را می‌بلعد
try {
    JSON.parse('{ نامعتبر }');
} catch (error) {
    // هیچ لاگی ثبت نمی‌شود
}

// راه درست: لاگ کردن و اعتبارسنجی
function toNumber(value) {
    const n = Number(value);
    if (Number.isNaN(n)) throw new RangeError('عدد معتبر نیست: ' + value);
    return n;
}
console.log(toNumber('42'));`
        },
        tip: 'گزینه Pause on Caught Exceptions در DevTools به شما کمک می‌کند خطاهایی را که در catch بلعیده می‌شوند پیدا کنید.'
    },
    {
        id: 'js-l113',
        num: '113',
        title: 'JavaScript Error Statements',
        group: 'JavaScript Errors',
        summary: 'دستورهای مدیریت خطا در JavaScript شامل throw، try، catch و finally است. کد مشکوک را در try می‌گذارید، خطا را در catch مدیریت می‌کنید و finally همیشه اجرا می‌شود؛ چه خطایی رخ دهد و چه نه. با throw نیز می‌توانید خودتان خطا پرتاب کنید.',
        points: [
            'try کدی را که ممکن است خطا بدهد اجرا می‌کند و catch خطای پرتاب‌شده را دریافت می‌کند.',
            'finally همیشه اجرا می‌شود؛ برای آزادسازی منابع یا بستن اتصال مناسب است.',
            'دستور throw هر مقداری را پرتاب می‌کند؛ بهتر است همیشه یک شیء از نوع Error پرتاب کنید.',
            'خطای پرتاب‌شده در try با throw، در اولین catch بالادست همان try گرفته می‌شود.',
            'می‌توانید catch را بیرون از try نادیده بگیرید (try/finally) یا دوباره خطا را throw کنید تا به لایه بالاتر برود.'
        ],
        code: {
            caption: 'ساختار try/catch/finally و throw',
            lang: 'javascript',
            source: `function divide(a, b) {
    if (b === 0) {
        throw new RangeError('تقسیم بر صفر مجاز نیست');
    }
    return a / b;
}

try {
    console.log(divide(10, 2)); // 5
    console.log(divide(10, 0)); // خطا پرتاب می‌شود
} catch (error) {
    console.log('گرفته شد:', error.message);
} finally {
    console.log('finally همیشه اجرا می‌شود');
}

// پرتاب خطای سفارشی با نام دلخواه
function validateAge(age) {
    if (typeof age !== 'number') {
        const err = new TypeError('سن باید عدد باشد');
        throw err;
    }
    return age >= 18;
}
console.log(validateAge(20));`
        },
        tip: 'مقدار پرتاب‌شده در throw حتماً یک نمونه Error باشد تا نام، پیام و Stack Trace درست داشته باشد.'
    },
    {
        id: 'js-l114',
        num: '114',
        title: 'JavaScript Error Object',
        group: 'JavaScript Errors',
        summary: 'اشیاء خطا در JavaScript نمونه‌ای از Error هستند و ویژگی‌های name، message و stack دارند. انواع داخلی خطا شامل Error، SyntaxError، ReferenceError، TypeError، RangeError، URIError و EvalError است که هر کدام برای موقعیت خاصی ساخته شده‌اند. می‌توانید با extends از Error زیرکلاس بسازید.',
        points: [
            'ویژگی name نوع خطا (مثل TypeError) و message توضیح آن را نگه می‌دارد و stack مسیر فراخوانی را نشان می‌دهد.',
            'TypeError بیشترین خطای رایج است؛ مثل صدا زدن متد روی undefined یا null.',
            'SyntaxError هنگام parse کد، URIError در decodeURIComponent نامعتبر و RangeError در خارج از بازه بودن مقدار رخ می‌دهد.',
            'new Error(message, { cause }) در ES2022 علت اصلی خطا را نگه می‌دارد.',
            'برای خطای دامنه، کلاس سفارشی با extends Error و تنظیم this.name بسازید.'
        ],
        table: {
            headers: ['نوع خطا', 'زمان رخ دادن', 'مثال'],
            rows: [
                ['Error', 'خطای عمومی پایه', 'throw new Error("خارج از محدوده")'],
                ['SyntaxError', 'کد نامعتبر هنگام تفسیر', 'JSON.parse("{")'],
                ['ReferenceError', 'استفاده از متغیر تعریف‌نشده', 'console.log(x)'],
                ['TypeError', 'عملیات روی نوع نامناسب', 'null.toString()'],
                ['RangeError', 'عدد خارج از محدوده مجاز', 'new Array(-1)'],
                ['URIError', 'کدگذاری یا رمزگشایی URI نامعتبر', 'decodeURIComponent("%")']
            ]
        },
        code: {
            caption: 'خواندن ویژگی‌های Error و ساخت خطای سفارشی',
            lang: 'javascript',
            source: `try {
    null.toString();
} catch (error) {
    console.log(error.name);    // TypeError
    console.log(error.message); // Cannot read properties of null
    console.log(error instanceof Error); // true
}

class ValidationError extends Error {
    constructor(field, message) {
        super(message);
        this.name = 'ValidationError';
        this.field = field;
    }
}

try {
    throw new ValidationError('email', 'ایمیل نامعتبر است');
} catch (error) {
    console.log(error.name, error.field, error.message);
}`
        },
        tip: 'در catch به جای error.message خام، نام و پیام را با هم لاگ کنید تا علت دقیق خطا مشخص شود.'
    },
    {
        id: 'js-l115',
        num: '115',
        title: 'JavaScript Debug Introduction',
        group: 'JavaScript Debugging',
        summary: 'دیباگ (اشکال‌زدایی) یعنی پیدا کردن و رفع خطاهای منطقی و اجرایی در کد. ابزار اصلی، DevTools مرورگر است که با کلید F12 باز می‌شود و شامل Console، Sources و پنل‌های دیگر است. با خواندن پیام خطا، بررسی مقادیر متغیرها و اجرای گام‌به‌گام کد می‌توانید ریشه مشکل را پیدا کنید.',
        points: [
            'پیام خطا در کنسول را کامل بخوانید؛ نام فایل و شماره خط در Stack Trace موجود است.',
            'پیش از حدس زدن، با console.log مقادیر واقعی متغیرها را در نقاط مختلف بررسی کنید.',
            'در DevTools تب Sources می‌توانید کد را گام‌به‌گام اجرا و مقادیر را در هر خط ببینید.',
            'خطاها را با try/catch مدیریت کنید تا پیام واضح‌تری ثبت شود.',
            'با نوشتن کد ساده و قابل تست و بررسی edge caseها، احتمال بروز باگ را کم کنید.'
        ],
        code: {
            caption: 'دیباگ ساده با لاگ کردن مقادیر و مدیریت خطا',
            lang: 'javascript',
            source: `function calculateDiscount(price, percent) {
    console.log('ورودی:', { price, percent });
    if (typeof price !== 'number' || typeof percent !== 'number') {
        throw new TypeError('ورودی باید عدد باشد');
    }
    const discount = price * percent / 100;
    console.log('تخفیف:', discount);
    return price - discount;
}

try {
    console.log(calculateDiscount(200, 15)); // 170
    console.log(calculateDiscount('200', 15)); // TypeError
} catch (error) {
    console.error('خطا در محاسبه:', error.message);
}`
        },
        tip: 'با F12 یا Ctrl+Shift+I وارد DevTools شوید؛ در تب Console هم می‌توانید کد JavaScript را مستقیم اجرا کنید.'
    },
    {
        id: 'js-l116',
        num: '116',
        title: 'JavaScript Debug Console',
        group: 'JavaScript Debugging',
        summary: 'کنسول (Console) ابزار اصلی چاپ اطلاعات و بررسی وضعیت برنامه است. متدهای console.log، warn، error و info پیام‌ها را با ظاهر متفاوت نشان می‌دهند و console.table، console.time و console.count ابزارهای پیشرفته‌تری برای بررسی داده‌ها و عملکرد هستند.',
        points: [
            'console.log برای خروجی عمومی و console.error/warn برای پیام‌های خطا و هشدار استفاده می‌شود.',
            'console.table آرایه‌ها و اشیاء را به صورت جدول خوانا نمایش می‌دهد.',
            'console.time و console.timeEnd مدت زمان اجرای یک بخش را اندازه می‌گیرند.',
            'console.count تعداد فراخوانی و console.group خروجی‌ها را در گروه‌های تودرتو جمع می‌کند.',
            'با console.dir می‌توان ساختار کامل یک شیء DOM را بدون HTML خلاصه دید.'
        ],
        code: {
            caption: 'استفاده از متدهای مختلف کنسول',
            lang: 'javascript',
            source: `const users = [
    { id: 1, name: 'سارا', role: 'admin' },
    { id: 2, name: 'علی', role: 'user' }
];

console.table(users);

console.group('بررسی کاربران');
console.log('تعداد:', users.length);
console.warn('کاربر بدون ایمیل');
console.error('خطای نمونه');
console.groupEnd();

console.time('حلقه');
let sum = 0;
for (let i = 0; i < 100000; i++) sum += i;
console.timeEnd('حلقه');

console.count('click'); // click: 1
console.count('click'); // click: 2`
        },
        tip: 'در کنسول Chrome DevTools می‌توانید با تابع copy() خروجی یک شیء بزرگ را به کلیپ‌بورد کپی کنید.'
    },
    {
        id: 'js-l117',
        num: '117',
        title: 'JavaScript Debug Breakpoints',
        group: 'JavaScript Debugging',
        summary: 'نقطه توقف (Breakpoint) جایی است که اجرای برنامه موقتاً متوقف می‌شود تا مقادیر متغیرها را بررسی کنید. در DevTools تب Sources روی شماره خط کلیک کنید تا Breakpoint بگذارید، یا در کد از دستور debugger استفاده کنید. با دکمه‌های Step Over، Step Into و Step Out اجرای کد را خط‌به‌خط جلو ببرید.',
        points: [
            'کلیک روی شماره خط در تب Sources یک Breakpoint معمولی می‌گذارد و اجرا قبل از آن خط متوقف می‌شود.',
            'دستور debugger در کد همان کار را انجام می‌دهد و وقتی DevTools باز باشد متوقف می‌شود.',
            'Conditional Breakpoint با کلیک راست روی شماره خط فقط وقتی شرط برقرار شود متوقف می‌شود.',
            'Step Over خط را رد می‌کند، Step Into وارد تابع می‌شود و Step Out از تابع بیرون می‌آید.',
            'در پنل Scope مقادیر متغیرهای محلی و سراسری و مقدار this را در لحظه توقف ببینید.'
        ],
        code: {
            caption: 'استفاده از دستور debugger در یک حلقه',
            lang: 'javascript',
            source: `function findTotal(prices) {
    let total = 0;
    for (const price of prices) {
        total += price;
        // در DevTools باز، اجرا اینجا متوقف می‌شود
        debugger;
    }
    return total;
}

const result = findTotal([10, 20, 30]);
console.log('جمع کل:', result); // 60`
        },
        tip: 'برای حذف Breakpointها در کد، قبل از انتشار دستور debugger را حذف کنید؛ در غیر این صورت ممکن است اجرای برنامهٔ کاربران متوقف شود.'
    },
    {
        id: 'js-l118',
        num: '118',
        title: 'JavaScript Debug Errors',
        group: 'JavaScript Debugging',
        summary: 'در دیباگ خطاها اول باید بفهمیم خطا از چه نوعی است و در کدام خط رخ داده است. Stack Trace در کنسول ترتیب فراخوانی‌ها را از محل خطا تا ابتدا نشان می‌دهد. گزینه‌های Pause on Exceptions در تب Sources اجرا را در لحظه خطا متوقف می‌کنند تا علت دقیق معلوم شود.',
        points: [
            'پیام خطا و Stack Trace کنسول را بخوانید؛ بالاترین خط در Stack محل واقعی خطا است.',
            'خطاهای TypeError اغلب از undefined یا null آمدن مقدار ناشی می‌شوند؛ مقدار را قبل از استفاده بررسی کنید.',
            'گزینه Pause on Exceptions در DevTools، هم روی خطای پرتاب‌شده و هم روی خطای مدیریت‌نشده اجرا را متوقف می‌کند.',
            'از breakpoint در line خطا یا شرطی استفاده کنید تا در لحظه وقوع مشکل کد را بررسی کنید.',
            'بعد از رفع خطا، با ورودی‌های مختلف و حالت‌های مرزی تست کنید تا دوباره بروز نکند.'
        ],
        code: {
            caption: 'پیدا کردن منبع خطا با try/catch و ساختار درست داده',
            lang: 'javascript',
            source: `function getCityName(user) {
    if (!user || !user.address) {
        throw new Error('اطلاعات آدرس کاربر ناقص است');
    }
    return user.address.city.trim();
}

const users = [
    { name: 'سارا', address: { city: 'تهران' } },
    { name: 'علی' }
];

for (const user of users) {
    try {
        console.log(user.name, '=>', getCityName(user));
    } catch (error) {
        console.error('خطا برای', user.name, '-', error.message);
    }
}`
        },
        tip: 'با کلیک روی پیام خطا در کنسول، DevTools مستقیم شما را به خط کد در تب Sources می‌برد.'
    },
    {
        id: 'js-l119',
        num: '119',
        title: 'JavaScript Debug Async',
        group: 'JavaScript Debugging',
        summary: 'دیباگ کدهای غیرهمزمان (Promise و async/await) کمی متفاوت است چون خطاها ممکن است در call stack جداگانه رخ دهند. DevTools گزینه Async Stack Traces را دارد که مسیر کامل فراخوانی‌های async را نشان می‌دهد و با await و try/catch می‌توانید خطاها را دقیقاً در همان‌جا بگیرید.',
        points: [
            'در async/await، خطای داخل await را با try/catch همان‌جا مدیریت کنید تا قابل ردیابی باشد.',
            'Promiseهای بدون catch به Unhandled Rejection تبدیل می‌شوند؛ از .catch() یا try/catch استفاده کنید.',
            'گزینه Async در پنل Call Stack تب Sources مسیر async تا لحظه خطا را نمایش می‌دهد.',
            'در DevTools تب Network را هم چک کنید؛ گاهی خطا از پاسخ ناموفق سرور آمده است.',
            'برای بررسی ترتیب اجرا، در نقاط مختلف async console.log با برچسب مناسب بگذارید.'
        ],
        code: {
            caption: 'مدیریت خطای async/await و Promise',
            lang: 'javascript',
            source: `function fetchUser(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (id > 0) resolve({ id, name: 'کاربر ' + id });
            else reject(new Error('شناسه نامعتبر'));
        }, 100);
    });
}

async function loadUser(id) {
    try {
        const user = await fetchUser(id);
        console.log('بارگذاری شد:', user.name);
        return user;
    } catch (error) {
        console.error('خطا در بارگذاری:', error.message);
        return null;
    }
}

loadUser(1);
loadUser(0);`
        },
        tip: 'شکست‌های Network را همیشه در تب Network دیباگ کنید؛ خطای CORS یا 404 در کد شبیه خطای عجیب async ظاهر می‌شود.'
    },
    {
        id: 'js-l120',
        num: '120',
        title: 'JavaScript Debug Reference',
        group: 'JavaScript Debugging',
        summary: 'این درس مرجع سریع ابزارها و متدهای پرکاربرد دیباگ در JavaScript و DevTools است. با دانستن این ابزارها می‌توانید سرعت پیدا کردن و رفع خطا را به شکل چشمگیری بالا ببرید.',
        points: [
            'کنسول برای چاپ و بررسی مقادیر، و تب Sources برای Breakpoint و اجرای گام‌به‌گام استفاده می‌شود.',
            'تب Network برای بررسی درخواست‌های شبکه و تب Performance برای پیدا کردن کندی‌ها مناسب است.',
            'دستور debugger در کد و گزینه‌های Pause on Exceptions کمک می‌کنند اجرا در لحظه درست متوقف شود.',
            'متدهای console.time، console.table و console.group از پرکاربردترین ابزارهای دیباگ هستند.',
            'با دیباگ کردن در مرورگرهای مختلف (Chrome، Firefox) سازگاری ابزارها را بررسی کنید.'
        ],
        table: {
            headers: ['ابزار', 'کاربرد', 'مسیر در DevTools'],
            rows: [
                ['console.log', 'چاپ مقدار و پیام', 'Console'],
                ['console.table', 'نمایش آرایه و شیء به صورت جدول', 'Console'],
                ['console.time', 'اندازه‌گیری زمان اجرا', 'Console'],
                ['debugger', 'توقف اجرا در کد', 'Sources'],
                ['Breakpoint', 'توقف در خط مشخص', 'Sources'],
                ['Pause on Exceptions', 'توقف در لحظه خطا', 'Sources'],
                ['Network', 'بررسی درخواست‌های HTTP', 'Network'],
                ['Performance', 'بررسی سرعت و رندر', 'Performance']
            ]
        },
        code: {
            caption: 'الگوی کامل دیباگ یک تابع',
            lang: 'javascript',
            source: `function average(numbers) {
    console.time('average');

    if (!Array.isArray(numbers) || numbers.length === 0) {
        throw new TypeError('ورودی باید آرایه غیرخالی باشد');
    }

    const total = numbers.reduce((sum, n) => sum + n, 0);
    console.log('جمع:', total);

    const result = total / numbers.length;
    console.timeEnd('average');
    return result;
}

try {
    console.log('میانگین:', average([12, 18, 24])); // 18
    average([]);
} catch (error) {
    console.error('خطای دیباگ:', error.name, '-', error.message);
}`
        },
        tip: 'در کنسول Chrome، آخرین مقدار برگشتی در متغیر $_ و آخرین شیء انتخاب‌شده در $0 ذخیره می‌شود.'
    },
    {
        id: 'js-l121',
        num: '121',
        title: 'JavaScript Style Guide',
        group: 'JavaScript Style Guide',
        summary: 'راهنمای سبک (Style Guide) مجموعه‌ای از قواعد نگارش کد است تا کدها یکدست، خوانا و قابل نگهداری بمانند. این قواعد شامل نام‌گذاری camelCase، فاصله‌گذاری، آکولادها، نقل‌قول‌ها و اندازه خط است. ابزارهایی مثل ESLint و Prettier این قواعد را به صورت خودکار اعمال می‌کنند.',
        points: [
            'نام متغیرها و تابع‌ها با camelCase و نام کلاس‌ها با PascalCase نوشته شود.',
            'برای رشته‌ها به طور یکدست از نقل‌قول تک یا دوتایی استفاده کنید؛ در کد پایدار معمولاً تک‌نقل‌قول.',
            'بعد از عملگرها فاصله بگذارید و از خطوط خالی برای جدا کردن بخش‌های منطقی استفاده کنید.',
            'برای متغیرهایی که تغییر نمی‌کنند از const و در غیر این صورت از let استفاده کنید؛ از var استفاده نکنید.',
            'اندازه خط را کوتاه و قابل خواندن نگه دارید (معمولاً حداکثر 80 تا 100 کاراکتر) و از ; در پایان دستورها استفاده کنید.'
        ],
        code: {
            caption: 'نمونه کد مطابق راهنمای سبک',
            lang: 'javascript',
            source: `// نام‌گذاری camelCase و اقدام به const
const maxItems = 10;

class ShoppingCart {
    constructor(owner) {
        this.owner = owner;
        this.items = [];
    }

    addItem(item) {
        if (this.items.length >= maxItems) {
            return false;
        }
        this.items.push(item);
        return true;
    }
}

const cart = new ShoppingCart('Sara');
cart.addItem('Book');
cart.addItem('Pen');
console.log(cart.items.length); // 2`
        },
        tip: 'اگر تیم شما قاعده خاصی ندارد، راهنمای سبک Airbnb یا استاندارد JavaScript را مبنا بگیرید و با ESLint خودکار اعمال کنید.'
    },
    {
        id: 'js-l122',
        num: '122',
        title: 'JavaScript Best Practices',
        group: 'JavaScript Style Guide',
        summary: 'بهترین روش‌ها مجموعه‌ای از عادت‌های کدنویسی‌اند که کد را امن‌تر، سریع‌تر و خواناتر می‌کنند. این اصول شامل استفاده از const و let، مقایسه با ===، پرهیز از متغیرهای سراسری، مدیریت خطا و نوشتن توابع کوچک و تک‌مسئولیتی است.',
        points: [
            'از === و !== به جای == و != استفاده کنید تا تبدیل نوع غیرمنتظره رخ ندهد.',
            'متغیرها را در کوچک‌ترین دامنه ممکن تعریف کنید و از متغیرهای سراسری بپرهیزید.',
            'از eval و کاربردهای خطرناک innerHTML با ورودی کاربر خودداری کنید.',
            'توابع کوچک با مسئولیت تک بنویسید و ورودی‌ها را در ابتدای تابع اعتبارسنجی کنید.',
            'خطاها را مدیریت و لاگ کنید و برای Promiseها همیشه catch یا try/catch داشته باشید.'
        ],
        code: {
            caption: 'مثال رعایت بهترین روش‌ها در یک تابع',
            lang: 'javascript',
            source: `'use strict';

function normalizeName(input) {
    if (typeof input !== 'string') {
        throw new TypeError('نام باید رشته باشد');
    }

    const trimmed = input.trim();
    if (!trimmed) {
        throw new RangeError('نام نمی‌تواند خالی باشد');
    }

    return trimmed
        .split(/\\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');
}

console.log(normalizeName('  sara  mohammadi ')); // Sara Mohammadi`
        },
        tip: 'با فعال کردن Strict Mode در ابتدای فایل، خطاهای رایج مثل استفاده از متغیر تعریف‌نشده زودتر آشکار می‌شوند.'
    },
    {
        id: 'js-l123',
        num: '123',
        title: 'JavaScript Mistakes',
        group: 'JavaScript Style Guide',
        summary: 'برخی اشتباهات رایج در JavaScript باعث رفتار غیرمنتظره کد می‌شوند. مقایسه با == به جای ===، رویداد onclick با تابع درست، اشتباه در تفکیک آرگومان‌ها، استفاده از var در حلقه‌ها و فراموش کردن return از نمونه‌های پرتکرار این اشتباهات هستند.',
        points: [
            'استفاده از == به جای === باعث تبدیل نوع خودکار و نتایج عجیب مثل 0 == "" می‌شود.',
            'ارسال تابع به رویداد: در addEventListener(\'click\', fn) فقط نام تابع را بدهید نه fn()؛ اما در صفت HTML درون‌خطی باید فراخوانی بنویسید: onclick="doSomething()".',
            'در switch حتماً از break استفاده کنید؛ فراموش آن باعث اجرای caseهای بعدی می‌شود.',
            'استفاده از var در حلقه با setTimeout باعث دیدن آخرین مقدار متغیر در همه callbackها می‌شود.',
            'فراموش کردن await یا نبود catch روی Promise منجر به خطای مدیریت‌نشده می‌شود.'
        ],
        code: {
            caption: 'چند اشتباه رایج و اصلاح آن‌ها',
            lang: 'javascript',
            source: `// اشتباه: مقایسه با ==
console.log(0 == '');   // true
console.log(0 === '');  // false (درست)

// اشتباه: var در حلقه با callback
for (var i = 1; i <= 3; i++) {
    setTimeout(() => console.log('var:', i), 0); // 4, 4, 4
}

// اصلاح: let دامنه بلوکی دارد
for (let j = 1; j <= 3; j++) {
    setTimeout(() => console.log('let:', j), 0); // 1, 2, 3
}

// اشتباه: فراموش کردن break در switch (بدون break، اجرا به case بعدی سرریز می‌شود)
function grade(score) {
    switch (true) {
        case score >= 90:
            result = 'A+';
            break;
        case score >= 75:
            result = 'A';
            break;
        default:
            result = 'B';
    }
    return result;
}
console.log(grade(95), grade(80), grade(60));`
        },
        tip: 'ابزار ESLint با قانون eqeqeq جلوی خطای == را می‌گیرد و بیشتر اشتباهات رایج را قبل از اجرا نشان می‌دهد.'
    },
    {
        id: 'js-l124',
        num: '124',
        title: 'JavaScript Performance',
        group: 'JavaScript Style Guide',
        summary: 'عملکرد خوب یعنی کد سریع و کم‌مصرف اجرا شود. در JavaScript با کاهش کارهای تکراری در حلقه‌ها، استفاده از DocumentFragment برای تغییر DOM، پرهیز از دسترسی مکرر به DOM، استفاده از let و const و انتخاب ساختار داده مناسب می‌توان سرعت برنامه را بهبود داد.',
        points: [
            'طول آرایه یا اندازه DOM را قبل از حلقه در متغیر نگه دارید تا در هر تکرار محاسبه نشود.',
            'برای افزودن چندین عنصر به DOM از DocumentFragment یا یکبار innerHTML استفاده کنید.',
            'از دسترسی مکرر به DOM در حلقه‌ها خودداری کنید چون هر تغییر وادار به Reflow می‌شود.',
            'در حلقه‌های حساس از break و continue استفاده کنید و محاسبات ثابت را بیرون از حلقه بیاورید.',
            'ساختار داده مناسب انتخاب کنید (Set و Map برای جست‌وجوی سریع‌تر) و مصرف حافظه بیهوده را کم کنید.'
        ],
        code: {
            caption: 'بهینه‌سازی حلقه و اندازه‌گیری زمان اجرا',
            lang: 'javascript',
            source: `const items = Array.from({ length: 100000 }, (_, i) => i * 2);

console.time('جمع');

// محاسبه طول فقط یک بار
let total = 0;
for (let i = 0, len = items.length; i < len; i++) {
    total += items[i];
}

console.timeEnd('جمع');
console.log('جمع:', total);

// جست‌وجوی سریع با Set به جای includes در آرایه بزرگ
const lookup = new Set(items);
console.time('جست‌وجو');
console.log(lookup.has(150000)); // true
console.timeEnd('جست‌وجو');`
        },
        tip: 'قبل از بهینه‌سازی، با console.time یا تب Performance DevTools محل واقعی کندی را پیدا کنید؛ بهینه‌سازی بدون اندازه‌گیری اغلب اتلاف وقت است.'
    },
    {
        id: 'js-l125',
        num: '125',
        title: 'JavaScript Alphabetic Reference',
        group: 'JavaScript Reference',
        summary: 'این درس مرجع الفبایی متدها و توابع پرکاربرد JavaScript است تا هنگام کدنویسی به سرعت کاربرد هر کدام را پیدا کنید. برای مرجع کامل‌تر همیشه به مستندات MDN مراجعه کنید.',
        points: [
            'متدهای آرایه شامل push، pop، slice، splice، map، filter و reduce هستند.',
            'متدهای رشته شامل slice، split، replace، includes، trim و padStart هستند.',
            'متدهای شیء و آرایه مثل Object.keys، Object.entries و Array.isArray بسیار پرکاربردند.',
            'توابع ریاضی مثل Math.max، Math.min، Math.round و Math.random برای محاسبات روزمره‌اند.',
            'JSON.parse و JSON.stringify برای تبدیل داده‌ها به رشته و برگشت استفاده می‌شوند.'
        ],
        table: {
            headers: ['متد', 'نقش', 'مثال'],
            rows: [
                ['Array.isArray', 'تشخیص آرایه بودن', 'Array.isArray([1, 2])'],
                ['map', 'تبدیل اعضای آرایه', '[1, 2].map(n => n * 2)'],
                ['filter', 'فیلتر اعضای آرایه', '[1, 2, 3].filter(n => n > 1)'],
                ['reduce', 'کاهش آرایه به یک مقدار', '[1, 2, 3].reduce((a, b) => a + b, 0)'],
                ['String.includes', 'بررسی وجود زیررشته', '"hello".includes("ell")'],
                ['String.replace', 'جایگزینی متن', '"a-b".replace("-", "_")'],
                ['Object.keys', 'گرفتن کلیدهای شیء', 'Object.keys({ a: 1 })'],
                ['Object.entries', 'جفت کلید و مقدار', 'Object.entries({ a: 1 })'],
                ['JSON.stringify', 'تبدیل شیء به JSON', 'JSON.stringify({ a: 1 })'],
                ['JSON.parse', 'تبدیل JSON به شیء', 'JSON.parse("{\\"a\\":1}")'],
                ['Math.round', 'رند کردن عدد', 'Math.round(4.6)'],
                ['Number.isNaN', 'بررسی NaN بودن', 'Number.isNaN(NaN)']
            ]
        },
        code: {
            caption: 'نمونه‌ای از متدهای پرکاربرد الفبایی',
            lang: 'javascript',
            source: `const numbers = [4, 1, 9, 3];

const doubled = numbers.map(n => n * 2);
const evens = numbers.filter(n => n % 2 === 0);
const sum = numbers.reduce((acc, n) => acc + n, 0);

console.log(doubled); // [8, 2, 18, 6]
console.log(evens);   // [4]
console.log(sum);     // 17

const text = '  JavaScript  ';
console.log(text.trim().toLowerCase()); // javascript

const obj = { a: 1, b: 2 };
console.log(Object.entries(obj)); // [['a', 1], ['b', 2]]

console.log(JSON.parse(JSON.stringify(obj))); // { a: 1, b: 2 }`
        },
        tip: 'در مرورگر با Ctrl+F در MDN نام متد را جست‌وجو کنید تا امضای دقیق و نمونه‌های بیشتر را ببینید.'
    },
    {
        id: 'js-l126',
        num: '126',
        title: 'JavaScript Statements',
        group: 'JavaScript Reference',
        summary: 'دستورها (Statements) ساختارهای کنترلی و اجرایی زبان JavaScript هستند. جدول زیر مهم‌ترین دستورهای زبان را با کاربردشان فهرست می‌کند.',
        points: [
            'دستورهای شرطی مثل if، else و switch تصمیم‌گیری می‌کنند.',
            'حلقه‌های for، while و do...while برای تکرار استفاده می‌شوند.',
            'دستورهای try/catch/finally مدیریت خطا و throw ایجاد خطا را بر عهده دارند.',
            'دستور function اعلان تابع و return خروج مقدار از تابع است.',
            'دستورهای break و continue جریان حلقه یا switch را کنترل می‌کنند.'
        ],
        table: {
            headers: ['دستور', 'کاربرد', 'مثال'],
            rows: [
                ['if / else', 'شرط‌های ساده', 'if (age >= 18) { ... }'],
                ['switch', 'شرط‌های چندحالته', 'switch (day) { case 1: ... }'],
                ['for', 'حلقه با شمارنده', 'for (let i = 0; i < 5; i++)'],
                ['for...of', 'پیمایش مقدارها', 'for (const x of arr)'],
                ['for...in', 'پیمایش کلیدها', 'for (const key in obj)'],
                ['while', 'حلقه با شرط', 'while (n > 0) { ... }'],
                ['do...while', 'حلقه با حداقل یک اجرا', 'do { ... } while (cond)'],
                ['try / catch / finally', 'مدیریت خطا', 'try { ... } catch (e) { ... }'],
                ['throw', 'ایجاد خطا', 'throw new Error("msg")'],
                ['function', 'اعلان تابع', 'function add(a, b) { return a + b; }'],
                ['class', 'تعریف کلاس', 'class User { ... }'],
                ['break / continue', 'کنترل حلقه', 'if (x === 0) break;']
            ]
        },
        code: {
            caption: 'ترکیب چند دستور در یک نمونه',
            lang: 'javascript',
            source: `function summarize(numbers) {
    let sum = 0;

    for (const n of numbers) {
        if (typeof n !== 'number') continue;
        sum += n;
    }

    let label;
    if (sum > 100) {
        label = 'بزرگ';
    } else if (sum > 50) {
        label = 'متوسط';
    } else {
        label = 'کوچک';
    }

    return { sum, label };
}

console.log(summarize([20, 'نامعتبر', 40, 50])); // { sum: 110, label: 'بزرگ' }`
        },
        tip: 'در for...in برای آرایه‌ها استفاده نکنید؛ for...of یا for معمولی امن‌تر و سریع‌تر است.'
    },
    {
        id: 'js-l127',
        num: '127',
        title: 'JavaScript Keywords',
        group: 'JavaScript Reference',
        summary: 'کلمات کلیدی (Keywords) واژه‌های رزروشده زبان هستند که معنای خاصی دارند و نمی‌توان از آن‌ها به عنوان نام متغیر استفاده کرد. جدول زیر مهم‌ترین کلمات کلیدی و کاربرد آن‌ها را نشان می‌دهد.',
        points: [
            'کلمات const، let و var برای اعلان متغیر استفاده می‌شوند.',
            'کلماتی مثل if، else، for، while و switch کنترل جریان برنامه را انجام می‌دهند.',
            'کلمات function، return و class برای ساخت تابع و کلاس به کار می‌روند.',
            'کلمات import و export برای ماژول‌ها و async/await برای عملیات غیرهمزمان هستند.',
            'استفاده از کلمات کاملاً رزروشده مثل class یا return به عنوان نام متغیر خطای SyntaxError می‌دهد.'
        ],
        table: {
            headers: ['کلمه کلیدی', 'نقش', 'دسته'],
            rows: [
                ['var / let / const', 'اعلان متغیر', 'اعلان'],
                ['function', 'تعریف تابع', 'تابع'],
                ['return', 'بازگرداندن مقدار', 'تابع'],
                ['if / else', 'شرط', 'کنترل جریان'],
                ['switch / case', 'شرط چندحالته', 'کنترل جریان'],
                ['for / while / do', 'حلقه', 'کنترل جریان'],
                ['break / continue', 'کنترل حلقه', 'کنترل جریان'],
                ['try / catch / finally', 'مدیریت خطا', 'خطا'],
                ['throw', 'پرتاب خطا', 'خطا'],
                ['class / extends', 'کلاس و ارث‌بری', 'شیءگرا'],
                ['new / this', 'ساخت نمونه و اشاره به شیء', 'شیءگرا'],
                ['async / await', 'عملیات غیرهمزمان (await فقط داخل async و ماژول رزروشده است)', 'غیرهمزمان'],
                ['import / export', 'ماژول', 'ماژول'],
                ['typeof / instanceof', 'بررسی نوع', 'عملگر'],
                ['delete / void', 'حذف خاصیت / مقدار تهی', 'عملگر'],
                ['true / false / null', 'مقادیر خاص (Literal)', 'مقدار']
            ]
        },
        code: {
            caption: 'استفاده درست از کلمات کلیدی و نام‌گذاری',
            lang: 'javascript',
            source: `// نام‌های رزروشده را به عنوان متغیر به کار نبرید
// let class = 5; // SyntaxError

const className = 'card';
let returnValue = 0;

function check(value) {
    if (value > 0) {
        return 'مثبت';
    } else if (value < 0) {
        return 'منفی';
    }
    return 'صفر';
}

for (let i = -1; i <= 1; i++) {
    console.log(i, check(i));
}

returnValue = check(5);
console.log(returnValue); // مثبت`
        },
        tip: 'کلماتی مثل undefined، NaN و Infinity کلمهٔ کلیدی نیستند؛ ویژگی‌های شیء سراسری‌اند و می‌توان آن‌ها را سایه کرد. await و yield هم فقط در زمینهٔ خاص (تابع async، generator) رزروشده می‌شوند.'
    },
    {
        id: 'js-l128',
        num: '128',
        title: 'JavaScript Operators',
        group: 'JavaScript Reference',
        summary: 'عملگرها (Operators) روی مقادیر عمل انجام می‌دهند و نتیجه تولید می‌کنند. JavaScript دسته‌های مختلفی از عملگرها دارد: حسابی، مقایسه‌ای، منطقی، انتسابی و بیتی. جدول زیر مهم‌ترین آن‌ها را نشان می‌دهد.',
        points: [
            'عملگرهای حسابی شامل +، -، *، /، % و ** هستند و ++ و -- افزایش و کاهش می‌دهند.',
            'عملگرهای مقایسه‌ای مثل ===، !==، >، < و >= نتیجه بولی برمی‌گردانند.',
            'عملگرهای منطقی &&، || و ! برای ترکیب شرط‌ها و عملگرهای ?? و ?. برای مقادیر null و undefined امن هستند.',
            'عملگر انتسابی = مقدار می‌دهد و +=، -=، *= و ... ترکیبی هستند.',
            'عملگر سه‌گانه (شرط ? مقدار1 : مقدار2) جای if کوتاه را می‌گیرد و typeof نوع را برمی‌گرداند.'
        ],
        table: {
            headers: ['دسته', 'عملگر', 'مثال'],
            rows: [
                ['حسابی', '+ - * / % **', '5 + 2 // 7'],
                ['افزایش/کاهش', '++ --', 'i++'],
                ['انتساب', '= += -= *= /=', 'x += 3'],
                ['مقایسه', '=== !== == != > < >= <=', 'a === b'],
                ['منطقی', '&& || !', 'isAdmin && isActive'],
                ['نهایی (Nullish)', '??', 'name ?? "مهمان"'],
                ['اختیاری', '?.', 'user?.address?.city'],
                ['سه‌گانه', '? :', 'age >= 18 ? "بزرگسال" : "کودک"'],
                ['نوع', 'typeof instanceof', 'typeof "سلام"'],
                ['بیتی', '& | ^ ~ << >>', 'a & b'],
                ['رشته‌ای/آرایه‌ای', '+ ...', '"a" + "b", [...arr]']
            ]
        },
        code: {
            caption: 'نمونه‌ای از عملگرهای پرکاربرد',
            lang: 'javascript',
            source: `console.log(5 + 2 * 3);   // 11
console.log(2 ** 10);      // 1024
console.log(10 % 3);       // 1
console.log('5' === 5);    // false
console.log('5' == 5);     // true

const user = { profile: { city: 'شیراز' } };
console.log(user?.profile?.city);   // شیراز
console.log(user?.address?.city);   // undefined

const input = null;
console.log(input ?? 'مقدار پیش‌فرض'); // مقدار پیش‌فرض

const age = 20;
const status = age >= 18 ? 'بزرگسال' : 'کودک';
console.log(status);

let count = 0;
count += 5;
count++;
console.log(count); // 6`
        },
        tip: 'برای مقایسه همیشه از === و !== استفاده کنید تا تبدیل نوع غیرمنتظره رخ ندهد.'
    },
    {
        id: 'js-l129',
        num: '129',
        title: 'JavaScript Precedence',
        group: 'JavaScript Reference',
        summary: 'اولویت عملگرها (Operator Precedence) مشخص می‌کند کدام عملگر اول اجرا شود. مثلاً ضرب قبل از جمع انجام می‌شود و پرانتز بالاترین اولویت را دارد. وقتی در اولویت شک دارید، از پرانتز استفاده کنید تا کد خواناتر شود.',
        points: [
            'گروه‌بندی با پرانتز ( ) بالاترین اولویت را دارد و همیشه اول اجرا می‌شود.',
            'عملگرهای عضو و فراخوانی مثل . [] () و new بالاترین اولویت را بعد از پرانتز دارند.',
            'عملگرهای تک‌عملوندی مثل !، typeof و ++ زودتر از عملگرهای دوطرفه اجرا می‌شوند.',
            'ضرب و تقسیم و باقیمانده بر جمع و تفریق اولویت دارند.',
            'عملگرهای مقایسه‌ای بالاتر از && و || قرار دارند؛ بالاتر از آن‌ها شیفت و عملگرهای بیتی (& ^ |) هستند و انتساب = تقریباً پایین‌ترین اولویت را دارد (فقط کاما پایین‌تر است).',
            '?? را نمی‌توان بدون پرانتز با && یا || ترکیب کرد (SyntaxError) و در -2 ** 2 هم باید پرانتز گذاشت: -(2 ** 2).'
        ],
        table: {
            headers: ['اولویت (از بالا)', 'عملگرها', 'جهت اجرا'],
            rows: [
                ['1', '( ) گروه‌بندی', 'چپ به راست'],
                ['2', '. [] () new', 'چپ به راست'],
                ['3', '++ -- ! typeof void delete', 'راست به چپ'],
                ['4', '** توان', 'راست به چپ'],
                ['5', '* / %', 'چپ به راست'],
                ['6', '+ -', 'چپ به راست'],
                ['7', '< <= > >= instanceof in', 'چپ به راست'],
                ['8', '== != === !==', 'چپ به راست'],
                ['9', '<< >> >>> شیفت', 'چپ به راست'],
                ['10', '&', 'چپ به راست'],
                ['11', '^', 'چپ به راست'],
                ['12', '|', 'چپ به راست'],
                ['13', '&&', 'چپ به راست'],
                ['14', '|| ??', 'چپ به راست'],
                ['15', '? : شرطی', 'راست به چپ'],
                ['16', '= += -= *= ...', 'راست به چپ'],
                ['17', ', کاما', 'چپ به راست']
            ]
        },
        code: {
            caption: 'تأثیر اولویت عملگرها در عمل',
            lang: 'javascript',
            source: `console.log(2 + 3 * 4);       // 14 (ضرب اول)
console.log((2 + 3) * 4);     // 20 (پرانتز اول)

console.log(10 - 4 - 3);      // 3 (چپ به راست)
console.log(2 ** 3 ** 2);     // 512 (راست به چپ: 2 ** 9)

console.log(1 + 2 === 3);     // true (جمع قبل از مقایسه)
console.log(!true || false);  // false

let x = 1;
x = x + 2 * 3;
console.log(x);                // 7

const result = 5 > 3 && 2 < 4 ? 'بله' : 'خیر';
console.log(result);           // بله`
        },
        tip: 'اگر برای خواننده کد ابهامی وجود دارد، پرانتز بگذارید؛ خوانایی مهم‌تر از کوتاه‌نویسی است.'
    }
);
