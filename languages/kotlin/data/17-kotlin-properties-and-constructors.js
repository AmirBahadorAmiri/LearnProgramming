(function () {
    const add = kotlinGroup("17. Kotlin Properties and Constructors");

    add(321,
        "Class Properties",
        "این درس به موضوع «Class Properties» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Class Properties: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Class Properties: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class User(val name: String, var age: Int) {\n    var active: Boolean = true\n}\n\nfun main() {\n    val user = User(\"Sara\", 25)\n    user.age = 26\n    user.active = false\n    println(\"${user.name} ${user.age} ${user.active}\")\n}\n// Kotlin lesson 321: Class Properties",
        "Sara 26 false\nنکته: مثال درس «Class Properties» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(322,
        "Property Declaration",
        "این درس به موضوع «Property Declaration» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Property Declaration: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Property Declaration: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class User {\n    var name: String = \"ناشناس\"\n    val id: Int = 1\n}\n\nfun main() {\n    val u = User()\n    u.name = \"سارا\"\n    println(\"${u.id}:${u.name}\")\n}\n// Kotlin lesson 322: Property Declaration",
        "خروجی نمونه:\n1:سارا\nنکته: خروجی درس «Property Declaration» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(323,
        "val Properties",
        "این درس به موضوع «val Properties» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["val Properties: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "val Properties: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Config {\n    val appName: String = \"MyApp\"\n}\n\nfun main() {\n    val config = Config()\n    println(config.appName)\n}\n// Kotlin lesson 323: val Properties",
        "خروجی نمونه:\nMyApp\nنکته: ویژگی val پس از مقداردهی قابل تغییر نیست.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(324,
        "var Properties",
        "این درس به موضوع «var Properties» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["var Properties: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "var Properties: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Settings {\n    var darkMode: Boolean = false\n}\n\nfun main() {\n    val s = Settings()\n    s.darkMode = true\n    println(s.darkMode)\n}\n// Kotlin lesson 324: var Properties",
        "خروجی نمونه:\ntrue\nنکته: خروجی درس «var Properties» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(325,
        "Property Getters",
        "این درس به موضوع «Property Getters» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Property Getters: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Property Getters: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Rectangle(val width: Int, val height: Int) {\n    val area: Int\n        get() = width * height\n    val description: String\n        get() = \"Rectangle \" + width + \"x\" + height\n}\n\nfun main() {\n    val r = Rectangle(3, 4)\n    println(r.area)\n    println(r.description)\n}\n// Kotlin lesson 325: Property Getters",
        "12\nRectangle 3x4\nنکته: مثال درس «Property Getters» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(326,
        "Property Setters",
        "این درس به موضوع «Property Setters» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Property Setters: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Property Setters: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class User {\n    var name: String = \"\"\n        set(value) {\n            field = value.trim().ifEmpty { \"Guest\" }\n        }\n}\n\nfun main() {\n    val user = User()\n    user.name = \"  Sara  \"\n    println(user.name)\n    user.name = \"   \"\n    println(user.name)\n}\n// Kotlin lesson 326: Property Setters",
        "Sara\nGuest\nنکته: مثال درس «Property Setters» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(327,
        "Custom Getters",
        "این درس به موضوع «Custom Getters» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Custom Getters: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Custom Getters: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Temperature(var celsius: Double) {\n    val fahrenheit: Double\n        get() = celsius * 9 / 5 + 32\n}\n\nfun main() {\n    println(Temperature(25.0).fahrenheit)\n}\n// Kotlin lesson 327: Custom Getters",
        "خروجی نمونه:\n77.0\nنکته: خروجی درس «Custom Getters» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(328,
        "Custom Setters",
        "این درس به موضوع «Custom Setters» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Custom Setters: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Custom Setters: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class User {\n    var name: String = \"\"\n        set(value) {\n            field = value.trim()\n        }\n}\n\nfun main() {\n    val u = User()\n    u.name = \"  علی  \"\n    println(\"[${u.name}]\")\n}\n// Kotlin lesson 328: Custom Setters",
        "خروجی نمونه:\n[علی]\nنکته: خروجی درس «Custom Setters» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(329,
        "Backing Fields",
        "این درس به موضوع «Backing Fields» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Backing Fields: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Backing Fields: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Product {\n    var name: String = \"\"\n        set(value) {\n            field = value.trim()\n        }\n    val nameLength: Int\n        get() = name.length\n}\n\nfun main() {\n    val product = Product()\n    product.name = \"  Book  \"\n    println(product.name)\n    println(product.nameLength)\n}\n// Kotlin lesson 329: Backing Fields",
        "Book\n4\nنکته: مثال درس «Backing Fields» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(330,
        "Backing Properties",
        "این درس به موضوع «Backing Properties» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Backing Properties: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Backing Properties: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Playlist {\n    private val _songs = mutableListOf<String>()\n    val songs: List<String>\n        get() = _songs\n\n    fun add(song: String) {\n        _songs.add(song)\n    }\n}\n\nfun main() {\n    val playlist = Playlist()\n    playlist.add(\"Song A\")\n    playlist.add(\"Song B\")\n    println(playlist.songs)\n}\n// Kotlin lesson 330: Backing Properties",
        "[Song A, Song B]\nنکته: مثال درس «Backing Properties» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(331,
        "lateinit Properties",
        "این درس به موضوع «lateinit Properties» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["lateinit Properties: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "lateinit Properties: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Loader {\n    lateinit var data: String\n    fun load() { data = \"آماده\" }\n}\n\nfun main() {\n    val loader = Loader()\n    loader.load()\n    println(loader.data)\n}\n// Kotlin lesson 331: lateinit Properties",
        "خروجی نمونه:\nآماده\nنکته: خروجی درس «lateinit Properties» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(332,
        "Lazy Properties",
        "این درس به موضوع «Lazy Properties» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Lazy Properties: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lazy Properties: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class DataService {\n    val items: List<String> by lazy {\n        println(\"Loading items...\")\n        listOf(\"a\", \"b\", \"c\")\n    }\n}\n\nfun main() {\n    val service = DataService()\n    println(\"Service created\")\n    println(service.items)\n    println(service.items)\n}\n// Kotlin lesson 332: Lazy Properties",
        "Service created\nLoading items...\n[a, b, c]\n[a, b, c]\nنکته: مثال درس «Lazy Properties» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(333,
        "Primary Constructors",
        "این درس به موضوع «Primary Constructors» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Primary Constructors: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Primary Constructors: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Person(val name: String, var age: Int = 0) {\n    init {\n        require(age >= 0) { \"Age must not be negative\" }\n    }\n}\n\nfun main() {\n    val person = Person(\"Sara\", 25)\n    println(person.name + \" \" + person.age)\n    println(Person(\"Ali\").age)\n}\n// Kotlin lesson 333: Primary Constructors",
        "Sara 25\n0\nنکته: مثال درس «Primary Constructors» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(334,
        "Secondary Constructors",
        "این درس به موضوع «Secondary Constructors» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Secondary Constructors: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Secondary Constructors: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Date(val year: Int, val month: Int, val day: Int) {\n    constructor(dayOfYear: Int) : this(2025, 1, dayOfYear)\n}\n\nfun main() {\n    val date = Date(2025, 3, 15)\n    val simple = Date(10)\n    println(date.year.toString() + \"/\" + date.month + \"/\" + date.day)\n    println(simple.year.toString() + \"/\" + simple.month + \"/\" + simple.day)\n}\n// Kotlin lesson 334: Secondary Constructors",
        "2025/3/15\n2025/1/10\nنکته: مثال درس «Secondary Constructors» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(335,
        "Constructor Parameters",
        "این درس به موضوع «Constructor Parameters» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Constructor Parameters: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Constructor Parameters: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class User(name: String, val age: Int) {\n    val displayName: String = name.trim().ifEmpty { \"Guest\" }\n}\n\nfun main() {\n    val user = User(\"  Sara  \", 25)\n    println(user.displayName)\n    println(user.age)\n}\n// Kotlin lesson 335: Constructor Parameters",
        "Sara\n25\nنکته: مثال درس «Constructor Parameters» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(336,
        "init Block",
        "این درس به موضوع «init Block» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["init Block: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "init Block: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Product(val name: String, val price: Int) {\n    init {\n        require(price >= 0) { \"قیمت منفی نیست\" }\n        println(\"محصول ثبت شد: $name\")\n    }\n}\n\nfun main() {\n    Product(\"کتاب\", 120000)\n}\n// Kotlin lesson 336: init Block",
        "خروجی نمونه:\nمحصول ثبت شد: کتاب\nنکته: خروجی درس «init Block» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(337,
        "Constructor Overloading",
        "این درس به موضوع «Constructor Overloading» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Constructor Overloading: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Constructor Overloading: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Temperature(val celsius: Double) {\n    constructor(fahrenheit: Double, isFahrenheit: Boolean) : this(\n        if (isFahrenheit) (fahrenheit - 32) * 5 / 9 else fahrenheit\n    )\n    fun describe(): String = \"%.1f C\".format(celsius)\n}\n\nfun main() {\n    println(Temperature(100.0).describe())\n    println(Temperature(212.0, true).describe())\n}\n// Kotlin lesson 337: Constructor Overloading",
        "100.0 C\n100.0 C\nنکته: مثال درس «Constructor Overloading» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(338,
        "Constructor Visibility",
        "این درس به موضوع «Constructor Visibility» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Constructor Visibility: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Constructor Visibility: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Singleton private constructor(val name: String) {\n    companion object {\n        fun create() = Singleton(\"فقط یک نمونه\")\n    }\n}\n\nfun main() {\n    println(Singleton.create().name)\n}\n// Kotlin lesson 338: Constructor Visibility",
        "خروجی نمونه:\nفقط یک نمونه\nنکته: خروجی درس «Constructor Visibility» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(339,
        "Constructor Delegation",
        "این درس به موضوع «Constructor Delegation» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Constructor Delegation: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Constructor Delegation: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "open class Person(val name: String)\nclass Student(name: String, val grade: Int) : Person(name)\n\nfun main() {\n    val s = Student(\"مریم\", 19)\n    println(\"${s.name} - ${s.grade}\")\n}\n// Kotlin lesson 339: Constructor Delegation",
        "خروجی نمونه:\nمریم - 19\nنکته: خروجی درس «Constructor Delegation» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

    add(340,
        "Property Initialization",
        "این درس به موضوع «Property Initialization» در بخش ویژگی‌ها و سازنده‌ها می‌پردازد. تعریف property با val و var، getter و setter سفارشی، backing field و property، lateinit، lazy، سازنده اولیه و ثانویه، init، پارامترهای سازنده و مقداردهی را یاد می‌گیرید.",
        ["Property Initialization: نحوه مقداردهی و دسترسی به ویژگی موردنظر را در کلاس پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Property Initialization: از lateinit فقط برای var غیرnullable و وقتی مقداردهی قطعی است استفاده کنید و lazy برای محاسبه تأخیری است. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس با سازنده اولیه، init، getter سفارشی و ویژگی lazy بنویسید و آن را آزمایش کنید."],
        "class Order(val price: Int) {\n    val tax: Int = price * 9 / 100\n    val total: Int\n        get() = price + tax\n}\n\nfun main() {\n    val order = Order(1000)\n    println(\"${order.tax} / ${order.total}\")\n}\n// Kotlin lesson 340: Property Initialization",
        "خروجی نمونه:\n90 / 1090\nنکته: خروجی درس «Property Initialization» را با نمونهٔ بالا مقایسه کنید.",
        "منطق اعتبارسنجی را در init یا setter قرار دهید و از backing field وقتی getter/setter سفارشی دارید استفاده کنید.",
        "kotlin");

})();
