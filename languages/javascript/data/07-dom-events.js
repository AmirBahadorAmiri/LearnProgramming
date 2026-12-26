COURSE_LESSONS.push(
    {
        id: 'js-l152',
        num: '152',
        title: 'HTML DOM',
        group: 'JavaScript HTML DOM',
        summary: 'DOM (Document Object Model) نمایش درختی صفحهٔ HTML در حافظهٔ مرورگر است. JavaScript از طریق DOM می‌تواند عناصر را پیدا، تغییر، اضافه یا حذف کند و به رویدادها واکنش نشان دهد.',
        points: [
            'مرورگر HTML را به درختی از گره‌ها (Node) تبدیل می‌کند؛ document ریشهٔ این درخت است.',
            'هر تگ، متن، صفت و حتی کامنت یک گره در DOM است.',
            'تغییر DOM یعنی تغییر همان چیزی که کاربر می‌بیند.',
            'document شیء سراسری است و نقطهٔ شروع کار با DOM.',
            'window بالاتر از document قرار دارد و کل زبانهٔ مرورگر را نمایندگی می‌کند.'
        ],
        table: {
            headers: ['شیء', 'کار'],
            rows: [
                ['window', 'زبانهٔ مرورگر؛ شامل document و توابع سراسری'],
                ['document', 'ریشهٔ صفحه و نقطهٔ ورود به DOM'],
                ['element', 'یک تگ HTML در درخت'],
                ['node', 'هر گره: عنصر، متن، صفت یا کامنت']
            ]
        },
        code: {
            caption: 'دسترسی به DOM',
            lang: 'html',
            source: `<button id="btn">کلیک کنید</button>
<p id="msg"></p>

<script>
    const btn = document.getElementById('btn');
    const msg = document.getElementById('msg');

    btn.addEventListener('click', () => {
        msg.textContent = 'دکمه کلیک شد!';
    });

    console.log(document.title);   // عنوان صفحه
    console.log(document.body);    // عنصر body
</script>`
        }
    },
    {
        id: 'js-l153',
        num: '153',
        title: 'HTML DOM API',
        group: 'JavaScript HTML DOM',
        summary: 'DOM API مجموعهٔ اشیاء و متدهایی است که مرورگر برای کار با درخت صفحه در اختیار می‌گذارد. متدهای انتخاب مثل querySelector، متدهای تغییر مثل textContent و classList و متدهای ساخت و حذف مثل createElement و remove بخشی از آن هستند.',
        points: [
            'انتخاب: getElementById، getElementsByClassName، querySelector و querySelectorAll.',
            'تغییر محتوا: textContent، innerHTML و setAttribute.',
            'تغییر ظاهر: style و classList (add، remove، toggle).',
            'ساخت و حذف: createElement، append، prepend، remove.',
            'اصلاح ترتیب: appendChild، insertBefore، replaceChild.'
        ],
        table: {
            headers: ['کار', 'متد/ویژگی'],
            rows: [
                ['انتخاب با id', 'getElementById(id)'],
                ['انتخاب با انتخابگر CSS', 'querySelector(sel) / querySelectorAll(sel)'],
                ['خواندن/نوشتن متن', 'textContent'],
                ['خواندن/نوشتن HTML', 'innerHTML'],
                ['کار با کلاس', 'classList.add / remove / toggle'],
                ['تغییر صفت', 'setAttribute / getAttribute'],
                ['ساخت عنصر', 'createElement(tag)'],
                ['افزودن/حذف', 'append / remove']
            ]
        },
        code: {
            caption: 'متدهای پرکاربرد DOM API',
            lang: 'html',
            source: `<ul id="list">
    <li class="item">اول</li>
    <li class="item">دوم</li>
</ul>

<script>
    const list = document.querySelector('#list');
    const items = document.querySelectorAll('.item');

    console.log(items.length);       // 2

    const li = document.createElement('li');
    li.textContent = 'سوم';
    li.classList.add('item');
    list.append(li);

    items[0].remove();               // حذف «اول»
    list.setAttribute('data-count', list.children.length);
</script>`
        }
    },
    {
        id: 'js-l154',
        num: '154',
        title: 'Selecting Elements',
        group: 'JavaScript HTML DOM',
        summary: 'برای انتخاب عناصر چند روش وجود دارد: getElementById سریع‌ترین راه برای یک عنصر با id است و querySelector و querySelectorAll با انتخابگرهای CSS کار می‌کنند. getElementsByClassName و getElementsByTagName مجموعهٔ زنده (live) برمی‌گردانند.',
        points: [
            'getElementById فقط یک عنصر برمی‌گرداند و id باید در صفحه یکتا باشد.',
            'querySelector اولین تطابق و querySelectorAll همهٔ تطابق‌ها را می‌دهد.',
            'querySelectorAll یک NodeList ثابت (static) برمی‌گرداند.',
            'getElementsByClassName و getElementsByTagName مجموعهٔ زنده (live) برمی‌گردانند؛ با تغییر DOM خودکار به‌روز می‌شوند.',
            'اگر عنصری پیدا نشود، این متدها null (یا مجموعهٔ خالی) برمی‌گردانند و خطا نمی‌دهند.'
        ],
        table: {
            headers: ['متد', 'خروجی', 'زنده؟'],
            rows: [
                ['getElementById', 'Element یا null', 'خیر'],
                ['querySelector', 'اولین Element یا null', 'خیر'],
                ['querySelectorAll', 'NodeList', 'خیر (ثابت)'],
                ['getElementsByClassName', 'HTMLCollection', 'بله'],
                ['getElementsByTagName', 'HTMLCollection', 'بله']
            ]
        },
        code: {
            caption: 'روش‌های انتخاب عنصر',
            lang: 'javascript',
            source: `const title = document.getElementById('title');
const firstBtn = document.querySelector('button.primary');
const allBtns = document.querySelectorAll('button');

console.log(allBtns.length);
allBtns.forEach(btn => console.log(btn.textContent));

const special = document.querySelector('#header .logo, .brand');
console.log(special ? special.tagName : 'پیدا نشد');

// مجموعهٔ زنده: با افزودن عنصر، طول آن خودکار زیاد می‌شود
const items = document.getElementsByClassName('item');
console.log(items.length);`
        }
    },
    {
        id: 'js-l155',
        num: '155',
        title: 'Changing HTML',
        group: 'JavaScript HTML DOM',
        summary: 'می‌توان محتوای عناصر را با textContent و innerHTML تغییر داد، صفت‌ها را با setAttribute عوض کرد و عناصر جدید ساخت یا حذف کرد. برای متن‌های نامطمئن از textContent استفاده کنید چون innerHTML می‌تواند کد مخرب اجرا کند.',
        points: [
            'textContent متن ساده را می‌خواند/می‌نویسد و امن است.',
            'innerHTML محتوای HTML را می‌خواند/می‌نویسد و با دادهٔ کاربر خطرناک است (XSS).',
            'setAttribute و getAttribute برای کار با صفت‌ها هستند؛ برخی صفت‌ها مثل value مستقیم هم قابل دسترسی‌اند.',
            'createElement و append برای ساخت و افزودن، remove برای حذف.',
            'برای متن نامطمئن همیشه textContent؛ innerHTML فقط برای HTML ثابت و مطمئن.'
        ],
        code: {
            caption: 'تغییر محتوا و ساخت عنصر',
            lang: 'html',
            source: `<p id="text">متن قدیمی</p>
<div id="box"></div>

<script>
    const text = document.getElementById('text');
    text.textContent = 'متن جدید';         // امن

    const box = document.getElementById('box');
    const strong = document.createElement('strong');
    strong.textContent = 'مهم';
    box.append('این پیام ', strong, ' است.');

    box.setAttribute('data-state', 'ready');
    console.log(box.getAttribute('data-state')); // ready
</script>`
        },
        tip: 'هرگز ورودی کاربر را با innerHTML درج نکنید؛ از textContent یا createElement استفاده کنید.'
    },
    {
        id: 'js-l156',
        num: '156',
        title: 'Changing CSS',
        group: 'JavaScript HTML DOM',
        summary: 'برای تغییر ظاهر از طریق JavaScript دو راه اصلی وجود دارد: تغییر مستقیم ویژگی style برای یک عنصر، یا افزودن/حذف کلاس با classList. راه دوم تمیزتر است چون استایل‌ها در CSS می‌مانند.',
        points: [
            'element.style.property = value یک ویژگی CSS را تغییر می‌دهد؛ نام ویژگی‌های چندبخشی camelCase می‌شوند (backgroundColor).',
            'classList.add/remove/toggle/contains برای کار با کلاس‌ها.',
            'getComputedStyle(element).property مقدار نهایی و محاسبه‌شدهٔ CSS را می‌دهد.',
            'تغییر کلاس بهتر از تغییر style است: قابل نگهداری‌تر و سازگار با CSS.',
            'toggle(name, force) با آرگومان دوم اجباری می‌کند کلاس اضافه یا حذف شود.'
        ],
        code: {
            caption: 'تغییر استایل با style و classList',
            lang: 'html',
            source: `<style>
    .hidden { display: none; }
    .highlight { background: #fff3b0; }
</style>

<p id="note">یک پاراگراف</p>
<button id="hideBtn">پنهان/نمایش</button>
<button id="markBtn">هایلایت</button>

<script>
    const note = document.getElementById('note');
    document.getElementById('hideBtn').addEventListener('click', () => {
        note.classList.toggle('hidden');
    });
    document.getElementById('markBtn').addEventListener('click', () => {
        note.classList.add('highlight');
        note.style.color = 'darkred';
        console.log(getComputedStyle(note).backgroundColor);
    });
</script>`
        }
    },
    {
        id: 'js-l157',
        num: '157',
        title: 'Form Validation',
        group: 'JavaScript HTML DOM',
        summary: 'مرورگر اعتبارسنجی فرم را با صفات required، minlength و pattern انجام می‌دهد. JavaScript با Constraint Validation API می‌تواند اعتبار را بررسی کند و پیام خطای سفارشی نشان دهد؛ اما اعتبارسنجی نهایی همیشه باید در سرور انجام شود.',
        points: [
            'form.checkValidity() بدون نمایش پیام، اعتبار کل فرم را برمی‌گرداند.',
            'input.validity.valid اعتبار یک فیلد و validity.valueMissing و rangeUnderflow دلیل خطا را می‌دهند.',
            'setCustomValidity(msg) پیام خطای سفارشی می‌گذارد؛ برای پاک کردن آن setCustomValidity(\'\') لازم است.',
            'رویداد submit فرم را با preventDefault می‌توان متوقف کرد.',
            'اعتبارسنجی سمت کاربر برای تجربهٔ بهتر است؛ سرور باید دوباره همه‌چیز را بررسی کند.'
        ],
        code: {
            caption: 'اعتبارسنجی با Constraint Validation API',
            lang: 'html',
            source: `<form id="signup" novalidate>
    <label for="email">ایمیل:</label>
    <input id="email" name="email" type="email" required>
    <button type="submit">ثبت</button>
</form>

<script>
    const form = document.getElementById('signup');
    const email = document.getElementById('email');

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (email.validity.valueMissing) {
            email.setCustomValidity('وارد کردن ایمیل الزامی است.');
        } else if (!email.validity.valid) {
            email.setCustomValidity('قالب ایمیل درست نیست.');
        } else {
            email.setCustomValidity('');
        }
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        console.log('فرم معتبر است');
    });
</script>`
        }
    },
    {
        id: 'js-l158',
        num: '158',
        title: 'DOM Animations',
        group: 'JavaScript HTML DOM',
        summary: 'برای انیمیشن عناصر بهترین راه استفاده از CSS transition و animation است. JavaScript با افزودن/حذف کلاس یا تغییر style انیمیشن را کنترل می‌کند و با requestAnimationFrame می‌توان انیمیشن‌های دقیق مبتنی بر فریم ساخت.',
        points: [
            'CSS transition برای تغییرات نرم یک ویژگی (مثل عرض یا شفافیت) مناسب است.',
            'CSS animation برای انیمیشن‌های تکرارشونده و کلیدفریم‌دار.',
            'JavaScript با classList انیمیشن CSS را شروع/متوقف می‌کند.',
            'requestAnimationFrame(callback) قبل از هر فریم اجرا می‌شود و برای انیمیشن روان مناسب است.',
            'transitionend و animationend رویدادهای پایان انیمیشن هستند.'
        ],
        code: {
            caption: 'انیمیشن با CSS و کنترل با JavaScript',
            lang: 'html',
            source: `<style>
    #box {
        width: 60px;
        height: 60px;
        background: #4a6bf0;
        transition: transform 0.4s ease, opacity 0.4s ease;
    }
    #box.moved { transform: translateX(120px); opacity: 0.4; }
</style>

<div id="box"></div>
<button id="go">حرکت</button>

<script>
    const box = document.getElementById('box');
    document.getElementById('go').addEventListener('click', () => {
        box.classList.toggle('moved');
    });

    // انیمیشن با requestAnimationFrame
    function smoothMove(el, to) {
        const start = el.offsetLeft;
        const duration = 500;
        let startTime;
        function step(now) {
            if (!startTime) startTime = now;
            const t = Math.min((now - startTime) / duration, 1);
            el.style.left = (start + (to - start) * t) + 'px';
            if (t < 1) requestAnimationFrame(step);
        }
        el.style.position = 'relative';
        requestAnimationFrame(step);
    }
</script>`
        }
    },
    {
        id: 'js-l159',
        num: '159',
        title: 'Document Reference',
        group: 'JavaScript HTML DOM',
        summary: 'این درس مرجع سریع پرکاربردترین ویژگی‌ها و متدهای document است: از انتخاب عناصر تا خواندن اطلاعات صفحه، ساخت گره و مدیریت کوکی.',
        points: [
            'document.documentElement ریشهٔ html و document.body عنصر body را می‌دهد.',
            'document.title عنوان صفحه را می‌خواند یا تغییر می‌دهد.',
            'document.cookie خواندن/نوشتن کوکی را انجام می‌دهد (با محدودیت).',
            'document.createDocumentFragment برای افزودن گروهی و سریع عناصر.',
            'document.readyState وضعیت بارگذاری (loading، interactive، complete) را نشان می‌دهد.'
        ],
        table: {
            headers: ['ویژگی/متد', 'کار'],
            rows: [
                ['document.documentElement', 'عنصر html'],
                ['document.head / body', 'عنصر head یا body'],
                ['document.title', 'عنوان صفحه'],
                ['document.URL', 'آدرس کامل صفحه'],
                ['document.domain', 'نام دامنه'],
                ['document.cookie', 'خواندن/نوشتن کوکی'],
                ['document.readyState', 'وضعیت بارگذاری'],
                ['document.createDocumentFragment()', 'ظرف سبک برای ساخت گروهی'],
                ['document.activeElement', 'عنصری که فوکوس دارد'],
                ['document.forms / images / links', 'مجموعهٔ فرم‌ها، تصاویر و لینک‌ها']
            ]
        },
        code: {
            caption: 'ویژگی‌های document',
            lang: 'javascript',
            source: `console.log(document.title);
console.log(document.URL);
console.log(document.readyState);

document.title = 'عنوان جدید';
console.log(document.documentElement.lang);
console.log(document.body.tagName);   // BODY

const ids = [...document.forms].map(f => f.id);
console.log(ids);`
        }
    },
    {
        id: 'js-l160',
        num: '160',
        title: 'Element Reference',
        group: 'JavaScript HTML DOM',
        summary: 'این درس مرجع سریع ویژگی‌ها و متدهای عنصر است: خواندن و تغییر محتوا، صفت‌ها، کلاس‌ها، ابعاد و جای عنصر در صفحه.',
        points: [
            'id، tagName و className اطلاعات پایهٔ عنصر را می‌دهند.',
            'innerHTML و textContent محتوا را می‌خوانند/می‌نویسند.',
            'classList و style برای کار با کلاس و استایل درون‌خطی.',
            'getBoundingClientRect() ابعاد و موقعیت عنصر نسبت به viewport را می‌دهد.',
            'parentElement و children برای ناوبری در درخت DOM.'
        ],
        table: {
            headers: ['ویژگی/متد', 'کار'],
            rows: [
                ['id / tagName', 'شناسه و نام تگ'],
                ['className / classList', 'کلاس‌ها به‌صورت رشته یا فهرست'],
                ['textContent / innerHTML', 'متن یا HTML عنصر'],
                ['getAttribute / setAttribute', 'خواندن/نوشتن صفت'],
                ['hasAttribute / removeAttribute', 'بررسی/حذف صفت'],
                ['getBoundingClientRect()', 'موقعیت و ابعاد'],
                ['parentElement / children', 'والد و فرزندان'],
                ['focus() / blur()', 'دادن/گرفتن فوکوس'],
                ['closest(sel)', 'نزدیک‌ترین والد منطبق'],
                ['matches(sel)', 'بررسی تطابق عنصر با انتخابگر']
            ]
        },
        code: {
            caption: 'کار با ویژگی‌های عنصر',
            lang: 'javascript',
            source: `const el = document.querySelector('.card');

console.log(el.tagName);          // مثلاً DIV
console.log(el.id);
console.log(el.classList.contains('active'));

el.setAttribute('aria-hidden', 'true');
el.dataset.state = 'open';        // می‌نویسد: data-state="open"
console.log(el.dataset.state);    // open

const r = el.getBoundingClientRect();
console.log(r.width, r.height, r.top, r.left);

console.log(el.parentElement.tagName);
console.log(el.children.length);`
        }
    },
    {
        id: 'js-l161',
        num: '161',
        title: 'JavaScript Events Introduction',
        group: 'JavaScript HTML Events',
        summary: 'رویداد هر اتفاقی است که در صفحه رخ می‌دهد: کلیک، تایپ، اسکرول، بارگذاری و... JavaScript می‌تواند به رویدادها گوش دهد و در پاسخ کد اجرا کند. گوش‌دادن با addEventListener روش استاندارد است.',
        points: [
            'رویدادها مثل click، input، submit، keydown و load نام دارند.',
            'addEventListener(type, handler) تابع handler را به رویداد وصل می‌کند.',
            'removeEventListener همان تابع را جدا می‌کند؛ برای همین بهتر است handler نام‌دار باشد.',
            'شیء event اطلاعات رویداد (نوع، عنصر هدف، کلیدها) را می‌دهد.',
            'رویدادها از target به سمت بالا bubble می‌شوند و می‌توان روی والدها گوش داد.'
        ],
        code: {
            caption: 'گوش‌دادن به رویداد',
            lang: 'html',
            source: `<button id="hello">سلام</button>

<script>
    const btn = document.getElementById('hello');

    function sayHello(event) {
        console.log(event.type);        // click
        console.log(event.target === btn); // true
    }
    btn.addEventListener('click', sayHello);

    // حذف: btn.removeEventListener('click', sayHello);
</script>`
        }
    },
    {
        id: 'js-l162',
        num: '162',
        title: 'Mouse Events',
        group: 'JavaScript HTML Events',
        summary: 'رویدادهای ماوس شامل کلیک، دوبار کلیک، ورود و خروج اشاره‌گر و حرکت ماوس است. برای پشتیبانی بهتر از لمس و قلم بهتر است از رویدادهای Pointer استفاده کرد که درس Web APIs آن را پوشش می‌دهد.',
        points: [
            'click یک کلیک کامل (پایین و بالا رفتن دکمه) و dblclick دوبار کلیک است.',
            'mousedown و mouseup لحظهٔ فشردن و رها کردن را می‌دهند.',
            'mouseover/mouseout و mouseenter/mouseleave برای ورود و خروج اشاره‌گر؛ دومین گروه bubble نمی‌کند.',
            'mousemove با هر حرکت ماوس اجرا می‌شود و پرهزینه است؛ با احتیاط استفاده کنید.',
            'event.clientX و clientY موقعیت ماوس نسبت به viewport را می‌دهند.'
        ],
        table: {
            headers: ['رویداد', 'زمان'],
            rows: [
                ['click', 'کلیک کامل'],
                ['dblclick', 'دوبار کلیک'],
                ['mousedown / mouseup', 'فشردن / رها کردن دکمه'],
                ['mouseenter / mouseleave', 'ورود / خروج از عنصر (بدون bubble)'],
                ['mouseover / mouseout', 'ورود / خروج از عنصر یا فرزندش (با bubble)'],
                ['mousemove', 'هر حرکت ماوس']
            ]
        },
        code: {
            caption: 'رویدادهای ماوس',
            lang: 'html',
            source: `<div id="area" style="height:80px;background:#eef;">منطقه</div>
<p id="out"></p>

<script>
    const area = document.getElementById('area');
    const out = document.getElementById('out');

    area.addEventListener('mouseenter', () => { out.textContent = 'ورود'; });
    area.addEventListener('mouseleave', () => { out.textContent = 'خروج'; });
    area.addEventListener('click', e => {
        out.textContent = 'کلیک در ' + e.clientX + ', ' + e.clientY;
    });
</script>`
        }
    },
    {
        id: 'js-l163',
        num: '163',
        title: 'Keyboard Events',
        group: 'JavaScript HTML Events',
        summary: 'رویدادهای کیبورد هنگام فشردن، رها کردن و تایپ کلیدها رخ می‌دهند. event.key نام کلید را می‌دهد و event.ctrlKey و event.shiftKey وضعیت کلیدهای ترکیبی را نشان می‌دهند.',
        points: [
            'keydown هنگام فشردن، keyup هنگام رها کردن و keypress (منسوخ) هنگام تایپ نویسه.',
            'event.key نام کلید مثل Enter، Escape، a یا ArrowUp را می‌دهد.',
            'event.code جای فیزیکی کلید را می‌دهد و به چیدمان کیبورد (layout) وابسته نیست؛ برخلاف event.key که نویسهٔ ناشی از همان چیدمان را می‌دهد.',
            'ctrlKey، shiftKey، altKey و metaKey کلیدهای ترکیبی را نشان می‌دهند.',
            'برای جلوگیری از رفتار پیش‌فرض (مثل ارسال فرم با Enter) preventDefault را صدا بزنید.'
        ],
        code: {
            caption: 'رویدادهای کیبورد',
            lang: 'html',
            source: `<input id="field" placeholder="چیزی بنویسید...">
<p id="log"></p>

<script>
    const field = document.getElementById('field');
    const log = document.getElementById('log');

    field.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
            log.textContent = 'Enter زده شد: ' + field.value;
            event.preventDefault();
        }
        if (event.key === 'Escape') {
            field.value = '';
        }
        if (event.ctrlKey && event.key === 's') {
            event.preventDefault();
            log.textContent = 'ذخیره (Ctrl+S)';
        }
    });
</script>`
        }
    },
    {
        id: 'js-l164',
        num: '164',
        title: 'Load Events',
        group: 'JavaScript HTML Events',
        summary: 'رویدادهای بارگذاری مشخص می‌کنند کی صفحه و منابعش آمادهٔ استفاده هستند. DOMContentLoaded وقتی HTML آماده شده و load وقتی همهٔ منابع (تصویر، استایل) بارگذاری شده‌اند.',
        points: [
            'DOMContentLoaded بعد از ساخت کامل DOM و قبل از تصاویر اجرا می‌شود.',
            'load روی window بعد از بارگذاری همهٔ منابع صفحه اجرا می‌شود.',
            'beforeunload قبل از بستن صفحه و برای هشدار تغییرات ذخیره‌نشده.',
            'unload هنگام ترک صفحه (منسوخ و نامطمئن).',
            'script با defer قبل از DOMContentLoaded اجرا می‌شود.'
        ],
        table: {
            headers: ['رویداد', 'زمان'],
            rows: [
                ['DOMContentLoaded', 'DOM آماده، منابع هنوز در حال بارگذاری'],
                ['load', 'همهٔ منابع بارگذاری شدند'],
                ['beforeunload', 'قبل از بستن یا ترک صفحه'],
                ['pageshow / pagehide', 'نمایش/ترک صفحه (شامل کش)']
            ]
        },
        code: {
            caption: 'رویدادهای بارگذاری',
            lang: 'javascript',
            source: `document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM آماده است');
});

window.addEventListener('load', () => {
    console.log('همهٔ منابع بارگذاری شدند');
});

window.addEventListener('beforeunload', event => {
    if (hasUnsavedChanges()) {
        event.preventDefault();
        event.returnValue = '';   // مرورگر پیام پیش‌فرض نشان می‌دهد
    }
});

function hasUnsavedChanges() {
    return true; // در پروژهٔ واقعی وضعیت واقعی را بررسی کنید
}`
        }
    },
    {
        id: 'js-l165',
        num: '165',
        title: 'Manage Events',
        group: 'JavaScript HTML Events',
        summary: 'مدیریت رویداد شامل افزودن، حذف، کنترل فازها و delegation است. event delegation با گوش‌دادن روی یک والد، رویداد فرزندان را مدیریت می‌کند و برای لیست‌های پویا کارآمد است.',
        points: [
            'addEventListener(type, fn, options) با { once: true } فقط یک بار اجرا می‌شود.',
            '{ capture: true } گوش‌دادن در فاز capture (از والد به فرزند) را فعال می‌کند.',
            'event.stopPropagation() از انتشار رویداد به والدین جلوگیری می‌کند.',
            'event.preventDefault() رفتار پیش‌فرض مرورگر را متوقف می‌کند.',
            'delegation: گوش‌دادن روی والد و بررسی event.target با closest().'
        ],
        code: {
            caption: 'Delegation و کنترل رویداد',
            lang: 'html',
            source: `<ul id="menu">
    <li><button data-action="save">ذخیره</button></li>
    <li><button data-action="delete">حذف</button></li>
</ul>

<script>
    const menu = document.getElementById('menu');

    menu.addEventListener('click', event => {
        const btn = event.target.closest('button');
        if (!btn) return;
        const action = btn.dataset.action;
        console.log('اکشن:', action);
    });

    // فقط یک بار اجرا شود
    document.addEventListener('click', () => console.log('اولین کلیک'), { once: true });
</script>`
        }
    },
    {
        id: 'js-l166',
        num: '166',
        title: 'Event Examples',
        group: 'JavaScript HTML Events',
        summary: 'این درس چند نمونهٔ کاربردی از رویدادها را کنار هم می‌بیند: شمارندهٔ کلیک، نمایش/پنهان‌کردن، جست‌وجوی زنده و ارسال فرم. هر نمونه کوچک و قابل استفاده در پروژهٔ واقعی است.',
        points: [
            'شمارندهٔ کلیک: نگهداری تعداد در متغیر و به‌روزرسانی textContent.',
            'نمایش/پنهان‌کردن: toggle کردن یک کلاس CSS.',
            'جست‌وجوی زنده: گوش‌دادن به input و فیلتر با toLowerCase.',
            'ارسال فرم: submit + preventDefault و خواندن FormData.',
            'کلیک بیرون عنصر: گوش‌دادن روی document و بررسی contains.'
        ],
        code: {
            caption: 'چهار نمونهٔ کاربردی',
            lang: 'html',
            source: `<button id="counter">کلیک: 0</button>
<button id="toggleBtn">نمایش/پنهان</button>
<p id="panel">پنل</p>
<input id="search" placeholder="فیلتر...">

<script>
    // 1) شمارنده
    let count = 0;
    const counter = document.getElementById('counter');
    counter.addEventListener('click', () => {
        counter.textContent = 'کلیک: ' + (++count);
    });

    // 2) نمایش/پنهان
    const panel = document.getElementById('panel');
    document.getElementById('toggleBtn').addEventListener('click', () => {
        panel.hidden = !panel.hidden;
    });

    // 3) جست‌وجوی زنده
    const items = ['سیب', 'موز', 'گیلاس'];
    document.getElementById('search').addEventListener('input', e => {
        const q = e.target.value.trim().toLowerCase();
        console.log(items.filter(i => i.includes(q)));
    });
</script>`
        }
    },
    {
        id: 'js-l167',
        num: '167',
        title: 'Event Listener',
        group: 'JavaScript HTML Events',
        summary: 'addEventListener روش استاندارد وصل‌کردن تابع به رویداد است. این متد گزینه‌هایی مثل once، capture و passive دارد و با removeEventListener می‌توان گوش‌دهنده را جدا کرد.',
        points: [
            'نحو: element.addEventListener(type, listener[, options]).',
            'listener می‌تواند تابع معمولی یا شیئی با متد handleEvent باشد.',
            'options.once فقط یک بار، options.capture فاز capture و options.passive برای اسکرول روان.',
            'removeEventListener باید همان type و همان تابع را بگیرد.',
            'برای اجرا در فاز capture به‌جای options می‌توان true هم داد.'
        ],
        table: {
            headers: ['گزینه', 'کار'],
            rows: [
                ['once: true', 'فقط یک بار اجرا شود'],
                ['capture: true', 'گوش‌دادن در فاز capture'],
                ['passive: true', 'اجازه نمی‌دهد preventDefault کار کند؛ اسکرول روان‌تر'],
                ['signal', 'لغو با AbortController']
            ]
        },
        code: {
            caption: 'addEventListener با گزینه‌ها',
            lang: 'javascript',
            source: `const btn = document.querySelector('button');

function onClick(e) {
    console.log('کلیک', e.timeStamp);
}

btn.addEventListener('click', onClick);
btn.addEventListener('click', () => console.log('یک بار'), { once: true });

// حذف فقط با همان تابع
btn.removeEventListener('click', onClick);

// لغو گروهی گوش‌دهنده‌ها
const controller = new AbortController();
btn.addEventListener('click', () => console.log('x'), { signal: controller.signal });
controller.abort(); // گوش‌دهنده بالا حذف می‌شود`
        }
    },
    {
        id: 'js-l168',
        num: '168',
        title: 'HTML First',
        group: 'JavaScript HTML First',
        summary: 'رویکرد HTML First می‌گوید اول صفحه را با HTML و CSS سالم و کارا بسازید و سپس با JavaScript آن را تقویت کنید. این ترتیب باعث می‌شود صفحه بدون JavaScript هم خوانا و قابل استفاده باشد.',
        points: [
            'اول ساختار معنایی HTML، بعد استایل CSS و در آخر رفتار JavaScript.',
            'بسیاری از تعامل‌ها مثل جزئیات بازشونده با details و اعتبارسنجی فرم بدون JavaScript ممکن است.',
            'JavaScript نباید جای محتوای اصلی صفحه را بگیرد؛ محتوا باید در HTML باشد.',
            'این ترتیب صفحه را سریع‌تر و دسترس‌پذیرتر می‌کند.',
            'اگر JavaScript شکست بخورد، کاربر هنوز محتوا را می‌بیند.'
        ],
        code: {
            caption: 'HTML اول، تقویت با JavaScript',
            lang: 'html',
            source: `<details>
    <summary>جزئیات بیشتر</summary>
    <p>این متن بدون JavaScript هم باز و بسته می‌شود.</p>
</details>

<a href="#top">بازگشت به بالا</a>

<script>
    // تقویت: کلیک روی لینک، اسکرول نرم می‌دهد
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            document.querySelector(a.getAttribute('href'))
                ?.scrollIntoView({ behavior: 'smooth' });
        });
    });
</script>`
        }
    },
    {
        id: 'js-l169',
        num: '169',
        title: 'HTML Progressive',
        group: 'JavaScript HTML First',
        summary: 'تقویت تدریجی (Progressive Enhancement) یعنی پایهٔ صفحه با HTML کار کند و لایه‌های CSS و JavaScript تجربه را بهتر کنند. هر لایه باید بدون لایهٔ بعدی هم قابل استفاده باشد.',
        points: [
            'لایهٔ اول: محتوای HTML معنایی و لینک‌ها و فرم‌های کارا.',
            'لایهٔ دوم: CSS برای چیدمان و ظاهر.',
            'لایهٔ سوم: JavaScript برای تعامل‌های پیشرفته.',
            'بررسی پشتیبانی: قبل از استفاده از API جدید، وجود آن را تست کنید.',
            'با این روش سایت برای همهٔ کاربران و دستگاه‌ها کار می‌کند.'
        ],
        code: {
            caption: 'لایه‌بندی تدریجی',
            lang: 'html',
            source: `<form action="/search" method="get">
    <label for="q">جستجو:</label>
    <input id="q" name="q" type="search">
    <button type="submit">جستجو</button>
</form>

<script>
    // لایهٔ سوم: اگر API موجود باشد، جست‌وجو بدون رفرش شود
    const form = document.querySelector('form');
    if (window.fetch) {
        form.addEventListener('submit', async event => {
            event.preventDefault();
            const q = new FormData(form).get('q');
            const res = await fetch('/api/search?q=' + encodeURIComponent(q));
            console.log(await res.json());
        });
    }
</script>`
        }
    },
    {
        id: 'js-l170',
        num: '170',
        title: 'HTML First Features',
        group: 'JavaScript HTML First',
        summary: 'HTML امروز بسیاری از قابلیت‌هایی را دارد که قبلاً به JavaScript نیاز داشت. بدون کد می‌توان بازشونده ساخت، دیالوگ نشان داد، اعتبارسنجی کرد، اسکرول نرم فعال کرد و ورودی‌های پیشرفته داشت.',
        points: [
            'details و summary بدون JavaScript بازشونده می‌سازند.',
            'dialog با showModal() دیالوگ بومی مرورگر می‌دهد (نیازمند کمی JS).',
            'صفت‌های required، pattern، min و max اعتبارسنجی خودکار می‌کنند.',
            'input type="color"، date، range و number کنترل‌های پیشرفتهٔ ورودی می‌دهند.',
            'CSS با scroll-behavior: smooth و :checked بسیاری از تعامل‌ها را پوشش می‌دهد.'
        ],
        table: {
            headers: ['نیاز', 'راه HTML/CSS'],
            rows: [
                ['بازشونده', 'details + summary'],
                ['دیالوگ', 'dialog + showModal()'],
                ['اعتبارسنجی', 'required / pattern / min / max'],
                ['اسکرول نرم', 'scroll-behavior: smooth'],
                ['تعامل بدون JS', ':hover / :focus / :checked'],
                ['تصویر واکنش‌گرا', 'picture + source']
            ]
        },
        code: {
            caption: 'قابلیت‌های HTML بدون JavaScript',
            lang: 'html',
            source: `<details>
    <summary>تنظیمات</summary>
    <label>حالت تیره <input type="checkbox"></label>
</details>

<dialog id="dlg">
    <p>مطمئنید؟</p>
    <button onclick="document.getElementById('dlg').close()">بستن</button>
</dialog>
<button onclick="document.getElementById('dlg').showModal()">باز کردن</button>

<input type="date" min="2020-01-01">
<input type="range" min="0" max="100">
<input type="color" value="#4a6bf0">

<style>
    html { scroll-behavior: smooth; }
</style>`
        },
        tip: 'صفت‌های رویداری مثل onclick برای نمونه کوتاه مناسب‌اند؛ در پروژهٔ واقعی از addEventListener استفاده کنید.'
    },
    {
        id: 'js-l171',
        num: '171',
        title: 'HTML First CSS',
        group: 'JavaScript HTML First',
        summary: 'بسیاری از تعامل‌های ظاهری با CSS خالص ممکن است: حالت hover، فوکوس، checked و انیمیشن. با CSS اول، JavaScript فقط برای منطق‌های واقعاً پیچیده نگه داشته می‌شود.',
        points: [
            ':hover و :focus-visible حالت‌های تعاملی را بدون JavaScript می‌سازند.',
            'با :checked و ~ یا + می‌توان عناصر بعدی را بر اساس وضعیت یک input تغییر داد.',
            'transition و animation حرکت و تغییر نرم می‌دهند.',
            'برای کلیک واقعی و تغییر محتوا به JavaScript نیاز است.',
            'قاعده: اگر با CSS شد، با CSS بنویسید.'
        ],
        code: {
            caption: 'تعامل با CSS خالص',
            lang: 'html',
            source: `<style>
    .menu-content { display: none; }
    #menu-toggle:checked ~ .menu-content { display: block; }

    .btn {
        background: #4a6bf0;
        transition: transform 0.2s;
    }
    .btn:hover { transform: scale(1.05); }
    .btn:focus-visible { outline: 3px solid #ffb703; }

    @keyframes pulse {
        50% { opacity: 0.5; }
    }
    .pulse { animation: pulse 1.5s infinite; }
</style>

<input type="checkbox" id="menu-toggle">
<label for="menu-toggle">منو</label>
<div class="menu-content">مورد 1<br>مورد 2</div>

<button class="btn">دکمه</button>
<span class="pulse">در حال پردازش...</span>`
        }
    }
);
