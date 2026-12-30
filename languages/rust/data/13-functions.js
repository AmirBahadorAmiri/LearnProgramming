(function () {
    const add = rustGroup("Rust Functions");

    add(300, "Rust Functions", "Rust Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Rust Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Rust Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Rust Functions\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(301, "Defining Functions", "Defining Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Defining Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Defining Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Defining Functions\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(302, "Calling Functions", "Calling Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Calling Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Calling Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Calling Functions\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(303, "Function Parameters", "Function Parameters یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Parameters: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Parameters\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(304, "Function Arguments", "Function Arguments یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Arguments: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Arguments با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Arguments\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(305, "Function Return Types", "Function Return Types یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Return Types: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Return Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Return Types\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(306, "Returning Values", "Returning Values یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Returning Values: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Returning Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Returning Values\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(307, "Implicit Returns", "Implicit Returns یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Implicit Returns: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Implicit Returns با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Implicit Returns\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(308, "Explicit Return", "Explicit Return یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Explicit Return: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Explicit Return با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Explicit Return\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(309, "Multiple Parameters", "Multiple Parameters یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Multiple Parameters: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Multiple Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Multiple Parameters\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(310, "Multiple Return Values", "Multiple Return Values یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Multiple Return Values: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Multiple Return Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Multiple Return Values\nfn min_max(a: i32, b: i32) -> (i32, i32) {\n    if a < b { (a, b) } else { (b, a) }\n}\n\nfn main() {\n    let (min, max) = min_max(9, 4);\n    println!(\"{} {}\", min, max);\n}",
        "4 9",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(311, "Tuple Return Values", "Tuple Return Values یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Tuple Return Values: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Tuple Return Values با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Tuple Return Values\nfn min_max(a: i32, b: i32) -> (i32, i32) {\n    if a < b { (a, b) } else { (b, a) }\n}\n\nfn main() {\n    let (min, max) = min_max(9, 4);\n    println!(\"{} {}\", min, max);\n}",
        "4 9",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(312, "Function Expressions", "Function Expressions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Expressions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Expressions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Expressions\nstatic GLOBAL: i32 = 100;\n\nfn main() {\n    fn double(x: i32) -> i32 { x * 2 }\n    let local = double(5);\n    println!(\"{} {}\", local, GLOBAL);\n}",
        "10 100",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(313, "Function Scope", "Function Scope یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Scope: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Scope\nstatic GLOBAL: i32 = 100;\n\nfn main() {\n    fn double(x: i32) -> i32 { x * 2 }\n    let local = double(5);\n    println!(\"{} {}\", local, GLOBAL);\n}",
        "10 100",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(314, "Local Variables", "Local Variables یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Local Variables: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Local Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Local Variables\nstatic GLOBAL: i32 = 100;\n\nfn main() {\n    fn double(x: i32) -> i32 { x * 2 }\n    let local = double(5);\n    println!(\"{} {}\", local, GLOBAL);\n}",
        "10 100",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(315, "Global Variables", "Global Variables یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Global Variables: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Global Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Global Variables\nstatic GLOBAL: i32 = 100;\n\nfn main() {\n    fn double(x: i32) -> i32 { x * 2 }\n    let local = double(5);\n    println!(\"{} {}\", local, GLOBAL);\n}",
        "10 100",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(316, "Function Signatures", "Function Signatures یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Signatures: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Signatures با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Signatures\nfn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!(\"{}\", add(2, 3));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(317, "Function Type", "Function Type یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Type: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Type با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Type\nfn add_one(x: i32) -> i32 { x + 1 }\nfn apply(f: fn(i32) -> i32, x: i32) -> i32 { f(x) }\n\nfn main() {\n    let f: fn(i32) -> i32 = add_one;\n    println!(\"{}\", apply(f, 4));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(318, "Function Pointers", "Function Pointers یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Pointers: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Pointers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Pointers\nfn add_one(x: i32) -> i32 { x + 1 }\nfn apply(f: fn(i32) -> i32, x: i32) -> i32 { f(x) }\n\nfn main() {\n    let f: fn(i32) -> i32 = add_one;\n    println!(\"{}\", apply(f, 4));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(319, "Higher-Order Functions", "Higher-Order Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Higher-Order Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Higher-Order Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Higher-Order Functions\nfn add_one(x: i32) -> i32 { x + 1 }\nfn apply(f: fn(i32) -> i32, x: i32) -> i32 { f(x) }\n\nfn main() {\n    let f: fn(i32) -> i32 = add_one;\n    println!(\"{}\", apply(f, 4));\n}",
        "5",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(320, "Recursive Functions", "Recursive Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Recursive Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Recursive Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Recursive Functions\nfn factorial(n: u32) -> u32 {\n    if n <= 1 { 1 } else { n * factorial(n - 1) }\n}\n\nfn main() {\n    println!(\"{}\", factorial(5));\n}",
        "120",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(321, "Recursion", "Recursion یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Recursion: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Recursion با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Recursion\nfn factorial(n: u32) -> u32 {\n    if n <= 1 { 1 } else { n * factorial(n - 1) }\n}\n\nfn main() {\n    println!(\"{}\", factorial(5));\n}",
        "120",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(322, "Nested Functions", "Nested Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Nested Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Nested Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Nested Functions\nstatic GLOBAL: i32 = 100;\n\nfn main() {\n    fn double(x: i32) -> i32 { x * 2 }\n    let local = double(5);\n    println!(\"{} {}\", local, GLOBAL);\n}",
        "10 100",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(323, "Diverging Functions", "Diverging Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Diverging Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Diverging Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Diverging Functions\nfn fail() -> ! {\n    panic!(\"always fails\")\n}\n\nfn main() {\n    if false {\n        fail();\n    }\n    println!(\"still running\");\n}",
        "still running",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(324, "Generic Functions", "Generic Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Generic Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Generic Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Generic Functions\nfn identity<T>(value: T) -> T {\n    value\n}\n\nfn main() {\n    println!(\"{}\", identity(42));\n}",
        "42",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(325, "Associated Functions", "Associated Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Associated Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Associated Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Associated Functions\nstruct Counter { value: i32 }\n\nimpl Counter {\n    fn new() -> Self { Counter { value: 0 } }\n    fn inc(&mut self) { self.value += 1; }\n}\n\nfn main() {\n    let mut c = Counter::new();\n    c.inc();\n    println!(\"{}\", c.value);\n}",
        "1",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(326, "Methods vs Functions", "Methods vs Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Methods vs Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Methods vs Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Methods vs Functions\nstruct Counter { value: i32 }\n\nimpl Counter {\n    fn new() -> Self { Counter { value: 0 } }\n    fn inc(&mut self) { self.value += 1; }\n}\n\nfn main() {\n    let mut c = Counter::new();\n    c.inc();\n    println!(\"{}\", c.value);\n}",
        "1",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(327, "Function Visibility", "Function Visibility یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Visibility: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Visibility با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Visibility\nstruct Counter { value: i32 }\n\nimpl Counter {\n    fn new() -> Self { Counter { value: 0 } }\n    fn inc(&mut self) { self.value += 1; }\n}\n\nfn main() {\n    let mut c = Counter::new();\n    c.inc();\n    println!(\"{}\", c.value);\n}",
        "1",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(328, "Function Attributes", "Function Attributes یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Function Attributes: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Function Attributes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Function Attributes\nstruct Counter { value: i32 }\n\nimpl Counter {\n    fn new() -> Self { Counter { value: 0 } }\n    fn inc(&mut self) { self.value += 1; }\n}\n\nfn main() {\n    let mut c = Counter::new();\n    c.inc();\n    println!(\"{}\", c.value);\n}",
        "1",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(329, "Inline Functions", "Inline Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Inline Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Inline Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Inline Functions\nstruct Counter { value: i32 }\n\nimpl Counter {\n    fn new() -> Self { Counter { value: 0 } }\n    fn inc(&mut self) { self.value += 1; }\n}\n\nfn main() {\n    let mut c = Counter::new();\n    c.inc();\n    println!(\"{}\", c.value);\n}",
        "1",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

    add(330, "Never-Returning Functions", "Never-Returning Functions یکی از درس‌های دورهٔ Rust است. این بخش تعریف و فراخوانی تابع، پارامترها، مقدار بازگشتی، تابع‌های مرتبه‌بالا، بازگشتی و Generic را پوشش می‌دهد.",
        ["Never-Returning Functions: آخرین عبارت بدون سمی‌کولون مقدار بازگشتی تابع است و return برای بازگشت زودهنگام به کار می‌رود.","در Never-Returning Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","تابع‌ها می‌توانند به‌صورت مقدار در متغیر ذخیره شوند و fn pointer یا generic parameter بگیرند."],
        "// Never-Returning Functions\nfn fail() -> ! {\n    panic!(\"always fails\")\n}\n\nfn main() {\n    if false {\n        fail();\n    }\n    println!(\"still running\");\n}",
        "still running",
        "مسئولیت هر تابع را کوچک نگه دارید و ورودی‌ها را با انواع دقیق مشخص کنید.");

})();
