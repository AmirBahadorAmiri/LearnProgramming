(function () {
    const add = kotlinGroup("11. Kotlin Conditional Statements");

    add(201,
        "Conditional Expressions",
        "این درس به موضوع «Conditional Expressions» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Conditional Expressions: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Conditional Expressions: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val age = 20\n    val status = if (age >= 18) \"بزرگسال\" else \"کودک\"\n    println(status)\n}\n// Kotlin lesson 201: Conditional Expressions",
        "خروجی نمونه:\nبزرگسال\nنکته: خروجی درس «Conditional Expressions» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(202,
        "if Expression",
        "این درس به موضوع «if Expression» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["if Expression: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "if Expression: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val age = 20\n    val status = if (age >= 18) \"Adult\" else \"Minor\"\n    println(status)\n    val max = if (10 > 5) 10 else 5\n    println(max)\n}\n// Kotlin lesson 202: if Expression",
        "Adult\n10\nنکته: مثال درس «if Expression» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(203,
        "if...else",
        "این درس به موضوع «if...else» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["if...else: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "if...else: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val number = 7\n    if (number % 2 == 0) {\n        println(\"Even\")\n    } else {\n        println(\"Odd\")\n    }\n}\n// Kotlin lesson 203: if...else",
        "Odd\nنکته: مثال درس «if...else» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(204,
        "else if",
        "این درس به موضوع «else if» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["else if: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "else if: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun grade(score: Int): String {\n    if (score >= 90) return \"A\"\n    else if (score >= 80) return \"B\"\n    else if (score >= 70) return \"C\"\n    else return \"F\"\n}\n\nfun main() {\n    println(grade(85))\n    println(grade(72))\n    println(grade(40))\n}\n// Kotlin lesson 204: else if",
        "B\nC\nF\nنکته: مثال درس «else if» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(205,
        "Nested if Statements",
        "این درس به موضوع «Nested if Statements» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Nested if Statements: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nested if Statements: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val score = 87\n    if (score >= 50) {\n        if (score >= 85) {\n            println(\"عالی\")\n        } else {\n            println(\"قبول\")\n        }\n    } else {\n        println(\"مردود\")\n    }\n}\n// Kotlin lesson 205: Nested if Statements",
        "خروجی نمونه:\nعالی\nنکته: خروجی درس «Nested if Statements» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(206,
        "Multiple Conditions",
        "این درس به موضوع «Multiple Conditions» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Multiple Conditions: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multiple Conditions: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val age = 22\n    val hasLicense = true\n    if (age >= 18 && hasLicense) {\n        println(\"اجازهٔ رانندگی صادر می‌شود\")\n    } else {\n        println(\"شرایط کامل نیست\")\n    }\n}\n// Kotlin lesson 206: Multiple Conditions",
        "خروجی نمونه:\nاجازهٔ رانندگی صادر می‌شود\nنکته: خروجی درس «Multiple Conditions» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(207,
        "Logical Conditions",
        "این درس به موضوع «Logical Conditions» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Logical Conditions: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Logical Conditions: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val isWeekend = false\n    val isHoliday = true\n    val isFree = isWeekend || isHoliday\n    val canRest = isFree && !false\n    println(canRest)\n}\n// Kotlin lesson 207: Logical Conditions",
        "خروجی نمونه:\ntrue\nنکته: خروجی درس «Logical Conditions» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(208,
        "Comparison Conditions",
        "این درس به موضوع «Comparison Conditions» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Comparison Conditions: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Comparison Conditions: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val temperature = 28\n    println(temperature > 20)\n    println(temperature in 20..30)\n    println(temperature != 0)\n}\n// Kotlin lesson 208: Comparison Conditions",
        "خروجی نمونه:\ntrue\ntrue\ntrue\nنکته: خروجی درس «Comparison Conditions» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(209,
        "When Expression",
        "این درس به موضوع «When Expression» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["When Expression: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "When Expression: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun describe(day: Int): String {\n    return when (day) {\n        1 -> \"Monday\"\n        2 -> \"Tuesday\"\n        6, 7 -> \"Weekend\"\n        else -> \"Other day\"\n    }\n}\n\nfun main() {\n    println(describe(1))\n    println(describe(7))\n    println(describe(4))\n}\n// Kotlin lesson 209: When Expression",
        "Monday\nWeekend\nOther day\nنکته: مثال درس «When Expression» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(210,
        "when Statement",
        "این درس به موضوع «when Statement» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["when Statement: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "when Statement: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val command = \"start\"\n    when (command) {\n        \"start\" -> println(\"Starting...\")\n        \"stop\" -> println(\"Stopping...\")\n        \"status\" -> {\n            println(\"Checking status\")\n            println(\"Everything is fine\")\n        }\n        else -> println(\"Unknown command\")\n    }\n}\n// Kotlin lesson 210: when Statement",
        "Starting...\nنکته: مثال درس «when Statement» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(211,
        "when with Multiple Conditions",
        "این درس به موضوع «when with Multiple Conditions» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["when with Multiple Conditions: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "when with Multiple Conditions: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun classify(char: Char): String {\n    return when (char) {\n        'a', 'e', 'i', 'o', 'u' -> \"vowel\"\n        'A', 'E', 'I', 'O', 'U' -> \"vowel\"\n        in 'a'..'z' -> \"lowercase\"\n        in 'A'..'Z' -> \"uppercase\"\n        else -> \"other\"\n    }\n}\n\nfun main() {\n    println(classify('e'))\n    println(classify('b'))\n    println(classify('Z'))\n}\n// Kotlin lesson 211: when with Multiple Conditions",
        "vowel\nlowercase\nuppercase\nنکته: مثال درس «when with Multiple Conditions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(212,
        "when with Ranges",
        "این درس به موضوع «when with Ranges» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["when with Ranges: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "when with Ranges: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun scoreLabel(score: Int): String {\n    return when (score) {\n        in 90..100 -> \"Excellent\"\n        in 70..89 -> \"Good\"\n        in 50..69 -> \"Average\"\n        !in 0..100 -> \"Invalid\"\n        else -> \"Fail\"\n    }\n}\n\nfun main() {\n    println(scoreLabel(95))\n    println(scoreLabel(60))\n    println(scoreLabel(-5))\n}\n// Kotlin lesson 212: when with Ranges",
        "Excellent\nAverage\nInvalid\nنکته: مثال درس «when with Ranges» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(213,
        "when with Type Checks",
        "این درس به موضوع «when with Type Checks» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["when with Type Checks: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "when with Type Checks: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun show(value: Any): String {\n    return when (value) {\n        is String -> \"String length=\" + value.length\n        is Int -> \"Int value=\" + value\n        is Double -> \"Double value=\" + value\n        is Boolean -> \"Boolean \" + value\n        else -> \"Unknown\"\n    }\n}\n\nfun main() {\n    println(show(\"Kotlin\"))\n    println(show(42))\n    println(show(false))\n}\n// Kotlin lesson 213: when with Type Checks",
        "String length=6\nInt value=42\nBoolean false\nنکته: مثال درس «when with Type Checks» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(214,
        "when without an Argument",
        "این درس به موضوع «when without an Argument» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["when without an Argument: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "when without an Argument: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val age = 25\n    val student = true\n    when {\n        age < 18 -> println(\"Minor\")\n        age < 30 && student -> println(\"Young student\")\n        age < 30 -> println(\"Young adult\")\n        else -> println(\"Adult\")\n    }\n}\n// Kotlin lesson 214: when without an Argument",
        "Young student\nنکته: مثال درس «when without an Argument» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(215,
        "when as an Expression",
        "این درس به موضوع «when as an Expression» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["when as an Expression: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "when as an Expression: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val day = 5\n    val type = when (day) {\n        1, 7 -> \"تعطیل\"\n        in 2..6 -> \"کاری\"\n        else -> \"نامعتبر\"\n    }\n    println(type)\n}\n// Kotlin lesson 215: when as an Expression",
        "خروجی نمونه:\nکاری\nنکته: خروجی درس «when as an Expression» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(216,
        "Exhaustive when Expressions",
        "این درس به موضوع «Exhaustive when Expressions» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Exhaustive when Expressions: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Exhaustive when Expressions: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "enum class Color { RED, GREEN, BLUE }\n\nfun name(color: Color): String = when (color) {\n    Color.RED -> \"قرمز\"\n    Color.GREEN -> \"سبز\"\n    Color.BLUE -> \"آبی\"\n}\n\nfun main() {\n    println(name(Color.GREEN))\n}\n// Kotlin lesson 216: Exhaustive when Expressions",
        "خروجی نمونه:\nسبز\nنکته: خروجی درس «Exhaustive when Expressions» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(217,
        "else Branch",
        "این درس به موضوع «else Branch» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["else Branch: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "else Branch: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val code = 9\n    val label = when (code) {\n        1 -> \"یک\"\n        2 -> \"دو\"\n        else -> \"سایر\"\n    }\n    println(label)\n}\n// Kotlin lesson 217: else Branch",
        "خروجی نمونه:\nسایر\nنکته: خروجی درس «else Branch» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(218,
        "Subject in when",
        "این درس به موضوع «Subject in when» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Subject in when: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Subject in when: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val value = 15\n    val result = when (val checked = value) {\n        15 -> \"پانزده\"\n        else -> \"مقدار $checked\"\n    }\n    println(result)\n}\n// Kotlin lesson 218: Subject in when",
        "خروجی نمونه:\nپانزده\nنکته: خروجی درس «Subject in when» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(219,
        "Conditional Assignment",
        "این درس به موضوع «Conditional Assignment» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Conditional Assignment: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Conditional Assignment: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val loggedIn = false\n    val label = if (loggedIn) \"خوش آمدید\" else \"وارد شوید\"\n    println(label)\n}\n// Kotlin lesson 219: Conditional Assignment",
        "خروجی نمونه:\nوارد شوید\nنکته: خروجی درس «Conditional Assignment» را با نمونهٔ بالا مقایسه کنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

    add(220,
        "Conditional Expression Best Practices",
        "این درس به موضوع «Conditional Expression Best Practices» در بخش شرط‌ها می‌پردازد. if به‌عنوان عبارت، شاخه‌های else و else if، شرط‌های تودرتو و ترکیبی، when با مقدار، محدوده و نوع، when بدون آرگومان و اندازه‌گیری جامعیت آن را می‌آموزید.",
        ["Conditional Expression Best Practices: شرط موردنظر را با داده‌های مختلف و حالت‌های مرزی آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Conditional Expression Best Practices: when در صورت استفاده به‌عنوان عبارت باید جامع باشد یا شاخه else داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تصمیم چندحالته را یک‌بار با if و یک‌بار با when بنویسید و خروجی را مقایسه کنید."],
        "fun main() {\n    val score = 74\n    val grade = when {\n        score >= 90 -> \"A\"\n        score >= 75 -> \"B\"\n        score >= 60 -> \"C\"\n        else -> \"D\"\n    }\n    println(\"نمره: $grade\")\n}\n// Kotlin lesson 220: Conditional Expression Best Practices",
        "خروجی نمونه:\nنمره: C\nنکته: شروط را از خاص به عام بنویسید و در whenهای عبارتی شاخهٔ else را فراموش نکنید.",
        "وقتی مقدارها یا نوع‌های مشخصی را بررسی می‌کنید، when خواناتر است؛ شاخه else را آگاهانه انتخاب کنید.",
        "kotlin");

})();
