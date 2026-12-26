COURSE_LESSONS.push(
    {
        id: 'js-l189',
        num: '189',
        title: 'Web APIs Introduction',
        group: 'JavaScript Web APIs',
        summary: 'Web APIها رابط‌های آماده‌ای هستند که مرورگر برای تعامل با قابلیت‌های دستگاه و وب در اختیار JavaScript می‌گذارد. این رابط‌ها بخشی از خود زبان نیستند و هر مرورگر آن‌ها را پیاده‌سازی می‌کند. با آن‌ها می‌توان به موقعیت مکانی، حافظه مرورگر، ورودی‌های مختلف، اعتبارسنجی فرم و پردازش‌های پس‌زمینه دسترسی داشت.',
        points: [
            'Web API مجموعه‌ای از اشیاء و متدهای از پیش ساخته‌شده است که مرورگر در اختیار JavaScript قرار می‌دهد.',
            'این APIها بخشی از زبان JavaScript نیستند و پیاده‌سازی آن‌ها به عهده مرورگر است؛ بنابراین پشتیبانی و رفتار آن‌ها بین مرورگرها کمی متفاوت است.',
            'برخی APIهای رایج عبارت‌اند از DOM، Fetch، Web Storage، Geolocation، Pointer Events و Web Worker.',
            'برای APIهای حساس مانند Geolocation یا Notification باید از کاربر اجازه بگیرید و صفحه روی HTTPS یا localhost اجرا شود.',
            'پیش از استفاده از هر API بهتر است پشتیبانی آن را بررسی کنید و برای موارد پشتیبانی‌نشده راه‌حل جایگزین داشته باشید.'
        ],
        table: {
            headers: ['API', 'کاربرد'],
            rows: [
                ['DOM', 'تغییر ساختار و محتوای صفحه'],
                ['Fetch', 'ارسال درخواست HTTP به سرور'],
                ['Web Storage', 'ذخیره داده در مرورگر'],
                ['Geolocation', 'دریافت موقعیت مکانی کاربر'],
                ['Web Worker', 'اجرای کد در رشته پس‌زمینه']
            ]
        },
        code: {
            caption: 'بررسی پشتیبانی مرورگر از چند Web API',
            lang: 'javascript',
            source: `console.log('Geolocation:', 'geolocation' in navigator);
console.log('LocalStorage:', typeof localStorage !== 'undefined');
console.log('Fetch:', typeof fetch === 'function');
console.log('Worker:', typeof Worker === 'function');

// DOM API برای تغییر عنوان صفحه
document.title = 'نمایش Web APIها';`
        },
        tip: 'برای دیدن همه APIهای در دسترس می‌توانید در Console مرورگر عبارت window را تایپ کنید و فهرست ویژگی‌های آن را ببینید.'
    },
    {
        id: 'js-l190',
        num: '190',
        title: 'API',
        group: 'JavaScript Web APIs',
        summary: 'API یا رابط برنامه‌نویسی، قراردادی است که دو بخش نرم‌افزار از طریق آن با هم ارتباط برقرار می‌کنند. در وب، APIهای مرورگری مانند localStorage مستقیماً در JavaScript در دسترس‌اند و APIهای HTTP مانند REST از طریق fetch با سرور ارتباط می‌گیرند. هر دو نوع به شما اجازه می‌دهند بدون دانستن جزئیات داخلی، از قابلیت آماده استفاده کنید.',
        points: [
            'API مخفف Application Programming Interface است؛ مجموعه‌ای از قوانین که تعامل بین دو بخش نرم‌افزار را مشخص می‌کند.',
            'APIهای مرورگری مثل DOM و localStorage مستقیماً روی اشیاء JavaScript در دسترس‌اند.',
            'APIهای HTTP مثل REST از طریق آدرس، متد (GET، POST و ...) و کد وضعیت با سرور ارتباط برقرار می‌کنند.',
            'متد fetch یک Promise برمی‌گرداند و پاسخ معمولاً با response.json() به شیء JavaScript تبدیل می‌شود.',
            'همیشه مقدار response.ok و خطاهای شبکه را بررسی کنید و کد وضعیت‌های 4xx و 5xx را مدیریت کنید.'
        ],
        table: {
            headers: ['مفهوم', 'توضیح'],
            rows: [
                ['Endpoint', 'آدرس مشخصی که درخواست به آن فرستاده می‌شود'],
                ['Method', 'نوع عمل مثل GET برای خواندن و POST برای ساخت'],
                ['Status Code', 'نتیجه درخواست مثل 200 موفق یا 404 پیدا نشد'],
                ['JSON', 'فرمت رایج تبادل داده که از رشته و شیء پشتیبانی می‌کند']
            ]
        },
        code: {
            caption: 'فراخوانی یک API HTTP با fetch و async/await',
            lang: 'javascript',
            source: `async function getUser() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        if (!response.ok) {
            throw new Error('خطای سرور: ' + response.status);
        }
        const user = await response.json();
        console.log(user.name, user.email);
    } catch (error) {
        console.error('درخواست ناموفق بود:', error.message);
    }
}

getUser();`
        },
        tip: 'برای تست APIها می‌توانید از ابزارهایی مثل curl، Postman یا تب Network در Developer Tools مرورگر استفاده کنید.'
    },
    {
        id: 'js-l191',
        num: '191',
        title: 'Geolocation API',
        group: 'JavaScript Web APIs',
        summary: 'Geolocation API به صفحه اجازه می‌دهد موقعیت جغرافیایی دستگاه را با اجازه کاربر دریافت کند. این API از طریق navigator.geolocation در دسترس است و در مرورگرهای دسکتاپ و موبایل کاربرد دارد. دقت موقعیت به منبعی مثل GPS، Wi-Fi یا IP بستگی دارد و ممکن است کمی خطا داشته باشد.',
        points: [
            'Geolocation API فقط در صفحه‌های امن (HTTPS یا localhost) در دسترس است و مرورگر برای آن از کاربر اجازه می‌گیرد.',
            'متد getCurrentPosition برای دریافت یک‌باره موقعیت و watchPosition برای پیگیری تغییرات موقعیت استفاده می‌شود.',
            'callback موفقیت شیء position با ویژگی coords شامل latitude، longitude، accuracy، altitude و speed را می‌دهد.',
            'callback خطا شیء GeolocationPositionError با code و message برمی‌گرداند؛ code=1 یعنی اجازه داده نشده، code=2 یعنی موقعیت در دسترس نیست و code=3 یعنی زمان تمام شده.',
            'دقت و سرعت موقعیت‌یابی به سخت‌افزار و محیط بستگی دارد؛ گاهی چند ثانیه طول می‌کشد و در فضای بسته GPS ضعیف است.'
        ],
        code: {
            caption: 'دریافت موقعیت فعلی کاربر',
            lang: 'javascript',
            source: `const status = document.getElementById('status');

function showPosition(position) {
    const { latitude, longitude, accuracy } = position.coords;
    status.textContent = \`عرض: \${latitude}، طول: \${longitude} (دقت \${accuracy} متر)\`;
}

function showError(error) {
    const messages = {
        1: 'کاربر اجازه دسترسی به موقعیت را نداد.',
        2: 'موقعیت در دسترس نیست.',
        3: 'زمان درخواست موقعیت به پایان رسید.'
    };
    status.textContent = messages[error.code] || 'خطای ناشناخته';
}

if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(showPosition, showError, {
        enableHighAccuracy: true,
        timeout: 10000
    });
} else {
    status.textContent = 'مرورگر از Geolocation پشتیبانی نمی‌کند.';
}`
        },
        tip: 'اگر کاربر اجازه را رد کند، مرورگر آن را برای همان دامنه به خاطر می‌سپارد؛ برای دریافت دوباره باید از تنظیمات سایت اجازه را تغییر دهد.'
    },
    {
        id: 'js-l192',
        num: '192',
        title: 'Web Pointer API',
        group: 'JavaScript Web APIs',
        summary: 'Pointer Events همه انواع ورودی اشاره‌گر شامل ماوس، لمس و قلم را در یک مجموعه رویداد یکسان مدیریت می‌کنند. به جای گوش دادن جداگانه به mouse و touch می‌توانید از pointerdown، pointermove، pointerup و pointercancel استفاده کنید. این API برای کشیدن و رها کردن، طراحی با قلم و بازی‌های لمسی مناسب است.',
        points: [
            'رویدادهای pointerdown، pointermove، pointerup، pointercancel و pointerover همه ورودی‌های اشاره‌گر را پوشش می‌دهند.',
            'ویژگی pointerType نوع اشاره‌گر را مشخص می‌کند: mouse برای ماوس، pen برای قلم و touch برای لمس.',
            'ویژگی pointerId هر اشاره‌گر را مشخص می‌کند و برای پشتیبانی از چند لمس هم‌زمان (multi-touch) لازم است.',
            'setPointerCapture و releasePointerCapture باعث می‌شوند رویدادهای یک اشاره‌گر حتی با خارج شدن از عنصر به همان عنصر برسند.',
            'برای جلوگیری از اسکرول یا زوم لمسی هنگام کشیدن، از خاصیت CSS به نام touch-action یا متد preventDefault استفاده کنید.'
        ],
        code: {
            caption: 'مدیریت یک اشاره‌گر روی عنصر pad',
            lang: 'javascript',
            source: `const pad = document.getElementById('pad');

pad.addEventListener('pointerdown', (event) => {
    pad.setPointerCapture(event.pointerId);
    console.log('شروع', event.pointerType, event.pointerId);
});

pad.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'mouse' && event.buttons === 0) return;
    console.log('حرکت', event.clientX, event.clientY);
});

pad.addEventListener('pointerup', (event) => {
    pad.releasePointerCapture(event.pointerId);
    console.log('پایان', event.pointerType);
});`
        },
        tip: 'در CSS می‌توانید برای عنصر کشیدنی مقدار touch-action: none قرار دهید تا لمس باعث اسکرول صفحه نشود.'
    },
    {
        id: 'js-l193',
        num: '193',
        title: 'Web Storage API',
        group: 'JavaScript Web APIs',
        summary: 'Web Storage API دو سازوکار localStorage و sessionStorage برای ذخیره داده‌های متنی در مرورگر فراهم می‌کند. داده‌ها در قالب جفت‌های کلید و مقدار ذخیره می‌شوند و ماندگاری آن‌ها به نوع storage بستگی دارد. این API برای ذخیره تنظیمات کاربر، سبد خرید، پیش‌نویس فرم و حالت رابط کاربری بسیار رایج است.',
        points: [
            'localStorage داده را به‌صورت ماندگار نگه می‌دارد و بین تب‌ها و پنجره‌های همان دامنه مشترک است.',
            'sessionStorage فقط در همان تب یا پنجره زنده است و با بسته شدن تب پاک می‌شود.',
            'هر دو فقط رشته ذخیره می‌کنند؛ برای ذخیره شیء یا آرایه از JSON.stringify هنگام ذخیره و JSON.parse هنگام خواندن استفاده کنید.',
            'متدهای اصلی setItem(key, value)، getItem(key)، removeItem(key) و clear() هستند و ویژگی length تعداد آیتم‌ها را می‌دهد.',
            'داده‌های ذخیره‌شده روی مرورگر کاربر است و هر کد هم‌دامنه به آن دسترسی دارد؛ نباید رمز عبور، توکن یا اطلاعات حساس ذخیره کرد.'
        ],
        code: {
            caption: 'ذخیره و خواندن شیء با localStorage',
            lang: 'javascript',
            source: `const user = { name: 'سارا', score: 42 };
localStorage.setItem('user', JSON.stringify(user));

const saved = localStorage.getItem('user');
console.log(saved); // یک رشته
if (saved) {
    const parsed = JSON.parse(saved);
    console.log(parsed.name, parsed.score);
}

sessionStorage.setItem('step', '2');
console.log(sessionStorage.getItem('step'));

localStorage.removeItem('user');`
        },
        tip: 'حجم ذخیره‌سازی معمولاً حدود ۵ مگابایت برای هر دامنه است و ذخیره داده زیاد ممکن است باعث خطای QuotaExceededError شود.'
    },
    {
        id: 'js-l194',
        num: '194',
        title: 'Validation API',
        group: 'JavaScript Web APIs',
        summary: 'Constraint Validation API به فرم‌های HTML امکان اعتبارسنجی کامل و بومی می‌دهد. با ویژگی‌هایی مثل required، minlength، pattern و type مرورگر خودش ورودی را بررسی می‌کند و با متدهای checkValidity، reportValidity و setCustomValidity می‌توانید رفتار را سفارشی کنید. این API برای اعتبارسنجی ساده نیازی به کتابخانه اضافه ندارد.',
        points: [
            'ویژگی‌های HTML مانند required، minlength، maxlength، min، max، pattern و type شرط‌های اعتبارسنجی را تعریف می‌کنند.',
            'متد checkValidity() در صورت معتبر بودن مقدار true برمی‌گرداند و رویداد invalid را روی عنصر نامعتبر اجرا می‌کند.',
            'متد reportValidity() همان بررسی را انجام می‌دهد و پیام خطای پیش‌فرض مرورگر را نمایش می‌دهد.',
            'ویژگی validity یک شیء ValidityState است که جزئیات خطا مثل valueMissing، tooShort و patternMismatch را نشان می‌دهد.',
            'با setCustomValidity(message) می‌توانید پیام خطای سفارشی تعیین کنید؛ برای پاک کردن آن مقدار خالی بدهید.'
        ],
        code: {
            caption: 'اعتبارسنجی فرم با checkValidity و setCustomValidity',
            lang: 'html',
            source: `<form id="signup">
    <input id="username" name="username" required minlength="3" placeholder="نام کاربری">
    <button type="submit">ثبت</button>
</form>
<p id="message"></p>

<script>
    const form = document.getElementById('signup');
    const username = document.getElementById('username');
    const message = document.getElementById('message');

    username.addEventListener('input', () => {
        const value = username.value.trim();
        username.setCustomValidity('');
        if (value === 'admin') {
            username.setCustomValidity('این نام کاربری رزرو شده است.');
        }
    });

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            message.textContent = 'لطفاً خطاها را برطرف کنید.';
            return;
        }
        message.textContent = 'فرم معتبر است.';
    });
</script>`
        },
        tip: 'اعتبارسنجی سمت کلاینت تجربه کاربر را بهتر می‌کند اما جای اعتبارسنجی سمت سرور را نمی‌گیرد.'
    },
    {
        id: 'js-l195',
        num: '195',
        title: 'Web Worker API',
        group: 'JavaScript Web APIs',
        summary: 'Web Worker API به JavaScript اجازه می‌دهد کد را در رشته‌ای جداگانه از رشته اصلی صفحه اجرا کند. این کار برای محاسبات سنگین، پردازش تصویر یا داده‌های حجیم مفید است و از کند شدن رابط کاربری جلوگیری می‌کند. Worker با postMessage و رویداد message با بخش اصلی صفحه ارتباط می‌گیرد و به DOM دسترسی ندارد.',
        points: [
            'Worker با new Worker("worker.js") ساخته می‌شود و فایل آن در یک رشته (thread) جداگانه اجرا می‌شود.',
            'ارتباط دوطرفه با postMessage انجام می‌شود و طرف مقابل پیام را از طریق رویداد message و ویژگی event.data دریافت می‌کند.',
            'Worker به DOM دسترسی ندارد؛ document و window در آن در دسترس نیستند و به جای آن‌ها از self استفاده می‌شود، اما fetch، WebSocket، IndexedDB و timerها کار می‌کنند.',
            'داده‌ها با ساختار کپی (structured clone) منتقل می‌شوند؛ برای انتقال مالکیت از Transferable مانند ArrayBuffer استفاده کنید.',
            'با متد terminate() می‌توان Worker را متوقف کرد و بهتر است برای کارهای کوتاه پس از پایان terminate شود.'
        ],
        code: {
            caption: 'ارسال و دریافت پیام بین صفحه اصلی و Worker',
            lang: 'javascript',
            source: `// main.js — رشته اصلی صفحه
const worker = new Worker('worker.js');

worker.addEventListener('message', (event) => {
    console.log('نتیجه:', event.data.sum);
    worker.terminate();
});

worker.addEventListener('error', (event) => {
    console.error('خطای Worker:', event.message);
});

worker.postMessage({ numbers: [10, 20, 30, 40] });`
        },
        extra: {
            caption: 'فایل worker.js — بدون دسترسی به DOM',
            lang: 'javascript',
            source: `// worker.js
self.addEventListener('message', (event) => {
    const { numbers } = event.data;
    const sum = numbers.reduce((total, n) => total + n, 0);
    self.postMessage({ sum });
});`
        },
        tip: 'فایل Worker باید از همان مبدأ صفحه بارگذاری شود؛ اجرای Worker از یک آدرس خارجی معمولاً به دلیل سیاست same-origin مجاز نیست.'
    }
);