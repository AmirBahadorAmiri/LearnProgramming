COURSE_LESSONS.push(
    {
        id: 'js-l16',
        num: '16',
        title: 'JavaScript If',
        group: 'JavaScript If Conditions',
        summary: 'دستور if برای اجرای شرطی کد به کار می‌رود؛ شرط داخل پرانتز ارزیابی می‌شود و اگر درست (true) باشد، بدنه داخل آکولادها اجرا می‌شود. این ساده‌ترین راه برای اینکه برنامه بر اساس یک تصمیم مسیر متفاوتی را انتخاب کند.',
        points: [
            'شرط داخل پرانتز ارزیابی می‌شود و اگر true یا truthy باشد، بلوک if اجرا می‌شود.',
            'اگر شرط false باشد، بدنه if نادیده گرفته می‌شود و اجرای برنامه از خط بعد ادامه می‌یابد.',
            'برای چند دستور حتماً از آکولاد {} استفاده کنید؛ نوشتن آکولاد برای تک‌دستور هم توصیه می‌شود تا خوانایی حفظ شود.',
            'عملگرهای مقایسه مثل ===، !==، > و < و عملگرهای منطقی && و || در ساخت شرط استفاده می‌شوند.',
            'مقدارهای falsy مثل 0، رشته خالی، null، undefined و NaN شرط را نادرست و سایر مقدارها آن را درست می‌کنند.'
        ],
        code: {
            caption: 'بررسی شرط با if',
            lang: 'javascript',
            source: `const age = 20;

if (age >= 18) {
    console.log('شما بزرگسال هستید.');
}

const score = 0;

if (score) {
    console.log('این خط اجرا نمی‌شود چون 0 falsy است.');
}

if (age >= 18 && score !== 0) {
    console.log('شرط ترکیبی درست نیست.');
}`
        },
        tip: 'برای مقایسه از === استفاده کنید؛ عملگر == نوع داده‌ها را تبدیل می‌کند و می‌تواند نتیجه غیرمنتظره مثل 0 == "0" بدهد.'
    },
    {
        id: 'js-l17',
        num: '17',
        title: 'JavaScript If Else',
        group: 'JavaScript If Conditions',
        summary: 'وقتی شرط if نادرست باشد، بلوک else اجرا می‌شود. با else if می‌توان چند شرط را به ترتیب بررسی کرد تا برنامه وقتی شرط اول برقرار نبود، شرط‌های بعدی را امتحان کند.',
        points: [
            'بلوک else فقط زمانی اجرا می‌شود که شرط if نادرست باشد.',
            'با else if می‌توانید شرط جدیدی را در صورت نادرست بودن شرط‌های قبلی بررسی کنید و چند else if را زنجیره کنید.',
            'شرط‌ها از بالا به پایین ارزیابی می‌شوند و فقط اولین شرط درست اجرا می‌شود و بقیه نادیده گرفته می‌شوند.',
            'else فقط یک بار در انتهای زنجیره می‌آید و شرط نمی‌گیرد.',
            'اگر شرط‌ها زیاد و پیچیده شوند، استفاده از switch یا جدول نگاشت خواناتر است.'
        ],
        code: {
            caption: 'زنجیره if / else if / else',
            lang: 'javascript',
            source: `const score = 16;

if (score >= 18) {
    console.log('عالی');
} else if (score >= 14) {
    console.log('خوب');
} else if (score >= 10) {
    console.log('متوسط');
} else {
    console.log('نیاز به تلاش بیشتر');
}

const isLoggedIn = false;

if (isLoggedIn) {
    console.log('به حساب خود خوش آمدید.');
} else {
    console.log('لطفاً ابتدا وارد شوید.');
}`
        },
        tip: 'ترتیب شرط‌ها مهم است؛ شرط‌های محدودتر و سخت‌گیرانه‌تر را اول بنویسید تا شرط‌های کلی‌تر آن‌ها را نپوشانند.'
    },
    {
        id: 'js-l18',
        num: '18',
        title: 'JavaScript Ternary',
        group: 'JavaScript If Conditions',
        summary: 'عملگر سه‌گانه یا Ternary با ساختار condition ? valueIfTrue : valueIfFalse راه کوتاه انتخاب بین دو مقدار است. این عملگر یک عبارت است و مقدار برمی‌گرداند، بنابراین برای انتساب مقدار یا استفاده داخل عبارت‌ها مناسب است.',
        points: [
            'ساختار آن condition ? valueIfTrue : valueIfFalse است؛ اول شرط، بعد مقدار درست و در پایان مقدار نادرست.',
            'اگر شرط truthy باشد مقدار اول و اگر falsy باشد مقدار دوم برگردانده می‌شود.',
            'چون سه‌تایی یک عبارت است، می‌توان آن را به متغیر نسبت داد یا داخل console.log و رشته‌ها استفاده کرد.',
            'برای منطق چندشاخه یا دارای عوارض جانبی، if/else خواناتر است و سه‌تایی تودرتو توصیه نمی‌شود.',
            'می‌توان از آن برای مقدار پیش‌فرض یا انتخاب سریع بین دو گزینه مثل متن یا عدد استفاده کرد.'
        ],
        code: {
            caption: 'انتخاب مقدار با عملگر سه‌گانه',
            lang: 'javascript',
            source: `const age = 20;
const status = age >= 18 ? 'بزرگسال' : 'کمتر از سن قانونی';
console.log(status);

const isMember = false;
const discount = isMember ? 20 : 0;
console.log('تخفیف: ' + discount + ' درصد');

const price = 85000;
const shipping = price > 100000 ? 0 : 15000;
console.log('هزینه ارسال: ' + shipping + ' تومان');`
        },
        tip: 'سه‌تایی را برای انتخاب یک مقدار ساده نگه دارید؛ اگر هر دو شاخه چند دستور دارند از if/else استفاده کنید.'
    },
    {
        id: 'js-l19',
        num: '19',
        title: 'JavaScript Switch',
        group: 'JavaScript If Conditions',
        summary: 'دستور switch مقدار یک عبارت را با چندین case مقایسه می‌کند و بخش منطبق را اجرا می‌کند. این ساختار جایگزین خوانا برای زنجیره‌های طولانی else if است، به‌خصوص وقتی روی یک مقدار مشخص چند حالت داریم.',
        points: [
            'switch مقدار عبارت را با مقایسه سختگیرانه === با هر case بررسی می‌کند.',
            'بعد از هر case از break استفاده کنید؛ بدون آن اجرا به caseهای بعدی سرریز می‌شود (fall-through).',
            'بخش default وقتی اجرا می‌شود که هیچ caseی مطابقت نداشته باشد و لازم نیست حتماً در انتها باشد.',
            'چند case می‌توانند یک بدنه مشترک داشته باشند؛ مثلاً چند روز هفته که نتیجه یکسان دارند.',
            'برای شرط‌های بازه‌ای، مقادیر محاسباتی یا عملگرهای منطقی، if/else مناسب‌تر از switch است.'
        ],
        table: {
            headers: ['بخش', 'نمایش', 'نقش'],
            rows: [
                ['switch', 'switch (value) { ... }', 'عبارت مورد مقایسه'],
                ['case', 'case "a":', 'یک مقدار ممکن'],
                ['break', 'break;', 'پایان اجرای switch'],
                ['default', 'default:', 'حالت پیش‌فرض']
            ]
        },
        code: {
            caption: 'انتخاب روز هفته با switch',
            lang: 'javascript',
            source: `const day = 'شنبه';

switch (day) {
    case 'شنبه':
        console.log('اول هفته کاری');
        break;
    case 'پنجشنبه':
        console.log('آخرین روز کاری');
        break;
    case 'جمعه':
        console.log('تعطیل');
        break;
    default:
        console.log('روز کاری معمولی');
}

const pixelRatio = 2;

switch (pixelRatio) {
    case 1:
        console.log('کیفیت معمولی');
        break;
    case 2:
        console.log('کیفیت بالا');
        break;
    default:
        console.log('نسبت پیکسل ناشناخته: ' + pixelRatio);
}`
        },
        tip: 'فراموش کردن break رایج‌ترین اشتباه در switch است؛ اگر عمداً fall-through می‌خواهید، با یک کامنت دلیلش را بنویسید.'
    },
    {
        id: 'js-l20',
        num: '20',
        title: 'JavaScript Booleans',
        group: 'JavaScript If Conditions',
        summary: 'Boolean نوع داده‌ای با دو مقدار true و false است که حاصل مقایسه‌ها و انتخاب‌های منطقی برنامه را نگه می‌دارد. چون شرط‌ها بر پایه boolean تصمیم می‌گیرند، شناختن مقدارهای truthy و falsy اهمیت زیادی دارد.',
        points: [
            'true و false با حروف کوچک نوشته می‌شوند و نتیجه عملگرهای مقایسه و منطقی مانند ===، >، && و || هستند.',
            'مقدارهای falsy عبارت‌اند از false، 0، -0، 0n، رشته خالی، null، undefined و NaN؛ بقیه مقدارها truthy هستند.',
            'رشته‌های غیرخالی مثل "0" و "false" و آرایه خالی [] هم truthy هستند و برای بررسی آرایه خالی باید length آن را چک کنید.',
            'کتابخانه Boolean(value) یا !!value هر مقداری را به boolean تبدیل می‌کند.',
            'عملگرهای && و || مقدار یکی از عملوندها را برمی‌گردانند نه لزوماً boolean؛ برای نتیجه قطعاً بولی از !! یا Boolean() استفاده کنید.'
        ],
        table: {
            headers: ['مقدار', 'نتیجه Boolean', 'توضیح'],
            rows: [
                ['true / false', 'true / false', 'مقادیر بولی'],
                ['0', 'false', 'صفر falsy است'],
                ['1', 'true', 'عدد غیرصفر truthy است'],
                ['""', 'false', 'رشته خالی falsy است'],
                ['"0"', 'true', 'رشته غیرخالی truthy است'],
                ['null / undefined', 'false', 'مقدارهای تهی'],
                ['NaN', 'false', 'عدد نامعتبر'],
                ['[] / {}', 'true', 'مرجع شیء همیشه truthy است']
            ]
        },
        code: {
            caption: 'کار با مقادیر boolean و تبدیل نوع',
            lang: 'javascript',
            source: `const isLoggedIn = true;
const hasPermission = false;

console.log(isLoggedIn && hasPermission); // false
console.log(isLoggedIn || hasPermission); // true
console.log(!hasPermission);              // true

console.log(Boolean(0));       // false
console.log(Boolean('0'));     // true
console.log(Boolean(''));      // false
console.log(Boolean(null));    // false
console.log(Boolean([]));      // true
console.log(!!'سلام');         // true

if (isLoggedIn) {
    console.log('خوش آمدید');
}`
        },
        tip: 'اگر وجود یک مقدار را بررسی می‌کنید و 0 یا رشته خالی می‌توانند مقدار معتبر باشند، به‌جای شرط ساده از بررسی صریح مثل value !== undefined استفاده کنید.'
    },
    {
        id: 'js-l21',
        num: '21',
        title: 'JavaScript Logical Operators',
        group: 'JavaScript If Conditions',
        summary: 'عملگرهای منطقی برای ترکیب شرط‌ها استفاده می‌شوند. && (و) وقتی true است که هر دو طرف true باشند، || (یا) وقتی true است که حداقل یک طرف true باشد و ! (نه) مقدار بولی را برعکس می‌کند.',
        points: [
            'عملگر && در صورت true بودن همه عملوندها true برمی‌گرداند.',
            'عملگر || در صورت true بودن حداقل یک عملوند true برمی‌گرداند.',
            'عملگر ! مقدار را به بولی تبدیل و برعکس می‌کند.',
            'عملگرهای && و || مقدار آخرین عملوند ارزیابی‌شده را برمی‌گردانند و ارزیابی کوتاه‌مدت دارند.',
            'عملگر ?? فقط وقتی مقدار سمت راست را برمی‌گرداند که سمت چپ null یا undefined باشد.'
        ],
        table: {
            headers: ['A', 'B', 'A && B', 'A || B', '!A'],
            rows: [
                ['true', 'true', 'true', 'true', 'false'],
                ['true', 'false', 'false', 'true', 'false'],
                ['false', 'true', 'false', 'true', 'true'],
                ['false', 'false', 'false', 'false', 'true']
            ]
        },
        code: {
            caption: 'کار با عملگرهای منطقی',
            lang: 'javascript',
            source: `let age = 20;
let hasTicket = true;

console.log(age >= 18 && hasTicket); // true
console.log(age < 18 || hasTicket);  // true
console.log(!hasTicket);             // false

const input = '';
const displayName = input || 'کاربر مهمان';
console.log(displayName); // کاربر مهمان

const value = 0;
console.log(value ?? 'مقدار پیش‌فرض'); // 0`
        }
    },
    {
        id: 'js-l22',
        num: '22',
        title: 'JavaScript Loops',
        group: 'JavaScript Loops',
        summary: 'حلقه‌ها به برنامه اجازه می‌دهند یک بلوک کد را چند بار تکرار کند؛ یا تا زمانی که شرطی برقرار است یا روی آیتم‌های یک مجموعه پیمایش انجام شود. استفاده درست از حلقه‌ها باعث حذف کدهای تکراری و پردازش داده‌های پویا می‌شود.',
        points: [
            'حلقه‌ها تکرار کد را حذف می‌کنند و برای پردازش آرایه‌ها، شمارش‌ها و پیمایش داده‌ها ضروری‌اند.',
            'جاوااسکریپت چند نوع حلقه دارد: for، while، do...while، for...of و for...in که هر کدام کاربرد خاص خودشان را دارند.',
            'هر حلقه معمولاً سه بخش دارد: مقداردهی اولیه، شرط ادامه و به‌روزرسانی؛ در while این بخش‌ها جدا نوشته می‌شوند.',
            'شرط حلقه در هر تکرار ارزیابی می‌شود؛ اگر شرط هرگز false نشود حلقه بی‌پایان شکل می‌گیرد و مرورگر قفل می‌کند.',
            'برای پیمایش مقادیر آرایه‌ها for...of و برای پیمایش کلیدهای یک شیء for...in مناسب‌تر است.'
        ],
        table: {
            headers: ['نوع حلقه', 'کاربرد', 'نمونه'],
            rows: [
                ['for', 'تکرار با شمارنده', 'for (let i = 0; i < 3; i++)'],
                ['while', 'تکرار تا برقراری شرط', 'while (count < 5)'],
                ['do...while', 'حداقل یک بار اجرا', 'do { ... } while (cond);'],
                ['for...of', 'پیمایش مقادیر', 'for (const item of list)'],
                ['for...in', 'پیمایش کلیدهای شیء', 'for (const key in obj)']
            ]
        },
        code: {
            caption: 'دو نمونه ساده از حلقه',
            lang: 'javascript',
            source: `for (let i = 1; i <= 3; i++) {
    console.log('تکرار شماره ' + i);
}

const fruits = ['سیب', 'موز', 'انار'];

for (const fruit of fruits) {
    console.log('میوه: ' + fruit);
}

let countdown = 3;

while (countdown > 0) {
    console.log('شمارش معکوس: ' + countdown);
    countdown--;
}`
        },
        tip: 'قبل از نوشتن حلقه از خودتان بپرسید آیا متد آماده‌ای مثل map یا forEach کار را خواناتر انجام نمی‌دهد؛ برای پیمایش ساده، for...of تقریباً همیشه امن‌ترین انتخاب است.'
    },
    {
        id: 'js-l23',
        num: '23',
        title: 'JavaScript For Loop',
        group: 'JavaScript Loops',
        summary: 'حلقه for رایج‌ترین حلقه برای تکرار با شمارنده است. ساختار آن از سه بخش مقداردهی اولیه، شرط ادامه و به‌روزرسانی تشکیل شده که در یک خط کنار هم نوشته می‌شوند و کنترل کامل تعداد تکرارها را به برنامه‌نویس می‌دهند.',
        points: [
            'بخش مقداردهی اولیه فقط یک بار قبل از شروع حلقه اجرا می‌شود؛ معمولاً شمارنده با let تعریف می‌شود.',
            'شرط قبل از هر تکرار ارزیابی می‌شود و تا وقتی true باشد بدنه حلقه اجرا می‌شود.',
            'بخش به‌روزرسانی بعد از هر تکرار اجرا می‌شود و معمولاً شمارنده را با i++ یا i-- تغییر می‌دهد.',
            'هر سه بخش اختیاری‌اند؛ نوشتن for (;;) حلقه بی‌پایان می‌سازد و باید با break متوقف شود.',
            'برای پیمایش آرایه با اندیس از for استفاده کنید؛ برای مقادیر بدون نیاز به اندیس for...of خواناتر است.'
        ],
        table: {
            headers: ['بخش', 'نمونه', 'زمان اجرا'],
            rows: [
                ['مقداردهی', 'let i = 0', 'یک بار قبل از شروع'],
                ['شرط', 'i < 5', 'قبل از هر تکرار'],
                ['بدنه', 'console.log(i)', 'در هر تکرار'],
                ['به‌روزرسانی', 'i++', 'بعد از هر تکرار']
            ]
        },
        code: {
            caption: 'شمردن و پیمایش آرایه با حلقه for',
            lang: 'javascript',
            source: `for (let i = 1; i <= 5; i++) {
    console.log('عدد: ' + i);
}

const names = ['علی', 'مریم', 'رضا'];

for (let i = 0; i < names.length; i++) {
    console.log((i + 1) + '. ' + names[i]);
}

for (let i = 10; i > 0; i -= 2) {
    console.log('شمارش معکوس: ' + i);
}`
        },
        tip: 'اگر داخل حلقه تابعی تعریف می‌کنید یا مقدار شمارنده را بعداً لازم دارید، همیشه از let استفاده کنید؛ var باعث اشتراک شمارنده بین تکرارها و باگ‌های عجیب می‌شود.'
    },
    {
        id: 'js-l24',
        num: '24',
        title: 'JavaScript While Loop',
        group: 'JavaScript Loops',
        summary: 'حلقه while تا زمانی که شرطش true باشد کد را تکرار می‌کند. این حلقه وقتی مناسب است که تعداد تکرارها از قبل مشخص نیست و ادامه کار به یک شرط پویا وابسته است.',
        points: [
            'شرط while قبل از هر تکرار ارزیابی می‌شود؛ اگر از همان ابتدا false باشد بدنه حتی یک بار اجرا نمی‌شود.',
            'باید داخل بدنه چیزی تغییر کند تا شرط روزی false شود؛ در غیر این صورت حلقه بی‌پایان می‌شود.',
            'حلقه do...while شرط را بعد از بدنه بررسی می‌کند، بنابراین بدنه آن حداقل یک بار اجرا می‌شود.',
            'برای پیمایش آرایه‌ها معمولاً for خواناتر است، اما while برای شرایط پویا مثل خواندن ورودی تا مقدار مشخص کاربردی‌تر است.',
            'مقدار متغیر شرط را همیشه قبل از حلقه مقداردهی کنید تا شرط اولیه قابل پیش‌بینی باشد.'
        ],
        code: {
            caption: 'حلقه while و do...while',
            lang: 'javascript',
            source: `let count = 1;

while (count <= 4) {
    console.log('شمارش: ' + count);
    count++;
}

let input = '';

while (input !== 'خروج') {
    input = 'خروج';
    console.log('در حال خواندن ورودی...');
}

let number = 0;

do {
    console.log('این خط حداقل یک بار اجرا می‌شود.');
    number++;
} while (number < 1);

console.log('پایان شمارش: ' + number);`
        },
        tip: 'اگر در while از continue استفاده می‌کنید، مطمئن شوید به‌روزرسانی متغیر شرط قبل از continue انجام شده باشد؛ وگرنه حلقه هرگز پایان نمی‌یابد.'
    },
    {
        id: 'js-l25',
        num: '25',
        title: 'JavaScript Break',
        group: 'JavaScript Loops',
        summary: 'دستور break اجرای حلقه یا switch را فوراً متوقف می‌کند و برنامه را به خط بعد از آن منتقل می‌کند. این دستور وقتی مفید است که به نتیجه دلخواه رسیده‌اید و ادامه تکرارها بی‌فایده یا حتی اشتباه است.',
        points: [
            'break حلقه یا switch جاری را به طور کامل ترک می‌کند و اجرا از خط بعد از آن ادامه می‌یابد.',
            'در حلقه‌ها وقتی شرط داخلی برقرار شد، break از ادامه تکرارهای غیرضروری جلوگیری می‌کند.',
            'در switch بدون break، اجرا به caseهای بعدی سرریز می‌شود (fall-through).',
            'در حلقه‌های تودرتو break فقط از داخلی‌ترین حلقه خارج می‌شود؛ برای خروج از حلقه بیرونی از label استفاده کنید.',
            'استفاده زیاد از break می‌تواند خوانایی را کم کند؛ گاهی معکوس کردن شرط حلقه راه تمیزتری است.'
        ],
        code: {
            caption: 'توقف حلقه با break و خروج از حلقه تودرتو با label',
            lang: 'javascript',
            source: `const numbers = [4, 8, 15, 16, 23, 42];

for (const n of numbers) {
    if (n > 10) {
        console.log('اولین عدد بزرگ‌تر از 10: ' + n);
        break;
    }
}

outer: for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        if (i * j === 6) {
            console.log('پیدا شد: ' + i + ' × ' + j);
            break outer;
        }
    }
}

let index = 0;

while (index < 10) {
    if (index === 3) break;
    console.log('index: ' + index);
    index++;
}`
        },
        tip: 'برچسب (label) را فقط در حلقه‌های تودرتو و در صورت نیاز واقعی به کار ببرید؛ اگر حلقه تودرتو را به یک تابع منتقل کنید، return معمولاً جایگزین تمیزتری است.'
    },
    {
        id: 'js-l26',
        num: '26',
        title: 'JavaScript Continue',
        group: 'JavaScript Loops',
        summary: 'دستور continue تکرار فعلی حلقه را نادیده می‌گیرد و حلقه را به سراغ تکرار بعدی می‌برد، بدون اینکه از حلقه خارج شود. این دستور برای رد کردن موارد نامعتبر یا ناخواسته هنگام پیمایش بسیار مفید است.',
        points: [
            'continue بقیه بدنه حلقه در تکرار جاری را رد می‌کند و اجرای حلقه از تکرار بعدی ادامه می‌یابد.',
            'در حلقه for بعد از continue بخش به‌روزرسانی مثل i++ همچنان اجرا می‌شود و شمارنده جلو می‌رود.',
            'در while و do...while باید قبل از continue متغیر شرط را به‌روزرسانی کنید، وگرنه حلقه بی‌پایان می‌شود.',
            'continue برای رد کردن مقدارهای خالی، نامعتبر یا مواردی که نباید پردازش شوند کاربرد دارد.',
            'برخلاف break، دستور continue حلقه را ترک نمی‌کند؛ فقط از یک تکرار می‌گذرد.'
        ],
        code: {
            caption: 'رد کردن تکرارهای نامعتبر با continue',
            lang: 'javascript',
            source: `for (let i = 1; i <= 10; i++) {
    if (i % 2 === 1) {
        continue;
    }
    console.log('عدد زوج: ' + i);
}

const items = ['کتاب', '', 'مداد', null, 'دفتر'];

for (const item of items) {
    if (!item) {
        continue;
    }
    console.log('آیتم: ' + item);
}

let total = 0;
const values = [10, -5, 20, -3, 30];

for (const value of values) {
    if (value < 0) continue;
    total += value;
}

console.log('مجموع مقادیر مثبت: ' + total);`
        },
        tip: 'اگر شرط skip بخش زیادی از بدنه را دربر می‌گیرد، گاهی معکوس کردن شرط با if و حذف continue خواناتر می‌شود.'
    },
    {
        id: 'js-l27',
        num: '27',
        title: 'JavaScript Control Flow',
        group: 'JavaScript Loops',
        summary: 'کنترل جریان به ترتیب و مسیری اشاره دارد که دستورهای برنامه در آن اجرا می‌شوند. ساختارهایی مثل شرط‌ها، حلقه‌ها و دستورهای پرش مثل break و continue مسیر اجرای کد را تعیین می‌کنند و پایه منطق برنامه‌نویسی هستند.',
        points: [
            'کنترل جریان سه حالت اصلی دارد: ترتیبی (اجرای خط به خط)، شرطی (if، else، switch) و تکرار (for، while).',
            'دستورهای شرطی بر اساس مقدار boolean مسیر اجرا را انتخاب می‌کنند و عملگرهای مقایسه و منطقی شرط‌ها را می‌سازند.',
            'حلقه‌ها مسیر اجرا را به عقب برمی‌گردانند تا شرطی برقرار بماند؛ break و continue جریان درون حلقه را تغییر می‌دهند.',
            'بلوک‌های {} دامنه متغیرهای let و const را مشخص می‌کنند و متغیر هم‌نام در بلوک دیگر روی متغیر بیرونی اثر نمی‌گذارد.',
            'توابع با return و مدیریت خطا با throw/catch و کارهای غیرهمزمان با Promise نیز جریان اجرای برنامه را کنترل می‌کنند.'
        ],
        table: {
            headers: ['ساختار', 'نوع کنترل جریان', 'کاربرد'],
            rows: [
                ['if / else', 'شرطی', 'انتخاب بین دو یا چند مسیر'],
                ['switch', 'شرطی چندحالته', 'انتخاب بر اساس یک مقدار مشخص'],
                ['for / while', 'تکرار', 'اجرای مکرر یک بلوک کد'],
                ['break / continue', 'پرش', 'توقف یا رد کردن تکرار حلقه'],
                ['return / throw', 'خروج و خطا', 'پایان تابع یا انتقال خطا']
            ]
        },
        code: {
            caption: 'ترکیب شرط و حلقه در یک تابع',
            lang: 'javascript',
            source: `function checkScore(score) {
    if (score < 0 || score > 100) {
        console.log('نمره نامعتبر است: ' + score);
        return;
    }

    if (score >= 50) {
        console.log('نمره ' + score + ': قبول');
    } else {
        console.log('نمره ' + score + ': مردود');
    }
}

const scores = [80, 45, 120, 67];

for (const score of scores) {
    checkScore(score);
}

let passCount = 0;

for (const score of scores) {
    if (score < 0 || score > 100) continue;
    if (score >= 50) passCount++;
}

console.log('تعداد قبولی‌های معتبر: ' + passCount);`
        },
        tip: 'وقتی برنامه رفتار غیرمنتظره‌ای دارد، مسیر اجرا را با console.log یا DevTools دنبال کنید تا ببینید کدام شرط یا حلقه جریان برنامه را تغییر داده است.'
    }
);
