(function () {
    const add = cssGroup("01. CSS Introduction");

    add(1,
        "What is CSS?",
        "در این درس «What is CSS?» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["What is CSS?: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "What is CSS?: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    h1 {\n      color: #2563eb;\n      font-family: system-ui, sans-serif;\n    }\n    p {\n      color: #334155;\n    }\n  </style>\n</head>\n<body>\n  <h1>CSS changes how HTML looks</h1>\n  <p>HTML supplies structure; CSS supplies presentation.</p>\n</body>\n</html>",
        "نتیجه: عنوان آبی و متن خاکستری نمایش داده می‌شود.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "html");

    add(2,
        "What Does CSS Stand For?",
        "در این درس «What Does CSS Stand For?» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["What Does CSS Stand For?: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "What Does CSS Stand For?: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* Cascading Style Sheets */\nh1 {\n  color: #0f766e;\n  font-size: clamp(1.5rem, 4vw, 2.5rem);\n}",
        "نتیجه: یک قاعدهٔ CSS با اندازهٔ سیال برای عنوان.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(3,
        "History of CSS",
        "در این درس «History of CSS» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["History of CSS: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "History of CSS: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* 1994: proposal by Håkon Wium Lie\n   1996: CSS Level 1\n   1998: CSS Level 2\n   2011+: modular CSS */\nbody {\n  font-family: system-ui, sans-serif;\n  color: #1e293b;\n}",
        "نتیجه: خط زمانی تاریخ CSS همراه با یک قاعدهٔ پایه.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(4,
        "Evolution of CSS",
        "در این درس «Evolution of CSS» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["Evolution of CSS: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "Evolution of CSS: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* CSS1 -> CSS2.1 -> modular CSS3+ -> modern layout and color */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: چیدمان واکنش‌گرای مدرن به‌عنوان نمونه‌ای از تکامل CSS.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(5,
        "CSS Design Principles",
        "در این درس «CSS Design Principles» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Design Principles: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Design Principles: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* Separation of concerns, reuse, cascade and progressive enhancement */\n.card {\n  padding: 1rem;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}",
        "نتیجه: یک استایل قابل استفادهٔ مجدد با اصول جداسازی و آبشار.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(6,
        "CSS Features",
        "در این درس «CSS Features» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Features: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Features: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        ":root {\n  --brand: #2563eb;\n}\n.hero {\n  background: linear-gradient(135deg, var(--brand), #7c3aed);\n  color: white;\n}",
        "نتیجه: متغیر، گرادیان و استایل مدرن در یک نمونه.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(7,
        "Advantages of CSS",
        "در این درس «Advantages of CSS» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["Advantages of CSS: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "Advantages of CSS: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* Reusable, cacheable and easy to update across many pages */\n.btn {\n  padding: 0.6rem 1.2rem;\n  background: #2563eb;\n  color: white;\n  border-radius: 0.5rem;\n}",
        "نتیجه: یک کلاس قابل استفادهٔ مجدد برای دکمه‌ها.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(8,
        "CSS Limitations",
        "در این درس «CSS Limitations» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Limitations: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Limitations: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* CSS cannot replace application logic; complex state belongs in JavaScript. */\n.notice {\n  border-inline-start: 4px solid #f59e0b;\n  padding-inline: 1rem;\n}",
        "نتیجه: مرز میان CSS و منطق برنامه را با یک هشدار نشان می‌دهد.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(9,
        "CSS vs HTML",
        "در این درس «CSS vs HTML» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS vs HTML: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS vs HTML: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    h1 {\n      color: #1d4ed8;\n      text-align: center;\n    }\n  </style>\n</head>\n<body>\n  <h1>HTML gives meaning; CSS gives style</h1>\n</body>\n</html>",
        "نتیجه: ساختار عنوان از HTML و ظاهر آن از CSS است.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "html");

    add(10,
        "CSS vs JavaScript",
        "در این درس «CSS vs JavaScript» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS vs JavaScript: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS vs JavaScript: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* CSS handles presentation and simple state styles.\n   Use JavaScript for complex behavior and data. */\nbutton:hover {\n  background-color: #1d4ed8;\n  color: white;\n}",
        "نتیجه: تغییر ظاهر در هاور بدون جاوااسکریپت انجام می‌شود.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(11,
        "CSS and Web Development",
        "در این درس «CSS and Web Development» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS and Web Development: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS and Web Development: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>CSS Demo</title>\n  <style>\n    body {\n      margin: 0;\n      font-family: system-ui, sans-serif;\n      background: #f8fafc;\n    }\n  </style>\n</head>\n<body>\n  <main class=\"page\">\n    <h1>Web page</h1>\n    <p>HTML, CSS and JavaScript work together.</p>\n  </main>\n</body>\n</html>",
        "نتیجه: CSS بخش ظاهری یک صفحهٔ وب را می‌سازد.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "html");

    add(12,
        "How CSS Works",
        "در این درس «How CSS Works» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["How CSS Works: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "How CSS Works: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* 1. Parse CSS  2. Match selectors  3. Cascade  4. Render */\np {\n  color: #0f172a;\n  line-height: 1.6;\n}",
        "نتیجه: مراحل کار CSS روی یک قاعدهٔ ساده.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(13,
        "How Browsers Render CSS",
        "در این درس «How Browsers Render CSS» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["How Browsers Render CSS: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "How Browsers Render CSS: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* DOM + CSSOM -> render tree -> layout -> paint */\n.box {\n  display: grid;\n  place-items: center;\n  min-height: 10rem;\n  background: #e0f2fe;\n}",
        "نتیجه: مراحل رندر و چیدمان مرورگر با یک نمونه.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(14,
        "CSS and the DOM",
        "در این درس «CSS and the DOM» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS and the DOM: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS and the DOM: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        ".card > .title {\n  color: #1e293b;\n  font-size: 1.25rem;\n}",
        "نتیجه: انتخابگر عنصر را از درخت DOM انتخاب و استایل می‌کند.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(15,
        "CSS Rendering Engine",
        "در این درس «CSS Rendering Engine» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Rendering Engine: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Rendering Engine: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* Browsers combine DOM and CSSOM before layout and paint. */\n.animated {\n  will-change: transform;\n  transform: translateX(8px);\n}",
        "نتیجه: موتور رندر از CSSOM برای محاسبهٔ ظاهر استفاده می‌کند.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(16,
        "CSS Use Cases",
        "در این درس «CSS Use Cases» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Use Cases: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Use Cases: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "a { color: #2563eb; }\n.card { padding: 1rem; border-radius: 0.75rem; }\n@media (max-width: 600px) {\n  .card { padding: 0.75rem; }\n}",
        "نتیجه: رنگ، چیدمان و واکنش‌گرایی سه کاربرد رایج CSS هستند.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(17,
        "CSS Ecosystem",
        "در این درس «CSS Ecosystem» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Ecosystem: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Ecosystem: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* Editors, linters, preprocessors, frameworks and DevTools surround CSS */\n:root {\n  --radius: 0.5rem;\n}\n.card {\n  border-radius: var(--radius);\n}",
        "نتیجه: یک متغیر ساده در دل اکوسیستم ابزارهای CSS.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(18,
        "CSS Specifications",
        "در این درس «CSS Specifications» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Specifications: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Specifications: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* Official specifications: https://www.w3.org/Style/CSS/ */\n.feature {\n  color: oklch(0.58 0.18 262);\n  display: grid;\n}",
        "نتیجه: قابلیت‌های استاندارد CSS پیاده‌سازی می‌شوند.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(19,
        "CSS Levels and Modules",
        "در این درس «CSS Levels and Modules» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Levels and Modules: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Levels and Modules: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* CSS level 2.1 -> focused modules: selectors, color, grid, ... */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 1rem;\n}",
        "نتیجه: ماژول چیدمان شبکه از ماژول‌های مستقل CSS است.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

    add(20,
        "CSS Learning Roadmap",
        "در این درس «CSS Learning Roadmap» را بررسی می‌کنیم. CSS زبانی برای توصیف ظاهر و چیدمان صفحات وب است و HTML را از استایل‌دهی جدا می‌کند.",
        ["CSS Learning Roadmap: CSS مخفف Cascading Style Sheets است و قواعد آن از طریق انتخابگرها روی عناصر DOM اعمال می‌شود.", "CSS Learning Roadmap: مرورگر فایل‌های CSS را پارس می‌کند، اولویت‌ها را در آبشار محاسبه می‌کند و نتیجه را در موتور رندر به‌کار می‌گیرد.", "کاربرد عملی: از CSS برای رنگ، فونت، فاصله‌ها، چیدمان، انیمیشن و طراحی واکنش‌گرا در کنار HTML استفاده می‌شود."],
        "/* Basics -> selectors -> box model -> layout -> responsive -> modern CSS */\nbody {\n  font-family: system-ui, sans-serif;\n  line-height: 1.6;\n}",
        "نتیجه: نقطهٔ شروع مسیر یادگیری CSS با استایل پایه.",
        "یادگیری CSS را با تسلط بر انتخابگرها، مدل جعبه و آبشار شروع کنید و سپس به Flexbox و Grid بروید.",
        "css");

})();
