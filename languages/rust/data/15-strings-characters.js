(function () {
    const add = rustGroup("Rust Strings and Characters");

    add(355, "Rust Strings", "Rust Strings یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Rust Strings: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Rust Strings با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Rust Strings\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(356, "String Type", "String Type یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Type: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Type با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Type\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(357, "String Slices", "String Slices یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Slices: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Slices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Slices\nfn main() {\n    let owned = String::from(\"hello world\");\n    let slice = &owned[..5];\n    let raw = r#\"raw \"quotes\"\"#;\n    println!(\"{} | {}\", slice, raw);\n}",
        "hello | raw \"quotes\"",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(358, "&str", "&str یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["&str: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در &str با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// &str\nfn main() {\n    let owned = String::from(\"hello world\");\n    let slice = &owned[..5];\n    let raw = r#\"raw \"quotes\"\"#;\n    println!(\"{} | {}\", slice, raw);\n}",
        "hello | raw \"quotes\"",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(359, "String vs &str", "String vs &str یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String vs &str: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String vs &str با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String vs &str\nfn main() {\n    let owned = String::from(\"hello world\");\n    let slice = &owned[..5];\n    let raw = r#\"raw \"quotes\"\"#;\n    println!(\"{} | {}\", slice, raw);\n}",
        "hello | raw \"quotes\"",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(360, "Creating Strings", "Creating Strings یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Creating Strings: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Creating Strings با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Creating Strings\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(361, "String::new()", "String::new() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String::new(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String::new() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String::new()\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(362, "String::from()", "String::from() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String::from(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String::from() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String::from()\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(363, "to_string()", "to_string() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["to_string(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در to_string() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// to_string()\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(364, "String Literals", "String Literals یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Literals: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Literals با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Literals\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(365, "Raw String Literals", "Raw String Literals یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Raw String Literals: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Raw String Literals با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Raw String Literals\nfn main() {\n    let owned = String::from(\"hello world\");\n    let slice = &owned[..5];\n    let raw = r#\"raw \"quotes\"\"#;\n    println!(\"{} | {}\", slice, raw);\n}",
        "hello | raw \"quotes\"",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(366, "Multiline Strings", "Multiline Strings یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Multiline Strings: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Multiline Strings با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Multiline Strings\nfn main() {\n    let owned = String::from(\"hello world\");\n    let slice = &owned[..5];\n    let raw = r#\"raw \"quotes\"\"#;\n    println!(\"{} | {}\", slice, raw);\n}",
        "hello | raw \"quotes\"",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(367, "String Mutability", "String Mutability یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Mutability: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Mutability با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Mutability\nfn main() {\n    let empty = String::new();\n    let mut s = String::from(\"Hello\");\n    s.push_str(\", Rust\");\n    let t = \"ok\".to_string();\n    println!(\"{}|{}|{}\", empty.is_empty(), s, t);\n}",
        "true|Hello, Rust|ok",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(368, "String Length", "String Length یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Length: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Length با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Length\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(369, "String Capacity", "String Capacity یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Capacity: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Capacity با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Capacity\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(370, "String Push", "String Push یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Push: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Push با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Push\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(371, "push_str()", "push_str() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["push_str(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در push_str() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// push_str()\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(372, "push()", "push() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["push(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در push() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// push()\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(373, "String Concatenation", "String Concatenation یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Concatenation: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Concatenation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Concatenation\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(374, "format! Macro", "format! Macro یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["format! Macro: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در format! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// format! Macro\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(375, "String Interpolation", "String Interpolation یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Interpolation: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Interpolation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Interpolation\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(376, "String Replacement", "String Replacement یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Replacement: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Replacement با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Replacement\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(377, "String Searching", "String Searching یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Searching: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Searching با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Searching\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(378, "String Splitting", "String Splitting یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Splitting: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Splitting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Splitting\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(379, "String Trimming", "String Trimming یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Trimming: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Trimming با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Trimming\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(380, "String Methods", "String Methods یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Methods: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Methods\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(381, "contains()", "contains() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["contains(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در contains() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// contains()\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(382, "starts_with()", "starts_with() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["starts_with(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در starts_with() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// starts_with()\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(383, "ends_with()", "ends_with() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["ends_with(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در ends_with() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// ends_with()\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(384, "find()", "find() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["find(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در find() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// find()\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(385, "replace()", "replace() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["replace(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در replace() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// replace()\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(386, "trim()", "trim() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["trim(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در trim() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// trim()\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(387, "to_lowercase()", "to_lowercase() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["to_lowercase(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در to_lowercase() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// to_lowercase()\nfn main() {\n    let s = \"Rust\";\n    println!(\"{} {}\", s.to_lowercase(), s.to_uppercase());\n}",
        "rust RUST",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(388, "to_uppercase()", "to_uppercase() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["to_uppercase(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در to_uppercase() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// to_uppercase()\nfn main() {\n    let s = \"Rust\";\n    println!(\"{} {}\", s.to_lowercase(), s.to_uppercase());\n}",
        "rust RUST",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(389, "split()", "split() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["split(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در split() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// split()\nfn main() {\n    let s = \"  rust is fun  \";\n    let t = s.trim();\n    println!(\"{} {} {}\", t.contains(\"rust\"), t.starts_with(\"rust\"), t.ends_with(\"fun\"));\n    println!(\"{} {}\", t.find(\"is\").unwrap(), t.replace(\"fun\", \"fast\"));\n    let parts: Vec<&str> = t.split(' ').collect();\n    println!(\"{:?}\", parts);\n}",
        "true true true\n5 rust is fast\n[\"rust\", \"is\", \"fun\"]",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(390, "chars()", "chars() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["chars(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در chars() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// chars()\nfn main() {\n    let s = \"héllo\";\n    println!(\"{} {} {}\", s.chars().count(), s.len(), s.bytes().count());\n    let first = s.chars().next().unwrap();\n    println!(\"{}\", first);\n}",
        "5 6 6\nh",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(391, "bytes()", "bytes() یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["bytes(): String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در bytes() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// bytes()\nfn main() {\n    let s = \"héllo\";\n    println!(\"{} {} {}\", s.chars().count(), s.len(), s.bytes().count());\n    let first = s.chars().next().unwrap();\n    println!(\"{}\", first);\n}",
        "5 6 6\nh",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(392, "String Iteration", "String Iteration یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Iteration: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Iteration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Iteration\nfn main() {\n    let s = \"héllo\";\n    println!(\"{} {} {}\", s.chars().count(), s.len(), s.bytes().count());\n    let first = s.chars().next().unwrap();\n    println!(\"{}\", first);\n}",
        "5 6 6\nh",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(393, "Unicode and UTF-8", "Unicode and UTF-8 یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Unicode and UTF-8: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Unicode and UTF-8 با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Unicode and UTF-8\nfn main() {\n    let s = \"héllo\";\n    println!(\"{} {} {}\", s.chars().count(), s.len(), s.bytes().count());\n    let first = s.chars().next().unwrap();\n    println!(\"{}\", first);\n}",
        "5 6 6\nh",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(394, "UTF-8 Encoding", "UTF-8 Encoding یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["UTF-8 Encoding: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در UTF-8 Encoding با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// UTF-8 Encoding\nfn main() {\n    let s = \"héllo\";\n    println!(\"{} {} {}\", s.chars().count(), s.len(), s.bytes().count());\n    let first = s.chars().next().unwrap();\n    println!(\"{}\", first);\n}",
        "5 6 6\nh",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(395, "Character Boundaries", "Character Boundaries یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Character Boundaries: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Character Boundaries با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Character Boundaries\nfn main() {\n    let s = \"héllo\";\n    println!(\"{} {} {}\", s.chars().count(), s.len(), s.bytes().count());\n    let first = s.chars().next().unwrap();\n    println!(\"{}\", first);\n}",
        "5 6 6\nh",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(396, "String Indexing", "String Indexing یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Indexing: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Indexing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Indexing\nfn main() {\n    let s = \"héllo\";\n    println!(\"{} {} {}\", s.chars().count(), s.len(), s.bytes().count());\n    let first = s.chars().next().unwrap();\n    println!(\"{}\", first);\n}",
        "5 6 6\nh",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(397, "String Slices", "String Slices یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Slices: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Slices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Slices\nfn main() {\n    let owned = String::from(\"hello world\");\n    let slice = &owned[..5];\n    let raw = r#\"raw \"quotes\"\"#;\n    println!(\"{} | {}\", slice, raw);\n}",
        "hello | raw \"quotes\"",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(398, "Character Conversion", "Character Conversion یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Character Conversion: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Character Conversion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Character Conversion\nfn main() {\n    let ch = 'A';\n    println!(\"{} {}\", ch as u8, 66u8 as char);\n}",
        "65 B",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(399, "String Formatting", "String Formatting یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["String Formatting: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در String Formatting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// String Formatting\nfn main() {\n    let mut s = String::from(\"go\");\n    s.push(' ');\n    s.push_str(\"rust\");\n    let joined = format!(\"{}-{}\", s, s.len());\n    println!(\"{} cap>={}\", joined, s.capacity() >= s.len());\n}",
        "go rust-7 cap>=true",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

    add(400, "Cow String", "Cow String یکی از درس‌های دورهٔ Rust است. این بخش String، &str، ساخت و تغییر رشته، متدهای جستجو و برش، UTF-8 و Cow را پوشش می‌دهد.",
        ["Cow String: String مالک دادهٔ UTF-8 روی heap است و &str برشی از یک رشتهٔ UTF-8 است.","در Cow String با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","رشته‌ها با بایت ایندکس می‌شوند اما برش باید روی مرز کاراکتر معتبر باشد؛ برای کاراکترها از chars() استفاده کنید."],
        "// Cow String\nuse std::borrow::Cow;\n\nfn main() {\n    let borrowed: Cow<str> = Cow::Borrowed(\"hello\");\n    let owned: Cow<str> = Cow::Owned(String::from(\"world\"));\n    println!(\"{} {}\", borrowed, owned);\n}",
        "hello world",
        "رشته‌های ثابت را &str بگیرید و فقط وقتی مالکیت یا تغییر لازم است String بسازید.");

})();
