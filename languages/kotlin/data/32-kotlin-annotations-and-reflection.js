(function () {
    const add = kotlinGroup("32. Kotlin Annotations and Reflection");

    add(641,
        "Introduction to Annotations",
        "این درس به موضوع «Introduction to Annotations» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Introduction to Annotations: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Annotations: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "@Deprecated(\"از نسخهٔ جدید استفاده کنید\")\nfun oldFunction() = \"قدیمی\"\n\nfun main() {\n    println(oldFunction())\n}\n// Kotlin lesson 641: Introduction to Annotations",
        "خروجی نمونه:\nقدیمی\nنکته: خروجی نمونهٔ درس «Introduction to Annotations» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(642,
        "Annotation Classes",
        "این درس به موضوع «Annotation Classes» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Annotation Classes: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Annotation Classes: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "annotation class ApiEndpoint(val path: String, val method: String = \"GET\")\n\n@ApiEndpoint(\"/users\")\nfun getUsers(): String = \"user list\"\n\n@ApiEndpoint(path = \"/users\", method = \"POST\")\nfun createUser(): String = \"created\"\n\nfun main() {\n    println(getUsers())\n    println(createUser())\n}\n// Kotlin lesson 642: Annotation Classes",
        "user list\ncreated\nنکته: مثال درس «Annotation Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(643,
        "Annotation Targets",
        "این درس به موضوع «Annotation Targets» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Annotation Targets: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Annotation Targets: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "@Target(AnnotationTarget.CLASS, AnnotationTarget.FUNCTION)\nannotation class Marker(val note: String = \"\")\n\n@Marker(\"service\")\nclass UserService {\n    @Marker(\"method\")\n    fun load(): String = \"loaded\"\n}\n\nfun main() {\n    println(UserService().load())\n}\n// Kotlin lesson 643: Annotation Targets",
        "loaded\nنکته: مثال درس «Annotation Targets» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(644,
        "Annotation Retention",
        "این درس به موضوع «Annotation Retention» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Annotation Retention: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Annotation Retention: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "annotation class SourceOnly\n\n@Retention(AnnotationRetention.BINARY)\nannotation class BinaryOnly\n\n@Retention(AnnotationRetention.RUNTIME)\nannotation class RuntimeInfo(val label: String)\n\n@RuntimeInfo(\"demo\")\nclass Demo\n\nfun main() {\n    val info = Demo::class.annotations.filterIsInstance<RuntimeInfo>().firstOrNull()\n    println(info?.label)\n}\n// Kotlin lesson 644: Annotation Retention",
        "demo\nنکته: مثال درس «Annotation Retention» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(645,
        "Annotation Parameters",
        "این درس به موضوع «Annotation Parameters» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Annotation Parameters: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Annotation Parameters: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "annotation class Info(val name: String, val version: Int = 1)\n\n@Info(\"سرویس کاربر\", version = 2)\nclass UserService\n\nfun main() {\n    val info = UserService::class.annotations.filterIsInstance<Info>().first()\n    println(\"${info.name} ${info.version}\")\n}\n// Kotlin lesson 645: Annotation Parameters",
        "خروجی نمونه:\nسرویس کاربر 2\nنکته: خواندن annotation در زمان اجرا به kotlin-reflect نیاز دارد.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(646,
        "Repeatable Annotations",
        "این درس به موضوع «Repeatable Annotations» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Repeatable Annotations: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Repeatable Annotations: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "@Repeatable\nannotation class Tag(val value: String)\n\n@Tag(\"مهم\")\n@Tag(\"فوری\")\nclass Task\n\nfun main() {\n    val tags = Task::class.annotations.filterIsInstance<Tag>().map { it.value }\n    println(tags)\n}\n// Kotlin lesson 646: Repeatable Annotations",
        "خروجی نمونه:\n[مهم, فوری]\nنکته: برای خواندن چند annotation تکراری در runtime به kotlin-reflect نیاز است.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(647,
        "Meta-Annotations",
        "این درس به موضوع «Meta-Annotations» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Meta-Annotations: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Meta-Annotations: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "@Target(AnnotationTarget.CLASS, AnnotationTarget.FUNCTION)\n@Retention(AnnotationRetention.RUNTIME)\nannotation class Component\n\n@Component\nclass Service\n\nfun main() {\n    println(Service::class.annotations.any { it is Component })\n}\n// Kotlin lesson 647: Meta-Annotations",
        "خروجی نمونه:\ntrue\nنکته: خروجی نمونهٔ درس «Meta-Annotations» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(648,
        "Built-in Annotations",
        "این درس به موضوع «Built-in Annotations» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Built-in Annotations: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Built-in Annotations: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "object LegacyApi {\n    @JvmStatic\n    @Deprecated(\"جایگزین شده\")\n    fun oldApi() = 1\n}\n\nfun main() {\n    println(LegacyApi.oldApi())\n}\n// Kotlin lesson 648: Built-in Annotations",
        "خروجی نمونه:\n1\nنکته: خروجی نمونهٔ درس «Built-in Annotations» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(649,
        "JVM Annotations",
        "این درس به موضوع «JVM Annotations» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["JVM Annotations: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "JVM Annotations: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "class User @JvmOverloads constructor(\n    val name: String,\n    val age: Int = 18\n)\n\nfun main() {\n    println(User(\"سارا\").age)\n}\n// Kotlin lesson 649: JVM Annotations",
        "خروجی نمونه:\n18\nنکته: خروجی نمونهٔ درس «JVM Annotations» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(650,
        "@JvmStatic",
        "این درس به موضوع «@JvmStatic» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["@JvmStatic: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmStatic: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "class MathUtils {\n    companion object {\n        @JvmStatic\n        fun square(n: Int): Int = n * n\n\n        fun cube(n: Int): Int = n * n * n\n    }\n}\n\nfun main() {\n    println(MathUtils.square(5))\n    println(MathUtils.cube(3))\n    println(\"Java calls MathUtils.square(5) directly\")\n}\n// Kotlin lesson 650: @JvmStatic",
        "25\n27\nJava calls MathUtils.square(5) directly\nنکته: مثال درس «@JvmStatic» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(651,
        "@JvmField",
        "این درس به موضوع «@JvmField» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["@JvmField: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmField: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "class Config {\n    @JvmField\n    var debug: Boolean = false\n\n    @JvmField\n    val version: Int = 2\n}\n\nfun main() {\n    val config = Config()\n    println(config.debug)\n    config.debug = true\n    println(config.debug)\n    println(config.version)\n}\n// Kotlin lesson 651: @JvmField",
        "false\ntrue\n2\nنکته: مثال درس «@JvmField» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(652,
        "@JvmOverloads",
        "این درس به موضوع «@JvmOverloads» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["@JvmOverloads: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmOverloads: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "class Button @JvmOverloads constructor(\n    val text: String,\n    val width: Int = 100,\n    val height: Int = 40\n) {\n    fun describe(): String = \"$text ($width x $height)\"\n}\n\nfun main() {\n    println(Button(\"OK\").describe())\n    println(Button(\"Cancel\", 120).describe())\n    println(Button(\"Save\", 80, 30).describe())\n}\n// Kotlin lesson 652: @JvmOverloads",
        "OK (100 x 40)\nCancel (120 x 40)\nSave (80 x 30)\nنکته: مثال درس «@JvmOverloads» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(653,
        "@JvmName",
        "این درس به موضوع «@JvmName» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["@JvmName: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "@JvmName: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "@file:JvmName(\"StringUtils\")\n\nfun String.initials(): String =\n    split(\" \")\n        .filter { it.isNotBlank() }\n        .joinToString(\"\") { it.first().uppercase() }\n\nfun main() {\n    println(\"sara ahmadi\".initials())\n    println(\"File facade: StringUtils\")\n}\n// Kotlin lesson 653: @JvmName",
        "SA\nFile facade: StringUtils\nنکته: مثال درس «@JvmName» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(654,
        "@Throws",
        "این درس به موضوع «@Throws» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["@Throws: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "@Throws: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "import java.io.IOException\n\n@Throws(IOException::class)\nfun validate(path: String) {\n    if (path.isBlank()) {\n        throw IOException(\"Path is empty\")\n    }\n}\n\nfun main() {\n    try {\n        validate(\" \")\n    } catch (e: IOException) {\n        println(\"Caught: \" + e.message)\n    }\n}\n// Kotlin lesson 654: @Throws",
        "Caught: Path is empty\nنکته: مثال درس «@Throws» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(655,
        "Introduction to Reflection",
        "این درس به موضوع «Introduction to Reflection» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Introduction to Reflection: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Reflection: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "import kotlin.reflect.KClass\n\nfun inspect(type: KClass<*>) {\n    println(type.simpleName)\n    println(type.members.size > 0)\n}\n\nfun main() {\n    inspect(String::class)\n}\n// Kotlin lesson 655: Introduction to Reflection",
        "خروجی نمونه:\nString\ntrue\nنکته: خروجی نمونهٔ درس «Introduction to Reflection» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(656,
        "Kotlin Reflection API",
        "این درس به موضوع «Kotlin Reflection API» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Kotlin Reflection API: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Reflection API: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "import kotlin.reflect.full.memberProperties\nimport kotlin.reflect.full.memberFunctions\n\ndata class User(val id: Int, val name: String)\n\nfun main() {\n    val kClass = User::class\n    println(kClass.simpleName)\n\n    kClass.memberProperties.forEach { property ->\n        println(\"property=\" + property.name)\n    }\n\n    val constructor = kClass.constructors.first()\n    val user = constructor.call(1, \"Sara\")\n    println(user)\n\n    kClass.memberFunctions\n        .filter { it.name == \"toString\" }\n        .forEach { println(\"function=\" + it.name) }\n}\n// Kotlin lesson 656: Kotlin Reflection API",
        "User\nproperty=id\nproperty=name\nUser(id=1, name=Sara)\nfunction=toString\nنکته: مثال درس «Kotlin Reflection API» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(657,
        "KClass",
        "این درس به موضوع «KClass» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["KClass: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "KClass: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "import kotlin.reflect.KClass\n\nclass Book(val title: String)\n\nfun main() {\n    val type: KClass<Book> = Book::class\n    println(type.simpleName)\n    println(type.qualifiedName)\n}\n// Kotlin lesson 657: KClass",
        "خروجی نمونه:\nBook\nBook\nنکته: خروجی نمونهٔ درس «KClass» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(658,
        "KFunction",
        "این درس به موضوع «KFunction» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["KFunction: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "KFunction: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "import kotlin.reflect.KFunction\n\nfun greet(name: String): String = \"سلام $name\"\n\nfun main() {\n    val fn: KFunction<String> = ::greet\n    println(fn.name)\n    println(fn.call(\"علی\"))\n}\n// Kotlin lesson 658: KFunction",
        "خروجی نمونه:\ngreet\nسلام علی\nنکته: خروجی نمونهٔ درس «KFunction» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(659,
        "KProperty",
        "این درس به موضوع «KProperty» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["KProperty: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "KProperty: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "import kotlin.reflect.KProperty\nimport kotlin.reflect.KProperty1\n\nclass User(val name: String, val age: Int)\n\nfun main() {\n    val prop: KProperty1<User, String> = User::name\n    val readOnly: KProperty<*> = prop\n    val user = User(\"سارا\", 25)\n    println(prop.get(user))\n    println(readOnly.name)\n}\n// Kotlin lesson 659: KProperty",
        "خروجی نمونه:\nسارا\nname\nنکته: خروجی نمونهٔ درس «KProperty» را با کد مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

    add(660,
        "Callable References",
        "این درس به موضوع «Callable References» در بخش Annotationها و Reflection می‌پردازد. تعریف annotation class، targetها، retention، پارامترها، repeatable و meta-annotation، annotationهای داخلی و JVM مثل @JvmStatic و @JvmField و @JvmOverloads و @JvmName و @Throws و API بازتابی KClass، KFunction و KProperty را یاد می‌گیرید.",
        ["Callable References: کاربرد annotation یا بازتاب موردنظر را روی کلاس یا تابع نمونه نشان دهید. مفهوم را با یک مثال کوچک تمرین کنید.", "Callable References: retention و target را دقیق تعیین کنید تا annotation در زمان و مکان درست در دسترس باشد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک annotation سفارشی بسازید و با kotlin-reflect نام و اعضای یک کلاس را بخوانید."],
        "fun double(n: Int): Int = n * 2\n\nclass Greeter(val prefix: String) {\n    fun greet(name: String): String = \"$prefix $name\"\n}\n\nfun apply(value: Int, operation: (Int) -> Int): Int = operation(value)\n\nfun main() {\n    println(apply(5, ::double))\n    val greeter = Greeter(\"Hi\")\n    val bound = greeter::greet\n    println(bound(\"Sara\"))\n}\n// Kotlin lesson 660: Callable References",
        "10\nHi Sara\nنکته: مثال درس «Callable References» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "بازتاب هزینه اجرایی دارد؛ از آن در لایه‌های زیرساختی و با کش کردن نتیجه استفاده کنید.",
        "kotlin");

})();
