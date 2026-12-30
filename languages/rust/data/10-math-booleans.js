(function () {
    const add = rustGroup("Rust Math and Booleans");

    add(223, "Rust Math", "Rust Math یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Rust Math: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Rust Math با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Rust Math\nfn main() {\n    let ints = 7 / 2;\n    let floats = 7.0 / 2.0;\n    println!(\"{} {}\", ints, floats);\n}",
        "3 3.5",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(224, "Mathematical Expressions", "Mathematical Expressions یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Mathematical Expressions: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Mathematical Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Mathematical Expressions\nfn main() {\n    let ints = 7 / 2;\n    let floats = 7.0 / 2.0;\n    println!(\"{} {}\", ints, floats);\n}",
        "3 3.5",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(225, "Integer Arithmetic", "Integer Arithmetic یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Integer Arithmetic: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Integer Arithmetic با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Integer Arithmetic\nfn main() {\n    let ints = 7 / 2;\n    let floats = 7.0 / 2.0;\n    println!(\"{} {}\", ints, floats);\n}",
        "3 3.5",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(226, "Floating-Point Arithmetic", "Floating-Point Arithmetic یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Floating-Point Arithmetic: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Floating-Point Arithmetic با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Floating-Point Arithmetic\nfn main() {\n    let ints = 7 / 2;\n    let floats = 7.0 / 2.0;\n    println!(\"{} {}\", ints, floats);\n}",
        "3 3.5",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(227, "Mathematical Functions", "Mathematical Functions یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Mathematical Functions: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Mathematical Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Mathematical Functions\nfn main() {\n    let x = -4.5_f64;\n    println!(\"{} {} {} {}\", x.abs(), 5.2_f64.floor(), 5.2_f64.ceil(), 5.2_f64.round());\n    println!(\"{} {}\", 2_i32.max(7), 2_i32.pow(3));\n}",
        "4.5 5 6 5\n7 8",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(228, "Absolute Value", "Absolute Value یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Absolute Value: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Absolute Value با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Absolute Value\nfn main() {\n    let x = -4.5_f64;\n    println!(\"{} {} {} {}\", x.abs(), 5.2_f64.floor(), 5.2_f64.ceil(), 5.2_f64.round());\n    println!(\"{} {}\", 2_i32.max(7), 2_i32.pow(3));\n}",
        "4.5 5 6 5\n7 8",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(229, "Minimum and Maximum", "Minimum and Maximum یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Minimum and Maximum: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Minimum and Maximum با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Minimum and Maximum\nfn main() {\n    let x = -4.5_f64;\n    println!(\"{} {} {} {}\", x.abs(), 5.2_f64.floor(), 5.2_f64.ceil(), 5.2_f64.round());\n    println!(\"{} {}\", 2_i32.max(7), 2_i32.pow(3));\n}",
        "4.5 5 6 5\n7 8",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(230, "Rounding", "Rounding یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Rounding: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Rounding با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Rounding\nfn main() {\n    let x = -4.5_f64;\n    println!(\"{} {} {} {}\", x.abs(), 5.2_f64.floor(), 5.2_f64.ceil(), 5.2_f64.round());\n    println!(\"{} {}\", 2_i32.max(7), 2_i32.pow(3));\n}",
        "4.5 5 6 5\n7 8",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(231, "Floor and Ceiling", "Floor and Ceiling یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Floor and Ceiling: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Floor and Ceiling با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Floor and Ceiling\nfn main() {\n    let x = -4.5_f64;\n    println!(\"{} {} {} {}\", x.abs(), 5.2_f64.floor(), 5.2_f64.ceil(), 5.2_f64.round());\n    println!(\"{} {}\", 2_i32.max(7), 2_i32.pow(3));\n}",
        "4.5 5 6 5\n7 8",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(232, "Power Functions", "Power Functions یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Power Functions: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Power Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Power Functions\nfn main() {\n    let x = -4.5_f64;\n    println!(\"{} {} {} {}\", x.abs(), 5.2_f64.floor(), 5.2_f64.ceil(), 5.2_f64.round());\n    println!(\"{} {}\", 2_i32.max(7), 2_i32.pow(3));\n}",
        "4.5 5 6 5\n7 8",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(233, "Square Root", "Square Root یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Square Root: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Square Root با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Square Root\nuse std::f64::consts::PI;\n\nfn main() {\n    println!(\"{:.2} {:.2}\", 16.0_f64.sqrt(), PI);\n}",
        "4.00 3.14",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(234, "Trigonometric Functions", "Trigonometric Functions یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Trigonometric Functions: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Trigonometric Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Trigonometric Functions\nuse std::f64::consts::PI;\n\nfn main() {\n    println!(\"{:.2} {:.2}\", 16.0_f64.sqrt(), PI);\n}",
        "4.00 3.14",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(235, "Constants in Mathematics", "Constants in Mathematics یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Constants in Mathematics: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Constants in Mathematics با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Constants in Mathematics\nuse std::f64::consts::PI;\n\nfn main() {\n    println!(\"{:.2} {:.2}\", 16.0_f64.sqrt(), PI);\n}",
        "4.00 3.14",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(236, "Rust Booleans", "Rust Booleans یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Rust Booleans: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Rust Booleans با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Rust Booleans\nfn main() {\n    let t = true;\n    let f = false;\n    let short = f && { println!(\"not printed\"); true };\n    println!(\"{} {} {}\", t, f, short);\n}",
        "true false false",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(237, "Boolean Values", "Boolean Values یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Boolean Values: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Boolean Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Boolean Values\nfn main() {\n    let t = true;\n    let f = false;\n    let short = f && { println!(\"not printed\"); true };\n    println!(\"{} {} {}\", t, f, short);\n}",
        "true false false",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(238, "Boolean Expressions", "Boolean Expressions یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Boolean Expressions: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Boolean Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Boolean Expressions\nfn main() {\n    let t = true;\n    let f = false;\n    let short = f && { println!(\"not printed\"); true };\n    println!(\"{} {} {}\", t, f, short);\n}",
        "true false false",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(239, "Boolean Variables", "Boolean Variables یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Boolean Variables: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Boolean Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Boolean Variables\nfn main() {\n    let t = true;\n    let f = false;\n    let short = f && { println!(\"not printed\"); true };\n    println!(\"{} {} {}\", t, f, short);\n}",
        "true false false",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(240, "Boolean Comparisons", "Boolean Comparisons یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Boolean Comparisons: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Boolean Comparisons با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Boolean Comparisons\nfn main() {\n    let t = true;\n    let f = false;\n    let short = f && { println!(\"not printed\"); true };\n    println!(\"{} {} {}\", t, f, short);\n}",
        "true false false",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(241, "Boolean Logic", "Boolean Logic یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Boolean Logic: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Boolean Logic با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Boolean Logic\nfn main() {\n    let t = true;\n    let f = false;\n    let short = f && { println!(\"not printed\"); true };\n    println!(\"{} {} {}\", t, f, short);\n}",
        "true false false",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(242, "Short-Circuit Evaluation", "Short-Circuit Evaluation یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Short-Circuit Evaluation: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Short-Circuit Evaluation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Short-Circuit Evaluation\nfn main() {\n    let t = true;\n    let f = false;\n    let short = f && { println!(\"not printed\"); true };\n    println!(\"{} {} {}\", t, f, short);\n}",
        "true false false",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

    add(243, "Boolean Conversion", "Boolean Conversion یکی از درس‌های دورهٔ Rust است. این بخش محاسبات عددی، توابع ریاضی f64 و منطق بولی همراه با short-circuit را پوشش می‌دهد.",
        ["Boolean Conversion: متدهای ریاضی مانند abs، floor، ceil، round، pow و sqrt روی نوع‌های عددی در دسترس‌اند.","در Boolean Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","عملگرهای && و || ارزیابی کوتاه‌مدار دارند و از اجرای غیرضروری سمت راست جلوگیری می‌کنند."],
        "// Boolean Conversion\nfn main() {\n    let n = 1;\n    let flag = n != 0;\n    println!(\"{} {}\", flag, flag as i32);\n}",
        "true 1",
        "برای توابع ریاضی به ماژول std::f64::consts و متدهای f64 توجه کنید؛ نوع را صریح انتخاب کنید.");

})();
