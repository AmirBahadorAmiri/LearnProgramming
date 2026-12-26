COURSE_LESSONS.push(
    {
        id: 'js-l172',
        num: '172',
        title: 'JavaScript Window',
        group: 'JavaScript Window API',
        summary: 'شیء window بالاترین شیء سراسری در محیط مرورگر است و همه‌چیز از متغیرهای سراسری تا document و APIهای مرورگر زیرمجموعه آن است. از طریق window می‌توان به ابعاد پنجره، تایمرها، رویدادهای بارگذاری و سایر شیءهای مرورگر مثل location و history دسترسی داشت.',
        points: [
            'در اسکریپت مرورگر، window همان شیء سراسری (global object) است؛ متغیرهایی که با var یا اعلان تابع در سطح سراسری تعریف شوند به خصوصیت‌های window تبدیل می‌شوند ولی let و const این‌طور نیستند.',
            'document، location، history، navigator و screen همگی خصوصیت‌های window هستند و می‌توان آن‌ها را بدون نوشتن window به کار برد.',
            'window.innerWidth و window.innerHeight ابعاد ناحیه نمایش (viewport) را بر حسب پیکسل CSS می‌دهند و با رویداد resize به‌روز می‌شوند.',
            'متدهای تایمر مثل setTimeout، setInterval و clearTimeout روی window قرار دارند و همان متدها در Node.js هم با نام‌های مشابه موجودند.',
            'رویدادهای window مثل load، resize و scroll مراحل بارگذاری و تغییر اندازه صفحه را مدیریت می‌کنند؛ DOMContentLoaded وقتی DOM آماده است اجرا می‌شود.'
        ],
        code: {
            caption: 'اندازه پنجره و واکنش به رویداد resize',
            lang: 'javascript',
            source: `console.log('عرض viewport:', window.innerWidth);
console.log('ارتفاع viewport:', window.innerHeight);
console.log('آدرس صفحه:', window.location.href);

function showViewportSize() {
    document.getElementById('size').textContent =
        window.innerWidth + ' x ' + window.innerHeight;
}

window.addEventListener('resize', showViewportSize);
showViewportSize();`
        },
        tip: 'برای دسترسی به شیءهای سراسری می‌توانید از window استفاده کنید ولی بهتر است متغیرهای خود را در سطح سراسری تعریف نکنید تا با خصوصیت‌های window تداخل پیدا نکنند؛ کد را داخل یک IIFE یا ماژول قرار دهید.'
    },
    {
        id: 'js-l173',
        num: '173',
        title: 'JavaScript Screen',
        group: 'JavaScript Window API',
        summary: 'شیء screen اطلاعاتی درباره صفحه‌نمایش دستگاه می‌دهد، نه اندازه پنجره مرورگر. این اطلاعات شامل ابعاد کل صفحه‌نمایش، فضای قابل استفاده پس از کم کردن تسک‌بار و عمق رنگ است.',
        points: [
            'screen.width و screen.height ابعاد کل صفحه‌نمایش را بر حسب پیکسل CSS می‌دهند؛ این ابعاد با اندازه viewport یکی نیست.',
            'screen.availWidth و screen.availHeight فضای در دسترس بدون تسک‌بار یا نوار ابزار سیستم را برمی‌گردانند.',
            'screen.colorDepth و screen.pixelDepth عمق رنگ نمایش را نشان می‌دهند که امروزه معمولاً 24 است.',
            'screen.orientation وضعیت چرخش صفحه (مثل portrait-primary) را نشان می‌دهد و می‌توان به رویداد change آن گوش داد.',
            'برای چیدمان واکنش‌گرا به جای screen از ابعاد viewport و CSS Media Query استفاده کنید.'
        ],
        code: {
            caption: 'نمایش اطلاعات صفحه‌نمایش',
            lang: 'javascript',
            source: `const info = [
    'عرض: ' + screen.width,
    'ارتفاع: ' + screen.height,
    'فضای در دسترس: ' + screen.availWidth + ' x ' + screen.availHeight,
    'عمق رنگ: ' + screen.colorDepth,
    'چرخش: ' + screen.orientation.type
];

document.getElementById('screenInfo').textContent = info.join(' | ');`
        }
    },
    {
        id: 'js-l174',
        num: '174',
        title: 'JavaScript Location',
        group: 'JavaScript Window API',
        summary: 'شیء location آدرس صفحه فعلی را نگه می‌دارد و راه‌های خواندن بخش‌های URL و تغییر صفحه را فراهم می‌کند. هر تغییری در href باعث هدایت مرورگر به آدرس جدید می‌شود.',
        points: [
            'location.href آدرس کامل است؛ اختصاص مقدار جدید به آن یا فراخوانی location.assign(url) صفحه را هدایت می‌کند.',
            'location.replace(url) آدرس فعلی را در تاریخچه جایگزین می‌کند و location.reload() صفحه را دوباره بارگذاری می‌کند.',
            'بخش‌های URL با protocol، hostname، port، pathname، search و hash قابل خواندن هستند و origin ترکیب پروتکل، میزبان و پورت است.',
            'location.search شامل علامت ? و پارامترهاست؛ با new URLSearchParams(location.search) می‌توان پارامترها را خواند و ویرایش کرد.',
            'تغییر hash آدرس بدون بارگذاری مجدد صفحه انجام می‌شود و با رویداد hashchange قابل پیگیری است.'
        ],
        code: {
            caption: 'خواندن پارامترهای URL با URLSearchParams',
            lang: 'javascript',
            source: `const params = new URLSearchParams(location.search);
console.log('شناسه:', params.get('id'));
console.log('همه پارامترها:', params.toString());
console.log('پروتکل:', location.protocol);
console.log('میزبان:', location.hostname);

// هدایت به صفحه دیگر بعد از 3 ثانیه
// setTimeout(() => location.assign('https://example.com'), 3000);`
        },
        tip: 'پیش از استفاده از پارامترهای search در کد یا نمایش آن‌ها، مقدارشان را اعتبارسنجی و در صورت درج در HTML از متن امن (textContent) استفاده کنید؛ داده URL همیشه نامطمئن است.'
    },
    {
        id: 'js-l175',
        num: '175',
        title: 'JavaScript History',
        group: 'JavaScript Window API',
        summary: 'شیء history تاریخچه نشست جاری مرورگر را مدیریت می‌کند و امکان جابه‌جایی بین صفحات و تغییر آدرس بدون بارگذاری مجدد را می‌دهد. در برنامه‌های تک‌صفحه‌ای (SPA) از pushState و رویداد popstate برای مدیریت ناوبری استفاده می‌شود.',
        points: [
            'history.length تعداد ورودی‌های تاریخچه نشست را می‌دهد و history.back() و history.forward() یک صفحه عقب یا جلو می‌روند؛ history.go(n) چند مرحله جابه‌جا می‌شود.',
            'history.pushState(state, unused, url) یک ورودی جدید به تاریخچه اضافه می‌کند و آدرس نوار مرورگر را عوض می‌کند بدون اینکه صفحه بارگذاری شود.',
            'history.replaceState(state, unused, url) ورودی فعلی را ویرایش می‌کند و ورودی جدیدی اضافه نمی‌کند.',
            'پارامتر دوم pushState در مرورگرهای امروزی نادیده گرفته می‌شود و بهتر است null بگذارید؛ آدرس جدید باید هم‌مبدأ (same-origin) باشد.',
            'رویداد popstate هنگام back یا forward رخ می‌دهد و event.state وضعیت ذخیره‌شده را برمی‌گرداند.'
        ],
        code: {
            caption: 'تغییر آدرس و وضعیت بدون بارگذاری صفحه',
            lang: 'javascript',
            source: `history.pushState({ page: 'products' }, null, '/products');
console.log('آدرس جدید:', location.pathname);

window.addEventListener('popstate', event => {
    console.log('وضعیت تاریخچه:', event.state);
    console.log('آدرس فعلی:', location.pathname);
});

// رفتن یک مرحله عقب در تاریخچه
// history.back();`
        }
    },
    {
        id: 'js-l176',
        num: '176',
        title: 'JavaScript Navigator',
        group: 'JavaScript Window API',
        summary: 'شیء navigator اطلاعات مربوط به مرورگر و محیط اجرا را می‌دهد و دسترسی به قابلیت‌هایی مثل کلیپ‌بورد، موقعیت مکانی، دوربین و وضعیت آنلاین را فراهم می‌کند. بیشتر این اطلاعات توصیفی است و نباید برای تصمیم‌های امنیتی یا چیدمان به آن تکیه کرد.',
        points: [
            'navigator.userAgent رشته شناسایی مرورگر است و جعل آن آسان است؛ برای سازگاری به جای آن از Feature Detection (مثل بررسی وجود یک متد) استفاده کنید.',
            'navigator.language و navigator.languages زبان‌های ترجیحی کاربر و navigator.onLine وضعیت تخمینی اتصال شبکه را نشان می‌دهند.',
            'navigator.clipboard.writeText و readText برای کار با کلیپ‌بورد هستند و اغلب به HTTPS و تعامل کاربر نیاز دارند.',
            'navigator.mediaDevices.getUserMedia دسترسی به دوربین و میکروفون را با رضایت کاربر فراهم می‌کند و navigator.geolocation موقعیت مکانی را می‌دهد.',
            'اکثر APIهای navigator فقط در secure context (HTTPS یا localhost) کار می‌کنند.'
        ],
        code: {
            caption: 'خواندن اطلاعات مرورگر و وضعیت اتصال',
            lang: 'javascript',
            source: `console.log('زبان:', navigator.language);
console.log('زبان‌ها:', navigator.languages.join(', '));
console.log('آنلاین:', navigator.onLine);
console.log('کوکی فعال:', navigator.cookieEnabled);
console.log('User Agent:', navigator.userAgent);

window.addEventListener('offline', () => {
    document.body.dataset.connection = 'offline';
});`
        }
    },
    {
        id: 'js-l177',
        num: '177',
        title: 'JavaScript Popup',
        group: 'JavaScript Window API',
        summary: 'window.open پنجره یا زبانه جدیدی باز می‌کند و یک ارجاع به آن برمی‌گرداند که با آن می‌توان پنجره را مدیریت کرد. مرورگرها اغلب پنجره‌های بازشده بدون تعامل کاربر را مسدود می‌کنند و APIهای جدیدتر مثل dialog گزینه بهتری برای نمایش محتوای اضافه هستند.',
        points: [
            'window.open(url, target, features) پنجره جدید باز می‌کند؛ target می‌تواند _blank، _self یا نام پنجره باشد.',
            'ویژگی‌هایی مثل width و height در پارامتر سوم تعریف می‌شوند؛ اگر مرورگر پنجره را مسدود کند مقدار null برمی‌گردد.',
            'برای بستن پنجره‌ای که خودتان باز کرده‌اید از ref.close() استفاده کنید؛ window.close فقط پنجره‌های بازشده با اسکریپت را می‌بندد.',
            'ویژگی noopener یا انتساب ref.opener = null جلوی دسترسی پنجره جدید به پنجره بازکننده را می‌گیرد و امنیت را بالا می‌برد.',
            'کد باز کردن popup باید در واکنش به کلیک کاربر باشد وگرنه مسدودکننده‌های popup آن را می‌بندند؛ برای محتوای درون‌صفحه‌ای بهتر است از dialog یا مودال استفاده کنید.'
        ],
        code: {
            caption: 'باز کردن پنجره جدید در واکنش به کلیک کاربر',
            lang: 'javascript',
            source: `const openBtn = document.getElementById('openBtn');

openBtn.addEventListener('click', () => {
    const popup = window.open(
        'help.html',
        'helpWindow',
        'width=480,height=360'
    );

    if (!popup) {
        alert('مرورگر باز کردن پنجره را مسدود کرد.');
        return;
    }

    popup.opener = null; // پنجره جدید به پنجره بازکننده دسترسی ندارد
    popup.focus();
});`
        }
    },
    {
        id: 'js-l178',
        num: '178',
        title: 'JavaScript Alert',
        group: 'JavaScript Window API',
        summary: 'alert، confirm و prompt سه تابع ساده مرورگر برای نمایش پیام و گرفتن ورودی هستند. این توابع modal هستند و اجرای اسکریپت را تا پاسخ کاربر متوقف می‌کنند و ظاهرشان را مرورگر تعیین می‌کند.',
        points: [
            'alert(message) پیام را نمایش می‌دهد و مقدار خاصی برنمی‌گرداند (undefined).',
            'confirm(message) دکمه‌های تأیید و لغو نشان می‌دهد و مقدار true یا false برمی‌گرداند.',
            'prompt(message, default) یک ورودی متنی می‌گیرد؛ اگر کاربر لغو کند null و در غیر این صورت رشته برمی‌گردد.',
            'این توابع اجرای اسکریپت را متوقف می‌کنند و در تجربه کاربری مدرن معمولاً به جای آن‌ها از dialog و فرم‌های سفارشی استفاده می‌شود.',
            'خروجی prompt همیشه رشته است؛ برای عدد باید با Number() یا parseInt() تبدیل کنید و ورودی را اعتبارسنجی کنید.'
        ],
        code: {
            caption: 'گرفتن نام و تأیید کاربر',
            lang: 'javascript',
            source: `const name = prompt('نام خود را وارد کنید:', 'کاربر');

if (name !== null) {
    const clean = name.trim() || 'ناشناس';
    alert('سلام ' + clean + '!');
}

const remove = confirm('آیا از حذف آیتم مطمئن هستید؟');

if (remove) {
    console.log('آیتم حذف شد');
} else {
    console.log('عملیات لغو شد');
}`
        }
    },
    {
        id: 'js-l179',
        num: '179',
        title: 'JavaScript Cookies',
        group: 'JavaScript Window API',
        summary: 'کوکی‌ها داده‌های کوچکی هستند که در مرورگر ذخیره می‌شوند و با هر درخواست هم‌مبدأ به سرور فرستاده می‌شوند. در سمت کلاینت از document.cookie برای خواندن و نوشتن آن‌ها استفاده می‌شود.',
        points: [
            'document.cookie همه کوکی‌های قابل دسترس (غیر HttpOnly) را به صورت یک رشته با جداکننده ; برمی‌گرداند.',
            'برای تنظیم کوکی رشته "name=value; expires=...; path=/; SameSite=Lax; Secure" را به document.cookie اختصاص می‌دهید؛ انتساب، کوکی هم‌نام و هم‌مسیر قبلی را بازنویسی می‌کند.',
            'کوکی HttpOnly توسط جاوااسکریپت خوانده نمی‌شود و برای اطلاعات حساس مثل نشست کاربر بهتر است از آن استفاده شود؛ مقدار کوکی همیشه رشته است.',
            'تاریخ expires باید به فرمت GMT باشد؛ برای حذف کوکی، همان کوکی را با expires در گذشته تنظیم کنید.',
            'کوکی‌ها با هر درخواست به سرور ارسال می‌شوند و حجم محدودی دارند (حدود 4 کیلوبایت)؛ برای داده‌های بزرگ‌تر و فقط کلاینت از localStorage استفاده کنید.'
        ],
        code: {
            caption: 'تنظیم، خواندن و حذف کوکی',
            lang: 'javascript',
            source: `function setCookie(name, value, days) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = name + '=' + encodeURIComponent(value) +
        '; expires=' + expires + '; path=/; SameSite=Lax';
}

function getCookie(name) {
    const prefix = name + '=';
    const item = document.cookie.split('; ').find(c => c.startsWith(prefix));
    return item ? decodeURIComponent(item.slice(prefix.length)) : null;
}

setCookie('theme', 'dark', 7);
console.log(getCookie('theme'));`
        },
        tip: 'مقدار کوکی را با encodeURIComponent کدگذاری کنید تا کاراکترهایی مثل ; و = داخل مقدار آن خرابش نکنند؛ اطلاعات حساس را هرگز در کوکی قابل خواندن با جاوااسکریپت ذخیره نکنید.'
    },
    {
        id: 'js-l180',
        num: '180',
        title: 'JavaScript Fetch API',
        group: 'JavaScript Fetch API',
        summary: 'Fetch API روش جدید و مبتنی بر Promise برای ارسال درخواست‌های HTTP و دریافت پاسخ است. با چند خط کد و به شکلی تمیزتر از XMLHttpRequest می‌توان داده از سرور گرفت یا به آن فرستاد.',
        points: [
            'fetch(url, options) یک Promise برمی‌گرداند که به شیء Response حل می‌شود؛ متدهای json()، text() و blob() بدنه پاسخ را می‌خوانند و هر کدام Promise هستند.',
            'fetch روی خطای HTTP (مثل 404 یا 500) reject نمی‌شود؛ باید response.ok یا response.status را خودتان بررسی کنید.',
            'خطاهای شبکه و لغو درخواست باعث reject می‌شوند و با try/catch در async function یا catch() مدیریت می‌شوند.',
            'متد و هدرها با پارامتر دوم تنظیم می‌شوند؛ برای ارسال JSON از headers: { "Content-Type": "application/json" } و JSON.stringify استفاده کنید.',
            'به‌طور پیش‌فرض credentials برابر same-origin است؛ برای ارسال کوکی در درخواست‌های بین‌دامنه باید مقدار آن را صریحاً تنظیم کنید.'
        ],
        code: {
            caption: 'دریافت داده با fetch و async/await همراه با مدیریت خطا',
            lang: 'javascript',
            source: `async function loadTodo(id) {
    const url = 'https://jsonplaceholder.typicode.com/todos/' + id;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('خطای HTTP: ' + response.status);
        }

        const todo = await response.json();
        console.log('عنوان:', todo.title);
        console.log('انجام شده:', todo.completed);
        return todo;
    } catch (error) {
        console.error('دریافت داده ناموفق بود:', error.message);
        return null;
    }
}

loadTodo(1);`
        },
        tip: 'درخواست‌های واقعی ممکن است کند یا ناموفق باشند؛ حالت بارگذاری و پیام خطا را به کاربر نشان دهید و برای جلوگیری از ارسال درخواست تکراری، دکمه را تا پایان درخواست غیرفعال کنید.'
    },
    {
        id: 'js-l181',
        num: '181',
        title: 'JSON Introduction',
        group: 'JavaScript JSON',
        summary: 'JSON یا JavaScript Object Notation یک قالب متنی سبک برای تبادل داده است. این قالب از نحو جاوااسکریپت الهام گرفته اما مستقل از زبان است و تقریباً همه زبان‌های برنامه‌نویسی از آن پشتیبانی می‌کنند.',
        points: [
            'JSON داده را در قالب جفت‌های کلید/مقدار و آرایه‌ها نمایش می‌دهد و برای APIها و فایل‌های پیکربندی بسیار رایج است.',
            'JSON و جاوااسکریپت یکی نیستند؛ JSON فقط قالب متنی است و JSON.parse آن را به مقدار جاوااسکریپت تبدیل می‌کند.',
            'نحو JSON محدودتر از جاوااسکریپت است: کلیدها و رشته‌ها باید در نقل‌قول دوگانه باشند و کامنت، کاما اضافه و توابع در آن مجاز نیستند.',
            'انواع مجاز مقدار در JSON: رشته، عدد، شیء، آرایه، true، false و null.',
            'فایل‌های JSON پسوند .json دارند و نوع MIME آن‌ها application/json است.'
        ],
        code: {
            caption: 'یک نمونه داده JSON',
            lang: 'json',
            source: `{
    "id": 1,
    "name": "سارا محمدی",
    "role": "توسعه‌دهنده فرانت‌اند",
    "skills": ["JavaScript", "HTML", "CSS"],
    "active": true,
    "projects": null
}`
        },
        tip: 'داده‌ای که از سمت کاربر یا اینترنت می‌آید را قبل از استفاده با try/catch تجزیه کنید و به ساختار آن اعتماد نکنید؛ JSON فقط یک قالب متنی است نه نوع داده امن.'
    },
    {
        id: 'js-l182',
        num: '182',
        title: 'JSON Syntax',
        group: 'JavaScript JSON',
        summary: 'نحو JSON از قواعد سخت‌گیرانه‌ای پیروی می‌کند: داده به صورت جفت کلید/مقدار در آکولاد {} و فهرست‌های منظم در کروشه [] نوشته می‌شود. رعایت نکردن این قواعد باعث خطای تجزیه (SyntaxError) می‌شود.',
        points: [
            'کلیدها همیشه رشته‌های داخل نقل‌قول دوگانه هستند و علامت «:» آن‌ها را از مقدار جدا می‌کند؛ جفت‌ها با کاما از هم جدا می‌شوند.',
            'رشته‌ها فقط با نقل‌قول دوگانه نوشته می‌شوند؛ نقل‌قول تک‌تایی در JSON معتبر نیست.',
            'کاما اضافه بعد از آخرین عضو شیء یا آرایه مجاز نیست و کامنت (// یا /* */) هم پشتیبانی نمی‌شود.',
            'مقادیر می‌توانند شیء، آرایه، رشته، عدد، true، false یا null باشند؛ undefined و توابع در JSON وجود ندارند.',
            'JSON به حروف بزرگ و کوچک حساس است؛ true و false و null باید با حروف کوچک نوشته شوند.'
        ],
        code: {
            caption: 'ساختار معتبر یک شیء JSON',
            lang: 'json',
            source: `{
    "title": "آموزش JavaScript",
    "level": "مقدماتی",
    "lessons": 20,
    "free": true,
    "author": {
        "name": "علی رضایی",
        "email": null
    },
    "tags": ["javascript", "web", "json"]
}`
        },
        tip: 'برای بررسی درستی یک متن JSON از JSON.parse یا ابزارهای اعتبارسنجی استفاده کنید؛ خطاهایی مثل کامای اضافه یا نقل‌قول تک‌تایی رایج‌ترین اشتباه‌ها هستند.'
    },
    {
        id: 'js-l183',
        num: '183',
        title: 'JSON Values',
        group: 'JavaScript JSON',
        summary: 'در JSON فقط شش نوع مقدار مجاز است: رشته، عدد، شیء، آرایه، بولین و null. همین محدودیت باعث می‌شود داده بین همه زبان‌ها و سیستم‌ها به‌سادگی جابه‌جا شود.',
        points: [
            'رشته‌ها با نقل‌قول دوگانه محصور می‌شوند و می‌توانند حروف یونیکد مثل حروف فارسی و دنباله‌های فرار مثل \\n و \\" داشته باشند.',
            'عددها در JSON از قالب اعشاری و نماد علمی پشتیبانی می‌کنند اما NaN، Infinity و صفر ابتدایی مثل 012 در آن مجاز نیستند.',
            'شیء مجموعه‌ای از جفت‌های نام/مقدار است و آرایه فهرستی مرتب از مقدارها؛ هر دو می‌توانند تودرتو باشند.',
            'true، false و null به صورت مستقیم و با حروف کوچک نوشته می‌شوند؛ undefined، تابع و Date مستقیم در JSON نمایش داده نمی‌شوند.',
            'مقدار Date هنگام JSON.stringify به رشته ISO تبدیل می‌شود و هنگام خواندن باید با کد دستی به Date برگردانده شود.'
        ],
        code: {
            caption: 'انواع مقدار مجاز در JSON',
            lang: 'json',
            source: `{
    "stringValue": "متن فارسی",
    "escaped": "خط اول\\nخط دوم",
    "integer": 42,
    "decimal": 3.14,
    "scientific": 1e3,
    "negative": -7,
    "booleanTrue": true,
    "booleanFalse": false,
    "nothing": null,
    "list": [1, "دو", false, null],
    "nested": { "key": "value" }
}`
        }
    },
    {
        id: 'js-l184',
        num: '184',
        title: 'JSON Parse',
        group: 'JavaScript JSON',
        summary: 'متد JSON.parse یک رشته JSON را می‌گیرد و مقدار جاوااسکریپت متناظر با آن مانند شیء، آرایه یا عدد را برمی‌گرداند. این متد برای تبدیل پاسخ APIها به داده قابل استفاده در کد ضروری است.',
        points: [
            'JSON.parse(text) در صورت معتبر نبودن نحو، SyntaxError پرتاب می‌کند؛ ورودی نامطمئن را داخل try/catch قرار دهید.',
            'پارامتر دوم (reviver) تابعی است که برای هر مقدار فراخوانی می‌شود و می‌تواند مقدار را تغییر دهد یا با برگرداندن undefined آن را حذف کند.',
            'JSON.parse از نظر امنیتی امن‌تر از eval است و نباید به جای آن از eval استفاده کرد.',
            'رشته‌های تاریخ در JSON به Date تبدیل نمی‌شوند و باید بعد از parse با new Date() یا با reviver به Date تبدیل شوند.',
            'JSON.parse فقط رشته‌ای را می‌پذیرد که کل آن JSON معتبر باشد؛ متن‌هایی با نقل‌قول تکی، کامنت یا کامای اضافه خطا می‌دهند.'
        ],
        code: {
            caption: 'تجزیه JSON و تبدیل تاریخ با reviver',
            lang: 'javascript',
            source: `const text = '{"name":"سارا","age":29,"skills":["JavaScript","CSS"]}';

try {
    const user = JSON.parse(text);
    console.log(user.name);      // سارا
    console.log(user.skills[1]); // CSS
} catch (error) {
    console.error('JSON نامعتبر است:', error.message);
}

// تبدیل تاریخ ذخیره‌شده به Date
const withDate = JSON.parse(
    '{"createdAt":"2026-01-01T10:00:00.000Z"}',
    (key, value) => (key === 'createdAt' ? new Date(value) : value)
);

console.log(withDate.createdAt.getFullYear()); // 2026`
        }
    },
    {
        id: 'js-l185',
        num: '185',
        title: 'JSON Stringify',
        group: 'JavaScript JSON',
        summary: 'متد JSON.stringify مقدار جاوااسکریپت را به رشته JSON تبدیل می‌کند. این متد هنگام ارسال داده به سرور با fetch یا ذخیره داده در localStorage کاربرد دارد.',
        points: [
            'JSON.stringify(value) شیء یا آرایه را به رشته JSON تبدیل می‌کند؛ مقدارهای undefined، تابع و Symbol در شیء حذف می‌شوند.',
            'پارامتر دوم (replacer) می‌تواند آرایه‌ای از کلیدهای مجاز یا تابعی برای فیلتر و تغییر مقدارها باشد.',
            'پارامتر سوم (space) تعداد فاصله‌های تورفتگی را تعیین می‌کند و برای خروجی خوانا معمولاً 2 می‌گذارند.',
            'ارجاع چرخه‌ای (circular) باعث خطای TypeError می‌شود و باید با replacer یا ساختار داده بدون چرخه برطرف شود.',
            'اگر شیء متد toJSON داشته باشد، JSON.stringify از خروجی آن استفاده می‌کند؛ Date به طور خودکار به رشته ISO تبدیل می‌شود.'
        ],
        code: {
            caption: 'تبدیل شیء به JSON با حذف فیلد حساس',
            lang: 'javascript',
            source: `const user = {
    name: 'سارا',
    age: 29,
    password: 'secret',
    status: undefined,
    greet() { return 'سلام'; }
};

const json = JSON.stringify(user, (key, value) => {
    if (key === 'password') return undefined;
    return value;
}, 2);

console.log(json);

// ذخیره و خواندن از localStorage
localStorage.setItem('user', json);
const saved = JSON.parse(localStorage.getItem('user'));
console.log(saved.name);`
        },
        tip: 'هنگام خواندن داده از localStorage همیشه JSON.parse را در try/catch بگذارید؛ ممکن است کاربر یا کد دیگری مقدار ذخیره‌شده را دستکاری کرده باشد و JSON معتبر نباشد.'
    },
    {
        id: 'js-l186',
        num: '186',
        title: 'JSON Fetch',
        group: 'JavaScript JSON',
        summary: 'در عمل بیشتر داده‌های JSON از یک API با درخواست fetch دریافت می‌شوند. پس از دریافت پاسخ، با متد response.json() بدنه JSON خوانده و به مقدار جاوااسکریپت تبدیل می‌شود.',
        points: [
            'response.json() بدنه پاسخ را می‌خواند، JSON را تجزیه می‌کند و Promise برمی‌گرداند که با await به داده تبدیل می‌شود.',
            'اگر پاسخ JSON معتبر نباشد، response.json() با SyntaxError رد می‌شود؛ آن را در try/catch مدیریت کنید.',
            'قبل از خواندن body، response.ok را بررسی کنید تا خطاهای 404 یا 500 به شکل داده نامعتبر پردازش نشوند.',
            'هر Response فقط یک بار بدنه‌اش خوانده می‌شود؛ اگر به استفاده مجدد نیاز دارید، response.clone() بگیرید.',
            'برخی APIها داده را درون یک فیلد مثل data یا results برمی‌گردانند؛ ساختار واقعی پاسخ را با console.log بررسی کنید.'
        ],
        code: {
            caption: 'دریافت و تجزیه JSON از یک API عمومی',
            lang: 'javascript',
            source: `async function fetchTodo(id) {
    const url = 'https://jsonplaceholder.typicode.com/todos/' + id;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        const data = await response.json();
        console.log('شناسه:', data.id);
        console.log('عنوان:', data.title);
        console.log('وضعیت:', data.completed ? 'انجام شده' : 'در انتظار');
        return data;
    } catch (error) {
        console.error('خطا در دریافت JSON:', error.message);
        return null;
    }
}

fetchTodo(1);`
        }
    },
    {
        id: 'js-l187',
        num: '187',
        title: 'JSON HTML',
        group: 'JavaScript JSON',
        summary: 'برای نمایش داده‌های JSON در صفحه، آن را به عناصر HTML تبدیل می‌کنیم. رایج‌ترین روش ساختن عناصر DOM و درج مقدار با textContent است تا از تزریق کد مخرب جلوگیری شود.',
        points: [
            'داده JSON را با fetch یا JSON.parse به دست آورید، سپس روی آرایه‌ها با forEach یا map پیمایش کنید و برای هر آیتم عنصر بسازید.',
            'برای متن از textContent و برای صفت‌ها از setAttribute استفاده کنید؛ innerHTML با داده نامطمئن می‌تواند منجر به XSS شود.',
            'با document.createElement و appendChild عناصر را بسازید یا چند عنصر را در DocumentFragment جمع کنید تا تعداد بازچینش صفحه کم شود.',
            'مقادیر را قبل از نمایش در صورت نیاز قالب‌بندی کنید؛ مثلاً تاریخ را به رشته خوانا و بولین را به متن فارسی تبدیل کنید.',
            'برای فهرست‌های پویا همیشه حالت خالی (بدون داده) و محدودیت تعداد آیتم را در نظر بگیرید.'
        ],
        code: {
            caption: 'ساخت فهرست HTML از داده JSON به شکل امن',
            lang: 'javascript',
            source: `const posts = [
    { id: 1, title: 'آموزش JavaScript', body: 'شروع برنامه‌نویسی وب', published: true },
    { id: 2, title: 'آموزش JSON', body: 'تبادل داده بین کلاینت و سرور', published: false }
];

const list = document.getElementById('postList');
list.textContent = '';

if (posts.length === 0) {
    const empty = document.createElement('p');
    empty.textContent = 'هیچ نوشته‌ای وجود ندارد.';
    list.appendChild(empty);
} else {
    const fragment = document.createDocumentFragment();

    posts.forEach(post => {
        const article = document.createElement('article');

        const title = document.createElement('h3');
        title.textContent = post.title;

        const body = document.createElement('p');
        body.textContent = post.body;

        const status = document.createElement('small');
        status.textContent = post.published ? 'منتشر شده' : 'پیش‌نویس';

        article.append(title, body, status);
        fragment.appendChild(article);
    });

    list.appendChild(fragment);
}`
        },
        tip: 'اگر داده از سرور یا کاربر می‌آید هرگز آن را مستقیم داخل innerHTML نگذارید؛ با textContent و createElement متن را به شکل امن نمایش دهید.'
    },
    {
        id: 'js-l188',
        num: '188',
        title: 'JSON vs XML',
        group: 'JavaScript JSON',
        summary: 'JSON و XML هر دو قالب‌های متنی برای تبادل داده هستند. JSON کوتاه‌تر است و مستقیماً با جاوااسکریپت کار می‌کند، در حالی که XML ساختار انعطاف‌پذیرتری با صفت‌ها و فضای نام دارد و در برخی سیستم‌های قدیمی و سندمحور رایج است.',
        points: [
            'JSON سبک‌تر و کم‌حجم‌تر است و با JSON.parse و JSON.stringify بدون کتابخانه در جاوااسکریپت کار می‌کند.',
            'XML برای اسناد، ساختارهای تودرتو پیچیده، صفت‌ها و فضای نام (Namespace) مناسب‌تر است و از Schema و اعتبارسنجی قوی پشتیبانی می‌کند.',
            'در XML برخلاف JSON کامنت و صفت مجاز است و ترتیب عناصر مهم است؛ در JSON کلیدها ترتیب معناداری ندارند.',
            'امروزه بیشتر APIهای وب از JSON استفاده می‌کنند اما سرویس‌های قدیمی یا سازمانی و فیدهای RSS همچنان XML هستند.',
            'انتخاب بین این دو به نیاز پروژه بستگی دارد و هر دو قابل تبدیل به یکدیگر هستند.'
        ],
        table: {
            headers: ['ویژگی', 'JSON', 'XML'],
            rows: [
                ['حجم و خوانایی', 'کوتاه و فشرده', 'تگ‌های بیشتر و حجیم‌تر'],
                ['تجزیه در جاوااسکریپت', 'JSON.parse داخلی', 'نیاز به DOMParser'],
                ['کامنت', 'پشتیبانی نمی‌شود', 'پشتیبانی می‌شود'],
                ['صفت‌ها', 'ندارد؛ فقط کلید/مقدار', 'دارد'],
                ['نوع داده', 'رشته، عدد، بولین، null، شیء، آرایه', 'همه‌چیز به صورت متن'],
                ['کاربرد رایج', 'APIهای REST و پیکربندی', 'RSS، SOAP و اسناد ساختاری']
            ]
        },
        code: {
            caption: 'همان داده به صورت JSON',
            lang: 'json',
            source: `{
    "book": {
        "id": 101,
        "title": "برنامه‌نویسی وب",
        "author": "مریم احمدی",
        "price": 250000,
        "available": true
    }
}`
        },
        tip: 'اگر یک سرویس فقط XML می‌دهد، می‌توانید با DOMParser آن را در مرورگر پردازش کنید یا در سرور به JSON تبدیل کنید؛ برای API جدید معمولاً JSON انتخاب ساده‌تری است.'
    }
);
