(function () {
    const add = rustGroup("Rust Lifetimes");

    add(824, "Rust Lifetimes", "Rust Lifetimes یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Rust Lifetimes: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Rust Lifetimes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Rust Lifetimes\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(825, "What is a Lifetime?", "What is a Lifetime? یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["What is a Lifetime?: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در What is a Lifetime? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// What is a Lifetime?\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(826, "Lifetime Annotations", "Lifetime Annotations یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Annotations: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Annotations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Annotations\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(827, "Lifetime Parameters", "Lifetime Parameters یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Parameters: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Parameters\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(828, "Lifetime Syntax", "Lifetime Syntax یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Syntax: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Syntax با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Syntax\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(829, "Lifetime Elision Rules", "Lifetime Elision Rules یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Elision Rules: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Elision Rules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Elision Rules\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(830, "Lifetime in Functions", "Lifetime in Functions یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime in Functions: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime in Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime in Functions\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(831, "Lifetime in Structs", "Lifetime in Structs یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime in Structs: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime in Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime in Structs\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(832, "Lifetime in Methods", "Lifetime in Methods یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime in Methods: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime in Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime in Methods\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(833, "Lifetime in Enums", "Lifetime in Enums یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime in Enums: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime in Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime in Enums\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(834, "Multiple Lifetimes", "Multiple Lifetimes یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Multiple Lifetimes: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Multiple Lifetimes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Multiple Lifetimes\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(835, "Lifetime Relationships", "Lifetime Relationships یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Relationships: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Relationships با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Relationships\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(836, "Lifetime Bounds", "Lifetime Bounds یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Bounds: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Bounds با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Bounds\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(837, "Static Lifetime", "Static Lifetime یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Static Lifetime: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Static Lifetime با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Static Lifetime\nfn greet() -> &'static str {\n    \"hello\"\n}\n\nfn main() {\n    let s: &'static str = greet();\n    println!(\"{}\", s);\n}",
        "hello",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(838, "'static", "'static یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["'static: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در 'static با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// 'static\nfn greet() -> &'static str {\n    \"hello\"\n}\n\nfn main() {\n    let s: &'static str = greet();\n    println!(\"{}\", s);\n}",
        "hello",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(839, "Lifetime Subtyping", "Lifetime Subtyping یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Subtyping: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Subtyping با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Subtyping\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(840, "Higher-Ranked Trait Bounds", "Higher-Ranked Trait Bounds یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Higher-Ranked Trait Bounds: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Higher-Ranked Trait Bounds با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Higher-Ranked Trait Bounds\nfn apply_to_str<F>(f: F) -> String\nwhere\n    F: for<'a> Fn(&'a str) -> usize,\n{\n    format!(\"{}\", f(\"hello\"))\n}\n\nfn main() {\n    println!(\"{}\", apply_to_str(|s| s.len()));\n}",
        "5",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(841, "for<'a> Syntax", "for<'a> Syntax یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["for<'a> Syntax: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در for<'a> Syntax با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// for<'a> Syntax\nfn apply_to_str<F>(f: F) -> String\nwhere\n    F: for<'a> Fn(&'a str) -> usize,\n{\n    format!(\"{}\", f(\"hello\"))\n}\n\nfn main() {\n    println!(\"{}\", apply_to_str(|s| s.len()));\n}",
        "5",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(842, "Lifetime and Generics", "Lifetime and Generics یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime and Generics: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime and Generics با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime and Generics\nstruct Parser<'a> {\n    input: &'a str,\n}\n\nimpl<'a> Parser<'a> {\n    fn first_word(&self) -> &'a str {\n        self.input.split(' ').next().unwrap()\n    }\n}\n\nfn main() {\n    let text = String::from(\"rust lifetimes\");\n    let parser = Parser { input: &text };\n    println!(\"{}\", parser.first_word());\n}",
        "rust",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(843, "Lifetime and References", "Lifetime and References یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime and References: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime and References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime and References\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(844, "Lifetime and Ownership", "Lifetime and Ownership یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime and Ownership: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime and Ownership با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime and Ownership\nfn first_char(s: &str) -> String {\n    s.chars().next().map(|c| c.to_string()).unwrap_or_default()\n}\n\nfn main() {\n    let owned = String::from(\"rust\");\n    println!(\"{}\", first_char(&owned));\n}",
        "r",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(845, "Lifetime and Borrowing", "Lifetime and Borrowing یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime and Borrowing: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime and Borrowing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime and Borrowing\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(846, "Lifetime Errors", "Lifetime Errors یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Errors: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Errors\nfn first_char(s: &str) -> String {\n    s.chars().next().map(|c| c.to_string()).unwrap_or_default()\n}\n\nfn main() {\n    let owned = String::from(\"rust\");\n    println!(\"{}\", first_char(&owned));\n}",
        "r",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

    add(847, "Lifetime Best Practices", "Lifetime Best Practices یکی از درس‌های دورهٔ Rust است. این بخش Lifetimeها، حاشیه‌نویسی، قواعد Elision، Lifetime در ساختارها، 'static و HRTB را توضیح می‌دهد.",
        ["Lifetime Best Practices: Lifetime تضمین می‌کند ارجاع‌ها بیشتر از داده‌ای که به آن اشاره می‌کنند زنده نمانند و معمولاً با 'a نشان داده می‌شود.","در Lifetime Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","کامپایلر با قواعد elision بسیاری از lifetimeها را استنتاج می‌کند؛ در غیر این صورت باید صریح نوشته شوند."],
        "// Lifetime Best Practices\nfn longest<'a>(a: &'a str, b: &'a str) -> &'a str {\n    if a.len() >= b.len() { a } else { b }\n}\n\nfn main() {\n    let s = longest(\"short\", \"longer\");\n    println!(\"{}\", s);\n}",
        "longer",
        "تا جای ممکن از ارجاع‌های ساده استفاده کنید و فقط وقتی کامپایلر نیاز دارد lifetime صریح بنویسید.");

})();
