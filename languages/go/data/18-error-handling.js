(function () {
    const add = goGroup("Go Error Handling");

    add(425, "Go Error Handling", "در این درس «Go Error Handling» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Go Error Handling: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Go Error Handling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Go Error Handling\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(426, "The error Type", "در این درس «The error Type» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["The error Type: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «The error Type» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// The error Type\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(427, "Returning Errors", "در این درس «Returning Errors» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Returning Errors: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Returning Errors» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Returning Errors\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(428, "Checking Errors", "در این درس «Checking Errors» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Checking Errors: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Checking Errors» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Checking Errors\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(429, "Error Values", "در این درس «Error Values» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Error Values: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Error Values» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Error Values\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\ntype ValidationError struct { Field string }\nfunc (e ValidationError) Error() string { return \"invalid \" + e.Field }\n\nfunc main() {\n    var err error = ValidationError{Field: \"email\"}\n    var v ValidationError\n    fmt.Println(errors.As(err, &v), v.Field)\n}",
        "true email",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(430, "Creating Errors", "در این درس «Creating Errors» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Creating Errors: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Creating Errors» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Creating Errors\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(431, "errors.New", "در این درس «errors.New» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["errors.New: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «errors.New» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// errors.New\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(432, "fmt.Errorf", "در این درس «fmt.Errorf» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["fmt.Errorf: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «fmt.Errorf» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// fmt.Errorf\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(433, "Error Wrapping", "در این درس «Error Wrapping» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Error Wrapping: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Error Wrapping» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Error Wrapping\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find() error {\n    return fmt.Errorf(\"load user: %w\", ErrNotFound)\n}\n\nfunc main() {\n    err := find()\n    fmt.Println(errors.Is(err, ErrNotFound))\n    fmt.Println(errors.Unwrap(err) == ErrNotFound)\n}",
        "true true",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(434, "Error Unwrapping", "در این درس «Error Unwrapping» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Error Unwrapping: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Error Unwrapping» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Error Unwrapping\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find() error {\n    return fmt.Errorf(\"load user: %w\", ErrNotFound)\n}\n\nfunc main() {\n    err := find()\n    fmt.Println(errors.Is(err, ErrNotFound))\n    fmt.Println(errors.Unwrap(err) == ErrNotFound)\n}",
        "true true",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(435, "errors.Is", "در این درس «errors.Is» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["errors.Is: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «errors.Is» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// errors.Is\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find() error {\n    return fmt.Errorf(\"load user: %w\", ErrNotFound)\n}\n\nfunc main() {\n    err := find()\n    fmt.Println(errors.Is(err, ErrNotFound))\n    fmt.Println(errors.Unwrap(err) == ErrNotFound)\n}",
        "true true",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(436, "errors.As", "در این درس «errors.As» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["errors.As: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «errors.As» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// errors.As\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find() error {\n    return fmt.Errorf(\"load user: %w\", ErrNotFound)\n}\n\nfunc main() {\n    err := find()\n    fmt.Println(errors.Is(err, ErrNotFound))\n    fmt.Println(errors.Unwrap(err) == ErrNotFound)\n}",
        "true true",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(437, "errors.Unwrap", "در این درس «errors.Unwrap» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["errors.Unwrap: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «errors.Unwrap» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// errors.Unwrap\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find() error {\n    return fmt.Errorf(\"load user: %w\", ErrNotFound)\n}\n\nfunc main() {\n    err := find()\n    fmt.Println(errors.Is(err, ErrNotFound))\n    fmt.Println(errors.Unwrap(err) == ErrNotFound)\n}",
        "true true",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(438, "Custom Error Types", "در این درس «Custom Error Types» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Custom Error Types: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Custom Error Types» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Custom Error Types\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\ntype ValidationError struct { Field string }\nfunc (e ValidationError) Error() string { return \"invalid \" + e.Field }\n\nfunc main() {\n    var err error = ValidationError{Field: \"email\"}\n    var v ValidationError\n    fmt.Println(errors.As(err, &v), v.Field)\n}",
        "true email",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(439, "Error Interfaces", "در این درس «Error Interfaces» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Error Interfaces: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Error Interfaces» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Error Interfaces\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\ntype ValidationError struct { Field string }\nfunc (e ValidationError) Error() string { return \"invalid \" + e.Field }\n\nfunc main() {\n    var err error = ValidationError{Field: \"email\"}\n    var v ValidationError\n    fmt.Println(errors.As(err, &v), v.Field)\n}",
        "true email",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(440, "Sentinel Errors", "در این درس «Sentinel Errors» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Sentinel Errors: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Sentinel Errors» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Sentinel Errors\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nvar ErrNotFound = errors.New(\"not found\")\n\nfunc find() error {\n    return fmt.Errorf(\"load user: %w\", ErrNotFound)\n}\n\nfunc main() {\n    err := find()\n    fmt.Println(errors.Is(err, ErrNotFound))\n    fmt.Println(errors.Unwrap(err) == ErrNotFound)\n}",
        "true true",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(441, "Multiple Error Handling", "در این درس «Multiple Error Handling» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Multiple Error Handling: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Multiple Error Handling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Multiple Error Handling\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(442, "Panic", "در این درس «Panic» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Panic: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Panic» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Panic\npackage main\n\nimport \"fmt\"\n\nfunc safe() (result string) {\n    defer func() {\n        if r := recover(); r != nil {\n            result = fmt.Sprint(\"recovered:\", r)\n        }\n    }()\n    panic(\"boom\")\n}\n\nfunc main() {\n    fmt.Println(safe())\n}",
        "recovered: boom",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(443, "Recover", "در این درس «Recover» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Recover: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Recover» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Recover\npackage main\n\nimport \"fmt\"\n\nfunc safe() (result string) {\n    defer func() {\n        if r := recover(); r != nil {\n            result = fmt.Sprint(\"recovered:\", r)\n        }\n    }()\n    panic(\"boom\")\n}\n\nfunc main() {\n    fmt.Println(safe())\n}",
        "recovered: boom",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(444, "Panic and Recover", "در این درس «Panic and Recover» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Panic and Recover: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Panic and Recover» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Panic and Recover\npackage main\n\nimport \"fmt\"\n\nfunc safe() (result string) {\n    defer func() {\n        if r := recover(); r != nil {\n            result = fmt.Sprint(\"recovered:\", r)\n        }\n    }()\n    panic(\"boom\")\n}\n\nfunc main() {\n    fmt.Println(safe())\n}",
        "recovered: boom",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(445, "Deferred Error Handling", "در این درس «Deferred Error Handling» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Deferred Error Handling: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Deferred Error Handling» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Deferred Error Handling\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

    add(446, "Error Handling Best Practices", "در این درس «Error Handling Best Practices» را در Go بررسی می‌کنیم. این بخش error را به‌عنوان مقدار، ساخت و wrapping خطا، errors.Is/As/Unwrap، panic و recover را پوشش می‌دهد.",
        ["Error Handling Best Practices: در Go خطا با مقدار error برگردانده می‌شود؛ آن را بررسی کنید و با %w زمینه را حفظ کنید.","مثال «Error Handling Best Practices» را اجرا کنید، خروجی را پیش‌بینی و سپس کد را تغییر دهید.","برای خطاهای قابل انتظار از error و برای وضعیت‌های غیرقابل ادامه از panic/recover استفاده کنید."],
        "// Error Handling Best Practices\npackage main\n\nimport (\n    \"errors\"\n    \"fmt\"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New(\"division by zero\")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    n, err := divide(10, 2)\n    if err != nil {\n        fmt.Println(\"error:\", err)\n        return\n    }\n    fmt.Println(n)\n}",
        "5",
        "خطا را هرگز نادیده نگیرید و پیام خطا را بدون افشای اطلاعات حساس و با زمینهٔ کافی بنویسید.");

})();
