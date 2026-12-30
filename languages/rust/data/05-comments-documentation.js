(function () {
    const add = rustGroup("Rust Comments and Documentation");

    add(82, "Rust Comments", "Rust Comments یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Rust Comments: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Rust Comments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Rust Comments\nfn main() {\n    // single-line comment\n    /* multi-line\n       comment */\n    println!(\"comments are ignored\");\n}",
        "comments are ignored",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(83, "Single-Line Comments", "Single-Line Comments یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Single-Line Comments: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Single-Line Comments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Single-Line Comments\nfn main() {\n    // single-line comment\n    /* multi-line\n       comment */\n    println!(\"comments are ignored\");\n}",
        "comments are ignored",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(84, "Multi-Line Comments", "Multi-Line Comments یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Multi-Line Comments: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Multi-Line Comments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Multi-Line Comments\nfn main() {\n    // single-line comment\n    /* multi-line\n       comment */\n    println!(\"comments are ignored\");\n}",
        "comments are ignored",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(85, "Nested Comments", "Nested Comments یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Nested Comments: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Nested Comments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Nested Comments\nfn main() {\n    // single-line comment\n    /* multi-line\n       comment */\n    println!(\"comments are ignored\");\n}",
        "comments are ignored",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(86, "Documentation Comments", "Documentation Comments یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documentation Comments: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documentation Comments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documentation Comments\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(87, "Line Documentation", "Line Documentation یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Line Documentation: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Line Documentation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Line Documentation\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(88, "Block Documentation", "Block Documentation یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Block Documentation: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Block Documentation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Block Documentation\n/*!\nModule-level documentation block.\n*/\nfn main() {\n    println!(\"rustdoc reads doc comments\");\n}",
        "rustdoc reads doc comments",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(89, "Inner Documentation Comments", "Inner Documentation Comments یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Inner Documentation Comments: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Inner Documentation Comments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Inner Documentation Comments\n/*!\nModule-level documentation block.\n*/\nfn main() {\n    println!(\"rustdoc reads doc comments\");\n}",
        "rustdoc reads doc comments",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(90, "Outer Documentation Comments", "Outer Documentation Comments یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Outer Documentation Comments: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Outer Documentation Comments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Outer Documentation Comments\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(91, "Markdown in Documentation", "Markdown in Documentation یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Markdown in Documentation: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Markdown in Documentation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Markdown in Documentation\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(92, "Documentation Examples", "Documentation Examples یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documentation Examples: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documentation Examples با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documentation Examples\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(93, "Documenting Modules", "Documenting Modules یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documenting Modules: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documenting Modules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documenting Modules\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(94, "Documenting Functions", "Documenting Functions یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documenting Functions: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documenting Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documenting Functions\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(95, "Documenting Structs", "Documenting Structs یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documenting Structs: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documenting Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documenting Structs\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(96, "Documenting Enums", "Documenting Enums یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documenting Enums: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documenting Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documenting Enums\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(97, "rustdoc", "rustdoc یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["rustdoc: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در rustdoc با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// rustdoc\n// cargo doc --open\nfn main() {\n    println!(\"cargo doc builds HTML documentation\");\n}",
        "cargo doc builds HTML documentation",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(98, "Generating Documentation", "Generating Documentation یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Generating Documentation: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Generating Documentation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Generating Documentation\n// cargo doc --open\nfn main() {\n    println!(\"cargo doc builds HTML documentation\");\n}",
        "cargo doc builds HTML documentation",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(99, "Documentation Tests", "Documentation Tests یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documentation Tests: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documentation Tests با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documentation Tests\n// cargo doc --open\nfn main() {\n    println!(\"cargo doc builds HTML documentation\");\n}",
        "cargo doc builds HTML documentation",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

    add(100, "Documentation Attributes", "Documentation Attributes یکی از درس‌های دورهٔ Rust است. این بخش کامنت‌ها، کامنت‌های مستندسازی، قواعد Markdown و ابزار rustdoc را معرفی می‌کند.",
        ["Documentation Attributes: کامنت معمولی با // و /* */ نوشته می‌شود و کامنت مستندسازی با /// یا //! برای rustdoc است.","در Documentation Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustdoc مثال‌های داخل مستندات را به‌عنوان doc test کامپایل و اجرا می‌کند."],
        "// Documentation Attributes\n/// Adds two numbers.\n///\n/// # Examples\n/// ```\n/// assert_eq!(add(2, 3), 5);\n/// ```\npub fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای APIهای عمومی مثال قابل اجرا بنویسید تا هم مستندات بهتر شود و هم تست واقعی داشته باشید.");

})();
