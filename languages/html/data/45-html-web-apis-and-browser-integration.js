(function () {
    const add = htmlGroup("45. HTML Web APIs and Browser Integration");

    add(1067,
        "Introduction to Web APIs",
        "در این درس «Introduction to Web APIs» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Introduction to Web APIs: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Introduction to Web APIs: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Introduction to Web APIs\nconsole.log(window.innerWidth, document.title, navigator.userAgent);\nconsole.log(location.href, history.length);",
        "نتیجه: اشیای اصلی پنجره، سند، ناوبری و تاریخ مرورگر بررسی شدند.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1068,
        "HTML and Browser APIs",
        "در این درس «HTML and Browser APIs» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["HTML and Browser APIs: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "HTML and Browser APIs: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: HTML and Browser APIs\nconsole.log(window.innerWidth, document.title, navigator.userAgent);\nconsole.log(location.href, history.length);",
        "نتیجه: اشیای اصلی پنجره، سند، ناوبری و تاریخ مرورگر بررسی شدند.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1069,
        "Window Object",
        "در این درس «Window Object» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Window Object: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Window Object: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Window Object\nwindow.addEventListener(\"resize\", () => console.log(window.innerWidth));",
        "نتیجه: با تغییر اندازهٔ پنجره، عرض جدید در کنسول چاپ می‌شود.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1070,
        "Document Object",
        "در این درس «Document Object» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Document Object: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Document Object: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Document Object\ndocument.title = \"عنوان تازه\";\nconsole.log(document.querySelector(\"h1\").textContent);",
        "نتیجه: عنوان و عنصر اصلی سند با Document API مدیریت شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1071,
        "Navigator Object",
        "در این درس «Navigator Object» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Navigator Object: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Navigator Object: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Navigator Object\nconsole.log(navigator.language, navigator.onLine);",
        "نتیجه: زبان مرورگر و وضعیت اتصال از Navigator خوانده شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1072,
        "Location Object",
        "در این درس «Location Object» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Location Object: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Location Object: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Location Object\nconsole.log(location.href, location.search);\n// location.assign(\"/docs\") برای رفتن به نشانی دیگر",
        "نتیجه: نشانی و پارامترهای query صفحه خوانده شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1073,
        "History Object",
        "در این درس «History Object» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["History Object: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "History Object: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: History Object\nhistory.pushState({ page: 2 }, \"\", \"/page-2\");\nwindow.addEventListener(\"popstate\", () => console.log(location.pathname));",
        "نتیجه: وضعیت و نشانی صفحه بدون بارگذاری مجدد تغییر کرد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1074,
        "URL API",
        "در این درس «URL API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["URL API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "URL API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: URL API\nconst url = new URL(\"https://example.com/docs?q=html\");\nconsole.log(url.hostname, url.searchParams.get(\"q\"));",
        "خروجی: example.com html.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1075,
        "URLSearchParams",
        "در این درس «URLSearchParams» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["URLSearchParams: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "URLSearchParams: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: URLSearchParams\nconst params = new URLSearchParams(\"q=html&page=2\");\nconsole.log(params.get(\"q\"), params.get(\"page\"));",
        "خروجی: html 2.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1076,
        "Browser Event Model",
        "در این درس «Browser Event Model» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Browser Event Model: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Browser Event Model: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Browser Event Model\nconst button = document.getElementById(\"run\");\nbutton.addEventListener(\"click\", event => {\n  event.preventDefault();\n  console.log(\"کلیک شد\");\n});",
        "نتیجه: رویداد کلیک با preventDefault مدیریت شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1077,
        "Event Handling",
        "در این درس «Event Handling» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Event Handling: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Event Handling: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Event Handling\nconst button = document.getElementById(\"run\");\nbutton.addEventListener(\"click\", event => {\n  event.preventDefault();\n  console.log(\"کلیک شد\");\n});",
        "نتیجه: رویداد کلیک با preventDefault مدیریت شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1078,
        "Event Bubbling",
        "در این درس «Event Bubbling» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Event Bubbling: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Event Bubbling: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Event Bubbling\ndocument.getElementById(\"list\").addEventListener(\"click\", event => {\n  console.log(\"کلیک روی:\", event.target.tagName);\n});",
        "نتیجه: کلیک روی فرزندان از طریق والد و مرحلهٔ حباب شدن دریافت شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1079,
        "Event Capturing",
        "در این درس «Event Capturing» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Event Capturing: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Event Capturing: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Event Capturing\ndocument.getElementById(\"list\").addEventListener(\"click\", event => {\n  console.log(\"گرفتن در والد:\", event.target.tagName);\n}, true);",
        "نتیجه: شنونده در مرحلهٔ capturing پیش از فرزند اجرا شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1080,
        "Event Delegation",
        "در این درس «Event Delegation» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Event Delegation: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Event Delegation: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Event Delegation\ndocument.getElementById(\"list\").addEventListener(\"click\", event => {\n  const button = event.target.closest(\"button\");\n  if (button) console.log(button.dataset.action);\n});",
        "نتیجه: یک شنونده در والد، رویداد دکمه‌های متعدد را مدیریت کرد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1081,
        "Custom Events",
        "در این درس «Custom Events» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Custom Events: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Custom Events: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Custom Events\nconst event = new CustomEvent(\"cart:add\", { detail: { id: 42 }, bubbles: true });\ndocument.getElementById(\"cart\").dispatchEvent(event);",
        "نتیجه: رویداد سفارشی با دادهٔ همراه ارسال شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1082,
        "Web Storage API",
        "در این درس «Web Storage API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Web Storage API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Web Storage API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Web Storage API\nlocalStorage.setItem(\"lang\", \"fa\");\nsessionStorage.setItem(\"draft\", \"سلام\");\nconsole.log(localStorage.getItem(\"lang\"), sessionStorage.getItem(\"draft\"));",
        "خروجی: fa سلام — ذخیره‌سازی پایدار و موقت استفاده شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1083,
        "localStorage",
        "در این درس «localStorage» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["localStorage: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "localStorage: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: localStorage\nlocalStorage.setItem(\"theme\", \"dark\");\nconsole.log(localStorage.getItem(\"theme\"));\nlocalStorage.removeItem(\"theme\");",
        "خروجی: dark — تنظیم در مرورگر ذخیره شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1084,
        "sessionStorage",
        "در این درس «sessionStorage» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["sessionStorage: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "sessionStorage: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: sessionStorage\nsessionStorage.setItem(\"step\", \"2\");\nconsole.log(sessionStorage.getItem(\"step\"));\nsessionStorage.removeItem(\"step\");",
        "خروجی: 2 — داده فقط در تب فعلی نگه داشته شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1085,
        "Storage Events",
        "در این درس «Storage Events» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Storage Events: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Storage Events: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Storage Events\nwindow.addEventListener(\"storage\", event => {\n  console.log(event.key, event.newValue);\n});\nlocalStorage.setItem(\"theme\", \"light\");",
        "نتیجه: تغییر ذخیره‌سازی در تب‌های دیگر با رویداد storage اطلاع داده می‌شود.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1086,
        "Geolocation API",
        "در این درس «Geolocation API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Geolocation API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Geolocation API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Geolocation API\nnavigator.geolocation.getCurrentPosition(\n  position => console.log(position.coords.latitude),\n  error => console.log(\"خطا:\", error.message)\n);",
        "نتیجه: موقعیت مکانی فقط با اجازهٔ کاربر در دسترس برنامه قرار گرفت.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1087,
        "Geolocation Permissions",
        "در این درس «Geolocation Permissions» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Geolocation Permissions: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Geolocation Permissions: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Geolocation Permissions\nnavigator.permissions.query({ name: \"geolocation\" }).then(result => {\n  console.log(result.state);\n});",
        "نتیجه: وضعیت مجوز موقعیت مکانی برای کاربر گزارش می‌شود.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1088,
        "Geolocation Position",
        "در این درس «Geolocation Position» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Geolocation Position: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Geolocation Position: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Geolocation Position\nnavigator.geolocation.getCurrentPosition(position => {\n  console.log(position.coords.latitude, position.coords.longitude);\n});",
        "نتیجه: عرض و طول جغرافیایی پس از تأیید کاربر دریافت می‌شود.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1089,
        "Drag and Drop API",
        "در این درس «Drag and Drop API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Drag and Drop API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Drag and Drop API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Drag and Drop API\nconst item = document.getElementById(\"item\");\nitem.addEventListener(\"dragstart\", event => {\n  event.dataTransfer.setData(\"text/plain\", item.id);\n});\ndocument.getElementById(\"drop\").addEventListener(\"dragover\", event => event.preventDefault());",
        "نتیجه: دادهٔ کشیدن با DataTransfer منتقل و رهاسازی مجاز شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1090,
        "Drag Events",
        "در این درس «Drag Events» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Drag Events: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Drag Events: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Drag Events\nconst item = document.getElementById(\"item\");\nitem.addEventListener(\"dragstart\", event => {\n  event.dataTransfer.setData(\"text/plain\", item.id);\n});\ndocument.getElementById(\"drop\").addEventListener(\"dragover\", event => event.preventDefault());",
        "نتیجه: دادهٔ کشیدن با DataTransfer منتقل و رهاسازی مجاز شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1091,
        "DataTransfer API",
        "در این درس «DataTransfer API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["DataTransfer API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "DataTransfer API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: DataTransfer API\nconst item = document.getElementById(\"item\");\nitem.addEventListener(\"dragstart\", event => {\n  event.dataTransfer.setData(\"text/plain\", item.id);\n});\ndocument.getElementById(\"drop\").addEventListener(\"dragover\", event => event.preventDefault());",
        "نتیجه: دادهٔ کشیدن با DataTransfer منتقل و رهاسازی مجاز شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1092,
        "Web Workers API",
        "در این درس «Web Workers API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Web Workers API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Web Workers API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Web Workers API\nconst worker = new Worker(\"worker.js\");\nworker.postMessage({ n: 10 });\nworker.onmessage = event => console.log(event.data);",
        "نتیجه: محاسبه در نخ جداگانه انجام و نتیجه به صفحه برگشت.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1093,
        "Dedicated Workers",
        "در این درس «Dedicated Workers» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Dedicated Workers: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Dedicated Workers: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Dedicated Workers\nconst worker = new Worker(\"worker.js\");\nworker.postMessage({ n: 10 });\nworker.onmessage = event => console.log(event.data);",
        "نتیجه: محاسبه در نخ جداگانه انجام و نتیجه به صفحه برگشت.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1094,
        "Shared Workers",
        "در این درس «Shared Workers» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Shared Workers: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Shared Workers: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Shared Workers\nconst worker = new SharedWorker(\"shared.js\");\nworker.port.start();\nworker.port.postMessage(\"سلام\");",
        "نتیجه: یک SharedWorker میان تب‌ها به اشتراک گذاشته شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1095,
        "Service Workers",
        "در این درس «Service Workers» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Service Workers: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Service Workers: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Service Workers\nif (\"serviceWorker\" in navigator) {\n  navigator.serviceWorker.register(\"/sw.js\").then(() => console.log(\"ثبت شد\"));\n}",
        "نتیجه: سرویس‌ورکر برای پشتیبانی آفلاین ثبت شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1096,
        "Server-Sent Events",
        "در این درس «Server-Sent Events» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Server-Sent Events: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Server-Sent Events: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Server-Sent Events\nconst source = new EventSource(\"/events\");\nsource.onmessage = event => console.log(event.data);",
        "نتیجه: مرورگر جریان رویدادهای سرور را دریافت می‌کند.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1097,
        "EventSource API",
        "در این درس «EventSource API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["EventSource API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "EventSource API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: EventSource API\nconst source = new EventSource(\"/events\");\nsource.onmessage = event => console.log(event.data);",
        "نتیجه: مرورگر جریان رویدادهای سرور را دریافت می‌کند.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1098,
        "WebSocket API",
        "در این درس «WebSocket API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["WebSocket API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "WebSocket API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: WebSocket API\nconst socket = new WebSocket(\"wss://example.com/chat\");\nsocket.onopen = () => socket.send(\"سلام\");\nsocket.onmessage = event => console.log(event.data);",
        "نتیجه: ارتباط دوطرفهٔ WebSocket برقرار و پیام ارسال شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1099,
        "Broadcast Channel API",
        "در این درس «Broadcast Channel API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Broadcast Channel API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Broadcast Channel API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Broadcast Channel API\nconst channel = new BroadcastChannel(\"updates\");\nchannel.onmessage = event => console.log(event.data);\nchannel.postMessage(\"سلام به همهٔ تب‌ها\");",
        "نتیجه: پیام میان تب‌های هم‌مبدأ با BroadcastChannel ارسال شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1100,
        "Clipboard API",
        "در این درس «Clipboard API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Clipboard API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Clipboard API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Clipboard API\nnavigator.clipboard.writeText(\"متن کپی‌شده\").then(() => console.log(\"کپی شد\"));",
        "نتیجه: متن با اجازهٔ کاربر در کلیپ‌بورد قرار گرفت.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1101,
        "Fullscreen API",
        "در این درس «Fullscreen API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Fullscreen API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Fullscreen API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Fullscreen API\ndocument.getElementById(\"player\").requestFullscreen().catch(error => console.log(error.message));",
        "نتیجه: عنصر ویدیو یا صفحه با درخواست کاربر تمام‌صفحه شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1102,
        "Screen Orientation API",
        "در این درس «Screen Orientation API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Screen Orientation API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Screen Orientation API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Screen Orientation API\nconsole.log(screen.orientation.type);\nscreen.orientation.addEventListener(\"change\", () => console.log(screen.orientation.type));",
        "نتیجه: نوع جهت صفحه و تغییر آن بررسی شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1103,
        "Page Visibility API",
        "در این درس «Page Visibility API» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Page Visibility API: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Page Visibility API: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Page Visibility API\ndocument.addEventListener(\"visibilitychange\", () => {\n  console.log(document.hidden ? \"پنهان\" : \"قابل مشاهده\");\n});",
        "نتیجه: وضعیت پنهان یا فعال بودن تب گزارش شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1104,
        "Intersection Observer",
        "در این درس «Intersection Observer» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Intersection Observer: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Intersection Observer: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Intersection Observer\nconst observer = new IntersectionObserver(entries => {\n  entries.forEach(entry => console.log(entry.isIntersecting));\n});\nobserver.observe(document.getElementById(\"ad\"));",
        "نتیجه: ورود یا خروج عنصر از Viewport مشاهده شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1105,
        "Resize Observer",
        "در این درس «Resize Observer» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Resize Observer: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Resize Observer: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Resize Observer\nconst observer = new ResizeObserver(entries => {\n  console.log(entries[0].contentRect.width);\n});\nobserver.observe(document.getElementById(\"card\"));",
        "نتیجه: تغییر اندازهٔ عنصر گزارش شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1106,
        "Mutation Observer",
        "در این درس «Mutation Observer» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Mutation Observer: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Mutation Observer: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Mutation Observer\nconst observer = new MutationObserver(mutations => {\n  console.log(mutations.length);\n});\nobserver.observe(document.getElementById(\"list\"), { childList: true });",
        "نتیجه: افزودن یا حذف فرزند در فهرست مشاهده شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

    add(1107,
        "Web API Security and Permissions",
        "در این درس «Web API Security and Permissions» را بررسی می‌کنیم. HTML با APIهای مرورگر برای دسترسی به پنجره، رویدادها، ذخیره‌سازی و سخت‌افزار تعامل می‌کند.",
        ["Web API Security and Permissions: window، document، navigator، location و history اشیای اصلی محیط مرورگر هستند.", "Web API Security and Permissions: رویدادها، Observers، Workers، Storage و APIهای ارتباطی رفتار پویا می‌سازند.", "کاربرد عملی: ساخت برنامه‌های وب تعاملی، آفلاین و زمان‌واقعی."],
        "// موضوع: Web API Security and Permissions\nnavigator.permissions.query({ name: \"geolocation\" }).then(result => {\n  console.log(result.state);\n});\n// APIهای حساس فقط پس از اجازهٔ کاربر و در بستر HTTPS استفاده می‌شوند.",
        "نتیجه: وضعیت مجوز بررسی و دسترسی امن به API مدیریت شد.",
        "برای APIهای حساس مجوز کاربر را درخواست کنید و داده‌ها را در برابر دسترسی نامعتبر محافظت کنید.",
        "javascript");

})();
