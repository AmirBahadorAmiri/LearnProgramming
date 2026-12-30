(function () {
    const add = rustGroup("Rust Advanced Topics");

    add(1428, "Advanced Rust", "Advanced Rust یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Advanced Rust: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Advanced Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Advanced Rust\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1429, "Rust Language Reference", "Rust Language Reference یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Rust Language Reference: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Rust Language Reference با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Rust Language Reference\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1430, "Rust Memory Model", "Rust Memory Model یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Rust Memory Model: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Rust Memory Model با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Rust Memory Model\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1431, "Rust Execution Model", "Rust Execution Model یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Rust Execution Model: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Rust Execution Model با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Rust Execution Model\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1432, "Compiler Internals", "Compiler Internals یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Compiler Internals: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Compiler Internals با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Compiler Internals\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1433, "Abstract Syntax Tree", "Abstract Syntax Tree یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Abstract Syntax Tree: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Abstract Syntax Tree با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Abstract Syntax Tree\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1434, "Intermediate Representation", "Intermediate Representation یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Intermediate Representation: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Intermediate Representation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Intermediate Representation\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1435, "MIR", "MIR یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["MIR: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در MIR با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// MIR\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1436, "LLVM Backend", "LLVM Backend یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["LLVM Backend: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در LLVM Backend با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// LLVM Backend\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1437, "Rust ABI", "Rust ABI یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Rust ABI: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Rust ABI با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Rust ABI\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1438, "Name Resolution", "Name Resolution یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Name Resolution: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Name Resolution با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Name Resolution\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1439, "Macro Expansion", "Macro Expansion یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Macro Expansion: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Macro Expansion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Macro Expansion\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1440, "Trait Resolution", "Trait Resolution یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Trait Resolution: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Trait Resolution با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Trait Resolution\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1441, "Type Checking", "Type Checking یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Type Checking: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Type Checking با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Type Checking\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1442, "Borrow Checking Internals", "Borrow Checking Internals یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Borrow Checking Internals: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Borrow Checking Internals با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Borrow Checking Internals\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1443, "Drop Check", "Drop Check یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Drop Check: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Drop Check با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Drop Check\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1444, "Pinning Internals", "Pinning Internals یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Pinning Internals: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Pinning Internals با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Pinning Internals\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1445, "Memory Ordering", "Memory Ordering یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Memory Ordering: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Memory Ordering با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Memory Ordering\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1446, "Atomic Memory Model", "Atomic Memory Model یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Atomic Memory Model: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Atomic Memory Model با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Atomic Memory Model\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1447, "Undefined Behavior", "Undefined Behavior یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Undefined Behavior: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Undefined Behavior با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Undefined Behavior\nfn main() {\n    let value = 42;\n    let r = &value;\n    println!(\"memory model: owner={} borrow={}\", value, *r);\n    println!(\"pipeline: source -> AST -> MIR -> LLVM IR -> machine code\");\n}",
        "memory model: owner=42 borrow=42\npipeline: source -> AST -> MIR -> LLVM IR -> machine code",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1448, "Rust Edition Migration", "Rust Edition Migration یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Rust Edition Migration: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Rust Edition Migration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Rust Edition Migration\n// rustup toolchain install nightly\n// cargo +nightly rustc -- -Zunpretty=hir-tree\n#![feature(never_type)]\nfn main() {\n    let result: Result<i32, &str> = Ok(7);\n    println!(\"{:?}\", result);\n}",
        "Ok(7)",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1449, "Unstable Features", "Unstable Features یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Unstable Features: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Unstable Features با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Unstable Features\n// rustup toolchain install nightly\n// cargo +nightly rustc -- -Zunpretty=hir-tree\n#![feature(never_type)]\nfn main() {\n    let result: Result<i32, &str> = Ok(7);\n    println!(\"{:?}\", result);\n}",
        "Ok(7)",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1450, "Nightly Rust", "Nightly Rust یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Nightly Rust: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Nightly Rust با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Nightly Rust\n// rustup toolchain install nightly\n// cargo +nightly rustc -- -Zunpretty=hir-tree\n#![feature(never_type)]\nfn main() {\n    let result: Result<i32, &str> = Ok(7);\n    println!(\"{:?}\", result);\n}",
        "Ok(7)",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1451, "Feature Gates", "Feature Gates یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Feature Gates: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Feature Gates با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Feature Gates\n// rustup toolchain install nightly\n// cargo +nightly rustc -- -Zunpretty=hir-tree\n#![feature(never_type)]\nfn main() {\n    let result: Result<i32, &str> = Ok(7);\n    println!(\"{:?}\", result);\n}",
        "Ok(7)",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1452, "Compiler Development", "Compiler Development یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Compiler Development: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Compiler Development با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Compiler Development\n// rustup toolchain install nightly\n// cargo +nightly rustc -- -Zunpretty=hir-tree\n#![feature(never_type)]\nfn main() {\n    let result: Result<i32, &str> = Ok(7);\n    println!(\"{:?}\", result);\n}",
        "Ok(7)",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1453, "Rust Compiler Source", "Rust Compiler Source یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Rust Compiler Source: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Rust Compiler Source با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Rust Compiler Source\n// rustup toolchain install nightly\n// cargo +nightly rustc -- -Zunpretty=hir-tree\n#![feature(never_type)]\nfn main() {\n    let result: Result<i32, &str> = Ok(7);\n    println!(\"{:?}\", result);\n}",
        "Ok(7)",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

    add(1454, "Language Design", "Language Design یکی از درس‌های دورهٔ Rust است. این بخش مرجع زبان، مدل حافظه و اجرا، کامپایلر و AST/MIR/LLVM، ABI، name/trait/type/borrow checking، drop check، memory ordering، UB و nightly را معرفی می‌کند.",
        ["Language Design: کامپایلر Rust از lexer/parser به AST، HIR، MIR و سپس LLVM IR می‌رود؛ borrow checker روی MIR اجرای قواعد ownership را بررسی می‌کند.","در Language Design با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Rust ABI پایدار عمومی ندارد و برای مرزها باید extern \"C\" یا ABI مشخص استفاده کرد؛ featureهای unstable فقط روی nightly فعال می‌شوند."],
        "// Language Design\n// rustup toolchain install nightly\n// cargo +nightly rustc -- -Zunpretty=hir-tree\n#![feature(never_type)]\nfn main() {\n    let result: Result<i32, &str> = Ok(7);\n    println!(\"{:?}\", result);\n}",
        "Ok(7)",
        "برای درک عمیق‌تر از Rust Reference، Rustonomicon و مستندات rustc استفاده کنید و کد را با ابزارهایی مثل cargo expand و Miri بررسی کنید.");

})();
