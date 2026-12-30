(function () {
    const add = rustGroup("Rust Structs and Methods");

    add(581, "Rust Structs", "Rust Structs یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Rust Structs: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Rust Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Rust Structs\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(582, "What is a Struct?", "What is a Struct? یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["What is a Struct?: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در What is a Struct? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// What is a Struct?\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(583, "Defining Structs", "Defining Structs یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Defining Structs: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Defining Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Defining Structs\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(584, "Creating Struct Instances", "Creating Struct Instances یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Creating Struct Instances: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Creating Struct Instances با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Creating Struct Instances\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(585, "Accessing Struct Fields", "Accessing Struct Fields یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Accessing Struct Fields: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Accessing Struct Fields با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Accessing Struct Fields\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(586, "Modifying Struct Fields", "Modifying Struct Fields یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Modifying Struct Fields: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Modifying Struct Fields با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Modifying Struct Fields\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(587, "Mutable Structs", "Mutable Structs یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Mutable Structs: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Mutable Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Mutable Structs\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(588, "Struct Initialization", "Struct Initialization یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Initialization: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Initialization با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Initialization\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(589, "Field Init Shorthand", "Field Init Shorthand یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Field Init Shorthand: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Field Init Shorthand با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Field Init Shorthand\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(590, "Struct Update Syntax", "Struct Update Syntax یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Update Syntax: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Update Syntax با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Update Syntax\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(591, "Tuple Structs", "Tuple Structs یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Tuple Structs: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Tuple Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Tuple Structs\nstruct Point(i32, i32);\nstruct Marker;\nstruct Rect { origin: Point, size: (i32, i32) }\n\nfn main() {\n    let r = Rect { origin: Point(1, 2), size: (4, 5) };\n    let Rect { origin: Point(x, y), size: (w, h) } = r;\n    let _m = Marker;\n    println!(\"{} {} {} {}\", x, y, w, h);\n}",
        "1 2 4 5",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(592, "Unit-Like Structs", "Unit-Like Structs یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Unit-Like Structs: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Unit-Like Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Unit-Like Structs\nstruct Point(i32, i32);\nstruct Marker;\nstruct Rect { origin: Point, size: (i32, i32) }\n\nfn main() {\n    let r = Rect { origin: Point(1, 2), size: (4, 5) };\n    let Rect { origin: Point(x, y), size: (w, h) } = r;\n    let _m = Marker;\n    println!(\"{} {} {} {}\", x, y, w, h);\n}",
        "1 2 4 5",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(593, "Nested Structs", "Nested Structs یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Nested Structs: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Nested Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Nested Structs\nstruct Point(i32, i32);\nstruct Marker;\nstruct Rect { origin: Point, size: (i32, i32) }\n\nfn main() {\n    let r = Rect { origin: Point(1, 2), size: (4, 5) };\n    let Rect { origin: Point(x, y), size: (w, h) } = r;\n    let _m = Marker;\n    println!(\"{} {} {} {}\", x, y, w, h);\n}",
        "1 2 4 5",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(594, "Struct Destructuring", "Struct Destructuring یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Destructuring: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Destructuring با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Destructuring\nstruct Point(i32, i32);\nstruct Marker;\nstruct Rect { origin: Point, size: (i32, i32) }\n\nfn main() {\n    let r = Rect { origin: Point(1, 2), size: (4, 5) };\n    let Rect { origin: Point(x, y), size: (w, h) } = r;\n    let _m = Marker;\n    println!(\"{} {} {} {}\", x, y, w, h);\n}",
        "1 2 4 5",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(595, "Struct Patterns", "Struct Patterns یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Patterns: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Patterns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Patterns\nstruct Point(i32, i32);\nstruct Marker;\nstruct Rect { origin: Point, size: (i32, i32) }\n\nfn main() {\n    let r = Rect { origin: Point(1, 2), size: (4, 5) };\n    let Rect { origin: Point(x, y), size: (w, h) } = r;\n    let _m = Marker;\n    println!(\"{} {} {} {}\", x, y, w, h);\n}",
        "1 2 4 5",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(596, "Struct Ownership", "Struct Ownership یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Ownership: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Ownership با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Ownership\nmod models {\n    pub struct Item {\n        pub name: String,\n        price: i32,\n    }\n    impl Item {\n        pub fn new(name: &str, price: i32) -> Self {\n            Self { name: name.to_string(), price }\n        }\n        pub fn price(&self) -> i32 { self.price }\n    }\n    impl Item {\n        pub fn label(&self) -> String { format!(\"{}:{}\", self.name, self.price()) }\n    }\n}\n\nfn main() {\n    let item = models::Item::new(\"book\", 50);\n    println!(\"{}\", item.label());\n}",
        "book:50",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(597, "Struct References", "Struct References یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct References: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct References\nmod models {\n    pub struct Item {\n        pub name: String,\n        price: i32,\n    }\n    impl Item {\n        pub fn new(name: &str, price: i32) -> Self {\n            Self { name: name.to_string(), price }\n        }\n        pub fn price(&self) -> i32 { self.price }\n    }\n    impl Item {\n        pub fn label(&self) -> String { format!(\"{}:{}\", self.name, self.price()) }\n    }\n}\n\nfn main() {\n    let item = models::Item::new(\"book\", 50);\n    println!(\"{}\", item.label());\n}",
        "book:50",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(598, "Struct Methods", "Struct Methods یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Methods: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Methods\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(599, "impl Blocks", "impl Blocks یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["impl Blocks: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در impl Blocks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// impl Blocks\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(600, "Defining Methods", "Defining Methods یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Defining Methods: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Defining Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Defining Methods\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(601, "Method Syntax", "Method Syntax یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Method Syntax: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Method Syntax با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Method Syntax\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(602, "The self Parameter", "The self Parameter یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["The self Parameter: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در The self Parameter با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// The self Parameter\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(603, "&self", "&self یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["&self: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در &self با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// &self\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(604, "&mut self", "&mut self یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["&mut self: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در &mut self با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// &mut self\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(605, "self", "self یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["self: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در self با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// self\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(606, "Associated Functions", "Associated Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Associated Functions: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Associated Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Associated Functions\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(607, "Constructors", "Constructors یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Constructors: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Constructors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Constructors\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(608, "Methods with Parameters", "Methods with Parameters یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Methods with Parameters: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Methods with Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Methods with Parameters\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(609, "Methods with Return Values", "Methods with Return Values یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Methods with Return Values: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Methods with Return Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Methods with Return Values\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(610, "Methods That Modify Fields", "Methods That Modify Fields یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Methods That Modify Fields: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Methods That Modify Fields با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Methods That Modify Fields\nstruct User {\n    name: String,\n    age: u8,\n}\n\nimpl User {\n    fn new(name: &str, age: u8) -> Self {\n        Self { name: name.to_string(), age }\n    }\n    fn birthday(&mut self) {\n        self.age += 1;\n    }\n    fn info(&self) -> String {\n        format!(\"{}: {}\", self.name, self.age)\n    }\n}\n\nfn main() {\n    let mut u = User::new(\"Ali\", 20);\n    u.birthday();\n    println!(\"{}\", u.info());\n}",
        "Ali: 21",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(611, "Multiple impl Blocks", "Multiple impl Blocks یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Multiple impl Blocks: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Multiple impl Blocks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Multiple impl Blocks\nmod models {\n    pub struct Item {\n        pub name: String,\n        price: i32,\n    }\n    impl Item {\n        pub fn new(name: &str, price: i32) -> Self {\n            Self { name: name.to_string(), price }\n        }\n        pub fn price(&self) -> i32 { self.price }\n    }\n    impl Item {\n        pub fn label(&self) -> String { format!(\"{}:{}\", self.name, self.price()) }\n    }\n}\n\nfn main() {\n    let item = models::Item::new(\"book\", 50);\n    println!(\"{}\", item.label());\n}",
        "book:50",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(612, "Generic Structs", "Generic Structs یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Generic Structs: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Generic Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Generic Structs\nstruct Pair<T> {\n    left: T,\n    right: T,\n}\n\nimpl<T: std::fmt::Display> Pair<T> {\n    fn show(&self) {\n        println!(\"({}, {})\", self.left, self.right);\n    }\n}\n\nfn main() {\n    let p = Pair { left: 1, right: 2 };\n    p.show();\n}",
        "(1, 2)",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(613, "Struct Visibility", "Struct Visibility یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Visibility: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Visibility با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Visibility\nmod models {\n    pub struct Item {\n        pub name: String,\n        price: i32,\n    }\n    impl Item {\n        pub fn new(name: &str, price: i32) -> Self {\n            Self { name: name.to_string(), price }\n        }\n        pub fn price(&self) -> i32 { self.price }\n    }\n    impl Item {\n        pub fn label(&self) -> String { format!(\"{}:{}\", self.name, self.price()) }\n    }\n}\n\nfn main() {\n    let item = models::Item::new(\"book\", 50);\n    println!(\"{}\", item.label());\n}",
        "book:50",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

    add(614, "Struct Best Practices", "Struct Best Practices یکی از درس‌های دورهٔ Rust است. این بخش تعریف struct، نمونه‌سازی، فیلدها، ساختارهای تاپلی و واحدی، impl و متدهای self را پوشش می‌دهد.",
        ["Struct Best Practices: Struct داده‌های مرتبط را با فیلدهای نام‌دار یا موقعیتی گروه‌بندی می‌کند و impl رفتار آن را تعریف می‌کند.","در Struct Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","متدها با &self (خواندن)، &mut self (تغییر) یا self (مصرف) گرفته می‌شوند و توابع associate با Self سازنده می‌سازند."],
        "// Struct Best Practices\nmod models {\n    pub struct Item {\n        pub name: String,\n        price: i32,\n    }\n    impl Item {\n        pub fn new(name: &str, price: i32) -> Self {\n            Self { name: name.to_string(), price }\n        }\n        pub fn price(&self) -> i32 { self.price }\n    }\n    impl Item {\n        pub fn label(&self) -> String { format!(\"{}:{}\", self.name, self.price()) }\n    }\n}\n\nfn main() {\n    let item = models::Item::new(\"book\", 50);\n    println!(\"{}\", item.label());\n}",
        "book:50",
        "برای نوع‌های داده‌ای عمومی از فیلدهای خصوصی و متدهای سازنده استفاده کنید تا تغییرات داخلی را کنترل کنید.");

})();
