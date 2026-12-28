COURSE_LESSONS.push(
    {
        id: 'js-l215',
        num: '215',
        title: 'Advanced Function Definitions',
        group: 'Advanced JavaScript Functions',
        summary: 'توابع پیشرفته را می‌توان با امکانات مدرن JavaScript انعطاف‌پذیرتر نوشت: مقدار پیش‌فرض پارامترها، پارامتر rest، تخریب پارامترها، توابع async و generator. این امکانات تعریف توابع را کوتاه‌تر و خواناتر می‌کنند و پایهٔ کدهای غیرهمزمان و تکرارشونده هستند.',
        points: [
            'مقدار پیش‌فرض پارامتر با = تعیین می‌شود و فقط زمانی اعمال می‌شود که آرگومان undefined باشد؛ null مقدار پیش‌فرض را فعال نمی‌کند.',
            'پارامتر rest با ...args باقی آرگومان‌ها را به‌صورت آرایه می‌گیرد و باید آخرین پارامتر باشد.',
            'تخریب پارامترها اجازه می‌دهد مقادیر شیء یا آرایه را مستقیم در امضای تابع بگیرید: function f({ name, age = 0 }) {}.',
            'تابع async همیشه Promise برمی‌گرداند و با await می‌توان داخل آن منتظر عملیات غیرهمزمان ماند.',
            'تابع generator با function* تعریف می‌شود و با yield مقادیر را یکی‌یکی تولید می‌کند و هر بار با next() ادامه می‌دهد.'
        ],
        table: {
            headers: ['امکان', 'نحو', 'کاربرد'],
            rows: [
                ['پیش‌فرض', 'function f(x = 1) {}', 'جایگزین مقدار undefined'],
                ['rest', 'function f(...args) {}', 'گرفتن چند آرگومان'],
                ['تخریب', 'function f({ a, b }) {}', 'خواندن مستقیم ویژگی‌ها'],
                ['async', 'async function f() {}', 'کار با await و Promise'],
                ['generator', 'function* f() { yield 1; }', 'تولید تدریجی مقادیر']
            ]
        },
        code: {
            caption: 'پیش‌فرض، rest، تخریب پارامتر و generator',
            lang: 'javascript',
            source: `// مقدار پیش‌فرض و rest
function sum(first = 0, ...rest) {
    return rest.reduce((total, n) => total + n, first);
}
console.log(sum(1, 2, 3)); // 6

// تخریب پارامتر
function greet({ name, role = 'کاربر' }) {
    return \`سلام \${name} (\${role})\`;
}
console.log(greet({ name: 'سارا' })); // سلام سارا (کاربر)

// generator
function* ids() {
    yield 1;
    yield 2;
}
console.log([...ids()]); // [1, 2]`
        },
        tip: 'مقدار پیش‌فرض را برای پارامترهای اختیاری آخر امضا بگذارید تا فراخوانی تابع خواناتر بماند؛ برای توابع async و generator در گروه‌های غیرهمزمان و تکرارها مثال‌های بیشتری می‌بینید.'
    },
    {
        id: 'js-l216',
        num: '216',
        title: 'Function Definitions',
        group: 'Advanced JavaScript Functions',
        summary: 'در جاوااسکریپت چند روش برای تعریف تابع وجود دارد: function declaration، function expression، arrow function و روش‌های قدیمی‌تر مثل Function constructor. تفاوت اصلی این روش‌ها در hoisting، نحوهٔ رفتار this و خوانایی است.',
        points: [
            'Function declaration با کلمهٔ function شروع می‌شود و hoist می‌شود؛ یعنی قبل از تعریف هم قابل فراخوانی است.',
            'Function expression تابعی است که به یک متغیر داده می‌شود و قبل از انتساب قابل استفاده نیست.',
            'Arrow function با نحو کوتاه‌تر، this خودش را ندارد و this را از محیط بیرونی می‌گیرد.',
            'Function constructor با new Function ساخت می‌شود و به‌دلیل مسائل امنیتی و کارایی توصیه نمی‌شود.',
            'انتخاب بین این روش‌ها به نیاز به this، hoisting و خوانایی بستگی دارد.'
        ],
        table: {
            headers: ['روش', 'hoisting', 'this خودش', 'نمونه'],
            rows: [
                ['Declaration', 'دارد', 'دارد', 'function f() {}'],
                ['Expression', 'ندارد', 'دارد', 'const f = function () {};'],
                ['Arrow', 'ندارد', 'ندارد', 'const f = () => {};'],
                ['Constructor', 'ندارد', 'دارد', "new Function('return 1')"]
            ]
        },
        code: {
            caption: 'روش‌های تعریف تابع',
            lang: 'javascript',
            source: `// 1) Declaration: hoist می‌شود
console.log(add(2, 3)); // 5
function add(a, b) { return a + b; }

// 2) Expression
const multiply = function (a, b) { return a * b; };
console.log(multiply(2, 3)); // 6

// 3) Arrow
const square = n => n * n;
console.log(square(4)); // 16

// 4) Constructor (نامناسب)
const sub = new Function('a', 'b', 'return a - b');
console.log(sub(5, 2)); // 3`
        },
        tip: 'قاعدهٔ ساده: تابع معمولی برای متد شیء و سازنده، arrow برای callbackهای کوتاه.'
    },
    {
        id: 'js-l217',
        num: '217',
        title: 'Function Callbacks',
        group: 'Advanced JavaScript Functions',
        summary: 'callback تابعی است که به تابع دیگری داده می‌شود تا در زمان مناسب (مثلاً بعد از پایان یک کار) اجرا شود. callbackها پایهٔ برنامه‌نویسی غیرهمزمان در جاوااسکریپت هستند و در متدهای آرایه، رویدادها و تایمرها دیده می‌شوند.',
        points: [
            'callbackها می‌توانند همزمان (مثل map) یا غیرهمزمان (مثل setTimeout) اجرا شوند.',
            'ترتیب آرگومان‌های callback را تابع دریافت‌کننده تعیین می‌کند؛ مثلاً (element, index, array).',
            'callback با error-first در Node.js: اولین آرگومان خطا و دومین نتیجه است.',
            'callbackهای تودرتو زیاد به callback hell می‌انجامند؛ با Promise و async/await جایگزین می‌شوند.',
            'برای حفظ this در callback از arrow function یا bind استفاده کنید.'
        ],
        code: {
            caption: 'callback همزمان و غیرهمزمان',
            lang: 'javascript',
            source: `// همزمان
[1, 2, 3].map(n => n * 10);   // [10, 20, 30]

// غیرهمزمان
console.log('قبل');
setTimeout(() => console.log('بعد از ۱ ثانیه'), 1000);
console.log('بعد');

// تابع سطح بالا که callback می‌گیرد
function repeat(n, action) {
    for (let i = 0; i < n; i++) action(i);
}
repeat(3, i => console.log('تکرار', i));

// error-first callback (سبک Node.js)
function readFile(name, done) {
    if (!name) return done(new Error('نام فایل لازم است'));
    done(null, 'محتوا');
}
readFile('', (err, data) => {
    if (err) return console.error(err.message);
    console.log(data);
});`
        }
    },
    {
        id: 'js-l218',
        num: '218',
        title: 'Function this',
        group: 'Advanced JavaScript Functions',
        summary: 'this در جاوااسکریپت به نحوهٔ فراخوانی تابع بستگی دارد، نه به محل تعریف آن. در متد شیء this همان شیء است، در تابع ساده (strict mode) undefined، در رویداد DOM عنصر رویداد و در arrow function this از محیط بیرونی گرفته می‌شود.',
        points: [
            'در متد شیء، this همان شیء قبل از نقطه است.',
            'در فراخوانی سادهٔ تابع در strict mode، this برابر undefined است.',
            'در constructor (با new)، this به شیء جدید اشاره می‌کند.',
            'arrow function این ندارد و this را از جای تعریف می‌گیرد.',
            'call، apply و bind برای تعیین صریح this به کار می‌روند.'
        ],
        table: {
            headers: ['نحوهٔ فراخوانی', 'this'],
            rows: [
                ['obj.method()', 'obj'],
                ['fn()', 'undefined (strict)'],
                ['new Fn()', 'شیء جدید'],
                ['arrow fn', 'this محیط بیرونی'],
                ['btn.addEventListener(..., fn)', 'عنصر رویداد']
            ]
        },
        code: {
            caption: 'this در حالت‌های مختلف',
            lang: 'javascript',
            source: `'use strict';

const person = {
    name: 'علی',
    regular() { return this.name; },
    arrow: () => this?.name
};
console.log(person.regular());   // علی
console.log(person.arrow());     // undefined (در ماژول؛ در اسکریپت کلاسیک this سطح‌بالا window است)

function standalone() { return this; }
console.log(standalone());       // undefined

function User(name) { this.name = name; }
console.log(new User('سارا').name); // سارا

const detached = person.regular;
console.log(detached.call(person)); // علی
console.log(detached());            // TypeError (this undefined)`
        }
    },
    {
        id: 'js-l219',
        num: '219',
        title: 'Function Call',
        group: 'Advanced JavaScript Functions',
        summary: 'متد call() تابع را با this دلخواه و آرگومان‌های جداگانه فراخوانی می‌کند. بیشترین کاربرد آن قرض‌گرفتن متد یک شیء برای شیء دیگر و فراخوانی توابعی است که به this وابسته‌اند.',
        points: [
            'نحو: fn.call(thisArg, arg1, arg2, ...).',
            'thisArg همان چیزی است که داخل تابع به‌عنوان this دیده می‌شود.',
            'در strict mode اگر thisArg داده نشود this برابر undefined می‌شود.',
            'کاربرد رایج: قرض گرفتن متدهای آرایه مثل slice روی arguments.',
            'برخلاف apply، آرگومان‌ها به‌صورت جداگانه داده می‌شوند.'
        ],
        code: {
            caption: 'فراخوانی با call',
            lang: 'javascript',
            source: `function introduce(greeting, punctuation) {
    return greeting + '، ' + this.name + punctuation;
}

const user = { name: 'مریم' };
console.log(introduce.call(user, 'سلام', '!')); // سلام، مریم!

// قرض گرفتن متد آرایه
function sumAll() {
    return Array.prototype.reduce.call(arguments, (a, b) => a + b, 0);
}
console.log(sumAll(1, 2, 3, 4)); // 10

// تبدیل arguments به آرایه
function firstTwo() {
    return Array.prototype.slice.call(arguments, 0, 2);
}
console.log(firstTwo('a', 'b', 'c')); // ['a', 'b']`
        }
    },
    {
        id: 'js-l220',
        num: '220',
        title: 'Function Apply',
        group: 'Advanced JavaScript Functions',
        summary: 'متد apply() مانند call است با این تفاوت که آرگومان‌ها را به‌صورت یک آرایه (یا شبیه‌آرایه) می‌گیرد. کاربرد اصلی آن فراخوانی تابعی با تعداد آرگومان پویا، مثل پیدا کردن بیشینهٔ یک آرایه است.',
        points: [
            'نحو: fn.apply(thisArg, [arg1, arg2, ...]).',
            'آرگومان دوم حتماً باید آرایه یا شبیه‌آرایه باشد.',
            'Math.max.apply(null, arr) بیشینهٔ آرایه را می‌دهد (روش کلاسیک).',
            'امروزه به‌جای apply معمولاً از spread استفاده می‌شود: Math.max(...arr).',
            'apply برای شبیه‌آرایه‌ها مثل arguments هنوز کاربرد دارد.'
        ],
        table: {
            headers: ['متد', 'آرگومان‌ها', 'معادل مدرن'],
            rows: [
                ['call(this, 1, 2)', 'جداگانه', 'fn(1, 2) با bind'],
                ['apply(this, [1, 2])', 'آرایه', 'fn(...[1, 2])'],
                ['bind(this)', 'بعداً', 'fn.bind(this)(...)']
            ]
        },
        code: {
            caption: 'فراخوانی با apply',
            lang: 'javascript',
            source: `function sum(a, b, c) { return a + b + c; }
console.log(sum.apply(null, [1, 2, 3])); // 6

const nums = [3, 7, 2, 9];
console.log(Math.max.apply(null, nums)); // 9
console.log(Math.max(...nums));          // 9 (روش مدرن)

// تبدیل شبیه‌آرایه به آرایه
function list() {
    return Array.prototype.concat.apply([], arguments);
}
console.log(list([1], [2, 3])); // [1, 2, 3]

// اینتروjal با آرگومان آرایه‌ای
function greet(g, p) { return g + ' ' + this.name + p; }
console.log(greet.apply({ name: 'رضا' }, ['درود', '!'])); // درود رضا!`
        }
    },
    {
        id: 'js-l221',
        num: '221',
        title: 'Function Bind',
        group: 'Advanced JavaScript Functions',
        summary: 'bind() یک تابع جدید می‌سازد که this و بخشی از آرگومان‌های آن از قبل تعیین شده است. bind تابع را اجرا نمی‌کند بلکه نسخهٔ آماده‌اش را برمی‌گرداند. کاربرد اصلی: پاس‌دادن متد به‌عنوان callback بدون از دست دادن this.',
        points: [
            'fn.bind(thisArg) تابع جدیدی با this ثابت برمی‌گرداند.',
            'bind(thisArg, a, b) آرگومان‌ها را هم از قبل ثابت می‌کند (partial application).',
            'تابع bindشده دیگر با call یا apply قابل تغییر this نیست.',
            'در کلاس‌ها، متدها را در constructor bind می‌کنند تا در callback درست کار کنند.',
            'در React، مدیریت رویدادها رایج‌ترین جای استفادهٔ bind است.'
        ],
        code: {
            caption: 'bind برای this و partial application',
            lang: 'javascript',
            source: `'use strict';

const counter = {
    count: 0,
    increment() { this.count++; return this.count; }
};

const inc = counter.increment;
try { inc(); } catch (e) { console.log(e.name); } // TypeError (در strict، this undefined است)

const boundInc = counter.increment.bind(counter);
console.log(boundInc()); // 1
console.log(boundInc()); // 2
console.log(counter.count); // 2

// partial application
function multiply(a, b) { return a * b; }
const double = multiply.bind(null, 2);
console.log(double(5)); // 10

// در callback
class Button {
    constructor() {
        this.clicks = 0;
        this.handleClick = this.handleClick.bind(this);
    }
    handleClick() { this.clicks++; }
}`
        }
    },
    {
        id: 'js-l222',
        num: '222',
        title: 'Function IIFE',
        group: 'Advanced JavaScript Functions',
        summary: 'IIFE (Immediately Invoked Function Expression) تابعی است که بلافاصله بعد از تعریف اجرا می‌شود. هدف اصلی آن ایجاد یک محیط (scope) ایزوله برای جلوگیری از آلوده‌کردن متغیرهای سراسری و اجرای کد اولیه.',
        points: [
            'نحو: (function () { ... })() یا (() => { ... })();',
            'IIFE یک scope خصوصی می‌سازد؛ متغیرها بیرون دیده نمی‌شوند.',
            'قبل از ES6 ماژول‌ها، IIFE روش اصلی جلوگیری از تداخل نام‌ها بود.',
            'می‌توان آرگومان و مقدار برگشتی هم به آن داد: (function (x) { ... })(5).',
            'امروزه با let/const و ES Modules نیاز به IIFE کمتر شده اما هنوز در کد قدیمی و فایل‌های بدون ماژول دیده می‌شود.'
        ],
        code: {
            caption: 'IIFE با scope ایزوله',
            lang: 'javascript',
            source: `(function () {
    const secret = 'inside';
    console.log(secret);   // inside
})();

// console.log(secret);    // ReferenceError

// با آرگومان
(function (name) {
    console.log('سلام ' + name);
})('علی');

// با مقدار برگشتی
const result = (function () { return 42; })();
console.log(result); // 42

// arrow IIFE
(() => console.log('arrow IIFE'))();

// الگوی ماژول با IIFE
const app = (function () {
    let count = 0;
    return {
        inc() { return ++count; },
        get() { return count; }
    };
})();
app.inc(); app.inc();
console.log(app.get()); // 2`
        }
    },
    {
        id: 'js-l223',
        num: '223',
        title: 'Function Closures',
        group: 'Advanced JavaScript Functions',
        summary: 'closure وقتی ایجاد می‌شود که یک تابع به متغیرهای محیط تعریفش دسترسی داشته باشد، حتی بعد از پایان اجرای آن تابع بیرونی. closure پایهٔ دادهٔ خصوصی، توابع کارخانه‌ای و callbackهای حالت‌دار است.',
        points: [
            'تابع درونی می‌تواند متغیرهای تابع بیرونی را بخواند و تغییر دهد.',
            'هر بار فراخوانی تابع بیرونی، یک closure جدید ساخته می‌شود.',
            'closureها «زنده» هستند: تغییر متغیر بیرونی در تابع درونی هم دیده می‌شود.',
            'کاربرد: دادهٔ خصوصی، function factory و debounce/throttle.',
            'مواظب نشت حافظه در محیط‌های قدیمی باشید و رویدادها را پاک کنید.'
        ],
        code: {
            caption: 'closure برای شمارنده و دادهٔ خصوصی',
            lang: 'javascript',
            source: `function makeCounter() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

const a = makeCounter();
const b = makeCounter();
console.log(a()); // 1
console.log(a()); // 2
console.log(b()); // 1 (closure مستقل)

// کارخانهٔ توابع
function multiplier(factor) {
    return n => n * factor;
}
const twice = multiplier(2);
const thrice = multiplier(3);
console.log(twice(5), thrice(5)); // 10 15

// دادهٔ خصوصی
function createWallet() {
    let balance = 0;
    return {
        deposit(amount) { balance += amount; },
        get balance() { return balance; }
    };
}
const w = createWallet();
w.deposit(100);
console.log(w.balance); // 100`
        }
    },
    {
        id: 'js-l224',
        num: '224',
        title: 'Function Reference',
        group: 'Advanced JavaScript Functions',
        summary: 'این درس مرجع سریع توابع در جاوااسکریپت است: ویژگی‌ها و متدهای شیء Function شامل name، length، call، apply، bind و toString.',
        points: [
            'fn.name نام تابع و fn.length تعداد آرگومان‌های قبل از اولین مقدار پیش‌فرض/rest را می‌دهد.',
            'fn.prototype تنها برای توابع معمولی (نه arrow) وجود دارد.',
            'call و apply فراخوانی با this دلخواه؛ bind نسخهٔ bindشده می‌سازد.',
            'toString() کد منبع تابع را برمی‌گرداند.',
            'توابع شهروند درجه‌یک هستند: می‌توان آن‌ها را به متغیر داد، آرگومان گرفت و برگرداند.'
        ],
        table: {
            headers: ['ویژگی/متد', 'کار'],
            rows: [
                ['name', 'نام تابع'],
                ['length', 'تعداد پارامترها تا rest/default'],
                ['call(this, ...args)', 'فراخوانی با this'],
                ['apply(this, [args])', 'فراخوانی با آرگومان آرایه‌ای'],
                ['bind(this, ...args)', 'ساخت نسخهٔ bindشده'],
                ['toString()', 'کد منبع'],
                ['prototype', 'شیء prototype (فقط توابع معمولی)']
            ]
        },
        code: {
            caption: 'ویژگی‌های تابع',
            lang: 'javascript',
            source: `function greet(name, greeting = 'سلام') {
    return greeting + ' ' + name;
}

console.log(greet.name);     // greet
console.log(greet.length);   // 1 (فقط پارامتر بدون پیش‌فرض)
console.log(typeof greet);   // function
console.log(greet.toString().slice(0, 20));

const arrow = (a, b) => a + b;
console.log(arrow.name);     // arrow
console.log(arrow.prototype); // undefined

// توابع درجه‌یک
const ops = { add: (a, b) => a + b, mul: (a, b) => a * b };
function apply(op, a, b) { return ops[op](a, b); }
console.log(apply('mul', 3, 4)); // 12`
        }
    },
    {
        id: 'js-l225',
        num: '225',
        title: 'Object Study Path',
        group: 'Advanced JavaScript Objects',
        summary: 'این گروه به سراغ اشیاء پیشرفته می‌رود: از روش‌های تعریف شیء و رفتار this تا پیمایش، getter/setter، مدیریت و محافظت از ویژگی‌ها، prototype و مرجع شیء. هدف این است که بدانید اشیاء در JavaScript چگونه ساخته، کپی، قفل و به ارث برده می‌شوند.',
        points: [
            'پیش‌نیاز این گروه، آشنایی با object literal، دسترسی به ویژگی‌ها و تفاوت مقدار و مرجع است که در گروه JavaScript Objects آمده است.',
            'مسیر پیشنهادی: Object Definitions ← Object this ← Object Iterations ← Object Get / Set ← Object Management ← Object Protection ← Object Prototypes ← Object Reference.',
            'برای شیء، کلیدها رشته یا Symbol هستند و ویژگی‌های نمادین با Object.getOwnPropertySymbols دیده می‌شوند.',
            'کپی سطحی با spread و Object.assign انجام می‌شود؛ برای کپی عمیق در مرورگر از structuredClone استفاده کنید.',
            'prototype زنجیرهٔ ارث‌بری اشیاء را می‌سازد و Object.create و کلاس‌ها هر دو بر آن تکیه دارند.'
        ],
        table: {
            headers: ['درس', 'موضوع', 'نکتهٔ کلیدی'],
            rows: [
                ['226', 'Object Definitions', 'روش‌های ساخت شیء'],
                ['227', 'Object this', 'وابستگی this به نحوهٔ فراخوانی'],
                ['228', 'Object Iterations', 'پیمایش کلیدها و مقادیر'],
                ['229', 'Object Get / Set', 'getter و setter'],
                ['230', 'Object Management', 'کپی، ادغام و گروه‌بندی کلیدها'],
                ['231', 'Object Protection', 'preventExtensions، seal و freeze'],
                ['232', 'Object Prototypes', 'زنجیرهٔ prototype و ارث‌بری'],
                ['233', 'Object Reference', 'مرجع بودن اشیاء و مقایسه']
            ]
        },
        code: {
            caption: 'کپی، پیمایش و قفل کردن یک شیء',
            lang: 'javascript',
            source: `const user = { name: 'علی', role: 'developer' };

// کپی سطحی با spread
const copy = { ...user, active: true };
console.log(copy); // { name: 'علی', role: 'developer', active: true }

// پیمایش کلیدها و مقادیر
for (const [key, value] of Object.entries(user)) {
    console.log(\`\${key}: \${value}\`);
}

// قفل کردن شیء
Object.freeze(copy);
copy.active = false;
console.log(copy.active); // true (تغییر اعمال نمی‌شود)`
        },
        tip: 'قبل از محافظت از یک شیء با freeze مطمئن شوید که بعداً به تغییر آن نیازی ندارید؛ اگر فقط می‌خواهید از افزودن یا حذف کلید جلوگیری کنید، Object.seal مناسب‌تر است.'
    },
    {
        id: 'js-l226',
        num: '226',
        title: 'Object Definitions',
        group: 'Advanced JavaScript Objects',
        summary: 'شیء در جاوااسکریپت مجموعه‌ای از جفت‌های کلید-مقدار است. شیء را می‌توان با object literal، new Object()، تابع سازنده، Object.create() و Object.assign() ساخت. روش literal رایج‌ترین و خواناترین است.',
        points: [
            'Object literal با {} روش پیشنهادی است.',
            'new Object() معادل {} است اما طولانی‌تر و بی‌فایده.',
            'تابع سازنده با new یک شیء با prototype می‌سازد.',
            'Object.create(proto) شیئی با prototype دلخواه می‌سازد.',
            'کلیدهای تکراری در literal اجازه دارند اما آخری برنده می‌شود و بهتر است از آن پرهیز شود.'
        ],
        table: {
            headers: ['روش', 'نمونه'],
            rows: [
                ['literal', 'const o = { a: 1 };'],
                ['constructor', 'const o = new Object(); o.a = 1;'],
                ['تابع سازنده', 'function P() {} new P()'],
                ['Object.create', 'Object.create(proto)'],
                ['کلاس', 'class P {} new P()']
            ]
        },
        code: {
            caption: 'روش‌های ساخت شیء',
            lang: 'javascript',
            source: `// literal
const point = { x: 1, y: 2 };

// constructor function
function Point(x, y) {
    this.x = x;
    this.y = y;
}
const p1 = new Point(1, 2);
console.log(p1 instanceof Point); // true

// Object.create
const animal = { eat() { return 'خوردن'; } };
const dog = Object.create(animal);
dog.bark = () => 'هاپ';
console.log(dog.eat());   // خوردن (از prototype)
console.log(dog.bark());  // هاپ

// new Object (نامناسب)
const o = new Object();
o.a = 1;
console.log(o); // { a: 1 }`
        }
    },
    {
        id: 'js-l227',
        num: '227',
        title: 'Object this',
        group: 'Advanced JavaScript Objects',
        summary: 'در متدهای شیء، this به خود شیء اشاره می‌کند. اما اگر متد را از شیء جدا کنیم و به‌عنوان تابع ساده صدا بزنیم، this گم می‌شود. برای حفظ this از bind، arrow function یا فراخوانی مستقیم استفاده کنید.',
        points: [
            'در متد شیء this همان شیء است (فراخوانی به‌صورت obj.method()).',
            'با جدا کردن متد از شیء (const f = obj.method) this از بین می‌رود.',
            'در strict mode فراخوانی سادهٔ تابع this برابر undefined می‌شود.',
            'bind(thisArg) this را برای همیشه به شیء می‌چسباند.',
            'داخل callback از arrow function استفاده کنید تا this متد بیرونی حفظ شود.'
        ],
        code: {
            caption: 'this در متد شیء',
            lang: 'javascript',
            source: `'use strict';

const obj = { v: 10, get() { return this.v; } };
console.log(obj.get());          // 10

const loose = obj.get;
try { loose(); } catch (e) { console.log(e.name); } // TypeError
console.log(loose.call(obj));    // 10
console.log(loose.bind(obj)());  // 10

// در callback: arrow این ندارد و this را از بیرون می‌گیرد
const timer = {
    seconds: 0,
    start() {
        setInterval(() => {
            this.seconds++;
        }, 1000);
    }
};`
        }
    },
    {
        id: 'js-l228',
        num: '228',
        title: 'Object Iterations',
        group: 'Advanced JavaScript Objects',
        summary: 'برای پیمایش شیء چند روش وجود دارد: for...in روی کلیدهای شمارش‌پذیر (شامل prototype) و Object.keys/values/entries که فقط کلیدهای خود شیء را می‌دهند. ترکیب entries با for...of رایج‌ترین روش مدرن است.',
        points: [
            'for...in کلیدهای شمارش‌پذیر شیء و prototype آن را می‌دهد.',
            'Object.keys(obj) آرایه‌ای از کلیدهای خود شیء (نه prototype) برمی‌گرداند.',
            'Object.values(obj) مقدارها و Object.entries(obj) جفت‌های [key, value] را می‌دهد.',
            'Object.entries با for...of بهترین روش پیمایش مدرن است.',
            'برای پیمایش Symbolها از Object.getOwnPropertySymbols استفاده کنید.'
        ],
        code: {
            caption: 'پیمایش شیء',
            lang: 'javascript',
            source: `const person = { name: 'علی', age: 22, city: 'تهران' };

// for...in
for (const key in person) {
    console.log(key, person[key]);
}

// Object.keys / values / entries
console.log(Object.keys(person));     // ['name', 'age', 'city']
console.log(Object.values(person));   // ['علی', 22, 'تهران']
console.log(Object.entries(person));  // [['name', 'علی'], ...]

for (const [key, value] of Object.entries(person)) {
    console.log(key + ':', value);
}

// فیلتر کردن شیء
const adults = Object.fromEntries(
    Object.entries({ a: 1, b: 17, c: 20 }).filter(([, v]) => v >= 18)
);
console.log(adults); // { c: 20 }`
        }
    },
    {
        id: 'js-l229',
        num: '229',
        title: 'Object Get / Set',
        group: 'Advanced JavaScript Objects',
        summary: 'getter و setter اجازه می‌دهند هنگام خواندن یا نوشتن یک ویژگی کد اجرا شود. این کار با نحو get/set در literal و کلاس یا با Object.defineProperty انجام می‌شود و برای اعتبارسنجی و محاسبهٔ پروژه‌ای مناسب است.',
        points: [
            'نحو: get prop() { ... } و set prop(v) { ... } در literal یا کلاس.',
            'Object.defineProperty(obj, key, { get, set, enumerable, configurable }) روش قدرتمندتر است.',
            'getter بدون آرگومان فراخوانی می‌شود و setter دقیقاً یک آرگومان می‌گیرد.',
            'می‌توان getter را بدون setter تعریف کرد تا ویژگی فقط‌خواندنی شود.',
            'در setter مقدار را در ویژگی دیگری (مثل _price) ذخیره کنید تا حلقهٔ بی‌نهایت نشود.'
        ],
        code: {
            caption: 'getter و setter',
            lang: 'javascript',
            source: `const user = {
    firstName: 'علی',
    lastName: 'رضایی',
    get fullName() {
        return this.firstName + ' ' + this.lastName;
    },
    set fullName(value) {
        [this.firstName, this.lastName] = value.split(' ');
    },
    get initial() {
        return this.firstName[0];
    }
};

console.log(user.fullName); // علی رضایی
user.fullName = 'سارا احمدی';
console.log(user.firstName, user.initial); // سارا س

// اعتبارسنجی با defineProperty
const product = { _price: 0 };
Object.defineProperty(product, 'price', {
    get() { return this._price; },
    set(v) {
        if (v < 0) throw new RangeError('قیمت منفی نیست');
        this._price = v;
    },
    enumerable: true
});
product.price = 100;
console.log(product.price); // 100`
        }
    },
    {
        id: 'js-l230',
        num: '230',
        title: 'Object Management',
        group: 'Advanced JavaScript Objects',
        summary: 'مدیریت شیء یعنی کپی، ادغام، مقایسه و تعریف ویژگی‌ها. ابزارهای اصلی Object.assign، spread، structuredClone و Object.defineProperty هستند.',
        points: [
            'Object.assign(target, ...sources) ویژگی‌های قابل‌شمارش را روی target کپی می‌کند (کپی سطحی).',
            'spread ({ ...obj }) کپی سطحی مدرن است و شیء جدید می‌سازد.',
            'کپی عمیق برای اشیاء تودرتو با structuredClone(obj) انجام می‌شود.',
            'structuredClone با تابع، DOM و Symbol کار نمی‌کند.',
            'مقایسهٔ دو شیء با === فقط مرجع را می‌سنجد؛ برای مقایسهٔ محتوایی کلیدها را مقایسه کنید.'
        ],
        code: {
            caption: 'کپی، ادغام و کلون عمیق',
            lang: 'javascript',
            source: `const base = { a: 1, nested: { x: 1 } };

// کپی سطحی
const copy1 = { ...base };
copy1.nested.x = 99;
console.log(base.nested.x); // 99 (همان مرجع!)

// کپی عمیق
const deep = structuredClone(base);
deep.nested.x = 5;
console.log(base.nested.x); // 99 (تغییر نکرد)

// ادغام
const merged = { ...base, b: 2, a: 10 };
console.log(merged.a); // 10

// مقایسهٔ محتوایی ساده
function shallowEqual(a, b) {
    const ka = Object.keys(a), kb = Object.keys(b);
    return ka.length === kb.length &&
        ka.every(k => a[k] === b[k]);
}
console.log(shallowEqual({ a: 1 }, { a: 1 })); // true`
        }
    },
    {
        id: 'js-l231',
        num: '231',
        title: 'Object Protection',
        group: 'Advanced JavaScript Objects',
        summary: 'برای محافظت از شیء سه سطح وجود دارد: preventExtensions (افزودن ویژگی ممنوع)، seal (افزودن و حذف ممنوع) و freeze (هر تغییری ممنوع). این روش‌ها برای ثبات بیشتر شیء‌های مهم مناسب‌اند.',
        points: [
            'Object.preventExtensions(obj) جلوی افزودن ویژگی را می‌گیرد.',
            'Object.seal(obj) افزودن و حذف را می‌بندد اما نوشتن مقادیر مجاز است.',
            'Object.freeze(obj) هر تغییری را ممنوع می‌کند (در strict mode خطا).',
            'isExtensible، isSealed و isFrozen وضعیت را بررسی می‌کنند.',
            'freeze سطحی است؛ اشیاء تودرتو را freeze نمی‌کند.'
        ],
        table: {
            headers: ['متد', 'افزودن', 'حذف', 'نوشتن'],
            rows: [
                ['preventExtensions', 'خیر', 'بله', 'بله'],
                ['seal', 'خیر', 'خیر', 'بله'],
                ['freeze', 'خیر', 'خیر', 'خیر']
            ]
        },
        code: {
            caption: 'سه سطح محافظت',
            lang: 'javascript',
            source: `'use strict';

const a = {};
Object.preventExtensions(a);
try { a.x = 1; } catch (e) { console.log(e.name); } // TypeError
console.log(Object.isExtensible(a)); // false

const b = { x: 1 };
Object.seal(b);
b.x = 2;                 // مجاز
try { delete b.x; } catch (e) { console.log(e.name); } // TypeError
console.log(Object.isSealed(b)); // true

const c = { x: 1 };
Object.freeze(c);
try { c.x = 2; } catch (e) { console.log(e.name); } // TypeError
console.log(Object.isFrozen(c)); // true`
        }
    },
    {
        id: 'js-l232',
        num: '232',
        title: 'Object Prototypes',
        group: 'Advanced JavaScript Objects',
        summary: 'هر شیء در جاوااسکریپت به یک prototype وصل است. وقتی ویژگی‌ای روی شیء پیدا نشود، جست‌وجو در زنجیرهٔ prototype ادامه می‌یابد. getPrototypeOf و setPrototypeOf روش‌های مدیریت این زنجیره‌اند.',
        points: [
            'Object.getPrototypeOf(obj) prototype شیء را برمی‌گرداند.',
            'Object.setPrototypeOf(obj, proto) زنجیره را تغییر می‌دهد (کند؛ در زمان اجرا پرهیز کنید).',
            'Object.keys فقط ویژگی‌های خود شیء را می‌دهد، نه prototype.',
            'obj.hasOwnProperty(key) و Object.hasOwn(obj, key) فقط ویژگی‌های خود شیء را بررسی می‌کنند.',
            'عملگر in هم خود شیء و هم زنجیرهٔ prototype را می‌گردد.'
        ],
        code: {
            caption: 'زنجیرهٔ prototype',
            lang: 'javascript',
            source: `const animal = { eats: true };
const dog = Object.create(animal);
dog.barks = true;

console.log(dog.eats);                             // true (از prototype)
console.log(Object.getPrototypeOf(dog) === animal); // true

console.log('eats' in dog);                  // true
console.log(Object.hasOwn(dog, 'eats'));     // false
console.log(Object.hasOwn(dog, 'barks'));    // true

// تابع سازنده و prototype
function Car(brand) { this.brand = brand; }
Car.prototype.drive = function () {
    return this.brand + ' حرکت می‌کند';
};
const car = new Car('سمند');
console.log(car.drive());
console.log(Object.getPrototypeOf(car) === Car.prototype); // true`
        }
    },
    {
        id: 'js-l233',
        num: '233',
        title: 'Object Reference',
        group: 'Advanced JavaScript Objects',
        summary: 'این درس مرجع سریع Object است. هر متد در جدول یک ابزار کاربردی برای ساخت، کپی، مقایسه و محافظت از اشیء است.',
        points: [
            'ساخت و کپی: create، assign و fromEntries.',
            'خواندن: keys، values، entries، getOwnPropertyNames و getOwnPropertyDescriptor.',
            'مدیریت ویژگی: defineProperty، defineProperties، preventExtensions، seal و freeze.',
            'بررسی: hasOwn، is، isExtensible، isSealed و isFrozen.',
            'prototype: getPrototypeOf و setPrototypeOf.'
        ],
        table: {
            headers: ['متد', 'کار'],
            rows: [
                ['Object.keys(o)', 'کلیدهای خود شیء'],
                ['Object.values(o)', 'مقدارهای خود شیء'],
                ['Object.entries(o)', 'جفت‌های [کلید، مقدار]'],
                ['Object.fromEntries(arr)', 'ساخت شیء از جفت‌ها'],
                ['Object.assign(t, ...s)', 'کپی سطحی'],
                ['Object.create(proto)', 'ساخت با prototype'],
                ['Object.freeze(o)', 'بستن همهٔ تغییرات'],
                ['Object.hasOwn(o, k)', 'ویژگی خود شیء؟'],
                ['Object.getPrototypeOf(o)', 'prototype'],
                ['Object.is(a, b)', 'برابری دقیق (NaN و 0- را درست می‌سنجد)']
            ]
        },
        code: {
            caption: 'متدهای پرکاربرد Object',
            lang: 'javascript',
            source: `const obj = { a: 1, b: 2 };

console.log(Object.keys(obj));      // ['a', 'b']
console.log(Object.values(obj));    // [1, 2]
console.log(Object.entries(obj));   // [['a', 1], ['b', 2]]

const copy = Object.assign({}, obj, { c: 3 });
console.log(copy);                  // { a: 1, b: 2, c: 3 }

console.log(Object.hasOwn(obj, 'a')); // true
console.log(Object.is(NaN, NaN));     // true
console.log(NaN === NaN);             // false

const desc = Object.getOwnPropertyDescriptor(obj, 'a');
console.log(desc.value, desc.writable); // 1 true`
        }
    },
    {
        id: 'js-l234',
        num: '234',
        title: 'JavaScript Classes',
        group: 'JavaScript Classes',
        summary: 'کلاس در ES6 روشی مدرن برای ساخت شیء و مدیریت prototype است. کلاس در واقع یک «نحو» روی توابع سازنده و prototype است و با constructor، متد، getter/setter، ویژگی‌های خصوصی (#) و static کار می‌کند.',
        points: [
            'کلاس با class Name { ... } تعریف و با new Name() نمونه‌سازی می‌شود.',
            'constructor هنگام ساخت نمونه اجرا می‌شود و this به نمونهٔ جدید اشاره می‌کند.',
            'متدها روی prototype قرار می‌گیرند و بین همهٔ نمونه‌ها مشترک‌اند.',
            'ویژگی‌های خصوصی با # شروع می‌شوند و بیرون کلاس دیده نمی‌شوند.',
            'کلاس hoist نمی‌شود؛ باید قبل از استفاده تعریف شود.'
        ],
        code: {
            caption: 'کلاس ساده با ویژگی خصوصی',
            lang: 'javascript',
            source: `class Person {
    #secret = 'hidden';          // خصوصی
    static count = 0;            // ثابت کلاس

    constructor(name, age) {
        this.name = name;        // عمومی
        this.age = age;
        Person.count++;
    }

    greet() {
        return 'سلام، ' + this.name;
    }

    get isAdult() {
        return this.age >= 18;
    }

    reveal() {
        return this.#secret;
    }
}

const p = new Person('علی', 22);
console.log(p.greet());      // سلام، علی
console.log(p.isAdult);      // true
console.log(p.reveal());     // hidden
// console.log(p.#secret);   // SyntaxError
console.log(Person.count);   // 1`
        },
        tip: 'کلاس فقط یک قالب است؛ شیءهای واقعی با new ساخته می‌شوند.'
    },
    {
        id: 'js-l235',
        num: '235',
        title: 'JavaScript Class Inheritance',
        group: 'JavaScript Classes',
        summary: 'با extends یک کلاس می‌تواند از کلاس دیگر ارث‌بری کند. کلاس فرزند متدهای والد را می‌گیرد، می‌تواند آن‌ها را override کند و با super() سازندهٔ والد و با super.method() متد والد را صدا بزند.',
        points: [
            'class Child extends Parent زنجیرهٔ prototype را می‌سازد.',
            'در سازندهٔ فرزند، قبل از استفاده از this باید super() صدا زده شود.',
            'super.method() متد والد را از داخل متد overrideشده فراخوانی می‌کند.',
            'متدهای والد به‌صورت خودکار در دسترس فرزند هستند.',
            'instanceof برای کل زنجیرهٔ ارث‌بری true می‌دهد.'
        ],
        code: {
            caption: 'ارث‌بری با extends و super',
            lang: 'javascript',
            source: `class Animal {
    constructor(name) {
        this.name = name;
    }
    speak() {
        return this.name + ' صدایی می‌دهد';
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name);              // سازندهٔ والد
    }
    speak() {                     // override
        return this.name + ': هاپ هاپ';
    }
    fetch() {
        return this.name + ' توپ را آورد';
    }
}

class Cat extends Animal {
    speak() {
        return super.speak() + ': میو';
    }
}

const dog = new Dog('ریکس');
console.log(dog.speak());   // ریکس: هاپ هاپ
console.log(dog.fetch());   // ریکس توپ را آورد
console.log(new Cat('مشی').speak()); // مشی صدایی می‌دهد: میو
console.log(dog instanceof Animal);  // true`
        }
    },
    {
        id: 'js-l236',
        num: '236',
        title: 'JavaScript Class Static',
        group: 'JavaScript Classes',
        summary: 'اعضای static به خود کلاس تعلق دارند، نه به نمونه‌ها. متد static برای کارهای مرتبط با کلاس مثل کارخانه‌سازی (factory) و شمارش نمونه‌ها استفاده می‌شود و با ClassName.method() صدا زده می‌شود.',
        points: [
            'static متد و ویژگی را روی کلاس می‌گذارد، نه روی prototype.',
            'اعضای static از طریق نمونه قابل دسترسی نیستند؛ فقط از طریق نام کلاس.',
            'متد static با this به خود کلاس دسترسی دارد.',
            'در کلاس فرزند، اعضای static والد به ارث می‌رسند.',
            'بلوک static { ... } یک بار در زمان تعریف کلاس اجرا می‌شود.'
        ],
        code: {
            caption: 'اعضای static',
            lang: 'javascript',
            source: `class User {
    static #count = 0;
    static {
        console.log('کلاس User تعریف شد');
    }

    constructor(name) {
        this.name = name;
        User.#count++;
    }

    static get count() {
        return User.#count;
    }

    static fromJSON(json) {
        return new User(JSON.parse(json).name);
    }
}

class Admin extends User {}

new User('علی');
new User('سارا');
console.log(User.count);        // 2
console.log(Admin.count);       // 2 (ارث‌بری static)

const u = User.fromJSON('{"name":"رضا"}');
console.log(u.name);            // رضا
// console.log(u.count);        // undefined`
        }
    }
);
