(function () {
    const add = cssGroup("50. CSS Architecture and Maintainability");

    add(1374,
        "Introduction to CSS Architecture",
        "در این درس «Introduction to CSS Architecture» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Introduction to CSS Architecture: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Introduction to CSS Architecture: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Introduction to CSS Architecture */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Introduction to CSS Architecture با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1375,
        "Organizing CSS Files",
        "در این درس «Organizing CSS Files» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Organizing CSS Files: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Organizing CSS Files: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Organizing CSS Files */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Organizing CSS Files با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1376,
        "Organizing CSS Rules",
        "در این درس «Organizing CSS Rules» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Organizing CSS Rules: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Organizing CSS Rules: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Organizing CSS Rules */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Organizing CSS Rules با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1377,
        "Naming Conventions",
        "در این درس «Naming Conventions» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Naming Conventions: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Naming Conventions: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Naming Conventions */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Naming Conventions با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1378,
        "BEM Methodology",
        "در این درس «BEM Methodology» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["BEM Methodology: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "BEM Methodology: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* BEM Methodology */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: BEM Methodology با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1379,
        "Block Element Modifier",
        "در این درس «Block Element Modifier» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Block Element Modifier: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Block Element Modifier: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Block Element Modifier */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Block Element Modifier با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1380,
        "Object-Oriented CSS",
        "در این درس «Object-Oriented CSS» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Object-Oriented CSS: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Object-Oriented CSS: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Object-Oriented CSS */\n@layer reset, base, components, utilities;\n\n@layer base {\n  h1, h2, h3 {\n    line-height: 1.2;\n  }\n}\n\n@layer components {\n  .card {\n    padding: 1rem;\n    border-radius: 0.75rem;\n  }\n}",
        "نتیجه: لایه‌بندی و نام‌گذاری، معماری CSS را قابل پیش‌بینی می‌کند.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1381,
        "Scalable and Modular Architecture for CSS",
        "در این درس «Scalable and Modular Architecture for CSS» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Scalable and Modular Architecture for CSS: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Scalable and Modular Architecture for CSS: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Scalable and Modular Architecture for CSS */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Scalable and Modular Architecture for CSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1382,
        "Atomic CSS",
        "در این درس «Atomic CSS» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Atomic CSS: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Atomic CSS: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Atomic CSS */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Atomic CSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1383,
        "Utility-First CSS",
        "در این درس «Utility-First CSS» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Utility-First CSS: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Utility-First CSS: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Utility-First CSS */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Utility-First CSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1384,
        "Component-Based CSS",
        "در این درس «Component-Based CSS» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Component-Based CSS: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Component-Based CSS: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Component-Based CSS */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Component-Based CSS با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1385,
        "Design Systems",
        "در این درس «Design Systems» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Design Systems: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Design Systems: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Design Systems */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Design Systems با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1386,
        "Design Tokens",
        "در این درس «Design Tokens» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Design Tokens: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Design Tokens: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Design Tokens */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Design Tokens با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1387,
        "CSS Variables and Themes",
        "در این درس «CSS Variables and Themes» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["CSS Variables and Themes: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "CSS Variables and Themes: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* CSS Variables and Themes */\n@layer reset, base, components, utilities;\n\n@layer base {\n  h1, h2, h3 {\n    line-height: 1.2;\n  }\n}\n\n@layer components {\n  .card {\n    padding: 1rem;\n    border-radius: 0.75rem;\n  }\n}",
        "نتیجه: لایه‌بندی و نام‌گذاری، معماری CSS را قابل پیش‌بینی می‌کند.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1388,
        "Theme Architecture",
        "در این درس «Theme Architecture» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Theme Architecture: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Theme Architecture: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Theme Architecture */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Theme Architecture با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1389,
        "CSS Resets",
        "در این درس «CSS Resets» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["CSS Resets: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "CSS Resets: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* CSS Resets */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: CSS Resets با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1390,
        "Normalize Stylesheets",
        "در این درس «Normalize Stylesheets» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Normalize Stylesheets: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Normalize Stylesheets: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Normalize Stylesheets */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Normalize Stylesheets با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1391,
        "Base Styles",
        "در این درس «Base Styles» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Base Styles: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Base Styles: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Base Styles */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Base Styles با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1392,
        "Component Styles",
        "در این درس «Component Styles» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Component Styles: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Component Styles: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Component Styles */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Component Styles با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1393,
        "Layout Styles",
        "در این درس «Layout Styles» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Layout Styles: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Layout Styles: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Layout Styles */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Layout Styles با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1394,
        "Utility Classes",
        "در این درس «Utility Classes» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Utility Classes: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Utility Classes: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Utility Classes */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Utility Classes با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1395,
        "CSS Cascade Strategy",
        "در این درس «CSS Cascade Strategy» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["CSS Cascade Strategy: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "CSS Cascade Strategy: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* CSS Cascade Strategy */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: CSS Cascade Strategy با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1396,
        "Cascade Layers for Architecture",
        "در این درس «Cascade Layers for Architecture» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Cascade Layers for Architecture: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Cascade Layers for Architecture: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Cascade Layers for Architecture */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Cascade Layers for Architecture با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1397,
        "Managing Specificity",
        "در این درس «Managing Specificity» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Managing Specificity: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Managing Specificity: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Managing Specificity */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Managing Specificity با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1398,
        "Avoiding !important",
        "در این درس «Avoiding !important» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Avoiding !important: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Avoiding !important: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Avoiding !important */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Avoiding !important با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1399,
        "Avoiding Overly Complex Selectors",
        "در این درس «Avoiding Overly Complex Selectors» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Avoiding Overly Complex Selectors: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Avoiding Overly Complex Selectors: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Avoiding Overly Complex Selectors */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Avoiding Overly Complex Selectors با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1400,
        "Reusable CSS Components",
        "در این درس «Reusable CSS Components» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Reusable CSS Components: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Reusable CSS Components: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Reusable CSS Components */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Reusable CSS Components با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

    add(1401,
        "Scalable CSS Best Practices",
        "در این درس «Scalable CSS Best Practices» را بررسی می‌کنیم. معماری و نگهداری‌پذیری CSS با سازمان‌دهی فایل‌ها، نام‌گذاری روشن و راهبرد مدیریت آبشار حفظ می‌شود.",
        ["Scalable CSS Best Practices: روش‌هایی مانند BEM، OOCSS، SMACSS، Atomic CSS و utility-first برای مقیاس‌پذیری و کاهش تعارض قواعد طراحی شده‌اند.", "Scalable CSS Best Practices: layers، مدیریت specificity، پرهیز از !important و جدا کردن استایل‌های پایه، چیدمان، کامپوننت و ابزار به نگهداری کمک می‌کنند.", "کاربرد عملی: برای پروژه‌های بزرگ از design tokenها، ساختار پوشه‌ای روشن، کامپوننت‌های مستقل و نام‌گذاری یکنواخت استفاده کنید."],
        "/* Scalable CSS Best Practices */\n:root {\n  --space-1: 0.5rem;\n  --space-2: 1rem;\n}\n.card {\n  padding: var(--space-2);\n}\n@layer utilities {\n  .hidden {\n    display: none !important;\n  }\n}",
        "نتیجه: Scalable CSS Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "قواعد معماری را بیش از حد پیچیده نکنید؛ ساده‌ترین ساختار سازگار با اندازهٔ پروژه و تیم بهترین انتخاب است.",
        "css");

})();
