(function () {
    const add = kotlinGroup("21. Kotlin Packages and Visibility Modifiers");

    add(401,
        "Introduction to Packages",
        "این درس به موضوع «Introduction to Packages» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Introduction to Packages: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Packages: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "package com.example.app\n\nfun main() {\n    println(\"بستهٔ اصلی برنامه\")\n}\n// Kotlin lesson 401: Introduction to Packages",
        "خروجی نمونه:\nبستهٔ اصلی برنامه\nنکته: نتیجهٔ درس «Introduction to Packages» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(402,
        "Package Declaration",
        "این درس به موضوع «Package Declaration» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Package Declaration: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Package Declaration: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "package com.example.app\n\nfun main() {\n    println(\"Package: com.example.app\")\n}\n// Kotlin lesson 402: Package Declaration",
        "Package: com.example.app\nنکته: مثال درس «Package Declaration» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(403,
        "Import Statements",
        "این درس به موضوع «Import Statements» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Import Statements: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Import Statements: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "import kotlin.math.PI\n\nfun main() {\n    println(PI > 3.0)\n}\n// Kotlin lesson 403: Import Statements",
        "خروجی نمونه:\ntrue\nنکته: نتیجهٔ درس «Import Statements» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(404,
        "Wildcard Imports",
        "این درس به موضوع «Wildcard Imports» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Wildcard Imports: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Wildcard Imports: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "import kotlin.math.*\n\nfun main() {\n    println(sqrt(16.0))\n    println(abs(-5))\n}\n// Kotlin lesson 404: Wildcard Imports",
        "خروجی نمونه:\n4.0\n5\nنکته: نتیجهٔ درس «Wildcard Imports» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(405,
        "Import Aliases",
        "این درس به موضوع «Import Aliases» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Import Aliases: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Import Aliases: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "import kotlin.math.sqrt as squareRoot\nimport kotlin.math.pow as power\n\nfun main() {\n    println(squareRoot(16.0))\n    println(2.0.power(3))\n}\n// Kotlin lesson 405: Import Aliases",
        "4.0\n8.0\nنکته: مثال درس «Import Aliases» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(406,
        "Default Imports",
        "این درس به موضوع «Default Imports» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Default Imports: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Default Imports: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "fun main() {\n    // kotlin.*، kotlin.collections.* و kotlin.io.* به‌صورت پیش‌فرض وارد شده‌اند.\n    val list = listOf(1, 2, 3)\n    println(list.sum())\n    println(\"متن\".length)\n}\n// Kotlin lesson 406: Default Imports",
        "خروجی نمونه:\n6\n3\nنکته: نتیجهٔ درس «Default Imports» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(407,
        "Package Organization",
        "این درس به موضوع «Package Organization» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Package Organization: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Package Organization: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "// ساختار پیشنهادی:\n// com/example/shop/model/Product.kt\n// com/example/shop/data/ProductRepository.kt\n// com/example/shop/ui/ProductScreen.kt\nfun main() {\n    println(\"بسته‌ها بر اساس لایه و قابلیت سازمان‌دهی می‌شوند\")\n}\n// Kotlin lesson 407: Package Organization",
        "خروجی نمونه:\nبسته‌ها بر اساس لایه و قابلیت سازمان‌دهی می‌شوند\nنکته: نتیجهٔ درس «Package Organization» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(408,
        "Visibility Modifiers",
        "این درس به موضوع «Visibility Modifiers» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Visibility Modifiers: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Visibility Modifiers: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class BankAccount {\n    private var balance = 0\n    fun deposit(amount: Int) {\n        balance += amount\n    }\n    fun balance(): Int = balance\n}\n\nfun main() {\n    val account = BankAccount()\n    account.deposit(100)\n    println(account.balance())\n}\n// Kotlin lesson 408: Visibility Modifiers",
        "100\nنکته: مثال درس «Visibility Modifiers» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(409,
        "public Modifier",
        "این درس به موضوع «public Modifier» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["public Modifier: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "public Modifier: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class Greeter {\n    fun greet(name: String): String = \"Hello, $name\"\n}\n\nclass Document {\n    private var text = \"\"\n    fun write(value: String) {\n        text += value\n    }\n    fun read(): String = text\n}\n\nfun main() {\n    println(Greeter().greet(\"Sara\"))\n    val doc = Document()\n    doc.write(\"Hi\")\n    println(doc.read())\n}\n// Kotlin lesson 409: public Modifier",
        "Hello, Sara\nHi\nنکته: مثال درس «public Modifier» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(410,
        "private Modifier",
        "این درس به موضوع «private Modifier» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["private Modifier: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "private Modifier: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class PasswordValidator {\n    private fun hasDigit(value: String): Boolean = value.any { it.isDigit() }\n\n    fun isValid(value: String): Boolean {\n        return value.length >= 6 && hasDigit(value)\n    }\n}\n\nfun main() {\n    val validator = PasswordValidator()\n    println(validator.isValid(\"abc123\"))\n    println(validator.isValid(\"abcdef\"))\n}\n// Kotlin lesson 410: private Modifier",
        "true\nfalse\nنکته: مثال درس «private Modifier» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(411,
        "protected Modifier",
        "این درس به موضوع «protected Modifier» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["protected Modifier: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "protected Modifier: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "open class Base {\n    protected fun secret(): String = \"hidden\"\n}\n\nclass Child : Base() {\n    fun reveal(): String = secret()\n}\n\nfun main() {\n    println(Child().reveal())\n}\n// Kotlin lesson 411: protected Modifier",
        "hidden\nنکته: مثال درس «protected Modifier» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(412,
        "internal Modifier",
        "این درس به موضوع «internal Modifier» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["internal Modifier: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "internal Modifier: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class ModuleApi {\n    internal fun internalValue(): String = \"internal\"\n    fun publicValue(): String = internalValue()\n}\n\nfun main() {\n    val api = ModuleApi()\n    println(api.internalValue())\n    println(api.publicValue())\n}\n// Kotlin lesson 412: internal Modifier",
        "internal\ninternal\nنکته: مثال درس «internal Modifier» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(413,
        "Visibility in Classes",
        "این درس به موضوع «Visibility in Classes» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Visibility in Classes: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Visibility in Classes: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class Account {\n    private val secret = \"1234\"\n    protected val bank = \"ملی\"\n    internal val branch = \"مرکزی\"\n    val owner = \"سارا\"\n\n    fun show() = secret.length + owner.length\n}\n\nfun main() {\n    println(Account().show())\n}\n// Kotlin lesson 413: Visibility in Classes",
        "خروجی نمونه:\n8\nنکته: نتیجهٔ درس «Visibility in Classes» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(414,
        "Visibility in Constructors",
        "این درس به موضوع «Visibility in Constructors» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Visibility in Constructors: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Visibility in Constructors: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class Token private constructor(val value: String) {\n    companion object {\n        fun create() = Token(\"abc\")\n    }\n}\n\nfun main() {\n    println(Token.create().value)\n}\n// Kotlin lesson 414: Visibility in Constructors",
        "خروجی نمونه:\nabc\nنکته: نتیجهٔ درس «Visibility in Constructors» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(415,
        "Visibility in Properties",
        "این درس به موضوع «Visibility in Properties» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Visibility in Properties: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Visibility in Properties: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class Profile {\n    var nickname: String = \"مهمان\"\n        private set\n    val displayName: String\n        get() = \"کاربر: $nickname\"\n\n    fun rename(value: String) { nickname = value }\n}\n\nfun main() {\n    val p = Profile()\n    p.rename(\"علی\")\n    println(p.displayName)\n}\n// Kotlin lesson 415: Visibility in Properties",
        "خروجی نمونه:\nکاربر: علی\nنکته: نتیجهٔ درس «Visibility in Properties» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(416,
        "Visibility in Functions",
        "این درس به موضوع «Visibility in Functions» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Visibility in Functions: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Visibility in Functions: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "class Service {\n    fun publicApi() = \"عمومی\"\n    private fun helper() = \"کمکی\"\n    internal fun moduleApi() = helper() + \" - ماژول\"\n\n    fun run() = moduleApi()\n}\n\nfun main() {\n    println(Service().run())\n}\n// Kotlin lesson 416: Visibility in Functions",
        "خروجی نمونه:\nکمکی - ماژول\nنکته: نتیجهٔ درس «Visibility in Functions» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(417,
        "Visibility in Modules",
        "این درس به موضوع «Visibility in Modules» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Visibility in Modules: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Visibility in Modules: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "// internal در کل ماژول Gradle قابل استفاده است، نه بیرون از آن.\ninternal val moduleVersion = 2\n\nfun main() {\n    println(moduleVersion)\n}\n// Kotlin lesson 417: Visibility in Modules",
        "خروجی نمونه:\n2\nنکته: نتیجهٔ درس «Visibility in Modules» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(418,
        "Top-Level Declarations",
        "این درس به موضوع «Top-Level Declarations» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Top-Level Declarations: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Top-Level Declarations: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "const val APP_NAME = \"KotlinApp\"\nvar launchCount = 0\n\nfun greet(name: String): String = \"Hello, $name\"\n\nfun main() {\n    launchCount++\n    println(APP_NAME)\n    println(greet(\"Sara\"))\n    println(launchCount)\n}\n// Kotlin lesson 418: Top-Level Declarations",
        "KotlinApp\nHello, Sara\n1\nنکته: مثال درس «Top-Level Declarations» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(419,
        "File-Level Annotations",
        "این درس به موضوع «File-Level Annotations» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["File-Level Annotations: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File-Level Annotations: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "@file:JvmName(\"Utils\")\n@file:Suppress(\"unused\")\n\nfun helper() = \"تابع سطح فایل\"\n\nfun main() {\n    println(helper())\n}\n// Kotlin lesson 419: File-Level Annotations",
        "خروجی نمونه:\nتابع سطح فایل\nنکته: نتیجهٔ درس «File-Level Annotations» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

    add(420,
        "Package Naming Conventions",
        "این درس به موضوع «Package Naming Conventions» در بخش بسته‌ها و سطح دسترسی می‌پردازد. اعلان package، import و wildcard و alias، importهای پیش‌فرض، سازمان‌دهی بسته‌ها، public/private/protected/internal، دیدپذیری در کلاس و سازنده و عضو، سطح فایل و نام‌گذاری بسته را یاد می‌گیرید.",
        ["Package Naming Conventions: سطح دسترسی هر عضو را بر اساس نیاز واقعی مصرف‌کننده تعیین کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Package Naming Conventions: internal در سطح ماژول دیده می‌شود و protected در کلاس و زیرکلاس‌ها. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل با package و import alias بسازید و اعضای public و internal و private آن را بررسی کنید."],
        "package com.example.shop.orders\n\nfun main() {\n    println(\"نام بسته با حروف کوچک و بدون خط تیره است\")\n}\n// Kotlin lesson 420: Package Naming Conventions",
        "خروجی نمونه:\nنام بسته با حروف کوچک و بدون خط تیره است\nنکته: نتیجهٔ درس «Package Naming Conventions» را با خروجی بالا مقایسه کنید.",
        "سطح دسترسی را تا حد ممکن محدود کنید؛ internal مرز منطقی ماژول و private مرز فایل یا کلاس است.",
        "kotlin");

})();
