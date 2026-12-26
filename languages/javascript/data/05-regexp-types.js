COURSE_LESSONS.push(
    {
        id: 'js-l89',
        num: '89',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp',
        summary: 'Regular Expression یا Regex یک الگوی متنی برای جست‌وجو، اعتبارسنجی و جایگزینی متن است. در جاوااسکریپت می‌توان Regex را با اسلش (literal) یا با سازنده RegExp ساخت و سپس با متدهایی مثل test و exec متن را بررسی کرد.',
        points: [
            'الگوی ثابت را با /pattern/flags و الگوی پویا را با new RegExp(pattern, flags) بسازید.',
            'متد test() فقط true یا false برمی‌گرداند و برای اعتبارسنجی سریع مناسب است.',
            'متد exec() آرایه‌ای شامل متن پیدا شده و ایندکس آن برمی‌گرداند یا null.',
            'اسلش‌ها در سمت راست محتوای Regex در جاوااسکریپت نیازی به escape ندارند، مگر همان کاراکتر / که \\/ نوشته می‌شود.',
            'برای ساختن الگو از ورودی کاربر، از new RegExp استفاده کنید تا در صورت خطا با try/catch مدیریت شود.'
        ],
        code: {
            caption: 'ساخت Regex و اجرای test و exec',
            lang: 'javascript',
            source: `const pattern = /java/i;
console.log(pattern.test('JavaScript')); // true
console.log(pattern.exec('Learn JavaScript')); // ['Java', index: 6, ...]

const dynamic = new RegExp('\\\\d+', 'g');
console.log('a1b22'.match(dynamic)); // ['1', '22']
console.log('a1b22'.match(dynamic).length); // 2`
        },
        tip: 'Regex با حساسیت به حروف کوچک و بزرگ به‌صورت پیش‌فرض حساس است؛ با فلگ i آن را غیرحساس کنید.'
    },
    {
        id: 'js-l90',
        num: '90',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Flags',
        summary: 'فلگ‌ها رفتار Regex را تغییر می‌دهند؛ مثلاً global برای جست‌وجوی همه موارد، ignoreCase برای حساس نبودن به حروف، multiline برای چندخطی بودن، dotAll برای تطبیق . با خط جدید و sticky برای چسبیدن به موقعیت فعلی.',
        points: [
            'g (global): همه تطبیق‌ها را پیدا می‌کند نه فقط اولین مورد.',
            'i (ignoreCase): تطبیق بدون حساسیت به حروف بزرگ و کوچک.',
            'm (multiline): ^ و $ را در ابتدا و انتهای هر خط اعمال می‌کند.',
            's (dotAll): کاراکتر . با کاراکتر خط جدید هم تطبیق می‌یابد.',
            'u (unicode) برای تطبیق درست یونیکد، y (sticky) برای تطبیق از lastIndex و d (indices) برای دریافت اندیس‌ها است.'
        ],
        code: {
            caption: 'بررسی فلگ‌های g، i، m، s و y',
            lang: 'javascript',
            source: `const text = 'Ali ali ALI';
console.log(text.match(/ali/g)); // ['ali']
console.log(text.match(/ali/gi)); // ['Ali', 'ali', 'ALI']

const lines = 'foo\\nbar';
console.log(lines.match(/^bar$/m)); // ['bar']
console.log('a\\nb'.match(/a.b/s)); // ['a\\nb']
console.log(/a.b/.test('a\\nb')); // false

const sticky = /foo/y;
sticky.lastIndex = 3;
console.log(sticky.test('barfoo')); // true`
        },
        table: {
            headers: ['فلگ', 'نام', 'کارکرد'],
            rows: [
                ['g', 'global', 'یافتن همه تطبیق‌ها'],
                ['i', 'ignoreCase', 'بدون حساسیت به حروف'],
                ['m', 'multiline', '^ و $ در هر خط'],
                ['s', 'dotAll', 'تطبیق . با خط جدید'],
                ['u', 'unicode', 'پشتیبانی کامل یونیکد'],
                ['y', 'sticky', 'تطبیق از آخرین موقعیت'],
                ['d', 'indices', 'در اختیار قرار دادن اندیس‌ها']
            ]
        }
    },
    {
        id: 'js-l91',
        num: '91',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Classes',
        summary: 'کلاس‌های کاراکتری مجموعه‌ای از کاراکترها را در یک جایگاه توصیف می‌کنند. می‌توانید با براکت [abc] یا بازه [a-z] کلاس دلخواه ساخت یا از کلاس‌های آماده مثل \\d، \\w و \\s استفاده کنید؛ علامت ^ در ابتدای براکت معنای نفی می‌دهد.',
        points: [
            '[abc] یک کاراکتر از بین a، b یا c و [^abc] هر کاراکتری به‌جز آن‌ها.',
            'بازه‌ها مثل [0-9]، [a-z] و [A-Z] رایج‌ترین شکل کلاس هستند.',
            '\\d رقم، \\D غیررقم، \\w کاراکتر کلمه (حرف، رقم، زیرخط) و \\W غیر آن است.',
            '\\s فاصلهٔ سفید (فاصله، تب، خط جدید) و \\S غیر فاصلهٔ سفید را تطبیق می‌دهد.',
            'کلاس‌های آماده داخل براکت هم قابل استفاده‌اند، مثلاً [\\d\\s].'
        ],
        code: {
            caption: 'کلاس‌های آماده و کلاس‌های براکتی',
            lang: 'javascript',
            source: `console.log('Code 2026'.replace(/\\d/g, '#')); // 'Code ####'
console.log(/[A-Z]/.test('abc')); // false
console.log('a1 b2'.match(/[^aeiou]/g)); // ['1', ' ', 'b', '2']
console.log('mail_1'.match(/\\w+/g)); // ['mail_1']
console.log('a  b'.split(/\\s+/)); // ['a', 'b']`
        }
    },
    {
        id: 'js-l92',
        num: '92',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Metacharacters',
        summary: 'متاکاراکترها کاراکترهایی با معنای خاص در Regex هستند. نقطه هر کاراکتر، لنگرها ابتدا و انتهای متن، ستاره و بعلاوه تکرار، علامت «یا» و پرانتز گروه‌بندی را انجام می‌دهند و برای یافتن معنای تحت‌اللفظی باید با بک‌اسلش escape شوند.',
        points: [
            '. هر کاراکتری به‌جز خط جدید را تطبیق می‌دهد.',
            '^ ابتدای متن و $ انتهای متن را نشان می‌دهند.',
            '| یعنی «یا» و برای محدود کردن آن از گروه استفاده کنید: (cat|dog).',
            'برای تطبیق خود کاراکترهای خاص مثل . یا * از \\. و \\* استفاده کنید.',
            '[ ] برای کلاس کاراکتری و ( ) برای گروه‌بندی و گرفتن نتیجه است.'
        ],
        code: {
            caption: 'کاربرد متاکاراکترها در یک نمونه',
            lang: 'javascript',
            source: `console.log(/^\\d{4}$/.test('1404')); // true
console.log(/cat|dog/.test('my dog')); // true
console.log('a.b'.split('.')); // ['a', 'b']
console.log('a.b'.split(/\\./)); // ['a', 'b']
console.log(/^h.llo$/.test('hello')); // true
console.log(/^h.llo$/.test('hallo')); // true
console.log('(test)'.match(/\\(test\\)/)); // ['(test)', ...]`
        }
    },
    {
        id: 'js-l93',
        num: '93',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Assertions',
        summary: 'Assertion یا لنگر شرطی است که موقعیت را بررسی می‌کند اما خودش بخشی از متن تطبیق‌داده‌شده نیست. ^ و $ مرزهای متن، \\b مرز کلمه و lookahead و lookbehind شرط بودن الگو در جلو یا عقب را بررسی می‌کنند.',
        points: [
            '^ و $ با فلگ m در ابتدا و انتهای هر خط هم بررسی می‌شوند.',
            '\\b مرز کلمه و \\B جایی که مرز کلمه نیست را تطبیق می‌دهد.',
            'Lookahead مثبت (?=...) و منفی (?!...) الگوی بعد از موقعیت را بررسی می‌کنند.',
            'Lookbehind مثبت (?<=...) و منفی (?<!...) الگوی قبل از موقعیت را بررسی می‌کنند.',
            'مثل assert، این‌ها متن را مصرف نمی‌کنند و در نتیجهٔ نهایی ظاهر نمی‌شوند.'
        ],
        code: {
            caption: 'بررسی \\b، lookahead و lookbehind',
            lang: 'javascript',
            source: `console.log('cat category'.match(/\\bcat\\b/g)); // ['cat']
console.log(/\\Bcat/.test('scatter')); // true

// قیمت‌هایی که بعدشان دلار آمده است
console.log('100$ 200$ 300'.match(/\\d+(?=\\$)/g)); // ['100', '200']

// عددی که قبلش علامت # دارد
console.log('id #42'.match(/(?<=#)\\d+/g)); // ['42']

// کلمه‌ای که با foo شروع نمی‌شود
console.log('foobar baz'.match(/\\b(?!foo)\\w+/g)); // ['baz']`
        }
    },
    {
        id: 'js-l94',
        num: '94',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Groups',
        summary: 'گروه‌ها بخشی از الگو را داخل پرانتز می‌گیرند تا هم تکرار و «یا» را محدود کنند و هم نتیجهٔ تطبیق آن‌ها جداگانه در دسترس باشد. جاوااسکریپت گروه‌های ساده، غیرگرفتن‌کننده (?:)، نام‌دار (?<name>) و backreference را پشتیبانی می‌کند.',
        points: [
            '(x) گروه گرفتن‌کننده است و در آرایهٔ نتیجه و در replace با $1، $2 قابل دسترسی است.',
            '(?:x) گروه غیرگرفتن‌کننده فقط برای گروه‌بندی است و در نتیجه ذخیره نمی‌شود.',
            '(?<name>x) گروه نام‌دار است و مقدارش در result.groups.name قرار می‌گیرد.',
            'با backreference مثل \\1 می‌توان به همان متن گروه اول در ادامهٔ الگو ارجاع داد.',
            'در متد replace می‌توان از تابع جایگزین یا از $1 و $<name> استفاده کرد.'
        ],
        code: {
            caption: 'گروه‌های گرفتن‌کننده، نام‌دار و غیرگرفتن‌کننده',
            lang: 'javascript',
            source: `const date = /(\\d{4})-(\\d{2})-(\\d{2})/;
const m = '2026-12-26'.match(date);
console.log(m[1], m[2], m[3]); // 2026 12 26
console.log('2026-12-26'.replace(date, '$3/$2/$1')); // 26/12/2026

const named = 'Ali:25'.match(/(?<name>\\w+):(?<age>\\d+)/);
console.log(named.groups.name); // 'Ali'
console.log(named.groups.age); // '25'

// backreference: تکرار یک کلمه پشت سر هم
console.log('hello hello world'.match(/\\b(\\w+)\\s+\\1\\b/)); // ['hello hello', ...]

// گروه غیرگرفتن‌کننده نتیجه را کوتاه‌تر می‌کند
console.log('ab'.match(/(?:a)(b)/)[1]); // 'b'`
        }
    },
    {
        id: 'js-l95',
        num: '95',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Quantifiers',
        summary: 'کمیت‌سازها تعداد تکرار الگو را مشخص می‌کنند. * صفر یا بیشتر، + یک یا بیشتر، ? صفر یا یک و {n} و {n,m} تعداد دقیق یا بازه‌ای را تعیین می‌کنند. حالت حریصانه به‌طور پیش‌فرض بیشترین مقدار را برمی‌دارد و با افزودن ? به آن، حالت تنبل (کمترین مقدار) فعال می‌شود.',
        points: [
            '* صفر یا بیشتر، + یک یا بیشتر و ? صفر یا یک تکرار را تطبیق می‌دهد.',
            '{n} دقیقاً n بار، {n,} دست‌کم n بار و {n,m} بین n تا m بار.',
            'حالت پیش‌فرض حریصانه (greedy) است؛ مثل .* تا آخرین امکان می‌رود.',
            'با *?، +? و ?? حالت تنبل (lazy) فعال می‌شود و کمترین تطبیق انتخاب می‌شود.',
            'کمیت‌ساز بعد از یک کاراکتر یا گروه اعمال می‌شود، مثلاً (ab)+.'
        ],
        code: {
            caption: 'مقایسهٔ حریصانه و تنبل و استفاده از {n,m}',
            lang: 'javascript',
            source: `console.log('aaa'.match(/a*/)[0]); // 'aaa'
console.log('aaa'.match(/a+/)[0]); // 'aaa'
console.log(/^\\d{4}-\\d{2}$/.test('2026-12')); // true
console.log(/^\\d{3,5}$/.test('12345')); // true
console.log(/^\\d{3,5}$/.test('12')); // false

const html = '<b>bold</b>';
console.log(html.match(/<.*>/)[0]); // '<b>bold</b>'  (greedy)
console.log(html.match(/<.*?>/)[0]); // '<b>'           (lazy)`
        }
    },
    {
        id: 'js-l96',
        num: '96',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Patterns',
        summary: 'الگوهای کاربردی ترکیبی از کلاس‌ها، گروه‌ها و لنگرها برای اعتبارسنجی داده‌های واقعی هستند. در عمل باید الگو را با نمونه‌های درست و غلط تست کرد و تا حد ممکن ساده و محدود به نیاز نوشت؛ Regex پیچیده برای ایمیل یا HTML می‌تواند شکننده باشد.',
        points: [
            'برای اعتبارسنجی کامل رشته از ^ و $ استفاده کنید تا متن اضافه مجاز نباشد.',
            'الگوی کد پستی، شماره تلفن یا شماره موبایل را با بازه‌های مشخص و تعداد دقیق ارقام بسازید.',
            'بررسی ایمیل کامل با Regex پیچیده بهتر است به اعتبارسنجی واقعی یا فرم سمت سرور هم سپرده شود.',
            'برای حذف فاصله‌های اضافی از /^\\s+|\\s+$/g یا متد trim استفاده کنید.',
            'الگوهای نام‌دار باعث خوانایی بیشتر Regexهای طولانی می‌شوند.'
        ],
        code: {
            caption: 'چند الگوی رایج و قابل استفاده',
            lang: 'javascript',
            source: `const email = /^[\\w.-]+@[\\w-]+\\.[a-z]{2,}$/i;
console.log(email.test('user@example.com')); // true
console.log(email.test('user@.com')); // false

const mobile = /^09\\d{9}$/;
console.log(mobile.test('09123456789')); // true
console.log(mobile.test('09123456')); // false

const code = /^[A-Z]{2}-\\d{4}$/;
console.log(code.test('AB-1200')); // true

// حذف فاصله‌های ابتدا و انتها
console.log('  hello  '.replace(/^\\s+|\\s+$/g, '')); // 'hello'

// استخراج همه hashtagها
console.log('#js and #regex'.match(/#[a-z]+/gi)); // ['#js', '#regex']`
        }
    },
    {
        id: 'js-l97',
        num: '97',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Objects',
        summary: 'هر Regex یک شیء از نوع RegExp است که ویژگی‌های آن اطلاعات الگو و حالت جست‌وجو را نشان می‌دهد. الگوهای global و sticky ویژگی lastIndex را تغییر می‌دهند و همین ویژگی می‌تواند باعث رفتار غیرمنتظره در استفاده‌های مکرر شود.',
        points: [
            'ویژگی source متن الگو بدون اسلش‌ها را برمی‌گرداند.',
            'ویژگی flags رشتهٔ فلگ‌ها و global، ignoreCase، multiline، dotAll و sticky بولین هستند.',
            'lastIndex موقعیت شروع جست‌وجوی بعدی را برای الگوهای با g یا y نگه می‌دارد.',
            'typeof یک Regex برابر "object" است و با instanceof RegExp می‌توان نوع آن را تشخیص داد.',
            'وضعیت lastIndex روی خود شیء ذخیره می‌شود؛ به همین دلیل یک Regex با g را در حلقه‌های مختلف با احتیاط استفاده کنید.'
        ],
        code: {
            caption: 'خواندن ویژگی‌های یک شیء RegExp',
            lang: 'javascript',
            source: `const re = /ab+c/gi;
console.log(re.source); // 'ab+c'
console.log(re.flags); // 'gi'
console.log(re.global, re.ignoreCase); // true true
console.log(re instanceof RegExp); // true
console.log(typeof re); // 'object'

const finder = /a/g;
console.log(finder.lastIndex); // 0
console.log(finder.exec('aab')[0]); // 'a'
console.log(finder.lastIndex); // 1
finder.lastIndex = 0; // بازنشانی برای شروع دوباره`
        }
    },
    {
        id: 'js-l98',
        num: '98',
        group: 'JavaScript Regular Expressions',
        title: 'JavaScript RegExp Methods',
        summary: 'Regex هم متدهای مخصوص خود مثل test و exec دارد و هم متدهای متن مثل match، matchAll، replace، search و split آن را به کار می‌گیرند. انتخاب درست متد باعث می‌شود کد کوتاه‌تر و روشن‌تر باشد.',
        points: [
            'test() بولین برمی‌گرداند و exec() جزئیات تطبیق بعدی را می‌دهد.',
            'match() با فلگ g همه تطبیق‌ها را به‌صورت آرایه برمی‌گرداند و بدون آن جزئیات گروه‌ها را.',
            'matchAll() یک Iterator از همه تطبیق‌ها همراه با گروه‌ها برمی‌گرداند و حتماً باید فلگ g داشته باشد.',
            'replace() و replaceAll() جایگزینی انجام می‌دهند؛ replaceAll به Regex با g نیاز دارد و از ES2021 اضافه شده است.',
            'search() ایندکس اولین تطبیق یا 1- را برمی‌گرداند و split() رشته را بر اساس الگو تکه می‌کند.'
        ],
        code: {
            caption: 'متدهای پرکاربرد Regex در عمل',
            lang: 'javascript',
            source: `console.log(/\\d+/.test('abc123')); // true

const result = /(\\w+)@(\\w+)/.exec('ali@site');
console.log(result[1], result[2]); // 'ali' 'site'

console.log('a1b2c3'.match(/\\d/g)); // ['1', '2', '3']

for (const m of 'a1 b22'.matchAll(/([a-z])(\\d+)/g)) {
    console.log(m[1], m[2]); // a 1  و  b 22
}

console.log('2026-12-26'.replace(/-/g, '/')); // '2026/12/26'
console.log('a,b;c'.split(/[,;]/)); // ['a', 'b', 'c']
console.log('hello'.search(/l/)); // 2
console.log('hello'.search(/z/)); // -1`
        }
    },
    {
        id: 'js-l99',
        num: '99',
        group: 'JavaScript Data Types',
        title: 'JavaScript Data Types',
        summary: 'جاوااسکریپت ۸ نوع داده دارد: هفت نوع اولیه (string، number، bigint، boolean، undefined، null، symbol) و یک نوع شیء (object). نوع متغیر ثابت نیست و یک متغیر می‌تواند در طول اجرا مقدار از نوع دیگری بگیرد.',
        points: [
            'انواع اولیه: string، number، bigint، boolean، undefined، null و symbol.',
            'شیءها شامل object ساده، آرایه، تابع، Date و RegExp هستند و با مرجع نگهداری می‌شوند.',
            'جاوااسکریپت زبان با تایپ پویا (dynamic) است؛ نوع با مقدار تعیین می‌شود نه با اعلان متغیر.',
            'typeof برای تشخیص نوع اولیه استفاده می‌شود، اما برای null و آرایه نتیجهٔ گمراه‌کننده دارد.',
            'Array.isArray و instanceof برای تشخیص دقیق نوع شیءها به کار می‌آیند.'
        ],
        code: {
            caption: 'نمایش انواع داده با typeof',
            lang: 'javascript',
            source: `let name = 'Ali';      // string
let age = 25;          // number
let big = 10n;         // bigint
let isReady = true;    // boolean
let empty;             // undefined
let nothing = null;    // null
let id = Symbol('id'); // symbol
let user = { name };   // object

console.log(typeof name, typeof age, typeof big); // string number bigint
console.log(typeof isReady, typeof empty); // boolean undefined
console.log(typeof nothing, typeof id, typeof user); // object symbol object
console.log(typeof [1, 2], Array.isArray([1, 2])); // object true`
        }
    },
    {
        id: 'js-l100',
        num: '100',
        group: 'JavaScript Data Types',
        title: 'JavaScript Primitive Data',
        summary: 'داده‌های اولیه ساده‌ترین و غیرقابل‌تغییر (immutable)ترین نوع داده هستند؛ مقدارشان با مقدار مقایسه می‌شود و هنگام کپی، مقدار کپی می‌شود نه مرجع. رشته، عدد، bigint، بولین، undefined، null و symbol در این گروه قرار می‌گیرند.',
        points: [
            'مقادیر اولیه تغییرناپذیرند؛ هر عملیات رشته‌ای یک رشتهٔ جدید می‌سازد.',
            'مقایسهٔ دو مقدار اولیه با === مقدارشان را بررسی می‌کند.',
            'کپی یک مقدار اولیه مستقل است و تغییر یکی روی دیگری اثر ندارد.',
            'null یک مقدار اولیه است که «خالی بودن عمدی» را نشان می‌دهد.',
            'symbol و bigint انواع اولیه‌ای هستند که در ES6 و بعدتر اضافه شدند.'
        ],
        code: {
            caption: 'تغییرناپذیری و کپی مقداری در انواع اولیه',
            lang: 'javascript',
            source: `let a = 'hello';
let b = a;
b = b + '!';
console.log(a); // 'hello'
console.log(b); // 'hello!'

const s = 'javascript';
console.log(s.toUpperCase()); // 'JAVASCRIPT'
console.log(s); // 'javascript'  (رشتهٔ اصلی تغییر نکرد)

console.log(10 === 10); // true
console.log('10' === 10); // false
console.log(typeof 10n, typeof true, typeof Symbol()); // bigint boolean symbol`
        }
    },
    {
        id: 'js-l101',
        num: '101',
        group: 'JavaScript Data Types',
        title: 'JavaScript Object Types',
        summary: 'شیءها مجموعه‌ای از جفت‌های کلید و مقدار هستند و برخلاف مقادیر اولیه، با مرجع نگهداری می‌شوند. آرایه، تابع، Date، RegExp و Map نمونه‌هایی از انواع ارجاعی هستند که تغییر در یک مرجع ممکن است در همه جا دیده شود.',
        points: [
            'object ساده با آکولاد و کلیدهای نام‌دار ساخته می‌شود و می‌تواند درون خود شیء دیگری داشته باشد.',
            'آرایه یک شیء ویژه با ایندکس عددی و ویژگی length است.',
            'توابع در جاوااسکریپت شهروند درجه‌یک هستند و نوع آن‌ها function است.',
            'مقایسهٔ دو شیء با === مرجع آن‌ها را مقایسه می‌کند نه محتوایشان.',
            'کپی سطحی با spread یا Object.assign انجام می‌شود و برای ساختار تودرتو کپی عمیق لازم است.'
        ],
        code: {
            caption: 'تفاوت شیء و مقدار اولیه در کپی و مقایسه',
            lang: 'javascript',
            source: `const user = { name: 'Ali', age: 25 };
const copyRef = user;
copyRef.age = 30;
console.log(user.age); // 30  (همان مرجع)

const shallow = { ...user };
shallow.age = 40;
console.log(user.age); // 30  (کپی سطحی مستقل)

console.log({ a: 1 } === { a: 1 }); // false  (دو مرجع متفاوت)
console.log(Array.isArray([1, 2, 3])); // true
console.log(new Date() instanceof Date); // true
console.log(typeof function () {}); // 'function'`
        }
    },
    {
        id: 'js-l102',
        num: '102',
        group: 'JavaScript Data Types',
        title: 'JavaScript Symbols',
        summary: 'Symbol یک نوع دادهٔ اولیه و یکتاست که معمولاً برای ساخت کلیدهایی که در حلقه‌ها و Object.keys دیده نمی‌شوند (نه کلید خصوصی واقعی) یا شناسه‌های یکتا در شیءها استفاده می‌شود. هر بار که Symbol() صدا زده شود یک مقدار جدید ساخته می‌شود حتی اگر توضیح یکسان باشد.',
        points: [
            'Symbol() همیشه یک مقدار یکتای جدید برمی‌گرداند و دو Symbol با توضیح یکسان برابر نیستند.',
            'ویژگی description توضیح نماد را برمی‌گرداند و typeof آن "symbol" است.',
            'کلیدهای Symbol در for...in و Object.keys دیده نمی‌شوند و با Object.getOwnPropertySymbols قابل دسترسی‌اند.',
            'Symbol.for(key) نماد مشترک در رجیستری سراسری را برمی‌گرداند.',
            'نمادهای معروف مثل Symbol.iterator و Symbol.toPrimitive رفتار داخلی شیءها را کنترل می‌کنند.'
        ],
        code: {
            caption: 'ساخت Symbol و استفاده به‌عنوان کلید شیء',
            lang: 'javascript',
            source: `const id1 = Symbol('id');
const id2 = Symbol('id');
console.log(id1 === id2); // false
console.log(id1.description); // 'id'

const obj = { name: 'Ali', [id1]: 123 };
console.log(obj[id1]); // 123
console.log(Object.keys(obj)); // ['name']
console.log(Object.getOwnPropertySymbols(obj).length); // 1

console.log(Symbol.for('app') === Symbol.for('app')); // true

const iterable = {
    data: [1, 2],
    [Symbol.iterator]() {
        return this.data[Symbol.iterator]();
    }
};
console.log([...iterable]); // [1, 2]`
        }
    },
    {
        id: 'js-l103',
        num: '103',
        group: 'JavaScript Data Types',
        title: 'JavaScript typeof',
        summary: 'عملگر typeof نوع داده را به‌صورت رشته برمی‌گرداند و برای بررسی امن نوع اولیه (primitive) استفاده می‌شود. با این حال دو استثنا مهم دارد: typeof null برابر "object" است و آرایه هم "object" برمی‌گرداند.',
        points: [
            'typeof برای متغیر اعلان‌نشده هم خطا نمی‌دهد و "undefined" برمی‌گرداند.',
            'خروجی‌های ممکن: "string", "number", "bigint", "boolean", "undefined", "symbol", "object", "function".',
            'typeof null === "object" یک باگ تاریخی است؛ برای بررسی null از === null استفاده کنید.',
            'آرایه‌ها و Dateها "object" برمی‌گردانند؛ برای تشخیص دقیق‌تر از Array.isArray و instanceof استفاده کنید.',
            'typeof NaN برابر "number" است چون NaN از نوع عدد است.'
        ],
        code: {
            caption: 'خروجی‌های typeof و حالت‌های خاص',
            lang: 'javascript',
            source: `console.log(typeof 'abc'); // 'string'
console.log(typeof 42); // 'number'
console.log(typeof NaN); // 'number'
console.log(typeof 10n); // 'bigint'
console.log(typeof true); // 'boolean'
console.log(typeof undefined); // 'undefined'
console.log(typeof Symbol()); // 'symbol'
console.log(typeof {}); // 'object'
console.log(typeof []); // 'object'
console.log(typeof null); // 'object'  (استثنا)
console.log(typeof console.log); // 'function'

const value = null;
console.log(value === null); // true  (روش درست)`
        }
    },
    {
        id: 'js-l104',
        num: '104',
        group: 'JavaScript Data Types',
        title: 'JavaScript undefined',
        summary: 'undefined یعنی متغیر اعلان شده اما مقداری نگرفته، ویژگی وجود ندارد یا تابعی چیزی برنگردانده است. undefined با null متفاوت است: null «خالی بودن عمدی» را نشان می‌دهد ولی undefined «نبودن مقدار».',
        points: [
            'متغیر اعلان‌شده بدون مقدار مقدار undefined دارد.',
            'خواندن ویژگی یا اندیس ناموجود مقدار undefined می‌دهد و باعث خطا نمی‌شود.',
            'پارامتری که آرگومان نگرفته و تابعی که return ندارد undefined برمی‌گردانند.',
            'typeof undefined برابر "undefined" است و undefined === null نادرست است، اما undefined == null درست است.',
            'برای مقدار پیش‌فرض از پارامتر پیش‌فرض یا عملگرهای ?? و ?. استفاده کنید.'
        ],
        code: {
            caption: 'موارد رخ دادن undefined در عمل',
            lang: 'javascript',
            source: `let x;
console.log(x); // undefined
console.log(typeof x); // 'undefined'

const user = { name: 'Ali' };
console.log(user.age); // undefined

function greet(name) {
    return; // بدون مقدار
}
console.log(greet()); // undefined
console.log(greet.length); // 1

console.log(undefined === null); // false
console.log(undefined == null); // true

// مقدار پیش‌فرض برای undefined
const title = user.title ?? 'بدون عنوان';
console.log(title); // 'بدون عنوان'
console.log(user.address?.city); // undefined (بدون خطا)`
        }
    },
    {
        id: 'js-l105',
        num: '105',
        group: 'JavaScript Data Types',
        title: 'JavaScript NaN',
        summary: 'NaN مخفف Not a Number است و نتیجهٔ یک عمل ریاضی نامعتبر را نشان می‌دهد. جالب است که نوع خود NaN عدد (number) است، با هیچ چیز حتی با خودش برابر نیست و برای بررسی باید از Number.isNaN استفاده کرد.',
        points: [
            'عملیاتی مثل 0/0، Math.sqrt(-1) یا parseInt("abc") نتیجهٔ NaN می‌دهند.',
            'typeof NaN برابر "number" است.',
            'NaN !== NaN درست است؛ برای بررسی از Number.isNaN استفاده کنید.',
            'isNaN سراسری ابتدا مقدار را به عدد تبدیل می‌کند و برای ورودی‌های غیرعددی می‌تواند گمراه‌کننده باشد.',
            'Number.isNaN فقط وقتی true است که مقدار دقیقاً NaN باشد.'
        ],
        code: {
            caption: 'شناسایی درست NaN',
            lang: 'javascript',
            source: `console.log(0 / 0); // NaN
console.log(parseInt('abc')); // NaN
console.log(typeof NaN); // 'number'
console.log(NaN === NaN); // false

console.log(isNaN('abc')); // true  (تبدیل به عدد می‌کند)
console.log(isNaN('123')); // false
console.log(Number.isNaN('abc')); // false (مقدار NaN نیست)
console.log(Number.isNaN(0 / 0)); // true

// جمع زدن امن مقادیر نامعتبر
const values = [10, NaN, 20];
const sum = values.reduce((acc, v) => acc + (Number.isNaN(v) ? 0 : v), 0);
console.log(sum); // 30`
        }
    },
    {
        id: 'js-l106',
        num: '106',
        group: 'JavaScript Data Types',
        title: 'JavaScript toString()',
        summary: 'متد toString() یک مقدار را به رشته تبدیل می‌کند. اعداد می‌توانند پایهٔ تبدیل (بین ۲ تا ۳۶) بگیرند، آرایه‌ها اعضای خود را با کاما به هم می‌چسبانند و شیءهای معمولی "[object Object]" برمی‌گردانند مگر اینکه متد را بازنویسی کنید.',
        points: [
            'Number.prototype.toString(radix) عدد را در پایهٔ دلخواه مثل ۲، ۸ یا ۱۶ برمی‌گرداند.',
            'toString() روی آرایه عناصر را با کاما به هم می‌چسباند و عناصر undefined و null را خالی می‌گذارد.',
            'شیء ساده بدون بازنویسی "[object Object]" برمی‌گرداند.',
            'برای null و undefined فراخوانی مستقیم toString خطا می‌دهد؛ String() امن‌تر است.',
            'بازنویسی toString در کلاس‌ها باعث می‌شود چاپ و تبدیل خودکار شیء خوانا شود.'
        ],
        code: {
            caption: 'تبدیل انواع مختلف به رشته با toString',
            lang: 'javascript',
            source: `console.log((255).toString(16)); // 'ff'
console.log((10).toString(2)); // '1010'
console.log(true.toString()); // 'true'
console.log([1, 2, 3].toString()); // '1,2,3'
console.log([1, null, undefined, 2].toString()); // '1,,,2'
console.log({}.toString()); // '[object Object]'
console.log(Object.prototype.toString.call([])); // '[object Array]'

class User {
    constructor(name) {
        this.name = name;
    }
    toString() {
        return 'User: ' + this.name;
    }
}
console.log(String(new User('Ali'))); // 'User: Ali'`
        }
    },
    {
        id: 'js-l107',
        num: '107',
        group: 'JavaScript Data Types',
        title: 'JavaScript toLocaleString()',
        summary: 'متد toLocaleString() مقدار را بر اساس زبان و منطقهٔ کاربر به رشته تبدیل می‌کند. این متد برای نمایش اعداد با جداکنندهٔ هزارگان، واحد پول، درصد و تاریخ و ساعت محلی بسیار کاربردی است.',
        points: [
            'برای اعداد، جداکننده‌ها و ارقام را مطابق locale مثل "fa-IR" یا "en-US" تنظیم می‌کند.',
            'آرگومان دوم می‌تواند گزینه‌های قالب‌بندی مثل style و currency را تعیین کند.',
            'روی Date تاریخ و ساعت را به شکل محلی و خوانا برمی‌گرداند.',
            'روی آرایه‌ها، این متد روی هر عنصر صدا زده می‌شود و نتیجه با کاما به هم می‌چسبد.',
            'نتیجهٔ نمایشی برای کاربر است؛ برای محاسبه یا ذخیره‌سازی از خود عدد استفاده کنید.'
        ],
        code: {
            caption: 'قالب‌بندی عدد و تاریخ با toLocaleString',
            lang: 'javascript',
            source: `const price = 1234567;
console.log(price.toLocaleString('en-US')); // '1,234,567'
console.log(price.toLocaleString('fa-IR')); // '۱٬۲۳۴٬۵۶۷'

const money = (99.5).toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD'
});
console.log(money); // '$99.50'

console.log((0.42).toLocaleString('en-US', { style: 'percent' })); // '42%'

const d = new Date('2026-12-26T10:30:00Z');
console.log(d.toLocaleString('fa-IR')); // تاریخ و ساعت محلی فارسی
console.log([1000, 2000].toLocaleString('en-US')); // '1,000,2,000'`
        }
    },
    {
        id: 'js-l108',
        num: '108',
        group: 'JavaScript Data Types',
        title: 'JavaScript Type Coercion',
        summary: 'Type Coercion یا تبدیل نوع خودکار زمانی رخ می‌دهد که جاوااسکریپت در یک عملگر دو نوع متفاوت را مجبور به هم‌نوع شدن می‌کند. این رفتار در عملگر + با رشته‌ها به هم‌چسبانی و در عملگرهای ریاضی به تبدیل به عدد منجر می‌شود و منبع باگ‌های رایج است.',
        points: [
            'عملگر + با وجود رشته، طرف دیگر را به رشته تبدیل و الحاق می‌کند.',
            'عملگرهای -, *, /, % طرفین را به عدد تبدیل می‌کنند؛ مقایسه‌های < و > هم معمولاً عددی هستند، مگر وقتی هر دو طرف رشته باشند که مقایسهٔ رشته‌ای می‌شود (\'10\' < \'9\' برابر true است).',
            '== تبدیل نوع انجام می‌دهد در حالی که === نوع را هم بررسی می‌کند؛ تقریباً همیشه === انتخاب بهتری است.',
            'مقادیر falsy عبارت‌اند از: false، 0، -0، 0n، ""، null، undefined و NaN؛ بقیه truthy هستند.',
            'در شرایط منطقی و if، مقدارها به بولین تبدیل می‌شوند.'
        ],
        code: {
            caption: 'نمونه‌هایی از تبدیل خودکار نوع',
            lang: 'javascript',
            source: `console.log(1 + '2'); // '12'
console.log('5' - 2); // 3
console.log(true + 1); // 2
console.log('6' * '2'); // 12
console.log(null + 1); // 1
console.log(undefined + 1); // NaN

console.log('1' == 1); // true
console.log('1' === 1); // false
console.log(null == undefined); // true
console.log(null === undefined); // false

if ('') console.log('truthy'); else console.log('falsy'); // falsy
if ('0') console.log('truthy'); else console.log('falsy'); // truthy (رشته غیرخالی)
console.log(Boolean([]), Boolean({})); // true true`
        }
    },
    {
        id: 'js-l109',
        num: '109',
        group: 'JavaScript Data Types',
        title: 'JavaScript Type Conversion',
        summary: 'تبدیل نوع صریح (Conversion) یعنی خودتان با توابعی مثل Number، String، Boolean، parseInt و parseFloat نوع را تغییر دهید. این روش شفاف‌تر از تبدیل خودکار است و رفتار قابل پیش‌بینی‌تری در کد ایجاد می‌کند.',
        points: [
            'Number() برای رشتهٔ نامعتبر NaN و برای رشتهٔ خالی 0 برمی‌گرداند.',
            'parseInt(string, radix) از ابتدای رشته عدد صحیح می‌خواند و parseInt("12px") برابر 12 است.',
            'parseFloat اعداد اعشاری را از ابتدای رشته استخراج می‌کند.',
            'عملگر + یکانی (مثل +"42") کوتاه‌نویسی تبدیل به عدد و !! کوتاه‌نویسی تبدیل به بولین است.',
            'String(value) امن‌ترین تبدیل به رشته است و روی null و undefined هم کار می‌کند.'
        ],
        code: {
            caption: 'تبدیل صریح بین انواع مختلف',
            lang: 'javascript',
            source: `console.log(Number('42')); // 42
console.log(Number('')); // 0
console.log(Number('4a')); // NaN
console.log(Number(true)); // 1

console.log(parseInt('12px')); // 12
console.log(parseInt('101', 2)); // 5
console.log(parseFloat('3.14abc')); // 3.14

console.log(String(null)); // 'null'
console.log(String(123)); // '123'
console.log(Boolean('')); // false
console.log(Boolean('Ali')); // true
console.log(!!0); // false
console.log(+'7.5'); // 7.5

console.log(Number([5])); // 5
console.log(Number([])); // 0`
        }
    },
    {
        id: 'js-l110',
        num: '110',
        group: 'JavaScript Data Types',
        title: 'JavaScript Destructuring',
        summary: 'Destructuring یا تجزیه یک ویژگی شفاف ES6 برای باز کردن مقادیر آرایه یا ویژگی‌های شیء در متغیرهای جداگانه است. این قابلیت خوانایی کد را بالا می‌برد و در پارامترهای تابع و تبادل مقدارها بسیار پرکاربرد است.',
        points: [
            'آرایه‌ها با ترتیب و براکت [a, b] و شیءها با نام و آکولاد { name, age } تجزیه می‌شوند.',
            'مقدار پیش‌فرض با = و تغییر نام ویژگی با «:» انجام می‌شود، مثل { name: userName = "ناشناس" }.',
            'با ...rest می‌توان بقیهٔ عناصر یا ویژگی‌ها را در یک متغیر یا شیء جمع کرد.',
            'ساختارهای تودرتو را می‌توان در همان الگو یا در پارامترهای تابع تجزیه کرد.',
            'برای جاهای خالی در آرایه می‌توان از کاما استفاده کرد و با [a, b] = [b, a] دو مقدار را جابه‌جا کرد.'
        ],
        code: {
            caption: 'تجزیهٔ آرایه و شیء همراه با پیش‌فرض و rest',
            lang: 'javascript',
            source: `const nums = [1, 2, 3];
const [first, , third] = nums;
console.log(first, third); // 1 3

let a = 10, b = 20;
[a, b] = [b, a]; // جابه‌جایی (متغیرها let باشند، نه const)
console.log(a, b); // 20 10

const user = { name: 'Sara', age: 28, city: 'Tehran' };
const { name, age: userAge, role = 'member' } = user;
console.log(name, userAge, role); // 'Sara' 28 'member'

const { city, ...others } = user;
console.log(city, others); // 'Tehran' { name: 'Sara', age: 28 }

function show({ name, city = 'نامشخص' }) {
    return name + ' - ' + city;
}
console.log(show({ name: 'Ali' })); // 'Ali - نامشخص'

const nested = { info: { scores: [90, 80] } };
const { info: { scores: [top] } } = nested;
console.log(top); // 90`
        }
    }
);