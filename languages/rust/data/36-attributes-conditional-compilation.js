(function () {
    const add = rustGroup("Rust Attributes and Conditional Compilation");

    add(1109, "Rust Attributes", "Rust Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Rust Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Rust Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Rust Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1110, "Built-in Attributes", "Built-in Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Built-in Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Built-in Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Built-in Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1111, "Outer Attributes", "Outer Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Outer Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Outer Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Outer Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1112, "Inner Attributes", "Inner Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Inner Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Inner Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Inner Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1113, "Crate Attributes", "Crate Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Crate Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Crate Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Crate Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1114, "Module Attributes", "Module Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Module Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Module Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Module Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1115, "Function Attributes", "Function Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Function Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Function Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Function Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1116, "Derive Attributes", "Derive Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Derive Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Derive Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Derive Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1117, "cfg Attribute", "cfg Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["cfg Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در cfg Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// cfg Attribute\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1118, "cfg! Macro", "cfg! Macro یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["cfg! Macro: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در cfg! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// cfg! Macro\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1119, "Conditional Compilation", "Conditional Compilation یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Conditional Compilation: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Conditional Compilation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Conditional Compilation\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1120, "Conditional Compilation by Target", "Conditional Compilation by Target یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Conditional Compilation by Target: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Conditional Compilation by Target با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Conditional Compilation by Target\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1121, "Conditional Compilation by Feature", "Conditional Compilation by Feature یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Conditional Compilation by Feature: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Conditional Compilation by Feature با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Conditional Compilation by Feature\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1122, "Feature Attributes", "Feature Attributes یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Feature Attributes: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Feature Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Feature Attributes\n#![allow(dead_code)]\n\n#[derive(Debug, Clone)]\nstruct Config {\n    name: String,\n}\n\n#[cfg(target_os = \"windows\")]\nfn platform() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn platform() -> &'static str { \"other\" }\n\nfn main() {\n    let c = Config { name: \"demo\".to_string() };\n    println!(\"{:?} {} {}\", c, platform(), cfg!(debug_assertions));\n}",
        "Config { name: \"demo\" } other true",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1123, "Deprecated Attribute", "Deprecated Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["Deprecated Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در Deprecated Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// Deprecated Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1124, "must_use Attribute", "must_use Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["must_use Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در must_use Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// must_use Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1125, "allow Attribute", "allow Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["allow Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در allow Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// allow Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1126, "warn Attribute", "warn Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["warn Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در warn Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// warn Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1127, "deny Attribute", "deny Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["deny Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در deny Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// deny Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1128, "forbid Attribute", "forbid Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["forbid Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در forbid Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// forbid Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1129, "inline Attribute", "inline Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["inline Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در inline Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// inline Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1130, "no_std Attribute", "no_std Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["no_std Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در no_std Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// no_std Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

    add(1131, "no_main Attribute", "no_main Attribute یکی از درس‌های دورهٔ Rust است. این بخش attributeهای داخلی و بیرونی، derive، cfg، cfg! و کامپایل شرطی بر اساس target و feature و attributeهای lint و no_std را توضیح می‌دهد.",
        ["no_main Attribute: Attributeها با #[...] روی آیتم‌ها (بیرونی) و #![...] در ابتدای crate یا ماژول (داخلی) قرار می‌گیرند.","در no_main Attribute با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","cfg کد را در زمان کامپایل حذف یا اضافه می‌کند و cfg! یک مقدار bool در زمان کامپایل می‌دهد؛ featureها قابلیت اختیاری crate را فعال می‌کنند."],
        "// no_main Attribute\n#[deprecated(note = \"use new_api instead\")]\nfn old_api() -> i32 { 1 }\n\n#[must_use]\nfn compute() -> i32 { 42 }\n\n#[inline]\nfn fast_add(a: i32, b: i32) -> i32 { a + b }\n\n#[allow(deprecated)]\nfn main() {\n    println!(\"{} {}\", old_api(), compute());\n    println!(\"{}\", fast_add(2, 3));\n}",
        "1 42\n5",
        "برای کد وابسته به پلتفرم از cfg(target_os) و برای قابلیت‌های اختیاری از feature استفاده کنید و lintها را در CI سخت‌گیرانه تنظیم کنید.");

})();
