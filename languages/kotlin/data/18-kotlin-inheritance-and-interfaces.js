(function () {
    const add = kotlinGroup("18. Kotlin Inheritance and Interfaces");

    add(341,
        "Introduction to Inheritance",
        "این درس به موضوع «Introduction to Inheritance» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Introduction to Inheritance: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Inheritance: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Vehicle(val brand: String)\nclass Bike(brand: String) : Vehicle(brand)\n\nfun main() {\n    val bike = Bike(\"آریا\")\n    println(bike.brand)\n}\n// Kotlin lesson 341: Introduction to Inheritance",
        "خروجی نمونه:\nآریا\nنکته: خروجی درس «Introduction to Inheritance» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(342,
        "Open Classes",
        "این درس به موضوع «Open Classes» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Open Classes: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Open Classes: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Vehicle(val speed: Int) {\n    open fun describe(): String = \"Speed: $speed\"\n}\n\nclass Car(speed: Int) : Vehicle(speed) {\n    override fun describe(): String = \"Car \" + super.describe()\n}\n\nfun main() {\n    println(Car(120).describe())\n}\n// Kotlin lesson 342: Open Classes",
        "Car Speed: 120\nنکته: مثال درس «Open Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(343,
        "Final Classes",
        "این درس به موضوع «Final Classes» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Final Classes: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Final Classes: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "final class Configuration(val mode: String) {\n    fun show(): String = \"Mode: $mode\"\n}\n\nfun main() {\n    val config = Configuration(\"prod\")\n    println(config.show())\n}\n// Kotlin lesson 343: Final Classes",
        "Mode: prod\nنکته: مثال درس «Final Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(344,
        "Inheriting Classes",
        "این درس به موضوع «Inheriting Classes» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Inheriting Classes: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inheriting Classes: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Animal {\n    open fun sound() = \"صدا\"\n}\n\nclass Cat : Animal() {\n    override fun sound() = \"میو\"\n}\n\nfun main() {\n    println(Cat().sound())\n}\n// Kotlin lesson 344: Inheriting Classes",
        "خروجی نمونه:\nمیو\nنکته: خروجی درس «Inheriting Classes» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(345,
        "Superclass and Subclass",
        "این درس به موضوع «Superclass and Subclass» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Superclass and Subclass: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Superclass and Subclass: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Base {\n    fun baseMethod() = \"پایه\"\n}\n\nclass Child : Base() {\n    fun childMethod() = baseMethod() + \" + فرزند\"\n}\n\nfun main() {\n    println(Child().childMethod())\n}\n// Kotlin lesson 345: Superclass and Subclass",
        "خروجی نمونه:\nپایه + فرزند\nنکته: خروجی درس «Superclass and Subclass» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(346,
        "super Keyword",
        "این درس به موضوع «super Keyword» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["super Keyword: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "super Keyword: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Vehicle {\n    open fun start(): String = \"Vehicle started\"\n}\n\nclass ElectricCar : Vehicle() {\n    override fun start(): String = super.start() + \" silently\"\n}\n\nfun main() {\n    println(ElectricCar().start())\n}\n// Kotlin lesson 346: super Keyword",
        "Vehicle started silently\nنکته: مثال درس «super Keyword» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(347,
        "Overriding Functions",
        "این درس به موضوع «Overriding Functions» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Overriding Functions: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Overriding Functions: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Shape {\n    open fun area(): Double = 0.0\n}\n\nclass Square(val side: Double) : Shape() {\n    override fun area(): Double = side * side\n}\n\nfun main() {\n    println(Square(3.0).area())\n}\n// Kotlin lesson 347: Overriding Functions",
        "خروجی نمونه:\n9.0\nنکته: خروجی درس «Overriding Functions» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(348,
        "Override Keyword",
        "این درس به موضوع «Override Keyword» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Override Keyword: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Override Keyword: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Greeter {\n    open fun greet() = \"سلام\"\n}\n\nclass FormalGreeter : Greeter() {\n    override fun greet() = \"با سلام\"\n}\n\nfun main() {\n    println(FormalGreeter().greet())\n}\n// Kotlin lesson 348: Override Keyword",
        "خروجی نمونه:\nبا سلام\nنکته: خروجی درس «Override Keyword» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(349,
        "Overriding Properties",
        "این درس به موضوع «Overriding Properties» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Overriding Properties: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Overriding Properties: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Account {\n    open val fee: Int = 10\n}\n\nclass PremiumAccount : Account() {\n    override val fee: Int = 0\n}\n\nfun main() {\n    println(PremiumAccount().fee)\n}\n// Kotlin lesson 349: Overriding Properties",
        "خروجی نمونه:\n0\nنکته: خروجی درس «Overriding Properties» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(350,
        "Inheritance Constructors",
        "این درس به موضوع «Inheritance Constructors» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Inheritance Constructors: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inheritance Constructors: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "open class Person(val name: String) {\n    constructor(name: String, age: Int) : this(name) {\n        println(\"سن: $age\")\n    }\n}\n\nclass Employee(name: String, val role: String) : Person(name)\n\nfun main() {\n    Employee(\"علی\", \"برنامه‌نویس\").let { println(\"${it.name} - ${it.role}\") }\n}\n// Kotlin lesson 350: Inheritance Constructors",
        "خروجی نمونه:\nعلی - برنامه‌نویس\nنکته: خروجی درس «Inheritance Constructors» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(351,
        "Abstract Classes",
        "این درس به موضوع «Abstract Classes» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Abstract Classes: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Abstract Classes: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "abstract class Shape {\n    abstract fun area(): Double\n    fun describe(): String = \"Area: \" + area()\n}\n\nclass Square(val side: Double) : Shape() {\n    override fun area(): Double = side * side\n}\n\nfun main() {\n    println(Square(3.0).describe())\n}\n// Kotlin lesson 351: Abstract Classes",
        "Area: 9.0\nنکته: مثال درس «Abstract Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(352,
        "Abstract Properties",
        "این درس به موضوع «Abstract Properties» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Abstract Properties: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Abstract Properties: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "abstract class Shape {\n    abstract val name: String\n    abstract val area: Double\n}\n\nclass Circle(override val area: Double) : Shape() {\n    override val name: String = \"دایره\"\n}\n\nfun main() {\n    val shape: Shape = Circle(12.5)\n    println(\"${shape.name}: ${shape.area}\")\n}\n// Kotlin lesson 352: Abstract Properties",
        "خروجی نمونه:\nدایره: 12.5\nنکته: خروجی درس «Abstract Properties» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(353,
        "Abstract Functions",
        "این درس به موضوع «Abstract Functions» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Abstract Functions: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Abstract Functions: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "abstract class Logger {\n    abstract fun log(message: String)\n}\n\nclass ConsoleLogger : Logger() {\n    override fun log(message: String) = println(\"LOG: $message\")\n}\n\nfun main() {\n    ConsoleLogger().log(\"شروع\")\n}\n// Kotlin lesson 353: Abstract Functions",
        "خروجی نمونه:\nLOG: شروع\nنکته: خروجی درس «Abstract Functions» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(354,
        "Interfaces",
        "این درس به موضوع «Interfaces» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Interfaces: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Interfaces: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "interface Greeter {\n    fun greet(name: String): String\n}\n\nclass EnglishGreeter : Greeter {\n    override fun greet(name: String): String = \"Hello, $name\"\n}\n\nfun main() {\n    val greeter: Greeter = EnglishGreeter()\n    println(greeter.greet(\"Sara\"))\n}\n// Kotlin lesson 354: Interfaces",
        "Hello, Sara\nنکته: مثال درس «Interfaces» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(355,
        "Interface Properties",
        "این درس به موضوع «Interface Properties» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Interface Properties: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Interface Properties: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "interface Named {\n    val name: String\n    val label: String\n        get() = \"Name: $name\"\n}\n\nclass Person(override val name: String) : Named\n\nfun main() {\n    val person = Person(\"Sara\")\n    println(person.name)\n    println(person.label)\n}\n// Kotlin lesson 355: Interface Properties",
        "Sara\nName: Sara\nنکته: مثال درس «Interface Properties» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(356,
        "Interface Functions",
        "این درس به موضوع «Interface Functions» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Interface Functions: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Interface Functions: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "interface Clickable {\n    fun click()\n    fun showMessage(): String = \"Clicked\"\n}\n\nclass Button : Clickable {\n    override fun click() {\n        println(showMessage())\n    }\n}\n\nfun main() {\n    Button().click()\n}\n// Kotlin lesson 356: Interface Functions",
        "Clicked\nنکته: مثال درس «Interface Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(357,
        "Interface Implementation",
        "این درس به موضوع «Interface Implementation» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Interface Implementation: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Interface Implementation: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "interface Playable {\n    fun play(): String\n}\n\nclass Song : Playable {\n    override fun play() = \"پخش آهنگ\"\n}\n\nfun main() {\n    println(Song().play())\n}\n// Kotlin lesson 357: Interface Implementation",
        "خروجی نمونه:\nپخش آهنگ\nنکته: خروجی درس «Interface Implementation» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(358,
        "Multiple Interface Implementation",
        "این درس به موضوع «Multiple Interface Implementation» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Multiple Interface Implementation: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multiple Interface Implementation: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "interface A {\n    fun show(): String = \"A\"\n}\n\ninterface B {\n    fun show(): String = \"B\"\n}\n\nclass C : A, B {\n    override fun show(): String = super<A>.show() + \"+\" + super<B>.show()\n}\n\nfun main() {\n    println(C().show())\n}\n// Kotlin lesson 358: Multiple Interface Implementation",
        "A+B\nنکته: مثال درس «Multiple Interface Implementation» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(359,
        "Interface Delegation",
        "این درس به موضوع «Interface Delegation» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Interface Delegation: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Interface Delegation: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "interface Printer {\n    fun print(text: String)\n}\n\nclass ConsolePrinter : Printer {\n    override fun print(text: String) = println(text)\n}\n\nclass Service(printer: Printer) : Printer by printer\n\nfun main() {\n    Service(ConsolePrinter()).print(\"سلام\")\n}\n// Kotlin lesson 359: Interface Delegation",
        "خروجی نمونه:\nسلام\nنکته: خروجی درس «Interface Delegation» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

    add(360,
        "Inheritance vs Composition",
        "این درس به موضوع «Inheritance vs Composition» در بخش ارث‌بری و اینترفیس‌ها می‌پردازد. کلاس‌های open، final و abstract، ارث‌بری، super، بازنویسی تابع و ویژگی، سازنده‌های ارث‌بری، اعضای abstract، اینترفیس‌ها، چند پیاده‌سازی و delegation را یاد می‌گیرید.",
        ["Inheritance vs Composition: رابطه پایه و مشتق یا قرارداد اینترفیس را با حداقل جزئیات پیاده کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inheritance vs Composition: کاتلین به‌طور پیش‌فرض final است؛ برای ارث‌بری باید open یا abstract باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک اینترفیس و دو پیاده‌سازی بسازید و از طریق نوع اینترفیس با آنها کار کنید."],
        "class Engine {\n    fun start() = \"روشن شد\"\n}\n\nclass Car {\n    private val engine = Engine()\n    fun start() = \"خودرو: ${engine.start()}\"\n}\n\nfun main() {\n    println(Car().start())\n}\n// Kotlin lesson 360: Inheritance vs Composition",
        "خروجی نمونه:\nخودرو: روشن شد\nنکته: خروجی درس «Inheritance vs Composition» را با نمونهٔ بالا مقایسه کنید.",
        "برای رفتار قابل جایگزینی از اینترفیس و تزریق وابستگی استفاده کنید و از سلسله‌مراتب ارث‌بری عمیق پرهیز نمایید.",
        "kotlin");

})();
