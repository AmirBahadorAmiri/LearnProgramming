(function () {
    const add = rustGroup("Rust Generics");

    add(656, "Rust Generics", "Rust Generics یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Rust Generics: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Rust Generics با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Rust Generics\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(657, "Generic Types", "Generic Types یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Types: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Types\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(658, "Generic Functions", "Generic Functions یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Functions: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Functions\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(659, "Generic Structs", "Generic Structs یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Structs: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Structs با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Structs\nenum Either<L, R> { Left(L), Right(R) }\nstruct Boxed<T>(T);\n\nimpl<T: std::fmt::Display> Boxed<T> {\n    fn show(&self) { println!(\"{}\", self.0); }\n}\n\nfn main() {\n    let e: Either<i32, &str> = Either::Left(7);\n    match e {\n        Either::Left(v) => println!(\"left {}\", v),\n        Either::Right(s) => println!(\"right {}\", s),\n    }\n    Boxed(\"ok\").show();\n}",
        "left 7\nok",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(660, "Generic Enums", "Generic Enums یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Enums: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Enums با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Enums\nenum Either<L, R> { Left(L), Right(R) }\nstruct Boxed<T>(T);\n\nimpl<T: std::fmt::Display> Boxed<T> {\n    fn show(&self) { println!(\"{}\", self.0); }\n}\n\nfn main() {\n    let e: Either<i32, &str> = Either::Left(7);\n    match e {\n        Either::Left(v) => println!(\"left {}\", v),\n        Either::Right(s) => println!(\"right {}\", s),\n    }\n    Boxed(\"ok\").show();\n}",
        "left 7\nok",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(661, "Generic Methods", "Generic Methods یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Methods: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Methods\nenum Either<L, R> { Left(L), Right(R) }\nstruct Boxed<T>(T);\n\nimpl<T: std::fmt::Display> Boxed<T> {\n    fn show(&self) { println!(\"{}\", self.0); }\n}\n\nfn main() {\n    let e: Either<i32, &str> = Either::Left(7);\n    match e {\n        Either::Left(v) => println!(\"left {}\", v),\n        Either::Right(s) => println!(\"right {}\", s),\n    }\n    Boxed(\"ok\").show();\n}",
        "left 7\nok",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(662, "Generic Parameters", "Generic Parameters یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Parameters: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Parameters\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(663, "Multiple Generic Parameters", "Multiple Generic Parameters یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Multiple Generic Parameters: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Multiple Generic Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Multiple Generic Parameters\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(664, "Generic Implementations", "Generic Implementations یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Implementations: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Implementations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Implementations\nenum Either<L, R> { Left(L), Right(R) }\nstruct Boxed<T>(T);\n\nimpl<T: std::fmt::Display> Boxed<T> {\n    fn show(&self) { println!(\"{}\", self.0); }\n}\n\nfn main() {\n    let e: Either<i32, &str> = Either::Left(7);\n    match e {\n        Either::Left(v) => println!(\"left {}\", v),\n        Either::Right(s) => println!(\"right {}\", s),\n    }\n    Boxed(\"ok\").show();\n}",
        "left 7\nok",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(665, "Generic Constraints", "Generic Constraints یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Constraints: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Constraints با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Constraints\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(666, "Trait Bounds", "Trait Bounds یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Trait Bounds: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Trait Bounds با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Trait Bounds\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(667, "Multiple Trait Bounds", "Multiple Trait Bounds یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Multiple Trait Bounds: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Multiple Trait Bounds با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Multiple Trait Bounds\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(668, "where Clauses", "where Clauses یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["where Clauses: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در where Clauses با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// where Clauses\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(669, "Generic Type Inference", "Generic Type Inference یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Type Inference: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Type Inference با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Type Inference\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(670, "Monomorphization", "Monomorphization یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Monomorphization: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Monomorphization با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Monomorphization\nfn square<T: std::ops::Mul<Output = T> + Copy>(x: T) -> T { x * x }\n\nfn main() {\n    println!(\"{} {}\", square(3), square(1.5));\n}",
        "9 2.25",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(671, "Generic Lifetimes", "Generic Lifetimes یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Lifetimes: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Lifetimes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Lifetimes\nfn first<'a>(items: &'a [i32]) -> &'a i32 { &items[0] }\n\nfn main() {\n    println!(\"{}\", first(&[5, 6]));\n}",
        "5",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(672, "Generic Associated Types", "Generic Associated Types یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Associated Types: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Associated Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Associated Types\ntrait Container {\n    type Item<'a> where Self: 'a;\n    fn get<'a>(&'a self) -> Self::Item<'a>;\n}\n\nimpl Container for String {\n    type Item<'a> = &'a str;\n    fn get<'a>(&'a self) -> &'a str { self.as_str() }\n}\n\nfn main() {\n    let s = String::from(\"hello\");\n    println!(\"{}\", s.get());\n}",
        "hello",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(673, "Const Generics", "Const Generics یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Const Generics: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Const Generics با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Const Generics\nfn first<const N: usize>(arr: [i32; N]) -> i32 { arr[0] }\n\nfn main() {\n    println!(\"{}\", first([4, 5, 6]));\n}",
        "4",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(674, "Generic Defaults", "Generic Defaults یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Defaults: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Defaults با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Defaults\nstruct Wrapper<T = i32>(T);\n\nfn main() {\n    let w: Wrapper = Wrapper(42);\n    println!(\"{}\", w.0);\n}",
        "42",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(675, "PhantomData", "PhantomData یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["PhantomData: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در PhantomData با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// PhantomData\nuse std::marker::PhantomData;\n\nstruct Id<T> {\n    value: u32,\n    _marker: PhantomData<T>,\n}\n\nfn main() {\n    let id: Id<String> = Id { value: 7, _marker: PhantomData };\n    println!(\"{}\", id.value);\n}",
        "7",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(676, "Generic Design Patterns", "Generic Design Patterns یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Design Patterns: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Design Patterns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Design Patterns\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

    add(677, "Generic Best Practices", "Generic Best Practices یکی از درس‌های دورهٔ Rust است. این بخش تابع‌ها، ساختارها و enumهای Generic، trait bound، where، monomorphization، lifetime و const generics را توضیح می‌دهد.",
        ["Generic Best Practices: Generic کد را بدون تکرار برای نوع‌های مختلف قابل استفاده می‌کند و کامپایلر در زمان کامپایل نسخه‌های مشخص را می‌سازد.","در Generic Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Trait boundها مشخص می‌کنند چه قابلیت‌هایی برای پارامتر نوع لازم است؛ where خوانایی قیدهای پیچیده را بهتر می‌کند."],
        "// Generic Best Practices\nuse std::fmt::Display;\n\nfn show<T: Display>(value: T) {\n    println!(\"{}\", value);\n}\n\nfn pair<A, B>(a: A, b: B) -> (A, B) { (a, b) }\n\nfn main() {\n    show(42);\n    let p = pair(\"rust\", 3);\n    println!(\"{} {}\", p.0, p.1);\n}",
        "42\nrust 3",
        "قیدها را فقط به اندازهٔ نیاز تابع اضافه کنید تا API عمومی و قابل استفاده بماند.");

})();
