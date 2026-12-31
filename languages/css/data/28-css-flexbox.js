(function () {
    const add = cssGroup("28. CSS Flexbox");

    add(711,
        "Introduction to Flexbox",
        "در این درس «Introduction to Flexbox» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Introduction to Flexbox: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Introduction to Flexbox: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Introduction to Flexbox */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(712,
        "Flexbox Layout Model",
        "در این درس «Flexbox Layout Model» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flexbox Layout Model: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flexbox Layout Model: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Flexbox Layout Model */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(713,
        "Flex Containers",
        "در این درس «Flex Containers» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flex Containers: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flex Containers: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Flex Containers */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(714,
        "Flex Items",
        "در این درس «Flex Items» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flex Items: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flex Items: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Flex Items */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(715,
        "display: flex",
        "در این درس «display: flex» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["display: flex: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "display: flex: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Focus: #715 display: flex */\n.box {\n  display: flex;\n}",
        "نتیجه: اعلان display: flex اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(716,
        "display: inline-flex",
        "در این درس «display: inline-flex» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["display: inline-flex: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "display: inline-flex: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".box {\n  display: inline-flex;\n}",
        "نتیجه: اعلان display: inline-flex اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(717,
        "flex-direction",
        "در این درس «flex-direction» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["flex-direction: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "flex-direction: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  flex-direction: row;\n}",
        "نتیجه: ویژگی flex-direction روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(718,
        "flex-wrap",
        "در این درس «flex-wrap» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["flex-wrap: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "flex-wrap: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  flex-wrap: wrap;\n}",
        "نتیجه: ویژگی flex-wrap روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(719,
        "flex-flow",
        "در این درس «flex-flow» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["flex-flow: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "flex-flow: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  flex-flow: row wrap;\n}",
        "نتیجه: ویژگی flex-flow روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(720,
        "justify-content",
        "در این درس «justify-content» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["justify-content: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "justify-content: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Focus: #720 justify-content */\n.box {\n  justify-content: space-between;\n}",
        "نتیجه: ویژگی justify-content روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(721,
        "align-items",
        "در این درس «align-items» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["align-items: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "align-items: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Focus: #721 align-items */\n.box {\n  align-items: center;\n}",
        "نتیجه: ویژگی align-items روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(722,
        "align-content",
        "در این درس «align-content» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["align-content: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "align-content: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Focus: #722 align-content */\n.box {\n  align-content: space-between;\n}",
        "نتیجه: ویژگی align-content روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(723,
        "align-self",
        "در این درس «align-self» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["align-self: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "align-self: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Focus: #723 align-self */\n.box {\n  align-self: flex-end;\n}",
        "نتیجه: ویژگی align-self روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(724,
        "order",
        "در این درس «order» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["order: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "order: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  order: 2;\n}",
        "نتیجه: ویژگی order روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(725,
        "flex-grow",
        "در این درس «flex-grow» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["flex-grow: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "flex-grow: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  flex-grow: 1;\n}",
        "نتیجه: ویژگی flex-grow روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(726,
        "flex-shrink",
        "در این درس «flex-shrink» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["flex-shrink: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "flex-shrink: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  flex-shrink: 0;\n}",
        "نتیجه: ویژگی flex-shrink روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(727,
        "flex-basis",
        "در این درس «flex-basis» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["flex-basis: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "flex-basis: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  flex-basis: 200px;\n}",
        "نتیجه: ویژگی flex-basis روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(728,
        "flex Shorthand",
        "در این درس «flex Shorthand» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["flex Shorthand: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "flex Shorthand: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* flex Shorthand */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(729,
        "row-gap",
        "در این درس «row-gap» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["row-gap: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "row-gap: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  row-gap: 16px;\n}",
        "نتیجه: ویژگی row-gap روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(730,
        "column-gap",
        "در این درس «column-gap» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["column-gap: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "column-gap: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  column-gap: 24px;\n}",
        "نتیجه: ویژگی column-gap روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(731,
        "gap",
        "در این درس «gap» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["gap: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "gap: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".item {\n  gap: 16px 24px;\n}",
        "نتیجه: ویژگی gap روی عنصر نمونه اعمال می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(732,
        "Main Axis",
        "در این درس «Main Axis» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Main Axis: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Main Axis: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Main Axis */\n.flex {\n  display: flex;\n  flex-flow: row wrap;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n}",
        "نتیجه: Main Axis با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(733,
        "Cross Axis",
        "در این درس «Cross Axis» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Cross Axis: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Cross Axis: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Cross Axis */\n.flex {\n  display: flex;\n  flex-flow: row wrap;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n}",
        "نتیجه: Cross Axis با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(734,
        "Flex Lines",
        "در این درس «Flex Lines» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flex Lines: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flex Lines: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Flex Lines */\n.flex {\n  display: flex;\n  flex-flow: row wrap;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n}",
        "نتیجه: Flex Lines با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(735,
        "Free Space Distribution",
        "در این درس «Free Space Distribution» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Free Space Distribution: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Free Space Distribution: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Free Space Distribution */\n.flex {\n  display: flex;\n  flex-flow: row wrap;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n}",
        "نتیجه: Free Space Distribution با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(736,
        "Flexible Lengths",
        "در این درس «Flexible Lengths» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flexible Lengths: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flexible Lengths: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Flexible Lengths */\n.flex {\n  display: flex;\n  flex-flow: row wrap;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n}",
        "نتیجه: Flexible Lengths با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(737,
        "Wrapping and Alignment",
        "در این درس «Wrapping and Alignment» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Wrapping and Alignment: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Wrapping and Alignment: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Wrapping and Alignment */\n.flex {\n  display: flex;\n  flex-flow: row wrap;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 1rem;\n}",
        "نتیجه: Wrapping and Alignment با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(738,
        "Responsive Flexbox",
        "در این درس «Responsive Flexbox» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Responsive Flexbox: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Responsive Flexbox: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.cards > * {\n  flex: 1 1 16rem;\n}",
        "نتیجه: Responsive Flexbox در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(739,
        "Nested Flex Containers",
        "در این درس «Nested Flex Containers» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Nested Flex Containers: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Nested Flex Containers: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Nested Flex Containers */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(740,
        "Flexbox Navigation",
        "در این درس «Flexbox Navigation» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flexbox Navigation: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flexbox Navigation: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".nav {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n}",
        "نتیجه: Flexbox Navigation در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(741,
        "Flexbox Cards",
        "در این درس «Flexbox Cards» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flexbox Cards: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flexbox Cards: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.card {\n  flex: 1 1 16rem;\n}",
        "نتیجه: Flexbox Cards در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(742,
        "Flexbox Centering",
        "در این درس «Flexbox Centering» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flexbox Centering: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flexbox Centering: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        ".center {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 100vh;\n}",
        "نتیجه: Flexbox Centering در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(743,
        "Flexbox Layout Patterns",
        "در این درس «Flexbox Layout Patterns» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flexbox Layout Patterns: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flexbox Layout Patterns: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Flexbox Layout Patterns */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

    add(744,
        "Flexbox Best Practices",
        "در این درس «Flexbox Best Practices» را بررسی می‌کنیم. Flexbox مدلی یک‌بعدی برای توزیع فضا و تراز آیتم‌ها در امتداد یک محور اصلی و محور عمود بر آن است.",
        ["Flexbox Best Practices: flex-direction، flex-wrap و flex-flow جهت و چندخطی بودن، و justify-content و align-* توزیع و تراز را کنترل می‌کنند.", "Flexbox Best Practices: flex-grow، flex-shrink و flex-basis اندازه‌گیری انعطاف‌پذیر آیتم‌ها را تعیین می‌کنند و gap فاصلهٔ میان آن‌ها را می‌سازد.", "کاربرد عملی: برای نوار ناوبری، ردیف کارت‌ها، وسط‌چین کردن محتوا، فرم‌ها و چیدمان‌های واکنش‌گرای یک‌بعدی از Flexbox استفاده کنید."],
        "/* Flexbox Best Practices */\n.flex {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1rem;\n}\n.flex > * {\n  flex: 1 1 14rem;\n}",
        "نتیجه: Flexbox آیتم‌ها را در چند خط می‌چیند و فضا را تقسیم می‌کند.",
        "Flexbox برای چیدمان یک‌بعدی است؛ وقتی به شبکه‌ای از سطرها و ستون‌ها نیاز دارید Grid انتخاب مناسب‌تری است.",
        "css");

})();
