COURSE_LESSONS.push(
    {
        id: 'js-l65',
        num: '65',
        title: 'JavaScript Arrays',
        group: 'JavaScript Arrays',
        summary: 'آرایه برای نگهداری چند مقدار در یک متغیر استفاده می‌شود. هر عنصر آرایه شماره (index) دارد که از صفر شروع می‌شود و می‌توان با آن به عناصر دسترسی پیدا کرد یا آن‌ها را تغییر داد.',
        points: [
            'آرایه را می‌توان با [] یا با new Array() ساخت؛ روش [] رایج‌تر و ساده‌تر است.',
            'ایندکس آرایه از صفر شروع می‌شود؛ اولین عنصر آرایه arr[0] است.',
            'ویژگی length تعداد عناصر آرایه را نشان می‌دهد.',
            'آرایه می‌تواند انواع مختلف داده را در خود نگه دارد و طول آن پویاست.',
            'آرایه نوعی شیء است؛ typeof برای آرایه "object" برمی‌گرداند و برای بررسی دقیق از Array.isArray() استفاده کنید.'
        ],
        table: {
            headers: ['مفهوم', 'توضیح'],
            rows: [
                ['ایندکس', 'شمارهٔ هر عنصر که از 0 شروع می‌شود'],
                ['length', 'تعداد عناصر آرایه'],
                ['[]', 'روش پیشنهادی ساخت آرایه'],
                ['Array.isArray()', 'بررسی اینکه یک مقدار آرایه است یا نه']
            ]
        },
        code: {
            caption: 'ساخت و دسترسی به آرایه',
            lang: 'javascript',
            source: `const fruits = ['سیب', 'موز', 'گیلاس'];
console.log(fruits[0]);              // سیب
console.log(fruits.length);          // 3
console.log(Array.isArray(fruits));  // true

fruits[1] = 'پرتقال';                // تغییر عنصر
fruits.push('هلو');                  // افزودن عنصر جدید
console.log(fruits);                 // ['سیب', 'پرتقال', 'گیلاس', 'هلو']`
        },
        tip: 'برای افزودن به انتهای آرایه از push() استفاده کنید؛ دادن ایندکس بزرگ باعث ایجاد خانه‌های خالی (empty) می‌شود.'
    },
    {
        id: 'js-l66',
        num: '66',
        title: 'JavaScript Array Constructor',
        group: 'JavaScript Arrays',
        summary: 'سازندهٔ Array روش دیگری برای ساختن آرایه است. دادن یک عدد به Array یک آرایهٔ خالی با آن طول می‌سازد، در حالی که دادن چند مقدار آرایه‌ای با همان عناصر می‌سازد. روش literal با براکت ساده‌تر و کم‌خطاتر است.',
        points: [
            'new Array() یک آرایهٔ خالی می‌سازد.',
            'new Array(5) آرایه‌ای با طول 5 و بدون عنصر واقعی می‌سازد (نه آرایه‌ای با عدد 5).',
            'new Array(1, 2, 3) آرایه‌ای با سه عنصر می‌سازد.',
            'Array.of(5) آرایه‌ای با یک عنصر 5 می‌سازد و از سردرگمی new Array(5) جلوگیری می‌کند.',
            'برای پر کردن مقدار اولیه می‌توان از fill() استفاده کرد.'
        ],
        code: {
            caption: 'سازندهٔ Array در برابر literal',
            lang: 'javascript',
            source: `const a = new Array(3);
console.log(a.length);   // 3
console.log(a[0]);       // undefined

const b = new Array(1, 2, 3);
console.log(b);          // [1, 2, 3]

const c = Array.of(3);
console.log(c);          // [3]

const zeros = new Array(4).fill(0);
console.log(zeros);      // [0, 0, 0, 0]

// روش پیشنهادی:
const d = [1, 2, 3];`
        }
    },
    {
        id: 'js-l67',
        num: '67',
        title: 'JavaScript Array Methods',
        group: 'JavaScript Arrays',
        summary: 'متدهای آرایه رایج‌ترین ابزارهای کار با لیست‌ها هستند. برخی مثل push و pop آرایهٔ اصلی را تغییر می‌دهند و برخی مثل concat و slice آرایهٔ جدید برمی‌گردانند.',
        points: [
            'push() و pop() با انتهای آرایه و unshift() و shift() با ابتدای آن کار می‌کنند.',
            'این چهار متد آرایهٔ اصلی را تغییر می‌دهند (mutate).',
            'concat() و slice() آرایهٔ جدید می‌سازند و آرایهٔ اصلی را دست نمی‌زنند.',
            'splice() می‌تواند همزمان عنصر حذف و اضافه کند و آرایه را تغییر می‌دهد.',
            'toString() و join() آرایه را به رشته تبدیل می‌کنند؛ join جداکنندهٔ دلخواه می‌پذیرد.'
        ],
        table: {
            headers: ['متد', 'کار'],
            rows: [
                ['push(x)', 'افزودن به انتها'],
                ['pop()', 'حذف و بازگرداندن آخرین عنصر'],
                ['unshift(x)', 'افزودن به ابتدا'],
                ['shift()', 'حذف و بازگرداندن اولین عنصر'],
                ['splice(i, n, ...)', 'حذف/افزودن در جای دلخواه'],
                ['slice(i, j)', 'برش آرایه بدون تغییر اصلی'],
                ['concat(...)', 'اتصال آرایه‌ها'],
                ['join(sep)', 'تبدیل به رشته']
            ]
        },
        code: {
            caption: 'متدهای پرکاربرد آرایه',
            lang: 'javascript',
            source: `const arr = [1, 2, 3];
arr.push(4);            // [1, 2, 3, 4]
arr.pop();              // [1, 2, 3]
arr.unshift(0);         // [0, 1, 2, 3]
arr.shift();            // [1, 2, 3]

arr.splice(1, 1, 'دو');  // [1, 'دو', 3]
console.log(arr);

const part = arr.slice(0, 2);
console.log(part);      // [1, 'دو']
console.log(arr.concat([4, 5]));   // [1, 'دو', 3, 4, 5]
console.log([1, 2, 3].join('-'));  // 1-2-3`
        }
    },
    {
        id: 'js-l68',
        num: '68',
        title: 'JavaScript Array Search',
        group: 'JavaScript Arrays',
        summary: 'برای یافتن مقدار یا ایندکس در آرایه چند روش وجود دارد: indexOf و lastIndexOf ایندکس را می‌دهند، includes فقط وجود را بررسی می‌کند و find و findIndex با شرط جست‌وجو می‌کنند.',
        points: [
            'indexOf(x) ایندکس اولین مورد را برمی‌گرداند و در صورت نبودن 1- می‌دهد.',
            'includes(x) true یا false برمی‌گرداند و برای آرایه‌های شامل NaN هم درست کار می‌کند.',
            'find(fn) اولین عنصری را که شرط را پاس کند برمی‌گرداند و در صورت نبودن undefined.',
            'findIndex(fn) ایندکس همان عنصر را برمی‌گرداند و در صورت نبودن 1-.',
            'filter(fn) آرایه‌ای از همهٔ عناصر پاس‌شده برمی‌گرداند.'
        ],
        code: {
            caption: 'جست‌وجو در آرایه',
            lang: 'javascript',
            source: `const nums = [10, 20, 30, 40];

console.log(nums.indexOf(30));    // 2
console.log(nums.indexOf(99));    // -1
console.log(nums.includes(20));   // true

const users = [
    { name: 'سارا', age: 17 },
    { name: 'علی', age: 22 }
];
const adult = users.find(u => u.age >= 18);
console.log(adult.name);                        // علی
console.log(users.findIndex(u => u.age >= 18)); // 1`
        }
    },
    {
        id: 'js-l69',
        num: '69',
        title: 'JavaScript Array Sort',
        group: 'JavaScript Arrays',
        summary: 'متد sort() آرایه را به‌صورت پیش‌فرض بر اساس رشته مرتب می‌کند که برای اعداد نتیجهٔ اشتباه می‌دهد. برای مرتب‌سازی درست باید تابع مقایسه به sort داد و برای اعداد از a - b استفاده کرد.',
        points: [
            'sort() به‌صورت پیش‌فرض مقادیر را به رشته تبدیل و الفبایی مرتب می‌کند.',
            'برای اعداد حتماً تابع مقایسه بدهید: sort((a, b) => a - b).',
            'reverse() ترتیب آرایه را برعکس می‌کند.',
            'sort() و reverse() آرایهٔ اصلی را تغییر می‌دهند؛ برای نگه داشتن اصلی از [...] یا toSorted() استفاده کنید.',
            'برای مرتب‌سازی رشته‌های فارسی از localeCompare با کد زبان fa استفاده کنید.'
        ],
        code: {
            caption: 'مرتب‌سازی اعداد و رشته‌ها',
            lang: 'javascript',
            source: `const nums = [40, 1, 5, 200];
console.log([...nums].sort());                // [1, 200, 40, 5] (رشته‌ای!)
console.log([...nums].sort((a, b) => a - b));  // [1, 5, 40, 200]
console.log([...nums].sort((a, b) => b - a));  // [200, 40, 5, 1]

const words = ['banana', 'apple', 'cherry'];
console.log(words.toSorted());  // ['apple', 'banana', 'cherry']

const names = ['مریم', 'زهرا', 'علی'];
names.sort((a, b) => a.localeCompare(b, 'fa'));
console.log(names); // ['زهرا', 'علی', 'مریم'] (ترتیب تلفظ: ز، ع، م)`
        },
        tip: 'toSorted() و toReversed() نسخه‌های بدون تغییر آرایهٔ اصلی هستند و از ES2023 در دسترس‌اند.'
    },
    {
        id: 'js-l70',
        num: '70',
        title: 'JavaScript Array Iterations',
        group: 'JavaScript Arrays',
        summary: 'برای پیمایش آرایه‌ها چند روش وجود دارد: forEach برای اجرا روی هر عنصر، map برای ساخت آرایهٔ جدید، filter برای فیلترکردن و reduce برای رسیدن به یک مقدار واحد.',
        points: [
            'forEach(fn) روی هر عنصر اجرا می‌شود و مقداری برنمی‌گرداند.',
            'map(fn) آرایه‌ای جدید با نتیجهٔ تابع برای هر عنصر می‌سازد.',
            'filter(fn) آرایه‌ای جدید فقط از عناصری می‌سازد که شرط را پاس کنند.',
            'reduce(fn, initial) همهٔ عناصر را به یک مقدار واحد تبدیل می‌کند؛ مثل جمع یا ساخت شیء شمارش.',
            'some(fn) و every(fn) وجود یا عمومیت شرط را با true/false بررسی می‌کنند.'
        ],
        code: {
            caption: 'پیمایش و تبدیل آرایه',
            lang: 'javascript',
            source: `const nums = [1, 2, 3, 4];

nums.forEach(n => console.log(n * 2));  // 2, 4, 6, 8

const doubled = nums.map(n => n * 2);
console.log(doubled);                   // [2, 4, 6, 8]

const evens = nums.filter(n => n % 2 === 0);
console.log(evens);                     // [2, 4]

const sum = nums.reduce((acc, n) => acc + n, 0);
console.log(sum);                       // 10

console.log(nums.some(n => n > 3));     // true
console.log(nums.every(n => n > 0));    // true`
        }
    },
    {
        id: 'js-l71',
        num: '71',
        title: 'JavaScript Array Reference',
        group: 'JavaScript Arrays',
        summary: 'این درس مرجع سریع متدهای آرایه است. مهم‌ترین نکته این است که بدانید کدام متد آرایهٔ اصلی را تغییر می‌دهد و کدام آرایهٔ جدید برمی‌گرداند.',
        points: [
            'متدهای تغییردهنده: push، pop، shift، unshift، splice، sort، reverse و fill.',
            'متدهای بدون تغییر: concat، slice، join، map، filter و reduce.',
            'at(-1) آخرین عنصر را می‌دهد و پذیرای ایندکس منفی است.',
            'Array.from() از ساختارهای شبیه آرایه یا طول مشخص، آرایه می‌سازد.',
            'flat(depth) آرایه‌های تودرتو را تا عمق مشخص پهن می‌کند.'
        ],
        table: {
            headers: ['متد', 'کار', 'تغییر آرایهٔ اصلی'],
            rows: [
                ['at(i)', 'عنصر iام؛ ایندکس منفی از انتها', 'خیر'],
                ['flat(d)', 'پهن کردن آرایه‌های تودرتو', 'خیر'],
                ['Array.from(x)', 'ساخت آرایه از شبیه‌آرایه', 'خیر'],
                ['keys() / values()', 'پیمایش ایندکس‌ها یا مقدارها', 'خیر'],
                ['fill(v)', 'پر کردن با مقدار', 'بله'],
                ['copyWithin()', 'کپی بخشی از آرایه روی خودش', 'بله']
            ]
        },
        code: {
            caption: 'متدهای کمتر شناخته‌شده اما کاربردی',
            lang: 'javascript',
            source: `const arr = [10, 20, 30, 40];
console.log(arr.at(-1));            // 40
console.log(arr.at(-2));            // 30

console.log([[1, 2], [3, [4]]].flat());     // [1, 2, 3, [4]]
console.log([[1, 2], [3, [4]]].flat(2));    // [1, 2, 3, 4]

console.log(Array.from('abc'));     // ['a', 'b', 'c']
console.log(Array.from({ length: 3 }, (_, i) => i * 2)); // [0, 2, 4]

for (const [i, v] of arr.entries()) {
    console.log(i, v);              // 0 10  /  1 20  /  2 30  /  3 40
}`
        }
    },
    {
        id: 'js-l72',
        num: '72',
        title: 'JavaScript Array Const',
        group: 'JavaScript Arrays',
        summary: 'کلمهٔ const برای آرایه فقط جلوی انتساب مجدد نام متغیر را می‌گیرد. همچنان می‌توان عناصر آرایه را اضافه، حذف یا تغییر داد؛ چون const به پیوند نام و مقدار قفل است، نه به محتوای آرایه.',
        points: [
            'const arr = [] یعنی نمی‌توان به arr آرایهٔ دیگری اختصاص داد.',
            'push()، pop()، splice() و تغییر ایندکس همچنان مجاز هستند.',
            'برای ممنوع کردن تغییر عناصر می‌توان از Object.freeze(arr) استفاده کرد.',
            'آرایهٔ freezeشده با Object.freeze: نوشتن مستقیم در ایندکس (frozen[0] = 9) در حالت strict باعث TypeError می‌شود و در حالت غیر strict بی‌اثر است.',
            'اما push، pop، sort و fill روی آرایهٔ freezeشده در هر دو حالت TypeError می‌دهند، چون باید length را تغییر دهند.'
        ],
        code: {
            caption: 'const برای آرایه',
            lang: 'javascript',
            source: `const arr = [1, 2, 3];
arr.push(4);       // مجاز
arr[0] = 10;       // مجاز
console.log(arr);  // [10, 2, 3, 4]

// arr = [9];      // TypeError: Assignment to constant variable.

const frozen = Object.freeze([1, 2, 3]);
frozen[0] = 9;       // در حالت strict: TypeError؛ در حالت غیر strict بی‌اثر
// frozen.push(4);  // TypeError در هر دو حالت (length قابل تغییر نیست)
console.log(frozen); // [1, 2, 3]`
        }
    },
    {
        id: 'js-l73',
        num: '73',
        title: 'JavaScript Sets',
        group: 'JavaScript Sets',
        summary: 'Set مجموعه‌ای از مقادیر یکتاست که هر مقدار فقط یک بار در آن قرار می‌گیرد. Set برای حذف تکراری‌ها و بررسی سریع وجود یک مقدار مناسب است و برخلاف آرایه ایندکس ندارد.',
        points: [
            'Set با new Set() ساخته می‌شود و می‌توان آرایهٔ اولیه به آن داد.',
            'هر مقدار فقط یک بار ذخیره می‌شود؛ مقادیر تکراری خودکار حذف می‌شوند.',
            'add() مقدار می‌افزاید، delete() حذف می‌کند و has() وجود را بررسی می‌کند.',
            'size تعداد اعضا را نشان می‌دهد (نه length).',
            'Set هر نوع مقداری را نگه می‌دارد و برای یکتایی از SameValueZero استفاده می‌کند.'
        ],
        code: {
            caption: 'کار با Set',
            lang: 'javascript',
            source: `const set = new Set([1, 2, 2, 3]);
console.log(set.size);   // 3

set.add(4);
set.add(2);             // تکراری، اثری ندارد
set.delete(1);
console.log(set.has(2)); // true
console.log([...set]);   // [2, 3, 4]

// حذف تکراری‌های آرایه
const unique = [...new Set([1, 1, 2, 3, 3])];
console.log(unique);     // [1, 2, 3]`
        }
    },
    {
        id: 'js-l74',
        num: '74',
        title: 'JavaScript Set Methods',
        group: 'JavaScript Sets',
        summary: 'Set متدهایی برای افزودن، حذف، پاک‌سازی کامل و پیمایش دارد. برای تبدیل به آرایه از spread یا Array.from استفاده می‌شود و پیمایش با forEach و for...of انجام می‌گیرد.',
        points: [
            'add(value) مقدار را می‌افزاید و خود Set را برمی‌گرداند (زنجیره‌پذیر).',
            'delete(value) در صورت حذف true و در صورت نبودن مقدار false برمی‌گرداند.',
            'clear() همهٔ اعضا را پاک می‌کند.',
            'has(value) وجود مقدار را بررسی می‌کند و از indexOf آرایه سریع‌تر است.',
            'keys()، values() و entries() برای پیمایش وجود دارند؛ keys همان values است.'
        ],
        table: {
            headers: ['متد/ویژگی', 'کار'],
            rows: [
                ['add(v)', 'افزودن عضو'],
                ['delete(v)', 'حذف عضو؛ true/false'],
                ['has(v)', 'بررسی وجود'],
                ['clear()', 'حذف همهٔ اعضا'],
                ['size', 'تعداد اعضا'],
                ['forEach(fn)', 'اجرا روی هر عضو']
            ]
        },
        code: {
            caption: 'متدهای Set',
            lang: 'javascript',
            source: `const s = new Set();
s.add('a').add('b').add('a');
console.log(s.size);        // 2

s.forEach(v => console.log(v)); // a, b
for (const v of s) console.log(v);

console.log(s.delete('a')); // true
console.log(s.delete('z')); // false
s.clear();
console.log(s.size);        // 0`
        }
    },
    {
        id: 'js-l75',
        num: '75',
        title: 'JavaScript Set Logic',
        group: 'JavaScript Sets',
        summary: 'با ترکیب Set و متدهای آرایه می‌توان عملیات مجموعه‌ای مثل اجتماع، اشتراک، تفاضل و تفاضل متقارن را پیاده کرد. از ES2025 متدهای آمادهٔ union، intersection، difference و symmetricDifference هم وجود دارند؛ نوشتن دستی آن‌ها را در درس می‌بینیم تا منطقش روشن باشد و در محیط‌های قدیمی‌تر هم کار کند.',
        points: [
            'اجتماع (union): ترکیب دو مجموعه و حذف تکراری‌ها.',
            'اشتراک (intersection): عناصری که در هر دو مجموعه هستند.',
            'تفاضل (difference): عناصر اولی که در دومی نیستند.',
            'تفاضل متقارن: عناصری که فقط در یکی از دو مجموعه هستند.',
            'زیرمجموعه بودن را می‌توان با every و has بررسی کرد.'
        ],
        code: {
            caption: 'عملیات مجموعه‌ای با Set',
            lang: 'javascript',
            source: `const a = new Set([1, 2, 3]);
const b = new Set([3, 4, 5]);

const union = new Set([...a, ...b]);
console.log([...union]);  // [1, 2, 3, 4, 5]

const intersection = new Set([...a].filter(x => b.has(x)));
console.log([...intersection]); // [3]

const difference = new Set([...a].filter(x => !b.has(x)));
console.log([...difference]);   // [1, 2]

const symmetric = new Set(
    [...a].filter(x => !b.has(x)).concat([...b].filter(x => !a.has(x)))
);
console.log([...symmetric]);    // [1, 2, 4, 5]`
        }
    },
    {
        id: 'js-l76',
        num: '76',
        title: 'JavaScript WeakSet',
        group: 'JavaScript Sets',
        summary: 'WeakSet مانند Set است اما فقط شیء را می‌پذیرد و ارجاع‌هایش ضعیف است؛ یعنی اگر جای دیگری به آن شیء ارجاع نباشد، garbage collector می‌تواند آن را آزاد کند. WeakSet پیمایش‌پذیر نیست و size ندارد.',
        points: [
            'عضو WeakSet فقط می‌تواند شیء یا Symbol غیرثبت‌شده باشد؛ مقدارهای اولیه خطا می‌دهند.',
            'ارجاع ضعیف باعث می‌شود عضوی که جای دیگری استفاده نمی‌شود از حافظه آزاد شود.',
            'فقط متدهای add، delete و has وجود دارد؛ پیمایش، forEach و size ندارد.',
            'کاربرد رایج: علامت‌گذاری اشیاء یا نگهداری وضعیت موقت بدون نشت حافظه.',
            'نمی‌توان یک Set را به WeakSet تبدیل کرد و لیست اعضا را گرفت.'
        ],
        code: {
            caption: 'استفاده از WeakSet',
            lang: 'javascript',
            source: `let user = { name: 'علی' };
const visited = new WeakSet();

visited.add(user);
console.log(visited.has(user));  // true

visited.delete(user);
console.log(visited.has(user));  // false

// visited.size          // undefined
// visited.forEach(...) // TypeError: پیمایش‌پذیر نیست

// کاربرد: جلوگیری از پردازش تکراری یک شیء
const processed = new WeakSet();
function handle(obj) {
    if (processed.has(obj)) return;
    processed.add(obj);
    console.log('پردازش شد:', obj.name);
}`
        }
    },
    {
        id: 'js-l77',
        num: '77',
        title: 'JavaScript Set Reference',
        group: 'JavaScript Sets',
        summary: 'این درس مرجع سریع Set و WeakSet است. Set برای مقادیر یکتا و پیمایش‌پذیر مناسب است و WeakSet برای علامت‌گذاری اشیاء بدون جلوگیری از آزادسازی حافظه.',
        points: [
            'Set مقادیر هر نوع، WeakSet فقط شیء.',
            'Set دارای size و پیمایش؛ WeakSet بدون size و بدون پیمایش.',
            'مقایسهٔ برابری در Set از نوع SameValueZero است (NaN با NaN برابر است)؛ WeakSet هم اعضا را بر اساس هویت شیء تشخیص می‌دهد.',
            'تبدیل Set به آرایه با [...set] یا Array.from(set).',
            'WeakSet برای متادیتای موقت روی اشیاء مناسب است، نه برای نگهداری فهرست.'
        ],
        table: {
            headers: ['ویژگی', 'Set', 'WeakSet'],
            rows: [
                ['نوع اعضا', 'هر مقدار', 'فقط شیء'],
                ['size', 'دارد', 'ندارد'],
                ['پیمایش', 'دارد', 'ندارد'],
                ['add / delete / has', 'دارد', 'دارد'],
                ['clear', 'دارد', 'ندارد'],
                ['ارجاع', 'قوی', 'ضعیف']
            ]
        },
        code: {
            caption: 'مقایسهٔ Set و WeakSet',
            lang: 'javascript',
            source: `const s = new Set([NaN, NaN]);
console.log(s.size);      // 1 (NaN یکتا شمرده می‌شود)

const ws = new WeakSet();
const obj = {};
ws.add(obj);
console.log(ws.has(obj)); // true
// ws.add(1);             // TypeError: Invalid value used in weak set`
        }
    },
    {
        id: 'js-l78',
        num: '78',
        title: 'JavaScript Maps',
        group: 'JavaScript Maps',
        summary: 'Map مجموعه‌ای از جفت کلید-مقدار است که در آن کلید می‌تواند هر نوعی باشد (حتی شیء یا تابع). Map ترتیب درج را حفظ می‌کند و برای داده‌های کلید-مقدار سریع و مطمئن‌تر از شیء معمولی است.',
        points: [
            'Map با new Map() ساخته می‌شود و می‌توان آرایه‌ای از جفت‌ها به آن داد.',
            'کلید می‌تواند هر نوعی باشد: رشته، عدد، شیء یا حتی NaN.',
            'set(key, value) مقدار می‌گذارد و get(key) مقدار را می‌گیرد.',
            'has(key) وجود کلید و delete(key) حذف آن را انجام می‌دهد.',
            'size تعداد جفت‌ها و Map ترتیب درج را حفظ می‌کند.'
        ],
        code: {
            caption: 'ساخت و استفاده از Map',
            lang: 'javascript',
            source: `const map = new Map();
map.set('name', 'سارا');
map.set(1, 'عدد یک');
map.set({ id: 1 }, 'شیء');

console.log(map.get('name'));  // سارا
console.log(map.size);         // 3
console.log(map.has(1));       // true
map.delete(1);

const ages = new Map([
    ['علی', 22],
    ['مریم', 19]
]);
console.log(ages.get('مریم')); // 19`
        }
    },
    {
        id: 'js-l79',
        num: '79',
        title: 'JavaScript Map Methods',
        group: 'JavaScript Maps',
        summary: 'Map متدهای کامل برای کار با جفت‌ها دارد: set و get برای نوشتن و خواندن، has و delete برای بررسی و حذف، clear برای پاک کردن و forEach و entries/keys/values برای پیمایش.',
        points: [
            'set() خود Map را برمی‌گرداند و زنجیره‌پذیر است.',
            'get() برای کلید ناموجود undefined برمی‌گرداند.',
            'entries() جفت‌های [key, value] را می‌دهد و روش اصلی پیمایش است.',
            'keys() و values() فقط کلیدها یا مقدارها را پیمایش می‌کنند.',
            'forEach(callback) به ترتیب callback(value, key, map) آرگومان می‌گیرد؛ برخلاف آرایه اول value است.'
        ],
        table: {
            headers: ['متد/ویژگی', 'کار'],
            rows: [
                ['set(k, v)', 'گذاشتن/تغییر مقدار'],
                ['get(k)', 'گرفتن مقدار'],
                ['has(k)', 'بررسی وجود کلید'],
                ['delete(k)', 'حذف کلید'],
                ['clear()', 'حذف همه'],
                ['size', 'تعداد جفت‌ها'],
                ['forEach(fn)', 'پیمایش با (value, key)']
            ]
        },
        code: {
            caption: 'متدهای Map و پیمایش',
            lang: 'javascript',
            source: `const m = new Map();
m.set('a', 1).set('b', 2);
console.log(m.get('a'));    // 1
console.log(m.get('z'));    // undefined

for (const [key, value] of m) {
    console.log(key, value); // a 1 / b 2
}

m.forEach((value, key) => console.log(key, value));

console.log([...m.keys()]);    // ['a', 'b']
console.log([...m.values()]);  // [1, 2]`
        }
    },
    {
        id: 'js-l80',
        num: '80',
        title: 'JavaScript WeakMap',
        group: 'JavaScript Maps',
        summary: 'WeakMap مانند Map است اما کلیدها فقط شیء هستند و ارجاع به آن‌ها ضعیف است. WeakMap پیمایش‌پذیر نیست و size ندارد و برای افزودن دادهٔ خصوصی به اشیاء بدون جلوگیری از آزادسازی حافظه استفاده می‌شود.',
        points: [
            'کلید WeakMap حتماً باید شیء باشد؛ رشته و عدد خطا می‌دهند.',
            'ارجاع ضعیف: وقتی کلید جای دیگری استفاده نشود، کل جفت از حافظه آزاد می‌شود.',
            'فقط set، get، has و delete وجود دارد؛ پیمایش و size ندارد.',
            'کاربرد: دادهٔ خصوصی یا کش روی اشیاء و نمونه‌های کلاس.',
            'همان WeakMap نمی‌تواند پیمایش شود و لیست کلیدها را نمی‌توان گرفت.'
        ],
        code: {
            caption: 'دادهٔ خصوصی با WeakMap',
            lang: 'javascript',
            source: `const privateData = new WeakMap();

class Person {
    constructor(name) {
        this.name = name;              // عمومی
        privateData.set(this, {});     // خصوصی
    }
    setSecret(secret) {
        privateData.get(this).secret = secret;
    }
    getSecret() {
        return privateData.get(this).secret;
    }
}

const p = new Person('علی');
p.setSecret('کد 123');
console.log(p.getSecret()); // کد 123
console.log(p.secret);      // undefined`
        }
    },
    {
        id: 'js-l81',
        num: '81',
        title: 'JavaScript Map Reference',
        group: 'JavaScript Maps',
        summary: 'این درس مرجع سریع Map و WeakMap است. Map برای جفت کلید-مقدار با کلیدهای هر نوع و ترتیب درج مناسب است و WeakMap برای دادهٔ وابسته به اشیاء بدون نشت حافظه.',
        points: [
            'کلید Map هر نوع؛ کلید WeakMap فقط شیء.',
            'Map پیمایش‌پذیر و دارای size؛ WeakMap نه.',
            'برابری کلیدها با SameValueZero؛ NaN با NaN برابر است.',
            'Object.fromEntries(map) و Object.entries(obj) برای تبدیل متقابل (فقط با کلیدهای رشته‌ای).',
            'برای شمارش فراوانی مقادیر، Map با کلیدهای غیررشته‌ای انتخاب خوبی است.'
        ],
        table: {
            headers: ['ویژگی', 'Map', 'WeakMap'],
            rows: [
                ['نوع کلید', 'هر نوع', 'فقط شیء'],
                ['size', 'دارد', 'ندارد'],
                ['پیمایش', 'دارد', 'ندارد'],
                ['set / get / has / delete', 'دارد', 'دارد'],
                ['clear', 'دارد', 'ندارد'],
                ['ارجاع به کلید', 'قوی', 'ضعیف']
            ]
        },
        code: {
            caption: 'تبدیل بین Map و Object',
            lang: 'javascript',
            source: `const obj = { a: 1, b: 2 };
const map = new Map(Object.entries(obj));
console.log(map.get('a'));          // 1

const back = Object.fromEntries(map);
console.log(back);                 // { a: 1, b: 2 }

const counts = new Map();
for (const w of ['a', 'b', 'a']) {
    counts.set(w, (counts.get(w) || 0) + 1);
}
console.log(counts.get('a'));      // 2`
        }
    },
    {
        id: 'js-l82',
        num: '82',
        title: 'JavaScript Loops',
        group: 'JavaScript Iterations',
        summary: 'در بخش Iterations، حلقه‌ها ابزار پیمایش روی ساختارهای داده‌ای هستند. for...of برای پیمایش مقادیر iterable مثل آرایه، رشته، Map و Set و for...in برای پیمایش کلیدهای شیء به کار می‌رود.',
        points: [
            'for...of روی مقادیر iterable پیمایش می‌کند و با break/continue قابل کنترل است.',
            'for...in روی کلیدهای شمارش‌پذیر شیء پیمایش می‌کند و برای آرایه توصیه نمی‌شود.',
            'ساختارهای iterable: آرایه، رشته، Map، Set، NodeList و آرگومان‌های تابع.',
            'for...of نمی‌تواند روی شیء معمولی پیمایش کند، مگر با Object.entries یا Object.values.',
            'انتخاب حلقه به داده بستگی دارد: of برای مقادیر، in برای کلیدها.'
        ],
        code: {
            caption: 'for...of در برابر for...in',
            lang: 'javascript',
            source: `const arr = [10, 20, 30];
for (const v of arr) console.log(v);   // 10, 20, 30
for (const i in arr) console.log(i);   // 0, 1, 2 (رشته)

const person = { name: 'علی', age: 22 };
for (const key in person) {
    console.log(key, person[key]);      // name علی / age 22
}
for (const [k, v] of Object.entries(person)) {
    console.log(k, v);
}

for (const ch of 'abc') console.log(ch); // a, b, c`
        }
    },
    {
        id: 'js-l83',
        num: '83',
        title: 'JavaScript Iterables',
        group: 'JavaScript Iterations',
        summary: 'ساختار iterable ساختاری است که با متد Symbol.iterator یک iterator می‌دهد و با for...of قابل پیمایش است. آرایه، رشته، Map و Set از پیش iterable هستند و می‌توان اشیاء خودمان را هم iterable کنیم.',
        points: [
            'قرارداد برای iterable بودن، داشتن متد Symbol.iterator است.',
            'for...of، spread و Array.from() روی iterable کار می‌کنند.',
            'رشته به‌صورت نویسه‌به‌نویسه و Map به‌صورت جفت [key, value] پیمایش می‌شود.',
            'برای iterable کردن شیء، باید Symbol.iterator را پیاده کنید که iterator برگرداند.',
            'iterator شیئی است با متد next() که { value, done } برمی‌گرداند.'
        ],
        code: {
            caption: 'ساخت شیء iterable',
            lang: 'javascript',
            source: `const range = {
    from: 1,
    to: 3,
    [Symbol.iterator]() {
        let cur = this.from;
        const last = this.to;
        return {
            next() {
                return cur <= last
                    ? { value: cur++, done: false }
                    : { value: undefined, done: true };
            }
        };
    }
};

for (const n of range) console.log(n); // 1, 2, 3
console.log([...range]);               // [1, 2, 3]`
        },
        tip: 'کلمهٔ «پروتکل» یعنی قرارداد؛ برای iterable بودن کافی است متد Symbol.iterator وجود داشته باشد و یک iterator (شیئی با next()) برگرداند.'
    },
    {
        id: 'js-l84',
        num: '84',
        title: 'JavaScript Iterators',
        group: 'JavaScript Iterations',
        summary: 'iterator شیئی است با متد next() که هر بار یک نتیجهٔ { value, done } برمی‌گرداند. هر iterator با متد Symbol.iterator از یک iterable گرفته می‌شود و می‌توان آن را به‌صورت دستی پیمایش کرد.',
        points: [
            'next() هر بار شیء { value, done } برمی‌گرداند؛ done یعنی پایان.',
            'iterator را می‌توان با فراخوانی دستی next() کنترل کرد.',
            'for...of به‌محض اینکه next() مقدار done: true برگرداند متوقف می‌شود.',
            'iteratorها حالت‌دار (stateful) هستند و یک بار مصرف می‌شوند.',
            'برای پیمایش دوباره باید iterator جدیدی از iterable بگیرید.'
        ],
        code: {
            caption: 'پیمایش دستی با iterator',
            lang: 'javascript',
            source: `const arr = ['a', 'b'];
const it = arr[Symbol.iterator]();

console.log(it.next()); // { value: 'a', done: false }
console.log(it.next()); // { value: 'b', done: false }
console.log(it.next()); // { value: undefined, done: true }

// iterator جدید برای پیمایش دوباره
const it2 = arr[Symbol.iterator]();
console.log(it2.next().value); // a`
        }
    },
    {
        id: 'js-l85',
        num: '85',
        title: 'JavaScript Generators',
        group: 'JavaScript Iterations',
        summary: 'تابع generator با علامت * تعریف می‌شود و با yield می‌تواند اجرا را متوقف و از همان‌جا ادامه دهد. generator همیشه یک iterator برمی‌گرداند و برای تولید دنباله‌های تنبل (lazy) و پیمایش‌های سفارشی مناسب است.',
        points: [
            'function* نام() یک generator می‌سازد؛ فراخوانی آن بدنه را اجرا نمی‌کند بلکه iterator می‌دهد.',
            'yield هر بار یک مقدار تحویل می‌دهد و اجرا را تا next() بعدی متوقف می‌کند.',
            'yield* مقادیر یک iterable دیگر را به‌صورت تنبل منتقل می‌کند.',
            'return در generator باعث done: true می‌شود و مقدارش در value قرار می‌گیرد.',
            'کاربرد: دنباله‌های بی‌نهایت، پیمایش درخت‌ها و پیاده‌سازی iterator سفارشی.'
        ],
        code: {
            caption: 'generator ساده و دنبالهٔ بی‌نهایت',
            lang: 'javascript',
            source: `function* gen() {
    yield 1;
    yield 2;
    yield 3;
}
const g = gen();
console.log(g.next()); // { value: 1, done: false }
console.log(g.next()); // { value: 2, done: false }
console.log(g.next()); // { value: 3, done: false }
console.log(g.next()); // { value: undefined, done: true }

for (const n of gen()) console.log(n); // 1, 2, 3

function* naturals() {
    let n = 1;
    while (true) yield n++;
}
const it = naturals();
console.log(it.next().value); // 1
console.log(it.next().value); // 2`
        }
    },
    {
        id: 'js-l86',
        num: '86',
        title: 'JavaScript Math',
        group: 'JavaScript Math',
        summary: 'شیء Math توابع و ثابت‌های ریاضی را فراهم می‌کند. Math یک شیء ثابت است (constructor نیست) و همهٔ متدهایش مستقیم روی Math صدا زده می‌شود.',
        points: [
            'Math.PI عدد پی و Math.E عدد e را می‌دهد.',
            'round(x) گرد کردن به نزدیک‌ترین عدد، floor(x) به پایین و ceil(x) به بالا.',
            'abs(x) قدر مطلق، pow(x, y) توان و sqrt(x) جذر.',
            'min() و max() کوچک‌ترین و بزرگ‌ترین بین چند آرگومان را می‌دهند.',
            'Math.random() عددی تصادفی بین 0 (شامل) و 1 (غیرشامل) می‌دهد.'
        ],
        table: {
            headers: ['متد', 'نمونه', 'نتیجه'],
            rows: [
                ['round(4.6)', 'Math.round(4.6)', '5'],
                ['floor(4.9)', 'Math.floor(4.9)', '4'],
                ['ceil(4.1)', 'Math.ceil(4.1)', '5'],
                ['trunc(4.9)', 'Math.trunc(4.9)', '4'],
                ['abs(-3)', 'Math.abs(-3)', '3'],
                ['pow(2, 10)', 'Math.pow(2, 10)', '1024'],
                ['sqrt(25)', 'Math.sqrt(25)', '5']
            ]
        },
        code: {
            caption: 'توابع پرکاربرد Math',
            lang: 'javascript',
            source: `console.log(Math.PI);        // 3.141592653589793
console.log(Math.round(4.6));   // 5
console.log(Math.floor(4.9));   // 4
console.log(Math.ceil(4.1));    // 5
console.log(Math.trunc(-4.9));  // -4
console.log(Math.abs(-3));      // 3
console.log(Math.pow(2, 10));   // 1024
console.log(Math.sqrt(25));     // 5
console.log(Math.max(1, 5, 3)); // 5
console.log(Math.min(1, 5, 3)); // 1`
        }
    },
    {
        id: 'js-l87',
        num: '87',
        title: 'JavaScript Math Reference',
        group: 'JavaScript Math',
        summary: 'این درس مرجع کامل‌تر Math است؛ از گرد کردن و علامت تا لگاریتم، مثلثات و ثابت‌ها. همهٔ متدها مستقیم روی Math صدا زده می‌شوند و Math constructor نیست.',
        points: [
            'sign(x) علامت عدد را با 1-، 0 یا 1 برمی‌گرداند.',
            'cbrt(x) جذر سوم، hypot(...) ریشهٔ مجموع مربعات و exp/log لگاریتم طبیعی.',
            'sin، cos، tan و atan2 توابع مثلثاتی با ورودی و خروجی رادیان.',
            'log2(x) و log10(x) لگاریتم در پایهٔ 2 و 10 هستند.',
            'ثابت‌ها: Math.PI، Math.E، Math.LN2، Math.LN10 و Math.SQRT2.'
        ],
        table: {
            headers: ['متد', 'کار'],
            rows: [
                ['sign(x)', 'علامت عدد'],
                ['cbrt(x)', 'جذر سوم'],
                ['hypot(a, b)', 'طول وتر'],
                ['exp(x)', 'e به توان x'],
                ['log(x)', 'لگاریتم طبیعی'],
                ['log2(x) / log10(x)', 'لگاریتم پایه 2 و 10'],
                ['sin / cos / tan', 'مثلثات (رادیان)'],
                ['atan2(y, x)', 'زاویهٔ نقطه']
            ]
        },
        code: {
            caption: 'متدهای بیشتر Math',
            lang: 'javascript',
            source: `console.log(Math.sign(-5));       // -1
console.log(Math.cbrt(27));       // 3
console.log(Math.hypot(3, 4));    // 5
console.log(Math.exp(1));         // 2.718281828459045
console.log(Math.log(Math.E));    // 1
console.log(Math.log2(8));        // 3
console.log(Math.log10(1000));    // 3

console.log(Math.sin(0));         // 0
console.log(Math.cos(0));         // 1
console.log(Math.atan2(1, 1) * 180 / Math.PI); // 45`
        }
    },
    {
        id: 'js-l88',
        num: '88',
        title: 'JavaScript Math Random',
        group: 'JavaScript Math',
        summary: 'Math.random() عددی اعشاری تصادفی در بازهٔ [0, 1) می‌دهد. برای گرفتن عدد صحیح تصادفی در بازهٔ دلخواه باید آن را مقیاس و گرد کرد. این توابع برای امنیت مناسب نیستند.',
        points: [
            'Math.random() هر بار عددی متفاوت و بزرگ‌تر یا برابر 0 و کوچک‌تر از 1 می‌دهد.',
            'عدد صحیح تصادفی از min تا max شامل هر دو: Math.floor(Math.random() * (max - min + 1)) + min.',
            'برای بازهٔ اعشاری دلخواه: Math.random() * (max - min) + min.',
            'برای مقادیر امنیتی مثل توکن از crypto.getRandomValues استفاده کنید، نه Math.random().',
            'Math.random() توزیع یکنواخت دارد اما قطعاً رمزنگارانه نیست.'
        ],
        code: {
            caption: 'اعداد تصادفی',
            lang: 'javascript',
            source: `console.log(Math.random());        // مثلاً 0.7213

// عدد صحیح از 1 تا 6 (تاس)
function rollDie() {
    return Math.floor(Math.random() * 6) + 1;
}
console.log(rollDie());

// بازهٔ دلخواه [min, max] صحیح
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomInt(10, 20));

// انتخاب عنصر تصادفی از آرایه
const items = ['a', 'b', 'c'];
console.log(items[Math.floor(Math.random() * items.length)]);`
        }
    }
);
