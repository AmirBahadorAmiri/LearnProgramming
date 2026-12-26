COURSE_LESSONS.push(
    {
        id: 'js-l48',
        num: '48',
        title: 'JavaScript Object Path',
        group: 'JavaScript Objects',
        summary: 'دسترسی به مقادیر داخل اشیاء و اشیاء تو در تو با «مسیر ویژگی» انجام می‌شود. نقطه برای نام‌های ثابت و کروشه برای کلیدهای پویا یا غیرمعمول به کار می‌رود و عملگرهای ?. و ?? مسیرهای ناموجود را امن می‌کنند.',
        points: [
            'نقطه‌نویسی مثل course.author.name فقط برای نام ویژگی‌هایی است که شناسه معتبر جاوااسکریپت هستند.',
            'کروشه‌نویسی مثل course[key] برای کلیدهای پویا، نام‌های دارای فاصله، کلیدهای عددی و کلیدهایی که با متغیر انتخاب می‌شوند ضروری است.',
            'در مسیرهای تو در تو اگر حلقه میانی undefined یا null باشد، دسترسی معمولی خطای TypeError می‌دهد.',
            'عملگر ?. در صورت undefined یا null بودن مقدار قبلی، undefined برمی‌گرداند و ارزیابی ادامه مسیر را متوقف می‌کند.',
            'ترکیب ?. با ?? مقدار پیش‌فرض امن می‌سازد، مثلاً course?.author?.email ?? مقدار پیش‌فرض.'
        ],
        code: {
            caption: 'خواندن مسیرهای تودرتو به‌صورت امن',
            lang: 'javascript',
            source: `const course = {
    title: 'JavaScript',
    author: { name: 'آرش', social: { github: 'arash' } },
    lessons: [
        { id: 1, title: 'مبانی' },
        { id: 2, title: 'اشیاء' }
    ]
};

console.log(course.author.social.github); // arash
console.log(course['lessons'][1].title); // اشیاء

const key = 'title';
console.log(course[key]); // JavaScript

console.log(course?.author?.email?.address); // undefined
console.log(course.missing?.name ?? 'بدون نام'); // بدون نام`
        },
        tip: 'برای دسترسی به مسیرهای عمیق که ممکن است بخشی از آن‌ها وجود نداشته باشد از ?. استفاده کنید، اما مراقب باشید: ?. فقط وجود مقدار را بررسی می‌کند و جلوی فراخوانی متد ناموجود را نمی‌گیرد مگر اینکه خود متد هم با ?. صدا زده شود.'
    },
    {
        id: 'js-l49',
        num: '49',
        title: 'JavaScript Object Introduction',
        group: 'JavaScript Objects',
        summary: 'شیء در جاوااسکریپت مجموعه‌ای از جفت‌های کلید و مقدار است و برای نگه‌داشتن داده‌های مرتبط و رفتارهای آن‌ها استفاده می‌شود. اشیاء از نوع ارجاعی هستند و با چند روش از جمله شیءنگار تحت‌اللفظی ساخته می‌شوند.',
        points: [
            'شیءنگار تحت‌اللفظی { key: value } ساده‌ترین و رایج‌ترین راه ساخت شیء است.',
            'هر ویژگی یک نام (کلید) و یک مقدار دارد و مقدار می‌تواند عدد، رشته، آرایه، شیء دیگر یا تابع باشد.',
            'اشیاء از نوع ارجاعی‌اند؛ کپی کردن متغیر فقط ارجاع را کپی می‌کند و تغییر از طریق یکی روی دیگری هم دیده می‌شود.',
            'ویژگی‌ها را می‌توان با نقطه یا کروشه خواند، اضافه کرد، تغییر داد یا با delete حذف کرد.',
            'تابعی که به‌عنوان مقدار یک ویژگی ذخیره شود «متد» نام دارد و معمولاً با this به ویژگی‌های همان شیء دسترسی می‌گیرد.'
        ],
        code: {
            caption: 'ساخت و کار با یک شیء دانشجو',
            lang: 'javascript',
            source: `const student = {
    name: 'سارا',
    age: 21,
    isActive: true,
    greet() {
        return 'سلام، ' + this.name;
    }
};

student.city = 'تهران';
delete student.isActive;

console.log(student.greet()); // سلام، سارا
console.log(Object.keys(student)); // ['name', 'age', 'greet', 'city']
console.log(typeof student); // object

const alias = student;
alias.age = 22;
console.log(student.age); // 22 (همان ارجاع)`
        }
    },
    {
        id: 'js-l50',
        num: '50',
        title: 'JavaScript Object Properties',
        group: 'JavaScript Objects',
        summary: 'ویژگی‌های شیء مانند متغیرهای همراه شیء هستند که با کلید شناسایی می‌شوند. خواندن، افزودن، تغییر، حذف و بررسی وجود ویژگی کارهای روزمره با اشیاء هستند.',
        points: [
            'برای خواندن و نوشتن ویژگی می‌توان از نقطه (car.brand) یا کروشه (car["brand"] یا car[key]) استفاده کرد.',
            'افزودن ویژگی جدید با assign به همان کلید انجام می‌شود و حذف آن با delete صورت می‌گیرد.',
            'حتی وقتی شیء با const تعریف شده باشد، ویژگی‌هایش قابل تغییر، اضافه یا حذف هستند؛ تنها خود متغیر دوباره مقداردهی نمی‌شود.',
            'عملگر in وجود کلید را در خود شیء و زنجیره prototype بررسی می‌کند، در حالی که Object.hasOwn فقط ویژگی‌های خود شیء را می‌سنجد.',
            'ترتیب پیمایش کلیدهای رشته‌ای معمولاً ترتیب اضافه شدن است، اما کلیدهای عددی اول و به‌ترتیب صعودی می‌آیند.'
        ],
        code: {
            caption: 'خواندن، افزودن، تغییر و حذف ویژگی',
            lang: 'javascript',
            source: `const car = {
    brand: 'Toyota',
    model: 'Corolla',
    year: 2022
};

console.log(car.brand); // Toyota
car.color = 'سفید';
car['mileage'] = 45000;
car.year = 2023;

console.log('model' in car); // true
console.log(Object.hasOwn(car, 'price')); // false

delete car.mileage;
console.log(car); // { brand: 'Toyota', model: 'Corolla', year: 2023, color: 'سفید' }`
        },
        table: {
            headers: ['عملیات', 'روش', 'نکته'],
            rows: [
                ['خواندن', 'obj.key یا obj[key]', 'کروشه کلید پویا را می‌پذیرد'],
                ['افزودن / تغییر', 'obj.key = value', 'کلید جدید ساخته یا مقدار عوض می‌شود'],
                ['حذف', 'delete obj.key', 'فقط ویژگی خود شیء حذف می‌شود'],
                ['بررسی وجود', "'key' in obj", 'زنجیره prototype را هم می‌گردد'],
                ['بررسی مالکیت', 'Object.hasOwn(obj, key)', 'فقط ویژگی‌های خود شیء']
            ]
        }
    },
    {
        id: 'js-l51',
        num: '51',
        title: 'JavaScript Object Methods',
        group: 'JavaScript Objects',
        summary: 'متد تابعی است که به‌عنوان ویژگی شیء ذخیره شده است و می‌تواند با this به داده‌های همان شیء دسترسی بگیرد. متدها عامل رفتار اشیاء هستند و می‌توانند شیء را تغییر دهند یا مقدار برگردانند.',
        points: [
            'متد را می‌توان با تابع ناشناس، تابع معمولی یا شکل کوتاه متد ()name نوشت؛ شکل کوتاه خواناتر است.',
            'وقتی متد به‌صورت obj.method() صدا زده شود، this داخل آن به همان شیء اشاره می‌کند.',
            'برای زنجیره‌ای کردن فراخوانی‌ها می‌توان از متدها this را برگرداند تا فراخوانی بعدی روی همان شیء انجام شود.',
            'متدها هم مثل سایر ویژگی‌ها قابل افزودن، جایگزینی و حذف هستند.',
            'اگر متد از شیء جدا و به‌تنهایی صدا زده شود، this دیگر به شیء اصلی اشاره نمی‌کند؛ این موضوع در بحث this بررسی می‌شود.'
        ],
        code: {
            caption: 'متدهای یک ماشین‌حساب ساده با فراخوانی زنجیره‌ای',
            lang: 'javascript',
            source: `const calculator = {
    value: 0,
    add(n) {
        this.value += n;
        return this;
    },
    subtract(n) {
        this.value -= n;
        return this;
    },
    reset() {
        this.value = 0;
        return this;
    }
};

calculator.add(10).add(5).subtract(3);
console.log(calculator.value); // 12

calculator.reset();
console.log(calculator.value); // 0

calculator.multiply = function (n) {
    this.value *= n;
    return this;
};

calculator.add(4).multiply(3);
console.log(calculator.value); // 12`
        },
        tip: 'برای زنجیره‌ای کردن متدها فقط زمانی return this کنید که می‌خواهید خروجی متد خود شیء باشد؛ اگر متد باید نتیجه محاسبه را برگرداند، برگرداندن this مناسب نیست.'
    },
    {
        id: 'js-l52',
        num: '52',
        title: 'JavaScript Object this',
        group: 'JavaScript Objects',
        summary: 'مقدار this به نحوه فراخوانی تابع بستگی دارد، نه به جایی که تابع نوشته شده است. در متد شیء، this به همان شیء اشاره می‌کند و ابزارهایی مثل bind، call و apply این مقدار را کنترل می‌کنند.',
        points: [
            'در فراخوانی متد به شکل obj.method()، مقدار this برابر خود obj است.',
            'در فراخوانی معمولی تابع در حالت strict مقدار this برابر undefined است و در حالت غیر strict به شیء جهانی اشاره می‌کند.',
            'تابع پیکانی this را از محدوده بیرونی خود می‌گیرد و با call، apply یا bind قابل تغییر نیست.',
            'متدهای call و apply تابع را با this مشخص اجرا می‌کنند؛ bind نسخه‌ای از تابع با this ثابت برمی‌گرداند.',
            'وقتی متد به‌عنوان callback جدا پاس داده می‌شود، this از دست می‌رود؛ یا آن را bind کنید یا از تابع پیکانی استفاده کنید.'
        ],
        code: {
            caption: 'تفاوت this در متد، تابع پیکانی و bind',
            lang: 'javascript',
            source: `'use strict';

const user = {
    name: 'مریم',
    greet() {
        console.log('سلام ' + this.name);
    },
    greetLater() {
        setTimeout(() => {
            console.log('بعداً: ' + this.name);
        }, 100);
    }
};

user.greet(); // سلام مریم

user.greet.call({ name: 'علی' }); // سلام علی

const bound = user.greet.bind({ name: 'زهرا' });
bound(); // سلام زهرا

const detached = user.greet;
// detached(); // TypeError: Cannot read properties of undefined (reading 'name')

user.greetLater(); // بعداً: مریم`
        }
    },
    {
        id: 'js-l53',
        num: '53',
        title: 'JavaScript Object Display',
        group: 'JavaScript Objects',
        summary: 'چاپ مستقیم شیء در کنسول ظاهر شیء را نشان می‌دهد اما تبدیل خودکار آن به رشته معمولاً نتیجه مفیدی نمی‌دهد. برای نمایش خوانا یا انتقال داده از JSON.stringify و متدهای Object استفاده می‌شود.',
        points: [
            'console.log(obj) خود شیء را برای بازبینی نشان می‌دهد، اما الحاق رشته‌ای مثل ‏"متن " + obj مقدار [object Object] می‌دهد.',
            'JSON.stringify(obj) شیء را به رشته JSON تبدیل می‌کند و برای نمایش، ذخیره‌سازی یا ارسال داده مناسب است.',
            'متدهای Object.keys، Object.values و Object.entries کلیدها، مقادیر و جفت‌های شیء را به‌صورت آرایه برمی‌گردانند.',
            'حلقه for...in روی کلیدهای قابل شمارش شیء و زنجیره prototype حرکت می‌کند؛ برای داده‌های خود شیء معمولاً Object.entries یا Object.keys مناسب‌تر است.',
            'توابع، undefined و مقادیر symbol در JSON.stringify نادیده گرفته می‌شوند و ارجاع‌های حلقه‌ای باعث خطا می‌شوند.'
        ],
        code: {
            caption: 'روش‌های مختلف نمایش یک شیء',
            lang: 'javascript',
            source: `const person = {
    name: 'حسن',
    age: 30,
    city: 'شیراز'
};

console.log(person);
console.log(String(person)); // [object Object]

console.log(JSON.stringify(person));
// {"name":"حسن","age":30,"city":"شیراز"}

console.log(Object.keys(person)); // ['name', 'age', 'city']
console.log(Object.values(person)); // ['حسن', 30, 'شیراز']
console.log(Object.entries(person)); // [['name', 'حسن'], ['age', 30], ['city', 'شیراز']]

for (const key in person) {
    console.log(key + ': ' + person[key]);
}`
        }
    },
    {
        id: 'js-l54',
        num: '54',
        title: 'JavaScript Object Constructors',
        group: 'JavaScript Objects',
        summary: 'تابع سازنده الگویی برای ساخت اشیاء هم‌نوع است؛ با new صدا زده می‌شود، this را به شیء جدید می‌بندد و آن شیء را برمی‌گرداند (مگر تابع سازنده خودش شیء دیگری return کند). متدها معمولاً روی prototype قرار می‌گیرند تا بین همه نمونه‌ها به اشتراک گذاشته شوند.',
        points: [
            'تابع سازنده با حرف بزرگ نام‌گذاری می‌شود تا با تابع معمولی اشتباه نشود.',
            'فراخوانی با new باعث می‌شود this به شیء خالی جدید اشاره کند و در پایان آن شیء برگردد.',
            'ویژگی‌ها و متدهای مشترک را روی FunctionName.prototype تعریف کنید تا در حافظه تکرار نشوند.',
            'عملگر instanceof بررسی می‌کند شیء از نمونه‌های یک سازنده است و ویژگی constructor به تابع سازنده اشاره دارد.',
            'سینتکس class در نسخه‌های جدید جاوااسکریپت پوشش خواناتری روی همان سازنده و prototype است.'
        ],
        code: {
            caption: 'ساخت اشیاء با تابع سازنده و prototype',
            lang: 'javascript',
            source: `function Course(title, hours) {
    this.title = title;
    this.hours = hours;
}

Course.prototype.describe = function () {
    return this.title + ' - ' + this.hours + ' ساعت';
};

Course.prototype.level = 'مقدماتی';

const js = new Course('JavaScript', 40);
const css = new Course('CSS', 20);

console.log(js.title); // JavaScript
console.log(js.describe()); // JavaScript - 40 ساعت
console.log(js.level); // مقدماتی
console.log(js instanceof Course); // true
console.log(js.constructor === Course); // true
console.log(js.describe === css.describe); // true (متد مشترک روی prototype)`
        },
        tip: 'اگر تابع سازنده را بدون new صدا بزنید، خود فراخوانی خطا نمی‌دهد؛ this در حالت strict برابر undefined و در حالت غیر strict برابر شیء جهانی می‌شود، بنابراین this.name = ... در حالت strict با TypeError شکست می‌خورد و در حالت غیر strict به‌طرز خطرناکی متغیر سراسری می‌سازد. برای جلوگیری از این اشتباه می‌توانید با شرط new.target بررسی کنید یا از class استفاده کنید که بدون new قطعاً TypeError می‌دهد.'
    },
    {
        id: 'js-l55',
        num: '55',
        title: 'JavaScript Scope',
        group: 'JavaScript Scope',
        summary: 'محدوده (Scope) تعیین می‌کند یک متغیر در کدام بخش کد قابل دسترسی است. جاوااسکریپت محدوده تابع، محدوده بلوکی برای let و const و زنجیره محدوده دارد.',
        points: [
            'متغیرهای اعلام‌شده بیرون از هر تابع و بلوک در محدوده جهانی قرار می‌گیرند و در همه جای اسکریپت قابل دسترسی‌اند.',
            'متغیرهای اعلام‌شده داخل یک تابع فقط در همان تابع و توابع درونی‌تر آن قابل دسترسی‌اند.',
            'let و const محدوده بلوکی دارند و داخل بلوک‌های if، for و آکولادهای مستقل دیده می‌شوند.',
            'توابع درونی به متغیرهای تابع‌های بیرونی دسترسی دارند؛ این زنجیره محدوده از درونی‌ترین به بیرونی‌ترین حل می‌شود.',
            'قواعد محدوده از محل نوشته شدن کد تبعیت می‌کند نه از محل فراخوانی تابع (محدوده واژگانی).'
        ],
        code: {
            caption: 'محدوده جهانی، تابعی و بلوکی',
            lang: 'javascript',
            source: `let globalName = 'جهانی';

function outer() {
    let outerName = 'بیرونی';

    function inner() {
        let innerName = 'درونی';
        console.log(innerName); // درونی
        console.log(outerName); // بیرونی
        console.log(globalName); // جهانی
    }

    inner();
    // console.log(innerName); // ReferenceError
}

outer();

if (true) {
    let blockName = 'بلوکی';
    console.log(blockName); // بلوکی
}
// console.log(blockName); // ReferenceError`
        }
    },
    {
        id: 'js-l56',
        num: '56',
        title: 'JavaScript Code Blocks',
        group: 'JavaScript Scope',
        summary: 'بلوک کد مجموعه‌ای از دستورات داخل آکولاد است که در if، for، while، try و بلوک‌های مستقل استفاده می‌شود. بلوک با let و const محدوده می‌سازد اما متغیرهای var از آن عبور می‌کنند.',
        points: [
            'بلوک گروهی از دستورات را کنار هم قرار می‌دهد و در جاهایی مثل بدنه if یا حلقه‌ها از چند دستور پشتیبانی می‌کند.',
            'متغیرهای let و const فقط در همان بلوک قابل دسترسی هستند و بعد از بسته شدن بلوک از بین می‌روند.',
            'متغیر var محدوده بلوکی ندارد و به نزدیک‌ترین تابع یا محدوده جهانی متصل می‌شود.',
            'استفاده از let در حلقه باعث می‌شود هر تکرار متغیر مستقل خود را داشته باشد و کال‌بک‌ها مقدار درست را ببینند.',
            'کلاس‌ها و اعلان‌های function داخل بلوک در هر دو حالت strict و غیر strict محدود به همان بلوک هستند.'
        ],
        code: {
            caption: 'اثر بلوک روی let، const و var',
            lang: 'javascript',
            source: `let result = 'بیرون';

{
    let result = 'داخل بلوک اول';
    console.log(result); // داخل بلوک اول
}

if (true) {
    let result = 'داخل if';
    console.log(result); // داخل if
}

for (let i = 0; i < 3; i++) {
    console.log(i); // 0 سپس 1 سپس 2
}
// console.log(i); // ReferenceError

console.log(result); // بیرون

{
    var leaked = 'با var از بلوک بیرون می‌آید';
}
console.log(leaked); // با var از بلوک بیرون می‌آید`
        }
    },
    {
        id: 'js-l57',
        num: '57',
        title: 'JavaScript Hoisting',
        group: 'JavaScript Scope',
        summary: 'بالا کشیده شدن (Hoisting) رفتار جاوااسکریپت در جابه‌جا کردن اعلان‌ها به بالای محدوده آن‌هاست. تابع‌های اعلانی کامل بالا می‌روند اما متغیرهای var فقط با مقدار undefined و let/const وارد ناحیه موقت مرگ (TDZ) می‌شوند.',
        points: [
            'اعلان تابع با function fully hoisted می‌شود و قبل از محل نوشته شدن قابل فراخوانی است.',
            'اعلان var بالا می‌رود اما مقداردهی آن سر جای خودش انجام می‌شود؛ بنابراین قبل از آن undefined است.',
            'برای let و const اعلان ثبت می‌شود ولی تا رسیدن اجرا به خط مقداردهی قابل دسترسی نیستند و دسترسی زودهنگام خطای ReferenceError می‌دهد (TDZ).',
            'class نیز مثل let/const در TDZ است و قبل از تعریف قابل استفاده نیست.',
            'تابع‌های پیکانی و function expressionها فقط مثل متغیر بالا می‌روند؛ قبل از مقداردهی فراخوانی‌شان خطا می‌دهد.',
            'Hoisting در توابع هم تکرار می‌شود و فقط تا بالای محدوده تابع یا بلوک مربوط پیش می‌رود.'
        ],
        code: {
            caption: 'رفتار hoisting برای var، function، let و function expression',
            lang: 'javascript',
            source: `console.log(hoistedVar); // undefined
var hoistedVar = 'مقدار';

console.log(sum(2, 3)); // 5
function sum(a, b) {
    return a + b;
}

// console.log(hoistedLet); // ReferenceError: Cannot access 'hoistedLet' before initialization
let hoistedLet = 'دیرتر مقداردهی می‌شود';
console.log(hoistedLet); // دیرتر مقداردهی می‌شود

// multiply(2, 3); // TypeError: multiply is not a function
var multiply = function (a, b) {
    return a * b;
};
console.log(multiply(2, 3)); // 6`
        },
        tip: 'Hoisting مجوزی برای تکیه بر متغیر قبل از تعریف نیست؛ برای کد خوانا همیشه متغیرها را قبل از استفاده تعریف کنید و برای توابع از اعلان function استفاده کنید.'
    },
    {
        id: 'js-l58',
        num: '58',
        title: 'JavaScript var / let / const',
        group: 'JavaScript Scope',
        summary: 'سه راه اعلام متغیر در جاوااسکریپت رفتار متفاوتی از نظر محدوده، اعلام دوباره و امکان تغییر مقدار دارند. let و const مدرن و بلوکی‌اند و var رفتار تابعی و قدیمی‌تری دارد.',
        points: [
            'var محدوده تابعی دارد، اعلام دوباره را می‌پذیرد و مقدار آن پیش از مقداردهی undefined است.',
            'let و const محدوده بلوکی دارند، اعلام دوباره در یک بلوک را ممنوع می‌کنند و قبل از مقداردهی در TDZ هستند.',
            'let برای متغیرهایی است که مقدارشان تغییر می‌کند و const برای مقداری که قرار نیست دوباره به نام آن ارجاع شود.',
            'const باید همان لحظه مقدار بگیرد، اما اگر مقدار آن شیء یا آرایه باشد محتوایش هنوز قابل تغییر است.',
            'به‌عنوان پیش‌فرض از const استفاده کنید و فقط در صورت نیاز به منطق تغییر از let بهره ببرید؛ از var در کد جدید پرهیز کنید.'
        ],
        table: {
            headers: ['ویژگی', 'var', 'let', 'const'],
            rows: [
                ['محدوده', 'تابع یا جهانی', 'بلوک', 'بلوک'],
                ['اعلام دوباره', 'مجاز', 'ممنوع', 'ممنوع'],
                ['تغییر مقدار', 'مجاز', 'مجاز', 'ممنوع'],
                ['مقدار اولیه', 'اختیاری', 'اختیاری', 'الزامی'],
                ['دسترسی پیش از اعلام', 'undefined', 'ReferenceError', 'ReferenceError']
            ]
        },
        code: {
            caption: 'تفاوت‌های عملی var، let و const',
            lang: 'javascript',
            source: `var oldValue = 1;
var oldValue = 2; // اعلام دوباره مجاز است

let count = 0;
count = 1; // تغییر مقدار مجاز است

const PI = 3.14;
// PI = 3.15; // TypeError

const user = { name: 'علی' };
user.name = 'رضا'; // محتوای شیء قابل تغییر است
// user = {}; // TypeError

{
    let count = 100;
    console.log(count); // 100
}
console.log(count); // 1`
        }
    },
    {
        id: 'js-l59',
        num: '59',
        title: 'JavaScript Strict Mode',
        group: 'JavaScript Scope',
        summary: 'حالت سخت‌گیرانه با دستور "use strict" فعال می‌شود و خطاهای خاموش جاوااسکریپت را به استثنا تبدیل می‌کند. این حالت کد را امن‌تر و بهینه‌تر می‌کند و از ایجاد تصادفی متغیرهای جهانی جلوگیری می‌کند.',
        points: [
            'دستور "use strict" در ابتدای فایل یا ابتدای تابع قرار می‌گیرد و فقط همان محدوده را سخت‌گیرانه می‌کند.',
            'در حالت strict تخصیص به متغیر اعلام‌نشده به‌جای ساختن متغیر جهانی خطای ReferenceError می‌دهد.',
            'مقدار this در فراخوانی معمولی تابع undefined است، نه شیء جهانی.',
            'نام‌های تکراری پارامتر، حذف متغیر و تعداد زیادی از الگوهای قدیمی ممنوع می‌شوند و خطا می‌دهند.',
            'تغییر ویژگی‌های غیرقابل‌نوشتن یا شیء منجمد در حالت strict به‌جای نادیده گرفته شدن، TypeError می‌دهد.',
            'ماژول‌های ES و بدنه کلاس‌ها به‌طور خودکار در حالت strict اجرا می‌شوند.'
        ],
        code: {
            caption: 'فعال‌سازی حالت strict و اثر آن',
            lang: 'javascript',
            source: `'use strict';

function greet() {
    // در حالت strict مقدار this برابر undefined است
    console.log(this);
}
greet(); // undefined

// تخصیص به متغیر اعلام‌نشده خطا می‌دهد
// undeclared = 10; // ReferenceError

const user = Object.freeze({ name: 'علی' });
// user.name = 'رضا'; // TypeError در حالت strict
console.log(user.name); // علی

// نام تکراری پارامتر در حالت strict مجاز نیست
// function sum(a, a) { return a; } // SyntaxError`
        },
        tip: 'حالت strict را در ابتدای فایل‌ها و ماژول‌ها فعال کنید تا اشتباهات رایج مثل متغیرهای ناخواسته جهانی و تخصیص بی‌اثر زودتر مشخص شوند.'
    },
    {
        id: 'js-l60',
        num: '60',
        title: 'JavaScript Dates',
        group: 'JavaScript Dates',
        summary: 'شیء Date تاریخ و زمان را بر اساس تعداد میلی‌ثانیه از مبدأ 1970-01-01 UTC نگه می‌دارد. می‌توان آن را از زمان فعلی، رشته، اجزای تاریخ یا میلی‌ثانیه ساخت و مقادیر آن را خواند یا تغییر داد.',
        points: [
            'new Date() تاریخ و زمان فعلی را در منطقه زمانی مرورگر برمی‌گرداند.',
            'new Date(year, monthIndex, day, hours, minutes, seconds, ms) اجزای تاریخ را می‌سازد؛ ماه از صفر شروع می‌شود.',
            'new Date("2026-01-15") یا سایر رشته‌های قابل تجزیه، تاریخ را از رشته می‌سازد.',
            'new Date(milliseconds) لحظه‌ای مشخص نسبت به 1970-01-01T00:00:00Z می‌سازد و Date.now() همان تعداد میلی‌ثانیه فعلی را می‌دهد.',
            'شیء Date تغییرپذیر است؛ متدهای set و get روی همان شیء کار می‌کنند و ماه‌ها همیشه از 0 (ژانویه) تا 11 (دسامبر) شماره‌گذاری می‌شوند.'
        ],
        code: {
            caption: 'راه‌های مختلف ساخت شیء Date',
            lang: 'javascript',
            source: `const now = new Date();
console.log(now); // تاریخ و زمان فعلی

const fromString = new Date('2026-01-15T10:30:00');
console.log(fromString.getFullYear()); // 2026
console.log(fromString.getMonth()); // 0 (ژانویه)
console.log(fromString.getDate()); // 15

const fromParts = new Date(2026, 0, 15, 10, 30);
console.log(fromParts.getMonth()); // 0
console.log(fromParts.getHours()); // 10

const fromTimestamp = new Date(1736937000000);
console.log(fromTimestamp instanceof Date); // true

console.log(typeof Date.now()); // number`
        },
        table: {
            headers: ['سازنده', 'معنا', 'نکته'],
            rows: [
                ['new Date()', 'زمان فعلی', 'بر اساس ساعت سیستم'],
                ['new Date(ms)', 'از مبدأ 1970 UTC', 'زمان دقیق و مستقل از رشته'],
                ['new Date(year, month, ...)', 'اجزای محلی', 'ماه از صفر شروع می‌شود'],
                ['new Date("ISO")', 'از رشته ISO', 'فقط تاریخ یا دارای Z: UTC؛ تاریخ و ساعت بدون Z: وقت محلی'],
                ['Date.now()', 'میلی‌ثانیه فعلی', 'بدون ساخت شیء']
            ]
        }
    },
    {
        id: 'js-l61',
        num: '61',
        title: 'JavaScript Date Formats',
        group: 'JavaScript Dates',
        summary: 'جاوااسکریپت چند قالب برای ورودی رشته‌ای تاریخ می‌شناسد، اما همه آن‌ها مستقل از مرورگر نیستند. قالب استاندارد ISO 8601 مطمئن‌ترین و قابل پیش‌بینی‌ترین گزینه است.',
        points: [
            'قالب ISO 8601 مانند YYYY-MM-DDTHH:mm:ss.sssZ است و مرورگرها آن را به‌طور استاندارد تجزیه می‌کنند.',
            'فقط تاریخ ISO بدون زمان مثل 2026-01-15 طبق استاندارد UTC تفسیر می‌شود اما رشته تاریخ+زمان بدون Z محلی تفسیر می‌شود.',
            'قالب‌های کوتاه مثل 01/15/2026 یا mm/dd/yyyy و قالب‌های متنی به پیاده‌سازی مرورگر و منطقه زمانی وابسته‌اند و باید با احتیاط استفاده شوند.',
            'toISOString برای خروجی استاندارد همیشه UTC است و toLocaleDateString تاریخ را به‌صورت محلی و قابل تنظیم با locale و گزینه‌ها نمایش می‌دهد.',
            'Date.parse رشته را به میلی‌ثانیه نسبت به مبدأ تبدیل می‌کند و در صورت نامعتبر بودن NaN برمی‌گرداند.'
        ],
        code: {
            caption: 'ISO، رشته متنی و نمایش محلی تاریخ',
            lang: 'javascript',
            source: `const iso = new Date('2026-01-15T10:30:00Z');
console.log(iso.toISOString()); // 2026-01-15T10:30:00.000Z

const dateOnly = new Date('2026-01-15');
console.log(dateOnly.toISOString()); // 2026-01-15T00:00:00.000Z

const longDate = new Date('January 15, 2026 10:30:00');
console.log(longDate.getFullYear()); // 2026

console.log(Date.parse('2026-01-15T10:30:00Z')); // میلی‌ثانیه نسبت به 1970
console.log(Date.parse('not a date')); // NaN

const local = new Date(2026, 0, 15, 10, 30);
console.log(local.toLocaleDateString('fa-IR')); // ۱۴۰۴/۱۰/۲۵
console.log(local.toLocaleTimeString('fa-IR')); // ۱۰:۳۰:۰۰`
        },
        tip: 'برای تبادل داده یا ذخیره‌سازی همیشه از ISO 8601 استفاده کنید و تجزیه رشته‌های آزاد را به ورودی کاربر محدود کنید؛ خروجی toLocaleDateString برای نمایش به کاربر مناسب است نه برای پردازش.'
    },
    {
        id: 'js-l62',
        num: '62',
        title: 'JavaScript Date Get',
        group: 'JavaScript Dates',
        summary: 'متدهای get برای خواندن اجزای تاریخ مانند سال، ماه، روز، ساعت و دقیقه استفاده می‌شوند. نسخه‌های محلی از ساعت سیستم پیروی می‌کنند و نسخه‌های UTC مستقیماً بر مبنای زمان جهانی هستند.',
        points: [
            'getFullYear سال چهاررقمی را برمی‌گرداند؛ getMonth عدد 0 تا 11 است و برای نمایش باید یک واحد به آن اضافه شود.',
            'getDate روز ماه (1 تا 31) است، در حالی که getDay روز هفته را می‌دهد: 0 یکشنبه (Sunday)، 1 دوشنبه ... تا 6 شنبه (Saturday).',
            'getHours، getMinutes، getSeconds و getMilliseconds اجزای زمان محلی را برمی‌گردانند.',
            'نسخه‌های UTC مثل getUTCFullYear، getUTCMonth و getUTCDate همان مقادیر را در زمان جهانی می‌دهند.',
            'getTime و valueOf میلی‌ثانیه از 1970-01-01 UTC را برمی‌گردانند و getTimezoneOffset اختلاف دقیقه‌ای منطقه زمانی با UTC را نشان می‌دهد.'
        ],
        code: {
            caption: 'خواندن اجزای تاریخ و زمان',
            lang: 'javascript',
            source: `const d = new Date(2026, 2, 21, 14, 45, 30);

console.log(d.getFullYear()); // 2026
console.log(d.getMonth()); // 2 (مارس)
console.log(d.getDate()); // 21
console.log(d.getDay()); // 6 (شنبه)
console.log(d.getHours()); // 14
console.log(d.getMinutes()); // 45
console.log(d.getSeconds()); // 30
console.log(d.getMilliseconds()); // 0

console.log(d.getTime()); // میلی‌ثانیه از 1970
console.log(d.getTimezoneOffset()); // اختلاف دقیقه‌ای با UTC
console.log(d.getUTCFullYear()); // 2026

const monthName = d.toLocaleString('fa-IR', { month: 'long' });
console.log(monthName); // فروردین (تقویم پیش‌فرض fa-IR شمسی است)`
        },
        tip: 'برای مقایسه یا محاسبه اختلاف بین دو تاریخ، به‌جای مقایسه اجزا از getTime یا تفریق مستقیم شیءهای Date استفاده کنید. getDay شماره روز هفته است و با getDate که روز ماه است اشتباه نشود.'
    },
    {
        id: 'js-l63',
        num: '63',
        title: 'JavaScript Date Set',
        group: 'JavaScript Dates',
        summary: 'متدهای set اجزای یک شیء Date را در محل خود تغییر می‌دهند و مقدار بازگشتی آن‌ها یک عدد (تعداد میلی‌ثانیه از 1970) است، نه خود شیء Date؛ پس قابل زنجیره‌کردن نیستند. اگر مقدار خارج از محدوده بدهید، تاریخ به‌طور خودکار سرریز می‌شود و به ماه یا سال بعد یا قبل می‌رود.',
        points: [
            'setFullYear(year, month, day) سال و در صورت نیاز ماه و روز را تغییر می‌دهد.',
            'setMonth(month, day) ماه (از صفر) و setDate(day) روز ماه را تنظیم می‌کند.',
            'setHours(hours, minutes, seconds, ms) زمان را تغییر می‌دهد و setMinutes و setSeconds اجزای کوچک‌تر را تنظیم می‌کنند.',
            'setTime(milliseconds) کل تاریخ را از مبدأ 1970 UTC مقداردهی می‌کند و نسخه‌های setUTC نیز همان کار را در UTC انجام می‌دهند.',
            'مقدارهای خارج از محدوده به‌صورت خودکار محاسبه می‌شوند؛ مثلاً تنظیم روز 32 به روز اول ماه بعد تبدیل می‌شود.',
            'متدهای set تاریخ را در محل خود تغییر می‌دهند؛ اگر به مقدار قبلی نیاز دارید اول از آن کپی بگیرید.'
        ],
        code: {
            caption: 'تغییر اجزای تاریخ با متدهای set و سرریز خودکار',
            lang: 'javascript',
            source: `const d = new Date(2026, 0, 15, 10, 30, 0);

d.setFullYear(2027);
d.setMonth(5); // ژوئن
d.setDate(20);
d.setHours(8, 15, 30, 0);

console.log(d.getFullYear()); // 2027
console.log(d.getMonth()); // 5
console.log(d.getDate()); // 20
console.log(d.getHours()); // 8
console.log(d.getMinutes()); // 15
console.log(d.getSeconds()); // 30

const rollover = new Date(2026, 0, 31);
rollover.setDate(rollover.getDate() + 1);
console.log(rollover.getMonth()); // 1 (فوریه)
console.log(rollover.getDate()); // 1

const stamp = new Date(0);
stamp.setTime(1000);
console.log(stamp.toISOString()); // 1970-01-01T00:00:01.000Z`
        }
    },
    {
        id: 'js-l64',
        num: '64',
        title: 'JavaScript Date Methods',
        group: 'JavaScript Dates',
        summary: 'علاوه بر get و set، متدهای تبدیل و مقایسه برای کار با تاریخ وجود دارند. این متدها تاریخ را به رشته، عدد یا JSON تبدیل می‌کنند و امکان محاسبه اختلاف و مقایسه دو تاریخ را می‌دهند.',
        points: [
            'toString، toDateString، toTimeString و toLocaleString نمایش‌های مختلفی از تاریخ و زمان می‌دهند.',
            'toISOString و toJSON خروجی استاندارد UTC به شکل ISO 8601 می‌دهند و toJSON در JSON.stringify برای تاریخ استفاده می‌شود.',
            'valueOf و getTime مقدار عددی میلی‌ثانیه‌ای هستند و تفریق دو تاریخ را ممکن می‌کنند.',
            'مقایسه با عملگرهای بزرگ‌تر و کوچک‌تر مستقیماً روی شیءهای Date کار می‌کند چون به عدد تبدیل می‌شوند.',
            'Date.now، Date.parse و Date.UTC متدهای ایستای Date هستند و بدون ساخت شیء مقدار عددی برمی‌گردانند.'
        ],
        code: {
            caption: 'محاسبه فاصله، مقایسه و تبدیل تاریخ',
            lang: 'javascript',
            source: `const start = new Date(2026, 0, 1);
const end = new Date(2026, 0, 31);

const days = (end - start) / (1000 * 60 * 60 * 24);
console.log(days); // 30

console.log(start < end); // true
console.log(start.valueOf() === start.getTime()); // true

console.log(start.toString()); // رشته کامل تاریخ
console.log(start.toISOString()); // خروجی ISO به وقت UTC
console.log(start.toJSON()); // همان خروجی toISOString

console.log(Date.UTC(2026, 0, 1)); // میلی‌ثانیه UTC
console.log(new Date(Date.UTC(2026, 0, 1)).getUTCFullYear()); // 2026
console.log(Date.now() > start.getTime()); // true`
        },
        extra: {
            caption: 'خروجی JSON یک تاریخ',
            lang: 'javascript',
            source: `const order = {
    title: 'دوره JavaScript',
    createdAt: new Date('2026-01-15T10:30:00Z')
};

console.log(JSON.stringify(order));
// {"title":"دوره JavaScript","createdAt":"2026-01-15T10:30:00.000Z"}`
        },
        tip: 'برای کار با تاریخ در پروژه‌های واقعی از کتابخانه‌هایی مانند date-fns، Luxon یا Temporal در آینده استفاده کنید؛ اما درک متدهای بومی Date برای خواندن کد و کارهای ساده ضروری است.'
    }
);
