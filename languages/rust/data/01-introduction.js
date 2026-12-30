(function () {
    const add = rustGroup("Rust Introduction");

    add(1, "What is Rust?", "What is Rust? یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["What is Rust?: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در What is Rust? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// What is Rust?\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(2, "History of Rust", "History of Rust یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["History of Rust: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در History of Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// History of Rust\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(3, "Rust Features", "Rust Features یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Features: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Features با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Features\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(4, "Rust Design Goals", "Rust Design Goals یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Design Goals: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Design Goals با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Design Goals\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(5, "Rust Performance", "Rust Performance یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Performance: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Performance با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Performance\nfn main() {\n    let sum: u32 = (1..=100).sum();\n    println!(\"sum = {}\", sum);\n}",
        "sum = 5050",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(6, "Rust Memory Safety", "Rust Memory Safety یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Memory Safety: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Memory Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Memory Safety\nfn main() {\n    let s = String::from(\"safe\");\n    let r = &s;\n    println!(\"{}\", r);\n}",
        "safe",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(7, "Rust Concurrency", "Rust Concurrency یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Concurrency: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Concurrency با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Concurrency\nuse std::thread;\n\nfn main() {\n    let handle = thread::spawn(|| 42);\n    println!(\"worker result: {}\", handle.join().unwrap());\n}",
        "worker result: 42",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(8, "Rust Use Cases", "Rust Use Cases یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Use Cases: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Use Cases با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Use Cases\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(9, "Rust vs C", "Rust vs C یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust vs C: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust vs C با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust vs C\nfn main() {\n    let languages = [\"C\", \"C++\", \"Go\", \"Java\", \"Python\"];\n    println!(\"Rust compares with {} languages\", languages.len());\n}",
        "Rust compares with 5 languages",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(10, "Rust vs C++", "Rust vs C++ یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust vs C++: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust vs C++ با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust vs C++\nfn main() {\n    let languages = [\"C\", \"C++\", \"Go\", \"Java\", \"Python\"];\n    println!(\"Rust compares with {} languages\", languages.len());\n}",
        "Rust compares with 5 languages",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(11, "Rust vs Go", "Rust vs Go یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust vs Go: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust vs Go با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust vs Go\nfn main() {\n    let languages = [\"C\", \"C++\", \"Go\", \"Java\", \"Python\"];\n    println!(\"Rust compares with {} languages\", languages.len());\n}",
        "Rust compares with 5 languages",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(12, "Rust vs Java", "Rust vs Java یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust vs Java: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust vs Java با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust vs Java\nfn main() {\n    let languages = [\"C\", \"C++\", \"Go\", \"Java\", \"Python\"];\n    println!(\"Rust compares with {} languages\", languages.len());\n}",
        "Rust compares with 5 languages",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(13, "Rust vs Python", "Rust vs Python یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust vs Python: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust vs Python با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust vs Python\nfn main() {\n    let languages = [\"C\", \"C++\", \"Go\", \"Java\", \"Python\"];\n    println!(\"Rust compares with {} languages\", languages.len());\n}",
        "Rust compares with 5 languages",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(14, "Rust Ecosystem", "Rust Ecosystem یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Ecosystem: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Ecosystem با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Ecosystem\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(15, "Rust Editions", "Rust Editions یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Editions: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Editions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Editions\nfn main() {\n    println!(\"edition = 2021\");\n}",
        "edition = 2021",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(16, "Stable, Beta and Nightly Rust", "Stable, Beta and Nightly Rust یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Stable, Beta and Nightly Rust: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Stable, Beta and Nightly Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Stable, Beta and Nightly Rust\nfn main() {\n    println!(\"edition = 2021\");\n}",
        "edition = 2021",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(17, "Rust Community", "Rust Community یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Community: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Community با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Community\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

    add(18, "Rust Documentation", "Rust Documentation یکی از درس‌های دورهٔ Rust است. این بخش Rust را از نظر تاریخچه، اهداف طراحی، ایمنی حافظه، هم‌روندی و جایگاه آن در اکوسیستم معرفی می‌کند.",
        ["Rust Documentation: Rust زبانی سیستمی با ایمنی حافظه در زمان کامپایل، بدون Garbage Collector و با کارایی نزدیک به C/C++ است.","در Rust Documentation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Ownership، Borrowing و سیستم نوع قوی، خطاهای رایج حافظه و هم‌روندی را پیش از اجرا آشکار می‌کنند."],
        "// Rust Documentation\nfn main() {\n    println!(\"Rust: safe, fast, productive\");\n}",
        "Rust: safe, fast, productive",
        "برای یادگیری Rust، مفاهیم Ownership و Result را از همان ابتدا جدی بگیرید؛ آن‌ها ستون طراحی زبان‌اند.");

})();
