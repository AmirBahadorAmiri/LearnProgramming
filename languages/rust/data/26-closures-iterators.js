(function () {
    const add = rustGroup("Rust Closures and Iterators");

    add(728, "Rust Closures", "Rust Closures یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Rust Closures: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Rust Closures با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Rust Closures\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(729, "What is a Closure?", "What is a Closure? یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["What is a Closure?: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در What is a Closure? با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// What is a Closure?\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(730, "Closure Syntax", "Closure Syntax یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closure Syntax: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closure Syntax با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closure Syntax\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(731, "Closure Parameters", "Closure Parameters یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closure Parameters: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closure Parameters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closure Parameters\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(732, "Closure Return Types", "Closure Return Types یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closure Return Types: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closure Return Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closure Return Types\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(733, "Closure Type Inference", "Closure Type Inference یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closure Type Inference: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closure Type Inference با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closure Type Inference\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(734, "Capturing Variables", "Capturing Variables یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Capturing Variables: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Capturing Variables با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Capturing Variables\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(735, "Immutable Capture", "Immutable Capture یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Immutable Capture: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Immutable Capture با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Immutable Capture\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(736, "Mutable Capture", "Mutable Capture یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Mutable Capture: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Mutable Capture با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Mutable Capture\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(737, "Move Closures", "Move Closures یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Move Closures: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Move Closures با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Move Closures\nfn main() {\n    let text = String::from(\"hello\");\n    let show = move || println!(\"{}\", text);\n    show();\n}",
        "hello",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(738, "Closure Environment", "Closure Environment یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closure Environment: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closure Environment با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closure Environment\nfn main() {\n    let text = String::from(\"hello\");\n    let show = move || println!(\"{}\", text);\n    show();\n}",
        "hello",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(739, "Fn Trait", "Fn Trait یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Fn Trait: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Fn Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Fn Trait\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(740, "FnMut Trait", "FnMut Trait یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["FnMut Trait: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در FnMut Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// FnMut Trait\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(741, "FnOnce Trait", "FnOnce Trait یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["FnOnce Trait: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در FnOnce Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// FnOnce Trait\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(742, "Closure as Function Argument", "Closure as Function Argument یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closure as Function Argument: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closure as Function Argument با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closure as Function Argument\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(743, "Returning Closures", "Returning Closures یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Returning Closures: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Returning Closures با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Returning Closures\nfn make_adder(n: i32) -> impl Fn(i32) -> i32 {\n    move |x| x + n\n}\n\nfn main() {\n    let add5 = make_adder(5);\n    println!(\"{}\", add5(3));\n}",
        "8",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(744, "Closures and Ownership", "Closures and Ownership یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closures and Ownership: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closures and Ownership با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closures and Ownership\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(745, "Closures and Lifetimes", "Closures and Lifetimes یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closures and Lifetimes: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closures and Lifetimes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closures and Lifetimes\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(746, "Closure Performance", "Closure Performance یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Closure Performance: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Closure Performance با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Closure Performance\nfn main() {\n    let mut count = 0;\n    let mut add = |n: i32| {\n        count += n;\n        count\n    };\n    println!(\"{}\", add(2));\n    let values = vec![1, 2, 3];\n    let sum: i32 = values.iter().map(|x| x * 2).sum();\n    println!(\"{}\", sum);\n}",
        "2\n12",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(747, "Rust Iterators", "Rust Iterators یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Rust Iterators: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Rust Iterators با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Rust Iterators\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(748, "Iterator Trait", "Iterator Trait یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Iterator Trait: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Iterator Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Iterator Trait\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(749, "Creating Iterators", "Creating Iterators یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Creating Iterators: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Creating Iterators با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Creating Iterators\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(750, "iter()", "iter() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["iter(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در iter() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// iter()\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(751, "iter_mut()", "iter_mut() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["iter_mut(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در iter_mut() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// iter_mut()\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(752, "into_iter()", "into_iter() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["into_iter(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در into_iter() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// into_iter()\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(753, "Iterator Methods", "Iterator Methods یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Iterator Methods: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Iterator Methods با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Iterator Methods\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(754, "next()", "next() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["next(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در next() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// next()\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(755, "map()", "map() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["map(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در map() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// map()\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(756, "filter()", "filter() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["filter(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در filter() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// filter()\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(757, "filter_map()", "filter_map() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["filter_map(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در filter_map() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// filter_map()\nfn main() {\n    let even: Vec<i32> = vec![1, 2, 3, 4].into_iter().filter_map(|x| if x % 2 == 0 { Some(x) } else { None }).collect();\n    let flat: Vec<i32> = vec![vec![1, 2], vec![3]].into_iter().flatten().collect();\n    let pairs: Vec<(usize, i32)> = vec![10, 20].into_iter().enumerate().collect();\n    let zipped: Vec<i32> = vec![1, 2].into_iter().zip(vec![3, 4]).map(|(x, y)| x + y).collect();\n    let chained: Vec<i32> = vec![1].into_iter().chain(vec![2, 3]).collect();\n    println!(\"{:?} {:?} {:?} {:?} {:?}\", even, flat, pairs, zipped, chained);\n}",
        "[2, 4] [1, 2, 3] [(0, 10), (1, 20)] [4, 6] [1, 2, 3]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(758, "flat_map()", "flat_map() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["flat_map(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در flat_map() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// flat_map()\nfn main() {\n    let even: Vec<i32> = vec![1, 2, 3, 4].into_iter().filter_map(|x| if x % 2 == 0 { Some(x) } else { None }).collect();\n    let flat: Vec<i32> = vec![vec![1, 2], vec![3]].into_iter().flatten().collect();\n    let pairs: Vec<(usize, i32)> = vec![10, 20].into_iter().enumerate().collect();\n    let zipped: Vec<i32> = vec![1, 2].into_iter().zip(vec![3, 4]).map(|(x, y)| x + y).collect();\n    let chained: Vec<i32> = vec![1].into_iter().chain(vec![2, 3]).collect();\n    println!(\"{:?} {:?} {:?} {:?} {:?}\", even, flat, pairs, zipped, chained);\n}",
        "[2, 4] [1, 2, 3] [(0, 10), (1, 20)] [4, 6] [1, 2, 3]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(759, "flatten()", "flatten() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["flatten(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در flatten() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// flatten()\nfn main() {\n    let even: Vec<i32> = vec![1, 2, 3, 4].into_iter().filter_map(|x| if x % 2 == 0 { Some(x) } else { None }).collect();\n    let flat: Vec<i32> = vec![vec![1, 2], vec![3]].into_iter().flatten().collect();\n    let pairs: Vec<(usize, i32)> = vec![10, 20].into_iter().enumerate().collect();\n    let zipped: Vec<i32> = vec![1, 2].into_iter().zip(vec![3, 4]).map(|(x, y)| x + y).collect();\n    let chained: Vec<i32> = vec![1].into_iter().chain(vec![2, 3]).collect();\n    println!(\"{:?} {:?} {:?} {:?} {:?}\", even, flat, pairs, zipped, chained);\n}",
        "[2, 4] [1, 2, 3] [(0, 10), (1, 20)] [4, 6] [1, 2, 3]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(760, "enumerate()", "enumerate() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["enumerate(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در enumerate() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// enumerate()\nfn main() {\n    let even: Vec<i32> = vec![1, 2, 3, 4].into_iter().filter_map(|x| if x % 2 == 0 { Some(x) } else { None }).collect();\n    let flat: Vec<i32> = vec![vec![1, 2], vec![3]].into_iter().flatten().collect();\n    let pairs: Vec<(usize, i32)> = vec![10, 20].into_iter().enumerate().collect();\n    let zipped: Vec<i32> = vec![1, 2].into_iter().zip(vec![3, 4]).map(|(x, y)| x + y).collect();\n    let chained: Vec<i32> = vec![1].into_iter().chain(vec![2, 3]).collect();\n    println!(\"{:?} {:?} {:?} {:?} {:?}\", even, flat, pairs, zipped, chained);\n}",
        "[2, 4] [1, 2, 3] [(0, 10), (1, 20)] [4, 6] [1, 2, 3]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(761, "zip()", "zip() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["zip(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در zip() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// zip()\nfn main() {\n    let even: Vec<i32> = vec![1, 2, 3, 4].into_iter().filter_map(|x| if x % 2 == 0 { Some(x) } else { None }).collect();\n    let flat: Vec<i32> = vec![vec![1, 2], vec![3]].into_iter().flatten().collect();\n    let pairs: Vec<(usize, i32)> = vec![10, 20].into_iter().enumerate().collect();\n    let zipped: Vec<i32> = vec![1, 2].into_iter().zip(vec![3, 4]).map(|(x, y)| x + y).collect();\n    let chained: Vec<i32> = vec![1].into_iter().chain(vec![2, 3]).collect();\n    println!(\"{:?} {:?} {:?} {:?} {:?}\", even, flat, pairs, zipped, chained);\n}",
        "[2, 4] [1, 2, 3] [(0, 10), (1, 20)] [4, 6] [1, 2, 3]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(762, "chain()", "chain() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["chain(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در chain() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// chain()\nfn main() {\n    let even: Vec<i32> = vec![1, 2, 3, 4].into_iter().filter_map(|x| if x % 2 == 0 { Some(x) } else { None }).collect();\n    let flat: Vec<i32> = vec![vec![1, 2], vec![3]].into_iter().flatten().collect();\n    let pairs: Vec<(usize, i32)> = vec![10, 20].into_iter().enumerate().collect();\n    let zipped: Vec<i32> = vec![1, 2].into_iter().zip(vec![3, 4]).map(|(x, y)| x + y).collect();\n    let chained: Vec<i32> = vec![1].into_iter().chain(vec![2, 3]).collect();\n    println!(\"{:?} {:?} {:?} {:?} {:?}\", even, flat, pairs, zipped, chained);\n}",
        "[2, 4] [1, 2, 3] [(0, 10), (1, 20)] [4, 6] [1, 2, 3]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(763, "take()", "take() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["take(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در take() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// take()\nfn main() {\n    let v: Vec<i32> = (1..=6).skip(1).take_while(|x| *x < 5).collect();\n    let mut it = (1..=4).skip_while(|x| *x < 3).peekable();\n    let first = it.peek().copied();\n    println!(\"{:?} {:?} {:?}\", v, first, it.collect::<Vec<_>>());\n}",
        "[2, 3, 4] Some(3) [3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(764, "skip()", "skip() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["skip(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در skip() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// skip()\nfn main() {\n    let v: Vec<i32> = (1..=6).skip(1).take_while(|x| *x < 5).collect();\n    let mut it = (1..=4).skip_while(|x| *x < 3).peekable();\n    let first = it.peek().copied();\n    println!(\"{:?} {:?} {:?}\", v, first, it.collect::<Vec<_>>());\n}",
        "[2, 3, 4] Some(3) [3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(765, "take_while()", "take_while() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["take_while(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در take_while() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// take_while()\nfn main() {\n    let v: Vec<i32> = (1..=6).skip(1).take_while(|x| *x < 5).collect();\n    let mut it = (1..=4).skip_while(|x| *x < 3).peekable();\n    let first = it.peek().copied();\n    println!(\"{:?} {:?} {:?}\", v, first, it.collect::<Vec<_>>());\n}",
        "[2, 3, 4] Some(3) [3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(766, "skip_while()", "skip_while() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["skip_while(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در skip_while() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// skip_while()\nfn main() {\n    let v: Vec<i32> = (1..=6).skip(1).take_while(|x| *x < 5).collect();\n    let mut it = (1..=4).skip_while(|x| *x < 3).peekable();\n    let first = it.peek().copied();\n    println!(\"{:?} {:?} {:?}\", v, first, it.collect::<Vec<_>>());\n}",
        "[2, 3, 4] Some(3) [3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(767, "inspect()", "inspect() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["inspect(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در inspect() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// inspect()\nfn main() {\n    let v: Vec<i32> = (1..=6).skip(1).take_while(|x| *x < 5).collect();\n    let mut it = (1..=4).skip_while(|x| *x < 3).peekable();\n    let first = it.peek().copied();\n    println!(\"{:?} {:?} {:?}\", v, first, it.collect::<Vec<_>>());\n}",
        "[2, 3, 4] Some(3) [3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(768, "peekable()", "peekable() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["peekable(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در peekable() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// peekable()\nfn main() {\n    let v: Vec<i32> = (1..=6).skip(1).take_while(|x| *x < 5).collect();\n    let mut it = (1..=4).skip_while(|x| *x < 3).peekable();\n    let first = it.peek().copied();\n    println!(\"{:?} {:?} {:?}\", v, first, it.collect::<Vec<_>>());\n}",
        "[2, 3, 4] Some(3) [3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(769, "fold()", "fold() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["fold(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در fold() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// fold()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(770, "reduce()", "reduce() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["reduce(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در reduce() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// reduce()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(771, "collect()", "collect() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["collect(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در collect() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// collect()\nfn main() {\n    let values = vec![1, 2, 3, 4];\n    let doubled: Vec<i32> = values.iter().map(|x| x * 2).filter(|x| *x > 4).collect();\n    let mut it = values.iter();\n    println!(\"{:?} {:?} {:?}\", doubled, it.next(), it.next());\n}",
        "[6, 8] Some(1) Some(2)",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(772, "sum()", "sum() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["sum(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در sum() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// sum()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(773, "product()", "product() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["product(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در product() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// product()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(774, "count()", "count() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["count(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در count() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// count()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(775, "find()", "find() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["find(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در find() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// find()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(776, "position()", "position() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["position(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در position() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// position()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(777, "any()", "any() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["any(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در any() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// any()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(778, "all()", "all() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["all(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در all() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// all()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(779, "min()", "min() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["min(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در min() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// min()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(780, "max()", "max() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["max(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در max() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// max()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(781, "min_by()", "min_by() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["min_by(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در min_by() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// min_by()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(782, "max_by()", "max_by() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["max_by(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در max_by() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// max_by()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(783, "partition()", "partition() یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["partition(): Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در partition() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// partition()\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let sum: i32 = v.iter().sum();\n    let product: i32 = v.iter().product();\n    let fold = v.iter().fold(0, |acc, x| acc + x);\n    let max = v.iter().max().copied();\n    let (small, large): (Vec<i32>, Vec<i32>) = v.iter().partition(|x| **x < 4);\n    println!(\"{} {} {} {:?} {:?} {:?}\", sum, product, fold, max, small, large);\n}",
        "15 84 15 Some(7) [1, 3] [4, 7]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(784, "Iterator Adapters", "Iterator Adapters یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Iterator Adapters: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Iterator Adapters با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Iterator Adapters\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(785, "Iterator Consumers", "Iterator Consumers یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Iterator Consumers: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Iterator Consumers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Iterator Consumers\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(786, "Lazy Iterators", "Lazy Iterators یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Lazy Iterators: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Lazy Iterators با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Lazy Iterators\nfn main() {\n    let v = vec![4, 1, 7, 3];\n    let first_even = v.iter().find(|x| **x % 2 == 0).copied();\n    let pos = v.iter().position(|x| *x == 7);\n    let reduced = v.iter().copied().reduce(|a, b| a + b);\n    println!(\"{} {} {:?} {:?} {} {}\", v.iter().count(), first_even.unwrap_or(0), pos, reduced, v.iter().any(|x| *x > 6), v.iter().all(|x| *x > 0));\n}",
        "4 4 Some(2) Some(15) true true",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(787, "Infinite Iterators", "Infinite Iterators یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Infinite Iterators: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Infinite Iterators با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Infinite Iterators\nstruct Naturals(u32);\n\nimpl Iterator for Naturals {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        self.0 += 1;\n        Some(self.0)\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Naturals(0).take(4).collect();\n    println!(\"{:?}\", v);\n}",
        "[1, 2, 3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(788, "Custom Iterators", "Custom Iterators یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Custom Iterators: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Custom Iterators با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Custom Iterators\nstruct Naturals(u32);\n\nimpl Iterator for Naturals {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        self.0 += 1;\n        Some(self.0)\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Naturals(0).take(4).collect();\n    println!(\"{:?}\", v);\n}",
        "[1, 2, 3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(789, "IntoIterator", "IntoIterator یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["IntoIterator: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در IntoIterator با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// IntoIterator\nstruct Naturals(u32);\n\nimpl Iterator for Naturals {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        self.0 += 1;\n        Some(self.0)\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Naturals(0).take(4).collect();\n    println!(\"{:?}\", v);\n}",
        "[1, 2, 3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

    add(790, "Iterator Performance", "Iterator Performance یکی از درس‌های دورهٔ Rust است. این بخش Closureها، capture و traitهای Fn، Iteratorها، adapterها و consumerها را به‌طور کامل توضیح می‌دهد.",
        ["Iterator Performance: Closureها توابع بی‌نامی هستند که متغیرهای اطراف را با Fn، FnMut یا FnOnce می‌گیرند و نوعشان معمولاً استنتاج می‌شود.","در Iterator Performance با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Iteratorها تنبل‌اند؛ adapterهایی مانند map/filter زنجیره می‌سازند و consumerهایی مانند collect/sum آن را اجرا می‌کنند."],
        "// Iterator Performance\nstruct Naturals(u32);\n\nimpl Iterator for Naturals {\n    type Item = u32;\n    fn next(&mut self) -> Option<u32> {\n        self.0 += 1;\n        Some(self.0)\n    }\n}\n\nfn main() {\n    let v: Vec<u32> = Naturals(0).take(4).collect();\n    println!(\"{:?}\", v);\n}",
        "[1, 2, 3, 4]",
        "زنجیره‌های iterator را با collect یا sum پایان دهید و برای بازدهی بیشتر از حلقه‌های ساده و بدون allocation استفاده کنید.");

})();
