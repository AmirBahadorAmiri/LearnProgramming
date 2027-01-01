(function () {
    const add = kotlinGroup("19. Kotlin Special Class Types");

    add(361,
        "Data Classes",
        "این درس به موضوع «Data Classes» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Data Classes: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Classes: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "data class Product(val id: Int, val name: String, val price: Int)\n\nfun main() {\n    val product = Product(1, \"Book\", 100)\n    println(product)\n    println(product.name)\n    println(product == Product(1, \"Book\", 100))\n}\n// Kotlin lesson 361: Data Classes",
        "Product(id=1, name=Book, price=100)\nBook\ntrue\nنکته: مثال درس «Data Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(362,
        "Data Class Properties",
        "این درس به موضوع «Data Class Properties» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Data Class Properties: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Class Properties: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "data class User(val id: Int, val name: String)\n\nfun main() {\n    val user = User(1, \"سارا\")\n    println(user.id)\n    println(user.name)\n}\n// Kotlin lesson 362: Data Class Properties",
        "خروجی نمونه:\n1\nسارا\nنکته: خروجی درس «Data Class Properties» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(363,
        "copy() Function",
        "این درس به موضوع «copy() Function» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["copy() Function: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "copy() Function: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "data class User(val name: String, val age: Int)\n\nfun main() {\n    val first = User(\"علی\", 30)\n    val second = first.copy(age = 31)\n    println(first)\n    println(second)\n}\n// Kotlin lesson 363: copy() Function",
        "خروجی نمونه:\nUser(name=علی, age=30)\nUser(name=علی, age=31)\nنکته: خروجی درس «copy() Function» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(364,
        "componentN() Functions",
        "این درس به موضوع «componentN() Functions» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["componentN() Functions: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "componentN() Functions: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "data class Point(val x: Int, val y: Int)\n\nfun main() {\n    val p = Point(3, 4)\n    println(p.component1())\n    println(p.component2())\n}\n// Kotlin lesson 364: componentN() Functions",
        "خروجی نمونه:\n3\n4\nنکته: خروجی درس «componentN() Functions» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(365,
        "Generated equals()",
        "این درس به موضوع «Generated equals()» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Generated equals(): نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generated equals(): data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "data class Item(val code: Int, val name: String)\n\nfun main() {\n    println(Item(1, \"قلم\") == Item(1, \"قلم\"))\n    println(Item(1, \"قلم\") == Item(2, \"قلم\"))\n}\n// Kotlin lesson 365: Generated equals()",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی درس «Generated equals()» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(366,
        "Generated hashCode()",
        "این درس به موضوع «Generated hashCode()» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Generated hashCode(): نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generated hashCode(): data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "data class Item(val code: Int, val name: String)\n\nfun main() {\n    val a = Item(1, \"قلم\")\n    val b = Item(1, \"قلم\")\n    println(a.hashCode() == b.hashCode())\n    println(setOf(a, b).size)\n}\n// Kotlin lesson 366: Generated hashCode()",
        "خروجی نمونه:\ntrue\n1\nنکته: خروجی درس «Generated hashCode()» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(367,
        "Generated toString()",
        "این درس به موضوع «Generated toString()» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Generated toString(): نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generated toString(): data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "data class Product(val name: String, val price: Int)\n\nfun main() {\n    println(Product(\"کتاب\", 50000))\n}\n// Kotlin lesson 367: Generated toString()",
        "خروجی نمونه:\nProduct(name=کتاب, price=50000)\nنکته: خروجی درس «Generated toString()» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(368,
        "Object Declarations",
        "این درس به موضوع «Object Declarations» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Object Declarations: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Object Declarations: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "object AppLogger {\n    var count = 0\n    fun log(message: String) {\n        count++\n        println(\"[$count] $message\")\n    }\n}\n\nfun main() {\n    AppLogger.log(\"Started\")\n    AppLogger.log(\"Finished\")\n}\n// Kotlin lesson 368: Object Declarations",
        "[1] Started\n[2] Finished\nنکته: مثال درس «Object Declarations» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(369,
        "Object Expressions",
        "این درس به موضوع «Object Expressions» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Object Expressions: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Object Expressions: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "fun main() {\n    val comparator = object : Comparator<Int> {\n        override fun compare(a: Int, b: Int): Int = b - a\n    }\n    val numbers = listOf(1, 5, 3)\n    println(numbers.sortedWith(comparator))\n}\n// Kotlin lesson 369: Object Expressions",
        "[5, 3, 1]\nنکته: مثال درس «Object Expressions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(370,
        "Anonymous Objects",
        "این درس به موضوع «Anonymous Objects» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Anonymous Objects: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Anonymous Objects: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "fun main() {\n    val runnable = object : Runnable {\n        override fun run() {\n            println(\"Running in anonymous object\")\n        }\n    }\n    runnable.run()\n\n    val point = object {\n        val x = 3\n        val y = 4\n    }\n    println(point.x + point.y)\n}\n// Kotlin lesson 370: Anonymous Objects",
        "Running in anonymous object\n7\nنکته: مثال درس «Anonymous Objects» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(371,
        "Companion Objects",
        "این درس به موضوع «Companion Objects» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Companion Objects: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Companion Objects: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "class User(val name: String) {\n    companion object {\n        const val TABLE = \"users\"\n        fun create(name: String): User = User(name)\n    }\n}\n\nfun main() {\n    val user = User.create(\"Sara\")\n    println(user.name)\n    println(User.TABLE)\n}\n// Kotlin lesson 371: Companion Objects",
        "Sara\nusers\nنکته: مثال درس «Companion Objects» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(372,
        "Enum Classes",
        "این درس به موضوع «Enum Classes» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Enum Classes: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Enum Classes: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "enum class Direction {\n    NORTH, SOUTH, EAST, WEST\n}\n\nfun main() {\n    val direction = Direction.NORTH\n    println(direction)\n    println(direction.name)\n    println(Direction.valueOf(\"WEST\"))\n    println(Direction.entries)\n}\n// Kotlin lesson 372: Enum Classes",
        "NORTH\nNORTH\nWEST\n[NORTH, SOUTH, EAST, WEST]\nنکته: مثال درس «Enum Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(373,
        "Enum Entries",
        "این درس به موضوع «Enum Entries» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Enum Entries: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Enum Entries: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "enum class Direction { NORTH, SOUTH, EAST, WEST }\n\nfun main() {\n    Direction.entries.forEach { println(it) }\n}\n// Kotlin lesson 373: Enum Entries",
        "خروجی نمونه:\nNORTH\nSOUTH\nEAST\nWEST\nنکته: خروجی درس «Enum Entries» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(374,
        "Enum Properties",
        "این درس به موضوع «Enum Properties» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Enum Properties: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Enum Properties: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "enum class Level(val score: Int) {\n    LOW(1), HIGH(10)\n}\n\nfun main() {\n    println(Level.HIGH.score)\n    println(Level.HIGH.name)\n}\n// Kotlin lesson 374: Enum Properties",
        "خروجی نمونه:\n10\nHIGH\nنکته: خروجی درس «Enum Properties» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(375,
        "Enum Constructors",
        "این درس به موضوع «Enum Constructors» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Enum Constructors: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Enum Constructors: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "enum class Status(val code: Int) {\n    OK(200),\n    NOT_FOUND(404);\n\n    fun isSuccess() = code in 200..299\n}\n\nfun main() {\n    println(Status.NOT_FOUND.isSuccess())\n}\n// Kotlin lesson 375: Enum Constructors",
        "خروجی نمونه:\nfalse\nنکته: خروجی درس «Enum Constructors» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(376,
        "Sealed Classes",
        "این درس به موضوع «Sealed Classes» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Sealed Classes: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sealed Classes: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "sealed class Result {\n    data class Success(val data: String) : Result()\n    data class Error(val message: String) : Result()\n}\n\nfun handle(result: Result): String = when (result) {\n    is Result.Success -> \"OK: \" + result.data\n    is Result.Error -> \"ERROR: \" + result.message\n}\n\nfun main() {\n    println(handle(Result.Success(\"Saved\")))\n    println(handle(Result.Error(\"Failed\")))\n}\n// Kotlin lesson 376: Sealed Classes",
        "OK: Saved\nERROR: Failed\nنکته: مثال درس «Sealed Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(377,
        "Sealed Interfaces",
        "این درس به موضوع «Sealed Interfaces» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Sealed Interfaces: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sealed Interfaces: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "sealed interface Shape\n\ndata class Circle(val radius: Double) : Shape\ndata class Rectangle(val width: Double, val height: Double) : Shape\n\nfun area(shape: Shape): Double = when (shape) {\n    is Circle -> 3.14 * shape.radius * shape.radius\n    is Rectangle -> shape.width * shape.height\n}\n\nfun main() {\n    println(area(Circle(2.0)))\n    println(area(Rectangle(3.0, 4.0)))\n}\n// Kotlin lesson 377: Sealed Interfaces",
        "12.56\n12.0\nنکته: مثال درس «Sealed Interfaces» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(378,
        "Value Classes",
        "این درس به موضوع «Value Classes» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Value Classes: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Value Classes: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "@JvmInline\nvalue class Email(val address: String) {\n    init {\n        require(address.contains(\"@\")) { \"Invalid email\" }\n    }\n}\n\nfun send(to: Email) {\n    println(\"Sending to \" + to.address)\n}\n\nfun main() {\n    send(Email(\"sara@example.com\"))\n}\n// Kotlin lesson 378: Value Classes",
        "Sending to sara@example.com\nنکته: مثال درس «Value Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(379,
        "Inline Classes",
        "این درس به موضوع «Inline Classes» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Inline Classes: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inline Classes: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "@JvmInline\nvalue class UserId(val value: Int)\n\nfun printUser(id: UserId) {\n    println(\"User $id\")\n}\n\nfun main() {\n    val id = UserId(42)\n    printUser(id)\n    println(id.value)\n}\n// Kotlin lesson 379: Inline Classes",
        "User UserId(value=42)\n42\nنکته: مثال درس «Inline Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

    add(380,
        "Nested and Inner Classes",
        "این درس به موضوع «Nested and Inner Classes» در بخش انواع کلاس‌های ویژه می‌پردازد. data class و اعضای تولیدشده آن، copy و componentN و equals/hashCode/toString، object و anonymous object، companion object، enum، sealed class و interface، value class و کلاس‌های تودرتو و inner را بررسی می‌کنید.",
        ["Nested and Inner Classes: نوع ویژه موردنظر را با کاربرد مناسب انتخاب و خروجی اعضای تولیدشده را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nested and Inner Classes: data class برای نگهداری داده و sealed class برای سلسله‌مراتب بسته حالت‌ها مناسب است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک sealed interface با چند حالت و یک data class بسازید و با when جامع آنها را پردازش کنید."],
        "class Outer {\n    private val prefix = \"بیرونی\"\n\n    class Nested {\n        fun value() = \"کلاس تودرتو\"\n    }\n\n    inner class Inner {\n        fun value() = prefix + \" + درونی\"\n    }\n}\n\nfun main() {\n    println(Outer.Nested().value())\n    println(Outer().Inner().value())\n}\n// Kotlin lesson 380: Nested and Inner Classes",
        "خروجی نمونه:\nکلاس تودرتو\nبیرونی + درونی\nنکته: خروجی درس «Nested and Inner Classes» را با نمونهٔ بالا مقایسه کنید.",
        "برای مدل‌های داده از data class و برای حالت‌های محدود از sealed استفاده کنید؛ value class را برای پوشش نوعی سبک به کار ببرید.",
        "kotlin");

})();
