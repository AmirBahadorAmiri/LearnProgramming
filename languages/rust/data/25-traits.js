(function () {
    const add = rustGroup("Rust Traits");

    add(678, "Rust Traits", "Rust Traits یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Rust Traits: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Rust Traits با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Rust Traits\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(679, "What is a Trait?", "What is a Trait? یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["What is a Trait?: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در What is a Trait? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// What is a Trait?\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(680, "Defining Traits", "Defining Traits یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Defining Traits: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Defining Traits با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Defining Traits\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(681, "Implementing Traits", "Implementing Traits یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Implementing Traits: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Implementing Traits با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Implementing Traits\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(682, "Trait Methods", "Trait Methods یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Methods: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Methods\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(683, "Trait Method Parameters", "Trait Method Parameters یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Method Parameters: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Method Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Method Parameters\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(684, "Default Trait Methods", "Default Trait Methods یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Default Trait Methods: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Default Trait Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Default Trait Methods\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(685, "Trait Inheritance Concepts", "Trait Inheritance Concepts یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Inheritance Concepts: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Inheritance Concepts با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Inheritance Concepts\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(686, "Trait Bounds", "Trait Bounds یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Bounds: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Bounds با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Bounds\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(687, "Trait Objects", "Trait Objects یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Objects: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Objects با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Objects\ntrait Shape { fn area(&self) -> f64; }\nstruct Square(f64);\n\nimpl Shape for Square {\n    fn area(&self) -> f64 { self.0 * self.0 }\n}\n\nfn main() {\n    let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Square(3.0))];\n    println!(\"{:.1}\", shapes[0].area());\n}",
        "9.0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(688, "Dynamic Dispatch", "Dynamic Dispatch یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Dynamic Dispatch: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Dynamic Dispatch با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Dynamic Dispatch\ntrait Shape { fn area(&self) -> f64; }\nstruct Square(f64);\n\nimpl Shape for Square {\n    fn area(&self) -> f64 { self.0 * self.0 }\n}\n\nfn main() {\n    let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Square(3.0))];\n    println!(\"{:.1}\", shapes[0].area());\n}",
        "9.0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(689, "Static Dispatch", "Static Dispatch یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Static Dispatch: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Static Dispatch با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Static Dispatch\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(690, "impl Trait", "impl Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["impl Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در impl Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// impl Trait\ntrait Greeter {\n    fn name(&self) -> &str;\n    fn greet(&self) -> String {\n        format!(\"Hello, {}\", self.name())\n    }\n}\n\nstruct Person;\n\nimpl Greeter for Person {\n    fn name(&self) -> &str { \"Ali\" }\n}\n\nfn welcome(g: impl Greeter) { println!(\"{}\", g.greet()); }\n\nfn main() {\n    welcome(Person);\n}",
        "Hello, Ali",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(691, "Trait Objects with dyn", "Trait Objects with dyn یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Objects with dyn: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Objects with dyn با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Objects with dyn\ntrait Shape { fn area(&self) -> f64; }\nstruct Square(f64);\n\nimpl Shape for Square {\n    fn area(&self) -> f64 { self.0 * self.0 }\n}\n\nfn main() {\n    let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Square(3.0))];\n    println!(\"{:.1}\", shapes[0].area());\n}",
        "9.0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(692, "Trait Object Safety", "Trait Object Safety یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Object Safety: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Object Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Object Safety\ntrait Shape { fn area(&self) -> f64; }\nstruct Square(f64);\n\nimpl Shape for Square {\n    fn area(&self) -> f64 { self.0 * self.0 }\n}\n\nfn main() {\n    let shapes: Vec<Box<dyn Shape>> = vec![Box::new(Square(3.0))];\n    println!(\"{:.1}\", shapes[0].area());\n}",
        "9.0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(693, "Associated Types", "Associated Types یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Associated Types: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Associated Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Associated Types\ntrait Named { fn name(&self) -> &str; }\ntrait Code: Named {\n    const PREFIX: &'static str;\n    fn code(&self) -> String;\n}\n\nstruct User;\n\nimpl Named for User { fn name(&self) -> &str { \"users\" } }\nimpl Code for User {\n    const PREFIX: &'static str = \"api\";\n    fn code(&self) -> String { format!(\"{}/{}\", Self::PREFIX, self.name()) }\n}\n\nfn main() {\n    println!(\"{}\", User.code());\n}",
        "api/users",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(694, "Associated Constants", "Associated Constants یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Associated Constants: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Associated Constants با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Associated Constants\ntrait Named { fn name(&self) -> &str; }\ntrait Code: Named {\n    const PREFIX: &'static str;\n    fn code(&self) -> String;\n}\n\nstruct User;\n\nimpl Named for User { fn name(&self) -> &str { \"users\" } }\nimpl Code for User {\n    const PREFIX: &'static str = \"api\";\n    fn code(&self) -> String { format!(\"{}/{}\", Self::PREFIX, self.name()) }\n}\n\nfn main() {\n    println!(\"{}\", User.code());\n}",
        "api/users",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(695, "Supertraits", "Supertraits یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Supertraits: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Supertraits با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Supertraits\ntrait Named { fn name(&self) -> &str; }\ntrait Code: Named {\n    const PREFIX: &'static str;\n    fn code(&self) -> String;\n}\n\nstruct User;\n\nimpl Named for User { fn name(&self) -> &str { \"users\" } }\nimpl Code for User {\n    const PREFIX: &'static str = \"api\";\n    fn code(&self) -> String { format!(\"{}/{}\", Self::PREFIX, self.name()) }\n}\n\nfn main() {\n    println!(\"{}\", User.code());\n}",
        "api/users",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(696, "Multiple Trait Implementations", "Multiple Trait Implementations یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Multiple Trait Implementations: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Multiple Trait Implementations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Multiple Trait Implementations\ntrait Describe { fn describe(&self) -> String; }\n\nimpl<T: std::fmt::Display> Describe for T {\n    fn describe(&self) -> String { format!(\"value={}\", self) }\n}\n\nfn main() {\n    println!(\"{}\", 7.describe());\n}",
        "value=7",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(697, "Derive Traits", "Derive Traits یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Derive Traits: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Derive Traits با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Derive Traits\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(698, "Derive Macro", "Derive Macro یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Derive Macro: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Derive Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Derive Macro\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(699, "Custom Derive", "Custom Derive یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Custom Derive: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Custom Derive با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Custom Derive\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(700, "Debug Trait", "Debug Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Debug Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Debug Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Debug Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(701, "Display Trait", "Display Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Display Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Display Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Display Trait\nuse std::fmt;\n\nstruct Point { x: i32, y: i32 }\n\nimpl fmt::Display for Point {\n    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {\n        write!(f, \"({}, {})\", self.x, self.y)\n    }\n}\n\nfn main() {\n    println!(\"{}\", Point { x: 1, y: 2 });\n}",
        "(1, 2)",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(702, "Clone Trait", "Clone Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Clone Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Clone Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Clone Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(703, "Copy Trait", "Copy Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Copy Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Copy Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Copy Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(704, "PartialEq Trait", "PartialEq Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["PartialEq Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در PartialEq Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// PartialEq Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(705, "Eq Trait", "Eq Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Eq Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Eq Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Eq Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(706, "PartialOrd Trait", "PartialOrd Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["PartialOrd Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در PartialOrd Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// PartialOrd Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(707, "Ord Trait", "Ord Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Ord Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Ord Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Ord Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(708, "Default Trait", "Default Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Default Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Default Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Default Trait\n#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Default)]\nstruct Score(u32);\n\nfn main() {\n    let a = Score(5);\n    let b = a;\n    let d = Score::default();\n    println!(\"{:?} {} {}\", a, a == b, d.0);\n}",
        "Score(5) true 0",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(709, "From Trait", "From Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["From Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در From Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// From Trait\nuse std::ops::Deref;\n\nstruct Wrapper(String);\n\nimpl Deref for Wrapper {\n    type Target = str;\n    fn deref(&self) -> &str { &self.0 }\n}\n\nfn main() {\n    let w = Wrapper(\"hello\".to_string());\n    println!(\"{} {}\", w.len(), &*w);\n}",
        "5 hello",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(710, "Into Trait", "Into Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Into Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Into Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Into Trait\nuse std::ops::Deref;\n\nstruct Wrapper(String);\n\nimpl Deref for Wrapper {\n    type Target = str;\n    fn deref(&self) -> &str { &self.0 }\n}\n\nfn main() {\n    let w = Wrapper(\"hello\".to_string());\n    println!(\"{} {}\", w.len(), &*w);\n}",
        "5 hello",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(711, "AsRef Trait", "AsRef Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["AsRef Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در AsRef Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// AsRef Trait\nuse std::ops::Deref;\n\nstruct Wrapper(String);\n\nimpl Deref for Wrapper {\n    type Target = str;\n    fn deref(&self) -> &str { &self.0 }\n}\n\nfn main() {\n    let w = Wrapper(\"hello\".to_string());\n    println!(\"{} {}\", w.len(), &*w);\n}",
        "5 hello",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(712, "AsMut Trait", "AsMut Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["AsMut Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در AsMut Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// AsMut Trait\nuse std::ops::Deref;\n\nstruct Wrapper(String);\n\nimpl Deref for Wrapper {\n    type Target = str;\n    fn deref(&self) -> &str { &self.0 }\n}\n\nfn main() {\n    let w = Wrapper(\"hello\".to_string());\n    println!(\"{} {}\", w.len(), &*w);\n}",
        "5 hello",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(713, "Borrow Trait", "Borrow Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Borrow Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Borrow Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Borrow Trait\nuse std::ops::Deref;\n\nstruct Wrapper(String);\n\nimpl Deref for Wrapper {\n    type Target = str;\n    fn deref(&self) -> &str { &self.0 }\n}\n\nfn main() {\n    let w = Wrapper(\"hello\".to_string());\n    println!(\"{} {}\", w.len(), &*w);\n}",
        "5 hello",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(714, "Deref Trait", "Deref Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Deref Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Deref Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Deref Trait\nuse std::ops::Deref;\n\nstruct Wrapper(String);\n\nimpl Deref for Wrapper {\n    type Target = str;\n    fn deref(&self) -> &str { &self.0 }\n}\n\nfn main() {\n    let w = Wrapper(\"hello\".to_string());\n    println!(\"{} {}\", w.len(), &*w);\n}",
        "5 hello",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(715, "Drop Trait", "Drop Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Drop Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Drop Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Drop Trait\nuse std::ops::Deref;\n\nstruct Wrapper(String);\n\nimpl Deref for Wrapper {\n    type Target = str;\n    fn deref(&self) -> &str { &self.0 }\n}\n\nfn main() {\n    let w = Wrapper(\"hello\".to_string());\n    println!(\"{} {}\", w.len(), &*w);\n}",
        "5 hello",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(716, "Iterator Trait", "Iterator Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Iterator Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Iterator Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Iterator Trait\nstruct Countdown(u32);\n\nimpl Iterator for Countdown {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        if self.0 == 0 {\n            None\n        } else {\n            let v = self.0;\n            self.0 -= 1;\n            Some(v)\n        }\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Countdown(3).collect();\n    println!(\"{:?}\", v);\n}",
        "[3, 2, 1]",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(717, "IntoIterator Trait", "IntoIterator Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["IntoIterator Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در IntoIterator Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// IntoIterator Trait\nstruct Countdown(u32);\n\nimpl Iterator for Countdown {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        if self.0 == 0 {\n            None\n        } else {\n            let v = self.0;\n            self.0 -= 1;\n            Some(v)\n        }\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Countdown(3).collect();\n    println!(\"{:?}\", v);\n}",
        "[3, 2, 1]",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(718, "Send Trait", "Send Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Send Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Send Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Send Trait\nuse std::any::Any;\n\nfn main() {\n    let value: Box<dyn Any> = Box::new(42_i32);\n    println!(\"{}\", value.downcast_ref::<i32>().is_some());\n}",
        "true",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(719, "Sync Trait", "Sync Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Sync Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Sync Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Sync Trait\nuse std::any::Any;\n\nfn main() {\n    let value: Box<dyn Any> = Box::new(42_i32);\n    println!(\"{}\", value.downcast_ref::<i32>().is_some());\n}",
        "true",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(720, "Unpin Trait", "Unpin Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Unpin Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Unpin Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Unpin Trait\nuse std::any::Any;\n\nfn main() {\n    let value: Box<dyn Any> = Box::new(42_i32);\n    println!(\"{}\", value.downcast_ref::<i32>().is_some());\n}",
        "true",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(721, "Sized Trait", "Sized Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Sized Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Sized Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Sized Trait\nuse std::any::Any;\n\nfn main() {\n    let value: Box<dyn Any> = Box::new(42_i32);\n    println!(\"{}\", value.downcast_ref::<i32>().is_some());\n}",
        "true",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(722, "Any Trait", "Any Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Any Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Any Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Any Trait\nuse std::any::Any;\n\nfn main() {\n    let value: Box<dyn Any> = Box::new(42_i32);\n    println!(\"{}\", value.downcast_ref::<i32>().is_some());\n}",
        "true",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(723, "Error Trait", "Error Trait یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Error Trait: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Error Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Error Trait\nuse std::any::Any;\n\nfn main() {\n    let value: Box<dyn Any> = Box::new(42_i32);\n    println!(\"{}\", value.downcast_ref::<i32>().is_some());\n}",
        "true",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(724, "Trait Coherence", "Trait Coherence یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Coherence: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Coherence با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Coherence\ntrait Describe { fn describe(&self) -> String; }\n\nimpl<T: std::fmt::Display> Describe for T {\n    fn describe(&self) -> String { format!(\"value={}\", self) }\n}\n\nfn main() {\n    println!(\"{}\", 7.describe());\n}",
        "value=7",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(725, "Orphan Rule", "Orphan Rule یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Orphan Rule: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Orphan Rule با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Orphan Rule\ntrait Describe { fn describe(&self) -> String; }\n\nimpl<T: std::fmt::Display> Describe for T {\n    fn describe(&self) -> String { format!(\"value={}\", self) }\n}\n\nfn main() {\n    println!(\"{}\", 7.describe());\n}",
        "value=7",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(726, "Blanket Implementations", "Blanket Implementations یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Blanket Implementations: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Blanket Implementations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Blanket Implementations\ntrait Describe { fn describe(&self) -> String; }\n\nimpl<T: std::fmt::Display> Describe for T {\n    fn describe(&self) -> String { format!(\"value={}\", self) }\n}\n\nfn main() {\n    println!(\"{}\", 7.describe());\n}",
        "value=7",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

    add(727, "Trait Best Practices", "Trait Best Practices یکی از درس‌های دورهٔ Rust است. این بخش تعریف و پیاده‌سازی trait، dispatch ایستا و پویا، associated itemها، derive و traitهای استاندارد را پوشش می‌دهد.",
        ["Trait Best Practices: Trait رفتار مشترک را تعریف می‌کند و نوع‌ها آن را پیاده می‌کنند؛ impl Trait و dyn Trait دو سبک dispatch هستند.","در Trait Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Traitهای استاندارد مانند Debug، Display، Clone، From، Iterator و Send/Sync قراردادهای رایج Rust را فراهم می‌کنند."],
        "// Trait Best Practices\ntrait Describe { fn describe(&self) -> String; }\n\nimpl<T: std::fmt::Display> Describe for T {\n    fn describe(&self) -> String { format!(\"value={}\", self) }\n}\n\nfn main() {\n    println!(\"{}\", 7.describe());\n}",
        "value=7",
        "کوچک‌ترین trait با یک مسئولیت مشخص تعریف کنید و برای رفتارهای رایج از derive استفاده کنید.");

})();
