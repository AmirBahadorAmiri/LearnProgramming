(function () {
    const add = rustGroup("Rust Borrowing and References");

    add(426, "Rust Borrowing", "Rust Borrowing یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Rust Borrowing: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Rust Borrowing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Rust Borrowing\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(427, "References", "References یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["References: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// References\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(428, "Immutable References", "Immutable References یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Immutable References: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Immutable References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Immutable References\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(429, "Mutable References", "Mutable References یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Mutable References: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Mutable References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Mutable References\nfn main() {\n    let mut s = String::from(\"hello\");\n    let r = &mut s;\n    r.push_str(\" world\");\n    println!(\"{}\", r);\n}",
        "hello world",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(430, "Borrowing Rules", "Borrowing Rules یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Borrowing Rules: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Borrowing Rules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Borrowing Rules\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(431, "Reference Rules", "Reference Rules یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Reference Rules: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Reference Rules با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Reference Rules\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(432, "Mutable Borrowing", "Mutable Borrowing یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Mutable Borrowing: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Mutable Borrowing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Mutable Borrowing\nfn main() {\n    let mut s = String::from(\"hello\");\n    let r = &mut s;\n    r.push_str(\" world\");\n    println!(\"{}\", r);\n}",
        "hello world",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(433, "Immutable Borrowing", "Immutable Borrowing یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Immutable Borrowing: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Immutable Borrowing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Immutable Borrowing\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(434, "Multiple Immutable References", "Multiple Immutable References یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Multiple Immutable References: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Multiple Immutable References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Multiple Immutable References\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(435, "Mutable Reference Restrictions", "Mutable Reference Restrictions یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Mutable Reference Restrictions: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Mutable Reference Restrictions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Mutable Reference Restrictions\nfn main() {\n    let mut s = String::from(\"hello\");\n    let r = &mut s;\n    r.push_str(\" world\");\n    println!(\"{}\", r);\n}",
        "hello world",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(436, "Mutable and Immutable References", "Mutable and Immutable References یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Mutable and Immutable References: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Mutable and Immutable References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Mutable and Immutable References\nfn main() {\n    let mut s = String::from(\"hello\");\n    let r = &mut s;\n    r.push_str(\" world\");\n    println!(\"{}\", r);\n}",
        "hello world",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(437, "Dangling References", "Dangling References یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Dangling References: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Dangling References با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Dangling References\nfn main() {\n    let mut data = vec![1, 2, 3];\n    let first = &data[0];\n    println!(\"{}\", first);\n    data.push(4);\n    println!(\"{}\", data.len());\n}",
        "1\n4",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(438, "Reference Scope", "Reference Scope یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Reference Scope: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Reference Scope با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Reference Scope\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(439, "Reference Validity", "Reference Validity یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Reference Validity: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Reference Validity با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Reference Validity\nfn main() {\n    let s = String::from(\"hello\");\n    let r1 = &s;\n    let r2 = &s;\n    println!(\"{} {} {}\", r1, r2, s.len());\n}",
        "hello hello 5",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(440, "Borrowing in Functions", "Borrowing in Functions یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Borrowing in Functions: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Borrowing in Functions با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Borrowing in Functions\nstruct Counter { value: i32 }\n\nfn bump(c: &mut Counter) {\n    c.value += 1;\n}\n\nfn main() {\n    let mut c = Counter { value: 0 };\n    bump(&mut c);\n    println!(\"{}\", c.value);\n}",
        "1",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(441, "Borrowing Struct Fields", "Borrowing Struct Fields یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Borrowing Struct Fields: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Borrowing Struct Fields با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Borrowing Struct Fields\nstruct Counter { value: i32 }\n\nfn bump(c: &mut Counter) {\n    c.value += 1;\n}\n\nfn main() {\n    let mut c = Counter { value: 0 };\n    bump(&mut c);\n    println!(\"{}\", c.value);\n}",
        "1",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(442, "Borrowing Collections", "Borrowing Collections یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Borrowing Collections: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Borrowing Collections با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Borrowing Collections\nstruct Counter { value: i32 }\n\nfn bump(c: &mut Counter) {\n    c.value += 1;\n}\n\nfn main() {\n    let mut c = Counter { value: 0 };\n    bump(&mut c);\n    println!(\"{}\", c.value);\n}",
        "1",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(443, "Reborrowing", "Reborrowing یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Reborrowing: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Reborrowing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Reborrowing\nstruct Counter { value: i32 }\n\nfn bump(c: &mut Counter) {\n    c.value += 1;\n}\n\nfn main() {\n    let mut c = Counter { value: 0 };\n    bump(&mut c);\n    println!(\"{}\", c.value);\n}",
        "1",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(444, "Dereferencing", "Dereferencing یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Dereferencing: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Dereferencing با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Dereferencing\nfn main() {\n    let x = 10;\n    let r = &x;\n    println!(\"{} {}\", r, *r);\n}",
        "10 10",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(445, "Dereference Operator", "Dereference Operator یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Dereference Operator: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Dereference Operator با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Dereference Operator\nfn main() {\n    let x = 10;\n    let r = &x;\n    println!(\"{} {}\", r, *r);\n}",
        "10 10",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(446, "References vs Pointers", "References vs Pointers یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["References vs Pointers: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در References vs Pointers با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// References vs Pointers\nfn main() {\n    let x = 10;\n    let r = &x;\n    println!(\"{} {}\", r, *r);\n}",
        "10 10",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(447, "Borrow Checker Errors", "Borrow Checker Errors یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Borrow Checker Errors: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Borrow Checker Errors با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Borrow Checker Errors\nfn main() {\n    let mut data = vec![1, 2, 3];\n    let first = &data[0];\n    println!(\"{}\", first);\n    data.push(4);\n    println!(\"{}\", data.len());\n}",
        "1\n4",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(448, "Non-Lexical Lifetimes", "Non-Lexical Lifetimes یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Non-Lexical Lifetimes: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Non-Lexical Lifetimes با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Non-Lexical Lifetimes\nfn main() {\n    let mut data = vec![1, 2, 3];\n    let first = &data[0];\n    println!(\"{}\", first);\n    data.push(4);\n    println!(\"{}\", data.len());\n}",
        "1\n4",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(449, "Interior Mutability", "Interior Mutability یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Interior Mutability: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Interior Mutability با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Interior Mutability\nuse std::cell::RefCell;\n\nfn main() {\n    let cell = RefCell::new(5);\n    *cell.borrow_mut() += 1;\n    println!(\"{}\", cell.borrow());\n}",
        "6",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

    add(450, "Borrowing Best Practices", "Borrowing Best Practices یکی از درس‌های دورهٔ Rust است. این بخش ارجاع‌های نامتغیر و متغیر، قواعد قرض‌گیری، reborrow، dereference، NLL و RefCell را توضیح می‌دهد.",
        ["Borrowing Best Practices: در هر زمان یا چند ارجاع نامتغیر (&T) یا فقط یک ارجاع متغیر (&mut T) به یک مقدار مجاز است.","در Borrowing Best Practices با مثال کوتاه Rust و خروجی آن آشنا می‌شوید و می‌توانید مفهوم را در تمرین‌های خود به کار ببرید.","NLL عمر ارجاع را تا آخرین استفاده کوتاه می‌کند و RefCell امکان تغییرپذیری داخلی با بررسی زمان اجرا را می‌دهد."],
        "// Borrowing Best Practices\nfn print_len(s: &str) {\n    println!(\"{}\", s.len());\n}\n\nfn main() {\n    print_len(\"borrow\");\n}",
        "6",
        "دامنهٔ ارجاع‌ها را کوتاه نگه دارید و برای جلوگیری از خطاهای borrow checker ساختار مالکیت را ساده کنید.");

})();
