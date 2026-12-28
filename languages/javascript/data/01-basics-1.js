COURSE_LESSONS.push(
    {
        id: 'js-l1',
        num: '1',
        title: 'JavaScript HOME',
        group: 'Getting Started',
        summary: 'به دورهٔ JavaScript خوش آمدید. این دوره ۲۹۸ درس را در ۴۵ گروه از مبانی زبان تا DOM، رویدادها، برنامه‌نویسی غیرهمزمان، Temporal، کتابخانه‌ها و پروژه‌های عملی پوشش می‌دهد. هر درس با توضیح کوتاه، نکات کلیدی، جدول مرجع و مثال اجرایی همراه است.',
        points: [
            'مسیر یادگیری از مبانی و عملگرها شروع می‌شود و به توابع، اشیاء، آرایه‌ها، DOM، رویدادها و APIهای مرورگر می‌رسد.',
            'برای اجرای مثال‌ها به یک مرورگر مدرن و یک ویرایشگر کد مثل VS Code نیاز دارید؛ Node.js برای اجرای کد بیرون از مرورگر مفید است.',
            'کد هر درس را می‌توانید در Console مرورگر (کلید F12) یا در یک فایل HTML اجرا کنید.',
            'هر درس شامل خلاصه، نکات کلیدی، جدول جمع‌بندی و یک مثال اجرایی است؛ مثال‌ها را تغییر دهید و آزمایش کنید.',
            'پیشنهاد می‌شود درس‌ها را به ترتیب بخوانید، چون مفاهیم بعدی بر مفاهیم قبلی ساخته می‌شوند.'
        ],
        table: {
            headers: ['بخش', 'درس‌ها', 'موضوع'],
            rows: [
                ['مبانی', '1 تا 14', 'معرفی، متغیرها، انواع داده و عملگرها'],
                ['شرط و حلقه', '15 تا 27', 'if، switch، حلقه‌ها و کنترل جریان'],
                ['داده‌ها و توابع', '28 تا 88', 'رشته‌ها، اعداد، توابع، اشیاء، آرایه‌ها، Set و Map'],
                ['مرورگر و DOM', '152 تا 193', 'DOM، رویدادها، Window و Web APIها'],
                ['پیشرفته و نمونه‌ها', '194 تا 298', 'Temporal، توابع و اشیاء پیشرفته، غیرهمزمان، ماژول‌ها، گرافیک و نمونه‌ها']
            ]
        },
        code: {
            caption: 'شروع دوره با یک برنامهٔ ساده',
            lang: 'javascript',
            source: `console.log('به دورهٔ JavaScript خوش آمدید!');

const course = {
    title: 'JavaScript',
    lessons: 298,
    groups: 45
};

console.log(\`\${course.title}: \${course.lessons} درس در \${course.groups} گروه\`);`
        },
        tip: 'کدها را حتماً خودتان اجرا کنید؛ تغییر دادن مثال‌ها و دیدن خطاها بهترین راه یادگیری است.'
    },
    {
        id: 'js-l2',
        num: '2',
        title: 'JavaScript Introduction',
        group: 'Getting Started',
        summary: 'JavaScript زبان برنامه‌نویسی وب است که به صفحات HTML جان می‌دهد. با JavaScript می‌توان محتوا را تغییر داد، به رویدادها واکنش نشان داد، با سرور ارتباط برقرار کرد و برنامه‌های تحت وب ساخت. این زبان در مرورگر اجرا می‌شود و با Node.js روی سرور هم قابل اجراست.',
        points: [
            'JavaScript زبان برنامه‌نویسی پویا و تفسیری است که در سال 1995 ساخته شد.',
            'سه فناوری اصلی وب عبارت‌اند از: HTML برای ساختار، CSS برای استایل و JavaScript برای رفتار.',
            'کد JavaScript در مرورگر اجرا می‌شود؛ برای اجرا روی سرور از Node.js استفاده می‌شود.',
            'JavaScript با Java فرق دارد و ارتباطی بین آن‌ها نیست.',
            'از JavaScript برای تعامل، اعتبارسنجی فرم، انیمیشن و درخواست‌های شبکه استفاده می‌شود.'
        ],
        code: {
            caption: 'اولین برنامه JavaScript',
            lang: 'javascript',
            source: `console.log('سلام دنیا!');
console.log('2 + 3 =', 2 + 3);
const name = 'مریم';
console.log('سلام ' + name + '!');`
        },
        tip: 'می‌توانید کد را مستقیماً در Console مرورگر (کلید F12) اجرا کنید.'
    },
    {
        id: 'js-l3',
        num: '3',
        title: 'JavaScript Where To',
        group: 'Getting Started',
        summary: 'کد JavaScript را می‌توان به سه شکل در صفحه قرار داد: درون تگ script در HTML، در فایل خارجی با پسوند .js، یا داخل ویژگی‌های رویدادی عناصر. بهتر است کد را در فایل جداگانه نگه دارید تا خوانایی و قابلیت استفاده مجدد بیشتر شود.',
        points: [
            'تگ script در HTML محل قرارگیری کد JavaScript را مشخص می‌کند.',
            'کد خارجی با ویژگی src در تگ script بارگذاری می‌شود و تگ script خالی می‌ماند.',
            'تگ script را می‌توان در head یا در انتهای body قرار داد؛ قرار دادن در انتهای body باعث نمایش سریع‌تر صفحه می‌شود.',
            'برای بارگذاری فایل خارجی از صفت‌های defer یا async استفاده کنید تا اجرای کد روی رندر صفحه تأثیر نگذارد.'
        ],
        table: {
            headers: ['روش', 'نحوه استفاده'],
            rows: [
                ['کد داخلی', 'قرار دادن کد داخل تگ <script> در HTML'],
                ['فایل خارجی', '<script src="app.js"></script>'],
                ['ویژگی رویداد', '<button onclick="sayHi()">'],
                ['کنسول مرورگر', 'اجرای سریع کد برای آزمایش']
            ]
        },
        code: {
            caption: 'فایل external.js و اتصال آن در HTML',
            lang: 'javascript',
            source: `// فایل external.js
function showMessage() {
    console.log('سلام از فایل خارجی!');
}
showMessage();

/* در HTML:
<script src="external.js" defer></script>
*/`
        }
    },
    {
        id: 'js-l4',
        num: '4',
        title: 'JavaScript Output',
        group: 'Getting Started',
        summary: 'JavaScript راه‌های مختلفی برای نمایش خروجی دارد. برای دیباگ و آزمایش کد، console.log مناسب‌ترین گزینه است. برای نمایش در صفحه می‌توان از innerHTML، document.write یا پنجره alert استفاده کرد.',
        points: [
            'console.log() متن را در کنسول مرورگر نمایش می‌دهد و بهترین ابزار برای دیباگ است.',
            'document.getElementById().innerHTML محتوای یک عنصر HTML را تغییر می‌دهد.',
            'alert() یک پنجره اعلان نمایش می‌دهد و window.print() صفحه را برای چاپ آماده می‌کند.',
            'document.write() فقط هنگام بارگذاری صفحه کاربرد دارد و برای استفاده روزمره توصیه نمی‌شود.'
        ],
        table: {
            headers: ['روش', 'کاربرد'],
            rows: [
                ['console.log()', 'نمایش در کنسول مرورگر'],
                ['innerHTML', 'نوشتن محتوا درون یک عنصر HTML'],
                ['alert()', 'نمایش پنجره اعلان'],
                ['document.write()', 'نوشتن مستقیم در سند HTML']
            ]
        },
        code: {
            caption: 'روش‌های مختلف نمایش خروجی',
            lang: 'javascript',
            source: `console.log('این متن در کنسول دیده می‌شود');

// در HTML: <p id="demo"></p>
document.getElementById('demo').innerHTML = 'متن جدید با innerHTML';

// پنجره اعلان
// alert('سلام کاربر!' + '\\n' + 'خوش آمدید');`
        }
    },
    {
        id: 'js-l5',
        num: '5',
        title: 'JavaScript Syntax',
        group: 'Getting Started',
        summary: 'سینتکس JavaScript مجموعه قواعدی است که نحوه نوشتن کد را مشخص می‌کند. برنامه‌های JavaScript از دستورها (Statements) تشکیل می‌شوند که به ترتیب اجرا می‌شوند و معمولاً با سمی‌کالن (;) پایان می‌یابند. درک مقادیر، متغیرها، عملگرها، کامنت‌ها و حساسیت به حروف بزرگ و کوچک برای نوشتن کد درست ضروری است.',
        points: [
            'هر دستور JavaScript یک عمل مشخص انجام می‌دهد و دستورها به ترتیب از بالا به پایین اجرا می‌شوند.',
            'استفاده از سمی‌کالن در پایان دستورها توصیه می‌شود تا مرز دستورها مشخص باشد.',
            'دستورها می‌توانند با آکولاد {} در یک بلوک گروه‌بندی شوند؛ کد به فاصله و خط جدید حساس نیست اما برای خوانایی بهتر هر دستور را در خط جدا بنویسید.',
            'JavaScript به حروف بزرگ و کوچک حساس است؛ Price و price دو نام متفاوت هستند.',
            'مقادیر عددی، رشته‌ای، بولی و آبجکت‌ها انواع اصلی مقادیر هستند و متغیرها با var، let یا const تعریف می‌شوند.',
            'عملگرها اعمالی مانند جمع، مقایسه و انتساب را انجام می‌دهند و کامنت‌ها با // (یک‌خطی) یا /* */ (چندخطی) نوشته می‌شوند.'
        ],
        code: {
            caption: 'سینتکس و دستورها در JavaScript',
            lang: 'javascript',
            source: `let Price = 100;   // نام متفاوت
let price = 250;   // نام متفاوت

// هر دستور یک عمل انجام می‌دهد و کد به ترتیب اجرا می‌شود
let total = Price + price * 2;
console.log(total); // 600

const message = 'جمع کل: ' + total;
console.log(message);

/* بلوک شرطی */
if (total > 500) {
    console.log('مبلغ بیش از 500 است.');
}`
        },
        tip: 'هرچند JavaScript در برخی خطوط سمی‌کالن را خودکار درج می‌کند (ASI)، نوشتن آگاهانهٔ سمی‌کالن جلوی خطاهای ظریف را می‌گیرد.'
    },
    {
        id: 'js-l6',
        num: '6',
        title: 'JavaScript Comments',
        group: 'Getting Started',
        summary: 'کامنت‌ها بخش‌هایی از کد هستند که هنگام اجرا نادیده گرفته می‌شوند. از آن‌ها برای توضیح کد، یادداشت‌برداری و موقتاً غیرفعال کردن بخشی از کد استفاده می‌شود.',
        points: [
            'کامنت یک‌خطی با // شروع می‌شود و تا انتهای همان خط ادامه دارد.',
            'کامنت چندخطی بین /* و */ قرار می‌گیرد.',
            'کامنت‌ها برای جلوگیری از اجرای موقت کد نیز کاربرد دارند.',
            'کامنت مناسب باید «چرا» را توضیح دهد نه «چه چیز» را؛ کد خوانا خودش چه چیز را نشان می‌دهد.'
        ],
        code: {
            caption: 'کامنت یک‌خطی و چندخطی',
            lang: 'javascript',
            source: `// این یک کامنت یک‌خطی است
let x = 5; // کامنت در انتهای خط

/*
   این یک کامنت چندخطی است.
   برای توضیح بلوک‌های بزرگ کد استفاده می‌شود.
*/
let y = 10;

// موقتاً غیرفعال کردن یک خط:
// console.log('این خط اجرا نمی‌شود');

console.log('x + y =', x + y);`
        }
    },
    {
        id: 'js-l7',
        num: '7',
        title: 'JavaScript Variables',
        group: 'Getting Started',
        summary: 'متغیرها ظرف‌هایی برای نگهداری داده‌ها هستند. در JavaScript با کلیدواژه‌های var، let و const متغیر تعریف می‌شود. امروزه استفاده از let و const به‌جای var توصیه می‌شود.',
        points: [
            'متغیر با var، let یا const تعریف می‌شود و مقدار با عملگر = مقداردهی می‌شود.',
            'نام متغیر باید با حرف، _ یا $ شروع شود و حساس به حروف بزرگ و کوچک است.',
            'var قدیمی است و دامنه تابعی دارد؛ let و const دامنه بلوکی دارند.',
            'مقدار let قابل تغییر است، اما مقدار const پس از مقداردهی قابل تغییر نیست.'
        ],
        table: {
            headers: ['کلیدواژه', 'قابل تغییر؟', 'دامنه'],
            rows: [
                ['var', 'بله', 'تابع'],
                ['let', 'بله', 'بلوک'],
                ['const', 'خیر (برای انواع ابتدایی)', 'بلوک']
            ]
        },
        code: {
            caption: 'تعریف و استفاده از متغیرها',
            lang: 'javascript',
            source: `let userName = 'علی';
let age = 25;
const country = 'ایران';

age = 26; // مقدار متغیر let قابل تغییر است

console.log(userName, age, country);
console.log(\`\${userName} \${age} ساله است و در \${country} زندگی می‌کند.\`);`
        },
        tip: 'نام متغیر را معنادار انتخاب کنید؛ totalPrice بهتر از tp است.'
    },
    {
        id: 'js-l8',
        num: '8',
        title: 'JavaScript Let',
        group: 'Getting Started',
        summary: 'کلیدواژه let در ES6 معرفی شد و متغیری با دامنه بلوکی می‌سازد. متغیر let را می‌توان بعداً مقداردهی مجدد کرد اما نمی‌توان دوباره در همان دامنه تعریف کرد.',
        points: [
            'متغیر let فقط در بلوک {} خود قابل دسترسی است.',
            'let را نمی‌توان در همان دامنه دوباره تعریف کرد.',
            'متغیر let قبل از تعریف قابل استفاده نیست (Temporal Dead Zone).',
            'در حلقه‌ها و بلوک‌های if، let رفتار درست‌تری نسبت به var دارد.'
        ],
        code: {
            caption: 'دامنه بلوکی let',
            lang: 'javascript',
            source: `let score = 10;
score = 20; // مقداردهی مجدد مجاز است

if (true) {
    let score = 99; // متغیر جداگانه درون بلوک
    console.log('درون بلوک:', score); // 99
}

console.log('بیرون بلوک:', score); // 20`
        }
    },
    {
        id: 'js-l9',
        num: '9',
        title: 'JavaScript Const',
        group: 'Getting Started',
        summary: 'کلیدواژه const متغیری با دامنه بلوکی و مقدار ثابت می‌سازد. متغیر const را نمی‌توان مقداردهی مجدد کرد، اما اگر مقدارش آبجکت یا آرایه باشد، می‌توان محتوای آن را تغییر داد.',
        points: [
            'متغیر const باید هنگام تعریف مقداردهی شود.',
            'مقدار متغیر const را نمی‌توان بعداً تغییر داد.',
            'برای آبجکت‌ها و آرایه‌های const، تغییر ویژگی‌ها و عناصر مجاز است.',
            'برای مقادیری که تغییر نمی‌کنند، استفاده از const بهترین انتخاب است.'
        ],
        code: {
            caption: 'تفاوت const با let در عمل',
            lang: 'javascript',
            source: `const pi = 3.14159;
// pi = 3; // خطا: Assignment to constant variable

const colors = ['قرمز', 'آبی'];
colors.push('سبز'); // تغییر محتوای آرایه مجاز است
console.log(colors); // ['قرمز', 'آبی', 'سبز']

// colors = []; // خطا: reassign مجاز نیست`
        },
        tip: 'خطای تغییر const در زمان اجرا رخ می‌دهد؛ مرورگر پیام TypeError نمایش می‌دهد.'
    },
    {
        id: 'js-l10',
        num: '10',
        title: 'JavaScript Types',
        group: 'Getting Started',
        summary: 'در JavaScript هر مقدار یک نوع مشخص دارد. انواع ابتدایی شامل String، Number، BigInt، Boolean، Undefined، Null و Symbol است و Objectها (از جمله آرایه‌ها و توابع) نوع مرجع هستند.',
        points: [
            'JavaScript زبانی با تایپ پویا است؛ نوع متغیر می‌تواند در طول اجرا تغییر کند.',
            'انواع ابتدایی: String، Number، BigInt، Boolean، Undefined، Null و Symbol.',
            'آبجکت‌ها، آرایه‌ها و توابع از نوع Object هستند.',
            'برای تشخیص نوع از عملگر typeof استفاده می‌شود؛ typeof null مقدار object برمی‌گرداند که یک باگ تاریخی است.'
        ],
        table: {
            headers: ['نوع', 'مثال'],
            rows: [
                ['String', "'سلام'"],
                ['Number', '42 / 3.14'],
                ['Boolean', 'true / false'],
                ['Undefined', 'let x;'],
                ['Null', 'let y = null;'],
                ['Object', '{ name: "علی" }'],
                ['Array', '[1, 2, 3]']
            ]
        },
        code: {
            caption: 'بررسی نوع مقادیر با typeof',
            lang: 'javascript',
            source: `console.log(typeof 'سلام');   // string
console.log(typeof 42);        // number
console.log(typeof true);      // boolean
console.log(typeof undefined); // undefined
console.log(typeof null);      // object
console.log(typeof [1, 2]);    // object
console.log(Array.isArray([1, 2])); // true`
        }
    },
    {
        id: 'js-l11',
        num: '11',
        title: 'JavaScript Operators',
        group: 'JavaScript Operators',
        summary: 'عملگرها ابزارهایی برای انجام عملیات روی مقادیر هستند. JavaScript عملگرهای ریاضی، انتساب، مقایسه، منطقی، شرطی و رشته‌ای را پشتیبانی می‌کند.',
        points: [
            'عملگرهای ریاضی: +، -، *، /، %، **',
            'عملگرهای مقایسه: ==، ===، !=، !==، >، <، >=، <=',
            'عملگرهای منطقی: &&، ||، !',
            'عملگر شرطی سه‌گانه: شرط ? مقدار درست : مقدار غلط',
            'تفاوت == و === این است که === نوع داده را هم بررسی می‌کند.'
        ],
        table: {
            headers: ['دسته', 'عملگرها'],
            rows: [
                ['ریاضی', '+  -  *  /  %  **'],
                ['انتساب', '=  +=  -=  *=  /=  %='],
                ['مقایسه', '==  ===  !=  !==  >  <  >=  <='],
                ['منطقی', '&&  ||  !'],
                ['رشته‌ای', '+ (اتصال رشته‌ها)']
            ]
        },
        code: {
            caption: 'چند عملگر رایج در عمل',
            lang: 'javascript',
            source: `let a = 10;
let b = 3;

console.log(a + b);  // 13
console.log(a % b);  // 1
console.log(a === 10); // true
console.log(a > 5 && b < 5); // true
console.log(a > 5 ? 'بزرگ‌تر است' : 'کوچک‌تر است');`
        }
    },
    {
        id: 'js-l12',
        num: '12',
        title: 'JavaScript Arithmetic',
        group: 'JavaScript Operators',
        summary: 'عملگرهای ریاضی برای انجام محاسبات عددی استفاده می‌شوند. عملگرهای اصلی جمع، تفریق، ضرب، تقسیم، باقیمانده و توان هستند و اولویت عملگرها ترتیب اجرا را تعیین می‌کند.',
        points: [
            'عملگر + برای جمع اعداد و اتصال رشته‌ها به کار می‌رود.',
            'عملگر % باقیمانده تقسیم را برمی‌گرداند و عملگر ** توان را محاسبه می‌کند.',
            'اولویت عملگرها مثل ریاضی است: پرانتز، توان، ضرب و تقسیم، جمع و تفریق.',
            'عملگرهای افزایشی ++ و کاهشی -- مقدار را یک واحد کم یا زیاد می‌کنند.'
        ],
        code: {
            caption: 'محاسبات ریاضی',
            lang: 'javascript',
            source: `let x = 20;
let y = 6;

console.log('جمع:', x + y);       // 26
console.log('تفریق:', x - y);     // 14
console.log('ضرب:', x * y);       // 120
console.log('تقسیم:', x / y);     // 3.333...
console.log('باقیمانده:', x % y); // 2
console.log('توان:', y ** 2);     // 36
console.log('اولویت:', x + y * 2); // 32
console.log('با پرانتز:', (x + y) * 2); // 52`
        }
    },
    {
        id: 'js-l13',
        num: '13',
        title: 'JavaScript Assignment',
        group: 'JavaScript Operators',
        summary: 'عملگر انتساب (=) مقدار سمت راست را به متغیر سمت چپ می‌دهد. JavaScript عملگرهای انتساب ترکیبی مانند +=، -= و *= نیز دارد که عملیات و انتساب را یکجا انجام می‌دهند.',
        points: [
            'عملگر = مقدار را به متغیر اختصاص می‌دهد.',
            'عملگرهای ترکیبی مثل += مقدار را با عملگر محاسبه و دوباره انتساب می‌دهند.',
            'x += 5 معادل x = x + 5 است.',
            'عملگرهای انتساب منطقی &&=، ||= و ??= نیز در نسخه‌های جدید اضافه شده‌اند.'
        ],
        table: {
            headers: ['عملگر', 'معادل'],
            rows: [
                ['x += y', 'x = x + y'],
                ['x -= y', 'x = x - y'],
                ['x *= y', 'x = x * y'],
                ['x /= y', 'x = x / y'],
                ['x %= y', 'x = x % y'],
                ['x **= y', 'x = x ** y']
            ]
        },
        code: {
            caption: 'عملگرهای انتساب ترکیبی',
            lang: 'javascript',
            source: `let total = 100;

total += 50;  // 150
console.log(total);

total -= 30;  // 120
console.log(total);

total *= 2;   // 240
console.log(total);

total /= 4;   // 60
console.log(total);`
        }
    },
    {
        id: 'js-l14',
        num: '14',
        title: 'JavaScript Comparisons',
        group: 'JavaScript Operators',
        summary: 'عملگرهای مقایسه دو مقدار را با هم مقایسه می‌کنند و نتیجه بولی (true یا false) برمی‌گردانند. تفاوت مهم میان == (مقایسه با تبدیل نوع) و === (مقایسه دقیق) وجود دارد.',
        points: [
            '=== هم مقدار و هم نوع را مقایسه می‌کند و برای استفاده توصیه می‌شود.',
            '== قبل از مقایسه تبدیل نوع انجام می‌دهد و می‌تواند نتایج غیرمنتظره بدهد.',
            'عملگرهای >، <، >= و <= برای مقایسه عددی و الفبایی استفاده می‌شوند.',
            'برای مقایسه رشته‌ها، JavaScript کدهای کاراکترها را مقایسه می‌کند.'
        ],
        table: {
            headers: ['مقایسه', 'نتیجه', 'توضیح'],
            rows: [
                ["'5' == 5", 'true', 'تبدیل نوع انجام می‌شود'],
                ["'5' === 5", 'false', 'نوع رشته و عدد یکسان نیست'],
                ['null == undefined', 'true', 'مقایسه ویژه'],
                ['null === undefined', 'false', 'نوع متفاوت است'],
                ['NaN === NaN', 'false', 'از Number.isNaN استفاده کنید']
            ]
        },
        code: {
            caption: 'مقایسه دقیق و غیردقیق',
            lang: 'javascript',
            source: `console.log(5 == '5');   // true (تبدیل نوع)
console.log(5 === '5');  // false (مقایسه دقیق)

console.log(10 > 5);     // true
console.log(10 <= 10);   // true

console.log('apple' < 'banana'); // true
console.log(Number.isNaN(NaN));  // true`
        }
    },
    {
        id: 'js-l15',
        num: '15',
        title: 'JavaScript Conditional Operators',
        group: 'JavaScript Operators',
        summary: 'دستورهای شرطی به برنامه اجازه می‌دهند بر اساس یک شرط تصمیم بگیرد. if، else if و else برای شاخه‌های متعدد و عملگر سه‌گانه (?:) برای شرط‌های کوتاه استفاده می‌شوند.',
        points: [
            'دستور if کد را زمانی اجرا می‌کند که شرط true باشد.',
            'else if شرط‌های اضافی را بررسی می‌کند و else در صورت نادرست بودن همه شرط‌ها اجرا می‌شود.',
            'عملگر سه‌گانه condition ? expr1 : expr2 شکل کوتاه if/else است.',
            'دستور switch برای مقایسه یک مقدار با چند حالت مختلف مناسب است.'
        ],
        code: {
            caption: 'if / else if / else و عملگر سه‌گانه',
            lang: 'javascript',
            source: `let score = 78;

if (score >= 90) {
    console.log('عالی');
} else if (score >= 75) {
    console.log('خوب');
} else if (score >= 50) {
    console.log('متوسط');
} else {
    console.log('نیاز به تلاش بیشتر');
}

const status = score >= 50 ? 'قبول' : 'مردود';
console.log(status); // قبول`
        }
    }
);
