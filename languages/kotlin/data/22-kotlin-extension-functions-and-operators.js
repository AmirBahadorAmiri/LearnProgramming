(function () {
    const add = kotlinGroup("22. Kotlin Extension Functions and Operators");

    add(421,
        "Introduction to Extensions",
        "این درس به موضوع «Introduction to Extensions» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Introduction to Extensions: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Extensions: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "fun String.exclaim(): String = this + \"!\"\n\nfun main() {\n    println(\"سلام\".exclaim())\n}\n// Kotlin lesson 421: Introduction to Extensions",
        "خروجی نمونه:\nسلام!\nنکته: نتیجهٔ درس «Introduction to Extensions» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(422,
        "Extension Functions",
        "این درس به موضوع «Extension Functions» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Functions: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Functions: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "fun String.lastChar(): Char = this[length - 1]\nfun Int.isEven(): Boolean = this % 2 == 0\n\nfun main() {\n    println(\"Kotlin\".lastChar())\n    println(8.isEven())\n}\n// Kotlin lesson 422: Extension Functions",
        "n\ntrue\nنکته: مثال درس «Extension Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(423,
        "Extension Properties",
        "این درس به موضوع «Extension Properties» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Properties: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Properties: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "val String.lastChar: Char\n    get() = this[length - 1]\n\nvar StringBuilder.lastChar: Char\n    get() = this[length - 1]\n    set(value) {\n        this.setCharAt(length - 1, value)\n    }\n\nfun main() {\n    println(\"Kotlin\".lastChar)\n    val sb = StringBuilder(\"Hi\")\n    sb.lastChar = '!'\n    println(sb)\n}\n// Kotlin lesson 423: Extension Properties",
        "n\nH!\nنکته: مثال درس «Extension Properties» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(424,
        "Extension Receivers",
        "این درس به موضوع «Extension Receivers» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Receivers: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Receivers: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "fun List<Int>.secondOrZero(): Int = if (size > 1) this[1] else 0\n\nfun main() {\n    println(listOf(4, 8, 12).secondOrZero())\n    println(listOf(4).secondOrZero())\n}\n// Kotlin lesson 424: Extension Receivers",
        "خروجی نمونه:\n8\n0\nنکته: نتیجهٔ درس «Extension Receivers» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(425,
        "Extension Function Parameters",
        "این درس به موضوع «Extension Function Parameters» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Function Parameters: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Function Parameters: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "fun String.repeatWith(separator: String, count: Int): String =\n    List(count) { this }.joinToString(separator)\n\nfun main() {\n    println(\"ها\".repeatWith(\"-\", 3))\n}\n// Kotlin lesson 425: Extension Function Parameters",
        "خروجی نمونه:\nها-ها-ها\nنکته: نتیجهٔ درس «Extension Function Parameters» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(426,
        "Extension Function Imports",
        "این درس به موضوع «Extension Function Imports» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Function Imports: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Function Imports: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "package util\n\nfun String.shout(): String = uppercase() + \"!\"\n\n// در فایل دیگر:\n// import util.shout\nfun main() {\n    println(\"kotlin\".shout())\n}\n// Kotlin lesson 426: Extension Function Imports",
        "خروجی نمونه:\nKOTLIN!\nنکته: در پروژهٔ چندفایلی، تابع توسعه با همان نام بسته import می‌شود.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(427,
        "Extension Functions on Nullable Types",
        "این درس به موضوع «Extension Functions on Nullable Types» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Functions on Nullable Types: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Functions on Nullable Types: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "fun String?.orFallback(): String = if (this == null) \"خالی\" else this\n\nfun main() {\n    val value: String? = null\n    println(value.orFallback())\n    println(\"متن\".orFallback())\n}\n// Kotlin lesson 427: Extension Functions on Nullable Types",
        "خروجی نمونه:\nخالی\nمتن\nنکته: نتیجهٔ درس «Extension Functions on Nullable Types» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(428,
        "Extension Functions on Generic Types",
        "این درس به موضوع «Extension Functions on Generic Types» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Functions on Generic Types: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Functions on Generic Types: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "fun <T> List<T>.second(): T = this[1]\n\nfun main() {\n    println(listOf(\"الف\", \"ب\").second())\n    println(listOf(10, 20).second())\n}\n// Kotlin lesson 428: Extension Functions on Generic Types",
        "خروجی نمونه:\nب\n20\nنکته: نتیجهٔ درس «Extension Functions on Generic Types» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(429,
        "Member Extensions",
        "این درس به موضوع «Member Extensions» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Member Extensions: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Member Extensions: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "class Form {\n    val fields = mutableListOf<String>()\n\n    fun String.addField() {\n        fields.add(this)\n    }\n}\n\nfun main() {\n    val form = Form()\n    with(form) {\n        \"name\".addField()\n        \"email\".addField()\n    }\n    println(form.fields)\n}\n// Kotlin lesson 429: Member Extensions",
        "[name, email]\nنکته: مثال درس «Member Extensions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(430,
        "Extension Resolution",
        "این درس به موضوع «Extension Resolution» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Extension Resolution: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Resolution: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "open class Base\nclass Child : Base()\n\nfun Base.name(): String = \"Base\"\nfun Child.name(): String = \"Child\"\n\nfun main() {\n    val base: Base = Child()\n    val child: Child = Child()\n    println(base.name())\n    println(child.name())\n}\n// Kotlin lesson 430: Extension Resolution",
        "Base\nChild\nنکته: مثال درس «Extension Resolution» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(431,
        "Static Resolution of Extensions",
        "این درس به موضوع «Static Resolution of Extensions» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Static Resolution of Extensions: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Static Resolution of Extensions: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "open class Base\nclass Child : Base()\n\nfun Base.kind() = \"پایه\"\nfun Child.kind() = \"فرزند\"\n\nfun main() {\n    val value: Base = Child()\n    println(value.kind())\n}\n// Kotlin lesson 431: Static Resolution of Extensions",
        "خروجی نمونه:\nپایه\nنکته: توابع توسعه به‌صورت ایستا و بر اساس نوع متغیر حل می‌شوند.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(432,
        "Operator Overloading",
        "این درس به موضوع «Operator Overloading» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Operator Overloading: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Operator Overloading: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "data class Money(val amount: Int) {\n    operator fun plus(other: Money): Money {\n        return Money(amount + other.amount)\n    }\n}\n\nfun main() {\n    val total = Money(1500) + Money(2500)\n    println(total)\n}\n// Kotlin lesson 432: Operator Overloading",
        "Money(amount=4000)\nنکته: مثال درس «Operator Overloading» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(433,
        "Operator Functions",
        "این درس به موضوع «Operator Functions» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Operator Functions: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Operator Functions: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "data class Point(val x: Int, val y: Int) {\n    operator fun plus(other: Point) = Point(x + other.x, y + other.y)\n    operator fun get(index: Int): Int = if (index == 0) x else y\n}\n\nfun main() {\n    val sum = Point(1, 2) + Point(3, 4)\n    println(sum)\n    println(sum[1])\n}\n// Kotlin lesson 433: Operator Functions",
        "Point(x=4, y=6)\n6\nنکته: مثال درس «Operator Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(434,
        "Unary Operator Overloading",
        "این درس به موضوع «Unary Operator Overloading» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Unary Operator Overloading: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Unary Operator Overloading: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "data class Counter(val value: Int) {\n    operator fun unaryMinus() = Counter(-value)\n}\n\nfun main() {\n    println(-Counter(5))\n}\n// Kotlin lesson 434: Unary Operator Overloading",
        "خروجی نمونه:\nCounter(value=-5)\nنکته: نتیجهٔ درس «Unary Operator Overloading» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(435,
        "Binary Operator Overloading",
        "این درس به موضوع «Binary Operator Overloading» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Binary Operator Overloading: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Binary Operator Overloading: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "data class Money(val amount: Int) {\n    operator fun plus(other: Money) = Money(amount + other.amount)\n}\n\nfun main() {\n    println(Money(100) + Money(50))\n}\n// Kotlin lesson 435: Binary Operator Overloading",
        "خروجی نمونه:\nMoney(amount=150)\nنکته: نتیجهٔ درس «Binary Operator Overloading» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(436,
        "Comparison Operator Overloading",
        "این درس به موضوع «Comparison Operator Overloading» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Comparison Operator Overloading: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Comparison Operator Overloading: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "data class Version(val number: Int) {\n    operator fun compareTo(other: Version): Int = number - other.number\n}\n\nfun main() {\n    println(Version(2) > Version(1))\n    println(Version(1) < Version(2))\n}\n// Kotlin lesson 436: Comparison Operator Overloading",
        "خروجی نمونه:\ntrue\ntrue\nنکته: نتیجهٔ درس «Comparison Operator Overloading» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(437,
        "Equality Operator Overloading",
        "این درس به موضوع «Equality Operator Overloading» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Equality Operator Overloading: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Equality Operator Overloading: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "class Box(val value: Int) {\n    override fun equals(other: Any?): Boolean = other is Box && other.value == value\n    override fun hashCode(): Int = value\n}\n\nfun main() {\n    println(Box(3) == Box(3))\n    println(Box(3) === Box(3))\n}\n// Kotlin lesson 437: Equality Operator Overloading",
        "خروجی نمونه:\ntrue\nfalse\nنکته: نتیجهٔ درس «Equality Operator Overloading» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(438,
        "Indexed Access Operators",
        "این درس به موضوع «Indexed Access Operators» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Indexed Access Operators: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Indexed Access Operators: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "class Grid {\n    private val cells = IntArray(9) { it }\n    operator fun get(index: Int): Int = cells[index]\n    operator fun set(index: Int, value: Int) { cells[index] = value }\n}\n\nfun main() {\n    val grid = Grid()\n    grid[2] = 50\n    println(grid[2])\n}\n// Kotlin lesson 438: Indexed Access Operators",
        "خروجی نمونه:\n50\nنکته: نتیجهٔ درس «Indexed Access Operators» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(439,
        "Infix Functions",
        "این درس به موضوع «Infix Functions» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["Infix Functions: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Infix Functions: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "infix fun Int.add(other: Int): Int = this + other\n\nfun main() {\n    println(5 add 3)\n    println(10 add 25)\n}\n// Kotlin lesson 439: Infix Functions",
        "8\n35\nنکته: مثال درس «Infix Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

    add(440,
        "invoke Operator",
        "این درس به موضوع «invoke Operator» در بخش توابع توسعه و عملگرها می‌پردازد. توابع و ویژگی‌های توسعه، گیرنده، import، توسعه روی نوع nullable و جنریک، حل‌وفصل ایستا، سایه‌انداختن عضو، عملگرهای unary/binary/indexed و infix و invoke را یاد می‌گیرید.",
        ["invoke Operator: تابع توسعه یا عملگر موردنظر را روی گیرنده مناسب تعریف و فراخوانی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "invoke Operator: توابع توسعه به‌صورت ایستا حل می‌شوند و نمی‌توانند وضعیت خصوصی کلاس را بدون دسترسی مناسب تغییر دهند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع توسعه برای String یا List بنویسید و یک عملگر سفارشی با operator تعریف کنید."],
        "class Multiplier(val factor: Int) {\n    operator fun invoke(value: Int): Int = value * factor\n}\n\nfun main() {\n    val triple = Multiplier(3)\n    println(triple(7))\n}\n// Kotlin lesson 440: invoke Operator",
        "خروجی نمونه:\n21\nنکته: نتیجهٔ درس «invoke Operator» را با خروجی بالا مقایسه کنید.",
        "برای API خواناتر از extension و infix استفاده کنید اما دامنه import و احتمال تداخل نام‌ها را در نظر بگیرید.",
        "kotlin");

})();
