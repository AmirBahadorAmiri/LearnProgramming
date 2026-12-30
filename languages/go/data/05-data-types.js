(function () {
    const add = goGroup("Go Data Types");

    add(88, "Go Data Types", "در این درس «Go Data Types» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Go Data Types: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Go Data Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Go Data Types\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var active bool = true\n    fmt.Println(active, !active)\n}",
        "true false",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(89, "Basic Data Types", "در این درس «Basic Data Types» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Basic Data Types: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Basic Data Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Basic Data Types\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var active bool = true\n    fmt.Println(active, !active)\n}",
        "true false",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(90, "Boolean", "در این درس «Boolean» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Boolean: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Boolean» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Boolean\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var active bool = true\n    fmt.Println(active, !active)\n}",
        "true false",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(91, "Integer", "در این درس «Integer» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Integer: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Integer» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Integer\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(92, "Signed Integers", "در این درس «Signed Integers» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Signed Integers: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Signed Integers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Signed Integers\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(93, "Unsigned Integers", "در این درس «Unsigned Integers» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Unsigned Integers: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Unsigned Integers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Unsigned Integers\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(94, "int", "در این درس «int» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["int: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «int» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// int\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var active bool = true\n    fmt.Println(active, !active)\n}",
        "true false",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(95, "int8", "در این درس «int8» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["int8: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «int8» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// int8\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(96, "int16", "در این درس «int16» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["int16: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «int16» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// int16\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(97, "int32", "در این درس «int32» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["int32: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «int32» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// int32\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(98, "int64", "در این درس «int64» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["int64: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «int64» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// int64\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(99, "uint", "در این درس «uint» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["uint: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «uint» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// uint\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(100, "uint8", "در این درس «uint8» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["uint8: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «uint8» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// uint8\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(101, "uint16", "در این درس «uint16» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["uint16: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «uint16» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// uint16\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(102, "uint32", "در این درس «uint32» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["uint32: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «uint32» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// uint32\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(103, "uint64", "در این درس «uint64» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["uint64: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «uint64» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// uint64\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(104, "uintptr", "در این درس «uintptr» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["uintptr: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «uintptr» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// uintptr\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(105, "byte", "در این درس «byte» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["byte: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «byte» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// byte\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var small int8 = 127\n    var count uint = 42\n    fmt.Println(small, count, 1 << 3)\n}",
        "127 42 8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(106, "rune", "در این درس «rune» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["rune: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «rune» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// rune\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    text := \"Go\"\n    var r rune = 'A'\n    fmt.Println(text, string(r), len(text))\n}",
        "Go A 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(107, "Float", "در این درس «Float» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Float: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Float» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Float\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var f float64 = 3.5\n    var c complex128 = complex(1, 2)\n    fmt.Println(f, real(c), imag(c))\n}",
        "3.5 1 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(108, "float32", "در این درس «float32» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["float32: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «float32» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// float32\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var f float64 = 3.5\n    var c complex128 = complex(1, 2)\n    fmt.Println(f, real(c), imag(c))\n}",
        "3.5 1 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(109, "float64", "در این درس «float64» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["float64: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «float64» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// float64\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var f float64 = 3.5\n    var c complex128 = complex(1, 2)\n    fmt.Println(f, real(c), imag(c))\n}",
        "3.5 1 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(110, "Complex Numbers", "در این درس «Complex Numbers» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Complex Numbers: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Complex Numbers» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Complex Numbers\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var f float64 = 3.5\n    var c complex128 = complex(1, 2)\n    fmt.Println(f, real(c), imag(c))\n}",
        "3.5 1 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(111, "complex64", "در این درس «complex64» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["complex64: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «complex64» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// complex64\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var f float64 = 3.5\n    var c complex128 = complex(1, 2)\n    fmt.Println(f, real(c), imag(c))\n}",
        "3.5 1 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(112, "complex128", "در این درس «complex128» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["complex128: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «complex128» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// complex128\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    var f float64 = 3.5\n    var c complex128 = complex(1, 2)\n    fmt.Println(f, real(c), imag(c))\n}",
        "3.5 1 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(113, "String", "در این درس «String» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["String: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «String» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// String\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    text := \"Go\"\n    var r rune = 'A'\n    fmt.Println(text, string(r), len(text))\n}",
        "Go A 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(114, "Type Inference", "در این درس «Type Inference» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Type Inference: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Type Inference» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Type Inference\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    text := \"Go\"\n    var r rune = 'A'\n    fmt.Println(text, string(r), len(text))\n}",
        "Go A 2",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(115, "Type Conversion", "در این درس «Type Conversion» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Type Conversion: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Type Conversion» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Type Conversion\npackage main\n\nimport \"fmt\"\n\ntype UserID int\ntype Alias = int\n\nfunc main() {\n    var id UserID = 7\n    var a Alias = int(id)\n    fmt.Println(a + 1)\n}",
        "8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(116, "Type Assertions", "در این درس «Type Assertions» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Type Assertions: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Type Assertions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Type Assertions\npackage main\n\nimport \"fmt\"\n\ntype UserID int\ntype Alias = int\n\nfunc main() {\n    var id UserID = 7\n    var a Alias = int(id)\n    fmt.Println(a + 1)\n}",
        "8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(117, "Type Definitions", "در این درس «Type Definitions» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Type Definitions: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Type Definitions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Type Definitions\npackage main\n\nimport \"fmt\"\n\ntype UserID int\ntype Alias = int\n\nfunc main() {\n    var id UserID = 7\n    var a Alias = int(id)\n    fmt.Println(a + 1)\n}",
        "8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(118, "Type Aliases", "در این درس «Type Aliases» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Type Aliases: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Type Aliases» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Type Aliases\npackage main\n\nimport \"fmt\"\n\ntype UserID int\ntype Alias = int\n\nfunc main() {\n    var id UserID = 7\n    var a Alias = int(id)\n    fmt.Println(a + 1)\n}",
        "8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(119, "Type Identity", "در این درس «Type Identity» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Type Identity: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Type Identity» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Type Identity\npackage main\n\nimport \"fmt\"\n\ntype UserID int\ntype Alias = int\n\nfunc main() {\n    var id UserID = 7\n    var a Alias = int(id)\n    fmt.Println(a + 1)\n}",
        "8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(120, "Comparable Types", "در این درس «Comparable Types» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Comparable Types: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Comparable Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Comparable Types\npackage main\n\nimport \"fmt\"\n\ntype UserID int\ntype Alias = int\n\nfunc main() {\n    var id UserID = 7\n    var a Alias = int(id)\n    fmt.Println(a + 1)\n}",
        "8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(121, "Basic Types and Zero Values", "در این درس «Basic Types and Zero Values» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["Basic Types and Zero Values: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «Basic Types and Zero Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// Basic Types and Zero Values\npackage main\n\nimport \"fmt\"\n\ntype UserID int\ntype Alias = int\n\nfunc main() {\n    var id UserID = 7\n    var a Alias = int(id)\n    fmt.Println(a + 1)\n}",
        "8",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(122, "The any Type", "در این درس «The any Type» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["The any Type: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «The any Type» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// The any Type\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    var value any = \"42\"\n    n, err := strconv.Atoi(value.(string))\n    fmt.Println(n, err)\n}",
        "42 <nil>",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

    add(123, "The error Type", "در این درس «The error Type» را در Go بررسی می‌کنیم. این بخش نوع‌های پایه، اعداد صحیح و اعشاری، complex، رشته، rune، byte، any و error را معرفی می‌کند.",
        ["The error Type: نوع مناسب را بر اساس دامنهٔ مقادیر و نیاز به دقت انتخاب کنید و تبدیل‌ها را صریح بنویسید.","مثال «The error Type» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","تفاوت type definition و alias، نوع‌های قابل مقایسه و مقدار صفر هر نوع را بشناسید."],
        "// The error Type\npackage main\n\nimport (\n    \"fmt\"\n    \"strconv\"\n)\n\nfunc main() {\n    var value any = \"42\"\n    n, err := strconv.Atoi(value.(string))\n    fmt.Println(n, err)\n}",
        "42 <nil>",
        "در Go تبدیل ضمنی بین نوع‌های عددی وجود ندارد؛ باید تبدیل صریح انجام دهید.");

})();
