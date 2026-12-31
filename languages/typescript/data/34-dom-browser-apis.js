(function () {
    const add = typescriptGroup("34. DOM and Browser APIs");

    add(699,
        "TypeScript in the Browser",
        "TypeScript in the Browser: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["TypeScript in the Browser: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "TypeScript in the Browser: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript in the Browser\nconst title: HTMLElement | null = document.querySelector(\"#title\");\nif (title) title.textContent = \"Hello\";\nconsole.log(\"selected element updated\");",
        "selected element updated",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «TypeScript in the Browser» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(700,
        "DOM Type Definitions",
        "DOM Type Definitions: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["DOM Type Definitions: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "DOM Type Definitions: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DOM Type Definitions\nconst title: HTMLElement | null = document.querySelector(\"#title\");\nif (title) title.textContent = \"Hello\";\nconsole.log(\"selected element updated\");",
        "selected element updated",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «DOM Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(701,
        "Document Object Model",
        "Document Object Model: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Document Object Model: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Document Object Model: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Document Object Model\nconst title: HTMLElement | null = document.querySelector(\"#title\");\nif (title) title.textContent = \"Hello\";\nconsole.log(\"selected element updated\");",
        "selected element updated",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Document Object Model» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(702,
        "Selecting HTML Elements",
        "Selecting HTML Elements: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Selecting HTML Elements: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Selecting HTML Elements: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Selecting HTML Elements\nconst title: HTMLElement | null = document.querySelector(\"#title\");\nif (title) title.textContent = \"Hello\";\nconsole.log(\"selected element updated\");",
        "selected element updated",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Selecting HTML Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(703,
        "Document and Window Types",
        "Document and Window Types: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Document and Window Types: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Document and Window Types: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Document and Window Types\nconsole.log(typeof document, typeof window);",
        "object object",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Document and Window Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(704,
        "HTMLElement Types",
        "HTMLElement Types: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["HTMLElement Types: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "HTMLElement Types: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTMLElement Types\nfunction setValue(target: HTMLElement): void {\n  if (target instanceof HTMLInputElement) {\n    target.value = \"Ali\";\n    console.log(target.value);\n  }\n}\nsetValue(document.createElement(\"input\"));",
        "Ali",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «HTMLElement Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(705,
        "HTML Element Subtypes",
        "HTML Element Subtypes: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["HTML Element Subtypes: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "HTML Element Subtypes: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTML Element Subtypes\nfunction setValue(target: HTMLElement): void {\n  if (target instanceof HTMLInputElement) {\n    target.value = \"Ali\";\n    console.log(target.value);\n  }\n}\nsetValue(document.createElement(\"input\"));",
        "Ali",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «HTML Element Subtypes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(706,
        "Event Types",
        "Event Types: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Event Types: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Event Types: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Event Types\nconst button = document.querySelector(\"button\") as HTMLButtonElement;\nbutton.addEventListener(\"click\", (event: MouseEvent) => {\n  console.log(event.type);\n});",
        "click",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Event Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(707,
        "Event Listeners",
        "Event Listeners: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Event Listeners: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Event Listeners: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Event Listeners\nconst button = document.querySelector(\"button\") as HTMLButtonElement;\nbutton.addEventListener(\"click\", (event: MouseEvent) => {\n  console.log(event.type);\n});",
        "click",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Event Listeners» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(708,
        "Mouse Events",
        "Mouse Events: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Mouse Events: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Mouse Events: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mouse Events\ndocument.addEventListener(\"keydown\", (event: KeyboardEvent) => {\n  console.log(event.key);\n});",
        "Enter",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Mouse Events» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(709,
        "Keyboard Events",
        "Keyboard Events: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Keyboard Events: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Keyboard Events: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Keyboard Events\ndocument.addEventListener(\"keydown\", (event: KeyboardEvent) => {\n  console.log(event.key);\n});",
        "Enter",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Keyboard Events» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(710,
        "Form Events",
        "Form Events: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Form Events: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Form Events: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Form Events\nconst form = document.querySelector(\"form\") as HTMLFormElement;\nform.addEventListener(\"submit\", (event: SubmitEvent) => {\n  event.preventDefault();\n  console.log(\"submitted\");\n});",
        "submitted",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Form Events» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(711,
        "Input Element Types",
        "Input Element Types: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Input Element Types: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Input Element Types: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Input Element Types\nfunction setValue(target: HTMLElement): void {\n  if (target instanceof HTMLInputElement) {\n    target.value = \"Ali\";\n    console.log(target.value);\n  }\n}\nsetValue(document.createElement(\"input\"));",
        "Ali",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Input Element Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(712,
        "DOM Manipulation",
        "DOM Manipulation: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["DOM Manipulation: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "DOM Manipulation: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DOM Manipulation\nconst title: HTMLElement | null = document.querySelector(\"#title\");\nif (title) title.textContent = \"Hello\";\nconsole.log(\"selected element updated\");",
        "selected element updated",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «DOM Manipulation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(713,
        "Creating and Removing Elements",
        "Creating and Removing Elements: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Creating and Removing Elements: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Creating and Removing Elements: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating and Removing Elements\nconst item = document.createElement(\"li\");\nitem.textContent = \"New item\";\nitem.setAttribute(\"data-ready\", \"true\");\nitem.style.color = \"green\";\ndocument.querySelector(\"ul\")?.appendChild(item);\nitem.remove();\nconsole.log(\"element created, styled and removed\");",
        "element created, styled and removed",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Creating and Removing Elements» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(714,
        "Modifying Element Attributes",
        "Modifying Element Attributes: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Modifying Element Attributes: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Modifying Element Attributes: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Modifying Element Attributes\nconst item = document.createElement(\"li\");\nitem.textContent = \"New item\";\nitem.setAttribute(\"data-ready\", \"true\");\nitem.style.color = \"green\";\ndocument.querySelector(\"ul\")?.appendChild(item);\nitem.remove();\nconsole.log(\"element created, styled and removed\");",
        "element created, styled and removed",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Modifying Element Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(715,
        "Working with CSS",
        "Working with CSS: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Working with CSS: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Working with CSS: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Working with CSS\nconst item = document.createElement(\"li\");\nitem.textContent = \"New item\";\nitem.setAttribute(\"data-ready\", \"true\");\nitem.style.color = \"green\";\ndocument.querySelector(\"ul\")?.appendChild(item);\nitem.remove();\nconsole.log(\"element created, styled and removed\");",
        "element created, styled and removed",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Working with CSS» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(716,
        "Fetch API",
        "Fetch API: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Fetch API: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Fetch API: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Fetch API\nasync function load(url: string): Promise<Response> {\n  const request = new Request(url);\n  return fetch(request);\n}\nload(\"/api\").then(response => console.log(response.status));",
        "200",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Fetch API» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(717,
        "Request and Response Types",
        "Request and Response Types: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Request and Response Types: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Request and Response Types: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Request and Response Types\nasync function load(url: string): Promise<Response> {\n  const request = new Request(url);\n  return fetch(request);\n}\nload(\"/api\").then(response => console.log(response.status));",
        "200",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Request and Response Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(718,
        "Web Storage API",
        "Web Storage API: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Web Storage API: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Web Storage API: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Web Storage API\nlocalStorage.setItem(\"theme\", \"dark\");\nsessionStorage.setItem(\"step\", \"1\");\nconsole.log(localStorage.getItem(\"theme\"), sessionStorage.getItem(\"step\"));",
        "dark 1",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Web Storage API» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(719,
        "Local Storage",
        "Local Storage: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Local Storage: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Local Storage: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Local Storage\nlocalStorage.setItem(\"theme\", \"dark\");\nsessionStorage.setItem(\"step\", \"1\");\nconsole.log(localStorage.getItem(\"theme\"), sessionStorage.getItem(\"step\"));",
        "dark 1",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Local Storage» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(720,
        "Session Storage",
        "Session Storage: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Session Storage: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Session Storage: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Session Storage\nlocalStorage.setItem(\"theme\", \"dark\");\nsessionStorage.setItem(\"step\", \"1\");\nconsole.log(localStorage.getItem(\"theme\"), sessionStorage.getItem(\"step\"));",
        "dark 1",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Session Storage» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(721,
        "Browser Timers",
        "Browser Timers: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Browser Timers: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Browser Timers: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Browser Timers\nconst timer = setTimeout(() => console.log(\"tick\"), 10);\nclearTimeout(timer);\nconsole.log(\"cancelled\");",
        "cancelled",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Browser Timers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(722,
        "Web Workers",
        "Web Workers: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Web Workers: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Web Workers: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Web Workers\n// worker.ts\nself.onmessage = (event: MessageEvent<string>) => {\n  console.log(\"worker received\", event.data);\n};\nconsole.log(\"worker script ready\");",
        "worker script ready",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Web Workers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(723,
        "Service Workers",
        "Service Workers: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Service Workers: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Service Workers: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Service Workers\n// sw.ts\nself.addEventListener(\"install\", () => console.log(\"service worker installed\"));\nconsole.log(\"service worker script loaded\");",
        "service worker script loaded",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Service Workers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(724,
        "DOM Type Narrowing",
        "DOM Type Narrowing: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["DOM Type Narrowing: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "DOM Type Narrowing: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// DOM Type Narrowing\nfunction setValue(target: HTMLElement): void {\n  if (target instanceof HTMLInputElement) {\n    target.value = \"Ali\";\n    console.log(target.value);\n  }\n}\nsetValue(document.createElement(\"input\"));",
        "Ali",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «DOM Type Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(725,
        "Browser API Best Practices",
        "Browser API Best Practices: TypeScript در مرورگر با نوع‌های DOM، رویدادها، Fetch API، حافظهٔ مرورگر و Workerها توسعهٔ فرانت‌اند ایمن را ممکن می‌کند.",
        ["Browser API Best Practices: Document و Window و HTMLElement و زیرنوع‌های آن‌ها نوع دقیق عناصر و رویدادها را فراهم می‌کنند و type narrowing دسترسی به API را ایمن می‌کند.", "Browser API Best Practices: Fetch API با Request و Response نوع‌دار است، localStorage و sessionStorage ذخیره‌سازی سمت مرورگر را مدیریت می‌کنند و Workerها پردازش پس‌زمینه را ممکن می‌سازند.", "این درس بخشی از «34. DOM and Browser APIs» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Browser API Best Practices\nconst hasStorage = typeof localStorage !== \"undefined\";\nconsole.log(hasStorage ? \"storage ready\" : \"storage unavailable\");",
        "storage ready",
        "همیشه وجود عنصر DOM را بررسی کن و نوع رویداد و عنصر را از طریق instanceof یا type guard محدود کن. (تمرین «Browser API Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
