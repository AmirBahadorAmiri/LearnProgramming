(function () {
    const add = kotlinGroup("09. Kotlin Strings and Characters");

    add(161,
        "Introduction to Strings",
        "این درس به موضوع «Introduction to Strings» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["Introduction to Strings: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Strings: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val text = \"کاتلین\"\n    println(text)\n    println(\"تعداد کاراکترها: ${text.length}\")\n}\n// Kotlin lesson 161: Introduction to Strings",
        "خروجی نمونه:\nکاتلین\nتعداد کاراکترها: 6\nنکته: نمونهٔ درس «Introduction to Strings» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(162,
        "Creating Strings",
        "این درس به موضوع «Creating Strings» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["Creating Strings: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating Strings: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val normal = \"سلام\"\n    val escaped = \"خط\\nدوم\"\n    val raw = \"\"\"متن خام\"\"\"\n    println(normal)\n    println(escaped)\n    println(raw)\n}\n// Kotlin lesson 162: Creating Strings",
        "خروجی نمونه:\nسلام\nخط\nدوم\nمتن خام\nنکته: نمونهٔ درس «Creating Strings» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(163,
        "String Literals",
        "این درس به موضوع «String Literals» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Literals: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Literals: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val regular = \"Hello\\nWorld\"\n    val raw = \"\"\"Hello\nWorld\"\"\"\n    println(regular == raw)\n    println(regular)\n}\n// Kotlin lesson 163: String Literals",
        "true\nHello\nWorld\nنکته: مثال درس «String Literals» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(164,
        "Escaped Strings",
        "این درس به موضوع «Escaped Strings» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["Escaped Strings: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Escaped Strings: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    println(\"تب\\tجدول\")\n    println(\"نقل\\\"قول\\\"\")\n    println(\"مسیر: C:\\\\temp\\\\file.txt\")\n}\n// Kotlin lesson 164: Escaped Strings",
        "خروجی نمونه:\nتب\tجدول\nنقل\"قول\"\nمسیر: C:\\temp\\file.txt\nنکته: نمونهٔ درس «Escaped Strings» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(165,
        "Raw Strings",
        "این درس به موضوع «Raw Strings» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["Raw Strings: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Raw Strings: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val path = \"\"\"C:\\Users\\Ali\\Documents\"\"\"\n    val regex = \"\"\"\\d+\\.\\d+\"\"\"\n    println(path)\n    println(regex)\n    println(Regex(regex).matches(\"3.14\"))\n}\n// Kotlin lesson 165: Raw Strings",
        "C:\\Users\\Ali\\Documents\n\\d+\\.\\d+\ntrue\nنکته: مثال درس «Raw Strings» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(166,
        "Triple-Quoted Strings",
        "این درس به موضوع «Triple-Quoted Strings» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["Triple-Quoted Strings: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Triple-Quoted Strings: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val text = \"\"\"خط اول\nخط دوم با \"نقل قول\" \"\"\"\n    println(text.trim())\n}\n// Kotlin lesson 166: Triple-Quoted Strings",
        "خروجی نمونه:\nخط اول\nخط دوم با \"نقل قول\"\nنکته: نمونهٔ درس «Triple-Quoted Strings» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(167,
        "String Templates",
        "این درس به موضوع «String Templates» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Templates: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Templates: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val name = \"Sara\"\n    val age = 25\n    val message = \"Name: $name, Age: $age\"\n    println(message)\n    println(\"Next year: \" + (age + 1))\n}\n// Kotlin lesson 167: String Templates",
        "Name: Sara, Age: 25\nNext year: 26\nنکته: مثال درس «String Templates» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(168,
        "String Interpolation",
        "این درس به موضوع «String Interpolation» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Interpolation: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Interpolation: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val name = \"علی\"\n    val age = 30\n    println(\"نام: $name، سن: $age\")\n    println(\"سال بعد: ${age + 1}\")\n}\n// Kotlin lesson 168: String Interpolation",
        "خروجی نمونه:\nنام: علی، سن: 30\nسال بعد: 31\nنکته: نمونهٔ درس «String Interpolation» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(169,
        "String Expressions",
        "این درس به موضوع «String Expressions» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Expressions: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Expressions: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val a = 4\n    val b = 6\n    val text = \"حاصل جمع $a و $b برابر ${a + b} است.\"\n    println(text)\n}\n// Kotlin lesson 169: String Expressions",
        "خروجی نمونه:\nحاصل جمع 4 و 6 برابر 10 است.\nنکته: نمونهٔ درس «String Expressions» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(170,
        "String Length",
        "این درس به موضوع «String Length» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Length: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Length: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val text = \"Kotlin\"\n    val empty = \"\"\n    println(text.length)\n    println(empty.length)\n    println(empty.isEmpty())\n    println(text.length > 5)\n}\n// Kotlin lesson 170: String Length",
        "6\n0\ntrue\ntrue\nنکته: مثال درس «String Length» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(171,
        "Accessing String Characters",
        "این درس به موضوع «Accessing String Characters» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["Accessing String Characters: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Accessing String Characters: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val word = \"Kotlin\"\n    println(word[0])\n    println(word.first())\n    println(word.last())\n}\n// Kotlin lesson 171: Accessing String Characters",
        "خروجی نمونه:\nK\nK\nn\nنکته: نمونهٔ درس «Accessing String Characters» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(172,
        "String Indexing",
        "این درس به موضوع «String Indexing» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Indexing: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Indexing: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val text = \"Kotlin\"\n    println(text[0])\n    println(text[text.lastIndex])\n    println(text.getOrNull(10))\n    println(text[2])\n}\n// Kotlin lesson 172: String Indexing",
        "K\nn\nnull\nt\nنکته: مثال درس «String Indexing» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(173,
        "String Iteration",
        "این درس به موضوع «String Iteration» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Iteration: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Iteration: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val word = \"Kotlin\"\n    for (letter in word) {\n        print(letter + \"-\")\n    }\n    println()\n    word.forEachIndexed { index, ch ->\n        println(\"$index:$ch\")\n    }\n}\n// Kotlin lesson 173: String Iteration",
        "K-o-t-l-i-n-\n0:K\n1:o\n2:t\n3:l\n4:i\n5:n\nنکته: مثال درس «String Iteration» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(174,
        "String Immutability",
        "این درس به موضوع «String Immutability» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Immutability: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Immutability: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    var text = \"سلام\"\n    val upper = text.uppercase()\n    text = text + \" دنیا\"\n    println(upper)\n    println(text)\n}\n// Kotlin lesson 174: String Immutability",
        "خروجی نمونه:\nسلام\nسلام دنیا\nنکته: نمونهٔ درس «String Immutability» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(175,
        "String Concatenation",
        "این درس به موضوع «String Concatenation» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Concatenation: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Concatenation: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val first = \"Kotlin\"\n    val second = \" \" + 2\n    val result = first + second\n    println(result)\n    println(first.plus(\" Basics\"))\n}\n// Kotlin lesson 175: String Concatenation",
        "Kotlin 2\nKotlin Basics\nنکته: مثال درس «String Concatenation» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(176,
        "String Comparison",
        "این درس به موضوع «String Comparison» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Comparison: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Comparison: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    println(\"apple\" < \"banana\")\n    println(\"Kotlin\" == \"Kotlin\")\n    println(\"Kotlin\".compareTo(\"kotlin\", ignoreCase = true))\n    println(\"abc\".compareTo(\"xyz\") < 0)\n}\n// Kotlin lesson 176: String Comparison",
        "true\ntrue\n0\ntrue\nنکته: مثال درس «String Comparison» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(177,
        "String Equality",
        "این درس به موضوع «String Equality» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Equality: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Equality: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val a = \"Hello\"\n    val b = \"Hel\" + \"lo\"\n    val c = String(charArrayOf('H', 'e', 'l', 'l', 'o'))\n    println(a == b)\n    println(a == c)\n    println(a === c)\n    println(a.equals(\"HELLO\", ignoreCase = true))\n}\n// Kotlin lesson 177: String Equality",
        "true\ntrue\nfalse\ntrue\nنکته: مثال درس «String Equality» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(178,
        "String Formatting",
        "این درس به موضوع «String Formatting» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Formatting: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Formatting: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val price = 12.3456\n    val count = 7\n    println(\"%.2f\".format(price))\n    println(\"%05d\".format(count))\n    println(\"%-10s|\".format(\"Kotlin\"))\n    println(String.format(\"Sum: %.1f\", 10.55))\n}\n// Kotlin lesson 178: String Formatting",
        "12.35\n00007\nKotlin    |\nSum: 10.6\nنکته: مثال درس «String Formatting» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(179,
        "String Methods",
        "این درس به موضوع «String Methods» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["String Methods: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Methods: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val text = \"  Kotlin Programming  \"\n    println(text.trim())\n    println(text.trim().lowercase())\n    println(text.trim().startsWith(\"Kotlin\"))\n    println(text.trim().replace(\"Programming\", \"آموزش\"))\n}\n// Kotlin lesson 179: String Methods",
        "خروجی نمونه:\nKotlin Programming\nkotlin programming\ntrue\nKotlin آموزش\nنکته: نمونهٔ درس «String Methods» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

    add(180,
        "StringBuilder",
        "این درس به موضوع «StringBuilder» در بخش رشته‌ها و کاراکترها می‌پردازد. ساخت رشته با literal، escape و triple-quote، الگوهای رشته‌ای، اندیس‌گذاری، پیمایش، تغییرناپذیری، مقایسه، قالب‌بندی، متدهای متنی و StringBuilder را می‌آموزید.",
        ["StringBuilder: رشته یا متد موردنظر را روی یک ورودی نمونه آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "StringBuilder: رشته در کاتلین تغییرناپذیر است و هر عملیات رشته جدیدی برمی‌گرداند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک متن کاربر را پاک‌سازی، قالب‌بندی و سپس با joinToString یا StringBuilder بسازید."],
        "fun main() {\n    val builder = StringBuilder()\n    for (i in 1..5) {\n        builder.append(i)\n        if (i < 5) builder.append(\"-\")\n    }\n    println(builder.toString())\n\n    val result = buildString {\n        append(\"Hello\")\n        append(\", \")\n        append(\"Kotlin\")\n    }\n    println(result)\n}\n// Kotlin lesson 180: StringBuilder",
        "1-2-3-4-5\nHello, Kotlin\nنکته: مثال درس «StringBuilder» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای ساخت مرحله‌ای متن‌های طولانی از StringBuilder و برای متن ساده از string template استفاده کنید.",
        "kotlin");

})();
