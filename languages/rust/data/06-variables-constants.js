(function () {
    const add = rustGroup("Rust Variables and Constants");

    add(101, "Rust Variables", "Rust Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Rust Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Rust Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Rust Variables\nfn main() {\n    let x = 5;\n    let mut y = 10;\n    y += 1;\n    println!(\"{} {}\", x, y);\n}",
        "5 11",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(102, "Variable Declaration", "Variable Declaration یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Variable Declaration: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Variable Declaration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Variable Declaration\nfn main() {\n    let x = 5;\n    let mut y = 10;\n    y += 1;\n    println!(\"{} {}\", x, y);\n}",
        "5 11",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(103, "Variable Initialization", "Variable Initialization یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Variable Initialization: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Variable Initialization با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Variable Initialization\nfn main() {\n    let x = 5;\n    let mut y = 10;\n    y += 1;\n    println!(\"{} {}\", x, y);\n}",
        "5 11",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(104, "Immutable Variables", "Immutable Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Immutable Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Immutable Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Immutable Variables\nfn main() {\n    let x = 5;\n    let mut y = 10;\n    y += 1;\n    println!(\"{} {}\", x, y);\n}",
        "5 11",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(105, "Mutable Variables", "Mutable Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Mutable Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Mutable Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Mutable Variables\nfn main() {\n    let x = 5;\n    let mut y = 10;\n    y += 1;\n    println!(\"{} {}\", x, y);\n}",
        "5 11",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(106, "mut Keyword", "mut Keyword یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["mut Keyword: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در mut Keyword با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// mut Keyword\nfn main() {\n    let x = 5;\n    let mut y = 10;\n    y += 1;\n    println!(\"{} {}\", x, y);\n}",
        "5 11",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(107, "Variable Naming Rules", "Variable Naming Rules یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Variable Naming Rules: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Variable Naming Rules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Variable Naming Rules\nfn main() {\n    let value = 5;\n    let value = value + 1;\n    {\n        let value = \"inner\";\n        println!(\"{}\", value);\n    }\n    println!(\"{}\", value);\n}",
        "inner\n6",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(108, "Variable Scope", "Variable Scope یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Variable Scope: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Variable Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Variable Scope\nfn main() {\n    let value = 5;\n    let value = value + 1;\n    {\n        let value = \"inner\";\n        println!(\"{}\", value);\n    }\n    println!(\"{}\", value);\n}",
        "inner\n6",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(109, "Variable Shadowing", "Variable Shadowing یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Variable Shadowing: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Variable Shadowing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Variable Shadowing\nfn main() {\n    let value = 5;\n    let value = value + 1;\n    {\n        let value = \"inner\";\n        println!(\"{}\", value);\n    }\n    println!(\"{}\", value);\n}",
        "inner\n6",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(110, "Shadowing vs mutability", "Shadowing vs mutability یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Shadowing vs mutability: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Shadowing vs mutability با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Shadowing vs mutability\nfn main() {\n    let value = 5;\n    let value = value + 1;\n    {\n        let value = \"inner\";\n        println!(\"{}\", value);\n    }\n    println!(\"{}\", value);\n}",
        "inner\n6",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(111, "Multiple Variable Declarations", "Multiple Variable Declarations یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Multiple Variable Declarations: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Multiple Variable Declarations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Multiple Variable Declarations\nfn main() {\n    let value = 5;\n    let value = value + 1;\n    {\n        let value = \"inner\";\n        println!(\"{}\", value);\n    }\n    println!(\"{}\", value);\n}",
        "inner\n6",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(112, "Destructuring Variables", "Destructuring Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Destructuring Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Destructuring Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Destructuring Variables\nfn main() {\n    let (a, b) = (1, 2);\n    let [x, y, z] = [3, 4, 5];\n    println!(\"{} {} {} {} {}\", a, b, x, y, z);\n}",
        "1 2 3 4 5",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(113, "Tuple Destructuring", "Tuple Destructuring یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Tuple Destructuring: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Tuple Destructuring با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Tuple Destructuring\nfn main() {\n    let (a, b) = (1, 2);\n    let [x, y, z] = [3, 4, 5];\n    println!(\"{} {} {} {} {}\", a, b, x, y, z);\n}",
        "1 2 3 4 5",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(114, "Array Destructuring", "Array Destructuring یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Array Destructuring: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Array Destructuring با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Array Destructuring\nfn main() {\n    let (a, b) = (1, 2);\n    let [x, y, z] = [3, 4, 5];\n    println!(\"{} {} {} {} {}\", a, b, x, y, z);\n}",
        "1 2 3 4 5",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(115, "Constant Variables", "Constant Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Constant Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Constant Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Constant Variables\nconst MAX: u32 = 10;\nstatic NAME: &str = \"Rust\";\n\nfn main() {\n    println!(\"{} {}\", MAX, NAME);\n}",
        "10 Rust",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(116, "const Keyword", "const Keyword یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["const Keyword: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در const Keyword با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// const Keyword\nconst MAX: u32 = 10;\nstatic NAME: &str = \"Rust\";\n\nfn main() {\n    println!(\"{} {}\", MAX, NAME);\n}",
        "10 Rust",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(117, "static Variables", "static Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["static Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در static Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// static Variables\nconst MAX: u32 = 10;\nstatic NAME: &str = \"Rust\";\n\nfn main() {\n    println!(\"{} {}\", MAX, NAME);\n}",
        "10 Rust",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(118, "static mut", "static mut یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["static mut: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در static mut با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// static mut\nconst MAX: u32 = 10;\nstatic NAME: &str = \"Rust\";\n\nfn main() {\n    println!(\"{} {}\", MAX, NAME);\n}",
        "10 Rust",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(119, "Constants vs Variables", "Constants vs Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Constants vs Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Constants vs Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Constants vs Variables\nconst MAX: u32 = 10;\nstatic NAME: &str = \"Rust\";\n\nfn main() {\n    println!(\"{} {}\", MAX, NAME);\n}",
        "10 Rust",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(120, "Constants vs Static Variables", "Constants vs Static Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Constants vs Static Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Constants vs Static Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Constants vs Static Variables\nconst MAX: u32 = 10;\nstatic NAME: &str = \"Rust\";\n\nfn main() {\n    println!(\"{} {}\", MAX, NAME);\n}",
        "10 Rust",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(121, "Constant Expressions", "Constant Expressions یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Constant Expressions: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Constant Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Constant Expressions\nconst MAX: u32 = 10;\nstatic NAME: &str = \"Rust\";\n\nfn main() {\n    println!(\"{} {}\", MAX, NAME);\n}",
        "10 Rust",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(122, "Type Annotations", "Type Annotations یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Type Annotations: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Type Annotations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Type Annotations\nfn main() {\n    let x: i32 = 7;\n    let y = 2.5;\n    println!(\"{} {}\", x, y);\n}",
        "7 2.5",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(123, "Type Inference", "Type Inference یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Type Inference: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Type Inference با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Type Inference\nfn main() {\n    let x: i32 = 7;\n    let y = 2.5;\n    println!(\"{} {}\", x, y);\n}",
        "7 2.5",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

    add(124, "Uninitialized Variables", "Uninitialized Variables یکی از درس‌های دورهٔ Rust است. این بخش متغیرها، تغییرپذیری، Shadowing، Destructuring، const و static را توضیح می‌دهد.",
        ["Uninitialized Variables: متغیرها به‌صورت پیش‌فرض نامتغیرند؛ برای تغییر مقدار باید از mut استفاده کرد.","در Uninitialized Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Shadowing متغیر جدیدی با همان نام می‌سازد و نوع آن می‌تواند متفاوت باشد."],
        "// Uninitialized Variables\nfn main() {\n    let x: i32 = 7;\n    let y = 2.5;\n    println!(\"{} {}\", x, y);\n}",
        "7 2.5",
        "تا زمانی که نیاز به تغییر ندارید از let نامتغیر استفاده کنید؛ این کار خطاهای منطقی را کم می‌کند.");

})();
