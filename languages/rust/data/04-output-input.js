(function () {
    const add = rustGroup("Rust Output and Input");

    add(61, "Rust Output", "Rust Output یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Rust Output: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Rust Output با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Rust Output\nfn main() {\n    println!(\"Hello, Rust!\");\n}",
        "Hello, Rust!",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(62, "print! Macro", "print! Macro یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["print! Macro: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در print! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// print! Macro\nfn main() {\n    print!(\"Hello\");\n    print!(\", Rust!\");\n}",
        "Hello, Rust!",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(63, "println! Macro", "println! Macro یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["println! Macro: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در println! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// println! Macro\nfn main() {\n    println!(\"Hello, Rust!\");\n}",
        "Hello, Rust!",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(64, "eprint! Macro", "eprint! Macro یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["eprint! Macro: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در eprint! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// eprint! Macro\nfn main() {\n    eprintln!(\"error: something went wrong\");\n}",
        "error: something went wrong",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(65, "eprintln! Macro", "eprintln! Macro یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["eprintln! Macro: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در eprintln! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// eprintln! Macro\nfn main() {\n    eprintln!(\"error: something went wrong\");\n}",
        "error: something went wrong",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(66, "Formatting Output", "Formatting Output یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Formatting Output: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Formatting Output با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Formatting Output\nfn main() {\n    println!(\"{1} + {0} = {sum}\", 2, 3, sum = 5);\n}",
        "3 + 2 = 5",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(67, "Positional Arguments", "Positional Arguments یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Positional Arguments: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Positional Arguments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Positional Arguments\nfn main() {\n    println!(\"{1} + {0} = {sum}\", 2, 3, sum = 5);\n}",
        "3 + 2 = 5",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(68, "Named Arguments", "Named Arguments یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Named Arguments: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Named Arguments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Named Arguments\nfn main() {\n    println!(\"{1} + {0} = {sum}\", 2, 3, sum = 5);\n}",
        "3 + 2 = 5",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(69, "Formatting Parameters", "Formatting Parameters یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Formatting Parameters: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Formatting Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Formatting Parameters\nfn main() {\n    println!(\"{1} + {0} = {sum}\", 2, 3, sum = 5);\n}",
        "3 + 2 = 5",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(70, "Debug Formatting", "Debug Formatting یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Debug Formatting: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Debug Formatting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Debug Formatting\n#[derive(Debug)]\nstruct Point {\n    x: i32,\n    y: i32,\n}\n\nfn main() {\n    let p = Point { x: 1, y: 2 };\n    println!(\"{:?}\", p);\n    println!(\"{:#?}\", p);\n}",
        "Point { x: 1, y: 2 }\nPoint {\n    x: 1,\n    y: 2,\n}",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(71, "Display Formatting", "Display Formatting یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Display Formatting: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Display Formatting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Display Formatting\nfn main() {\n    println!(\"{1} + {0} = {sum}\", 2, 3, sum = 5);\n}",
        "3 + 2 = 5",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(72, "Pretty Debug Formatting", "Pretty Debug Formatting یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Pretty Debug Formatting: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Pretty Debug Formatting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Pretty Debug Formatting\n#[derive(Debug)]\nstruct Point {\n    x: i32,\n    y: i32,\n}\n\nfn main() {\n    let p = Point { x: 1, y: 2 };\n    println!(\"{:?}\", p);\n    println!(\"{:#?}\", p);\n}",
        "Point { x: 1, y: 2 }\nPoint {\n    x: 1,\n    y: 2,\n}",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(73, "Escape Characters", "Escape Characters یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Escape Characters: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Escape Characters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Escape Characters\nfn main() {\n    println!(\"line1\\nline2\\t\\\"quoted\\\"\");\n}",
        "line1\nline2\t\"quoted\"",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(74, "Standard Output", "Standard Output یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Standard Output: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Standard Output با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Standard Output\nfn main() {\n    println!(\"Hello, Rust!\");\n}",
        "Hello, Rust!",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(75, "Standard Error", "Standard Error یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Standard Error: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Standard Error با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Standard Error\nfn main() {\n    eprintln!(\"error: something went wrong\");\n}",
        "error: something went wrong",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(76, "Rust Input", "Rust Input یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Rust Input: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Rust Input با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Rust Input\nuse std::io;\n\nfn main() {\n    // ورودی نمونه: 21\n    let mut input = String::new();\n    io::stdin().read_line(&mut input).expect(\"read failed\");\n    let n: i32 = input.trim().parse().expect(\"invalid number\");\n    println!(\"doubled = {}\", n * 2);\n}",
        "doubled = 42",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(77, "Reading User Input", "Reading User Input یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Reading User Input: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Reading User Input با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Reading User Input\nuse std::io;\n\nfn main() {\n    // ورودی نمونه: 21\n    let mut input = String::new();\n    io::stdin().read_line(&mut input).expect(\"read failed\");\n    let n: i32 = input.trim().parse().expect(\"invalid number\");\n    println!(\"doubled = {}\", n * 2);\n}",
        "doubled = 42",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(78, "stdin()", "stdin() یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["stdin(): ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در stdin() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// stdin()\nuse std::io;\n\nfn main() {\n    // ورودی نمونه: 21\n    let mut input = String::new();\n    io::stdin().read_line(&mut input).expect(\"read failed\");\n    let n: i32 = input.trim().parse().expect(\"invalid number\");\n    println!(\"doubled = {}\", n * 2);\n}",
        "doubled = 42",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(79, "read_line()", "read_line() یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["read_line(): ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در read_line() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// read_line()\nuse std::io;\n\nfn main() {\n    // ورودی نمونه: 21\n    let mut input = String::new();\n    io::stdin().read_line(&mut input).expect(\"read failed\");\n    let n: i32 = input.trim().parse().expect(\"invalid number\");\n    println!(\"doubled = {}\", n * 2);\n}",
        "doubled = 42",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(80, "Parsing User Input", "Parsing User Input یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Parsing User Input: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Parsing User Input با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Parsing User Input\nuse std::io;\n\nfn main() {\n    // ورودی نمونه: 21\n    let mut input = String::new();\n    io::stdin().read_line(&mut input).expect(\"read failed\");\n    let n: i32 = input.trim().parse().expect(\"invalid number\");\n    println!(\"doubled = {}\", n * 2);\n}",
        "doubled = 42",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

    add(81, "Handling Input Errors", "Handling Input Errors یکی از درس‌های دورهٔ Rust است. این بخش چاپ خروجی، قالب‌بندی، Debug/Display و خواندن ورودی استاندارد را توضیح می‌دهد.",
        ["Handling Input Errors: ماکروهای println! و print! به stdout و eprintln!/eprint! به stderr می‌نویسند.","در Handling Input Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","ورودی با std::io::stdin().read_line() خوانده می‌شود و parse() آن را به نوع دلخواه تبدیل می‌کند."],
        "// Handling Input Errors\nuse std::io;\n\nfn main() {\n    // ورودی نمونه: 21\n    let mut input = String::new();\n    io::stdin().read_line(&mut input).expect(\"read failed\");\n    let n: i32 = input.trim().parse().expect(\"invalid number\");\n    println!(\"doubled = {}\", n * 2);\n}",
        "doubled = 42",
        "خروجی خطا را به stderr بفرستید تا خط لوله‌های یونیکس و تست‌ها به‌درستی کار کنند.");

})();
