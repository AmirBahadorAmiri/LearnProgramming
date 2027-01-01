(function () {
    const add = kotlinGroup("31. Kotlin Delegation");

    add(621,
        "Introduction to Delegation",
        "این درس به موضوع «Introduction to Delegation» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Introduction to Delegation: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Delegation: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "interface Greeter { fun greet(): String }\nclass RealGreeter : Greeter { override fun greet() = \"سلام\" }\nclass Wrapper(g: Greeter) : Greeter by g\n\nfun main() {\n    println(Wrapper(RealGreeter()).greet())\n}\n// Kotlin lesson 621: Introduction to Delegation",
        "خروجی نمونه:\nسلام\nنکته: خروجی نمونهٔ درس «Introduction to Delegation» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(622,
        "Class Delegation",
        "این درس به موضوع «Class Delegation» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Class Delegation: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Class Delegation: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "interface Sender {\n    fun send(message: String)\n}\n\nclass EmailSender : Sender {\n    override fun send(message: String) = println(\"Email: $message\")\n}\n\nclass NotificationService(sender: Sender) : Sender by sender\n\nfun main() {\n    val service = NotificationService(EmailSender())\n    service.send(\"Hello\")\n}\n// Kotlin lesson 622: Class Delegation",
        "Email: Hello\nنکته: مثال درس «Class Delegation» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(623,
        "by Keyword",
        "این درس به موضوع «by Keyword» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["by Keyword: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "by Keyword: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "interface Logger { fun log(message: String) }\nclass ConsoleLogger : Logger { override fun log(message: String) = println(message) }\nclass Service(logger: Logger) : Logger by logger\n\nfun main() {\n    Service(ConsoleLogger()).log(\"سلام\")\n}\n// Kotlin lesson 623: by Keyword",
        "خروجی نمونه:\nسلام\nنکته: خروجی نمونهٔ درس «by Keyword» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(624,
        "Interface Delegation",
        "این درس به موضوع «Interface Delegation» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Interface Delegation: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Interface Delegation: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "interface Reader { fun read(): String }\nclass FileReader : Reader { override fun read() = \"محتوای فایل\" }\nclass CachedReader(private val base: Reader) : Reader by base\n\nfun main() {\n    println(CachedReader(FileReader()).read())\n}\n// Kotlin lesson 624: Interface Delegation",
        "خروجی نمونه:\nمحتوای فایل\nنکته: خروجی نمونهٔ درس «Interface Delegation» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(625,
        "Delegated Properties",
        "این درس به موضوع «Delegated Properties» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegated Properties: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegated Properties: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.properties.Delegates\n\nclass User {\n    var name: String by Delegates.observable(\"Guest\") { _, old, new ->\n        println(\"$old -> $new\")\n    }\n}\n\nfun main() {\n    val user = User()\n    println(user.name)\n    user.name = \"Sara\"\n    println(user.name)\n}\n// Kotlin lesson 625: Delegated Properties",
        "Guest\nGuest -> Sara\nSara\nنکته: مثال درس «Delegated Properties» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(626,
        "Property Delegates",
        "این درس به موضوع «Property Delegates» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Property Delegates: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Property Delegates: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.properties.Delegates\n\nclass User {\n    var name: String by Delegates.observable(\"مهمان\") { _, old, new ->\n        println(\"از $old به $new تغییر کرد\")\n    }\n}\n\nfun main() {\n    val user = User()\n    user.name = \"سارا\"\n}\n// Kotlin lesson 626: Property Delegates",
        "خروجی نمونه:\nاز مهمان به سارا تغییر کرد\nنکته: خروجی نمونهٔ درس «Property Delegates» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(627,
        "getValue()",
        "این درس به موضوع «getValue()» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["getValue(): رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "getValue(): delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.reflect.KProperty\n\nclass ReadOnlyDelegate {\n    operator fun getValue(thisRef: Any?, property: KProperty<*>): String =\n        \"مقدار ${property.name}\"\n}\n\nval title: String by ReadOnlyDelegate()\n\nfun main() {\n    println(title)\n}\n// Kotlin lesson 627: getValue()",
        "خروجی نمونه:\nمقدار title\nنکته: خروجی نمونهٔ درس «getValue()» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(628,
        "setValue()",
        "این درس به موضوع «setValue()» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["setValue(): رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "setValue(): delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.reflect.KProperty\n\nclass LoggingVar {\n    private var stored = 0\n    operator fun getValue(thisRef: Any?, property: KProperty<*>) = stored\n    operator fun setValue(thisRef: Any?, property: KProperty<*>, value: Int) {\n        println(\"تنظیم ${property.name} = $value\")\n        stored = value\n    }\n}\n\nvar count: Int by LoggingVar()\n\nfun main() {\n    count = 7\n    println(count)\n}\n// Kotlin lesson 628: setValue()",
        "خروجی نمونه:\nتنظیم count = 7\n7\nنکته: خروجی نمونهٔ درس «setValue()» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(629,
        "Read-Only Delegates",
        "این درس به موضوع «Read-Only Delegates» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Read-Only Delegates: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Read-Only Delegates: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.reflect.KProperty\n\nclass ConstantDelegate(private val value: String) {\n    operator fun getValue(thisRef: Any?, property: KProperty<*>): String = value\n}\n\nval appName: String by ConstantDelegate(\"فروشگاه\")\n\nfun main() {\n    println(appName)\n}\n// Kotlin lesson 629: Read-Only Delegates",
        "خروجی نمونه:\nفروشگاه\nنکته: خروجی نمونهٔ درس «Read-Only Delegates» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(630,
        "Mutable Delegates",
        "این درس به موضوع «Mutable Delegates» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Mutable Delegates: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Mutable Delegates: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.properties.Delegates\n\nvar score: Int by Delegates.observable(0) { _, old, new ->\n    println(\"$old -> $new\")\n}\n\nfun main() {\n    score = 10\n    println(score)\n}\n// Kotlin lesson 630: Mutable Delegates",
        "خروجی نمونه:\n0 -> 10\n10\nنکته: خروجی نمونهٔ درس «Mutable Delegates» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(631,
        "lazy Delegate",
        "این درس به موضوع «lazy Delegate» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["lazy Delegate: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "lazy Delegate: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "fun main() {\n    var computed = 0\n    val value by lazy {\n        computed++\n        \"نتیجه\"\n    }\n    println(\"قبل: $computed\")\n    println(value)\n    println(\"بعد: $computed\")\n}\n// Kotlin lesson 631: lazy Delegate",
        "خروجی نمونه:\nقبل: 0\nنتیجه\nبعد: 1\nنکته: خروجی نمونهٔ درس «lazy Delegate» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(632,
        "Delegates.observable()",
        "این درس به موضوع «Delegates.observable()» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegates.observable(): رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegates.observable(): delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.properties.Delegates\n\nclass Form {\n    var text: String by Delegates.observable(\"\") { _, old, new ->\n        println(\"طول از ${old.length} به ${new.length} رسید\")\n    }\n}\n\nfun main() {\n    val form = Form()\n    form.text = \"سلام\"\n}\n// Kotlin lesson 632: Delegates.observable()",
        "خروجی نمونه:\nطول از 0 به 4 رسید\nنکته: خروجی نمونهٔ درس «Delegates.observable()» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(633,
        "Delegates.vetoable()",
        "این درس به موضوع «Delegates.vetoable()» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegates.vetoable(): رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegates.vetoable(): delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.properties.Delegates\n\nvar age: Int by Delegates.vetoable(18) { _, old, new ->\n    new >= 0\n}\n\nfun main() {\n    age = 25\n    age = -5\n    println(age)\n}\n// Kotlin lesson 633: Delegates.vetoable()",
        "خروجی نمونه:\n25\nنکته: خروجی نمونهٔ درس «Delegates.vetoable()» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(634,
        "Delegates.notNull()",
        "این درس به موضوع «Delegates.notNull()» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegates.notNull(): رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegates.notNull(): delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.properties.Delegates\n\nclass Config {\n    var token: String by Delegates.notNull()\n}\n\nfun main() {\n    val config = Config()\n    config.token = \"abc\"\n    println(config.token)\n}\n// Kotlin lesson 634: Delegates.notNull()",
        "خروجی نمونه:\nabc\nنکته: پیش از خواندن مقدار Delegates.notNull باید آن را مقداردهی کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(635,
        "Delegation to Maps",
        "این درس به موضوع «Delegation to Maps» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegation to Maps: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegation to Maps: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "class User(private val data: Map<String, Any?>) {\n    val name: String by data\n    val age: Int by data\n}\n\nfun main() {\n    val user = User(mapOf(\"name\" to \"سارا\", \"age\" to 24))\n    println(\"${user.name} - ${user.age}\")\n}\n// Kotlin lesson 635: Delegation to Maps",
        "خروجی نمونه:\nسارا - 24\nنکته: خروجی نمونهٔ درس «Delegation to Maps» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(636,
        "Custom Property Delegates",
        "این درس به موضوع «Custom Property Delegates» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Custom Property Delegates: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Custom Property Delegates: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.reflect.KProperty\n\nclass UpperCaseDelegate {\n    private var value = \"\"\n    operator fun getValue(thisRef: Any?, property: KProperty<*>): String = value\n    operator fun setValue(thisRef: Any?, property: KProperty<*>, value: String) {\n        this.value = value.uppercase()\n    }\n}\n\nclass User {\n    var name: String by UpperCaseDelegate()\n}\n\nfun main() {\n    val user = User()\n    user.name = \"sara\"\n    println(user.name)\n}\n// Kotlin lesson 636: Custom Property Delegates",
        "SARA\nنکته: مثال درس «Custom Property Delegates» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(637,
        "Local Delegated Properties",
        "این درس به موضوع «Local Delegated Properties» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Local Delegated Properties: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Local Delegated Properties: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "fun main() {\n    val expensiveValue: String by lazy {\n        println(\"computing local\")\n        \"result\"\n    }\n    println(\"start\")\n    println(expensiveValue)\n    println(expensiveValue)\n}\n// Kotlin lesson 637: Local Delegated Properties",
        "start\ncomputing local\nresult\nresult\nنکته: مثال درس «Local Delegated Properties» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(638,
        "Delegate Operators",
        "این درس به موضوع «Delegate Operators» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegate Operators: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegate Operators: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "import kotlin.reflect.KProperty\n\nclass PrefixDelegate(private val prefix: String) {\n    operator fun getValue(thisRef: Any?, property: KProperty<*>) =\n        prefix + property.name\n}\n\nclass Sample {\n    val value: String by PrefixDelegate(\"پیشوند-\")\n}\n\nfun main() {\n    println(Sample().value)\n}\n// Kotlin lesson 638: Delegate Operators",
        "خروجی نمونه:\nپیشوند-value\nنکته: خروجی نمونهٔ درس «Delegate Operators» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(639,
        "Delegation vs Inheritance",
        "این درس به موضوع «Delegation vs Inheritance» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegation vs Inheritance: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegation vs Inheritance: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "interface Notifier { fun notify(message: String) }\nclass EmailNotifier : Notifier { override fun notify(message: String) = println(\"ایمیل: $message\") }\nclass App(private val notifier: Notifier) : Notifier by notifier\n\nfun main() {\n    App(EmailNotifier()).notify(\"سلام\")\n}\n// Kotlin lesson 639: Delegation vs Inheritance",
        "خروجی نمونه:\nایمیل: سلام\nنکته: خروجی نمونهٔ درس «Delegation vs Inheritance» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

    add(640,
        "Delegation Design Patterns",
        "این درس به موضوع «Delegation Design Patterns» در بخش Delegation می‌پردازد. class delegation و by، delegation اینترفیس، delegated property، getValue و setValue، readonly و mutable، lazy، observable و vetoable، notNull، delegation به Map و delegate سفارشی و local delegated property را یاد می‌گیرید.",
        ["Delegation Design Patterns: رفتار موردنظر delegation را با delegate مناسب پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegation Design Patterns: delegate مجبور است قرارداد getValue و در صورت نیاز setValue را داشته باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک ویژگی observable و یک delegate سفارشی بنویسید و تغییر مقدار را ثبت کنید."],
        "interface Repository { fun load(): String }\nclass ApiRepository : Repository { override fun load() = \"داده\" }\nclass CachedRepository(private val repo: Repository) : Repository by repo {\n    private var cache: String? = null\n    override fun load(): String = cache ?: repo.load().also { cache = it }\n}\n\nfun main() {\n    val cached = CachedRepository(ApiRepository())\n    println(cached.load())\n    println(cached.load())\n}\n// Kotlin lesson 640: Delegation Design Patterns",
        "خروجی نمونه:\nداده\nداده\nنکته: خروجی نمونهٔ درس «Delegation Design Patterns» را با کد مقایسه کنید.",
        "delegation را برای جدا کردن رفتار عرضی و کاهش تکرار به کار ببرید اما قرارداد delegate را مستند نگه دارید.",
        "kotlin");

})();
