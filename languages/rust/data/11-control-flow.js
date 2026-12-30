(function () {
    const add = rustGroup("Rust Control Flow");

    add(244, "Rust Control Flow", "Rust Control Flow یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Rust Control Flow: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Rust Control Flow با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Rust Control Flow\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(245, "Rust If Expressions", "Rust If Expressions یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Rust If Expressions: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Rust If Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Rust If Expressions\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(246, "if Statement", "if Statement یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["if Statement: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در if Statement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// if Statement\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(247, "if else Statement", "if else Statement یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["if else Statement: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در if else Statement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// if else Statement\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(248, "else if Statement", "else if Statement یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["else if Statement: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در else if Statement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// else if Statement\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(249, "Nested if Statements", "Nested if Statements یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Nested if Statements: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Nested if Statements با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Nested if Statements\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(250, "Multiple Conditions", "Multiple Conditions یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Multiple Conditions: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Multiple Conditions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Multiple Conditions\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(251, "If Expressions", "If Expressions یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["If Expressions: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در If Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// If Expressions\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(252, "Returning Values from if", "Returning Values from if یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Returning Values from if: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Returning Values from if با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Returning Values from if\nfn main() {\n    let n = 7;\n    let kind = if n % 2 == 0 { \"even\" } else if n > 5 { \"large odd\" } else { \"odd\" };\n    println!(\"{}\", kind);\n}",
        "large odd",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(253, "Rust Match", "Rust Match یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Rust Match: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Rust Match با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Rust Match\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(254, "Match Expressions", "Match Expressions یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Match Expressions: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Match Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Match Expressions\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(255, "Match Arms", "Match Arms یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Match Arms: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Match Arms با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Match Arms\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(256, "Match Patterns", "Match Patterns یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Match Patterns: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Match Patterns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Match Patterns\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(257, "Multiple Match Patterns", "Multiple Match Patterns یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Multiple Match Patterns: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Multiple Match Patterns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Multiple Match Patterns\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(258, "Match Guards", "Match Guards یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Match Guards: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Match Guards با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Match Guards\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(259, "Matching Ranges", "Matching Ranges یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Matching Ranges: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Matching Ranges با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Matching Ranges\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(260, "Matching Enums", "Matching Enums یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Matching Enums: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Matching Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Matching Enums\nenum Shape { Circle(f64), Square(f64) }\nstruct Point { x: i32, y: i32 }\n\nfn main() {\n    let point = Point { x: 0, y: 3 };\n    let desc = match point {\n        Point { x: 0, y } => format!(\"on y-axis at {}\", y),\n        Point { x, y } => format!(\"at {}, {}\", x, y),\n    };\n    let circle = Shape::Circle(2.0);\n    let area = match circle {\n        Shape::Circle(r) => 3.14 * r * r,\n        Shape::Square(s) => s * s,\n    };\n    println!(\"{} {:.2}\", desc, area);\n}",
        "on y-axis at 3 12.56",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(261, "Matching Tuples", "Matching Tuples یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Matching Tuples: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Matching Tuples با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Matching Tuples\nenum Shape { Circle(f64), Square(f64) }\nstruct Point { x: i32, y: i32 }\n\nfn main() {\n    let point = Point { x: 0, y: 3 };\n    let desc = match point {\n        Point { x: 0, y } => format!(\"on y-axis at {}\", y),\n        Point { x, y } => format!(\"at {}, {}\", x, y),\n    };\n    let circle = Shape::Circle(2.0);\n    let area = match circle {\n        Shape::Circle(r) => 3.14 * r * r,\n        Shape::Square(s) => s * s,\n    };\n    println!(\"{} {:.2}\", desc, area);\n}",
        "on y-axis at 3 12.56",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(262, "Matching Structs", "Matching Structs یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Matching Structs: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Matching Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Matching Structs\nenum Shape { Circle(f64), Square(f64) }\nstruct Point { x: i32, y: i32 }\n\nfn main() {\n    let point = Point { x: 0, y: 3 };\n    let desc = match point {\n        Point { x: 0, y } => format!(\"on y-axis at {}\", y),\n        Point { x, y } => format!(\"at {}, {}\", x, y),\n    };\n    let circle = Shape::Circle(2.0);\n    let area = match circle {\n        Shape::Circle(r) => 3.14 * r * r,\n        Shape::Square(s) => s * s,\n    };\n    println!(\"{} {:.2}\", desc, area);\n}",
        "on y-axis at 3 12.56",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(263, "Exhaustive Matching", "Exhaustive Matching یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Exhaustive Matching: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Exhaustive Matching با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Exhaustive Matching\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(264, "Wildcard Pattern", "Wildcard Pattern یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Wildcard Pattern: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Wildcard Pattern با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Wildcard Pattern\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(265, "Catch-All Patterns", "Catch-All Patterns یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Catch-All Patterns: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Catch-All Patterns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Catch-All Patterns\nfn main() {\n    let n = 4;\n    let msg = match n {\n        1..=3 => \"small\",\n        4 | 5 => \"medium\",\n        x if x > 5 => \"large\",\n        _ => \"other\",\n    };\n    println!(\"{}\", msg);\n}",
        "medium",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(266, "Rust if let", "Rust if let یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Rust if let: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Rust if let با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Rust if let\nfn main() {\n    let value: Option<i32> = Some(10);\n    if let Some(n) = value {\n        println!(\"value = {}\", n);\n    } else {\n        println!(\"none\");\n    }\n    let mut stack = vec![1, 2, 3];\n    while let Some(top) = stack.pop() {\n        println!(\"{}\", top);\n    }\n}",
        "value = 10\n3\n2\n1",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(267, "if let Expressions", "if let Expressions یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["if let Expressions: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در if let Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// if let Expressions\nfn main() {\n    let value: Option<i32> = Some(10);\n    if let Some(n) = value {\n        println!(\"value = {}\", n);\n    } else {\n        println!(\"none\");\n    }\n    let mut stack = vec![1, 2, 3];\n    while let Some(top) = stack.pop() {\n        println!(\"{}\", top);\n    }\n}",
        "value = 10\n3\n2\n1",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(268, "if let with else", "if let with else یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["if let with else: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در if let with else با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// if let with else\nfn main() {\n    let value: Option<i32> = Some(10);\n    if let Some(n) = value {\n        println!(\"value = {}\", n);\n    } else {\n        println!(\"none\");\n    }\n    let mut stack = vec![1, 2, 3];\n    while let Some(top) = stack.pop() {\n        println!(\"{}\", top);\n    }\n}",
        "value = 10\n3\n2\n1",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(269, "if let with else if", "if let with else if یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["if let with else if: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در if let with else if با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// if let with else if\nfn main() {\n    let value: Option<i32> = Some(10);\n    if let Some(n) = value {\n        println!(\"value = {}\", n);\n    } else {\n        println!(\"none\");\n    }\n    let mut stack = vec![1, 2, 3];\n    while let Some(top) = stack.pop() {\n        println!(\"{}\", top);\n    }\n}",
        "value = 10\n3\n2\n1",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(270, "let else", "let else یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["let else: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در let else با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// let else\nfn main() {\n    let value: Option<i32> = Some(5);\n    let Some(n) = value else {\n        println!(\"none\");\n        return;\n    };\n    println!(\"n = {}\", n);\n}",
        "n = 5",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(271, "Rust while let", "Rust while let یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Rust while let: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Rust while let با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Rust while let\nfn main() {\n    let value: Option<i32> = Some(10);\n    if let Some(n) = value {\n        println!(\"value = {}\", n);\n    } else {\n        println!(\"none\");\n    }\n    let mut stack = vec![1, 2, 3];\n    while let Some(top) = stack.pop() {\n        println!(\"{}\", top);\n    }\n}",
        "value = 10\n3\n2\n1",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

    add(272, "Pattern Matching in Conditions", "Pattern Matching in Conditions یکی از درس‌های دورهٔ Rust است. این بخش if، match، الگوها و شکل‌های if let و while let را برای تصمیم‌گیری و تطبیق الگو توضیح می‌دهد.",
        ["Pattern Matching in Conditions: if در Rust یک عبارت است و می‌تواند مقدار برگرداند؛ همهٔ شاخه‌ها باید نوع یکسان داشته باشند.","در Pattern Matching in Conditions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","match باید جامع باشد و با الگوها، guardها، بازه‌ها و _ همهٔ حالت‌ها را پوشش می‌دهد."],
        "// Pattern Matching in Conditions\nfn main() {\n    let value: Option<i32> = Some(10);\n    if let Some(n) = value {\n        println!(\"value = {}\", n);\n    } else {\n        println!(\"none\");\n    }\n    let mut stack = vec![1, 2, 3];\n    while let Some(top) = stack.pop() {\n        println!(\"{}\", top);\n    }\n}",
        "value = 10\n3\n2\n1",
        "برای enumها و حالت‌های چندگانه match را ترجیح دهید و از if let برای یک الگوی ساده استفاده کنید.");

})();
