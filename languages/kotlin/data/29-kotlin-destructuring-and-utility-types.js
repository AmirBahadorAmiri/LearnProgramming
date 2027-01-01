(function () {
    const add = kotlinGroup("29. Kotlin Destructuring and Utility Types");

    add(581,
        "Destructuring Declarations",
        "این درس به موضوع «Destructuring Declarations» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Destructuring Declarations: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Destructuring Declarations: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "data class Point(val x: Int, val y: Int)\n\nfun main() {\n    val (x, y) = Point(3, 4)\n    val (name, age) = Pair(\"Sara\", 25)\n    println(\"$x, $y\")\n    println(\"$name is $age\")\n}\n// Kotlin lesson 581: Destructuring Declarations",
        "3, 4\nSara is 25\nنکته: مثال درس «Destructuring Declarations» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(582,
        "Destructuring Data Classes",
        "این درس به موضوع «Destructuring Data Classes» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Destructuring Data Classes: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Destructuring Data Classes: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "data class Employee(val id: Int, val name: String, val department: String)\n\nfun main() {\n    val employee = Employee(7, \"Sara\", \"Engineering\")\n    val (id, name, _) = employee\n    println(\"$id $name\")\n\n    val employees = listOf(Employee(1, \"Ali\", \"Sales\"), Employee(2, \"Mina\", \"HR\"))\n    for ((empId, empName) in employees) {\n        println(\"$empId: $empName\")\n    }\n}\n// Kotlin lesson 582: Destructuring Data Classes",
        "7 Sara\n1: Ali\n2: Mina\nنکته: مثال درس «Destructuring Data Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(583,
        "Destructuring Maps",
        "این درس به موضوع «Destructuring Maps» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Destructuring Maps: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Destructuring Maps: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val prices = mapOf(\"کتاب\" to 100, \"دفتر\" to 50)\n    for ((name, price) in prices) {\n        println(\"$name: $price\")\n    }\n}\n// Kotlin lesson 583: Destructuring Maps",
        "خروجی نمونه:\nکتاب: 100\nدفتر: 50\nنکته: نتیجهٔ درس «Destructuring Maps» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(584,
        "Destructuring Collections",
        "این درس به موضوع «Destructuring Collections» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Destructuring Collections: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Destructuring Collections: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val values = listOf(10, 20, 30)\n    val (first, second) = values\n    println(\"$first $second\")\n}\n// Kotlin lesson 584: Destructuring Collections",
        "خروجی نمونه:\n10 20\nنکته: نتیجهٔ درس «Destructuring Collections» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(585,
        "componentN() Convention",
        "این درس به موضوع «componentN() Convention» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["componentN() Convention: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "componentN() Convention: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "class Point(val x: Int, val y: Int) {\n    operator fun component1() = x\n    operator fun component2() = y\n}\n\nfun main() {\n    val (x, y) = Point(3, 4)\n    println(\"$x,$y\")\n}\n// Kotlin lesson 585: componentN() Convention",
        "خروجی نمونه:\n3,4\nنکته: نتیجهٔ درس «componentN() Convention» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(586,
        "Pair",
        "این درس به موضوع «Pair» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Pair: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Pair: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val pair = Pair(\"علی\", 30)\n    val (name, age) = pair\n    println(\"$name - $age\")\n    println(pair.first)\n}\n// Kotlin lesson 586: Pair",
        "خروجی نمونه:\nعلی - 30\nعلی\nنکته: نتیجهٔ درس «Pair» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(587,
        "Triple",
        "این درس به موضوع «Triple» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Triple: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Triple: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val triple = Triple(1, \"دو\", true)\n    val (a, b, c) = triple\n    println(\"$a $b $c\")\n}\n// Kotlin lesson 587: Triple",
        "خروجی نمونه:\n1 دو true\nنکته: نتیجهٔ درس «Triple» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(588,
        "to() Function",
        "این درس به موضوع «to() Function» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["to() Function: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "to() Function: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val pair = \"کلید\" to \"مقدار\"\n    val map = mapOf(\"الف\" to 1, \"ب\" to 2)\n    println(pair)\n    println(map)\n}\n// Kotlin lesson 588: to() Function",
        "خروجی نمونه:\n(کلید, مقدار)\n{الف=1, ب=2}\nنکته: نتیجهٔ درس «to() Function» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(589,
        "Range Types",
        "این درس به موضوع «Range Types» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Range Types: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Range Types: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val chars = 'a'..'e'\n    val longs = 1L..3L\n    println(chars.toList())\n    println(longs.toList())\n}\n// Kotlin lesson 589: Range Types",
        "خروجی نمونه:\n[a, b, c, d, e]\n[1, 2, 3]\nنکته: نتیجهٔ درس «Range Types» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(590,
        "Closed Ranges",
        "این درس به موضوع «Closed Ranges» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Closed Ranges: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Closed Ranges: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val range = 1..5\n    println(3 in range)\n    println(5 in range)\n    println(6 in range)\n}\n// Kotlin lesson 590: Closed Ranges",
        "خروجی نمونه:\ntrue\ntrue\nfalse\nنکته: نتیجهٔ درس «Closed Ranges» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(591,
        "Open-Ended Ranges",
        "این درس به موضوع «Open-Ended Ranges» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Open-Ended Ranges: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Open-Ended Ranges: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val range = 10 downTo 1 step 2\n    println(range.toList())\n    println(5 in 1..10)\n}\n// Kotlin lesson 591: Open-Ended Ranges",
        "خروجی نمونه:\n[10, 8, 6, 4, 2]\ntrue\nنکته: نتیجهٔ درس «Open-Ended Ranges» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(592,
        "until Ranges",
        "این درس به موضوع «until Ranges» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["until Ranges: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "until Ranges: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val range = 1 until 4\n    println(range.toList())\n    println(4 in range)\n}\n// Kotlin lesson 592: until Ranges",
        "خروجی نمونه:\n[1, 2, 3]\nfalse\nنکته: نتیجهٔ درس «until Ranges» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(593,
        "downTo Ranges",
        "این درس به موضوع «downTo Ranges» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["downTo Ranges: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "downTo Ranges: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    println((5 downTo 1).toList())\n}\n// Kotlin lesson 593: downTo Ranges",
        "خروجی نمونه:\n[5, 4, 3, 2, 1]\nنکته: نتیجهٔ درس «downTo Ranges» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(594,
        "step Function",
        "این درس به موضوع «step Function» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["step Function: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "step Function: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    println((1..10 step 3).toList())\n    println((10 downTo 1 step 4).toList())\n}\n// Kotlin lesson 594: step Function",
        "خروجی نمونه:\n[1, 4, 7, 10]\n[10, 6, 2]\nنکته: نتیجهٔ درس «step Function» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(595,
        "Progressions",
        "این درس به موضوع «Progressions» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Progressions: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Progressions: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val up = 1..10 step 3\n    val down = 10 downTo 1 step 3\n    val explicit = IntProgression.fromClosedRange(2, 8, 2)\n    println(up.toList())\n    println(down.toList())\n    println(explicit.toList())\n}\n// Kotlin lesson 595: Progressions",
        "[1, 4, 7, 10]\n[10, 7, 4, 1]\n[2, 4, 6, 8]\nنکته: مثال درس «Progressions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(596,
        "Iterable Utilities",
        "این درس به موضوع «Iterable Utilities» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Iterable Utilities: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Iterable Utilities: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    val values = listOf(1, 2, 3)\n    println(values.sum())\n    println(values.joinToString(\"-\"))\n    println(values.associateWith { it * 2 })\n}\n// Kotlin lesson 596: Iterable Utilities",
        "خروجی نمونه:\n6\n1-2-3\n{1=2, 2=4, 3=6}\nنکته: نتیجهٔ درس «Iterable Utilities» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(597,
        "Standard Library Overview",
        "این درس به موضوع «Standard Library Overview» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Standard Library Overview: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Standard Library Overview: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    println(\"متن\".reversed())\n    println(listOf(3, 1, 2).sorted())\n    println(5.coerceIn(1, 3))\n    println(Result.success(10).getOrNull())\n}\n// Kotlin lesson 597: Standard Library Overview",
        "خروجی نمونه:\nنتم\n[1, 2, 3]\n3\n10\nنکته: نتیجهٔ درس «Standard Library Overview» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(598,
        "Lazy Initialization",
        "این درس به موضوع «Lazy Initialization» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Lazy Initialization: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lazy Initialization: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    var counter = 0\n    val value by lazy {\n        counter++\n        \"محاسبه‌شده\"\n    }\n    println(counter)\n    println(value)\n    println(counter)\n}\n// Kotlin lesson 598: Lazy Initialization",
        "خروجی نمونه:\n0\nمحاسبه‌شده\n1\nنکته: نتیجهٔ درس «Lazy Initialization» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(599,
        "Result Type",
        "این درس به موضوع «Result Type» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Result Type: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Result Type: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun divide(a: Int, b: Int): Result<Int> {\n    if (b == 0) return Result.failure(IllegalArgumentException(\"b is zero\"))\n    return Result.success(a / b)\n}\n\nfun main() {\n    val ok = divide(10, 2)\n    println(ok.getOrNull())\n    println(ok.map { it * 2 }.getOrNull())\n\n    val bad = divide(10, 0)\n    println(bad.isFailure)\n    println(bad.exceptionOrNull()?.message)\n    println(bad.recover { 0 }.getOrNull())\n}\n// Kotlin lesson 599: Result Type",
        "5\n10\ntrue\nb is zero\n0\nنکته: مثال درس «Result Type» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

    add(600,
        "Standard Library Utility Functions",
        "این درس به موضوع «Standard Library Utility Functions» در بخش تخریب و انواع کمکی می‌پردازد. تخریب اعلان‌ها برای data class، Map و مجموعه، componentN، Pair و Triple و to، انواع Range و open-ended و until/downTo/step، progressionها، توابع کمکی کتابخانه استاندارد، Lazy و Result را می‌آموزید.",
        ["Standard Library Utility Functions: شکل تخریب یا نوع کمکی موردنظر را در یک نمونه واقعی به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Standard Library Utility Functions: ترتیب componentN در تخریب مهم است و for ((key, value) in map) روی entryها کار می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک data class و یک Map را تخریب کنید و با Pair و Range نتیجه را بسازید."],
        "fun main() {\n    println(10.coerceAtLeast(20))\n    println(\"  متن  \".trim())\n    println(listOf(1, 2, 3).joinToString(\",\"))\n}\n// Kotlin lesson 600: Standard Library Utility Functions",
        "خروجی نمونه:\n20\nمتن\n1,2,3\nنکته: نتیجهٔ درس «Standard Library Utility Functions» را با خروجی بالا مقایسه کنید.",
        "تخریب را برای داده‌های کوچک و خوانا استفاده کنید؛ در ساختارهای بزرگ یا پرتغییر به دسترسی نام‌دار فکر کنید.",
        "kotlin");

})();
