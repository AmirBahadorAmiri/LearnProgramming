(function () {
    const add = rustGroup("Rust Cross-Platform Development");

    add(1385, "Cross-Platform Rust", "Cross-Platform Rust یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Cross-Platform Rust: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Cross-Platform Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Cross-Platform Rust\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1386, "Target Platforms", "Target Platforms یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Target Platforms: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Target Platforms با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Target Platforms\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1387, "Cross Compilation", "Cross Compilation یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Cross Compilation: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Cross Compilation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Cross Compilation\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1388, "Target Triples", "Target Triples یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Target Triples: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Target Triples با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Target Triples\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1389, "Installing Targets", "Installing Targets یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Installing Targets: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Installing Targets با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Installing Targets\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1390, "Cross Compilation Tools", "Cross Compilation Tools یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Cross Compilation Tools: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Cross Compilation Tools با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Cross Compilation Tools\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1391, "Platform-Specific Code", "Platform-Specific Code یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Platform-Specific Code: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Platform-Specific Code با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Platform-Specific Code\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1392, "Conditional Compilation", "Conditional Compilation یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Conditional Compilation: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Conditional Compilation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Conditional Compilation\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1393, "Windows Development", "Windows Development یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Windows Development: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Windows Development با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Windows Development\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1394, "Linux Development", "Linux Development یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Linux Development: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Linux Development با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Linux Development\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1395, "macOS Development", "macOS Development یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["macOS Development: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در macOS Development با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// macOS Development\n// rustup target add wasm32-unknown-unknown\n// cargo build --target wasm32-unknown-unknown\n#[cfg(target_os = \"windows\")]\nfn os_name() -> &'static str { \"windows\" }\n\n#[cfg(not(target_os = \"windows\"))]\nfn os_name() -> &'static str { \"unix-like\" }\n\nfn main() {\n    println!(\"target={} size={}\", os_name(), std::mem::size_of::<usize>());\n}",
        "target=windows size=8",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1396, "WebAssembly", "WebAssembly یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["WebAssembly: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در WebAssembly با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// WebAssembly\n// Cargo.toml: wasm-bindgen = \"0.2\"\n// wasm-pack build --target web\n// use wasm_bindgen::prelude::*;\n// #[wasm_bindgen]\n// pub fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() {\n    println!(\"wasm32 module exposes add() to JavaScript\");\n}",
        "wasm32 module exposes add() to JavaScript",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1397, "wasm32 Targets", "wasm32 Targets یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["wasm32 Targets: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در wasm32 Targets با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// wasm32 Targets\n// Cargo.toml: wasm-bindgen = \"0.2\"\n// wasm-pack build --target web\n// use wasm_bindgen::prelude::*;\n// #[wasm_bindgen]\n// pub fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() {\n    println!(\"wasm32 module exposes add() to JavaScript\");\n}",
        "wasm32 module exposes add() to JavaScript",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1398, "wasm-bindgen", "wasm-bindgen یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["wasm-bindgen: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در wasm-bindgen با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// wasm-bindgen\n// Cargo.toml: wasm-bindgen = \"0.2\"\n// wasm-pack build --target web\n// use wasm_bindgen::prelude::*;\n// #[wasm_bindgen]\n// pub fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() {\n    println!(\"wasm32 module exposes add() to JavaScript\");\n}",
        "wasm32 module exposes add() to JavaScript",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1399, "wasm-pack", "wasm-pack یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["wasm-pack: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در wasm-pack با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// wasm-pack\n// Cargo.toml: wasm-bindgen = \"0.2\"\n// wasm-pack build --target web\n// use wasm_bindgen::prelude::*;\n// #[wasm_bindgen]\n// pub fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() {\n    println!(\"wasm32 module exposes add() to JavaScript\");\n}",
        "wasm32 module exposes add() to JavaScript",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1400, "WebAssembly Modules", "WebAssembly Modules یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["WebAssembly Modules: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در WebAssembly Modules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// WebAssembly Modules\n// Cargo.toml: wasm-bindgen = \"0.2\"\n// wasm-pack build --target web\n// use wasm_bindgen::prelude::*;\n// #[wasm_bindgen]\n// pub fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() {\n    println!(\"wasm32 module exposes add() to JavaScript\");\n}",
        "wasm32 module exposes add() to JavaScript",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1401, "Browser Integration", "Browser Integration یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Browser Integration: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Browser Integration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Browser Integration\n// Cargo.toml: wasm-bindgen = \"0.2\"\n// wasm-pack build --target web\n// use wasm_bindgen::prelude::*;\n// #[wasm_bindgen]\n// pub fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() {\n    println!(\"wasm32 module exposes add() to JavaScript\");\n}",
        "wasm32 module exposes add() to JavaScript",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1402, "JavaScript Interoperability", "JavaScript Interoperability یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["JavaScript Interoperability: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در JavaScript Interoperability با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// JavaScript Interoperability\n// Cargo.toml: wasm-bindgen = \"0.2\"\n// wasm-pack build --target web\n// use wasm_bindgen::prelude::*;\n// #[wasm_bindgen]\n// pub fn add(a: i32, b: i32) -> i32 { a + b }\nfn main() {\n    println!(\"wasm32 module exposes add() to JavaScript\");\n}",
        "wasm32 module exposes add() to JavaScript",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1403, "Embedded Rust", "Embedded Rust یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Embedded Rust: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Embedded Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Embedded Rust\n#![no_std]\n#![no_main]\n\nuse core::panic::PanicInfo;\n\n#[panic_handler]\nfn panic(_info: &PanicInfo) -> ! {\n    loop {}\n}\n\n#[no_mangle]\npub extern \"C\" fn _start() -> ! {\n    loop {}\n}\n// در این فایل main وجود ندارد؛ هدف bare-metal است.",
        "bare-metal entry point compiles without std",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1404, "no_std Development", "no_std Development یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["no_std Development: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در no_std Development با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// no_std Development\n#![no_std]\n#![no_main]\n\nuse core::panic::PanicInfo;\n\n#[panic_handler]\nfn panic(_info: &PanicInfo) -> ! {\n    loop {}\n}\n\n#[no_mangle]\npub extern \"C\" fn _start() -> ! {\n    loop {}\n}\n// در این فایل main وجود ندارد؛ هدف bare-metal است.",
        "bare-metal entry point compiles without std",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1405, "Microcontroller Programming", "Microcontroller Programming یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Microcontroller Programming: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Microcontroller Programming با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Microcontroller Programming\n#![no_std]\n#![no_main]\n\nuse core::panic::PanicInfo;\n\n#[panic_handler]\nfn panic(_info: &PanicInfo) -> ! {\n    loop {}\n}\n\n#[no_mangle]\npub extern \"C\" fn _start() -> ! {\n    loop {}\n}\n// در این فایل main وجود ندارد؛ هدف bare-metal است.",
        "bare-metal entry point compiles without std",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1406, "Embedded HAL", "Embedded HAL یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Embedded HAL: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Embedded HAL با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Embedded HAL\n#![no_std]\n#![no_main]\n\nuse core::panic::PanicInfo;\n\n#[panic_handler]\nfn panic(_info: &PanicInfo) -> ! {\n    loop {}\n}\n\n#[no_mangle]\npub extern \"C\" fn _start() -> ! {\n    loop {}\n}\n// در این فایل main وجود ندارد؛ هدف bare-metal است.",
        "bare-metal entry point compiles without std",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1407, "Device Drivers", "Device Drivers یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Device Drivers: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Device Drivers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Device Drivers\n#![no_std]\n#![no_main]\n\nuse core::panic::PanicInfo;\n\n#[panic_handler]\nfn panic(_info: &PanicInfo) -> ! {\n    loop {}\n}\n\n#[no_mangle]\npub extern \"C\" fn _start() -> ! {\n    loop {}\n}\n// در این فایل main وجود ندارد؛ هدف bare-metal است.",
        "bare-metal entry point compiles without std",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

    add(1408, "Bare-Metal Rust", "Bare-Metal Rust یکی از درس‌های دورهٔ Rust است. این بخش کامپایل متقابل، target tripleها، کد وابسته به پلتفرم، WebAssembly و wasm-bindgen/wasm-pack و Embedded Rust با no_std را توضیح می‌دهد.",
        ["Bare-Metal Rust: هر target با triple مثل x86_64-pc-windows-msvc شناخته می‌شود و rustup target add آن را نصب می‌کند؛ لینکر و sysroot برای cross compilation لازم‌اند.","در Bare-Metal Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","WebAssembly هدف wasm32 دارد و با wasm-bindgen پل JavaScript ساخته می‌شود؛ Embedded اغلب no_std، panic handler و HAL دارد."],
        "// Bare-Metal Rust\n#![no_std]\n#![no_main]\n\nuse core::panic::PanicInfo;\n\n#[panic_handler]\nfn panic(_info: &PanicInfo) -> ! {\n    loop {}\n}\n\n#[no_mangle]\npub extern \"C\" fn _start() -> ! {\n    loop {}\n}\n// در این فایل main وجود ندارد؛ هدف bare-metal است.",
        "bare-metal entry point compiles without std",
        "کد پلتفرم‌محور را در ماژول‌های کوچک با cfg جدا کنید و هر target را در CI بسازید و تست کنید.");

})();
