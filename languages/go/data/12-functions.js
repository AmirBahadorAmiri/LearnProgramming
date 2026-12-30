(function () {
    const add = goGroup("Go Functions");

    add(298, "Go Functions", "در این درس «Go Functions» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Go Functions: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Go Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Go Functions\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(299, "Function Declaration", "در این درس «Function Declaration» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Declaration: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Declaration» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Declaration\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(300, "Function Calls", "در این درس «Function Calls» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Calls: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Calls» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Calls\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(301, "Function Parameters", "در این درس «Function Parameters» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Parameters: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Parameters\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(302, "Function Arguments", "در این درس «Function Arguments» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Arguments: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Arguments» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Arguments\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(303, "Multiple Parameters", "در این درس «Multiple Parameters» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Multiple Parameters: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Multiple Parameters» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Multiple Parameters\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(304, "Return Values", "در این درس «Return Values» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Return Values: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Return Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Return Values\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(305, "Multiple Return Values", "در این درس «Multiple Return Values» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Multiple Return Values: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Multiple Return Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Multiple Return Values\npackage main\n\nimport \"fmt\"\n\nfunc divmod(a, b int) (q int, r int) {\n    q = a / b\n    r = a % b\n    return\n}\n\nfunc main() {\n    q, r := divmod(7, 3)\n    fmt.Println(q, r)\n}",
        "2 1",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(306, "Named Return Values", "در این درس «Named Return Values» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Named Return Values: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Named Return Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Named Return Values\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(307, "Naked Returns", "در این درس «Naked Returns» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Naked Returns: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Naked Returns» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Naked Returns\npackage main\n\nimport \"fmt\"\n\nfunc divmod(a, b int) (q int, r int) {\n    q = a / b\n    r = a % b\n    return\n}\n\nfunc main() {\n    q, r := divmod(7, 3)\n    fmt.Println(q, r)\n}",
        "2 1",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(308, "Function Scope", "در این درس «Function Scope» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Scope: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Scope» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Scope\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(309, "Local Functions", "در این درس «Local Functions» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Local Functions: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Local Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Local Functions\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(310, "Function Types", "در این درس «Function Types» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Types: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Types\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(311, "Anonymous Functions", "در این درس «Anonymous Functions» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Anonymous Functions: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Anonymous Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Anonymous Functions\npackage main\n\nimport \"fmt\"\n\nfunc apply(x int, f func(int) int) int {\n    return f(x)\n}\n\nfunc main() {\n    counter := 0\n    inc := func() int {\n        counter++\n        return counter\n    }\n    fmt.Println(apply(5, func(n int) int { return n * 2 }), inc(), inc())\n}",
        "10 1 2",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(312, "Function Literals", "در این درس «Function Literals» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Literals: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Literals» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Literals\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(313, "Closures", "در این درس «Closures» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Closures: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Closures» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Closures\npackage main\n\nimport \"fmt\"\n\nfunc apply(x int, f func(int) int) int {\n    return f(x)\n}\n\nfunc main() {\n    counter := 0\n    inc := func() int {\n        counter++\n        return counter\n    }\n    fmt.Println(apply(5, func(n int) int { return n * 2 }), inc(), inc())\n}",
        "10 1 2",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(314, "Higher-Order Functions", "در این درس «Higher-Order Functions» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Higher-Order Functions: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Higher-Order Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Higher-Order Functions\npackage main\n\nimport \"fmt\"\n\nfunc apply(x int, f func(int) int) int {\n    return f(x)\n}\n\nfunc main() {\n    counter := 0\n    inc := func() int {\n        counter++\n        return counter\n    }\n    fmt.Println(apply(5, func(n int) int { return n * 2 }), inc(), inc())\n}",
        "10 1 2",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(315, "Functions as Values", "در این درس «Functions as Values» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Functions as Values: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Functions as Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Functions as Values\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(316, "Functions as Arguments", "در این درس «Functions as Arguments» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Functions as Arguments: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Functions as Arguments» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Functions as Arguments\npackage main\n\nimport \"fmt\"\n\nfunc apply(x int, f func(int) int) int {\n    return f(x)\n}\n\nfunc main() {\n    counter := 0\n    inc := func() int {\n        counter++\n        return counter\n    }\n    fmt.Println(apply(5, func(n int) int { return n * 2 }), inc(), inc())\n}",
        "10 1 2",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(317, "Functions as Return Values", "در این درس «Functions as Return Values» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Functions as Return Values: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Functions as Return Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Functions as Return Values\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(318, "Variadic Functions", "در این درس «Variadic Functions» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Variadic Functions: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Variadic Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Variadic Functions\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(319, "Recursive Functions", "در این درس «Recursive Functions» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Recursive Functions: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Recursive Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Recursive Functions\npackage main\n\nimport \"fmt\"\n\nfunc fact(n int) int {\n    if n <= 1 {\n        return 1\n    }\n    return n * fact(n-1)\n}\n\nfunc main() {\n    defer fmt.Println(\"done\")\n    fmt.Println(fact(5))\n}",
        "120\ndone",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(320, "Function Composition", "در این درس «Function Composition» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Composition: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Composition» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Composition\npackage main\n\nimport \"fmt\"\n\nfunc fact(n int) int {\n    if n <= 1 {\n        return 1\n    }\n    return n * fact(n-1)\n}\n\nfunc main() {\n    defer fmt.Println(\"done\")\n    fmt.Println(fact(5))\n}",
        "120\ndone",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(321, "Defer in Functions", "در این درس «Defer in Functions» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Defer in Functions: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Defer in Functions» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Defer in Functions\npackage main\n\nimport \"fmt\"\n\nfunc add(a int, b int) int {\n    return a + b\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n}",
        "5",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(322, "Function Documentation", "در این درس «Function Documentation» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Documentation: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Documentation» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Documentation\npackage main\n\nimport \"fmt\"\n\nfunc fact(n int) int {\n    if n <= 1 {\n        return 1\n    }\n    return n * fact(n-1)\n}\n\nfunc main() {\n    defer fmt.Println(\"done\")\n    fmt.Println(fact(5))\n}",
        "120\ndone",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

    add(323, "Function Best Practices", "در این درس «Function Best Practices» را در Go بررسی می‌کنیم. این بخش اعلان و فراخوانی تابع، چند مقدار برگشتی، تابع بی‌نام، closure، تابع متغیر و defer را توضیح می‌دهد.",
        ["Function Best Practices: تابع در Go مقدار درجه‌یک است و می‌تواند به‌عنوان آرگومان یا خروجی تابع استفاده شود.","مثال «Function Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","با نام‌گذاری خروجی‌ها و return برهنه با احتیاط کد را خوانا نگه دارید و از variadic برای آرگومان‌های متغیر استفاده کنید."],
        "// Function Best Practices\npackage main\n\nimport \"fmt\"\n\nfunc fact(n int) int {\n    if n <= 1 {\n        return 1\n    }\n    return n * fact(n-1)\n}\n\nfunc main() {\n    defer fmt.Println(\"done\")\n    fmt.Println(fact(5))\n}",
        "120\ndone",
        "در تابع بازگشتی شرط پایان را اول بنویسید و از closure برای نگه‌داشتن حالت محلی بهره ببرید.");

})();
