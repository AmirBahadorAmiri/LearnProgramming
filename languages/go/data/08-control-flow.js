(function () {
    const add = goGroup("Go Control Flow");

    add(195, "Go Conditions", "در این درس «Go Conditions» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Go Conditions: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Go Conditions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Go Conditions\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    if n := 7; n%2 == 0 {\n        fmt.Println(\"even\")\n    } else if n > 5 {\n        fmt.Println(\"odd and large\")\n    } else {\n        fmt.Println(\"odd and small\")\n    }\n}",
        "odd and large",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(196, "if Statement", "در این درس «if Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["if Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «if Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// if Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    if n := 7; n%2 == 0 {\n        fmt.Println(\"even\")\n    } else if n > 5 {\n        fmt.Println(\"odd and large\")\n    } else {\n        fmt.Println(\"odd and small\")\n    }\n}",
        "odd and large",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(197, "if...else Statement", "در این درس «if...else Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["if...else Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «if...else Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// if...else Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    if n := 7; n%2 == 0 {\n        fmt.Println(\"even\")\n    } else if n > 5 {\n        fmt.Println(\"odd and large\")\n    } else {\n        fmt.Println(\"odd and small\")\n    }\n}",
        "odd and large",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(198, "else if Statement", "در این درس «else if Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["else if Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «else if Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// else if Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    if n := 7; n%2 == 0 {\n        fmt.Println(\"even\")\n    } else if n > 5 {\n        fmt.Println(\"odd and large\")\n    } else {\n        fmt.Println(\"odd and small\")\n    }\n}",
        "odd and large",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(199, "Nested if", "در این درس «Nested if» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Nested if: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Nested if» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Nested if\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    if n := 7; n%2 == 0 {\n        fmt.Println(\"even\")\n    } else if n > 5 {\n        fmt.Println(\"odd and large\")\n    } else {\n        fmt.Println(\"odd and small\")\n    }\n}",
        "odd and large",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(200, "if with Initialization Statement", "در این درس «if with Initialization Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["if with Initialization Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «if with Initialization Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// if with Initialization Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    if n := 7; n%2 == 0 {\n        fmt.Println(\"even\")\n    } else if n > 5 {\n        fmt.Println(\"odd and large\")\n    } else {\n        fmt.Println(\"odd and small\")\n    }\n}",
        "odd and large",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(201, "Go Switch", "در این درس «Go Switch» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Go Switch: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Go Switch» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Go Switch\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 2\n    switch x {\n    case 1, 2:\n        fmt.Println(\"small\")\n    default:\n        fmt.Println(\"other\")\n    }\n}",
        "small",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(202, "Expression Switch", "در این درس «Expression Switch» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Expression Switch: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Expression Switch» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Expression Switch\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 2\n    switch x {\n    case 1, 2:\n        fmt.Println(\"small\")\n    default:\n        fmt.Println(\"other\")\n    }\n}",
        "small",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(203, "Single-Case Switch", "در این درس «Single-Case Switch» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Single-Case Switch: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Single-Case Switch» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Single-Case Switch\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 2\n    switch x {\n    case 1, 2:\n        fmt.Println(\"small\")\n    default:\n        fmt.Println(\"other\")\n    }\n}",
        "small",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(204, "Multi-Case Switch", "در این درس «Multi-Case Switch» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Multi-Case Switch: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Multi-Case Switch» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Multi-Case Switch\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 2\n    switch x {\n    case 1, 2:\n        fmt.Println(\"small\")\n    default:\n        fmt.Println(\"other\")\n    }\n}",
        "small",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(205, "Switch without an Expression", "در این درس «Switch without an Expression» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Switch without an Expression: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Switch without an Expression» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Switch without an Expression\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 2\n    switch x {\n    case 1, 2:\n        fmt.Println(\"small\")\n    default:\n        fmt.Println(\"other\")\n    }\n}",
        "small",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(206, "Type Switch", "در این درس «Type Switch» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Type Switch: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Type Switch» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Type Switch\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 2\n    switch x {\n    case 1, 2:\n        fmt.Println(\"small\")\n    default:\n        fmt.Println(\"other\")\n    }\n}",
        "small",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(207, "Fallthrough", "در این درس «Fallthrough» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Fallthrough: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Fallthrough» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Fallthrough\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    x := 2\n    switch x {\n    case 1, 2:\n        fmt.Println(\"small\")\n    default:\n        fmt.Println(\"other\")\n    }\n}",
        "small",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(208, "Go Loops", "در این درس «Go Loops» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Go Loops: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Go Loops» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Go Loops\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    total := 0\n    for i := 1; i <= 4; i++ {\n        total += i\n    }\n    fmt.Println(total)\n}",
        "10",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(209, "for Loop", "در این درس «for Loop» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["for Loop: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «for Loop» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// for Loop\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    total := 0\n    for i := 1; i <= 4; i++ {\n        total += i\n    }\n    fmt.Println(total)\n}",
        "10",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(210, "Traditional for Loop", "در این درس «Traditional for Loop» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Traditional for Loop: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Traditional for Loop» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Traditional for Loop\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    total := 0\n    for i := 1; i <= 4; i++ {\n        total += i\n    }\n    fmt.Println(total)\n}",
        "10",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(211, "Condition-Only for Loop", "در این درس «Condition-Only for Loop» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Condition-Only for Loop: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Condition-Only for Loop» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Condition-Only for Loop\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    total := 0\n    for i := 1; i <= 4; i++ {\n        total += i\n    }\n    fmt.Println(total)\n}",
        "10",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(212, "Infinite for Loop", "در این درس «Infinite for Loop» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Infinite for Loop: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Infinite for Loop» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Infinite for Loop\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    total := 0\n    for i := 1; i <= 4; i++ {\n        total += i\n    }\n    fmt.Println(total)\n}",
        "10",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(213, "for Range", "در این درس «for Range» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["for Range: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «for Range» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// for Range\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    for i, v := range []string{\"a\", \"b\"} {\n        fmt.Println(i, v)\n    }\n    m := map[string]int{\"x\": 1}\n    for k, v := range m {\n        fmt.Println(k, v)\n    }\n}",
        "0 a\n1 b\nx 1",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(214, "Range over Arrays", "در این درس «Range over Arrays» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Range over Arrays: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Range over Arrays» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Range over Arrays\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    for i, v := range []string{\"a\", \"b\"} {\n        fmt.Println(i, v)\n    }\n    m := map[string]int{\"x\": 1}\n    for k, v := range m {\n        fmt.Println(k, v)\n    }\n}",
        "0 a\n1 b\nx 1",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(215, "Range over Slices", "در این درس «Range over Slices» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Range over Slices: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Range over Slices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Range over Slices\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    for i, v := range []string{\"a\", \"b\"} {\n        fmt.Println(i, v)\n    }\n    m := map[string]int{\"x\": 1}\n    for k, v := range m {\n        fmt.Println(k, v)\n    }\n}",
        "0 a\n1 b\nx 1",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(216, "Range over Maps", "در این درس «Range over Maps» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Range over Maps: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Range over Maps» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Range over Maps\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    for i, v := range []string{\"a\", \"b\"} {\n        fmt.Println(i, v)\n    }\n    m := map[string]int{\"x\": 1}\n    for k, v := range m {\n        fmt.Println(k, v)\n    }\n}",
        "0 a\n1 b\nx 1",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(217, "Range over Strings", "در این درس «Range over Strings» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Range over Strings: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Range over Strings» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Range over Strings\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    for i, v := range []string{\"a\", \"b\"} {\n        fmt.Println(i, v)\n    }\n    m := map[string]int{\"x\": 1}\n    for k, v := range m {\n        fmt.Println(k, v)\n    }\n}",
        "0 a\n1 b\nx 1",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(218, "Range over Channels", "در این درس «Range over Channels» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Range over Channels: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Range over Channels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Range over Channels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    for i, v := range []string{\"a\", \"b\"} {\n        fmt.Println(i, v)\n    }\n    m := map[string]int{\"x\": 1}\n    for k, v := range m {\n        fmt.Println(k, v)\n    }\n}",
        "0 a\n1 b\nx 1",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(219, "Break Statement", "در این درس «Break Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Break Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Break Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Break Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\nouter:\n    for i := 0; i < 3; i++ {\n        for j := 0; j < 3; j++ {\n            if j == 1 {\n                continue\n            }\n            if i == 1 {\n                break outer\n            }\n            fmt.Println(i, j)\n        }\n    }\n}",
        "0 0\n0 2",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(220, "Continue Statement", "در این درس «Continue Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Continue Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Continue Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Continue Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\nouter:\n    for i := 0; i < 3; i++ {\n        for j := 0; j < 3; j++ {\n            if j == 1 {\n                continue\n            }\n            if i == 1 {\n                break outer\n            }\n            fmt.Println(i, j)\n        }\n    }\n}",
        "0 0\n0 2",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(221, "Goto Statement", "در این درس «Goto Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Goto Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Goto Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Goto Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\nouter:\n    for i := 0; i < 3; i++ {\n        for j := 0; j < 3; j++ {\n            if j == 1 {\n                continue\n            }\n            if i == 1 {\n                break outer\n            }\n            fmt.Println(i, j)\n        }\n    }\n}",
        "0 0\n0 2",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(222, "Labels", "در این درس «Labels» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Labels: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Labels» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Labels\npackage main\n\nimport \"fmt\"\n\nfunc main() {\nouter:\n    for i := 0; i < 3; i++ {\n        for j := 0; j < 3; j++ {\n            if j == 1 {\n                continue\n            }\n            if i == 1 {\n                break outer\n            }\n            fmt.Println(i, j)\n        }\n    }\n}",
        "0 0\n0 2",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(223, "Defer Statement", "در این درس «Defer Statement» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Defer Statement: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Defer Statement» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Defer Statement\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    defer fmt.Println(\"last\")\n    defer fmt.Println(\"first deferred\")\n    fmt.Println(\"body\")\n}",
        "body\nfirst deferred\nlast",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(224, "Deferred Function Calls", "در این درس «Deferred Function Calls» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Deferred Function Calls: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Deferred Function Calls» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Deferred Function Calls\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    defer fmt.Println(\"last\")\n    defer fmt.Println(\"first deferred\")\n    fmt.Println(\"body\")\n}",
        "body\nfirst deferred\nlast",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

    add(225, "Defer Execution Order", "در این درس «Defer Execution Order» را در Go بررسی می‌کنیم. این بخش شرط‌ها، switch، حلقه‌ها، range، break/continue/goto، label و defer را توضیح می‌دهد.",
        ["Defer Execution Order: بلوک‌های if/for/switch را با دامنهٔ کوتاه و شرط‌های روشن بنویسید.","مثال «Defer Execution Order» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","range روی آرایه، slice، map، رشته و channel رفتار مخصوص خود دارد و defer ترتیب LIFO دارد."],
        "// Defer Execution Order\npackage main\n\nimport \"fmt\"\n\nfunc main() {\n    defer fmt.Println(\"last\")\n    defer fmt.Println(\"first deferred\")\n    fmt.Println(\"body\")\n}",
        "body\nfirst deferred\nlast",
        "در switch نوع، از type switch برای تشخیص نوع پویا استفاده کنید و fallthrough را آگاهانه به کار ببرید.");

})();
