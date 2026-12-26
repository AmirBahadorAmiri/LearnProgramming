COURSE_LESSONS.push(
    {
        id: 'js-l28',
        num: '28',
        title: 'JavaScript Strings',
        group: 'JavaScript Strings',
        summary: 'رشته‌ها (Strings) برای نگهداری متن به کار می‌روند و در جاوااسکریپت می‌توان آن‌ها را با نقل‌قول تک، دوتایی یا بک‌تیک تعریف کرد. رشته‌ها تغییرناپذیر (immutable) هستند؛ یعنی هر عملی که متن را تغییر دهد، در واقع رشته‌ای جدید برمی‌گرداند.',
        points: [
            'رشته را می‌توان با نقل‌قول تک، نقل‌قول دوتایی یا بک‌تیک ساخت؛ نوع هر سه string است.',
            'ویژگی length تعداد واحدهای کد UTF-16 را برمی‌گرداند؛ برای متن‌های فارسی و ایموجی همیشه با تعداد نویسه‌های قابل مشاهده برابر نیست.',
            'رشته‌ها تغییرناپذیرند: نوشتن str[0] = "x" در حالت عادی خطا نمی‌دهد ولی اثری ندارد (و در strict mode TypeError می‌دهد)؛ باید رشته جدید ساخت.',
            'برای درج نقل‌قول داخل رشته از بک‌اسلش استفاده می‌شود؛ \\n خط جدید، \\t تب و \\\\ خودِ بک‌اسلش است.',
            'دو رشته با === مقایسه می‌شوند؛ عملگر + آن‌ها را به هم می‌چسباند و اگر یکی از عملوندها رشته باشد، عدد هم به رشته تبدیل می‌شود.'
        ],
        code: {
            caption: 'تعریف رشته، طول و تغییرناپذیری',
            lang: 'javascript',
            source: `const single = 'سلام';
const double = "دنیا";
const mixed = "این 'نقل‌قول' داخل رشته است";
const escaped = 'خط اول\\nخط دوم';
const unicode = '\\u0633\\u0644\\u0627\\u0645';
const template = \`بک‌تیک هم رشته است\`;

let name = 'سارا';
name[0] = 'ز'; // بی‌اثر؛ رشته‌ها تغییرناپذیرند

console.log(single.length);          // 4
console.log(single + ' ' + double);  // سلام دنیا
console.log(String(123));            // '123'
console.log(Number('42'));           // 42
console.log(single === 'سلام');      // true
console.log(unicode, template, mixed, escaped);`
        },
        tip: 'در کد فارسی از گیومه‌های فارسی («») به‌جای کوتیشن انگلیسی استفاده نکنید؛ موتور جاوااسکریپت آن‌ها را جداکننده رشته نمی‌شناسد و خطای نحوی می‌گیرید.'
    },
    {
        id: 'js-l29',
        num: '29',
        title: 'JavaScript String Templates',
        group: 'JavaScript Strings',
        summary: 'قالب رشته‌ای (Template Literal) نوعی رشته با بک‌تیک است که امکان درج عبارت‌ها و نوشتن متن چندخطی را فراهم می‌کند. این ویژگی جایگزین مدرن چسباندن رشته‌ها با + است.',
        points: [
            'قالب رشته‌ای با بک‌تیک نوشته می‌شود و می‌توان درون آن با \\\${عبارت} هر مقدار یا عبارتی را درج کرد.',
            'داخل \\\${...} هر عبارت جاوااسکریپت مجاز است؛ نتیجه به‌صورت خودکار به رشته تبدیل می‌شود.',
            'متن بین بک‌تیک‌ها می‌تواند چندخطی باشد و فاصله‌ها و شکست خط‌ها حفظ می‌شوند.',
            'برای نمایش متنی \\\${ یا بک‌تیک داخل قالب، قبل از آن‌ها بک‌اسلش بگذارید.',
            'قالب‌ها هم نوع string هستند؛ پس همه متدهای رشته مانند slice و toUpperCase روی آن‌ها کار می‌کند.'
        ],
        code: {
            caption: 'ساخت متن پویا با Template Literal',
            lang: 'javascript',
            source: `const name = 'مریم';
const age = 24;
const price = 150000;

const text = \`سلام \${name}! سن شما \${age} سال است.\`;
const total = \`مبلغ کل: \${(price * 1.1).toLocaleString('fa-IR')} تومان\`;
const multi = \`خط اول
خط دوم\`;

const result = \`وضعیت: \${age >= 18 ? 'بزرگسال' : 'کودک'}\`;
const raw = \`\\\${این متن مقداردهی نمی‌شود}\`;

console.log(text);
console.log(total);
console.log(multi);
console.log(result);
console.log(raw);`
        },
        tip: 'توابع برچسب‌دار (Tagged Template) مانند String.raw می‌توانند بک‌اسلش‌ها را خام نگه دارند؛ String.raw`C:\\new` مسیر ویندوز را سالم برمی‌گرداند.'
    },
    {
        id: 'js-l30',
        num: '30',
        title: 'JavaScript String Methods',
        group: 'JavaScript Strings',
        summary: 'جاوااسکریپت مجموعه‌ای از متدهای آماده برای کار با رشته‌ها دارد: برش، تغییر حروف، حذف فاصله‌های اضافه، جایگزینی، تکرار و تبدیل به آرایه. چون رشته‌ها تغییرناپذیرند، این متدها همیشه رشته یا مقدار جدید برمی‌گردانند.',
        points: [
            'slice(start, end) رشته را از start تا قبل از end برش می‌دهد و اندیس منفی را از انتهای رشته می‌شمارد؛ substring اندیس منفی را صفر در نظر می‌گیرد.',
            'toUpperCase و toLowerCase حروف لاتین را تغییر می‌دهند و trim فاصله‌های ابتدا و انتها را حذف می‌کند؛ trimStart و trimEnd فقط یک سمت را پاک می‌کنند.',
            'replace فقط اولین تطابق را عوض می‌کند؛ برای همه تطابق‌ها از replaceAll استفاده کنید.',
            'split رشته را بر اساس جداکننده به آرایه تبدیل می‌کند و repeat رشته را چند بار تکرار می‌کند.',
            'padStart و padEnd رشته را از ابتدا یا انتها با نویسه دلخواه تا طول مشخص پر می‌کنند.'
        ],
        code: {
            caption: 'پرکاربردترین متدهای رشته',
            lang: 'javascript',
            source: `const str = '  JavaScript Strings  ';

console.log(str.trim());                  // 'JavaScript Strings'
console.log(str.trim().toUpperCase());    // 'JAVASCRIPT STRINGS'
console.log(str.trim().slice(0, 10));     // 'JavaScript'
console.log(str.trim().slice(-7));        // 'Strings'
console.log(str.trim().substring(11));    // 'Strings'
console.log('5'.padStart(3, '0'));        // '005'
console.log('ها'.repeat(3));              // 'هاهاها'
console.log('a-b-c'.split('-'));          // ['a', 'b', 'c']
console.log('سلام دنیا'.replace('دنیا', 'جهان')); // 'سلام جهان'
console.log('سلام'.charAt(0));            // 'س'
console.log('سلام'.at(-1));               // 'م'`
        },
        tip: 'متد substr(start, length) منسوخ شده است؛ به‌جای آن از slice(start, start + length) استفاده کنید.'
    },
    {
        id: 'js-l31',
        num: '31',
        title: 'JavaScript String Search',
        group: 'JavaScript Strings',
        summary: 'برای جست‌وجو در رشته‌ها متدهایی مثل indexOf، includes، startsWith و endsWith وجود دارد و برای الگوهای پیچیده‌تر از search، match و matchAll با عبارت باقاعده استفاده می‌شود.',
        points: [
            'indexOf اندیس اولین وقوع زیررشته را برمی‌گرداند و اگر پیدا نشود 1- برمی‌گرداند؛ lastIndexOf از انتها می‌گردد.',
            'includes یک مقدار بولی برمی‌گرداند و برای شرط وجود زیررشته خواناتر از indexOf !== -1 است.',
            'startsWith و endsWith بررسی می‌کنند رشته با بخش مشخصی شروع یا به آن ختم شود؛ آرگومان دوم position در startsWith و طول در endsWith است.',
            'search اندیس اولین تطابق با الگوی باقاعده را می‌دهد و match اطلاعات تطابق و گروه‌ها را برمی‌گرداند.',
            'matchAll وقتی پرچم g داشته باشد یک تکرارگر برمی‌گرداند که با spread یا for...of می‌توان همه تطابق‌ها را گرفت.'
        ],
        code: {
            caption: 'جست‌وجوی زیررشته و الگوی باقاعده',
            lang: 'javascript',
            source: `const text = 'JavaScript برای وب';

console.log(text.indexOf('Script'));   // 4
console.log(text.indexOf('پایتون'));   // -1
console.log(text.includes('برای'));    // true
console.log(text.startsWith('Java'));  // true
console.log(text.endsWith('وب'));      // true
console.log(text.search(/وب/));        // 16

const matches = [...'a1 b2 c3'.matchAll(/([a-z])(\\d)/g)];
console.log(matches.map(m => m[0]));   // ['a1', 'b2', 'c3']
console.log(matches[0][1]);            // 'a'`
        },
        tip: 'indexOf به بزرگی و کوچکی حروف حساس است؛ برای جست‌وجوی غیرحساس هر دو رشته را با toLowerCase یکسان کنید یا در الگوی باقاعده از پرچم i استفاده کنید.'
    },
    {
        id: 'js-l32',
        num: '32',
        title: 'JavaScript String Reference',
        group: 'JavaScript Strings',
        summary: 'این درس یک مرجع سریع از پرکاربردترین متدها و ویژگی‌های رشته در جاوااسکریپت است تا هنگام کدنویسی بدانید کدام متد را انتخاب کنید. نام متدها به بزرگی و کوچکی حروف حساس است.',
        points: [
            'ویژگی length یک عدد است و پرانتز ندارد؛ بقیه موارد متد هستند و با پرانتز صدا زده می‌شوند.',
            'متدهای slice و substring هر دو برش می‌دهند، اما رفتارشان با اندیس منفی و ترتیب start و end متفاوت است.',
            'متدهای replace و replaceAll رشته اصلی را تغییر نمی‌دهند و رشته جدید برمی‌گردانند.',
            'متدهای match و search با الگوهای باقاعده قدرتمندتر می‌شوند.'
        ],
        table: {
            headers: ['متد یا ویژگی', 'کاربرد', 'نمونه'],
            rows: [
                ['length', 'تعداد واحدهای کد رشته (فقط خواندنی)', "'سلام'.length → 4"],
                ['charAt(i)', 'نویسه در اندیس i', "'abc'.charAt(1) → 'b'"],
                ['at(i)', 'نویسه در اندیس i با پشتیبانی اندیس منفی', "'abc'.at(-1) → 'c'"],
                ['slice(start, end)', 'برش رشته با پشتیبانی اندیس منفی', "'abcdef'.slice(1, 4) → 'bcd'"],
                ['substring(start, end)', 'برش رشته؛ منفی را صفر می‌کند', "'abcdef'.substring(1, 4) → 'bcd'"],
                ['includes(s)', 'بررسی وجود زیررشته', "'سلام دنیا'.includes('دنیا') → true"],
                ['indexOf(s)', 'اندیس اولین وقوع یا 1-', "'abca'.indexOf('a') → 0"],
                ['lastIndexOf(s)', 'اندیس آخرین وقوع یا 1-', "'abca'.lastIndexOf('a') → 3"],
                ['startsWith / endsWith', 'شروع یا پایان با زیررشته', "'file.js'.endsWith('.js') → true"],
                ['replace(a, b)', 'جایگزینی اولین تطابق', "'a-b-c'.replace('-', '+') → 'a+b-c'"],
                ['replaceAll(a, b)', 'جایگزینی همه تطابق‌ها', "'a-b-c'.replaceAll('-', '+') → 'a+b+c'"],
                ['split(sep)', 'تبدیل رشته به آرایه', "'a,b'.split(',') → ['a', 'b']"],
                ['trim()', 'حذف فاصله‌های ابتدا و انتها', "' a '.trim() → 'a'"],
                ['padStart(n, s)', 'پر کردن ابتدای رشته تا طول n', "'5'.padStart(3, '0') → '005'"],
                ['repeat(n)', 'تکرار رشته', "'ها'.repeat(2) → 'هاها'"],
                ['toUpperCase / toLowerCase', 'تبدیل حروف بزرگ و کوچک', "'abc'.toUpperCase() → 'ABC'"],
                ['match(regex)', 'یافتن تطابق با الگوی باقاعده', "'b2'.match(/[0-9]/) → ['2']"],
                ['search(regex)', 'اندیس اولین تطابق با الگو', "'abc1'.search(/[0-9]/) → 3"]
            ]
        },
        code: {
            caption: 'نمونه‌های سریع از مرجع رشته',
            lang: 'javascript',
            source: `const text = '  JavaScript String Reference  ';
const clean = text.trim();

console.log(clean.length);                 // 27
console.log(clean.slice(11));              // 'String Reference'
console.log(clean.includes('String'));     // true
console.log(clean.split(' ').length);      // 3
console.log(clean.replace('Reference', 'Guide')); // 'JavaScript String Guide'
console.log(clean.at(-1));                 // 'e'
console.log(clean.padStart(30, '*'));      // '***JavaScript String Reference'`
        },
        tip: 'زنجیر کردن متدها (chaining) مثل str.trim().toLowerCase().slice(0, 10) مجاز است؛ چون هر متد رشته جدیدی برمی‌گرداند.'
    },
    {
        id: 'js-l33',
        num: '33',
        title: 'JavaScript Numbers',
        group: 'JavaScript Numbers',
        summary: 'جاوااسکریپت تنها یک نوع عدد دارد که بر پایه استاندارد IEEE 754 (اعداد اعشاری دودویی ۶۴ بیتی) است؛ بنابراین هم عدد صحیح و هم اعشار با یک نوع Number نمایش داده می‌شوند و دقتی محدود دارند.',
        points: [
            'اعداد می‌توانند به شکل اعشاری، علمی (1.5e3)، هگزادسیمال (0xff)، دودویی (0b1010) و هشت‌هشتی (0o17) و با جداکننده 1_000_000 نوشته شوند.',
            'اعشار دودویی دقیق نیست: 0.1 + 0.2 برابر 0.30000000000000004 است و با 0.3 مساوی نیست.',
            'اعداد صحیح تا Number.MAX_SAFE_INTEGER یعنی 9007199254740991 دقیق‌اند؛ فراتر از آن از BigInt استفاده کنید.',
            'تقسیم بر صفر خطا نمی‌دهد و Infinity یا -Infinity برمی‌گرداند؛ 0 / 0 برابر NaN است.',
            'NaN (Not a Number) با هیچ مقداری حتی خودش برابر نیست؛ برای بررسی آن از Number.isNaN استفاده کنید.'
        ],
        code: {
            caption: 'انواع نوشتن عدد و رفتارهای خاص Number',
            lang: 'javascript',
            source: `const int = 42;
const float = 3.14;
const sci = 1.5e3;        // 1500
const hex = 0xff;         // 255
const bin = 0b1010;       // 10
const oct = 0o17;         // 15
const sep = 1_000_000;    // 1000000

console.log(0.1 + 0.2);               // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);       // false
console.log((0.1 + 0.2).toFixed(2));  // '0.30'
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(1 / 0);                   // Infinity
console.log(0 / 0);                   // NaN
console.log('سلام' * 2);              // NaN
console.log(Number.isNaN(NaN));       // true`
        },
        tip: 'برای مقایسه اعداد اعشاری، اختلاف دو عدد را با Number.EPSILON بسنجید یا پیش از مقایسه آن‌ها را با toFixed گرد کنید.'
    },
    {
        id: 'js-l34',
        num: '34',
        title: 'JavaScript Number Methods',
        group: 'JavaScript Numbers',
        summary: 'متدهای عددی جاوااسکریپت برای تبدیل عدد به رشته با قالب دلخواه، گرد کردن، تبدیل رشته به عدد و بررسی صحت مقدار عددی به کار می‌روند. بخشی از آن‌ها روی خود عدد (نمونه) و بخشی روی سازنده Number (ایستا) صدا زده می‌شوند.',
        points: [
            'toFixed(d) عدد را به d رقم اعشار گرد می‌کند و رشته برمی‌گرداند؛ برای نمایش قیمت مناسب است ولی برای محاسبه بعدی باید دوباره به عدد تبدیل شود.',
            'toString(radix) عدد را در مبنای دلخواه (2 تا 36) به رشته تبدیل می‌کند؛ (255).toString(16) برابر "ff" است.',
            'toPrecision(n) تعداد ارقام معنادار را تعیین می‌کند و toExponential(d) نمایش علمی می‌دهد.',
            'Number(s) و parseInt و parseFloat رشته را به عدد تبدیل می‌کنند؛ parseInt از اولین نویسه غیرعددی صرف‌نظر می‌کند.',
            'isNaN آرگومان را تبدیل نوع می‌کند اما Number.isNaN فقط مقدار واقعی NaN را تشخیص می‌دهد؛ Number.isInteger و Number.isSafeInteger هم بدون تبدیل نوع بررسی می‌کنند.'
        ],
        code: {
            caption: 'قالب‌بندی، گرد کردن و تبدیل نوع',
            lang: 'javascript',
            source: `const price = 1234.5678;

console.log(price.toFixed(2));        // '1234.57'
console.log(price.toPrecision(6));     // '1234.57'
console.log(price.toExponential(2));   // '1.23e+3'
console.log((255).toString(16));       // 'ff'
console.log((10).toString(2));         // '1010'
console.log(Number('42'));             // 42
console.log(Number(''));               // 0
console.log(parseInt('42px'));         // 42
console.log(parseFloat('3.14rad'));    // 3.14
console.log(Number.isInteger(5.0));    // true
console.log(Number.isNaN('abc'));      // false (بدون تبدیل نوع)
console.log(isNaN('abc'));             // true (با تبدیل نوع)`
        },
        tip: 'برای خواندن عدد از ورودی کاربر، parseInt(value, 10) یا Number(value) را با Number.isNaN بررسی کنید؛ parseInt("12px") مقدار 12 می‌دهد که ممکن است خواسته شما نباشد.'
    },
    {
        id: 'js-l35',
        num: '35',
        title: 'JavaScript Number Properties',
        group: 'JavaScript Numbers',
        summary: 'سازنده Number چندین ویژگی ثابت برای مقادیر حدی و ویژه دارد که روی خود Number (نه روی متغیر عددی) دسترسی پیدا می‌کنند. این ثابت‌ها فقط خواندنی هستند و برای اعتبارسنجی محدوده اعداد مفیدند.',
        points: [
            'ویژگی‌ها باید روی Number خوانده شوند: Number.MAX_SAFE_INTEGER درست است، نه (42).MAX_SAFE_INTEGER.',
            'MAX_SAFE_INTEGER برابر 9007199254740991 و MIN_SAFE_INTEGER برابر منفی آن است؛ بیرون این محدوده اعداد صحیح دقت خود را از دست می‌دهند.',
            'MAX_VALUE حدود 1.8e308 و MIN_VALUE حدود 5e-324 است؛ عدد بزرگ‌تر از MAX_VALUE به Infinity تبدیل می‌شود.',
            'EPSILON کوچک‌ترین اختلاف بین دو عدد اعشاری قابل نمایش است (حدود 2.22e-16) و برای مقایسه اعشاری استفاده می‌شود.',
            'POSITIVE_INFINITY، NEGATIVE_INFINITY و NaN ثابت‌های ویژه هستند؛ با Number.isFinite و Number.isNaN می‌توان مقدارها را بررسی کرد.'
        ],
        code: {
            caption: 'خواندن ویژگی‌های ثابت Number',
            lang: 'javascript',
            source: `console.log(Number.MAX_SAFE_INTEGER);    // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER);    // -9007199254740991
console.log(Number.EPSILON);             // 2.220446049250313e-16
console.log(Number.MAX_VALUE);           // 1.7976931348623157e+308
console.log(Number.MIN_VALUE);           // 5e-324
console.log(Number.POSITIVE_INFINITY);   // Infinity
console.log(Number.NEGATIVE_INFINITY);   // -Infinity
console.log(Number.NaN);                 // NaN

console.log(Number.isSafeInteger(2 ** 53));     // false
console.log(Number.isFinite(Infinity));         // false
console.log(Number.MAX_SAFE_INTEGER + 1 === Number.MAX_SAFE_INTEGER + 2); // true`
        },
        tip: 'این ویژگی‌ها فقط خواندنی‌اند؛ انتساب مقداری جدید به آن‌ها در حالت عادی ساکت شکست می‌خورد و در حالت سخت‌گیرانه خطای TypeError می‌دهد.'
    },
    {
        id: 'js-l36',
        num: '36',
        title: 'JavaScript Number Reference',
        group: 'JavaScript Numbers',
        summary: 'این درس مرجع سریع متدها و ویژگی‌های عدد در جاوااسکریپت است: متدهای ایستای سازنده Number برای بررسی و تبدیل، و متدهای نمونه برای قالب‌بندی و تبدیل به رشته.',
        points: [
            'متدهای ایستا روی Number صدا زده می‌شوند (مثل Number.isInteger(x)) و متدهای نمونه روی خود متغیر عددی (مثل x.toFixed(2)).',
            'متدهای ایستا نوع را تبدیل نمی‌کنند؛ Number.isInteger("5") برابر false است.',
            'toFixed و toPrecision و toString همگی رشته برمی‌گردانند، نه عدد.',
            'برای تبدیل امن رشته به عدد، Number.parseInt و Number.parseFloat نسخه استانداردتر و قابل‌پیش‌بینی‌تری هستند.'
        ],
        table: {
            headers: ['عضو', 'نوع', 'توضیح'],
            rows: [
                ['Number.isFinite(x)', 'متد ایستا', 'آیا مقدار عدد متناهی است؟ (بدون تبدیل نوع)'],
                ['Number.isInteger(x)', 'متد ایستا', 'آیا مقدار عدد صحیح است؟'],
                ['Number.isNaN(x)', 'متد ایستا', 'آیا مقدار دقیقاً NaN است؟'],
                ['Number.isSafeInteger(x)', 'متد ایستا', 'آیا در محدوده صحیح امن است؟'],
                ['Number.parseInt(s)', 'متد ایستا', 'تبدیل بخش عددی رشته به عدد صحیح'],
                ['Number.parseFloat(s)', 'متد ایستا', 'تبدیل بخش عددی رشته به عدد اعشاری'],
                ['Number.MAX_SAFE_INTEGER', 'ثابت', 'بزرگ‌ترین صحیح امن (9007199254740991)'],
                ['Number.MIN_SAFE_INTEGER', 'ثابت', 'کوچک‌ترین صحیح امن (9007199254740991-)'],
                ['Number.EPSILON', 'ثابت', 'کوچک‌ترین اختلاف قابل تشخیص بین دو عدد'],
                ['Number.MAX_VALUE / MIN_VALUE', 'ثابت', 'بزرگ‌ترین و کوچک‌ترین عدد مثبت نمایش‌پذیر'],
                ['Number.NaN', 'ثابت', 'مقدار ویژه Not a Number'],
                ['toFixed(d)', 'متد نمونه', 'گرد کردن به d رقم اعشار و برگرداندن رشته'],
                ['toPrecision(n)', 'متد نمونه', 'نمایش با n رقم معنادار'],
                ['toString(radix)', 'متد نمونه', 'تبدیل عدد به رشته در مبنای دلخواه'],
                ['valueOf()', 'متد نمونه', 'برگرداندن مقدار اولیه عدد']
            ]
        },
        code: {
            caption: 'نمونه‌های سریع از مرجع عدد',
            lang: 'javascript',
            source: `const n = 1234.5;

console.log(Number.isInteger(n));           // false
console.log(Number.isInteger(10));          // true
console.log(Number.isSafeInteger(2 ** 53)); // false
console.log(Number.parseFloat('3.14'));     // 3.14
console.log(Number.parseInt('42px', 10));   // 42
console.log(n.toFixed(1));                  // '1234.5'
console.log((255).toString(2));             // '11111111'
console.log(Number.MAX_SAFE_INTEGER);       // 9007199254740991`
        },
        tip: 'برای بررسی ورودی عددی کاربر، به‌جای isNaN قدیمی از Number.isNaN و Number.isFinite استفاده کنید تا تبدیل نوع پنهان رخ ندهد.'
    },
    {
        id: 'js-l37',
        num: '37',
        title: 'JavaScript Bitwise',
        group: 'JavaScript Numbers',
        summary: 'عملگرهای بیتی (Bitwise) اعداد را به عدد صحیح علامت‌دار ۳۲ بیتی تبدیل و سپس روی بیت‌های آن‌ها کار می‌کنند. این عملگرها در برنامه‌نویسی سطح پایین، پرچم‌های دسترسی (Flags)، ماسک کردن بیت‌ها و برخی بهینه‌سازی‌ها کاربرد دارند.',
        points: [
            'عملگرهای & (و)، | (یا)، ^ (یای انحصاری) و ~ (نقیض) روی هر بیت کار می‌کنند؛ 5 & 3 برابر 1 و 5 | 3 برابر 7 است.',
            'عملگرهای شیفت: << به چپ، >> به راست با علامت و >>> به راست بدون علامت (صفر پر می‌کند).',
            'نتیجه عملگرهای بیتی همیشه عدد صحیح ۳۲ بیتی علامت‌دار است؛ مثلاً 2 ** 31 | 0 برابر 2147483648- می‌شود.',
            'عملگر ~ روی x برابر است با x-1- (منفی x منهای یک)؛ ~5 برابر 6- است.',
            'برای تست یک بیت از (mask & flag) !== 0 استفاده کنید و برای روشن کردن آن flag |= mask را به کار ببرید.'
        ],
        code: {
            caption: 'پرچم‌های دسترسی و عملگرهای بیتی',
            lang: 'javascript',
            source: `const READ = 1 << 0;    // 1
const WRITE = 1 << 1;   // 2
const EXEC = 1 << 2;    // 4

let perms = READ | WRITE;           // 3

console.log(perms & READ);          // 1 (دارد)
console.log(perms & EXEC);          // 0 (ندارد)
console.log(Boolean(perms & EXEC)); // false
perms |= EXEC;                      // افزودن مجوز
console.log(perms);                 // 7
perms &= ~WRITE;                    // حذف مجوز
console.log(perms);                 // 5
console.log(5 ^ 3);                 // 6
console.log(~5);                    // -6
console.log(-8 >>> 1);              // 2147483644
console.log(2 ** 31 | 0);           // -2147483648`
        },
        tip: 'عملگرهای بیتی روی BigInt هم کار می‌کنند اما طول ثابت ۳۲ بیتی ندارند و >>> روی آن‌ها تعریف نشده است.'
    },
    {
        id: 'js-l38',
        num: '38',
        title: 'JavaScript BigInt',
        group: 'JavaScript Numbers',
        summary: 'BigInt نوع داده عددی جدیدی است که اعداد صحیح با اندازه دلخواه را بدون محدودیت ۵۳ بیتی Number نگه می‌دارد. اعداد BigInt با پسوند n نوشته می‌شوند و برای محاسبات دقیق با اعداد بسیار بزرگ مثل شناسه‌ها، رمزارز و زمان‌های نانوثانیه کاربرد دارند.',
        points: [
            'عدد BigInt را با پسوند n (مثل 42n) یا با BigInt("...") می‌سازید؛ BigInt(عدد اعشاری) خطای RangeError می‌دهد.',
            'نمی‌توان BigInt و Number را در عملگرهای ریاضی با هم ترکیب کرد؛ 1n + 1 خطای TypeError می‌دهد و باید هر دو هم‌نوع شوند.',
            'عملگر / روی BigInt تقسیم صحیح است و بخش اعشاری را حذف می‌کند: 7n / 2n برابر 3n است.',
            'مقایسه === بین BigInt و Number با نوع متفاوت false است، اما == مقدار را مقایسه می‌کند: 1n == 1 درست است.',
            'از متدهای Math نمی‌توان مستقیماً روی BigInt استفاده کرد و JSON.stringify هم BigInt را پشتیبانی نمی‌کند و باید به رشته تبدیل شود.'
        ],
        code: {
            caption: 'ساخت و محاسبه با BigInt',
            lang: 'javascript',
            source: `const big = 123456789012345678901234567890n;
const id = BigInt('9007199254740993');

console.log(big + 1n);                      // 123456789012345678901234567891n
console.log(id + 2n);                       // 9007199254740995n
console.log(id > Number.MAX_SAFE_INTEGER);  // true
console.log(7n / 2n);                       // 3n
console.log(2n ** 64n);                     // 18446744073709551616n
console.log(1n == 1);                       // true
console.log(1n === 1);                      // false
console.log(BigInt.asIntN(8, 255n));        // -1n
// console.log(1n + 1);                     // TypeError
console.log(String(big));                   // '123456789012345678901234567890'`
        },
        tip: 'متدهای BigInt.asIntN و BigInt.asUintN مقدار را در عرض بیت مشخص محدود می‌کنند و عملگر >>> روی BigInt وجود ندارد؛ برای تبدیل امن به JSON، BigInt را به رشته تبدیل کنید.'
    }
);