(function () {
    const add = kotlinGroup("13. Kotlin Arrays");

    add(241,
        "Introduction to Arrays",
        "این درس به موضوع «Introduction to Arrays» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Introduction to Arrays: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Arrays: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val numbers = arrayOf(1, 2, 3)\n    println(numbers.contentToString())\n    println(numbers.size)\n}\n// Kotlin lesson 241: Introduction to Arrays",
        "خروجی نمونه:\n[1, 2, 3]\n3\nنکته: خروجی درس «Introduction to Arrays» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(242,
        "Creating Arrays",
        "این درس به موضوع «Creating Arrays» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Creating Arrays: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating Arrays: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val a = arrayOf(\"A\", \"B\")\n    val b = Array(3) { it * 2 }\n    val c = intArrayOf(1, 2, 3)\n    println(a.contentToString())\n    println(b.contentToString())\n    println(c.contentToString())\n}\n// Kotlin lesson 242: Creating Arrays",
        "خروجی نمونه:\n[A, B]\n[0, 2, 4]\n[1, 2, 3]\nنکته: خروجی درس «Creating Arrays» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(243,
        "arrayOf()",
        "این درس به موضوع «arrayOf()» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["arrayOf(): آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "arrayOf(): اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val mixed = arrayOf(1, \"دو\", true)\n    val names = arrayOf(\"مریم\", \"حسن\")\n    println(mixed.contentToString())\n    println(names.joinToString(\" | \"))\n}\n// Kotlin lesson 243: arrayOf()",
        "خروجی نمونه:\n[1, دو, true]\nمریم | حسن\nنکته: خروجی درس «arrayOf()» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(244,
        "Array Constructor",
        "این درس به موضوع «Array Constructor» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Array Constructor: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Constructor: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val squares = Array(5) { index -> index * index }\n    val empty = Array<String>(2) { \"\" }\n    println(squares.contentToString())\n    println(empty.contentToString())\n}\n// Kotlin lesson 244: Array Constructor",
        "خروجی نمونه:\n[0, 1, 4, 9, 16]\n[, ]\nنکته: خروجی درس «Array Constructor» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(245,
        "Array Size",
        "این درس به موضوع «Array Size» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Array Size: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Size: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val numbers = arrayOf(4, 8, 15, 16)\n    println(numbers.size)\n    println(numbers.lastIndex)\n    println(numbers.indices)\n    val empty = emptyArray<Int>()\n    println(empty.lastIndex)\n}\n// Kotlin lesson 245: Array Size",
        "4\n3\n0..3\n-1\nنکته: مثال درس «Array Size» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(246,
        "Array Indexing",
        "این درس به موضوع «Array Indexing» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Array Indexing: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Indexing: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val items = arrayOf(\"کتاب\", \"قلم\", \"دفتر\")\n    println(items[0])\n    println(items[2])\n}\n// Kotlin lesson 246: Array Indexing",
        "خروجی نمونه:\nکتاب\nدفتر\nنکته: خروجی درس «Array Indexing» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(247,
        "Accessing Array Elements",
        "این درس به موضوع «Accessing Array Elements» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Accessing Array Elements: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Accessing Array Elements: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val numbers = intArrayOf(10, 20, 30)\n    println(numbers[1])\n    println(numbers.component1())\n    println(numbers.first())\n    println(numbers.last())\n}\n// Kotlin lesson 247: Accessing Array Elements",
        "خروجی نمونه:\n20\n10\n10\n30\nنکته: خروجی درس «Accessing Array Elements» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(248,
        "Modifying Array Elements",
        "این درس به موضوع «Modifying Array Elements» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Modifying Array Elements: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Modifying Array Elements: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val numbers = intArrayOf(1, 2, 3)\n    numbers[1] = 20\n    numbers.set(2, 30)\n    println(numbers.contentToString())\n}\n// Kotlin lesson 248: Modifying Array Elements",
        "خروجی نمونه:\n[1, 20, 30]\nنکته: خروجی درس «Modifying Array Elements» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(249,
        "Array Iteration",
        "این درس به موضوع «Array Iteration» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Array Iteration: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Iteration: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val names = arrayOf(\"Sara\", \"Ali\", \"Reza\")\n    for (name in names) {\n        println(name)\n    }\n    for ((index, name) in names.withIndex()) {\n        println(\"$index: $name\")\n    }\n}\n// Kotlin lesson 249: Array Iteration",
        "Sara\nAli\nReza\n0: Sara\n1: Ali\n2: Reza\nنکته: مثال درس «Array Iteration» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(250,
        "Array Properties",
        "این درس به موضوع «Array Properties» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Array Properties: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Properties: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val values = arrayOf(5, 10, 15)\n    println(values.size)\n    println(values.indices.toList())\n    println(values.lastIndex)\n}\n// Kotlin lesson 250: Array Properties",
        "خروجی نمونه:\n3\n[0, 1, 2]\n2\nنکته: خروجی درس «Array Properties» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(251,
        "Array Methods",
        "این درس به موضوع «Array Methods» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Array Methods: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Methods: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val values = arrayOf(4, 1, 3)\n    println(values.sum())\n    println(values.average())\n    println(values.max())\n    println(values.contains(3))\n}\n// Kotlin lesson 251: Array Methods",
        "خروجی نمونه:\n8\n2.6666666666666665\n4\ntrue\nنکته: خروجی درس «Array Methods» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(252,
        "Arrays with Different Data Types",
        "این درس به موضوع «Arrays with Different Data Types» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Arrays with Different Data Types: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Arrays with Different Data Types: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val strings: Array<String> = arrayOf(\"a\", \"b\")\n    val doubles = doubleArrayOf(1.5, 2.5)\n    val flags = booleanArrayOf(true, false)\n    println(strings.contentToString())\n    println(doubles.contentToString())\n    println(flags.contentToString())\n}\n// Kotlin lesson 252: Arrays with Different Data Types",
        "خروجی نمونه:\n[a, b]\n[1.5, 2.5]\n[true, false]\nنکته: خروجی درس «Arrays with Different Data Types» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(253,
        "Nested Arrays",
        "این درس به موضوع «Nested Arrays» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Nested Arrays: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nested Arrays: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val matrix = arrayOf(\n        intArrayOf(1, 2),\n        intArrayOf(3, 4)\n    )\n    matrix.forEach { row -> println(row.contentToString()) }\n}\n// Kotlin lesson 253: Nested Arrays",
        "خروجی نمونه:\n[1, 2]\n[3, 4]\nنکته: خروجی درس «Nested Arrays» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(254,
        "Multidimensional Arrays",
        "این درس به موضوع «Multidimensional Arrays» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Multidimensional Arrays: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multidimensional Arrays: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val matrix = Array(2) { row -> Array(3) { col -> row * 3 + col } }\n    for (row in matrix) {\n        println(row.contentToString())\n    }\n    println(matrix[1][2])\n}\n// Kotlin lesson 254: Multidimensional Arrays",
        "[0, 1, 2]\n[3, 4, 5]\n5\nنکته: مثال درس «Multidimensional Arrays» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(255,
        "Primitive Type Arrays",
        "این درس به موضوع «Primitive Type Arrays» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Primitive Type Arrays: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Primitive Type Arrays: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val ints = intArrayOf(1, 2, 3)\n    val doubles = DoubleArray(3) { (it + 1) * 1.5 }\n    val chars = charArrayOf('a', 'b', 'c')\n    println(ints.contentToString())\n    println(doubles.contentToString())\n    println(chars.joinToString(\"\"))\n}\n// Kotlin lesson 255: Primitive Type Arrays",
        "[1, 2, 3]\n[1.5, 3.0, 4.5]\nabc\nنکته: مثال درس «Primitive Type Arrays» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(256,
        "IntArray",
        "این درس به موضوع «IntArray» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["IntArray: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "IntArray: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val values = IntArray(4) { it + 1 }\n    println(values.contentToString())\n    println(values.sum())\n}\n// Kotlin lesson 256: IntArray",
        "خروجی نمونه:\n[1, 2, 3, 4]\n10\nنکته: خروجی درس «IntArray» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(257,
        "LongArray",
        "این درس به موضوع «LongArray» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["LongArray: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LongArray: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val values = longArrayOf(5_000_000_000L, 2L)\n    println(values.contentToString())\n    println(values.max())\n}\n// Kotlin lesson 257: LongArray",
        "خروجی نمونه:\n[5000000000, 2]\n5000000000\nنکته: خروجی درس «LongArray» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(258,
        "DoubleArray",
        "این درس به موضوع «DoubleArray» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["DoubleArray: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "DoubleArray: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val values = doubleArrayOf(1.5, 2.5, 3.0)\n    println(values.contentToString())\n    println(values.average())\n}\n// Kotlin lesson 258: DoubleArray",
        "خروجی نمونه:\n[1.5, 2.5, 3.0]\n2.3333333333333335\nنکته: خروجی درس «DoubleArray» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(259,
        "BooleanArray",
        "این درس به موضوع «BooleanArray» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["BooleanArray: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "BooleanArray: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val flags = BooleanArray(3) { it % 2 == 0 }\n    println(flags.contentToString())\n    println(flags.count { it })\n}\n// Kotlin lesson 259: BooleanArray",
        "خروجی نمونه:\n[true, false, true]\n2\nنکته: خروجی درس «BooleanArray» را با نمونهٔ بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

    add(260,
        "Array Sorting",
        "این درس به موضوع «Array Sorting» در بخش آرایه‌ها می‌پردازد. ساخت آرایه با arrayOf، سازنده Array، آرایه‌های اختصاصی ابتدایی، اندازه، اندیس، تغییر عنصر، پیمایش، آرایه‌های تودرتو و مرتب‌سازی را یاد می‌گیرید.",
        ["Array Sorting: آرایه را با اندازه و نوع مناسب بسازید و عناصر آن را دستکاری کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Sorting: اندازه آرایه ثابت است و اندیس از صفر شروع می‌شود؛ محدوده معتبر را رعایت کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک آرایه عددی بسازید، عنصری را تغییر دهید، مرتب کنید و با joinToString چاپ نمایید."],
        "fun main() {\n    val numbers = arrayOf(3, 1, 4, 2)\n    val sorted = numbers.sortedArray()\n    println(sorted.contentToString())\n    numbers.sort()\n    println(numbers.contentToString())\n    println(numbers.sortedDescending())\n}\n// Kotlin lesson 260: Array Sorting",
        "[1, 2, 3, 4]\n[1, 2, 3, 4]\n[4, 3, 2, 1]\nنکته: مثال درس «Array Sorting» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای انواع ابتدایی از IntArray، LongArray و DoubleArray استفاده کنید تا boxing اضافه ایجاد نشود.",
        "kotlin");

})();
