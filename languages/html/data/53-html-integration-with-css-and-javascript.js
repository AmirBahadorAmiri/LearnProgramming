(function () {
    const add = htmlGroup("53. HTML Integration with CSS and JavaScript");

    add(1266,
        "HTML and CSS Integration",
        "در این درس «HTML and CSS Integration» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["HTML and CSS Integration: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "HTML and CSS Integration: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: HTML and CSS Integration -->\n<link rel=\"stylesheet\" href=\"styles.css\">\n<main id=\"app\"><h1>برنامهٔ یکپارچه</h1></main>\n<script src=\"app.js\" defer></script>",
        "نتیجه: ساختار HTML، استایل و رفتار در یک نمونه یکپارچه شدند.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1267,
        "Linking Stylesheets",
        "در این درس «Linking Stylesheets» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Linking Stylesheets: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Linking Stylesheets: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: Linking Stylesheets -->\n<link rel=\"stylesheet\" href=\"styles.css\">\n<main><h1>استایل متصل</h1></main>",
        "نتیجه: فایل CSS بیرونی به سند متصل شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1268,
        "CSS Classes in HTML",
        "در این درس «CSS Classes in HTML» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["CSS Classes in HTML: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "CSS Classes in HTML: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: CSS Classes in HTML -->\n<style>.card { border: 1px solid #cbd5e1; padding: 1rem; }</style>\n<article class=\"card\"><h2>کلاس CSS</h2></article>",
        "نتیجه: کلاس card استایل را به عنصر اعمال کرد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1269,
        "CSS IDs in HTML",
        "در این درس «CSS IDs in HTML» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["CSS IDs in HTML: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "CSS IDs in HTML: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: CSS IDs in HTML -->\n<style>#main-title { color: #2563eb; }</style>\n<h1 id=\"main-title\">شناسهٔ یکتا</h1>",
        "نتیجه: شناسهٔ یکتا برای هدف‌گیری CSS استفاده شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1270,
        "CSS Custom Properties",
        "در این درس «CSS Custom Properties» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["CSS Custom Properties: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "CSS Custom Properties: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: CSS Custom Properties -->\n<style>\n  :root { --brand: #2563eb; }\n  .button { background: var(--brand); color: white; }\n</style>\n<button class=\"button\" type=\"button\">ذخیره</button>",
        "نتیجه: متغیر CSS روی عنصر HTML اعمال شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1271,
        "HTML and JavaScript Integration",
        "در این درس «HTML and JavaScript Integration» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["HTML and JavaScript Integration: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "HTML and JavaScript Integration: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: HTML and JavaScript Integration -->\n<link rel=\"stylesheet\" href=\"styles.css\">\n<main id=\"app\"><h1>برنامهٔ یکپارچه</h1></main>\n<script src=\"app.js\" defer></script>",
        "نتیجه: ساختار HTML، استایل و رفتار در یک نمونه یکپارچه شدند.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1272,
        "Selecting HTML Elements with JavaScript",
        "در این درس «Selecting HTML Elements with JavaScript» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Selecting HTML Elements with JavaScript: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Selecting HTML Elements with JavaScript: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "// موضوع: Selecting HTML Elements with JavaScript\nconst link = document.querySelector(\"nav a\");\nconst items = document.querySelectorAll(\".card\");\nconsole.log(link.textContent, items.length);",
        "نتیجه: عناصر صفحه با querySelector و querySelectorAll انتخاب شدند.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "javascript");

    add(1273,
        "Updating HTML Content",
        "در این درس «Updating HTML Content» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Updating HTML Content: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Updating HTML Content: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "// موضوع: Updating HTML Content\ndocument.getElementById(\"title\").textContent = \"عنوان تازه\";",
        "نتیجه: متن عنصر عنوان با textContent به‌روزرسانی شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "javascript");

    add(1274,
        "Creating HTML Elements Dynamically",
        "در این درس «Creating HTML Elements Dynamically» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Creating HTML Elements Dynamically: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Creating HTML Elements Dynamically: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "// موضوع: Creating HTML Elements Dynamically\nconst li = document.createElement(\"li\");\nli.textContent = \"آیتم تازه\";\ndocument.getElementById(\"list\").appendChild(li);",
        "نتیجه: عنصر li ساخته و به فهرست اضافه شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "javascript");

    add(1275,
        "Modifying HTML Attributes",
        "در این درس «Modifying HTML Attributes» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Modifying HTML Attributes: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Modifying HTML Attributes: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "// موضوع: Modifying HTML Attributes\nconst img = document.querySelector(\"img\");\nimg.setAttribute(\"loading\", \"lazy\");\nimg.alt = \"تصویر تازه\";",
        "نتیجه: صفت‌های loading و alt تصویر تغییر کردند.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "javascript");

    add(1276,
        "Event Listeners",
        "در این درس «Event Listeners» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Event Listeners: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Event Listeners: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "// موضوع: Event Listeners\ndocument.getElementById(\"save\").addEventListener(\"click\", () => console.log(\"ذخیره شد\"));",
        "نتیجه: شنوندهٔ رویداد کلیک به دکمه متصل شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "javascript");

    add(1277,
        "Form Interaction with JavaScript",
        "در این درس «Form Interaction with JavaScript» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Form Interaction with JavaScript: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Form Interaction with JavaScript: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "// موضوع: Form Interaction with JavaScript\nconst form = document.getElementById(\"contact\");\nform.addEventListener(\"submit\", event => {\n  event.preventDefault();\n  console.log(new FormData(form).get(\"email\"));\n});",
        "نتیجه: ارسال فرم با جاوااسکریپت مدیریت شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "javascript");

    add(1278,
        "DOM Manipulation",
        "در این درس «DOM Manipulation» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["DOM Manipulation: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "DOM Manipulation: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "// موضوع: DOM Manipulation\nconst list = document.getElementById(\"list\");\nlist.innerHTML += \"<li>آیتم تازه</li>\";",
        "نتیجه: محتوای عنصر فهرست با DOM تغییر کرد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "javascript");

    add(1279,
        "Template-Based Rendering",
        "در این درس «Template-Based Rendering» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Template-Based Rendering: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Template-Based Rendering: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: Template-Based Rendering -->\n<template id=\"row\"><li class=\"row\"><span></span></li></template>\n<ul id=\"list\"></ul>\n<script>\n  const tpl = document.getElementById(\"row\");\n  const row = tpl.content.cloneNode(true);\n  row.querySelector(\"span\").textContent = \"ردیف ستون‌بندی‌شده\";\n  document.getElementById(\"list\").appendChild(row);\n</script>",
        "نتیجه: ردیف از قالب HTML ساخته و در صفحه درج شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1280,
        "HTML with TypeScript",
        "در این درس «HTML with TypeScript» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["HTML with TypeScript: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "HTML with TypeScript: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: HTML with TypeScript -->\n<button id=\"save\" type=\"button\">ذخیره</button>\n<script src=\"dist/app.js\" defer></script>\n<!-- TypeScript به JavaScript کامپایل و سپس به HTML متصل می‌شود. -->",
        "نتیجه: فایل کامپایل‌شدهٔ TypeScript به سند متصل شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1281,
        "HTML with React",
        "در این درس «HTML with React» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["HTML with React: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "HTML with React: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: HTML with React -->\n<div id=\"root\"></div>\n<script type=\"module\" src=\"/src/main.jsx\"></script>\n<!-- React در عنصر root رندر می‌شود. -->",
        "نتیجه: نقطهٔ اتصال برنامهٔ React در HTML آماده شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1282,
        "HTML with Vue",
        "در این درس «HTML with Vue» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["HTML with Vue: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "HTML with Vue: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: HTML with Vue -->\n<div id=\"app\">{{ message }}</div>\n<script type=\"module\" src=\"/src/main.js\"></script>",
        "نتیجه: نقطهٔ اتصال برنامهٔ Vue در HTML آماده شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1283,
        "HTML with Angular",
        "در این درس «HTML with Angular» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["HTML with Angular: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "HTML with Angular: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: HTML with Angular -->\n<app-root></app-root>\n<script src=\"runtime.js\" type=\"module\"></script>\n<!-- Angular مؤلفه‌ها را در app-root رندر می‌کند. -->",
        "نتیجه: ریشهٔ برنامهٔ Angular در HTML قرار گرفت.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1284,
        "HTML with Svelte",
        "در این درس «HTML with Svelte» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["HTML with Svelte: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "HTML with Svelte: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: HTML with Svelte -->\n<div id=\"app\"></div>\n<script type=\"module\" src=\"/src/main.js\"></script>\n<!-- Svelte برنامه را در عنصر app سوار می‌کند. -->",
        "نتیجه: نقطهٔ اتصال برنامهٔ Svelte در HTML آماده شد.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

    add(1285,
        "Component-Based Front-End Development",
        "در این درس «Component-Based Front-End Development» را بررسی می‌کنیم. ادغام HTML با CSS و JavaScript صفحه‌های پویا و قابل استایل‌دهی می‌سازد.",
        ["Component-Based Front-End Development: class، id، custom properties و link اتصال HTML به CSS را برقرار می‌کنند.", "Component-Based Front-End Development: querySelector، textContent، createElement و addEventListener اتصال HTML به JavaScript را ممکن می‌کنند.", "کاربرد عملی: ساخت رابط‌های تعاملی، فرم‌های پویا و مؤلفه‌های فریم‌ورک‌محور."],
        "<!-- موضوع: Component-Based Front-End Development -->\n<link rel=\"stylesheet\" href=\"styles.css\">\n<main id=\"app\"><h1>برنامهٔ یکپارچه</h1></main>\n<script src=\"app.js\" defer></script>",
        "نتیجه: ساختار HTML، استایل و رفتار در یک نمونه یکپارچه شدند.",
        "به‌جای دستکاری مستقیم و نامنظم DOM، ساختار و رفتار را تا حد امکان جدا نگه دارید.",
        "html");

})();
