(function () {
    const add = rustGroup("Rust Error Handling");

    add(791, "Rust Errors", "Rust Errors یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Rust Errors: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Rust Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Rust Errors\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(792, "Types of Errors", "Types of Errors یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Types of Errors: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Types of Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Types of Errors\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(793, "Recoverable Errors", "Recoverable Errors یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Recoverable Errors: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Recoverable Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Recoverable Errors\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(794, "Unrecoverable Errors", "Unrecoverable Errors یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Unrecoverable Errors: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Unrecoverable Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Unrecoverable Errors\nfn main() {\n    std::panic::set_hook(Box::new(|_| {}));\n    let result = std::panic::catch_unwind(|| {\n        panic!(\"something broke\");\n    });\n    println!(\"caught = {}\", result.is_err());\n}",
        "caught = true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(795, "panic! Macro", "panic! Macro یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["panic! Macro: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در panic! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// panic! Macro\nfn main() {\n    std::panic::set_hook(Box::new(|_| {}));\n    let result = std::panic::catch_unwind(|| {\n        panic!(\"something broke\");\n    });\n    println!(\"caught = {}\", result.is_err());\n}",
        "caught = true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(796, "panic Behavior", "panic Behavior یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["panic Behavior: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در panic Behavior با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// panic Behavior\nfn main() {\n    std::panic::set_hook(Box::new(|_| {}));\n    let result = std::panic::catch_unwind(|| {\n        panic!(\"something broke\");\n    });\n    println!(\"caught = {}\", result.is_err());\n}",
        "caught = true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(797, "Stack Unwinding", "Stack Unwinding یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Stack Unwinding: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Stack Unwinding با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Stack Unwinding\nfn main() {\n    std::panic::set_hook(Box::new(|_| {}));\n    let result = std::panic::catch_unwind(|| {\n        panic!(\"something broke\");\n    });\n    println!(\"caught = {}\", result.is_err());\n}",
        "caught = true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(798, "Abort on Panic", "Abort on Panic یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Abort on Panic: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Abort on Panic با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Abort on Panic\nfn main() {\n    std::panic::set_hook(Box::new(|_| {}));\n    let result = std::panic::catch_unwind(|| {\n        panic!(\"something broke\");\n    });\n    println!(\"caught = {}\", result.is_err());\n}",
        "caught = true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(799, "Backtrace", "Backtrace یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Backtrace: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Backtrace با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Backtrace\nfn main() {\n    std::panic::set_hook(Box::new(|_| {}));\n    let result = std::panic::catch_unwind(|| {\n        panic!(\"something broke\");\n    });\n    println!(\"caught = {}\", result.is_err());\n}",
        "caught = true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(800, "Rust Error Handling", "Rust Error Handling یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Rust Error Handling: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Rust Error Handling با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Rust Error Handling\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(801, "Result<T, E>", "Result<T, E> یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Result<T, E>: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Result<T, E> با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Result<T, E>\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(802, "Ok Variant", "Ok Variant یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Ok Variant: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Ok Variant با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Ok Variant\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(803, "Err Variant", "Err Variant یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Err Variant: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Err Variant با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Err Variant\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(804, "Matching Result", "Matching Result یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Matching Result: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Matching Result با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Matching Result\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(805, "Returning Result", "Returning Result یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Returning Result: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Returning Result با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Returning Result\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(806, "Error Propagation", "Error Propagation یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Error Propagation: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Error Propagation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Error Propagation\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(807, "? Operator", "? Operator یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["? Operator: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در ? Operator با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// ? Operator\nfn parse_double(s: &str) -> Result<i32, std::num::ParseIntError> {\n    let n: i32 = s.parse()?;\n    Ok(n * 2)\n}\n\nfn main() {\n    match parse_double(\"21\") {\n        Ok(v) => println!(\"ok = {}\", v),\n        Err(e) => println!(\"err = {}\", e),\n    }\n    println!(\"{:?}\", parse_double(\"x\").is_err());\n}",
        "ok = 42\ntrue",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(808, "unwrap()", "unwrap() یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["unwrap(): خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در unwrap() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// unwrap()\nfn main() {\n    let ok: Result<i32, &str> = Ok(5);\n    let err: Result<i32, &str> = Err(\"failed\");\n    println!(\"{} {}\", ok.expect(\"must work\"), err.unwrap_or(0));\n    println!(\"{}\", err.unwrap_or_else(|_| 9));\n}",
        "5 0\n9",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(809, "expect()", "expect() یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["expect(): خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در expect() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// expect()\nfn main() {\n    let ok: Result<i32, &str> = Ok(5);\n    let err: Result<i32, &str> = Err(\"failed\");\n    println!(\"{} {}\", ok.expect(\"must work\"), err.unwrap_or(0));\n    println!(\"{}\", err.unwrap_or_else(|_| 9));\n}",
        "5 0\n9",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(810, "unwrap_or()", "unwrap_or() یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["unwrap_or(): خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در unwrap_or() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// unwrap_or()\nfn main() {\n    let ok: Result<i32, &str> = Ok(5);\n    let err: Result<i32, &str> = Err(\"failed\");\n    println!(\"{} {}\", ok.expect(\"must work\"), err.unwrap_or(0));\n    println!(\"{}\", err.unwrap_or_else(|_| 9));\n}",
        "5 0\n9",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(811, "unwrap_or_else()", "unwrap_or_else() یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["unwrap_or_else(): خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در unwrap_or_else() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// unwrap_or_else()\nfn main() {\n    let ok: Result<i32, &str> = Ok(5);\n    let err: Result<i32, &str> = Err(\"failed\");\n    println!(\"{} {}\", ok.expect(\"must work\"), err.unwrap_or(0));\n    println!(\"{}\", err.unwrap_or_else(|_| 9));\n}",
        "5 0\n9",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(812, "map_err()", "map_err() یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["map_err(): خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در map_err() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// map_err()\n#[derive(Debug)]\nstruct MyError;\n\nimpl From<std::num::ParseIntError> for MyError {\n    fn from(_: std::num::ParseIntError) -> Self { MyError }\n}\n\nfn parse(s: &str) -> Result<i32, MyError> {\n    let n: i32 = s.parse()?;\n    Ok(n)\n}\n\nfn main() {\n    let doubled = parse(\"21\").and_then(|n| Ok::<i32, MyError>(n * 2)).map_err(|_| \"bad\");\n    println!(\"{:?} {:?}\", doubled, parse(\"x\").is_err());\n}",
        "Ok(42) true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(813, "and_then()", "and_then() یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["and_then(): خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در and_then() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// and_then()\n#[derive(Debug)]\nstruct MyError;\n\nimpl From<std::num::ParseIntError> for MyError {\n    fn from(_: std::num::ParseIntError) -> Self { MyError }\n}\n\nfn parse(s: &str) -> Result<i32, MyError> {\n    let n: i32 = s.parse()?;\n    Ok(n)\n}\n\nfn main() {\n    let doubled = parse(\"21\").and_then(|n| Ok::<i32, MyError>(n * 2)).map_err(|_| \"bad\");\n    println!(\"{:?} {:?}\", doubled, parse(\"x\").is_err());\n}",
        "Ok(42) true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(814, "Error Conversion", "Error Conversion یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Error Conversion: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Error Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Error Conversion\n#[derive(Debug)]\nstruct MyError;\n\nimpl From<std::num::ParseIntError> for MyError {\n    fn from(_: std::num::ParseIntError) -> Self { MyError }\n}\n\nfn parse(s: &str) -> Result<i32, MyError> {\n    let n: i32 = s.parse()?;\n    Ok(n)\n}\n\nfn main() {\n    let doubled = parse(\"21\").and_then(|n| Ok::<i32, MyError>(n * 2)).map_err(|_| \"bad\");\n    println!(\"{:?} {:?}\", doubled, parse(\"x\").is_err());\n}",
        "Ok(42) true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(815, "From Trait for Errors", "From Trait for Errors یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["From Trait for Errors: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در From Trait for Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// From Trait for Errors\n#[derive(Debug)]\nstruct MyError;\n\nimpl From<std::num::ParseIntError> for MyError {\n    fn from(_: std::num::ParseIntError) -> Self { MyError }\n}\n\nfn parse(s: &str) -> Result<i32, MyError> {\n    let n: i32 = s.parse()?;\n    Ok(n)\n}\n\nfn main() {\n    let doubled = parse(\"21\").and_then(|n| Ok::<i32, MyError>(n * 2)).map_err(|_| \"bad\");\n    println!(\"{:?} {:?}\", doubled, parse(\"x\").is_err());\n}",
        "Ok(42) true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(816, "Custom Error Types", "Custom Error Types یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Custom Error Types: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Custom Error Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Custom Error Types\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(817, "std::error::Error", "std::error::Error یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["std::error::Error: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در std::error::Error با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// std::error::Error\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(818, "Error Chaining", "Error Chaining یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Error Chaining: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Error Chaining با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Error Chaining\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(819, "Error Context", "Error Context یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Error Context: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Error Context با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Error Context\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(820, "Box<dyn Error>", "Box<dyn Error> یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Box<dyn Error>: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Box<dyn Error> با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Box<dyn Error>\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(821, "anyhow", "anyhow یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["anyhow: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در anyhow با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// anyhow\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(822, "thiserror", "thiserror یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["thiserror: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در thiserror با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// thiserror\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

    add(823, "Error Handling Best Practices", "Error Handling Best Practices یکی از درس‌های دورهٔ Rust است. این بخش Result، ?، panic، بازیابی خطا، تبدیل خطا، خطاهای سفارشی و Box<dyn Error> را توضیح می‌دهد.",
        ["Error Handling Best Practices: خطاهای قابل بازیابی با Result<T, E> برگردانده می‌شوند و ? خطا را به بالا منتقل می‌کند.","در Error Handling Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","panic! برای خطاهای غیرقابل بازیابی یا نقض قرارداد است؛ در کتابخانه‌ها تا حد امکان Result را ترجیح دهید."],
        "// Error Handling Best Practices\nuse std::fmt;\n\n#[derive(Debug)]\nstruct AppError(String);\n\nimpl fmt::Display for AppError {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"app error: {}\", self.0)\n    }\n}\n\nimpl std::error::Error for AppError {}\n\nfn run() -> Result<(), Box<dyn std::error::Error>> {\n    let _n: i32 = \"42\".parse()?;\n    Ok(())\n}\n\nfn main() {\n    let e = AppError(\"missing config\".to_string());\n    println!(\"{} {}\", e, run().is_ok());\n}",
        "app error: missing config true",
        "خطاها را در مرز برنامه با پیام روشن گزارش کنید و در کد کتابخانه‌ای نوع خطای مشخص تعریف کنید.");

})();
