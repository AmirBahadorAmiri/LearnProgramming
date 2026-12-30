(function () {
    const add = rustGroup("Rust Security");

    add(1299, "Rust Security", "Rust Security یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Rust Security: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Rust Security با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Rust Security\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1300, "Memory Safety", "Memory Safety یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Memory Safety: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Memory Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Memory Safety\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1301, "Secure Coding", "Secure Coding یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Secure Coding: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Secure Coding با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Secure Coding\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1302, "Input Validation", "Input Validation یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Input Validation: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Input Validation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Input Validation\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1303, "Output Encoding", "Output Encoding یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Output Encoding: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Output Encoding با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Output Encoding\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1304, "Buffer Safety", "Buffer Safety یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Buffer Safety: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Buffer Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Buffer Safety\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1305, "Integer Overflow", "Integer Overflow یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Integer Overflow: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Integer Overflow با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Integer Overflow\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1306, "Integer Underflow", "Integer Underflow یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Integer Underflow: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Integer Underflow با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Integer Underflow\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1307, "Unsafe Code Risks", "Unsafe Code Risks یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Unsafe Code Risks: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Unsafe Code Risks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Unsafe Code Risks\nfn parse_age(input: &str) -> Result<u8, &'static str> {\n    let age: u8 = input.trim().parse().map_err(|_| \"invalid digit\")?;\n    if age > 120 { Err(\"out of range\") } else { Ok(age) }\n}\n\nfn main() {\n    let total = 255u8.checked_add(1);\n    println!(\"{:?} {:?} {}\", parse_age(\"30\"), parse_age(\"999\"), total.is_none());\n}",
        "Ok(30) Err(\"out of range\") true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1308, "Dependency Security", "Dependency Security یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Dependency Security: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Dependency Security با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Dependency Security\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1309, "Cargo Audit", "Cargo Audit یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Cargo Audit: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Cargo Audit با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Cargo Audit\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1310, "RustSec Advisory Database", "RustSec Advisory Database یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["RustSec Advisory Database: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در RustSec Advisory Database با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// RustSec Advisory Database\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1311, "Supply Chain Security", "Supply Chain Security یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Supply Chain Security: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Supply Chain Security با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Supply Chain Security\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1312, "Cryptography", "Cryptography یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Cryptography: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Cryptography با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Cryptography\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1313, "Hashing", "Hashing یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Hashing: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Hashing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Hashing\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1314, "Digital Signatures", "Digital Signatures یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Digital Signatures: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Digital Signatures با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Digital Signatures\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1315, "Random Number Generation", "Random Number Generation یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Random Number Generation: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Random Number Generation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Random Number Generation\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1316, "Secure Randomness", "Secure Randomness یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Secure Randomness: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Secure Randomness با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Secure Randomness\n// Cargo.toml: sha2 = \"0.10\", rand = \"0.8\"\nuse rand::RngCore;\nuse sha2::{Digest, Sha256};\n\nfn main() {\n    let digest = Sha256::digest(b\"hello\");\n    let mut bytes = [0u8; 16];\n    rand::thread_rng().fill_bytes(&mut bytes);\n    println!(\"hash_len={} random_nonzero={}\", digest.len(), bytes.iter().any(|b| *b != 0));\n}",
        "hash_len=32 random_nonzero=true",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1317, "TLS Security", "TLS Security یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["TLS Security: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در TLS Security با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// TLS Security\nuse std::env;\n\nfn authorize(role: &str) -> bool {\n    matches!(role, \"admin\" | \"editor\")\n}\n\nfn main() {\n    let secret = env::var(\"API_SECRET\").unwrap_or_default();\n    let has_secret = !secret.is_empty();\n    println!(\"secret_configured={} admin={} guest={}\", has_secret, authorize(\"admin\"), authorize(\"guest\"));\n}",
        "secret_configured=false admin=true guest=false",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1318, "Secret Management", "Secret Management یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Secret Management: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Secret Management با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Secret Management\nuse std::env;\n\nfn authorize(role: &str) -> bool {\n    matches!(role, \"admin\" | \"editor\")\n}\n\nfn main() {\n    let secret = env::var(\"API_SECRET\").unwrap_or_default();\n    let has_secret = !secret.is_empty();\n    println!(\"secret_configured={} admin={} guest={}\", has_secret, authorize(\"admin\"), authorize(\"guest\"));\n}",
        "secret_configured=false admin=true guest=false",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1319, "Authentication Security", "Authentication Security یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Authentication Security: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Authentication Security با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Authentication Security\nuse std::env;\n\nfn authorize(role: &str) -> bool {\n    matches!(role, \"admin\" | \"editor\")\n}\n\nfn main() {\n    let secret = env::var(\"API_SECRET\").unwrap_or_default();\n    let has_secret = !secret.is_empty();\n    println!(\"secret_configured={} admin={} guest={}\", has_secret, authorize(\"admin\"), authorize(\"guest\"));\n}",
        "secret_configured=false admin=true guest=false",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1320, "Authorization Security", "Authorization Security یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Authorization Security: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Authorization Security با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Authorization Security\nuse std::env;\n\nfn authorize(role: &str) -> bool {\n    matches!(role, \"admin\" | \"editor\")\n}\n\nfn main() {\n    let secret = env::var(\"API_SECRET\").unwrap_or_default();\n    let has_secret = !secret.is_empty();\n    println!(\"secret_configured={} admin={} guest={}\", has_secret, authorize(\"admin\"), authorize(\"guest\"));\n}",
        "secret_configured=false admin=true guest=false",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

    add(1321, "Security Best Practices", "Security Best Practices یکی از درس‌های دورهٔ Rust است. این بخش ایمنی حافظه، کدنویسی امن، اعتبارسنجی ورودی، سرریز عددی، ریسک unsafe، زنجیرهٔ تأمین و ابزارهای audit و رمزنگاری را پوشش می‌دهد.",
        ["Security Best Practices: Rust خطاهای حافظه را در کد safe جلوگیری می‌کند اما منطق، ورودی نامعتبر، سرریز در release، unsafe و وابستگی‌ها همچنان ریسک‌اند.","در Security Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","از رمزنگاری معتبر و تصادفی امن استفاده کنید؛ cargo audit و cargo deny وابستگی‌های آسیب‌پذیر را بررسی می‌کنند."],
        "// Security Best Practices\nuse std::env;\n\nfn authorize(role: &str) -> bool {\n    matches!(role, \"admin\" | \"editor\")\n}\n\nfn main() {\n    let secret = env::var(\"API_SECRET\").unwrap_or_default();\n    let has_secret = !secret.is_empty();\n    println!(\"secret_configured={} admin={} guest={}\", has_secret, authorize(\"admin\"), authorize(\"guest\"));\n}",
        "secret_configured=false admin=true guest=false",
        "اعتبارسنجی را در مرزهای ورودی انجام دهید، از checked_add/checked_mul برای محاسبات حساس استفاده کنید و رازها را از env یا secret manager بخوانید.");

})();
