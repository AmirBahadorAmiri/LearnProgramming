(function () {
    const add = jsGroup("28. JavaScript HTML Events");

    add(957,
        "Introduction to Events",
        "این درس به موضوع «Introduction to Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Introduction to Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', () => {\n  console.log('Button clicked');\n});\n// JavaScript lesson 957: Introduction to Events",
        "خروجی نمونه:\nButton clicked\nنکته: خروجی مثال درس «Introduction to Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(958,
        "Event Handling",
        "این درس به موضوع «Event Handling» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Handling: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Handling: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', () => {\n  console.log('Button clicked');\n});\n// JavaScript lesson 958: Event Handling",
        "خروجی نمونه:\nButton clicked\nنکته: خروجی مثال درس «Event Handling» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(959,
        "Inline Event Handlers",
        "این درس به موضوع «Inline Event Handlers» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Inline Event Handlers: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Inline Event Handlers: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "<button onclick=\"alert('Clicked!')\">Click me</button>\n<!-- JavaScript lesson 959: Inline Event Handlers -->",
        "خروجی نمونه:\nClicked!\nنکته: برای کد واقعی از addEventListener استفاده کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "html");

    add(960,
        "DOM Event Properties",
        "این درس به موضوع «DOM Event Properties» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["DOM Event Properties: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "DOM Event Properties: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', event => {\n  console.log('type:', event.type);\n  console.log('target:', event.target.tagName);\n  console.log('currentTarget:', event.currentTarget.tagName);\n});\n// JavaScript lesson 960: DOM Event Properties",
        "خروجی نمونه:\ntype: click\ntarget: BUTTON\ncurrentTarget: BUTTON\nنکته: خروجی مثال درس «DOM Event Properties» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(961,
        "addEventListener()",
        "این درس به موضوع «addEventListener()» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["addEventListener(): شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "addEventListener(): به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#save');\nfunction handleClick() { console.log('Saved'); }\nbutton.addEventListener('click', handleClick);\nbutton.click();\n// JavaScript lesson 961: addEventListener()",
        "خروجی نمونه:\nSaved\nنکته: خروجی مثال درس «addEventListener()» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(962,
        "removeEventListener()",
        "این درس به موضوع «removeEventListener()» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["removeEventListener(): شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "removeEventListener(): به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nfunction handleClick() { console.log('clicked'); }\nbutton.addEventListener('click', handleClick);\nbutton.removeEventListener('click', handleClick);\nbutton.click();\n// JavaScript lesson 962: removeEventListener()",
        "خروجی نمونه:\nNo output: listener removed\nنکته: خروجی مثال درس «removeEventListener()» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(963,
        "Event Object",
        "این درس به موضوع «Event Object» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Object: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Object: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', event => {\n  console.log('type:', event.type);\n  console.log('target:', event.target.tagName);\n  console.log('currentTarget:', event.currentTarget.tagName);\n});\n// JavaScript lesson 963: Event Object",
        "خروجی نمونه:\ntype: click\ntarget: BUTTON\ncurrentTarget: BUTTON\nنکته: خروجی مثال درس «Event Object» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(964,
        "Event Target",
        "این درس به موضوع «Event Target» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Target: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Target: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', event => {\n  console.log('type:', event.type);\n  console.log('target:', event.target.tagName);\n  console.log('currentTarget:', event.currentTarget.tagName);\n});\n// JavaScript lesson 964: Event Target",
        "خروجی نمونه:\ntype: click\ntarget: BUTTON\ncurrentTarget: BUTTON\nنکته: خروجی مثال درس «Event Target» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(965,
        "Event CurrentTarget",
        "این درس به موضوع «Event CurrentTarget» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event CurrentTarget: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event CurrentTarget: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', event => {\n  console.log('type:', event.type);\n  console.log('target:', event.target.tagName);\n  console.log('currentTarget:', event.currentTarget.tagName);\n});\n// JavaScript lesson 965: Event CurrentTarget",
        "خروجی نمونه:\ntype: click\ntarget: BUTTON\ncurrentTarget: BUTTON\nنکته: خروجی مثال درس «Event CurrentTarget» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(966,
        "Event Type",
        "این درس به موضوع «Event Type» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Type: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Type: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', event => {\n  console.log('type:', event.type);\n  console.log('target:', event.target.tagName);\n  console.log('currentTarget:', event.currentTarget.tagName);\n});\n// JavaScript lesson 966: Event Type",
        "خروجی نمونه:\ntype: click\ntarget: BUTTON\ncurrentTarget: BUTTON\nنکته: خروجی مثال درس «Event Type» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(967,
        "Event Bubbling",
        "این درس به موضوع «Event Bubbling» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Bubbling: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Bubbling: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const parent = document.querySelector('#parent');\nconst child = document.querySelector('#child');\nparent.addEventListener('click', () => console.log('parent bubbling'));\nchild.addEventListener('click', event => {\n  console.log('child');\n  event.stopPropagation();\n});\nchild.click();\n// JavaScript lesson 967: Event Bubbling",
        "خروجی نمونه:\nchild\nنکته: خروجی مثال درس «Event Bubbling» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(968,
        "Event Capturing",
        "این درس به موضوع «Event Capturing» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Capturing: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Capturing: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const parent = document.querySelector('#parent');\nconst child = document.querySelector('#child');\nparent.addEventListener('click', () => console.log('parent bubbling'));\nchild.addEventListener('click', event => {\n  console.log('child');\n  event.stopPropagation();\n});\nchild.click();\n// JavaScript lesson 968: Event Capturing",
        "خروجی نمونه:\nchild\nنکته: خروجی مثال درس «Event Capturing» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(969,
        "Event Propagation",
        "این درس به موضوع «Event Propagation» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Propagation: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Propagation: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const parent = document.querySelector('#parent');\nconst child = document.querySelector('#child');\nparent.addEventListener('click', () => console.log('parent bubbling'));\nchild.addEventListener('click', event => {\n  console.log('child');\n  event.stopPropagation();\n});\nchild.click();\n// JavaScript lesson 969: Event Propagation",
        "خروجی نمونه:\nchild\nنکته: خروجی مثال درس «Event Propagation» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(970,
        "stopPropagation()",
        "این درس به موضوع «stopPropagation()» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["stopPropagation(): شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "stopPropagation(): به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const parent = document.querySelector('#parent');\nconst child = document.querySelector('#child');\nparent.addEventListener('click', () => console.log('parent'));\nchild.addEventListener('click', event => {\n  event.stopPropagation();\n  console.log('child');\n});\nchild.click();\n// JavaScript lesson 970: stopPropagation()",
        "خروجی نمونه:\nchild\nنکته: خروجی مثال درس «stopPropagation()» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(971,
        "stopImmediatePropagation()",
        "این درس به موضوع «stopImmediatePropagation()» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["stopImmediatePropagation(): شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "stopImmediatePropagation(): به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const btn = document.querySelector('#btn');\nbtn.addEventListener('click', event => {\n  console.log('first');\n  event.stopImmediatePropagation();\n});\nbtn.addEventListener('click', () => console.log('second'));\nbtn.click();\n// JavaScript lesson 971: stopImmediatePropagation()",
        "خروجی نمونه:\nfirst\nنکته: خروجی مثال درس «stopImmediatePropagation()» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(972,
        "preventDefault()",
        "این درس به موضوع «preventDefault()» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["preventDefault(): شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "preventDefault(): به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const link = document.querySelector('a');\nlink.addEventListener('click', event => {\n  event.preventDefault();\n  console.log('Navigation prevented');\n});\nlink.click();\n// JavaScript lesson 972: preventDefault()",
        "خروجی نمونه:\nNavigation prevented\nنکته: خروجی مثال درس «preventDefault()» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(973,
        "Event Delegation",
        "این درس به موضوع «Event Delegation» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Delegation: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Delegation: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const list = document.querySelector('#list');\nlist.addEventListener('click', event => {\n  const item = event.target.closest('li');\n  if (!item) return;\n  console.log('Clicked:', item.textContent);\n});\n// JavaScript lesson 973: Event Delegation",
        "خروجی نمونه:\nClicked: Item 2\nنکته: خروجی مثال درس «Event Delegation» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(974,
        "Custom Events",
        "این درس به موضوع «Custom Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Custom Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Custom Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('build', event => console.log('Custom event:', event.detail.id));\nbutton.dispatchEvent(new CustomEvent('build', { detail: { id: 7 } }));\n// JavaScript lesson 974: Custom Events",
        "خروجی نمونه:\nCustom event: 7\nنکته: خروجی مثال درس «Custom Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(975,
        "dispatchEvent()",
        "این درس به موضوع «dispatchEvent()» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["dispatchEvent(): شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "dispatchEvent(): به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('build', event => console.log('Custom event:', event.detail.id));\nbutton.dispatchEvent(new CustomEvent('build', { detail: { id: 7 } }));\n// JavaScript lesson 975: dispatchEvent()",
        "خروجی نمونه:\nCustom event: 7\nنکته: خروجی مثال درس «dispatchEvent()» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(976,
        "Mouse Events",
        "این درس به موضوع «Mouse Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Mouse Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Mouse Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('click', event => {\n  console.log('click', event.clientX, event.clientY);\n});\n// JavaScript lesson 976: Mouse Events",
        "خروجی نمونه:\nclick event fired with coordinates\nنکته: خروجی مثال درس «Mouse Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(977,
        "click Event",
        "این درس به موضوع «click Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["click Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "click Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('click', event => {\n  console.log('click', event.clientX, event.clientY);\n});\n// JavaScript lesson 977: click Event",
        "خروجی نمونه:\nclick event fired with coordinates\nنکته: خروجی مثال درس «click Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(978,
        "dblclick Event",
        "این درس به موضوع «dblclick Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["dblclick Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "dblclick Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('dblclick', event => {\n  console.log('dblclick', event.clientX, event.clientY);\n});\n// JavaScript lesson 978: dblclick Event",
        "خروجی نمونه:\ndblclick event fired with coordinates\nنکته: خروجی مثال درس «dblclick Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(979,
        "mousedown Event",
        "این درس به موضوع «mousedown Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["mousedown Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "mousedown Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('mousedown', event => {\n  console.log('mousedown', event.clientX, event.clientY);\n});\n// JavaScript lesson 979: mousedown Event",
        "خروجی نمونه:\nmousedown event fired with coordinates\nنکته: خروجی مثال درس «mousedown Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(980,
        "mouseup Event",
        "این درس به موضوع «mouseup Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["mouseup Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "mouseup Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('mouseup', event => {\n  console.log('mouseup', event.clientX, event.clientY);\n});\n// JavaScript lesson 980: mouseup Event",
        "خروجی نمونه:\nmouseup event fired with coordinates\nنکته: خروجی مثال درس «mouseup Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(981,
        "mousemove Event",
        "این درس به موضوع «mousemove Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["mousemove Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "mousemove Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('mousemove', event => {\n  console.log('mousemove', event.clientX, event.clientY);\n});\n// JavaScript lesson 981: mousemove Event",
        "خروجی نمونه:\nmousemove event fired with coordinates\nنکته: خروجی مثال درس «mousemove Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(982,
        "mouseenter Event",
        "این درس به موضوع «mouseenter Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["mouseenter Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "mouseenter Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('mouseenter', event => {\n  console.log('mouseenter', event.clientX, event.clientY);\n});\n// JavaScript lesson 982: mouseenter Event",
        "خروجی نمونه:\nmouseenter event fired with coordinates\nنکته: خروجی مثال درس «mouseenter Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(983,
        "mouseleave Event",
        "این درس به موضوع «mouseleave Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["mouseleave Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "mouseleave Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('mouseleave', event => {\n  console.log('mouseleave', event.clientX, event.clientY);\n});\n// JavaScript lesson 983: mouseleave Event",
        "خروجی نمونه:\nmouseleave event fired with coordinates\nنکته: خروجی مثال درس «mouseleave Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(984,
        "mouseover Event",
        "این درس به موضوع «mouseover Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["mouseover Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "mouseover Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('mouseover', event => {\n  console.log('mouseover', event.clientX, event.clientY);\n});\n// JavaScript lesson 984: mouseover Event",
        "خروجی نمونه:\nmouseover event fired with coordinates\nنکته: خروجی مثال درس «mouseover Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(985,
        "mouseout Event",
        "این درس به موضوع «mouseout Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["mouseout Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "mouseout Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const target = document.querySelector('#target');\ntarget.addEventListener('mouseout', event => {\n  console.log('mouseout', event.clientX, event.clientY);\n});\n// JavaScript lesson 985: mouseout Event",
        "خروجی نمونه:\nmouseout event fired with coordinates\nنکته: خروجی مثال درس «mouseout Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(986,
        "Keyboard Events",
        "این درس به موضوع «Keyboard Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Keyboard Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Keyboard Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const input = document.querySelector('#search');\ninput.addEventListener('keydown', event => {\n  console.log('keydown:', event.key, event.code, event.ctrlKey);\n});\n// JavaScript lesson 986: Keyboard Events",
        "خروجی نمونه:\nkeydown: Enter Enter false\nنکته: خروجی مثال درس «Keyboard Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(987,
        "keydown Event",
        "این درس به موضوع «keydown Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["keydown Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "keydown Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const input = document.querySelector('#search');\ninput.addEventListener('keydown', event => {\n  console.log('keydown:', event.key, event.code, event.ctrlKey);\n});\n// JavaScript lesson 987: keydown Event",
        "خروجی نمونه:\nkeydown: Enter Enter false\nنکته: خروجی مثال درس «keydown Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(988,
        "keyup Event",
        "این درس به موضوع «keyup Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["keyup Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "keyup Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const input = document.querySelector('#search');\ninput.addEventListener('keyup', event => {\n  console.log('keyup:', event.key, event.code, event.ctrlKey);\n});\n// JavaScript lesson 988: keyup Event",
        "خروجی نمونه:\nkeyup: Enter Enter false\nنکته: خروجی مثال درس «keyup Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(989,
        "keypress Event",
        "این درس به موضوع «keypress Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["keypress Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "keypress Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const input = document.querySelector('#search');\ninput.addEventListener('keypress', event => {\n  console.log('keypress:', event.key, event.code, event.ctrlKey);\n});\n// JavaScript lesson 989: keypress Event",
        "خروجی نمونه:\nkeypress: Enter Enter false\nنکته: خروجی مثال درس «keypress Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(990,
        "Keyboard Event Properties",
        "این درس به موضوع «Keyboard Event Properties» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Keyboard Event Properties: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Keyboard Event Properties: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const input = document.querySelector('#search');\ninput.addEventListener('keydown', event => {\n  console.log('keydown:', event.key, event.code, event.ctrlKey);\n});\n// JavaScript lesson 990: Keyboard Event Properties",
        "خروجی نمونه:\nkeydown: Enter Enter false\nنکته: خروجی مثال درس «Keyboard Event Properties» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(991,
        "Form Events",
        "این درس به موضوع «Form Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Form Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Form Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('submit', event => {\n  event.preventDefault();\n  console.log('submit event');\n});\n// JavaScript lesson 991: Form Events",
        "خروجی نمونه:\nsubmit event\nنکته: خروجی مثال درس «Form Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(992,
        "submit Event",
        "این درس به موضوع «submit Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["submit Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "submit Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('submit', event => {\n  event.preventDefault();\n  console.log('submit event');\n});\n// JavaScript lesson 992: submit Event",
        "خروجی نمونه:\nsubmit event\nنکته: خروجی مثال درس «submit Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(993,
        "input Event",
        "این درس به موضوع «input Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["input Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "input Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('input', event => {\n  \n  console.log('input event');\n});\n// JavaScript lesson 993: input Event",
        "خروجی نمونه:\ninput event\nنکته: خروجی مثال درس «input Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(994,
        "change Event",
        "این درس به موضوع «change Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["change Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "change Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('change', event => {\n  \n  console.log('change event');\n});\n// JavaScript lesson 994: change Event",
        "خروجی نمونه:\nchange event\nنکته: خروجی مثال درس «change Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(995,
        "focus Event",
        "این درس به موضوع «focus Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["focus Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "focus Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('focus', event => {\n  \n  console.log('focus event');\n});\n// JavaScript lesson 995: focus Event",
        "خروجی نمونه:\nfocus event\nنکته: خروجی مثال درس «focus Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(996,
        "blur Event",
        "این درس به موضوع «blur Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["blur Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "blur Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('blur', event => {\n  \n  console.log('blur event');\n});\n// JavaScript lesson 996: blur Event",
        "خروجی نمونه:\nblur event\nنکته: خروجی مثال درس «blur Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(997,
        "reset Event",
        "این درس به موضوع «reset Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["reset Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "reset Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('reset', event => {\n  \n  console.log('reset event');\n});\n// JavaScript lesson 997: reset Event",
        "خروجی نمونه:\nreset event\nنکته: خروجی مثال درس «reset Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(998,
        "Clipboard Events",
        "این درس به موضوع «Clipboard Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Clipboard Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Clipboard Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const field = document.querySelector('#note');\nfield.addEventListener('copy', event => {\n  console.log('copy event on field');\n});\n// JavaScript lesson 998: Clipboard Events",
        "خروجی نمونه:\ncopy event on field\nنکته: خروجی مثال درس «Clipboard Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(999,
        "copy Event",
        "این درس به موضوع «copy Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["copy Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "copy Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const field = document.querySelector('#note');\nfield.addEventListener('copy', event => {\n  console.log('copy event on field');\n});\n// JavaScript lesson 999: copy Event",
        "خروجی نمونه:\ncopy event on field\nنکته: خروجی مثال درس «copy Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1000,
        "cut Event",
        "این درس به موضوع «cut Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["cut Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "cut Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const field = document.querySelector('#note');\nfield.addEventListener('cut', event => {\n  console.log('cut event on field');\n});\n// JavaScript lesson 1000: cut Event",
        "خروجی نمونه:\ncut event on field\nنکته: خروجی مثال درس «cut Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1001,
        "paste Event",
        "این درس به موضوع «paste Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["paste Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "paste Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const field = document.querySelector('#note');\nfield.addEventListener('paste', event => {\n  console.log('paste event on field');\n});\n// JavaScript lesson 1001: paste Event",
        "خروجی نمونه:\npaste event on field\nنکته: خروجی مثال درس «paste Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1002,
        "Drag and Drop Events",
        "این درس به موضوع «Drag and Drop Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Drag and Drop Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Drag and Drop Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('drop', event => {\n  event.preventDefault();\n  event.dataTransfer;\n  console.log('drop');\n});\n// JavaScript lesson 1002: Drag and Drop Events",
        "خروجی نمونه:\ndrop event handled\nنکته: خروجی مثال درس «Drag and Drop Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1003,
        "dragstart Event",
        "این درس به موضوع «dragstart Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["dragstart Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "dragstart Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('dragstart', event => {\n  \n  event.dataTransfer.setData('text/plain', 'dragged');\n  console.log('dragstart');\n});\n// JavaScript lesson 1003: dragstart Event",
        "خروجی نمونه:\ndragstart event handled\nنکته: خروجی مثال درس «dragstart Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1004,
        "drag Event",
        "این درس به موضوع «drag Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["drag Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "drag Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('drag', event => {\n  \n  event.dataTransfer;\n  console.log('drag');\n});\n// JavaScript lesson 1004: drag Event",
        "خروجی نمونه:\ndrag event handled\nنکته: خروجی مثال درس «drag Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1005,
        "dragenter Event",
        "این درس به موضوع «dragenter Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["dragenter Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "dragenter Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('dragenter', event => {\n  \n  event.dataTransfer;\n  console.log('dragenter');\n});\n// JavaScript lesson 1005: dragenter Event",
        "خروجی نمونه:\ndragenter event handled\nنکته: خروجی مثال درس «dragenter Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1006,
        "dragover Event",
        "این درس به موضوع «dragover Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["dragover Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "dragover Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('dragover', event => {\n  event.preventDefault();\n  event.dataTransfer;\n  console.log('dragover');\n});\n// JavaScript lesson 1006: dragover Event",
        "خروجی نمونه:\ndragover event handled\nنکته: خروجی مثال درس «dragover Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1007,
        "dragleave Event",
        "این درس به موضوع «dragleave Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["dragleave Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "dragleave Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('dragleave', event => {\n  \n  event.dataTransfer;\n  console.log('dragleave');\n});\n// JavaScript lesson 1007: dragleave Event",
        "خروجی نمونه:\ndragleave event handled\nنکته: خروجی مثال درس «dragleave Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1008,
        "drop Event",
        "این درس به موضوع «drop Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["drop Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "drop Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('drop', event => {\n  event.preventDefault();\n  event.dataTransfer;\n  console.log('drop');\n});\n// JavaScript lesson 1008: drop Event",
        "خروجی نمونه:\ndrop event handled\nنکته: خروجی مثال درس «drop Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1009,
        "dragend Event",
        "این درس به موضوع «dragend Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["dragend Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "dragend Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const source = document.querySelector('#source');\nconst target = document.querySelector('#dropzone');\nsource.addEventListener('dragend', event => {\n  \n  event.dataTransfer;\n  console.log('dragend');\n});\n// JavaScript lesson 1009: dragend Event",
        "خروجی نمونه:\ndragend event handled\nنکته: خروجی مثال درس «dragend Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1010,
        "Touch Events",
        "این درس به موضوع «Touch Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Touch Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Touch Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const area = document.querySelector('#area');\narea.addEventListener('touchstart', event => {\n  const touch = event.touches[0];\n  console.log('touchstart:', touch.clientX, touch.clientY);\n});\n// JavaScript lesson 1010: Touch Events",
        "خروجی نمونه:\ntouchstart: 120 80\nنکته: خروجی مثال درس «Touch Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1011,
        "Pointer Events",
        "این درس به موضوع «Pointer Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Pointer Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Pointer Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const area = document.querySelector('#area');\narea.addEventListener('pointerdown', event => {\n  console.log(event.pointerType, event.pointerId);\n});\n// JavaScript lesson 1011: Pointer Events",
        "خروجی نمونه:\nmouse 1\nنکته: خروجی مثال درس «Pointer Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1012,
        "Wheel Events",
        "این درس به موضوع «Wheel Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Wheel Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Wheel Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const box = document.querySelector('#box');\nbox.addEventListener('wheel', event => {\n  event.preventDefault();\n  console.log('deltaY:', event.deltaY);\n}, { passive: false });\n// JavaScript lesson 1012: Wheel Events",
        "خروجی نمونه:\ndeltaY: 120\nنکته: خروجی مثال درس «Wheel Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1013,
        "Scroll Events",
        "این درس به موضوع «Scroll Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Scroll Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Scroll Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('scroll', () => {\n  console.log('scrollY:', window.scrollY);\n}, { passive: true });\n// JavaScript lesson 1013: Scroll Events",
        "خروجی نمونه:\nscrollY: 240\nنکته: خروجی مثال درس «Scroll Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1014,
        "Resize Events",
        "این درس به موضوع «Resize Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Resize Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Resize Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('resize', () => {\n  console.log('size:', window.innerWidth, window.innerHeight);\n});\n// JavaScript lesson 1014: Resize Events",
        "خروجی نمونه:\nsize: 1280 720\nنکته: خروجی مثال درس «Resize Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1015,
        "Load Events",
        "این درس به موضوع «Load Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Load Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Load Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('load', () => {\n  console.log('All resources loaded');\n});\n// JavaScript lesson 1015: Load Events",
        "خروجی نمونه:\nAll resources loaded\nنکته: خروجی مثال درس «Load Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1016,
        "DOMContentLoaded",
        "این درس به موضوع «DOMContentLoaded» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["DOMContentLoaded: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "DOMContentLoaded: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "document.addEventListener('DOMContentLoaded', () => {\n  console.log('DOM is ready');\n});\n// JavaScript lesson 1016: DOMContentLoaded",
        "خروجی نمونه:\nDOM is ready\nنکته: خروجی مثال درس «DOMContentLoaded» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1017,
        "load Event",
        "این درس به موضوع «load Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["load Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "load Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('load', () => {\n  console.log('All resources loaded');\n});\n// JavaScript lesson 1017: load Event",
        "خروجی نمونه:\nAll resources loaded\nنکته: خروجی مثال درس «load Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1018,
        "unload Event",
        "این درس به موضوع «unload Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["unload Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "unload Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('load', () => {\n  console.log('All resources loaded');\n});\n// JavaScript lesson 1018: unload Event",
        "خروجی نمونه:\nAll resources loaded\nنکته: خروجی مثال درس «unload Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1019,
        "beforeunload Event",
        "این درس به موضوع «beforeunload Event» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["beforeunload Event: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "beforeunload Event: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('load', () => {\n  console.log('All resources loaded');\n});\n// JavaScript lesson 1019: beforeunload Event",
        "خروجی نمونه:\nAll resources loaded\nنکته: خروجی مثال درس «beforeunload Event» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1020,
        "Visibility Change Events",
        "این درس به موضوع «Visibility Change Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Visibility Change Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Visibility Change Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const form = document.querySelector('#myForm');\nform.addEventListener('change', event => {\n  \n  console.log('change event');\n});\n// JavaScript lesson 1020: Visibility Change Events",
        "خروجی نمونه:\nchange event\nنکته: خروجی مثال درس «Visibility Change Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1021,
        "Online and Offline Events",
        "این درس به موضوع «Online and Offline Events» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Online and Offline Events: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Online and Offline Events: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('offline', () => console.log('offline'));\nwindow.addEventListener('online', () => console.log('online'));\nconsole.log(navigator.onLine);\n// JavaScript lesson 1021: Online and Offline Events",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Online and Offline Events» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1022,
        "Event Options",
        "این درس به موضوع «Event Options» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Event Options: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Options: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', () => console.log('handled'), {\n  capture: true,\n  once: false,\n  passive: true\n});\n// JavaScript lesson 1022: Event Options",
        "خروجی نمونه:\nhandled\nنکته: خروجی مثال درس «Event Options» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1023,
        "Once Event Listener",
        "این درس به موضوع «Once Event Listener» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Once Event Listener: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Once Event Listener: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const button = document.querySelector('#btn');\nbutton.addEventListener('click', () => console.log('only once'), { once: true });\nbutton.click();\nbutton.click();\n// JavaScript lesson 1023: Once Event Listener",
        "خروجی نمونه:\nonly once\nنکته: خروجی مثال درس «Once Event Listener» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1024,
        "Passive Event Listener",
        "این درس به موضوع «Passive Event Listener» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Passive Event Listener: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Passive Event Listener: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "window.addEventListener('touchmove', () => {\n  console.log('scrolling');\n}, { passive: true });\n// JavaScript lesson 1024: Passive Event Listener",
        "خروجی نمونه:\nscrolling\nنکته: خروجی مثال درس «Passive Event Listener» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

    add(1025,
        "Abortable Event Listeners",
        "این درس به موضوع «Abortable Event Listeners» در بخش رویدادها می‌پردازد. مدل رویداد، addEventListener، حباب و کپچر، جلوگیری از رفتار پیش‌فرض، delegation و رویدادهای رایج را می‌آموزید.",
        ["Abortable Event Listeners: شنونده رویداد موردنظر را ثبت و رفتار آن را در مرورگر آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Abortable Event Listeners: به bubbling/capturing و گزینه‌های once/passive/signal دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک لیست را با event delegation و یک شنونده مدیریت کنید."],
        "const controller = new AbortController();\nconst button = document.querySelector('#btn');\nbutton.addEventListener('click', () => console.log('clicked'), { signal: controller.signal });\nbutton.click();\ncontroller.abort();\nbutton.click();\n// JavaScript lesson 1025: Abortable Event Listeners",
        "خروجی نمونه:\nclicked\nنکته: خروجی مثال درس «Abortable Event Listeners» را با مفهوم آن مقایسه کنید.",
        "شنونده‌ها را هنگام حذف عنصر پاک کنید تا حافظه آزاد شود و از preventDefault فقط در جای لازم استفاده کنید.",
        "javascript");

})();
