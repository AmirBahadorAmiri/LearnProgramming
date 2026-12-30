(function () {
    const add = rustGroup("Rust Testing and Debugging");

    add(985, "Rust Testing", "Rust Testing یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Rust Testing: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Rust Testing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Rust Testing\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(986, "Unit Testing", "Unit Testing یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Unit Testing: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Unit Testing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Unit Testing\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(987, "Integration Testing", "Integration Testing یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Integration Testing: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Integration Testing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Integration Testing\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(988, "Documentation Tests", "Documentation Tests یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Documentation Tests: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Documentation Tests با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Documentation Tests\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(989, "Writing Tests", "Writing Tests یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Writing Tests: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Writing Tests با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Writing Tests\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(990, "test Attribute", "test Attribute یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["test Attribute: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در test Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// test Attribute\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(991, "assert! Macro", "assert! Macro یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["assert! Macro: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در assert! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// assert! Macro\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(992, "assert_eq! Macro", "assert_eq! Macro یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["assert_eq! Macro: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در assert_eq! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// assert_eq! Macro\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(993, "assert_ne! Macro", "assert_ne! Macro یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["assert_ne! Macro: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در assert_ne! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// assert_ne! Macro\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(994, "should_panic Attribute", "should_panic Attribute یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["should_panic Attribute: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در should_panic Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// should_panic Attribute\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(995, "Test Functions", "Test Functions یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Functions: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Functions\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(996, "Test Modules", "Test Modules یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Modules: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Modules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Modules\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(997, "Test Organization", "Test Organization یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Organization: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Organization با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Organization\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(998, "Test Visibility", "Test Visibility یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Visibility: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Visibility با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Visibility\nfn add(a: i32, b: i32) -> i32 { a + b }\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn adds_numbers() {\n        assert_eq!(add(2, 3), 5);\n        assert_ne!(add(2, 2), 5);\n        assert!(add(0, 0) == 0);\n    }\n\n    #[test]\n    #[should_panic(expected = \"boom\")]\n    fn panics() { panic!(\"boom\"); }\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(999, "Test Fixtures", "Test Fixtures یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Fixtures: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Fixtures با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Fixtures\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1000, "Test Results", "Test Results یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Results: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Results با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Results\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1001, "Running Tests", "Running Tests یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Running Tests: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Running Tests با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Running Tests\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1002, "cargo test", "cargo test یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["cargo test: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در cargo test با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// cargo test\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1003, "Test Filtering", "Test Filtering یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Filtering: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Filtering با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Filtering\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1004, "Ignoring Tests", "Ignoring Tests یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Ignoring Tests: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Ignoring Tests با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Ignoring Tests\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1005, "Test Threads", "Test Threads یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Threads: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Threads\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1006, "Test Output", "Test Output یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Test Output: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Test Output با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Test Output\n// cargo test adds_numbers -- --nocapture\n// cargo test -- --ignored\n// cargo test -- --test-threads=1\nfn main() {\n    println!(\"tests run in parallel by default\");\n}",
        "tests run in parallel by default",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1007, "Benchmarking", "Benchmarking یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Benchmarking: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Benchmarking با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Benchmarking\n// Cargo.toml: criterion = \"0.5\"\nfn parse_pair(s: &str) -> Option<(i32, i32)> {\n    let mut it = s.split(',');\n    let a = it.next()?.parse().ok()?;\n    let b = it.next()?.parse().ok()?;\n    Some((a, b))\n}\n\nfn main() {\n    let cases = [\"1,2\", \"-3,4\", \"bad\"];\n    for c in cases {\n        println!(\"{:?} -> {:?}\", c, parse_pair(c));\n    }\n}",
        "\"1,2\" -> Some((1, 2))\n\"-3,4\" -> Some((-3, 4))\n\"bad\" -> None",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1008, "Criterion Benchmarking", "Criterion Benchmarking یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Criterion Benchmarking: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Criterion Benchmarking با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Criterion Benchmarking\n// Cargo.toml: criterion = \"0.5\"\nfn parse_pair(s: &str) -> Option<(i32, i32)> {\n    let mut it = s.split(',');\n    let a = it.next()?.parse().ok()?;\n    let b = it.next()?.parse().ok()?;\n    Some((a, b))\n}\n\nfn main() {\n    let cases = [\"1,2\", \"-3,4\", \"bad\"];\n    for c in cases {\n        println!(\"{:?} -> {:?}\", c, parse_pair(c));\n    }\n}",
        "\"1,2\" -> Some((1, 2))\n\"-3,4\" -> Some((-3, 4))\n\"bad\" -> None",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1009, "Fuzz Testing", "Fuzz Testing یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Fuzz Testing: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Fuzz Testing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Fuzz Testing\n// Cargo.toml: criterion = \"0.5\"\nfn parse_pair(s: &str) -> Option<(i32, i32)> {\n    let mut it = s.split(',');\n    let a = it.next()?.parse().ok()?;\n    let b = it.next()?.parse().ok()?;\n    Some((a, b))\n}\n\nfn main() {\n    let cases = [\"1,2\", \"-3,4\", \"bad\"];\n    for c in cases {\n        println!(\"{:?} -> {:?}\", c, parse_pair(c));\n    }\n}",
        "\"1,2\" -> Some((1, 2))\n\"-3,4\" -> Some((-3, 4))\n\"bad\" -> None",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1010, "Property-Based Testing", "Property-Based Testing یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Property-Based Testing: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Property-Based Testing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Property-Based Testing\n// Cargo.toml: criterion = \"0.5\"\nfn parse_pair(s: &str) -> Option<(i32, i32)> {\n    let mut it = s.split(',');\n    let a = it.next()?.parse().ok()?;\n    let b = it.next()?.parse().ok()?;\n    Some((a, b))\n}\n\nfn main() {\n    let cases = [\"1,2\", \"-3,4\", \"bad\"];\n    for c in cases {\n        println!(\"{:?} -> {:?}\", c, parse_pair(c));\n    }\n}",
        "\"1,2\" -> Some((1, 2))\n\"-3,4\" -> Some((-3, 4))\n\"bad\" -> None",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1011, "Mocking", "Mocking یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Mocking: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Mocking با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Mocking\n// Cargo.toml: criterion = \"0.5\"\nfn parse_pair(s: &str) -> Option<(i32, i32)> {\n    let mut it = s.split(',');\n    let a = it.next()?.parse().ok()?;\n    let b = it.next()?.parse().ok()?;\n    Some((a, b))\n}\n\nfn main() {\n    let cases = [\"1,2\", \"-3,4\", \"bad\"];\n    for c in cases {\n        println!(\"{:?} -> {:?}\", c, parse_pair(c));\n    }\n}",
        "\"1,2\" -> Some((1, 2))\n\"-3,4\" -> Some((-3, 4))\n\"bad\" -> None",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1012, "Debugging Rust Programs", "Debugging Rust Programs یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Debugging Rust Programs: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Debugging Rust Programs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Debugging Rust Programs\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1013, "Compiler Diagnostics", "Compiler Diagnostics یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Compiler Diagnostics: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Compiler Diagnostics با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Compiler Diagnostics\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1014, "Rust Compiler Errors", "Rust Compiler Errors یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Rust Compiler Errors: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Rust Compiler Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Rust Compiler Errors\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1015, "Rust Warnings", "Rust Warnings یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Rust Warnings: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Rust Warnings با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Rust Warnings\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1016, "rustc Diagnostics", "rustc Diagnostics یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["rustc Diagnostics: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در rustc Diagnostics با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// rustc Diagnostics\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1017, "Debugger Tools", "Debugger Tools یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Debugger Tools: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Debugger Tools با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Debugger Tools\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1018, "Logging", "Logging یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Logging: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Logging با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Logging\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1019, "Tracing", "Tracing یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Tracing: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Tracing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Tracing\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1020, "Backtraces", "Backtraces یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["Backtraces: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در Backtraces با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// Backtraces\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1021, "rust-gdb", "rust-gdb یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["rust-gdb: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در rust-gdb با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// rust-gdb\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

    add(1022, "rust-lldb", "rust-lldb یکی از درس‌های دورهٔ Rust است. این بخش تست واحد، یکپارچه و مستندات، assertionها، سازمان تست، ابزارهای benchmark/fuzz/mock و عیب‌یابی کامپایلر و دیباگر را پوشش می‌دهد.",
        ["rust-lldb: تست‌ها با #[test] علامت می‌خورند و cargo test همهٔ آن‌ها را کامپایل و اجرا می‌کند؛ assert_eq! مقدارها را مقایسه می‌کند.","در rust-lldb با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تست‌های یکپارچه در tests/ و تست‌های مستندات در doc commentها قرار می‌گیرند؛ should_panic رفتار پنیک را بررسی می‌کند."],
        "// rust-lldb\nfn main() {\n    std::env::set_var(\"RUST_BACKTRACE\", \"1\");\n    let value = 40 + 2;\n    eprintln!(\"debug value={}\", value);\n    println!(\"diagnostic example: unused variable warning\");\n}",
        "debug value=42\ndiagnostic example: unused variable warning",
        "برای هر باگ یک تست کوچک اضافه کنید و تست‌های کند یا شبکه‌ای را با #[ignore] جدا نگه دارید.");

})();
