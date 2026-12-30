(function () {
    const add = rustGroup("Rust Type Conversion and Casting");

    add(165, "Rust Type Casting", "Rust Type Casting یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Rust Type Casting: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Rust Type Casting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Rust Type Casting\nfn main() {\n    let a = 10_i32;\n    let b = a as f64 / 4.0;\n    let c = b as i32;\n    println!(\"{} {}\", b, c);\n}",
        "2.5 2",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(166, "as Operator", "as Operator یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["as Operator: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در as Operator با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// as Operator\nfn main() {\n    let a = 10_i32;\n    let b = a as f64 / 4.0;\n    let c = b as i32;\n    println!(\"{} {}\", b, c);\n}",
        "2.5 2",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(167, "Numeric Casting", "Numeric Casting یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Numeric Casting: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Numeric Casting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Numeric Casting\nfn main() {\n    let a = 10_i32;\n    let b = a as f64 / 4.0;\n    let c = b as i32;\n    println!(\"{} {}\", b, c);\n}",
        "2.5 2",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(168, "Integer Conversion", "Integer Conversion یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Integer Conversion: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Integer Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Integer Conversion\nfn main() {\n    let a = 10_i32;\n    let b = a as f64 / 4.0;\n    let c = b as i32;\n    println!(\"{} {}\", b, c);\n}",
        "2.5 2",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(169, "Floating-Point Conversion", "Floating-Point Conversion یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Floating-Point Conversion: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Floating-Point Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Floating-Point Conversion\nfn main() {\n    let a = 10_i32;\n    let b = a as f64 / 4.0;\n    let c = b as i32;\n    println!(\"{} {}\", b, c);\n}",
        "2.5 2",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(170, "Integer to Float", "Integer to Float یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Integer to Float: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Integer to Float با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Integer to Float\nfn main() {\n    let a = 10_i32;\n    let b = a as f64 / 4.0;\n    let c = b as i32;\n    println!(\"{} {}\", b, c);\n}",
        "2.5 2",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(171, "Float to Integer", "Float to Integer یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Float to Integer: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Float to Integer با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Float to Integer\nfn main() {\n    let a = 10_i32;\n    let b = a as f64 / 4.0;\n    let c = b as i32;\n    println!(\"{} {}\", b, c);\n}",
        "2.5 2",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(172, "Character Conversion", "Character Conversion یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Character Conversion: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Character Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Character Conversion\nfn main() {\n    let code = 65u8;\n    let ch = code as char;\n    let back = ch as u8;\n    println!(\"{} {}\", ch, back);\n}",
        "A 65",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(173, "String Conversion", "String Conversion یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["String Conversion: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در String Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// String Conversion\nfn main() {\n    let n: i32 = \"42\".parse().unwrap();\n    let s = n.to_string();\n    println!(\"{} {}\", n + 1, s);\n}",
        "43 42",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(174, "String to Number", "String to Number یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["String to Number: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در String to Number با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// String to Number\nfn main() {\n    let n: i32 = \"42\".parse().unwrap();\n    let s = n.to_string();\n    println!(\"{} {}\", n + 1, s);\n}",
        "43 42",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(175, "Number to String", "Number to String یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Number to String: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Number to String با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Number to String\nfn main() {\n    let n: i32 = \"42\".parse().unwrap();\n    let s = n.to_string();\n    println!(\"{} {}\", n + 1, s);\n}",
        "43 42",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(176, "From Trait", "From Trait یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["From Trait: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در From Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// From Trait\nfn main() {\n    let a: i64 = i64::from(5_i32);\n    let b: i64 = 6_i32.into();\n    println!(\"{} {}\", a, b);\n}",
        "5 6",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(177, "Into Trait", "Into Trait یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Into Trait: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Into Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Into Trait\nfn main() {\n    let a: i64 = i64::from(5_i32);\n    let b: i64 = 6_i32.into();\n    println!(\"{} {}\", a, b);\n}",
        "5 6",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(178, "TryFrom Trait", "TryFrom Trait یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["TryFrom Trait: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در TryFrom Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// TryFrom Trait\nuse std::convert::TryFrom;\n\nfn main() {\n    let small = i8::try_from(300_i32);\n    println!(\"{}\", small.is_err());\n}",
        "true",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(179, "TryInto Trait", "TryInto Trait یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["TryInto Trait: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در TryInto Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// TryInto Trait\nuse std::convert::TryFrom;\n\nfn main() {\n    let small = i8::try_from(300_i32);\n    println!(\"{}\", small.is_err());\n}",
        "true",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(180, "ToString Trait", "ToString Trait یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["ToString Trait: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در ToString Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// ToString Trait\nfn main() {\n    let n: i32 = \"42\".parse().unwrap();\n    let s = n.to_string();\n    println!(\"{} {}\", n + 1, s);\n}",
        "43 42",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(181, "Parse Method", "Parse Method یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Parse Method: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Parse Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Parse Method\nfn main() {\n    let n: i32 = \"42\".parse().unwrap();\n    let s = n.to_string();\n    println!(\"{} {}\", n + 1, s);\n}",
        "43 42",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(182, "Type Conversion Errors", "Type Conversion Errors یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Type Conversion Errors: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Type Conversion Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Type Conversion Errors\nuse std::convert::TryFrom;\n\nfn main() {\n    let small = i8::try_from(300_i32);\n    println!(\"{}\", small.is_err());\n}",
        "true",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(183, "Lossy Conversions", "Lossy Conversions یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Lossy Conversions: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Lossy Conversions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Lossy Conversions\nuse std::convert::TryFrom;\n\nfn main() {\n    let small = i8::try_from(300_i32);\n    println!(\"{}\", small.is_err());\n}",
        "true",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(184, "Safe Type Conversion", "Safe Type Conversion یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Safe Type Conversion: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Safe Type Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Safe Type Conversion\nuse std::convert::TryFrom;\n\nfn main() {\n    let small = i8::try_from(300_i32);\n    println!(\"{}\", small.is_err());\n}",
        "true",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

    add(185, "Custom Type Conversion", "Custom Type Conversion یکی از درس‌های دورهٔ Rust است. این بخش تبدیل نوع با as و traitهای From، Into، TryFrom، TryInto، ToString و parse را پوشش می‌دهد.",
        ["Custom Type Conversion: عملگر as برای تبدیل‌های عددی و ابتدایی است و ممکن است داده را از دست بدهد.","در Custom Type Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تبدیل‌های ایمن‌تر از طریق From/Into و تبدیل‌های خطاپذیر با TryFrom/TryInto انجام می‌شوند."],
        "// Custom Type Conversion\nstruct Celsius(f64);\nstruct Fahrenheit(f64);\n\nimpl From<Celsius> for Fahrenheit {\n    fn from(c: Celsius) -> Self {\n        Fahrenheit(c.0 * 9.0 / 5.0 + 32.0)\n    }\n}\n\nfn main() {\n    let f = Fahrenheit::from(Celsius(100.0));\n    println!(\"{:.1}\", f.0);\n}",
        "212.0",
        "برای تبدیل‌هایی که ممکن است شکست بخورند از TryFrom یا parse استفاده کنید و خطا را مدیریت کنید.");

})();
