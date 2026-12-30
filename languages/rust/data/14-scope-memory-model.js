(function () {
    const add = rustGroup("Rust Scope and Memory Model");

    add(331, "Rust Scope", "Rust Scope یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Rust Scope: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Rust Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Rust Scope\nfn main() {\n    let outer = 1;\n    {\n        let inner = 2;\n        println!(\"{} {}\", outer, inner);\n    }\n    println!(\"{}\", outer);\n}",
        "1 2\n1",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(332, "Lexical Scope", "Lexical Scope یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Lexical Scope: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Lexical Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Lexical Scope\nfn main() {\n    let outer = 1;\n    {\n        let inner = 2;\n        println!(\"{} {}\", outer, inner);\n    }\n    println!(\"{}\", outer);\n}",
        "1 2\n1",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(333, "Block Scope", "Block Scope یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Block Scope: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Block Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Block Scope\nfn main() {\n    let outer = 1;\n    {\n        let inner = 2;\n        println!(\"{} {}\", outer, inner);\n    }\n    println!(\"{}\", outer);\n}",
        "1 2\n1",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(334, "Function Scope", "Function Scope یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Function Scope: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Function Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Function Scope\nfn main() {\n    let outer = 1;\n    {\n        let inner = 2;\n        println!(\"{} {}\", outer, inner);\n    }\n    println!(\"{}\", outer);\n}",
        "1 2\n1",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(335, "Module Scope", "Module Scope یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Module Scope: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Module Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Module Scope\nfn main() {\n    let outer = 1;\n    {\n        let inner = 2;\n        println!(\"{} {}\", outer, inner);\n    }\n    println!(\"{}\", outer);\n}",
        "1 2\n1",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(336, "Global Scope", "Global Scope یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Global Scope: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Global Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Global Scope\nfn main() {\n    let outer = 1;\n    {\n        let inner = 2;\n        println!(\"{} {}\", outer, inner);\n    }\n    println!(\"{}\", outer);\n}",
        "1 2\n1",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(337, "Variable Lifetime", "Variable Lifetime یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Variable Lifetime: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Variable Lifetime با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Variable Lifetime\nfn main() {\n    let outer = 1;\n    {\n        let inner = 2;\n        println!(\"{} {}\", outer, inner);\n    }\n    println!(\"{}\", outer);\n}",
        "1 2\n1",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(338, "Stack Memory", "Stack Memory یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Stack Memory: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Stack Memory با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Stack Memory\nfn main() {\n    let stack_value = 5;\n    let heap_value = Box::new(5);\n    println!(\"{} {}\", stack_value, heap_value);\n}",
        "5 5",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(339, "Heap Memory", "Heap Memory یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Heap Memory: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Heap Memory با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Heap Memory\nfn main() {\n    let stack_value = 5;\n    let heap_value = Box::new(5);\n    println!(\"{} {}\", stack_value, heap_value);\n}",
        "5 5",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(340, "Stack vs Heap", "Stack vs Heap یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Stack vs Heap: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Stack vs Heap با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Stack vs Heap\nfn main() {\n    let stack_value = 5;\n    let heap_value = Box::new(5);\n    println!(\"{} {}\", stack_value, heap_value);\n}",
        "5 5",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(341, "Memory Allocation", "Memory Allocation یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Memory Allocation: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Memory Allocation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Memory Allocation\nfn main() {\n    let stack_value = 5;\n    let heap_value = Box::new(5);\n    println!(\"{} {}\", stack_value, heap_value);\n}",
        "5 5",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(342, "Memory Deallocation", "Memory Deallocation یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Memory Deallocation: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Memory Deallocation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Memory Deallocation\nfn main() {\n    let stack_value = 5;\n    let heap_value = Box::new(5);\n    println!(\"{} {}\", stack_value, heap_value);\n}",
        "5 5",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(343, "Resource Management", "Resource Management یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Resource Management: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Resource Management با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Resource Management\nfn main() {\n    let stack_value = 5;\n    let heap_value = Box::new(5);\n    println!(\"{} {}\", stack_value, heap_value);\n}",
        "5 5",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(344, "RAII", "RAII یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["RAII: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در RAII با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// RAII\nfn main() {\n    let stack_value = 5;\n    let heap_value = Box::new(5);\n    println!(\"{} {}\", stack_value, heap_value);\n}",
        "5 5",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(345, "Drop Scope", "Drop Scope یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Drop Scope: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Drop Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Drop Scope\nstruct Guard(&'static str);\n\nimpl Drop for Guard {\n    fn drop(&mut self) {\n        println!(\"dropping {}\", self.0);\n    }\n}\n\nfn main() {\n    let _a = Guard(\"first\");\n    let _b = Guard(\"second\");\n}",
        "dropping second\ndropping first",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(346, "Drop Trait", "Drop Trait یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Drop Trait: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Drop Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Drop Trait\nstruct Guard(&'static str);\n\nimpl Drop for Guard {\n    fn drop(&mut self) {\n        println!(\"dropping {}\", self.0);\n    }\n}\n\nfn main() {\n    let _a = Guard(\"first\");\n    let _b = Guard(\"second\");\n}",
        "dropping second\ndropping first",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(347, "Destructors", "Destructors یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Destructors: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Destructors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Destructors\nstruct Guard(&'static str);\n\nimpl Drop for Guard {\n    fn drop(&mut self) {\n        println!(\"dropping {}\", self.0);\n    }\n}\n\nfn main() {\n    let _a = Guard(\"first\");\n    let _b = Guard(\"second\");\n}",
        "dropping second\ndropping first",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(348, "Drop Order", "Drop Order یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Drop Order: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Drop Order با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Drop Order\nstruct Guard(&'static str);\n\nimpl Drop for Guard {\n    fn drop(&mut self) {\n        println!(\"dropping {}\", self.0);\n    }\n}\n\nfn main() {\n    let _a = Guard(\"first\");\n    let _b = Guard(\"second\");\n}",
        "dropping second\ndropping first",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(349, "Memory Layout", "Memory Layout یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Memory Layout: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Memory Layout با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Memory Layout\nuse std::mem::size_of;\n\nstruct Empty;\n\nfn main() {\n    let x: u8 = 0;\n    let y: u32 = 0;\n    println!(\"{} {} {}\", size_of::<Empty>(), size_of_val(&x), size_of_val(&y));\n}",
        "0 1 4",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(350, "Alignment", "Alignment یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Alignment: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Alignment با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Alignment\nuse std::mem::size_of;\n\nstruct Empty;\n\nfn main() {\n    let x: u8 = 0;\n    let y: u32 = 0;\n    println!(\"{} {} {}\", size_of::<Empty>(), size_of_val(&x), size_of_val(&y));\n}",
        "0 1 4",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(351, "Padding", "Padding یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Padding: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Padding با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Padding\nuse std::mem::size_of;\n\nstruct Empty;\n\nfn main() {\n    let x: u8 = 0;\n    let y: u32 = 0;\n    println!(\"{} {} {}\", size_of::<Empty>(), size_of_val(&x), size_of_val(&y));\n}",
        "0 1 4",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(352, "Sized Types", "Sized Types یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Sized Types: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Sized Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Sized Types\nuse std::mem::size_of;\n\nstruct Empty;\n\nfn main() {\n    let x: u8 = 0;\n    let y: u32 = 0;\n    println!(\"{} {} {}\", size_of::<Empty>(), size_of_val(&x), size_of_val(&y));\n}",
        "0 1 4",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(353, "Dynamically Sized Types", "Dynamically Sized Types یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Dynamically Sized Types: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Dynamically Sized Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Dynamically Sized Types\nuse std::mem::size_of;\n\nstruct Empty;\n\nfn main() {\n    let x: u8 = 0;\n    let y: u32 = 0;\n    println!(\"{} {} {}\", size_of::<Empty>(), size_of_val(&x), size_of_val(&y));\n}",
        "0 1 4",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

    add(354, "Zero-Sized Types", "Zero-Sized Types یکی از درس‌های دورهٔ Rust است. این بخش دامنهٔ متغیر، stack و heap، چرخهٔ عمر، RAII، Drop و چیدمان حافظه را توضیح می‌دهد.",
        ["Zero-Sized Types: هر مقدار در یک scope مالکیت دارد و با خروج از scope، Drop آن اجرا و حافظه آزاد می‌شود.","در Zero-Sized Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","نوع‌های Sized اندازهٔ ثابت در زمان کامپایل دارند؛ DSTها مثل str پشت اشاره‌گر استفاده می‌شوند و ZSTها اندازهٔ صفر دارند."],
        "// Zero-Sized Types\nuse std::mem::size_of;\n\nstruct Empty;\n\nfn main() {\n    let x: u8 = 0;\n    let y: u32 = 0;\n    println!(\"{} {} {}\", size_of::<Empty>(), size_of_val(&x), size_of_val(&y));\n}",
        "0 1 4",
        "برای مدیریت منابع از RAII و Drop استفاده کنید؛ نیازی به آزادسازی دستی حافظه نیست.");

})();
