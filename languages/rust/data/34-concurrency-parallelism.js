(function () {
    const add = rustGroup("Rust Concurrency and Parallelism");

    add(1023, "Rust Concurrency", "Rust Concurrency یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Rust Concurrency: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Rust Concurrency با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Rust Concurrency\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1024, "Concurrent Programming", "Concurrent Programming یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Concurrent Programming: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Concurrent Programming با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Concurrent Programming\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1025, "Parallel Programming", "Parallel Programming یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Parallel Programming: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Parallel Programming با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Parallel Programming\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1026, "Threads", "Threads یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Threads: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Threads\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1027, "std::thread", "std::thread یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["std::thread: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در std::thread با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// std::thread\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1028, "Creating Threads", "Creating Threads یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Creating Threads: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Creating Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Creating Threads\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1029, "Spawning Threads", "Spawning Threads یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Spawning Threads: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Spawning Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Spawning Threads\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1030, "Joining Threads", "Joining Threads یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Joining Threads: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Joining Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Joining Threads\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1031, "Thread Handles", "Thread Handles یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Thread Handles: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Thread Handles با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Thread Handles\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1032, "Thread Sleep", "Thread Sleep یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Thread Sleep: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Thread Sleep با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Thread Sleep\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1033, "Thread Panics", "Thread Panics یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Thread Panics: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Thread Panics با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Thread Panics\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1034, "Thread Ownership", "Thread Ownership یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Thread Ownership: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Thread Ownership با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Thread Ownership\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1035, "move Closures and Threads", "move Closures and Threads یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["move Closures and Threads: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در move Closures and Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// move Closures and Threads\nuse std::thread;\nuse std::time::Duration;\n\nfn main() {\n    let data = vec![1, 2, 3];\n    let handle = thread::spawn(move || {\n        thread::sleep(Duration::from_millis(10));\n        data.iter().sum::<i32>()\n    });\n    println!(\"sum = {}\", handle.join().unwrap());\n    let panicked = thread::spawn(|| panic!(\"worker broke\"));\n    println!(\"panicked = {}\", panicked.join().is_err());\n}",
        "sum = 6\npanicked = true",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1036, "Shared State Concurrency", "Shared State Concurrency یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Shared State Concurrency: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Shared State Concurrency با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Shared State Concurrency\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1037, "Message Passing", "Message Passing یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Message Passing: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Message Passing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Message Passing\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1038, "Channels", "Channels یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Channels: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Channels با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Channels\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1039, "mpsc", "mpsc یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["mpsc: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در mpsc با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// mpsc\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1040, "Sending Messages", "Sending Messages یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Sending Messages: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Sending Messages با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Sending Messages\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1041, "Receiving Messages", "Receiving Messages یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Receiving Messages: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Receiving Messages با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Receiving Messages\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1042, "Multiple Producers", "Multiple Producers یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Multiple Producers: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Multiple Producers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Multiple Producers\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1043, "Multiple Consumers", "Multiple Consumers یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Multiple Consumers: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Multiple Consumers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Multiple Consumers\nuse std::sync::mpsc;\nuse std::thread;\n\nfn main() {\n    let (tx, rx) = mpsc::channel();\n    let tx2 = tx.clone();\n    thread::spawn(move || tx.send(1).unwrap());\n    thread::spawn(move || tx2.send(2).unwrap());\n    let mut values: Vec<i32> = rx.iter().collect();\n    values.sort();\n    println!(\"{:?}\", values);\n}",
        "[1, 2]",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1044, "Shared Memory", "Shared Memory یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Shared Memory: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Shared Memory با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Shared Memory\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1045, "Mutex", "Mutex یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Mutex: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Mutex با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Mutex\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1046, "MutexGuard", "MutexGuard یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["MutexGuard: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در MutexGuard با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// MutexGuard\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1047, "Arc", "Arc یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Arc: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Arc با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Arc\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1048, "Arc<Mutex<T>>", "Arc<Mutex<T>> یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Arc<Mutex<T>>: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Arc<Mutex<T>> با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Arc<Mutex<T>>\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1049, "RwLock", "RwLock یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["RwLock: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در RwLock با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// RwLock\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1050, "Atomic Types", "Atomic Types یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Atomic Types: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Atomic Types با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Atomic Types\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1051, "Atomic Operations", "Atomic Operations یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Atomic Operations: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Atomic Operations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Atomic Operations\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1052, "Memory Ordering", "Memory Ordering یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Memory Ordering: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Memory Ordering با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Memory Ordering\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1053, "Send Trait", "Send Trait یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Send Trait: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Send Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Send Trait\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1054, "Sync Trait", "Sync Trait یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Sync Trait: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Sync Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Sync Trait\nuse std::sync::{Arc, Mutex, RwLock};\nuse std::sync::atomic::{AtomicUsize, Ordering};\nuse std::thread;\n\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let shared = Arc::new(RwLock::new(vec![1]));\n    let atomic = Arc::new(AtomicUsize::new(0));\n    let c = Arc::clone(&counter);\n    let a = Arc::clone(&atomic);\n    thread::spawn(move || {\n        *c.lock().unwrap() += 1;\n        a.fetch_add(1, Ordering::SeqCst);\n    }).join().unwrap();\n    let guard = shared.read().unwrap();\n    println!(\"{} {} {}\", *counter.lock().unwrap(), atomic.load(Ordering::SeqCst), guard.len());\n}",
        "1 1 1",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1055, "Scoped Threads", "Scoped Threads یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Scoped Threads: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Scoped Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Scoped Threads\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1056, "Thread Safety", "Thread Safety یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Thread Safety: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Thread Safety با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Thread Safety\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1057, "Data Races", "Data Races یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Data Races: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Data Races با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Data Races\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1058, "Deadlocks", "Deadlocks یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Deadlocks: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Deadlocks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Deadlocks\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1059, "Race Conditions", "Race Conditions یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Race Conditions: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Race Conditions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Race Conditions\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1060, "Thread Pools", "Thread Pools یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Thread Pools: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Thread Pools با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Thread Pools\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1061, "Parallel Iterators", "Parallel Iterators یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Parallel Iterators: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Parallel Iterators با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Parallel Iterators\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1062, "Rayon", "Rayon یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Rayon: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Rayon با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Rayon\nuse std::thread;\n\nfn main() {\n    let data = vec![1, 2, 3, 4];\n    let total = std::sync::atomic::AtomicI32::new(0);\n    thread::scope(|s| {\n        for chunk in data.chunks(2) {\n            let total = &total;\n            s.spawn(move || {\n                let sum: i32 = chunk.iter().sum();\n                total.fetch_add(sum, std::sync::atomic::Ordering::Relaxed);\n            });\n        }\n    });\n    println!(\"total = {}\", total.load(std::sync::atomic::Ordering::Relaxed));\n}",
        "total = 10",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1063, "Async Programming", "Async Programming یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Programming: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Programming با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Programming\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1064, "Asynchronous Functions", "Asynchronous Functions یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Asynchronous Functions: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Asynchronous Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Asynchronous Functions\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1065, "async Keyword", "async Keyword یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["async Keyword: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در async Keyword با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// async Keyword\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1066, "await Keyword", "await Keyword یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["await Keyword: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در await Keyword با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// await Keyword\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1067, "Future Trait", "Future Trait یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Future Trait: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Future Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Future Trait\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1068, "Async Blocks", "Async Blocks یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Blocks: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Blocks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Blocks\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1069, "Async Closures", "Async Closures یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Closures: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Closures با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Closures\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1070, "Async Runtime", "Async Runtime یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Runtime: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Runtime با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Runtime\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1071, "Tokio", "Tokio یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Tokio: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Tokio با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Tokio\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1072, "Async-std", "Async-std یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async-std: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async-std با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async-std\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1073, "Tasks", "Tasks یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Tasks: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Tasks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Tasks\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1074, "Spawning Async Tasks", "Spawning Async Tasks یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Spawning Async Tasks: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Spawning Async Tasks با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Spawning Async Tasks\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1075, "Async Channels", "Async Channels یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Channels: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Channels با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Channels\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1076, "Async Mutex", "Async Mutex یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Mutex: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Mutex با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Mutex\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1077, "Async Networking", "Async Networking یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Networking: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Networking با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Networking\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1078, "Async Error Handling", "Async Error Handling یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Error Handling: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Error Handling با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Error Handling\n// Cargo.toml: tokio = { version = \"1\", features = [\"full\"] }\nuse tokio::sync::mpsc;\n\n#[tokio::main]\nasync fn main() {\n    let (tx, mut rx) = mpsc::channel(4);\n    let task = tokio::spawn(async move {\n        tx.send(42).await.unwrap();\n    });\n    task.await.unwrap();\n    println!(\"received = {}\", rx.recv().await.unwrap());\n}",
        "received = 42",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1079, "Pin and Unpin", "Pin and Unpin یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Pin and Unpin: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Pin and Unpin با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Pin and Unpin\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1080, "Pinning", "Pinning یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Pinning: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Pinning با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Pinning\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1081, "Stream Trait", "Stream Trait یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Stream Trait: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Stream Trait با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Stream Trait\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1082, "Select Operations", "Select Operations یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Select Operations: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Select Operations با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Select Operations\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1083, "Cancellation", "Cancellation یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Cancellation: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Cancellation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Cancellation\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1084, "Async Lifetimes", "Async Lifetimes یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async Lifetimes: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async Lifetimes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async Lifetimes\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1085, "Async vs Threads", "Async vs Threads یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Async vs Threads: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Async vs Threads با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Async vs Threads\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

    add(1086, "Concurrency Best Practices", "Concurrency Best Practices یکی از درس‌های دورهٔ Rust است. این بخش threadها، کانال‌ها، Mutex/RwLock، Arc، اتمیک‌ها، Rayon و مدل async/await با Tokio و Futureها را پوشش می‌دهد.",
        ["Concurrency Best Practices: thread::spawn یک thread سیستمی می‌سازد و join مقدار آن را برمی‌گرداند؛ move closure مالکیت داده‌ها را به thread منتقل می‌کند.","در Concurrency Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","Arc برای اشتراک مالکیت بین threadها و Mutex/RwLock برای حفاظت از دادهٔ مشترک است؛ کانال mpsc پیام‌رسانی امن می‌دهد."],
        "// Concurrency Best Practices\nuse std::pin::Pin;\nuse std::future::Future;\n\nasync fn value() -> i32 { 7 }\n\nfn boxed() -> Pin<Box<dyn Future<Output = i32>>> {\n    Box::pin(value())\n}\n\nfn main() {\n    let _fut = boxed();\n    println!(\"pinned future created\");\n}",
        "pinned future created",
        "تا وقتی پیام‌رسانی کافی است از قفل مشترک پرهیز کنید؛ در async هرگز عملیات مسدودکننده را مستقیم اجرا نکنید.");

})();
