(function () {
    const add = cssGroup("35. CSS Website Layout Patterns");

    add(950,
        "Introduction to Website Layout",
        "در این درس «Introduction to Website Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Introduction to Website Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Introduction to Website Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Introduction to Website Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Introduction to Website Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(951,
        "Website Layout Structure",
        "در این درس «Website Layout Structure» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Website Layout Structure: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Website Layout Structure: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Website Layout Structure */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Website Layout Structure با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(952,
        "Header Layout",
        "در این درس «Header Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Header Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Header Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Header Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Header Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(953,
        "Navigation Layout",
        "در این درس «Navigation Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Navigation Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Navigation Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Navigation Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Navigation Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(954,
        "Main Content Layout",
        "در این درس «Main Content Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Main Content Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Main Content Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Main Content Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Main Content Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(955,
        "Sidebar Layout",
        "در این درس «Sidebar Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Sidebar Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Sidebar Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Sidebar Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Sidebar Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(956,
        "Footer Layout",
        "در این درس «Footer Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Footer Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Footer Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Footer Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Footer Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(957,
        "Two-Column Layout",
        "در این درس «Two-Column Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Two-Column Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Two-Column Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Two-Column Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Two-Column Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(958,
        "Three-Column Layout",
        "در این درس «Three-Column Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Three-Column Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Three-Column Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Three-Column Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Three-Column Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(959,
        "Holy Grail Layout",
        "در این درس «Holy Grail Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Holy Grail Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Holy Grail Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Holy Grail Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Holy Grail Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(960,
        "Dashboard Layout",
        "در این درس «Dashboard Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Dashboard Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Dashboard Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        ".dashboard {\n  display: grid;\n  grid-template-columns: 16rem 1fr;\n  grid-template-rows: auto 1fr;\n  min-height: 100vh;\n}",
        "نتیجه: Dashboard Layout در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(961,
        "Magazine Layout",
        "در این درس «Magazine Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Magazine Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Magazine Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        ".magazine {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n  gap: 1.5rem;\n}",
        "نتیجه: Magazine Layout در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(962,
        "Blog Layout",
        "در این درس «Blog Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Blog Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Blog Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        ".blog {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) 18rem;\n  gap: 2rem;\n}",
        "نتیجه: Blog Layout در یک نمونهٔ کوتاه CSS نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(963,
        "Portfolio Layout",
        "در این درس «Portfolio Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Portfolio Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Portfolio Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Portfolio Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Portfolio Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(964,
        "E-Commerce Layout",
        "در این درس «E-Commerce Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["E-Commerce Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "E-Commerce Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* E-Commerce Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: E-Commerce Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(965,
        "Landing Page Layout",
        "در این درس «Landing Page Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Landing Page Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Landing Page Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Landing Page Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Landing Page Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(966,
        "Card-Based Layout",
        "در این درس «Card-Based Layout» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Card-Based Layout: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Card-Based Layout: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Card-Based Layout */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Card-Based Layout با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(967,
        "Responsive Website Layouts",
        "در این درس «Responsive Website Layouts» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Responsive Website Layouts: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Responsive Website Layouts: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Responsive Website Layouts */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Responsive Website Layouts با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(968,
        "Layout with Flexbox",
        "در این درس «Layout with Flexbox» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Layout with Flexbox: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Layout with Flexbox: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Layout with Flexbox */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Layout with Flexbox با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(969,
        "Layout with Grid",
        "در این درس «Layout with Grid» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Layout with Grid: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Layout with Grid: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Layout with Grid */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Layout with Grid با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(970,
        "Combining Flexbox and Grid",
        "در این درس «Combining Flexbox and Grid» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Combining Flexbox and Grid: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Combining Flexbox and Grid: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Combining Flexbox and Grid */\n.page {\n  display: grid;\n  grid-template-areas:\n    \"header header\"\n    \"sidebar main\"\n    \"footer footer\";\n  grid-template-columns: 16rem 1fr;\n  min-height: 100vh;\n}\n.page > header { grid-area: header; }\n.page > nav { grid-area: sidebar; }\n.page > main { grid-area: main; }\n.page > footer { grid-area: footer; }",
        "نتیجه: ساختار صفحه با ناحیه‌های نام‌دار Grid تعریف شده است.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

    add(971,
        "Layout Best Practices",
        "در این درس «Layout Best Practices» را بررسی می‌کنیم. الگوهای چیدمان وب ساختار صفحه‌هایی مانند هدر، ناوبری، محتوا، ستون کناری و فوتر را سازمان‌دهی می‌کنند.",
        ["Layout Best Practices: چیدمان‌های دوستونی، سه‌ستونی، Holy Grail، داشبورد، مجله، وبلاگ و فروشگاه از الگوهای رایج هستند.", "Layout Best Practices: ترکیب Flexbox و Grid همراه با واکنش‌گرایی، ناحیه‌های صفحه را در اندازه‌های مختلف بازچینی می‌کند.", "کاربرد عملی: برای پروژه‌ها ابتدا ساختار کلی صفحه را با Grid یا Flexbox بسازید سپس اجزای درون هر ناحیه را تکمیل کنید."],
        "/* Layout Best Practices */\n.layout {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 1rem;\n}\n.layout > .main {\n  grid-column: span 8;\n}\n.layout > .sidebar {\n  grid-column: span 4;\n}",
        "نتیجه: Layout Best Practices با یک نمونهٔ CSS کوتاه نمایش داده می‌شود.",
        "ساختار صفحه را با HTML معنایی و نقش‌های landmark هماهنگ کنید تا چیدمان بصری و دسترس‌پذیری هر دو درست باشند.",
        "css");

})();
