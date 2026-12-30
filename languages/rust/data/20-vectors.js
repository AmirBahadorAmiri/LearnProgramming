(function () {
    const add = rustGroup("Rust Vectors");

    add(500, "Rust Vectors", "Rust Vectors یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Rust Vectors: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Rust Vectors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Rust Vectors\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(501, "Vec<T>", "Vec<T> یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vec<T>: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vec<T> با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vec<T>\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(502, "Creating Vectors", "Creating Vectors یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Creating Vectors: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Creating Vectors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Creating Vectors\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(503, "Vec::new()", "Vec::new() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vec::new(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vec::new() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vec::new()\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(504, "vec! Macro", "vec! Macro یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["vec! Macro: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در vec! Macro با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// vec! Macro\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(505, "Vector Initialization", "Vector Initialization یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Initialization: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Initialization با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Initialization\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(506, "Accessing Vector Elements", "Accessing Vector Elements یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Accessing Vector Elements: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Accessing Vector Elements با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Accessing Vector Elements\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(507, "Vector Indexing", "Vector Indexing یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Indexing: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Indexing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Indexing\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(508, "get() Method", "get() Method یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["get() Method: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در get() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// get() Method\nfn main() {\n    let mut v: Vec<i32> = Vec::new();\n    v.push(10);\n    v.push(20);\n    let third = v.get(5);\n    println!(\"{} {} {}\", v[0], v.len(), third.is_none());\n}",
        "10 2 true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(509, "Adding Elements", "Adding Elements یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Adding Elements: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Adding Elements با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Adding Elements\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.insert(1, 9);\n    let popped = v.pop();\n    v.remove(0);\n    println!(\"{:?} {:?}\", v, popped);\n}",
        "[9, 2] Some(3)",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(510, "push() Method", "push() Method یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["push() Method: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در push() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// push() Method\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.insert(1, 9);\n    let popped = v.pop();\n    v.remove(0);\n    println!(\"{:?} {:?}\", v, popped);\n}",
        "[9, 2] Some(3)",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(511, "Removing Elements", "Removing Elements یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Removing Elements: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Removing Elements با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Removing Elements\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.insert(1, 9);\n    let popped = v.pop();\n    v.remove(0);\n    println!(\"{:?} {:?}\", v, popped);\n}",
        "[9, 2] Some(3)",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(512, "pop() Method", "pop() Method یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["pop() Method: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در pop() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// pop() Method\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.insert(1, 9);\n    let popped = v.pop();\n    v.remove(0);\n    println!(\"{:?} {:?}\", v, popped);\n}",
        "[9, 2] Some(3)",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(513, "insert() Method", "insert() Method یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["insert() Method: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در insert() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// insert() Method\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.insert(1, 9);\n    let popped = v.pop();\n    v.remove(0);\n    println!(\"{:?} {:?}\", v, popped);\n}",
        "[9, 2] Some(3)",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(514, "remove() Method", "remove() Method یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["remove() Method: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در remove() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// remove() Method\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.insert(1, 9);\n    let popped = v.pop();\n    v.remove(0);\n    println!(\"{:?} {:?}\", v, popped);\n}",
        "[9, 2] Some(3)",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(515, "clear() Method", "clear() Method یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["clear() Method: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در clear() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// clear() Method\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.insert(1, 9);\n    let popped = v.pop();\n    v.remove(0);\n    println!(\"{:?} {:?}\", v, popped);\n}",
        "[9, 2] Some(3)",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(516, "Vector Length", "Vector Length یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Length: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Length با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Length\nfn main() {\n    let mut v = Vec::with_capacity(4);\n    v.extend([1, 2, 3]);\n    v.reserve(10);\n    println!(\"{} {} {}\", v.len(), v.capacity() >= 13, v.capacity() >= v.len());\n}",
        "3 true true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(517, "Vector Capacity", "Vector Capacity یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Capacity: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Capacity با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Capacity\nfn main() {\n    let mut v = Vec::with_capacity(4);\n    v.extend([1, 2, 3]);\n    v.reserve(10);\n    println!(\"{} {} {}\", v.len(), v.capacity() >= 13, v.capacity() >= v.len());\n}",
        "3 true true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(518, "reserve() Method", "reserve() Method یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["reserve() Method: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در reserve() Method با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// reserve() Method\nfn main() {\n    let mut v = Vec::with_capacity(4);\n    v.extend([1, 2, 3]);\n    v.reserve(10);\n    println!(\"{} {} {}\", v.len(), v.capacity() >= 13, v.capacity() >= v.len());\n}",
        "3 true true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(519, "shrink_to_fit()", "shrink_to_fit() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["shrink_to_fit(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در shrink_to_fit() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// shrink_to_fit()\nfn main() {\n    let mut v = Vec::with_capacity(4);\n    v.extend([1, 2, 3]);\n    v.reserve(10);\n    println!(\"{} {} {}\", v.len(), v.capacity() >= 13, v.capacity() >= v.len());\n}",
        "3 true true",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(520, "Vector Iteration", "Vector Iteration یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Iteration: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Iteration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Iteration\nfn main() {\n    let mut v = vec![1, 2, 3];\n    for x in &mut v {\n        *x += 1;\n    }\n    println!(\"{:?}\", v);\n}",
        "[2, 3, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(521, "Immutable Vector Iteration", "Immutable Vector Iteration یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Immutable Vector Iteration: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Immutable Vector Iteration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Immutable Vector Iteration\nfn main() {\n    let mut v = vec![1, 2, 3];\n    for x in &mut v {\n        *x += 1;\n    }\n    println!(\"{:?}\", v);\n}",
        "[2, 3, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(522, "Mutable Vector Iteration", "Mutable Vector Iteration یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Mutable Vector Iteration: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Mutable Vector Iteration با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Mutable Vector Iteration\nfn main() {\n    let mut v = vec![1, 2, 3];\n    for x in &mut v {\n        *x += 1;\n    }\n    println!(\"{:?}\", v);\n}",
        "[2, 3, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(523, "Vector Sorting", "Vector Sorting یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Sorting: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Sorting با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Sorting\nfn main() {\n    let mut v = vec![3, 1, 2];\n    v.sort();\n    let mut words = vec![\"bb\", \"a\", \"ccc\"];\n    words.sort_by_key(|w| w.len());\n    println!(\"{:?} {:?}\", v, words);\n}",
        "[1, 2, 3] [\"a\", \"bb\", \"ccc\"]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(524, "sort()", "sort() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["sort(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در sort() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// sort()\nfn main() {\n    let mut v = vec![3, 1, 2];\n    v.sort();\n    let mut words = vec![\"bb\", \"a\", \"ccc\"];\n    words.sort_by_key(|w| w.len());\n    println!(\"{:?} {:?}\", v, words);\n}",
        "[1, 2, 3] [\"a\", \"bb\", \"ccc\"]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(525, "sort_by()", "sort_by() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["sort_by(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در sort_by() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// sort_by()\nfn main() {\n    let mut v = vec![3, 1, 2];\n    v.sort();\n    let mut words = vec![\"bb\", \"a\", \"ccc\"];\n    words.sort_by_key(|w| w.len());\n    println!(\"{:?} {:?}\", v, words);\n}",
        "[1, 2, 3] [\"a\", \"bb\", \"ccc\"]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(526, "sort_unstable()", "sort_unstable() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["sort_unstable(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در sort_unstable() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// sort_unstable()\nfn main() {\n    let mut v = vec![3, 1, 2];\n    v.sort();\n    let mut words = vec![\"bb\", \"a\", \"ccc\"];\n    words.sort_by_key(|w| w.len());\n    println!(\"{:?} {:?}\", v, words);\n}",
        "[1, 2, 3] [\"a\", \"bb\", \"ccc\"]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(527, "Vector Searching", "Vector Searching یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Searching: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Searching با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Searching\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(528, "contains()", "contains() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["contains(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در contains() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// contains()\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(529, "retain()", "retain() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["retain(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در retain() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// retain()\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(530, "dedup()", "dedup() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["dedup(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در dedup() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// dedup()\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(531, "append()", "append() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["append(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در append() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// append()\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(532, "extend()", "extend() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["extend(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در extend() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// extend()\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(533, "split_off()", "split_off() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["split_off(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در split_off() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// split_off()\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(534, "drain()", "drain() یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["drain(): Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در drain() با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// drain()\nfn main() {\n    let mut v = vec![1, 2, 2, 3, 4];\n    v.dedup();\n    v.retain(|&x| x != 3);\n    let tail = v.split_off(1);\n    let removed: Vec<i32> = tail.clone().drain(..).collect();\n    println!(\"{:?} {:?} {:?}\", v, tail, removed);\n}",
        "[1] [2, 4] [2, 4]",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(535, "Vector Slicing", "Vector Slicing یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Slicing: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Slicing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Slicing\nfn main() {\n    let original = vec![1, 2, 3, 4];\n    let slice = &original[1..3];\n    let copy = original.clone();\n    println!(\"{:?} {:?} {}\", slice, copy, original.len());\n}",
        "[2, 3] [1, 2, 3, 4] 4",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(536, "Vector Cloning", "Vector Cloning یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Cloning: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Cloning با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Cloning\nfn main() {\n    let original = vec![1, 2, 3, 4];\n    let slice = &original[1..3];\n    let copy = original.clone();\n    println!(\"{:?} {:?} {}\", slice, copy, original.len());\n}",
        "[2, 3] [1, 2, 3, 4] 4",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(537, "Vector Ownership", "Vector Ownership یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Ownership: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Ownership با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Ownership\nfn main() {\n    let original = vec![1, 2, 3, 4];\n    let slice = &original[1..3];\n    let copy = original.clone();\n    println!(\"{:?} {:?} {}\", slice, copy, original.len());\n}",
        "[2, 3] [1, 2, 3, 4] 4",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(538, "Vector Memory Allocation", "Vector Memory Allocation یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Memory Allocation: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Memory Allocation با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Memory Allocation\nfn main() {\n    let original = vec![1, 2, 3, 4];\n    let slice = &original[1..3];\n    let copy = original.clone();\n    println!(\"{:?} {:?} {}\", slice, copy, original.len());\n}",
        "[2, 3] [1, 2, 3, 4] 4",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(539, "Vector Performance", "Vector Performance یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Performance: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Performance با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Performance\nfn main() {\n    let original = vec![1, 2, 3, 4];\n    let slice = &original[1..3];\n    let copy = original.clone();\n    println!(\"{:?} {:?} {}\", slice, copy, original.len());\n}",
        "[2, 3] [1, 2, 3, 4] 4",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

    add(540, "Vector Best Practices", "Vector Best Practices یکی از درس‌های دورهٔ Rust است. این بخش Vec<T>، ساخت، دسترسی، افزودن و حذف، ظرفیت، مرتب‌سازی، جستجو، برش و مالکیت را توضیح می‌دهد.",
        ["Vector Best Practices: Vec<T> آرایهٔ پویا روی heap است و با push/pop/insert/remove تغییر می‌کند.","در Vector Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","دسترسی امن با get() و دسترسی مستقیم با ایندکس انجام می‌شود؛ ظرفیت با reserve رشد می‌کند."],
        "// Vector Best Practices\nfn main() {\n    let original = vec![1, 2, 3, 4];\n    let slice = &original[1..3];\n    let copy = original.clone();\n    println!(\"{:?} {:?} {}\", slice, copy, original.len());\n}",
        "[2, 3] [1, 2, 3, 4] 4",
        "در حلقه‌ها تا حد امکان از iteratorها استفاده کنید و برای اندازهٔ اولیهٔ معلوم Vec::with_capacity را به کار ببرید.");

})();
