(function () {
    const add = rustGroup("Rust Macros");

    add(1087, "Rust Macros", "Rust Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Rust Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Rust Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Rust Macros\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1088, "What is a Macro?", "What is a Macro? یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["What is a Macro?: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در What is a Macro? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// What is a Macro?\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1089, "Declarative Macros", "Declarative Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Declarative Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Declarative Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Declarative Macros\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1090, "macro_rules!", "macro_rules! یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["macro_rules!: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در macro_rules! با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// macro_rules!\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1091, "Macro Rules", "Macro Rules یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Rules: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Rules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Rules\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1092, "Macro Patterns", "Macro Patterns یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Patterns: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Patterns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Patterns\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1093, "Macro Repetition", "Macro Repetition یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Repetition: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Repetition با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Repetition\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1094, "Macro Expansion", "Macro Expansion یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Expansion: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Expansion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Expansion\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1095, "Macro Hygiene", "Macro Hygiene یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Hygiene: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Hygiene با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Hygiene\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1096, "Macro Scope", "Macro Scope یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Scope: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Scope\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1097, "Exporting Macros", "Exporting Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Exporting Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Exporting Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Exporting Macros\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1098, "Importing Macros", "Importing Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Importing Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Importing Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Importing Macros\n#[macro_export]\nmacro_rules! sum_all {\n    ($($x:expr),* $(,)?) => {{\n        let mut total = 0;\n        $(total += $x;)*\n        total\n    }};\n}\n\nfn main() {\n    println!(\"{}\", sum_all!(1, 2, 3, 4));\n}",
        "10",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1099, "Procedural Macros", "Procedural Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Procedural Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Procedural Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Procedural Macros\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1100, "Derive Macros", "Derive Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Derive Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Derive Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Derive Macros\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1101, "Attribute-like Macros", "Attribute-like Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Attribute-like Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Attribute-like Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Attribute-like Macros\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1102, "Function-like Macros", "Function-like Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Function-like Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Function-like Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Function-like Macros\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1103, "TokenStream", "TokenStream یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["TokenStream: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در TokenStream با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// TokenStream\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1104, "Token Trees", "Token Trees یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Token Trees: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Token Trees با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Token Trees\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1105, "Macro Crates", "Macro Crates یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Crates: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Crates با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Crates\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1106, "Writing Custom Macros", "Writing Custom Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Writing Custom Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Writing Custom Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Writing Custom Macros\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1107, "Debugging Macros", "Debugging Macros یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Debugging Macros: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Debugging Macros با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Debugging Macros\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

    add(1108, "Macro Best Practices", "Macro Best Practices یکی از درس‌های دورهٔ Rust است. این بخش ماکروهای اعلانی با macro_rules!، الگوها، تکرار و hygiene و ماکروهای رویه‌ای derive، attribute و function-like را توضیح می‌دهد.",
        ["Macro Best Practices: macro_rules! با تطبیق الگو و قطعه‌های $x:expr کد را در زمان کامپایل باز می‌کند و می‌تواند تکرار $(...),* داشته باشد.","در Macro Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ماکروهای رویه‌ای در crate جدا با proc-macro = true ساخته می‌شوند و TokenStream را پردازش می‌کنند."],
        "// Macro Best Practices\n// در crate جدا:\n// #[proc_macro_derive(Hello)]\n// pub fn hello(input: TokenStream) -> TokenStream { input }\n// cargo expand برای دیدن خروجی ماکرو\nfn main() {\n    println!(\"proc-macro crates expose derive, attribute and function-like macros\");\n}",
        "proc-macro crates expose derive, attribute and function-like macros",
        "ماکرو را وقتی به کار ببرید که تابع یا generic کافی نیست؛ برای API عمومی، macro_rules! ساده و مستند را ترجیح دهید.");

})();
