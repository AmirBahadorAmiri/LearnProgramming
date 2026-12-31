(function () {
    const add = htmlGroup("46. Web Components and Custom Elements");

    add(1108,
        "Introduction to Web Components",
        "در این درس «Introduction to Web Components» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Introduction to Web Components: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Introduction to Web Components: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Introduction to Web Components\nclass DemoBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"مؤلفهٔ نمایشی\"; }\n}\ncustomElements.define(\"demo-box\", DemoBox);",
        "نتیجه: مؤلفهٔ سفارشی با کپسوله‌سازی Shadow DOM ساخته شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1109,
        "Custom Elements",
        "در این درس «Custom Elements» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Custom Elements: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Custom Elements: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Custom Elements\nclass DemoBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"مؤلفهٔ نمایشی\"; }\n}\ncustomElements.define(\"demo-box\", DemoBox);",
        "نتیجه: مؤلفهٔ سفارشی با کپسوله‌سازی Shadow DOM ساخته شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1110,
        "Custom Element Naming Rules",
        "در این درس «Custom Element Naming Rules» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Custom Element Naming Rules: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Custom Element Naming Rules: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Custom Element Naming Rules\nclass UserCard extends HTMLElement {}\ncustomElements.define(\"user-card\", UserCard);\n// نام باید با حرف کوچک شروع شود و شامل خط تیره باشد مانند user-card",
        "نتیجه: نام مؤلفهٔ سفارشی با خط تیره و حروف کوچک ثبت شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1111,
        "Autonomous Custom Elements",
        "در این درس «Autonomous Custom Elements» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Autonomous Custom Elements: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Autonomous Custom Elements: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Autonomous Custom Elements\nclass DemoBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"مؤلفهٔ نمایشی\"; }\n}\ncustomElements.define(\"demo-box\", DemoBox);",
        "نتیجه: مؤلفهٔ سفارشی با کپسوله‌سازی Shadow DOM ساخته شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1112,
        "Customized Built-In Elements",
        "در این درس «Customized Built-In Elements» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Customized Built-In Elements: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Customized Built-In Elements: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "<!-- موضوع: Customized Built-In Elements -->\n<ul is=\"fancy-list\"><li>آیتم اول</li></ul>\n<script>\n  class FancyList extends HTMLUListElement {\n    connectedCallback() { this.style.color = \"#2563eb\"; }\n  }\n  customElements.define(\"fancy-list\", FancyList, { extends: \"ul\" });\n</script>",
        "نتیجه: عنصر ul با customized built-in element سفارشی شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "html");

    add(1113,
        "Custom Element Registration",
        "در این درس «Custom Element Registration» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Custom Element Registration: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Custom Element Registration: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Custom Element Registration\nclass GreetingBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"سلام\"; }\n}\ncustomElements.define(\"greeting-box\", GreetingBox);",
        "نتیجه: GreetingBox با نام greeting-box ثبت شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1114,
        "customElements.define()",
        "در این درس «customElements.define()» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["customElements.define(): Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "customElements.define(): Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: customElements.define()\nclass GreetingBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"سلام\"; }\n}\ncustomElements.define(\"greeting-box\", GreetingBox);",
        "نتیجه: GreetingBox با نام greeting-box ثبت شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1115,
        "Custom Element Lifecycle",
        "در این درس «Custom Element Lifecycle» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Custom Element Lifecycle: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Custom Element Lifecycle: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Custom Element Lifecycle\nclass LifeBox extends HTMLElement {\n  connectedCallback() { console.log(\"متصل شد\"); }\n  disconnectedCallback() { console.log(\"قطع شد\"); }\n}\ncustomElements.define(\"life-box\", LifeBox);",
        "نتیجه: چرخهٔ عمر اتصال و قطع شدن مؤلفه گزارش شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1116,
        "connectedCallback()",
        "در این درس «connectedCallback()» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["connectedCallback(): Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "connectedCallback(): Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: connectedCallback()\nclass HelloBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"سلام از مؤلفه\"; }\n}\ncustomElements.define(\"hello-box\", HelloBox);",
        "نتیجه: با اتصال مؤلفه به DOM متن آن تنظیم شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1117,
        "disconnectedCallback()",
        "در این درس «disconnectedCallback()» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["disconnectedCallback(): Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "disconnectedCallback(): Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: disconnectedCallback()\nclass HelloBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"سلام از مؤلفه\"; }\n}\ncustomElements.define(\"hello-box\", HelloBox);",
        "نتیجه: با اتصال مؤلفه به DOM متن آن تنظیم شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1118,
        "adoptedCallback()",
        "در این درس «adoptedCallback()» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["adoptedCallback(): Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "adoptedCallback(): Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: adoptedCallback()\nclass MoveBox extends HTMLElement {\n  adoptedCallback() { console.log(\"به سند دیگری منتقل شد\"); }\n}\ncustomElements.define(\"move-box\", MoveBox);",
        "نتیجه: جابه‌جایی مؤلفه به سند دیگر گزارش شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1119,
        "attributeChangedCallback()",
        "در این درس «attributeChangedCallback()» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["attributeChangedCallback(): Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "attributeChangedCallback(): Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: attributeChangedCallback()\nclass StatusBadge extends HTMLElement {\n  static get observedAttributes() { return [\"status\"]; }\n  attributeChangedCallback(name, oldValue, newValue) {\n    this.textContent = \"وضعیت: \" + newValue;\n  }\n}\ncustomElements.define(\"status-badge\", StatusBadge);",
        "نتیجه: تغییر صفت status باعث به‌روزرسانی متن مؤلفه شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1120,
        "observedAttributes",
        "در این درس «observedAttributes» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["observedAttributes: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "observedAttributes: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: observedAttributes\nclass StatusBadge extends HTMLElement {\n  static get observedAttributes() { return [\"status\"]; }\n  attributeChangedCallback(name, oldValue, newValue) {\n    this.textContent = \"وضعیت: \" + newValue;\n  }\n}\ncustomElements.define(\"status-badge\", StatusBadge);",
        "نتیجه: تغییر صفت status باعث به‌روزرسانی متن مؤلفه شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1121,
        "Shadow DOM",
        "در این درس «Shadow DOM» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Shadow DOM: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Shadow DOM: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Shadow DOM\nclass InfoCard extends HTMLElement {\n  connectedCallback() {\n    const root = this.attachShadow({ mode: \"open\" });\n    root.innerHTML = \"<style>p{color:#0f766e}</style><p>محتوای Shadow DOM</p>\";\n  }\n}\ncustomElements.define(\"info-card\", InfoCard);",
        "نتیجه: Shadow DOM جدا از استایل صفحه ایجاد شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1122,
        "attachShadow()",
        "در این درس «attachShadow()» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["attachShadow(): Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "attachShadow(): Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: attachShadow()\nclass InfoCard extends HTMLElement {\n  connectedCallback() {\n    const root = this.attachShadow({ mode: \"open\" });\n    root.innerHTML = \"<style>p{color:#0f766e}</style><p>محتوای Shadow DOM</p>\";\n  }\n}\ncustomElements.define(\"info-card\", InfoCard);",
        "نتیجه: Shadow DOM جدا از استایل صفحه ایجاد شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1123,
        "Open Shadow Roots",
        "در این درس «Open Shadow Roots» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Open Shadow Roots: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Open Shadow Roots: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Open Shadow Roots\nclass OpenBox extends HTMLElement {\n  connectedCallback() { this.root = this.attachShadow({ mode: \"open\" }); }\n}\ncustomElements.define(\"open-box\", OpenBox);",
        "نتیجه: shadowRoot از بیرون قابل دسترسی است.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1124,
        "Closed Shadow Roots",
        "در این درس «Closed Shadow Roots» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Closed Shadow Roots: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Closed Shadow Roots: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Closed Shadow Roots\nclass SecretBox extends HTMLElement {\n  connectedCallback() { this.attachShadow({ mode: \"closed\" }); }\n}\ncustomElements.define(\"secret-box\", SecretBox);",
        "نتیجه: دسترسی بیرونی به shadowRoot بسته مسدود است.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1125,
        "Shadow DOM Encapsulation",
        "در این درس «Shadow DOM Encapsulation» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Shadow DOM Encapsulation: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Shadow DOM Encapsulation: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Shadow DOM Encapsulation\nclass InfoCard extends HTMLElement {\n  connectedCallback() {\n    const root = this.attachShadow({ mode: \"open\" });\n    root.innerHTML = \"<style>p{color:#0f766e}</style><p>محتوای Shadow DOM</p>\";\n  }\n}\ncustomElements.define(\"info-card\", InfoCard);",
        "نتیجه: Shadow DOM جدا از استایل صفحه ایجاد شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1126,
        "Shadow DOM Styling",
        "در این درس «Shadow DOM Styling» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Shadow DOM Styling: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Shadow DOM Styling: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Shadow DOM Styling\nclass InfoCard extends HTMLElement {\n  connectedCallback() {\n    const root = this.attachShadow({ mode: \"open\" });\n    root.innerHTML = \"<style>p{color:#0f766e}</style><p>محتوای Shadow DOM</p>\";\n  }\n}\ncustomElements.define(\"info-card\", InfoCard);",
        "نتیجه: Shadow DOM جدا از استایل صفحه ایجاد شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1127,
        "Shadow DOM Events",
        "در این درس «Shadow DOM Events» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Shadow DOM Events: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Shadow DOM Events: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Shadow DOM Events\nclass InfoCard extends HTMLElement {\n  connectedCallback() {\n    const root = this.attachShadow({ mode: \"open\" });\n    root.innerHTML = \"<style>p{color:#0f766e}</style><p>محتوای Shadow DOM</p>\";\n  }\n}\ncustomElements.define(\"info-card\", InfoCard);",
        "نتیجه: Shadow DOM جدا از استایل صفحه ایجاد شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1128,
        "<template> Element",
        "در این درس «<template> Element» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["<template> Element: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "<template> Element: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "<!-- موضوع: <template> Element -->\n<template id=\"card-template\">\n  <article class=\"card\"><h2><slot name=\"title\">عنوان</slot></h2><slot></slot></article>\n</template>",
        "نتیجه: عنصر template در یک مثال کاربردی نمایش داده شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "html");

    add(1129,
        "Template Content",
        "در این درس «Template Content» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Template Content: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Template Content: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "<!-- موضوع: Template Content -->\n<template id=\"card-template\">\n  <article class=\"card\"><h2>عنوان</h2><p>متن کارت</p></article>\n</template>\n<script>\n  const tpl = document.getElementById(\"card-template\");\n  console.log(tpl.content instanceof DocumentFragment);\n</script>",
        "نتیجه: محتوای template غیرفعال است و از طریق content کلون می‌شود.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "html");

    add(1130,
        "HTMLTemplateElement",
        "در این درس «HTMLTemplateElement» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["HTMLTemplateElement: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "HTMLTemplateElement: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "<!-- موضوع: HTMLTemplateElement -->\n<template id=\"card-template\">\n  <article class=\"card\"><h2>عنوان</h2><p>متن کارت</p></article>\n</template>\n<script>\n  const tpl = document.getElementById(\"card-template\");\n  console.log(tpl.content instanceof DocumentFragment);\n</script>",
        "نتیجه: محتوای template غیرفعال است و از طریق content کلون می‌شود.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "html");

    add(1131,
        "<slot> Element",
        "در این درس «<slot> Element» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["<slot> Element: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "<slot> Element: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "<!-- موضوع: <slot> Element -->\n<template id=\"card\"><h2><slot name=\"title\">عنوان پیش‌فرض</slot></h2><slot></slot></template>\n<my-card><span slot=\"title\">عنوان سفارشی</span><p>متن کارت</p></my-card>",
        "نتیجه: عنصر slot در یک مثال کاربردی نمایش داده شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "html");

    add(1132,
        "Named Slots",
        "در این درس «Named Slots» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Named Slots: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Named Slots: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Named Slots\nclass CardBox extends HTMLElement {\n  connectedCallback() {\n    this.attachShadow({ mode: \"open\" }).innerHTML = \"<header><slot name=\\\"title\\\"></slot></header><section><slot></slot></section>\";\n  }\n}\ncustomElements.define(\"card-box\", CardBox);",
        "نتیجه: عنوان و محتوا به دو اسلات نام‌دار توزیع شدند.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1133,
        "Default Slots",
        "در این درس «Default Slots» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Default Slots: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Default Slots: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Default Slots\nclass PanelBox extends HTMLElement {\n  connectedCallback() {\n    this.attachShadow({ mode: \"open\" }).innerHTML = \"<slot>محتوای پیش‌فرض</slot>\";\n  }\n}\ncustomElements.define(\"panel-box\", PanelBox);",
        "نتیجه: محتوای بدون slot به اسلات پیش‌فرض اختصاص یافت.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1134,
        "Slot Assignment",
        "در این درس «Slot Assignment» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Slot Assignment: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Slot Assignment: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Slot Assignment\nclass PanelBox extends HTMLElement {\n  connectedCallback() {\n    this.attachShadow({ mode: \"open\" }).innerHTML = \"<slot>محتوای پیش‌فرض</slot>\";\n  }\n}\ncustomElements.define(\"panel-box\", PanelBox);",
        "نتیجه: محتوای بدون slot به اسلات پیش‌فرض اختصاص یافت.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1135,
        "slotchange Event",
        "در این درس «slotchange Event» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["slotchange Event: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "slotchange Event: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: slotchange Event\nclass ListBox extends HTMLElement {\n  connectedCallback() {\n    this.attachShadow({ mode: \"open\" }).innerHTML = \"<slot></slot>\";\n    this.shadowRoot.querySelector(\"slot\").addEventListener(\"slotchange\", () => console.log(\"تغییر محتوای اسلات\"));\n  }\n}\ncustomElements.define(\"list-box\", ListBox);",
        "نتیجه: تغییر محتوای slot با رویداد slotchange گزارش شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1136,
        "Element Internals",
        "در این درس «Element Internals» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Element Internals: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Element Internals: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Element Internals\nclass FieldBox extends HTMLElement {\n  constructor() {\n    super();\n    this.internals = this.attachInternals();\n  }\n}\ncustomElements.define(\"field-box\", FieldBox);",
        "نتیجه: Element Internals برای مؤلفهٔ فرم‌ساز فراهم شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1137,
        "Form-Associated Custom Elements",
        "در این درس «Form-Associated Custom Elements» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Form-Associated Custom Elements: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Form-Associated Custom Elements: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Form-Associated Custom Elements\nclass TextField extends HTMLElement {\n  static formAssociated = true;\n  constructor() { super(); this.internals = this.attachInternals(); }\n}\ncustomElements.define(\"text-field\", TextField);",
        "نتیجه: مؤلفهٔ سفارشی به‌عنوان کنترل فرم ثبت شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1138,
        "Custom States",
        "در این درس «Custom States» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Custom States: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Custom States: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Custom States\nclass ToggleChip extends HTMLElement {\n  connectedCallback() { this.internals = this.attachInternals(); this.internals.states.add(\"active\"); }\n}\ncustomElements.define(\"toggle-chip\", ToggleChip);",
        "نتیجه: حالت سفارشی active با CSS :state() قابل هدف‌گیری است.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1139,
        "Web Component Accessibility",
        "در این درس «Web Component Accessibility» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Web Component Accessibility: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Web Component Accessibility: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Web Component Accessibility\nclass AccessibleSwitch extends HTMLElement {\n  connectedCallback() {\n    this.setAttribute(\"role\", \"switch\");\n    this.setAttribute(\"tabindex\", \"0\");\n    this.setAttribute(\"aria-checked\", \"false\");\n  }\n}\ncustomElements.define(\"accessible-switch\", AccessibleSwitch);",
        "نتیجه: نقش، فوکوس‌پذیری و وضعیت ARIA برای مؤلفه تعریف شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

    add(1140,
        "Web Components Best Practices",
        "در این درس «Web Components Best Practices» را بررسی می‌کنیم. وب کامپوننت‌ها امکان ساخت اجزای قابل استفادهٔ مجدد با کپسوله‌سازی را فراهم می‌کنند.",
        ["Web Components Best Practices: Custom Elements چرخهٔ حیات و ثبت عناصر سفارشی را مدیریت می‌کنند.", "Web Components Best Practices: Shadow DOM، template، slot و Element Internals ساختار و رفتار مؤلفه را کپسوله می‌کنند.", "کاربرد عملی: ساخت کارت، دکمه، فرم و ویجت‌های مستقل و قابل توزیع."],
        "// موضوع: Web Components Best Practices\nclass DemoBox extends HTMLElement {\n  connectedCallback() { this.textContent = \"مؤلفهٔ نمایشی\"; }\n}\ncustomElements.define(\"demo-box\", DemoBox);",
        "نتیجه: مؤلفهٔ سفارشی با کپسوله‌سازی Shadow DOM ساخته شد.",
        "نام مؤلفه را با خط تیره انتخاب کنید و دسترس‌پذیری و حالت‌های فوکوس را در آن رعایت کنید.",
        "javascript");

})();
