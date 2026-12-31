(function () {
    const add = cssGroup("29. CSS Grid Layout");

    add(745,
        "Introduction to CSS Grid",
        "در این درس «Introduction to CSS Grid» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Introduction to CSS Grid: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Introduction to CSS Grid: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Introduction to CSS Grid */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(746,
        "Grid Layout Model",
        "در این درس «Grid Layout Model» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Layout Model: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Layout Model: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Layout Model */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(747,
        "Grid Containers",
        "در این درس «Grid Containers» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Containers: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Containers: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Containers */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(748,
        "Grid Items",
        "در این درس «Grid Items» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Items: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Items: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Items */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(749,
        "display: grid",
        "در این درس «display: grid» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["display: grid: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "display: grid: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".box {\n  display: grid;\n}",
        "نتیجه: اعلان display: grid اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(750,
        "display: inline-grid",
        "در این درس «display: inline-grid» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["display: inline-grid: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "display: inline-grid: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".box {\n  display: inline-grid;\n}",
        "نتیجه: اعلان display: inline-grid اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(751,
        "Grid Tracks",
        "در این درس «Grid Tracks» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Tracks: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Tracks: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Tracks */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: Grid Tracks با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(752,
        "Grid Lines",
        "در این درس «Grid Lines» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Lines: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Lines: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Lines */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: Grid Lines با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(753,
        "Grid Cells",
        "در این درس «Grid Cells» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Cells: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Cells: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Cells */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: Grid Cells با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(754,
        "Grid Areas",
        "در این درس «Grid Areas» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Areas: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Areas: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Areas */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: Grid Areas با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(755,
        "grid-template-columns",
        "در این درس «grid-template-columns» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-template-columns: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-template-columns: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}",
        "نتیجه: ویژگی grid-template-columns روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(756,
        "grid-template-rows",
        "در این درس «grid-template-rows» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-template-rows: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-template-rows: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-template-rows: auto 1fr auto;\n}",
        "نتیجه: ویژگی grid-template-rows روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(757,
        "grid-template-areas",
        "در این درس «grid-template-areas» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-template-areas: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-template-areas: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-template-areas: \"header header\" \"sidebar main\";\n}",
        "نتیجه: ویژگی grid-template-areas روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(758,
        "grid-auto-columns",
        "در این درس «grid-auto-columns» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-auto-columns: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-auto-columns: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-auto-columns: minmax(160px, 1fr);\n}",
        "نتیجه: ویژگی grid-auto-columns روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(759,
        "grid-auto-rows",
        "در این درس «grid-auto-rows» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-auto-rows: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-auto-rows: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-auto-rows: minmax(120px, auto);\n}",
        "نتیجه: ویژگی grid-auto-rows روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(760,
        "grid-auto-flow",
        "در این درس «grid-auto-flow» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-auto-flow: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-auto-flow: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-auto-flow: row dense;\n}",
        "نتیجه: ویژگی grid-auto-flow روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(761,
        "grid-column",
        "در این درس «grid-column» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-column: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-column: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-column: 1 / -1;\n}",
        "نتیجه: ویژگی grid-column روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(762,
        "grid-row",
        "در این درس «grid-row» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-row: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-row: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-row: span 2;\n}",
        "نتیجه: ویژگی grid-row روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(763,
        "grid-column-start",
        "در این درس «grid-column-start» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-column-start: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-column-start: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-column-start: 2;\n}",
        "نتیجه: ویژگی grid-column-start روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(764,
        "grid-column-end",
        "در این درس «grid-column-end» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-column-end: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-column-end: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-column-end: 4;\n}",
        "نتیجه: ویژگی grid-column-end روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(765,
        "grid-row-start",
        "در این درس «grid-row-start» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-row-start: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-row-start: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-row-start: 1;\n}",
        "نتیجه: ویژگی grid-row-start روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(766,
        "grid-row-end",
        "در این درس «grid-row-end» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-row-end: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-row-end: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-row-end: 3;\n}",
        "نتیجه: ویژگی grid-row-end روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(767,
        "grid-area",
        "در این درس «grid-area» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["grid-area: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "grid-area: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".item {\n  grid-area: hero;\n}",
        "نتیجه: ویژگی grid-area روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(768,
        "Grid Gaps",
        "در این درس «Grid Gaps» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Gaps: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Gaps: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Gaps */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: Grid Gaps با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(769,
        "row-gap",
        "در این درس «row-gap» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["row-gap: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "row-gap: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #769 row-gap */\n.item {\n  row-gap: 16px;\n}",
        "نتیجه: ویژگی row-gap روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(770,
        "column-gap",
        "در این درس «column-gap» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["column-gap: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "column-gap: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #770 column-gap */\n.item {\n  column-gap: 24px;\n}",
        "نتیجه: ویژگی column-gap روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(771,
        "gap",
        "در این درس «gap» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["gap: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "gap: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #771 gap */\n.item {\n  gap: 16px 24px;\n}",
        "نتیجه: ویژگی gap روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(772,
        "fr Unit",
        "در این درس «fr Unit» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["fr Unit: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "fr Unit: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* fr Unit */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: fr Unit با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(773,
        "repeat()",
        "در این درس «repeat()» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["repeat(): grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "repeat(): توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }",
        "نتیجه: تابع repeat() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(774,
        "minmax()",
        "در این درس «minmax()» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["minmax(): grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "minmax(): توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }",
        "نتیجه: تابع minmax() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(775,
        "min-content",
        "در این درس «min-content» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["min-content: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "min-content: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".box { width: min-content; }",
        "نتیجه: تابع min-content() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(776,
        "max-content",
        "در این درس «max-content» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["max-content: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "max-content: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".box { width: max-content; }",
        "نتیجه: تابع max-content() در CSS مقدار محاسبه‌شده تولید می‌کند.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(777,
        "auto-fit",
        "در این درس «auto-fit» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["auto-fit: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "auto-fit: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* auto-fit */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: auto-fit با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(778,
        "auto-fill",
        "در این درس «auto-fill» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["auto-fill: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "auto-fill: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* auto-fill */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: auto-fill با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(779,
        "Grid Alignment",
        "در این درس «Grid Alignment» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Alignment: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Alignment: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Alignment */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(780,
        "justify-items",
        "در این درس «justify-items» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["justify-items: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "justify-items: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #780 justify-items */\n.box {\n  justify-items: center;\n}",
        "نتیجه: ویژگی justify-items روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(781,
        "align-items",
        "در این درس «align-items» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["align-items: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "align-items: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #781 align-items */\n.box {\n  align-items: center;\n}",
        "نتیجه: ویژگی align-items روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(782,
        "place-items",
        "در این درس «place-items» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["place-items: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "place-items: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #782 place-items */\n.box {\n  place-items: center;\n}",
        "نتیجه: ویژگی place-items روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(783,
        "justify-content",
        "در این درس «justify-content» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["justify-content: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "justify-content: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #783 justify-content */\n.box {\n  justify-content: space-between;\n}",
        "نتیجه: ویژگی justify-content روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(784,
        "align-content",
        "در این درس «align-content» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["align-content: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "align-content: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #784 align-content */\n.box {\n  align-content: space-between;\n}",
        "نتیجه: ویژگی align-content روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(785,
        "place-content",
        "در این درس «place-content» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["place-content: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "place-content: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #785 place-content */\n.box {\n  place-content: center space-between;\n}",
        "نتیجه: ویژگی place-content روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(786,
        "justify-self",
        "در این درس «justify-self» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["justify-self: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "justify-self: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #786 justify-self */\n.box {\n  justify-self: end;\n}",
        "نتیجه: ویژگی justify-self روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(787,
        "align-self",
        "در این درس «align-self» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["align-self: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "align-self: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #787 align-self */\n.box {\n  align-self: flex-end;\n}",
        "نتیجه: ویژگی align-self روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(788,
        "place-self",
        "در این درس «place-self» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["place-self: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "place-self: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Focus: #788 place-self */\n.box {\n  place-self: end center;\n}",
        "نتیجه: ویژگی place-self روی عنصر نمونه اعمال می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(789,
        "Implicit and Explicit Grids",
        "در این درس «Implicit and Explicit Grids» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Implicit and Explicit Grids: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Implicit and Explicit Grids: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Implicit and Explicit Grids */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(790,
        "Grid Auto Placement",
        "در این درس «Grid Auto Placement» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Auto Placement: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Auto Placement: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Auto Placement */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: minmax(120px, auto);\n  gap: 1rem;\n}",
        "نتیجه: Grid Auto Placement با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(791,
        "Named Grid Lines",
        "در این درس «Named Grid Lines» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Named Grid Lines: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Named Grid Lines: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".layout {\n  display: grid;\n  grid-template-columns: [sidebar-start] 16rem [content-start] 1fr [content-end];\n}",
        "نتیجه: Named Grid Lines در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(792,
        "Named Grid Areas",
        "در این درس «Named Grid Areas» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Named Grid Areas: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Named Grid Areas: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".layout {\n  display: grid;\n  grid-template-areas:\n    \"header header\"\n    \"sidebar main\"\n    \"footer footer\";\n}",
        "نتیجه: Named Grid Areas در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(793,
        "Subgrid",
        "در این درس «Subgrid» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Subgrid: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Subgrid: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".parent {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n}\n.child {\n  display: grid;\n  grid-template-columns: subgrid;\n  grid-column: 1 / -1;\n}",
        "نتیجه: Subgrid در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(794,
        "Nested Grids",
        "در این درس «Nested Grids» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Nested Grids: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Nested Grids: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".outer {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n}\n.inner {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 0.5rem;\n}",
        "نتیجه: Nested Grids در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(795,
        "Grid Overlap",
        "در این درس «Grid Overlap» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Overlap: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Overlap: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".stack {\n  display: grid;\n}\n.stack > * {\n  grid-area: 1 / 1;\n}",
        "نتیجه: Grid Overlap در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(796,
        "Grid Stacking",
        "در این درس «Grid Stacking» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Stacking: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Stacking: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".stack {\n  display: grid;\n}\n.stack > * {\n  grid-area: 1 / 1;\n  z-index: 1;\n}",
        "نتیجه: Grid Stacking در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(797,
        "Responsive Grid Layouts",
        "در این درس «Responsive Grid Layouts» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Responsive Grid Layouts: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Responsive Grid Layouts: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Responsive Grid Layouts در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(798,
        "Twelve-Column Grid",
        "در این درس «Twelve-Column Grid» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Twelve-Column Grid: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Twelve-Column Grid: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        ".grid {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}",
        "نتیجه: Twelve-Column Grid در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(799,
        "Grid Layout Patterns",
        "در این درس «Grid Layout Patterns» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Layout Patterns: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Layout Patterns: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Layout Patterns */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

    add(800,
        "Grid Best Practices",
        "در این درس «Grid Best Practices» را بررسی می‌کنیم. CSS Grid مدلی دو‌بعدی برای ساخت شبکه‌های سطری و ستونی با کنترل دقیق روی مسیرها، ناحیه‌ها و آیتم‌ها است.",
        ["Grid Best Practices: grid-template-columns، grid-template-rows و grid-template-areas ساختار شبکه را تعریف می‌کنند و grid-auto-* مسیرهای ضمنی را مدیریت می‌کنند.", "Grid Best Practices: توابع repeat()، minmax()، auto-fit، auto-fill و واحد fr و امکاناتی مانند subgrid و named lines چیدمان را انعطاف‌پذیر می‌کنند.", "کاربرد عملی: برای چیدمان صفحات، کارت‌های واکنش‌گرا، گالری‌ها، داشبوردها و طرح‌های چندستونی از Grid استفاده کنید."],
        "/* Grid Best Practices */\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 1rem;\n}",
        "نتیجه: Grid شبکه‌ای واکنش‌گرا با ستون‌های خودکار می‌سازد.",
        "برای گالری‌های واکنش‌گرا ترکیب repeat(auto-fit, minmax(...)) بسیار مؤثر است و تعداد ستون‌ها را خودکار تنظیم می‌کند.",
        "css");

})();
