(function () {
    const add = rustGroup("Rust Crates, Packages and Cargo");

    add(876, "Rust Crates", "Rust Crates یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Rust Crates: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Rust Crates با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Rust Crates\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(877, "What is a Crate?", "What is a Crate? یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["What is a Crate?: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در What is a Crate? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// What is a Crate?\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(878, "Binary Crates", "Binary Crates یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Binary Crates: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Binary Crates با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Binary Crates\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(879, "Library Crates", "Library Crates یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Library Crates: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Library Crates با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Library Crates\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(880, "Crate Root", "Crate Root یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Crate Root: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Crate Root با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Crate Root\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(881, "Crate Structure", "Crate Structure یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Crate Structure: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Crate Structure با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Crate Structure\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(882, "Rust Packages", "Rust Packages یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Rust Packages: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Rust Packages با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Rust Packages\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(883, "Package Structure", "Package Structure یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Package Structure: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Package Structure با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Package Structure\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(884, "Cargo", "Cargo یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(885, "Cargo.toml", "Cargo.toml یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo.toml: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo.toml با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo.toml\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(886, "Cargo.lock", "Cargo.lock یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo.lock: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo.lock با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo.lock\n// Cargo.toml\n// [package]\n// name = \"demo\"\n// version = \"0.1.0\"\n// edition = \"2021\"\nfn main() {\n    println!(\"package demo 0.1.0\");\n}",
        "package demo 0.1.0",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(887, "Creating a Cargo Project", "Creating a Cargo Project یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Creating a Cargo Project: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Creating a Cargo Project با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Creating a Cargo Project\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(888, "cargo new", "cargo new یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo new: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo new با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo new\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(889, "cargo init", "cargo init یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo init: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo init با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo init\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(890, "cargo build", "cargo build یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo build: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo build با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo build\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(891, "cargo run", "cargo run یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo run: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo run با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo run\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(892, "cargo check", "cargo check یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo check: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo check با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo check\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(893, "cargo test", "cargo test یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo test: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo test با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo test\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(894, "cargo clean", "cargo clean یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo clean: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo clean با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo clean\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(895, "cargo update", "cargo update یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo update: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo update با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo update\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(896, "cargo install", "cargo install یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo install: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo install با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo install\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(897, "cargo uninstall", "cargo uninstall یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo uninstall: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo uninstall با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo uninstall\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(898, "cargo doc", "cargo doc یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo doc: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo doc با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo doc\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(899, "cargo publish", "cargo publish یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo publish: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo publish با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo publish\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(900, "cargo package", "cargo package یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo package: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo package با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo package\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(901, "cargo metadata", "cargo metadata یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["cargo metadata: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در cargo metadata با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// cargo metadata\n// cargo new demo\n// cargo build\n// cargo run\nfn main() {\n    println!(\"Cargo builds Rust packages\");\n}",
        "Cargo builds Rust packages",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(902, "Cargo Dependencies", "Cargo Dependencies یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo Dependencies: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo Dependencies با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo Dependencies\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(903, "Adding Dependencies", "Adding Dependencies یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Adding Dependencies: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Adding Dependencies با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Adding Dependencies\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(904, "Removing Dependencies", "Removing Dependencies یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Removing Dependencies: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Removing Dependencies با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Removing Dependencies\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(905, "Dependency Versions", "Dependency Versions یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Dependency Versions: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Dependency Versions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Dependency Versions\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(906, "Semantic Versioning", "Semantic Versioning یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Semantic Versioning: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Semantic Versioning با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Semantic Versioning\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(907, "Crates.io", "Crates.io یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Crates.io: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Crates.io با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Crates.io\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(908, "Publishing Crates", "Publishing Crates یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Publishing Crates: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Publishing Crates با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Publishing Crates\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(909, "Workspace Management", "Workspace Management یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Workspace Management: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Workspace Management با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Workspace Management\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    println!(\"workspace with 2 members\");\n}",
        "workspace with 2 members",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(910, "Cargo Workspaces", "Cargo Workspaces یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo Workspaces: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo Workspaces با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo Workspaces\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    println!(\"workspace with 2 members\");\n}",
        "workspace with 2 members",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(911, "Workspace Members", "Workspace Members یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Workspace Members: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Workspace Members با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Workspace Members\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    println!(\"workspace with 2 members\");\n}",
        "workspace with 2 members",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(912, "Shared Dependencies", "Shared Dependencies یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Shared Dependencies: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Shared Dependencies با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Shared Dependencies\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    println!(\"workspace with 2 members\");\n}",
        "workspace with 2 members",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(913, "Feature Flags", "Feature Flags یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Feature Flags: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Feature Flags با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Feature Flags\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(914, "Optional Dependencies", "Optional Dependencies یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Optional Dependencies: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Optional Dependencies با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Optional Dependencies\n// Cargo.toml\n// [dependencies]\n// serde = { version = \"1.0\", features = [\"derive\"] }\nfn main() {\n    println!(\"dependency version follows semver\");\n}",
        "dependency version follows semver",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(915, "Build Scripts", "Build Scripts یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Build Scripts: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Build Scripts با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Build Scripts\nfn main() {\n    println!(\"debug: {}\", cfg!(debug_assertions));\n}",
        "debug: true",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(916, "build.rs", "build.rs یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["build.rs: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در build.rs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// build.rs\nfn main() {\n    println!(\"debug: {}\", cfg!(debug_assertions));\n}",
        "debug: true",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(917, "Cargo Profiles", "Cargo Profiles یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo Profiles: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo Profiles با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo Profiles\nfn main() {\n    println!(\"debug: {}\", cfg!(debug_assertions));\n}",
        "debug: true",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(918, "Development Profile", "Development Profile یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Development Profile: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Development Profile با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Development Profile\nfn main() {\n    println!(\"debug: {}\", cfg!(debug_assertions));\n}",
        "debug: true",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(919, "Release Profile", "Release Profile یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Release Profile: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Release Profile با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Release Profile\nfn main() {\n    println!(\"debug: {}\", cfg!(debug_assertions));\n}",
        "debug: true",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(920, "Cargo Configuration", "Cargo Configuration یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo Configuration: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo Configuration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo Configuration\nfn main() {\n    println!(\"debug: {}\", cfg!(debug_assertions));\n}",
        "debug: true",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(921, "Cargo Environment Variables", "Cargo Environment Variables یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo Environment Variables: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo Environment Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo Environment Variables\nfn main() {\n    println!(\"debug: {}\", cfg!(debug_assertions));\n}",
        "debug: true",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

    add(922, "Cargo Best Practices", "Cargo Best Practices یکی از درس‌های دورهٔ Rust است. این بخش Crate، Package، Cargo.toml، دستورهای Cargo، وابستگی‌ها، Workspace، Feature Flag و Build Script را توضیح می‌دهد.",
        ["Cargo Best Practices: Crate واحد کامپایل است و Package با Cargo.toml یک یا چند crate و وابستگی‌هایش را مدیریت می‌کند.","در Cargo Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Cargo دستورهای build/run/test/check/doc/publish را فراهم می‌کند و نسخه‌ها را بر اساس Semantic Versioning حل می‌کند."],
        "// Cargo Best Practices\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    println!(\"workspace with 2 members\");\n}",
        "workspace with 2 members",
        "Cargo.lock را برای برنامه‌ها کامیت کنید و برای به‌روزرسانی کنترل‌شده از cargo update استفاده کنید.");

})();
