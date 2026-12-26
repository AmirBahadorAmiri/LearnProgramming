COURSE_LESSONS.push(
    {
        id: 'html-dom',
        num: '80',
        title: 'HTML and the DOM',
        group: 'HTML Advanced',
        summary: 'مرورگر هنگام بارگذاری HTML یک درخت شیء از عناصر می‌سازد که DOM (Document Object Model) نام دارد. JavaScript از طریق DOM به عناصر دسترسی پیدا می‌کند، آن‌ها را تغییر می‌دهد یا عناصر جدید می‌سازد.',
        points: [
            'document نقطه ورود به DOM است؛ متدهای querySelector و querySelectorAll عناصر را با انتخابگر CSS پیدا می‌کنند.',
            'createElement عنصر جدید می‌سازد، appendChild یا append آن را به صفحه اضافه می‌کند و remove آن را حذف می‌کند.',
            'textContent برای متن امن و innerHTML برای درج HTML استفاده می‌شود؛ ورودی نامطمئن کاربر را هرگز با innerHTML درج نکنید.',
            'classList امکان افزودن، حذف و جابه‌جایی کلاس‌ها را ساده می‌کند و dataset به صفت‌های data-* دسترسی می‌دهد.',
            'ویرایش DOM باعث بازچینش (Reflow) و بازترسیم صفحه می‌شود؛ برای تغییرات زیاد از DocumentFragment استفاده کنید.'
        ],
        code: {
            caption: 'ساخت و تغییر عناصر DOM',
            lang: 'html',
            source: `<ul id="todoList"></ul>
<input id="newTodo" type="text" placeholder="کار جدید" aria-label="کار جدید">
<button id="addBtn" type="button">افزودن</button>

<script>
    const list = document.getElementById('todoList');
    const input = document.getElementById('newTodo');
    const addBtn = document.getElementById('addBtn');

    addBtn.addEventListener('click', () => {
        const text = input.value.trim();
        if (!text) return;

        const li = document.createElement('li');
        li.className = 'todo-item';
        li.dataset.created = Date.now();
        li.textContent = text;

        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.textContent = 'حذف';
        removeBtn.addEventListener('click', () => li.remove());

        li.appendChild(removeBtn);
        list.appendChild(li);
        input.value = '';
        input.focus();
    });
</script>`
        }
    },
    {
        id: 'html-web-components',
        num: '81',
        title: 'Web Components',
        group: 'HTML Advanced',
        summary: 'Web Components مجموعه‌ای از استانداردهای مرورگر برای ساخت عناصر سفارشی قابل استفاده مجدد است. این عناصر با Custom Elements، Shadow DOM و قالب‌های template ساخته می‌شوند و با فریم‌ورک‌ها هم سازگارند.',
        points: [
            'با customElements.define نام عنصر سفارشی و کلاس آن را ثبت می‌کنید؛ نام باید خط‌تیره داشته باشد مثل user-card.',
            'کلاس عنصر از HTMLElement ارث می‌برد و چرخه عمرهایی مثل constructor، connectedCallback و disconnectedCallback دارد.',
            'Shadow DOM با attachShadow({ mode: "open" }) استایل و ساختار داخلی کامپوننت را از بیرون ایزوله می‌کند.',
            'تگ template محتوای قابل کلون‌شدن را نگه می‌دارد و slot محل قرارگیری محتوای ارسالی از بیرون را مشخص می‌کند؛ script باید بعد از template قرار گیرد.',
            'عضو استاتیک observedAttributes و متد attributeChangedCallback امکان واکنش به تغییر صفت‌ها را فراهم می‌کنند؛ در نام‌گذاری صفت‌ها با نام‌های سراسری مثل role تداخل ایجاد نکنید.'
        ],
        code: {
            caption: 'کامپوننت ساده user-card با slot',
            lang: 'html',
            source: `<user-card name="سارا محمدی" job="توسعه‌دهنده فرانت‌اند">
    <span>عضو تیم طراحی</span>
</user-card>

<template id="userCardTemplate">
    <style>
        .card {
            display: block;
            padding: 16px;
            border: 1px solid #e2e8f0;
            border-radius: 14px;
            font-family: Tahoma, sans-serif;
            background: #ffffff;
        }
        .name { font-weight: 700; color: #0f172a; }
        .role { font-size: 13px; color: #047857; }
        .extra { margin-top: 8px; font-size: 13px; color: #475569; }
    </style>
    <div class="card">
        <div class="name"></div>
        <div class="role"></div>
        <div class="extra"><slot>توضیح اضافه</slot></div>
    </div>
</template>

<script>
    const template = document.getElementById('userCardTemplate');

    class UserCard extends HTMLElement {
        static get observedAttributes() {
            return ['name', 'job'];
        }

        constructor() {
            super();
            const shadow = this.attachShadow({ mode: 'open' });
            shadow.appendChild(template.content.cloneNode(true));
        }

        connectedCallback() {
            this.render();
        }

        attributeChangedCallback() {
            this.render();
        }

        render() {
            if (!this.shadowRoot) return;
            this.shadowRoot.querySelector('.name').textContent =
                this.getAttribute('name') || 'کاربر';
            this.shadowRoot.querySelector('.role').textContent =
                this.getAttribute('job') || '';
        }
    }

    customElements.define('user-card', UserCard);
</script>`
        }
    },
    {
        id: 'html-security',
        num: '82',
        title: 'HTML Security',
        group: 'HTML Advanced',
        summary: 'امنیت صفحه وب از HTML و نحوه درج محتوا آغاز می‌شود. حملاتی مثل XSS، clickjacking و ورود داده‌های مخرب از طریق فرم‌ها می‌توانند به کاربران و سایت آسیب بزنند.',
        points: [
            'برای درج داده کاربر از textContent استفاده کنید و از innerHTML با محتوای نامطمئن بپرهیزید تا جلوی XSS گرفته شود.',
            'برای لینک‌هایی که در تب جدید باز می‌شوند از rel="noopener noreferrer" استفاده کنید تا دسترسی به window.opener محدود شود.',
            'محتوای خارجی در iframe را با sandbox محدود کنید و فقط مجوزهای لازم را بدهید.',
            'با Content-Security-Policy (CSP) منابع مجاز اسکریپت، تصویر، استایل و اتصال را محدود کنید؛ CSP از طریق هدر HTTP قوی‌تر است.',
            'برای اسکریپت‌ها و استایل‌های CDN از صفت integrity (هش واقعی فایل) و crossorigin (SRI) استفاده کنید.',
            'برای جلوگیری از clickjacking، نمایش سایت در iframe دیگران را با هدر CSP: frame-ancestors یا X-Frame-Options محدود کنید.',
            'اعتبارسنجی و پاک‌سازی داده‌ها باید در سرور هم انجام شود؛ فرم‌های حساس به CSRF token نیاز دارند.'
        ],
        code: {
            caption: 'سیاست امنیتی و بارگذاری منابع مجاز',
            lang: 'html',
            source: `<head>
    <meta charset="UTF-8">
    <meta http-equiv="Content-Security-Policy"
          content="default-src 'self'; img-src 'self' https: data:; script-src 'self' https://cdn.example.com; style-src 'self'; frame-src https://widget.example.com">
    <script src="https://cdn.example.com/lib.js"
            integrity="sha384-EXAMPLE_HASH"
            crossorigin="anonymous" defer></script>
    <script src="app.js" defer></script>
</head>
<body>
    <a href="https://external.example.com" target="_blank" rel="noopener noreferrer">
        سایت خارجی
    </a>

    <iframe src="https://widget.example.com" title="ویجت"
            sandbox="allow-scripts" referrerpolicy="no-referrer"></iframe>

    <div id="comment"></div>
</body>`
        },
        extra: {
            caption: 'فایل app.js — درج امن داده کاربر',
            lang: 'javascript',
            source: `// ناامن: comment.innerHTML = userInput;
// امن:
const userInput = '<img src=x onerror=alert(1)>';
document.getElementById('comment').textContent = userInput;`
        }
    },
    {
        id: 'html-advanced-forms',
        num: '83',
        title: 'Advanced Forms',
        group: 'HTML Advanced',
        summary: 'فرم‌های پیشرفته ترکیبی از HTML اعتبارسنجی‌شده، JavaScript برای ارسال بدون رفرش و تجربه کاربری بهتر هستند. با FormData داده‌ها را جمع‌آوری و با Fetch به سرور ارسال می‌کنید.',
        points: [
            'FormData به‌صورت خودکار همه فیلدهای فرم را با نام آن‌ها جمع می‌آورد و از فایل‌ها هم پشتیبانی می‌کند.',
            'با مدیریت رویداد submit و event.preventDefault() ارسال را متوقف و با fetch داده‌ها را به‌صورت JSON یا FormData ارسال کنید.',
            'برای آپلود فایل در fetch، از FormData استفاده کنید و هدر Content-Type را دستی تنظیم نکنید تا مرورگر boundary را اضافه کند.',
            'صفت‌های autocomplete و inputmode تجربه موبایل را بهتر می‌کنند و برای ورودی‌های حساس autocomplete="off" یا مقادیر مناسب استفاده کنید.',
            'بازخورد موفقیت یا خطا را کنار فرم نمایش دهید و دکمه ارسال را در حین درخواست غیرفعال کنید تا ارسال تکراری رخ ندهد.'
        ],
        code: {
            caption: 'ارسال فرم با Fetch و FormData',
            lang: 'html',
            source: `<form id="contactForm" novalidate>
    <label for="email">ایمیل:</label>
    <input id="email" name="email" type="email" required autocomplete="email">

    <label for="message">پیام:</label>
    <textarea id="message" name="message" rows="4" required></textarea>

    <label for="attachment">پیوست (اختیاری):</label>
    <input id="attachment" name="attachment" type="file" accept=".pdf,.png,.jpg">

    <button type="submit" id="submitBtn">ارسال</button>
    <p id="formStatus" role="status"></p>
</form>

<script>
    const form = document.getElementById('contactForm');
    const statusEl = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        submitBtn.disabled = true;
        statusEl.textContent = 'در حال ارسال...';

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                body: new FormData(form)
            });

            if (!response.ok) {
                throw new Error('خطای سرور: ' + response.status);
            }

            statusEl.textContent = 'پیام شما با موفقیت ارسال شد.';
            form.reset();
        } catch (error) {
            statusEl.textContent = 'ارسال ناموفق بود. لطفاً دوباره تلاش کنید.';
            console.error(error);
        } finally {
            submitBtn.disabled = false;
        }
    });
</script>`
        }
    }
);
