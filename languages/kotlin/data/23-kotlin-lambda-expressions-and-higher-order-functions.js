(function () {
    const add = kotlinGroup("23. Kotlin Lambda Expressions and Higher-Order Functions");

    add(441,
        "Introduction to Functional Programming",
        "این درس به موضوع «Introduction to Functional Programming» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Introduction to Functional Programming: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Functional Programming: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val numbers = listOf(1, 2, 3, 4)\n    val even = numbers.filter { it % 2 == 0 }\n    println(even)\n}\n// Kotlin lesson 441: Introduction to Functional Programming",
        "خروجی نمونه:\n[2, 4]\nنکته: نتیجهٔ درس «Introduction to Functional Programming» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(442,
        "First-Class Functions",
        "این درس به موضوع «First-Class Functions» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["First-Class Functions: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "First-Class Functions: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val greet = { name: String -> \"سلام $name\" }\n    val operation: (Int) -> Int = { it * 2 }\n    println(greet(\"علی\"))\n    println(operation(5))\n}\n// Kotlin lesson 442: First-Class Functions",
        "خروجی نمونه:\nسلام علی\n10\nنکته: نتیجهٔ درس «First-Class Functions» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(443,
        "Function Types",
        "این درس به موضوع «Function Types» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Function Types: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Function Types: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "val add: (Int, Int) -> Int = { a, b -> a + b }\nval logger: (String) -> Unit = { println(it) }\n\nfun choose(flag: Boolean): (Int) -> Int {\n    return if (flag) { n -> n * 2 } else { n -> n * n }\n}\n\nfun main() {\n    println(add(2, 3))\n    logger(\"Hello\")\n    println(choose(true)(4))\n}\n// Kotlin lesson 443: Function Types",
        "5\nHello\n8\nنکته: مثال درس «Function Types» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(444,
        "Function Type Syntax",
        "این درس به موضوع «Function Type Syntax» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Function Type Syntax: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Function Type Syntax: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val noArg: () -> String = { \"بدون ورودی\" }\n    val oneArg: (Int) -> Int = { it + 1 }\n    val twoArgs: (Int, Int) -> Int = { a, b -> a + b }\n    println(noArg())\n    println(oneArg(4))\n    println(twoArgs(2, 3))\n}\n// Kotlin lesson 444: Function Type Syntax",
        "خروجی نمونه:\nبدون ورودی\n5\n5\nنکته: نتیجهٔ درس «Function Type Syntax» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(445,
        "Lambda Expressions",
        "این درس به موضوع «Lambda Expressions» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Lambda Expressions: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lambda Expressions: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val square = { x: Int -> x * x }\n    println(square(5))\n\n    val greeting = { name: String -> \"Hello, $name\" }\n    println(greeting(\"Sara\"))\n\n    val numbers = listOf(1, 2, 3).map { it * 10 }\n    println(numbers)\n}\n// Kotlin lesson 445: Lambda Expressions",
        "25\nHello, Sara\n[10, 20, 30]\nنکته: مثال درس «Lambda Expressions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(446,
        "Lambda Parameters",
        "این درس به موضوع «Lambda Parameters» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Lambda Parameters: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lambda Parameters: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val add = { a: Int, b: Int -> a + b }\n    println(add(3, 4))\n\n    val pairs = listOf(\"a\" to 1, \"b\" to 2)\n    pairs.forEach { (key, value) ->\n        println(\"$key=$value\")\n    }\n\n    val values = listOf(10, 20).map { _ -> 0 }\n    println(values)\n}\n// Kotlin lesson 446: Lambda Parameters",
        "7\na=1\nb=2\n[0, 0]\nنکته: مثال درس «Lambda Parameters» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(447,
        "Lambda Return Values",
        "این درس به موضوع «Lambda Return Values» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Lambda Return Values: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lambda Return Values: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val values = listOf(1, 2, 3, 4, 5)\n    values.forEach {\n        if (it == 3) return@forEach\n        println(it)\n    }\n\n    val sum = run {\n        val a = 10\n        val b = 20\n        a + b\n    }\n    println(\"Sum: $sum\")\n}\n// Kotlin lesson 447: Lambda Return Values",
        "1\n2\n4\n5\nSum: 30\nنکته: مثال درس «Lambda Return Values» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(448,
        "Implicit it Parameter",
        "این درس به موضوع «Implicit it Parameter» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Implicit it Parameter: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Implicit it Parameter: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val doubled = listOf(1, 2, 3).map { it * 2 }\n    println(doubled)\n    val evens = listOf(5, 8, 11, 14).filter { it % 2 == 0 }\n    println(evens)\n    val lengths = listOf(\"a\", \"bb\", \"ccc\").map { it.length }\n    println(lengths)\n}\n// Kotlin lesson 448: Implicit it Parameter",
        "[2, 4, 6]\n[8, 14]\n[1, 2, 3]\nنکته: مثال درس «Implicit it Parameter» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(449,
        "Multiple Lambda Parameters",
        "این درس به موضوع «Multiple Lambda Parameters» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Multiple Lambda Parameters: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multiple Lambda Parameters: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val combine = { a: String, b: String -> \"$a و $b\" }\n    println(combine(\"کتاب\", \"دفتر\"))\n}\n// Kotlin lesson 449: Multiple Lambda Parameters",
        "خروجی نمونه:\nکتاب و دفتر\nنکته: نتیجهٔ درس «Multiple Lambda Parameters» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(450,
        "Trailing Lambda Syntax",
        "این درس به موضوع «Trailing Lambda Syntax» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Trailing Lambda Syntax: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Trailing Lambda Syntax: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun repeatAction(times: Int, action: (Int) -> Unit) {\n    for (i in 1..times) action(i)\n}\n\nfun main() {\n    repeatAction(3) { println(\"اجرا $it\") }\n}\n// Kotlin lesson 450: Trailing Lambda Syntax",
        "خروجی نمونه:\nاجرا 1\nاجرا 2\nاجرا 3\nنکته: نتیجهٔ درس «Trailing Lambda Syntax» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(451,
        "Higher-Order Functions",
        "این درس به موضوع «Higher-Order Functions» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Higher-Order Functions: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Higher-Order Functions: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun applyTwice(value: Int, operation: (Int) -> Int): Int {\n    return operation(operation(value))\n}\n\nfun main() {\n    println(applyTwice(3) { it * 2 })\n    println(applyTwice(2) { n -> n + 5 })\n}\n// Kotlin lesson 451: Higher-Order Functions",
        "12\n12\nنکته: مثال درس «Higher-Order Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(452,
        "Functions as Parameters",
        "این درس به موضوع «Functions as Parameters» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Functions as Parameters: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Functions as Parameters: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun applyTwice(number: Int, transform: (Int) -> Int): Int =\n    transform(transform(number))\n\nfun main() {\n    println(applyTwice(3) { it * 2 })\n}\n// Kotlin lesson 452: Functions as Parameters",
        "خروجی نمونه:\n12\nنکته: نتیجهٔ درس «Functions as Parameters» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(453,
        "Functions as Return Values",
        "این درس به موضوع «Functions as Return Values» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Functions as Return Values: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Functions as Return Values: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun makeAdder(amount: Int): (Int) -> Int = { value -> value + amount }\n\nfun main() {\n    val addFive = makeAdder(5)\n    println(addFive(10))\n}\n// Kotlin lesson 453: Functions as Return Values",
        "خروجی نمونه:\n15\nنکته: نتیجهٔ درس «Functions as Return Values» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(454,
        "Function References",
        "این درس به موضوع «Function References» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Function References: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Function References: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun isEven(n: Int): Boolean = n % 2 == 0\n\ndata class User(val name: String)\n\nfun main() {\n    val predicate: (Int) -> Boolean = ::isEven\n    println(predicate(4))\n    println(listOf(1, 2, 3, 4).filter(::isEven))\n    val create = ::User\n    println(create(\"Sara\"))\n}\n// Kotlin lesson 454: Function References",
        "true\n[2, 4]\nUser(name=Sara)\nنکته: مثال درس «Function References» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(455,
        "Callable References",
        "این درس به موضوع «Callable References» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Callable References: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Callable References: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun double(n: Int): Int = n * 2\n\nclass Greeter(val prefix: String) {\n    fun greet(name: String): String = \"$prefix $name\"\n}\n\nfun apply(value: Int, operation: (Int) -> Int): Int = operation(value)\n\nfun main() {\n    println(apply(5, ::double))\n    val greeter = Greeter(\"Hi\")\n    val bound = greeter::greet\n    println(bound(\"Sara\"))\n}\n// Kotlin lesson 455: Callable References",
        "10\nHi Sara\nنکته: مثال درس «Callable References» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(456,
        "Property References",
        "این درس به موضوع «Property References» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Property References: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Property References: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "import kotlin.reflect.KMutableProperty1\n\nclass User(var name: String, val age: Int)\n\nfun main() {\n    val nameProp: KMutableProperty1<User, String> = User::name\n    val user = User(\"Sara\", 25)\n    println(nameProp.get(user))\n    println(nameProp.name)\n    nameProp.set(user, \"Mina\")\n    println(user.name)\n}\n// Kotlin lesson 456: Property References",
        "Sara\nname\nMina\nنکته: مثال درس «Property References» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(457,
        "Anonymous Functions",
        "این درس به موضوع «Anonymous Functions» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Anonymous Functions: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Anonymous Functions: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "fun main() {\n    val double = fun(n: Int): Int {\n        return n * 2\n    }\n    println(double(5))\n\n    val values = listOf(1, 2, 3, 4).filter(fun(n): Boolean {\n        return n > 2\n    })\n    println(values)\n}\n// Kotlin lesson 457: Anonymous Functions",
        "10\n[3, 4]\nنکته: مثال درس «Anonymous Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(458,
        "Inline Functions",
        "این درس به موضوع «Inline Functions» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["Inline Functions: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inline Functions: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "inline fun runTwice(action: () -> Unit) {\n    action()\n    action()\n}\n\nfun main() {\n    runTwice {\n        println(\"Hello\")\n    }\n}\n// Kotlin lesson 458: Inline Functions",
        "Hello\nHello\nنکته: مثال درس «Inline Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(459,
        "noinline Parameters",
        "این درس به موضوع «noinline Parameters» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["noinline Parameters: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "noinline Parameters: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "inline fun runTwice(action: () -> Unit, noinline stored: () -> Unit) {\n    action()\n    val callback = stored\n    callback()\n}\n\nfun main() {\n    runTwice({ println(\"اول\") }, { println(\"دوم\") })\n}\n// Kotlin lesson 459: noinline Parameters",
        "خروجی نمونه:\nاول\nدوم\nنکته: پارامتر noinline داخل تابع inline ذخیره یا به تابع دیگر پاس داده می‌شود.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

    add(460,
        "crossinline Parameters",
        "این درس به موضوع «crossinline Parameters» در بخش لامبدا و توابع مرتبه بالا می‌پردازد. توابع به‌عنوان مقدار، انواع تابعی، lambda، پارامترهای آن، it، trailing lambda، تابع مرتبه بالا، تابع به‌عنوان پارامتر و خروجی، ارجاع تابعی، anonymous function، inline، noinline و crossinline را می‌آموزید.",
        ["crossinline Parameters: تابع مرتبه بالا یا lambda موردنظر را با نوع تابعی واضح پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "crossinline Parameters: inline هزینه فراخوانی lambda را کم می‌کند اما کنترل جریان برگشتی را تغییر می‌دهد؛ noinline و crossinline را آگاهانه به کار ببرید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مرتبه بالا بنویسید که دو lambda بگیرد و روی مجموعه اعمال کند."],
        "inline fun execute(crossinline body: () -> Unit) {\n    val runnable = Runnable { body() }\n    runnable.run()\n}\n\nfun main() {\n    execute { println(\"اجرای crossinline\") }\n}\n// Kotlin lesson 460: crossinline Parameters",
        "خروجی نمونه:\nاجرای crossinline\nنکته: نتیجهٔ درس «crossinline Parameters» را با خروجی بالا مقایسه کنید.",
        "برای عملیات کوچک و پرتکرار از inline استفاده کنید و از return غیرمحلی در crossinline پرهیز نمایید.",
        "kotlin");

})();
