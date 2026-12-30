(function () {
    const add = rustGroup("Rust Development Tools");

    add(1359, "Rust Toolchain", "Rust Toolchain یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Rust Toolchain: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Rust Toolchain با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Rust Toolchain\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1360, "rustc", "rustc یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rustc: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rustc با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rustc\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1361, "rustup", "rustup یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rustup: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rustup با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rustup\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1362, "Cargo", "Cargo یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Cargo: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Cargo با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Cargo\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1363, "rustfmt", "rustfmt یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rustfmt: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rustfmt با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rustfmt\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1364, "Clippy", "Clippy یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Clippy: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Clippy با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Clippy\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1365, "rust-analyzer", "rust-analyzer یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rust-analyzer: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rust-analyzer با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rust-analyzer\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1366, "rustdoc", "rustdoc یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rustdoc: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rustdoc با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rustdoc\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1367, "rust-gdb", "rust-gdb یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rust-gdb: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rust-gdb با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rust-gdb\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1368, "rust-lldb", "rust-lldb یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rust-lldb: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rust-lldb با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rust-lldb\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1369, "Miri", "Miri یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Miri: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Miri با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Miri\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1370, "rustc Flags", "rustc Flags یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["rustc Flags: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در rustc Flags با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// rustc Flags\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1371, "Compiler Options", "Compiler Options یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Compiler Options: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Compiler Options با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Compiler Options\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1372, "Cargo Commands", "Cargo Commands یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Cargo Commands: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Cargo Commands با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Cargo Commands\n// rustup update stable\n// cargo fmt --check\n// cargo clippy -- -D warnings\n// cargo test\n// cargo doc --no-deps\n// cargo +nightly miri test\nfn main() {\n    let x = 40 + 2;\n    println!(\"toolchain ready: {}\", x);\n}",
        "toolchain ready: 42",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1373, "Cargo Features", "Cargo Features یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Cargo Features: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Cargo Features با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Cargo Features\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1374, "Cargo Workspaces", "Cargo Workspaces یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Cargo Workspaces: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Cargo Workspaces با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Cargo Workspaces\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1375, "Cargo Plugins", "Cargo Plugins یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Cargo Plugins: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Cargo Plugins با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Cargo Plugins\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1376, "Cargo Extensions", "Cargo Extensions یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Cargo Extensions: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Cargo Extensions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Cargo Extensions\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1377, "Code Formatting", "Code Formatting یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Code Formatting: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Code Formatting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Code Formatting\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1378, "Linting", "Linting یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Linting: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Linting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Linting\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1379, "Static Analysis", "Static Analysis یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Static Analysis: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Static Analysis با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Static Analysis\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1380, "Compiler Warnings", "Compiler Warnings یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Compiler Warnings: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Compiler Warnings با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Compiler Warnings\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1381, "Continuous Integration", "Continuous Integration یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Continuous Integration: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Continuous Integration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Continuous Integration\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1382, "Git and Rust Projects", "Git and Rust Projects یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Git and Rust Projects: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Git and Rust Projects با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Git and Rust Projects\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1383, "IDE Integration", "IDE Integration یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["IDE Integration: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در IDE Integration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// IDE Integration\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

    add(1384, "Debugging Tools", "Debugging Tools یکی از درس‌های دورهٔ Rust است. این بخش rustc، rustup، Cargo، rustfmt، Clippy، rust-analyzer، rustdoc، Miri، دیباگرها، pluginها، lint و CI را معرفی می‌کند.",
        ["Debugging Tools: rustc کامپایلر است و rustup نسخه‌ها و targetها را مدیریت می‌کند؛ Cargo ساخت، تست، مستندسازی و وابستگی‌ها را اداره می‌کند.","در Debugging Tools با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","rustfmt قالب‌بندی، Clippy lintهای کیفی، rust-analyzer ویرایش هوشمند و Miri بررسی undefined behavior در کد unsafe را انجام می‌دهند."],
        "// Debugging Tools\n// Cargo.toml\n// [features]\n// default = [\"json\"]\n// json = [\"dep:serde_json\"]\n// [workspace]\n// members = [\"app\", \"core\"]\nfn main() {\n    let tracked = std::path::Path::new(\".git\").exists();\n    println!(\"format + clippy + test + git={}\", tracked);\n}",
        "format + clippy + test + git=true",
        "در CI دستورهای cargo fmt --check، cargo clippy -- -D warnings و cargo test را اجرا کنید تا کیفیت ثابت بماند.");

})();
