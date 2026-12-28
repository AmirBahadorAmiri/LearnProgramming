COURSE_LESSONS.push(
    {
        id: 'js-l255',
        num: '255',
        title: 'Meta Programming',
        group: 'JavaScript Meta Programming and Proxy',
        summary: 'فرابرنامه‌نویسی (metaprogramming) یعنی کدی که رفتار خود زبان را کنترل یا تغییر می‌دهد: تعریف ویژگی‌ها، تغییر prototype، وابستادن به عملیات شیء (Proxy) و اجرای کد پویا. ابزارهای اصلی Symbol، Reflect، Proxy و eval هستند.',
        points: [
            'Symbol نوعی است برای کلیدهای یکتا و متدهای خاص مثل Symbol.iterator و Symbol.toStringTag.',
            'با Object.defineProperty می‌توان رفتار خواندن/نوشتن یک ویژگی را تنظیم کرد.',
            'Reflect مجموعهٔ متدهای سطح پایین برای کار با شیء است و پایهٔ Proxy.',
            'Proxy اجازه می‌دهد عملیات شیء (گرفتن، گذاشتن، حذف و...) رهگیری شود.',
            'eval و new Function کد پویا اجرا می‌کنند اما خطرناک‌اند و توصیه نمی‌شوند.'
        ],
        table: {
            headers: ['ابزار', 'کار'],
            rows: [
                ['Symbol', 'کلید یکتا و متادیتای خاص'],
                ['Object.defineProperty', 'تنظیم دقیق ویژگی'],
                ['Reflect', 'عملیات پایهٔ شیء به‌صورت تابع'],
                ['Proxy', 'رهگیری عملیات شیء'],
                ['eval / Function', 'اجرای کد پویا (خطرناک)']
            ]
        },
        code: {
            caption: 'Symbol و ویژگی خاص',
            lang: 'javascript',
            source: `const id = Symbol('id');

const user = { name: 'علی' };
user[id] = 42;
console.log(user[id]);             // 42
console.log(Object.keys(user));    // ['name'] (Symbol دیده نمی‌شود)
console.log(Object.getOwnPropertySymbols(user).length); // 1

// متادیتای خاص
class Wallet {
    static [Symbol.hasInstance](obj) {
        return obj && typeof obj.balance === 'number';
    }
    get [Symbol.toStringTag]() { return 'Wallet'; }
}
console.log({ balance: 0 } instanceof Wallet); // true
console.log(Object.prototype.toString.call(new Wallet())); // [object Wallet]`
        },
        tip: 'Symbolها با «توضیح» ساخته می‌شوند اما توضیح فقط برای دیباگ است؛ هر Symbol یکتاست حتی با توضیح یکسان.'
    },
    {
        id: 'js-l256',
        num: '256',
        title: 'Meta Reflect',
        group: 'JavaScript Meta Programming and Proxy',
        summary: 'Reflect شیئی است که عملیات سطح پایین روی شیء را به‌صورت تابع ارائه می‌دهد: Reflect.get، Reflect.set، Reflect.has، Reflect.deleteProperty، Reflect.apply و Reflect.construct. این متدها همان رفتار پیش‌فرض را پیاده می‌کنند و در Proxyها برای «ارسال به رفتار اصلی» استفاده می‌شوند.',
        points: [
            'Reflect.get(obj, key) معادل obj[key] و Reflect.set معادل انتساب است.',
            'Reflect.has(obj, key) معادل عملگر in و Reflect.deleteProperty معادل delete.',
            'Reflect.ownKeys(obj) همهٔ کلیدها (رشته و Symbol) را می‌دهد.',
            'Reflect.apply(fn, this, args) و Reflect.construct(Fn, args) جای call/apply/new.',
            'متدهایی از Reflect که در شکل عادی خطا می‌دهند (مثل set، deleteProperty، has و setPrototypeOf) به‌جای پرتاب خطا مقدار boolean (موفق/ناموفق) برمی‌گردانند.'
        ],
        table: {
            headers: ['عملیات', 'معادل Reflect'],
            rows: [
                ['obj[k]', 'Reflect.get(obj, k)'],
                ['obj[k] = v', 'Reflect.set(obj, k, v)'],
                ['k in obj', 'Reflect.has(obj, k)'],
                ['delete obj[k]', 'Reflect.deleteProperty(obj, k)'],
                ['Object.keys + symbols', 'Reflect.ownKeys(obj)'],
                ['fn.apply(t, a)', 'Reflect.apply(fn, t, a)'],
                ['new Fn(...a)', 'Reflect.construct(Fn, a)']
            ]
        },
        code: {
            caption: 'Reflect در عمل',
            lang: 'javascript',
            source: `const obj = { a: 1 };

console.log(Reflect.get(obj, 'a'));         // 1
console.log(Reflect.set(obj, 'b', 2));       // true
console.log(Reflect.has(obj, 'b'));          // true
console.log(Reflect.deleteProperty(obj, 'b')); // true
console.log(Reflect.ownKeys(obj));           // ['a']

function Person(name) { this.name = name; }
const p = Reflect.construct(Person, ['سارا']);
console.log(p.name);                         // سارا

const frozen = Object.freeze({ x: 1 });
console.log(Reflect.set(frozen, 'x', 2));    // false (به‌جای خطا)`
        }
    },
    {
        id: 'js-l257',
        num: '257',
        title: 'Meta Proxy',
        group: 'JavaScript Meta Programming and Proxy',
        summary: 'Proxy شیئی است که عملیات روی یک شیء هدف را رهگیری (intercept) می‌کند. با تعریف trapهایی مثل get، set و has می‌توان قبل از هر عملیات کد اجرا کرد: اعتبارسنجی، لاگ، مقدار پیش‌فرض و کارهای پیشرفتهٔ دیگر.',
        points: [
            'new Proxy(target, handler) شیء proxy می‌سازد؛ handler شیئی از trapهاست.',
            'trapهای رایج: get، set، has، deleteProperty، ownKeys و apply.',
            'هر trap اگر تعریف نشود، عملیات مستقیم به target می‌رود.',
            'برای رفتار پیش‌فرض داخل trap از Reflect استفاده کنید.',
            'proxy هویت target را تغییر نمی‌دهد؛ فقط رفتار دسترسی را می‌پوشاند.'
        ],
        code: {
            caption: 'Proxy با اعتبارسنجی و لاگ',
            lang: 'javascript',
            source: `const user = { name: 'علی', age: 22 };

const guarded = new Proxy(user, {
    get(target, key) {
        if (!(key in target)) {
            console.warn('ویژگی ناشناخته:', String(key));
            return undefined;
        }
        return Reflect.get(target, key);
    },
    set(target, key, value) {
        if (key === 'age' && !Number.isInteger(value)) {
            throw new TypeError('سن باید عدد صحیح باشد');
        }
        return Reflect.set(target, key, value);
    }
});

console.log(guarded.name);   // علی
guarded.age = 30;            // مجاز
// guarded.age = 'x';        // TypeError
guarded.unknown;             // هشدار

// proxy تابع
const logFn = new Proxy(function sum(a, b) { return a + b; }, {
    apply(target, thisArg, args) {
        console.log('فراخوانی با', args);
        return Reflect.apply(target, thisArg, args);
    }
});
console.log(logFn(1, 2));    // 3`
        }
    },
    {
        id: 'js-l258',
        num: '258',
        title: 'Meta Reference',
        group: 'JavaScript Meta Programming and Proxy',
        summary: 'این درس مرجع سریع ابزارهای فرابرنامه‌نویسی است: متدهای Reflect و فهرست trapهای Proxy با کاربرد هرکدام.',
        points: [
            'Reflect: get، set، has، deleteProperty، ownKeys، apply، construct، getPrototypeOf و setPrototypeOf.',
            'Proxy trapهای شیء: get، set، has، deleteProperty، ownKeys، getOwnPropertyDescriptor و defineProperty.',
            'Proxy trapهای تابع: apply و construct.',
            'Proxy.revocable(target, handler) یک proxy با امکان لغو می‌سازد و شیء { proxy, revoke } را برمی‌گرداند.',
            'Proxy روی Symbol.iterator و toStringTag هم اثر دارد.'
        ],
        table: {
            headers: ['trap', 'عملیات رهگیری‌شده'],
            rows: [
                ['get', 'proxy.key'],
                ['set', 'proxy.key = v'],
                ['has', 'key in proxy'],
                ['deleteProperty', 'delete proxy.key'],
                ['ownKeys', 'Object.keys(proxy)'],
                ['apply', 'proxy()'],
                ['construct', 'new proxy()'],
                ['getPrototypeOf', 'Object.getPrototypeOf(proxy)']
            ]
        },
        code: {
            caption: 'proxy قابل لغو و شمارش عملیات',
            lang: 'javascript',
            source: `let stats = { get: 0, set: 0 };
const data = new Proxy({ a: 1 }, {
    get(t, k) { stats.get++; return Reflect.get(t, k); },
    set(t, k, v) { stats.set++; return Reflect.set(t, k, v); }
});

data.a;
data.b = 2;
console.log(stats);   // { get: 1, set: 1 }

// proxy قابل لغو
const { proxy, revoke } = Proxy.revocable({ x: 1 }, {});
console.log(proxy.x);  // 1
revoke();
// proxy.x;             // TypeError: proxy revoked`
        }
    },
    {
        id: 'js-l259',
        num: '259',
        title: 'Typed Arrays',
        group: 'JavaScript Typed Arrays',
        summary: 'Typed Array آرایه‌ای از اعداد با نوع ثابت (مثل Int8Array یا Float64Array) روی یک حافظهٔ خام (ArrayBuffer) است. Typed Arrayها برای کار با دادهٔ باینری، فایل، شبکه و WebGL استفاده می‌شوند و از آرایهٔ معمولی سریع‌تر و کم‌مصرف‌ترند.',
        points: [
            'هر Typed Array یک نما (view) روی یک ArrayBuffer است.',
            'نوع‌ها: Int8/16/32، Uint8/16/32، Float32/64، BigInt64 و BigUint64.',
            'طول ثابت است و نمی‌توان آن را با push افزایش داد.',
            'مقادیر خارج از محدوده به نوع تبدیل (wrap) می‌شوند.',
            'متدهای آرایه مثل map، filter، slice و set وجود دارند.'
        ],
        table: {
            headers: ['نوع', 'بایت هر عنصر', 'محدوده'],
            rows: [
                ['Int8Array', '1', '128- تا 127'],
                ['Uint8Array', '1', '0 تا 255'],
                ['Int16Array', '2', '32768- تا 32767'],
                ['Uint32Array', '4', '0 تا 4294967295'],
                ['Float32Array', '4', 'اعشاری تک‌دقت'],
                ['Float64Array', '8', 'اعشاری دوبل']
            ]
        },
        code: {
            caption: 'ساخت و کار با Typed Array',
            lang: 'javascript',
            source: `const bytes = new Uint8Array(4);     // [0, 0, 0, 0]
bytes[0] = 255;
bytes[1] = 256;                        // wrap به 0
bytes[2] = -1;                         // wrap به 255
console.log(bytes);                    // [255, 0, 255, 0]
console.log(bytes.length);             // 4
console.log(bytes.BYTES_PER_ELEMENT);  // 1

const ints = new Int32Array([1, 2, 3]);
console.log(ints[1]);                  // 2
console.log(ints.map(n => n * 2));     // [2, 4, 6]
console.log(ints.slice(1));            // [2, 3]

// از ArrayBuffer
const buf = new ArrayBuffer(8);
const view = new Int16Array(buf);
console.log(view.length);              // 4`
        },
        tip: "برای دادهٔ متنی از Uint8Array با TextEncoder استفاده کنید: new TextEncoder().encode('سلام')."
    },
    {
        id: 'js-l260',
        num: '260',
        title: 'Typed Array Methods',
        group: 'JavaScript Typed Arrays',
        summary: 'Typed Arrayها بیشتر متدهای آرایه را دارند (map، filter، slice، indexOf، set، subarray) اما بدون push/pop و بدون تغییر طول. چند متد مخصوص هم دارند: set برای کپی سریع، subarray برای نمای زیرمجموعه و sort که به‌صورت عددی مرتب می‌کند.',
        points: [
            'set(otherTypedArray, offset) کپی سریع در همان حافظه.',
            'subarray(begin, end) نما روی بخشی از همان buffer می‌دهد (بدون کپی).',
            'slice کپی می‌کند ولی subarray فقط نما می‌دهد.',
            'sort() به‌صورت عددی مرتب می‌کند، نه رشته‌ای.',
            'fill، copyWithin، reverse، find، includes و reduce هم موجودند.'
        ],
        table: {
            headers: ['متد', 'کار', 'کپی حافظه؟'],
            rows: [
                ['set(arr, offset)', 'کپی مقدارها', 'بله'],
                ['subarray(b, e)', 'نمای زیرمجموعه', 'خیر'],
                ['slice(b, e)', 'برش', 'بله'],
                ['sort()', 'مرتب‌سازی عددی', 'درجا'],
                ['fill(v)', 'پر کردن', 'درجا'],
                ['copyWithin()', 'کپی در خودش', 'درجا']
            ]
        },
        code: {
            caption: 'متدهای Typed Array',
            lang: 'javascript',
            source: `const a = new Int32Array([3, 1, 2]);
a.sort();
console.log(a);              // [1, 2, 3] (عددی، نه رشته‌ای)

const b = new Int32Array(5);
b.set(a, 1);                 // از ایندکس 1
console.log(b);              // [0, 1, 2, 3, 0]

const sub = b.subarray(1, 4);
console.log(sub);            // [1, 2, 3]
sub[0] = 99;
console.log(b[1]);           // 99 (همان حافظه)

const copy = b.slice(1, 4);
copy[0] = -1;
console.log(b[1]);           // 99 (کپی جدا)

console.log(a.filter(n => n > 1));     // [2, 3]
console.log(a.reduce((s, n) => s + n)); // 6`
        }
    },
    {
        id: 'js-l261',
        num: '261',
        title: 'Typed Array Reference',
        group: 'JavaScript Typed Arrays',
        summary: 'این درس مرجع سریع Typed Arrayها است: فهرست نوع‌ها، ویژگی‌ها و متدهای پرکاربرد.',
        points: [
            'ویژگی‌ها: length، byteLength، byteOffset، buffer و BYTES_PER_ELEMENT.',
            'روش‌های ساخت: از طول، از آرایه، از ArrayBuffer و از iterable.',
            'متدهای آرایه: map، filter، slice، sort، fill، indexOf، includes و reduce.',
            'متدهای مخصوص: set، subarray و copyWithin.',
            'ArrayBuffer.isView(x) بررسی می‌کند که x نمای حافظه است یا نه.'
        ],
        table: {
            headers: ['ویژگی/متد', 'کار'],
            rows: [
                ['length', 'تعداد عنصر'],
                ['byteLength', 'تعداد بایت'],
                ['byteOffset', 'شروع نما در buffer'],
                ['buffer', 'ArrayBuffer زیرین'],
                ['BYTES_PER_ELEMENT', 'بایت هر عنصر'],
                ['set(arr, offset)', 'کپی سریع'],
                ['subarray(b, e)', 'نما بدون کپی'],
                ['ArrayBuffer.isView(x)', 'آیا x نماست؟']
            ]
        },
        code: {
            caption: 'مرجع سریع Typed Array',
            lang: 'javascript',
            source: `const buf = new ArrayBuffer(16);
const v = new Int32Array(buf, 4, 2);   // از بایت 4، دو عنصر

console.log(v.length);              // 2
console.log(v.byteLength);          // 8
console.log(v.byteOffset);          // 4
console.log(v.buffer === buf);      // true
console.log(Int32Array.BYTES_PER_ELEMENT); // 4
console.log(ArrayBuffer.isView(v)); // true
console.log(ArrayBuffer.isView([])); // false

// ساخت از iterable و تبدیل مقدارها
console.log(new Uint8Array(new Set([1, 2])));     // [1, 2]
console.log(new Uint8Array([NaN, 1.9]));          // [0, 1] (NaN → 0، اعشار بریده می‌شود)
console.log(new Uint8Array('3'));                 // [0, 0, 0] (رشته به‌عنوان طول)
console.log(new TextEncoder().encode('AB'));      // [65, 66]`
        }
    },
    {
        id: 'js-l262',
        num: '262',
        title: 'Array Buffers',
        group: 'JavaScript Typed Arrays',
        summary: 'ArrayBuffer یک بلوک خام حافظه با طول ثابت است. خودش هیچ متدی برای خواندن و نوشتن ندارد و همیشه از طریق یک نما (Typed Array یا DataView) استفاده می‌شود. برای دادهٔ باینری از fetch، فایل و WebSocket هم ArrayBuffer به دست می‌آید.',
        points: [
            'new ArrayBuffer(n) یک بافر n بایتی خالی (صفر) می‌سازد.',
            'ArrayBuffer مستقیم قابل خواندن/نوشتن نیست؛ باید نما ساخت.',
            'byteLength طول بافر و slice کپی بخشی از آن است.',
            'یک بافر را می‌توان به چند نما با نوع‌های مختلف داد.',
            'fetch().arrayBuffer() و file.arrayBuffer() دادهٔ باینری می‌دهند.'
        ],
        code: {
            caption: 'ArrayBuffer و نماها',
            lang: 'javascript',
            source: `const buf = new ArrayBuffer(8);
console.log(buf.byteLength);     // 8

// دو نما روی یک بافر
const bytes = new Uint8Array(buf);
const ints = new Int32Array(buf);

ints[0] = 0x01020304;            // 16909060
console.log(bytes[0], bytes[1], bytes[2], bytes[3]); // 4 3 2 1 (little-endian)

// کپی بخشی
const part = buf.slice(0, 4);
console.log(part.byteLength);    // 4
console.log(part === buf);       // false

// دادهٔ باینری از شبکه
async function loadImage(url) {
    const res = await fetch(url);
    const buffer = await res.arrayBuffer();
    return new Uint8Array(buffer);
}`
        },
        tip: 'ترتیب بایت‌ها (endianness) در اکثر دستگاه‌ها little-endian است؛ برای قالب‌های باینری مشخص از DataView استفاده کنید.'
    },
    {
        id: 'js-l263',
        num: '263',
        title: 'DataViews',
        group: 'JavaScript Typed Arrays',
        summary: 'DataView نمای انعطاف‌پذیری روی ArrayBuffer است که می‌تواند در هر offset و با هر نوع عدد بخواند و بنویسد و ترتیب بایت (endianness) را هم مشخص کند. برای خواندن فرمت‌های باینری مثل PNG، MP3 و هدرهای شبکه مناسب است.',
        points: [
            'new DataView(buffer, byteOffset, byteLength) نما می‌سازد.',
            'خواندن: getInt8، getUint16، getInt32، getFloat32، getFloat64 و... هرکدام با offset.',
            'نوشتن: setInt16، setUint32 و... با offset و مقدار.',
            'آرگومان سوم littleEndian (true/false) ترتیب بایت را تعیین می‌کند.',
            'برخلاف Typed Array، یک DataView می‌تواند انواع مختلف را در یک بافر بخواند.'
        ],
        table: {
            headers: ['متد', 'کار'],
            rows: [
                ['getInt8(o)', 'عدد صحیح ۱ بایتی علامت‌دار'],
                ['getUint8(o)', '۱ بایت بدون علامت'],
                ['getUint16(o, le)', '۲ بایت بدون علامت'],
                ['getInt32(o, le)', '۴ بایت علامت‌دار'],
                ['getFloat32(o, le)', 'اعشاری ۴ بایتی'],
                ['getFloat64(o, le)', 'اعشاری ۸ بایتی'],
                ['setUint16(o, v, le)', 'نوشتن ۲ بایت']
            ]
        },
        code: {
            caption: 'خواندن هدر یک فرمت باینری',
            lang: 'javascript',
            source: `// خواندن هدر PNG (۸ بایت اول) و ابعاد تصویر
const pngHeader = new Uint8Array([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A
]);

function readPngSize(buffer) {
    const view = new DataView(buffer);
    // امضای PNG
    for (let i = 0; i < 8; i++) {
        if (view.getUint8(i) !== pngHeader[i]) throw new Error('PNG نیست');
    }
    // عرض و ارتفاع: big-endian
    const width = view.getUint32(16, false);
    const height = view.getUint32(20, false);
    return { width, height };
}

// نوشتن با ترتیب مشخص
const buf = new ArrayBuffer(4);
const v = new DataView(buf);
v.setUint16(0, 0x1234, true);     // little-endian
console.log(new Uint8Array(buf)); // [52, 18, 0, 0] (همان 0x34, 0x12)`
        }
    },
    {
        id: 'js-l264',
        num: '264',
        title: 'JavaScript Atomics',
        group: 'JavaScript Typed Arrays',
        summary: 'Atomics عملیات اتمی (غیرقابل‌تقسیم) روی SharedArrayBuffer را فراهم می‌کند تا چند Worker بتوانند بدون race condition روی یک حافظه کار کنند. عملیات اتمی یا کامل انجام می‌شود یا نه، و Atomics.wait/notify برای هماهنگی رشته‌هاست.',
        points: [
            'SharedArrayBuffer حافظهٔ مشترک بین رشته‌ها است (نیازمند cross-origin isolation).',
            'Atomics.add، sub، and، or، xor و exchange عملیات اتمی روی Int32Array انجام می‌دهند.',
            'Atomics.compareExchange(t, i, expected, new) فقط اگر مقدار فعلی برابر expected باشد جایگزین می‌کند.',
            'Atomics.wait(t, i, value, timeout) رشته را تا notify متوقف می‌کند (فقط در Worker).',
            'Atomics.notify(t, i, count) رشته‌های منتظر را بیدار می‌کند.'
        ],
        table: {
            headers: ['متد', 'کار'],
            rows: [
                ['add / sub', 'جمع/تفریق اتمی'],
                ['and / or / xor', 'عملیات بیتی اتمی'],
                ['exchange', 'جایگزینی و برگرداندن مقدار قبلی'],
                ['compareExchange', 'جایگزینی مشروط'],
                ['load / store', 'خواندن/نوشتن اتمی'],
                ['wait / notify', 'هماهنگی رشته‌ها'],
                ['isLockFree(size)', 'آیا قفل نرم‌افزاری لازم نیست؟']
            ]
        },
        code: {
            caption: 'شمارندهٔ مشترک با Atomics',
            lang: 'javascript',
            source: `// main.js
const sab = new SharedArrayBuffer(4);
const counter = new Int32Array(sab);
const workers = Array.from({ length: 4 }, () => new Worker('worker.js'));
workers.forEach(w => w.postMessage(sab));

setTimeout(() => {
    workers.forEach(w => w.terminate());
    console.log(Atomics.load(counter, 0)); // 40000
}, 2000);

// ------------------------------------------------
// worker.js
// self.onmessage = e => {
//     const counter = new Int32Array(e.data);
//     for (let i = 0; i < 10000; i++) {
//         Atomics.add(counter, 0, 1);   // اتمی و امن
//     }
// };`
        },
        tip: 'بدون Atomics، counter[0]++ از سه عملیات خواندن، افزایش و نوشتن تشکیل شده و بین رشته‌ها خراب می‌شود.'
    },
    {
        id: 'js-l265',
        num: '265',
        title: 'DOM Navigation',
        group: 'JavaScript DOM Navigation',
        summary: 'ناوبری DOM یعنی حرکت بین گره‌ها با ویژگی‌هایی مثل parentNode، children، firstElementChild، nextElementSibling و متد closest. این ویژگی‌ها برای پیمایش درخت بدون انتخابگر کاربرد دارند.',
        points: [
            'parentNode و parentElement والد گره را می‌دهند (parentElement فقط برای عناصر).',
            'children فقط عناصر فرزند و childNodes همهٔ گره‌ها (شامل متن) را می‌دهد.',
            'firstElementChild، lastElementChild و nextElementSibling برای حرکت بین خواهر و برادرها.',
            'closest(selector) نزدیک‌ترین والد (خود عنصر هم شامل) منطبق با انتخابگر.',
            'matches(selector) بررسی می‌کند آیا خود عنصر با انتخابگر مطابقت دارد.'
        ],
        table: {
            headers: ['ویژگی/متد', 'کار'],
            rows: [
                ['parentElement', 'والد عنصری'],
                ['children', 'فرزندان عنصری'],
                ['childNodes', 'همهٔ فرزندان (متن هم)'],
                ['firstElementChild / lastElementChild', 'اولین/آخرین فرزند'],
                ['nextElementSibling / previousElementSibling', 'خواهر/برادر بعدی/قبلی'],
                ['closest(sel)', 'نزدیک‌ترین والد منطبق'],
                ['matches(sel)', 'تطابق خود عنصر']
            ]
        },
        code: {
            caption: 'پیمایش درخت',
            lang: 'html',
            source: `<ul id="list">
    <li class="item">یک</li>
    <li class="item active">دو</li>
    <li class="item">سه</li>
</ul>

<script>
    const active = document.querySelector('.active');

    console.log(active.parentElement.id);        // list
    console.log(active.previousElementSibling.textContent); // یک
    console.log(active.nextElementSibling.textContent);     // سه
    console.log(active.closest('ul') === document.getElementById('list')); // true
    console.log(active.matches('.item'));        // true

    for (const li of document.getElementById('list').children) {
        console.log(li.textContent);
    }
</script>`
        }
    },
    {
        id: 'js-l266',
        num: '266',
        title: 'DOM Nodes',
        group: 'JavaScript DOM Navigation',
        summary: 'در DOM همه‌چیز گره (Node) است: عناصر، متن‌ها، صفت‌ها، کامنت‌ها و خود document. هر گره nodeType، nodeName و مقدار دارد و با متدهای append، remove، cloneNode و replaceChild مدیریت می‌شود.',
        points: [
            'nodeType: 1 عنصر، 3 متن، 8 کامنت، 9 document.',
            'textContent محتوای متنی یک عنصر و data متن یک گره متنی است.',
            'appendChild/append، insertBefore، replaceChild و removeChild تغییر ساختار می‌دهند.',
            'cloneNode(deep) کپی می‌سازد؛ deep=true فرزندان را هم کپی می‌کند.',
            'createTextNode و createComment گره‌های غیرعنصری می‌سازند.'
        ],
        table: {
            headers: ['nodeType', 'نوع', 'ثابت'],
            rows: [
                ['1', 'Element', 'Node.ELEMENT_NODE'],
                ['3', 'Text', 'Node.TEXT_NODE'],
                ['8', 'Comment', 'Node.COMMENT_NODE'],
                ['9', 'Document', 'Node.DOCUMENT_NODE'],
                ['10', 'DocumentType', 'Node.DOCUMENT_TYPE_NODE']
            ]
        },
        code: {
            caption: 'کار با گره‌ها',
            lang: 'html',
            source: `<p id="p">سلام <strong>دنیا</strong>!</p>

<script>
    const p = document.getElementById('p');

    console.log(p.nodeType);          // 1
    console.log(p.childNodes.length); // 3 (متن، عنصر، متن)
    console.log(p.firstChild.nodeType); // 3 (متن)

    // ساخت گره متنی و کامنت
    p.append(document.createTextNode('!'));
    p.append(document.createComment('پایان'));

    // کپی
    const copy = p.cloneNode(true);
    document.body.append(copy);

    // جایگزینی
    const strong = p.querySelector('strong');
    const em = document.createElement('em');
    em.textContent = 'جهان';
    p.replaceChild(em, strong);

    // حذف
    copy.remove();
</script>`
        }
    },
    {
        id: 'js-l267',
        num: '267',
        title: 'DOM Collections',
        group: 'JavaScript DOM Navigation',
        summary: 'مجموعه‌های DOM مثل HTMLCollection و NodeList فهرست‌های گره‌ها هستند. HTMLCollection زنده (live) است و با تغییر DOM به‌روز می‌شود؛ NodeList از querySelectorAll ثابت (static) است. هر دو ایندکس و length دارند.',
        points: [
            'HTMLCollection از getElementsByTagName و children؛ زنده و فقط عنصر.',
            'NodeList از querySelectorAll؛ ثابت و می‌تواند گره غیرعنصری هم داشته باشد.',
            'فقط NodeList متد forEach دارد؛ HTMLCollection ندارد.',
            'هر دو با for معمولی، for...of و Array.from قابل پیمایش‌اند.',
            'children زنده است ولی querySelectorAll ثابت؛ این تفاوت باگ‌های رایج می‌سازد.'
        ],
        table: {
            headers: ['ویژگی', 'HTMLCollection', 'NodeList'],
            rows: [
                ['منبع', 'getElementsByTagName، children', 'querySelectorAll، childNodes'],
                ['زنده', 'بله', 'خیر (به‌جز childNodes)'],
                ['فقط عنصر', 'بله', 'خیر'],
                ['forEach', 'ندارد', 'دارد'],
                ['ایندکس و length', 'دارد', 'دارد'],
                ['Array.from', 'دارد', 'دارد']
            ]
        },
        code: {
            caption: 'مجموعهٔ زنده در برابر ثابت',
            lang: 'html',
            source: `<ul id="list">
    <li>یک</li>
</ul>

<script>
    const list = document.getElementById('list');

    const live = list.children;              // HTMLCollection زنده
    const staticList = list.querySelectorAll('li'); // NodeList ثابت

    console.log(live.length, staticList.length); // 1 1

    const li = document.createElement('li');
    li.textContent = 'دو';
    list.append(li);

    console.log(live.length, staticList.length); // 2 1

    // تبدیل به آرایه برای استفاده از متدهای آرایه
    const arr = Array.from(list.querySelectorAll('li'));
    console.log(arr.map(el => el.textContent)); // ['یک', 'دو']
</script>`
        }
    },
    {
        id: 'js-l268',
        num: '268',
        title: 'DOM Node Lists',
        group: 'JavaScript DOM Navigation',
        summary: 'NodeList فهرستی از گره‌هاست که از querySelectorAll یا childNodes به دست می‌آید. item()، ایندکس و length دارد، forEach دارد ولی متدهای آرایه مثل map را ندارد. با Array.from یا spread می‌توان آن را به آرایه تبدیل کرد.',
        points: [
            'NodeList با querySelectorAll ثابت و با childNodes زنده است.',
            'item(i) مثل ایندکس است ولی برای ایندکس نامعتبر null می‌دهد.',
            'forEach وجود دارد؛ map، filter و reduce ندارند.',
            'برای متدهای آرایه: Array.from(list) یا [...list].',
            'پس از تغییر DOM، NodeList ثابت به‌روز نمی‌شود و ممکن است گره حذف‌شده داشته باشد.'
        ],
        code: {
            caption: 'کار با NodeList',
            lang: 'html',
            source: `<div class="box">1</div>
<div class="box">2</div>
<div class="box">3</div>

<script>
    const boxes = document.querySelectorAll('.box');

    console.log(boxes.length);        // 3
    console.log(boxes.item(0).textContent); // 1
    console.log(boxes.item(10));      // null

    boxes.forEach((el, i) => {
        el.textContent += ' (index ' + i + ')';
    });

    // تبدیل به آرایه برای map
    const numbers = [...boxes].map(el => parseInt(el.textContent));
    console.log(numbers);   // [1, 2, 3]

    // entries، keys و values
    for (const [i, el] of boxes.entries()) {
        console.log(i, el.className);
    }
</script>`
        },
        tip: 'اگر حین پیمایش NodeList عناصر را حذف می‌کنید، اول آن را به آرایه تبدیل کنید یا از while با firstElementChild استفاده کنید.'
    }
);
