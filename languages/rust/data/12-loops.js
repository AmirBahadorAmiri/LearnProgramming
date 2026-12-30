(function () {
    const add = rustGroup("Rust Loops");

    add(273, "Rust Loops", "Rust Loops یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Rust Loops: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Rust Loops با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Rust Loops\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(274, "Infinite Loops", "Infinite Loops یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Infinite Loops: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Infinite Loops با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Infinite Loops\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(275, "loop Expression", "loop Expression یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["loop Expression: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در loop Expression با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// loop Expression\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(276, "Returning Values from Loops", "Returning Values from Loops یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Returning Values from Loops: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Returning Values from Loops با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Returning Values from Loops\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(277, "break Statement", "break Statement یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["break Statement: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در break Statement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// break Statement\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(278, "continue Statement", "continue Statement یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["continue Statement: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در continue Statement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// continue Statement\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(279, "Loop Labels", "Loop Labels یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Loop Labels: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Loop Labels با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Loop Labels\nfn main() {\n    'outer: for i in 1..=3 {\n        for j in 1..=3 {\n            if i * j == 4 {\n                println!(\"found {} {}\", i, j);\n                break 'outer;\n            }\n        }\n    }\n}",
        "found 2 2",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(280, "Nested Loops", "Nested Loops یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Nested Loops: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Nested Loops با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Nested Loops\nfn main() {\n    'outer: for i in 1..=3 {\n        for j in 1..=3 {\n            if i * j == 4 {\n                println!(\"found {} {}\", i, j);\n                break 'outer;\n            }\n        }\n    }\n}",
        "found 2 2",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(281, "Rust While Loops", "Rust While Loops یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Rust While Loops: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Rust While Loops با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Rust While Loops\nfn main() {\n    let mut n = 3;\n    while n > 0 {\n        print!(\"{} \", n);\n        n -= 1;\n    }\n    println!(\"done\");\n}",
        "3 2 1 done",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(282, "while Statement", "while Statement یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["while Statement: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در while Statement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// while Statement\nfn main() {\n    let mut n = 3;\n    while n > 0 {\n        print!(\"{} \", n);\n        n -= 1;\n    }\n    println!(\"done\");\n}",
        "3 2 1 done",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(283, "while Conditions", "while Conditions یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["while Conditions: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در while Conditions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// while Conditions\nfn main() {\n    let mut n = 3;\n    while n > 0 {\n        print!(\"{} \", n);\n        n -= 1;\n    }\n    println!(\"done\");\n}",
        "3 2 1 done",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(284, "Nested while Loops", "Nested while Loops یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Nested while Loops: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Nested while Loops با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Nested while Loops\nfn main() {\n    let mut n = 3;\n    while n > 0 {\n        print!(\"{} \", n);\n        n -= 1;\n    }\n    println!(\"done\");\n}",
        "3 2 1 done",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(285, "Rust For Loops", "Rust For Loops یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Rust For Loops: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Rust For Loops با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Rust For Loops\nfn main() {\n    let numbers = [10, 20, 30];\n    let mut total = 0;\n    for &n in &numbers {\n        total += n;\n    }\n    for i in 1..=3 {\n        print!(\"{} \", i);\n    }\n    println!(\"total = {}\", total);\n}",
        "1 2 3 total = 60",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(286, "for Statement", "for Statement یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["for Statement: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در for Statement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// for Statement\nfn main() {\n    let numbers = [10, 20, 30];\n    let mut total = 0;\n    for &n in &numbers {\n        total += n;\n    }\n    for i in 1..=3 {\n        print!(\"{} \", i);\n    }\n    println!(\"total = {}\", total);\n}",
        "1 2 3 total = 60",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(287, "Iterating Over Ranges", "Iterating Over Ranges یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating Over Ranges: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating Over Ranges با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating Over Ranges\nfn main() {\n    let numbers = [10, 20, 30];\n    let mut total = 0;\n    for &n in &numbers {\n        total += n;\n    }\n    for i in 1..=3 {\n        print!(\"{} \", i);\n    }\n    println!(\"total = {}\", total);\n}",
        "1 2 3 total = 60",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(288, "Iterating Over Arrays", "Iterating Over Arrays یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating Over Arrays: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating Over Arrays با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating Over Arrays\nfn main() {\n    let numbers = [10, 20, 30];\n    let mut total = 0;\n    for &n in &numbers {\n        total += n;\n    }\n    for i in 1..=3 {\n        print!(\"{} \", i);\n    }\n    println!(\"total = {}\", total);\n}",
        "1 2 3 total = 60",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(289, "Iterating Over Vectors", "Iterating Over Vectors یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating Over Vectors: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating Over Vectors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating Over Vectors\nfn main() {\n    let numbers = [10, 20, 30];\n    let mut total = 0;\n    for &n in &numbers {\n        total += n;\n    }\n    for i in 1..=3 {\n        print!(\"{} \", i);\n    }\n    println!(\"total = {}\", total);\n}",
        "1 2 3 total = 60",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(290, "Iterating Over Collections", "Iterating Over Collections یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating Over Collections: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating Over Collections با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating Over Collections\nfn main() {\n    let numbers = [10, 20, 30];\n    let mut total = 0;\n    for &n in &numbers {\n        total += n;\n    }\n    for i in 1..=3 {\n        print!(\"{} \", i);\n    }\n    println!(\"total = {}\", total);\n}",
        "1 2 3 total = 60",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(291, "Iterating Over References", "Iterating Over References یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating Over References: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating Over References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating Over References\nfn main() {\n    let numbers = [10, 20, 30];\n    let mut total = 0;\n    for &n in &numbers {\n        total += n;\n    }\n    for i in 1..=3 {\n        print!(\"{} \", i);\n    }\n    println!(\"total = {}\", total);\n}",
        "1 2 3 total = 60",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(292, "Iterating with iter()", "Iterating with iter() یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating with iter(): loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating with iter() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating with iter()\nfn main() {\n    let mut values = vec![1, 2, 3];\n    for v in values.iter_mut() {\n        *v *= 10;\n    }\n    for (i, v) in values.iter().enumerate() {\n        println!(\"{}: {}\", i, v);\n    }\n    let evens: Vec<i32> = (1..=6).step_by(2).rev().collect();\n    println!(\"{:?}\", evens);\n}",
        "0: 10\n1: 20\n2: 30\n[5, 3, 1]",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(293, "Iterating with iter_mut()", "Iterating with iter_mut() یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating with iter_mut(): loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating with iter_mut() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating with iter_mut()\nfn main() {\n    let mut values = vec![1, 2, 3];\n    for v in values.iter_mut() {\n        *v *= 10;\n    }\n    for (i, v) in values.iter().enumerate() {\n        println!(\"{}: {}\", i, v);\n    }\n    let evens: Vec<i32> = (1..=6).step_by(2).rev().collect();\n    println!(\"{:?}\", evens);\n}",
        "0: 10\n1: 20\n2: 30\n[5, 3, 1]",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(294, "Iterating with into_iter()", "Iterating with into_iter() یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Iterating with into_iter(): loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Iterating with into_iter() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Iterating with into_iter()\nfn main() {\n    let mut values = vec![1, 2, 3];\n    for v in values.iter_mut() {\n        *v *= 10;\n    }\n    for (i, v) in values.iter().enumerate() {\n        println!(\"{}: {}\", i, v);\n    }\n    let evens: Vec<i32> = (1..=6).step_by(2).rev().collect();\n    println!(\"{:?}\", evens);\n}",
        "0: 10\n1: 20\n2: 30\n[5, 3, 1]",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(295, "enumerate()", "enumerate() یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["enumerate(): loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در enumerate() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// enumerate()\nfn main() {\n    let mut values = vec![1, 2, 3];\n    for v in values.iter_mut() {\n        *v *= 10;\n    }\n    for (i, v) in values.iter().enumerate() {\n        println!(\"{}: {}\", i, v);\n    }\n    let evens: Vec<i32> = (1..=6).step_by(2).rev().collect();\n    println!(\"{:?}\", evens);\n}",
        "0: 10\n1: 20\n2: 30\n[5, 3, 1]",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(296, "rev()", "rev() یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["rev(): loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در rev() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// rev()\nfn main() {\n    let mut values = vec![1, 2, 3];\n    for v in values.iter_mut() {\n        *v *= 10;\n    }\n    for (i, v) in values.iter().enumerate() {\n        println!(\"{}: {}\", i, v);\n    }\n    let evens: Vec<i32> = (1..=6).step_by(2).rev().collect();\n    println!(\"{:?}\", evens);\n}",
        "0: 10\n1: 20\n2: 30\n[5, 3, 1]",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(297, "step_by()", "step_by() یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["step_by(): loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در step_by() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// step_by()\nfn main() {\n    let mut values = vec![1, 2, 3];\n    for v in values.iter_mut() {\n        *v *= 10;\n    }\n    for (i, v) in values.iter().enumerate() {\n        println!(\"{}: {}\", i, v);\n    }\n    let evens: Vec<i32> = (1..=6).step_by(2).rev().collect();\n    println!(\"{:?}\", evens);\n}",
        "0: 10\n1: 20\n2: 30\n[5, 3, 1]",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(298, "Loop Control", "Loop Control یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Loop Control: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Loop Control با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Loop Control\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

    add(299, "Choosing the Right Loop", "Choosing the Right Loop یکی از درس‌های دورهٔ Rust است. این بخش loop، while و for را همراه با break، continue، برچسب‌ها و تکرار روی مجموعه‌ها توضیح می‌دهد.",
        ["Choosing the Right Loop: loop برای تکرار نامحدود یا برگرداندن مقدار با break است و while/for شرط یا تکرارکننده دارند.","در Choosing the Right Loop با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","for روی هر چیزی که IntoIterator باشد کار می‌کند و iterator adapterهایی مثل enumerate، rev و step_by دارد."],
        "// Choosing the Right Loop\nfn main() {\n    let mut n = 0;\n    let result = loop {\n        n += 1;\n        if n == 3 { continue; }\n        if n == 5 { break n * 2; }\n    };\n    println!(\"{}\", result);\n}",
        "10",
        "وقتی تعداد تکرار مشخص است for را ترجیح دهید و از برچسب‌ها برای شکستن حلقه‌های تودرتو استفاده کنید.");

})();
