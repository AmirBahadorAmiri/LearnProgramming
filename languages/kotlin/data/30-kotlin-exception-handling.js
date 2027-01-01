(function () {
    const add = kotlinGroup("30. Kotlin Exception Handling");

    add(601,
        "Introduction to Exceptions",
        "این درس به موضوع «Introduction to Exceptions» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Introduction to Exceptions: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Exceptions: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    val numbers = listOf(1, 0)\n    try {\n        println(10 / numbers[1])\n    } catch (e: ArithmeticException) {\n        println(\"تقسیم بر صفر مجاز نیست\")\n    }\n}\n// Kotlin lesson 601: Introduction to Exceptions",
        "خروجی نمونه:\nتقسیم بر صفر مجاز نیست\nنکته: نتیجهٔ درس «Introduction to Exceptions» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(602,
        "Exception Hierarchy",
        "این درس به موضوع «Exception Hierarchy» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Exception Hierarchy: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Exception Hierarchy: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    val error = IllegalArgumentException(\"ورودی نامعتبر\")\n    println(error is Exception)\n    println(error is Throwable)\n}\n// Kotlin lesson 602: Exception Hierarchy",
        "خروجی نمونه:\ntrue\ntrue\nنکته: نتیجهٔ درس «Exception Hierarchy» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(603,
        "Throwable Class",
        "این درس به موضوع «Throwable Class» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Throwable Class: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Throwable Class: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    val t: Throwable = IllegalStateException(\"وضعیت نامعتبر\")\n    println(t.message)\n    println(t.cause)\n}\n// Kotlin lesson 603: Throwable Class",
        "خروجی نمونه:\nوضعیت نامعتبر\nnull\nنکته: نتیجهٔ درس «Throwable Class» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(604,
        "Exception Class",
        "این درس به موضوع «Exception Class» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Exception Class: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Exception Class: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    val e: Exception = RuntimeException(\"خطای اجرا\")\n    println(e.message)\n    println(e.javaClass.simpleName)\n}\n// Kotlin lesson 604: Exception Class",
        "خروجی نمونه:\nخطای اجرا\nRuntimeException\nنکته: نتیجهٔ درس «Exception Class» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(605,
        "Error Class",
        "این درس به موضوع «Error Class» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Error Class: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Error Class: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    val error: Error = AssertionError(\"خطای جدی\")\n    println(error.message)\n    println(error is Throwable)\n}\n// Kotlin lesson 605: Error Class",
        "خروجی نمونه:\nخطای جدی\ntrue\nنکته: Error معمولاً برای خطاهای جدی JVM است و نباید برای جریان عادی برنامه استفاده شود.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(606,
        "try Expression",
        "این درس به موضوع «try Expression» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["try Expression: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "try Expression: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun parseOrDefault(text: String, default: Int): Int {\n    return try {\n        text.trim().toInt()\n    } catch (e: NumberFormatException) {\n        default\n    }\n}\n\nfun main() {\n    println(parseOrDefault(\" 42 \", 0))\n    println(parseOrDefault(\"abc\", -1))\n}\n// Kotlin lesson 606: try Expression",
        "42\n-1\nنکته: مثال درس «try Expression» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(607,
        "catch Block",
        "این درس به موضوع «catch Block» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["catch Block: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "catch Block: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "import java.io.File\n\nfun main() {\n    try {\n        File(\"missing.txt\").readText()\n    } catch (e: Exception) {\n        println(\"خواندن فایل ناموفق بود: ${e.javaClass.simpleName}\")\n    }\n}\n// Kotlin lesson 607: catch Block",
        "خروجی نمونه:\nخواندن فایل ناموفق بود: FileNotFoundException\nنکته: نتیجهٔ درس «catch Block» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(608,
        "finally Block",
        "این درس به موضوع «finally Block» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["finally Block: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "finally Block: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    try {\n        println(\"Opening resource\")\n        throw IllegalStateException(\"Something failed\")\n    } catch (e: IllegalStateException) {\n        println(\"Caught: \" + e.message)\n    } finally {\n        println(\"Closing resource\")\n    }\n    println(\"Done\")\n}\n// Kotlin lesson 608: finally Block",
        "Opening resource\nCaught: Something failed\nClosing resource\nDone\nنکته: مثال درس «finally Block» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(609,
        "Multiple Catch Blocks",
        "این درس به موضوع «Multiple Catch Blocks» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Multiple Catch Blocks: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multiple Catch Blocks: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun process(text: String) {\n    try {\n        val number = text.toInt()\n        val result = 100 / number\n        println(\"Result: $result\")\n    } catch (e: NumberFormatException) {\n        println(\"Not a number\")\n    } catch (e: ArithmeticException) {\n        println(\"Cannot divide by zero\")\n    } catch (e: Exception) {\n        println(\"Other error\")\n    }\n}\n\nfun main() {\n    process(\"5\")\n    process(\"abc\")\n    process(\"0\")\n}\n// Kotlin lesson 609: Multiple Catch Blocks",
        "Result: 20\nNot a number\nCannot divide by zero\nنکته: مثال درس «Multiple Catch Blocks» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(610,
        "Throwing Exceptions",
        "این درس به موضوع «Throwing Exceptions» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Throwing Exceptions: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Throwing Exceptions: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun validate(age: Int) {\n    if (age < 0) throw IllegalArgumentException(\"سن منفی است\")\n}\n\nfun main() {\n    try {\n        validate(-1)\n    } catch (e: IllegalArgumentException) {\n        println(e.message)\n    }\n}\n// Kotlin lesson 610: Throwing Exceptions",
        "خروجی نمونه:\nسن منفی است\nنکته: نتیجهٔ درس «Throwing Exceptions» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(611,
        "throw Expression",
        "این درس به موضوع «throw Expression» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["throw Expression: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "throw Expression: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun requireName(input: String?): String {\n    return input?.trim()?.takeIf { it.isNotEmpty() }\n        ?: throw IllegalArgumentException(\"Name is required\")\n}\n\nfun main() {\n    println(requireName(\" Sara \"))\n    try {\n        requireName(\"   \")\n    } catch (e: IllegalArgumentException) {\n        println(e.message)\n    }\n}\n// Kotlin lesson 611: throw Expression",
        "Sara\nName is required\nنکته: مثال درس «throw Expression» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(612,
        "Custom Exceptions",
        "این درس به موضوع «Custom Exceptions» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Custom Exceptions: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Custom Exceptions: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "class ValidationException(val field: String, message: String) : Exception(message)\n\nfun validateAge(age: Int) {\n    if (age < 0) {\n        throw ValidationException(\"age\", \"Age cannot be negative\")\n    }\n}\n\nfun main() {\n    try {\n        validateAge(-5)\n    } catch (e: ValidationException) {\n        println(\"Field \" + e.field + \": \" + e.message)\n    }\n}\n// Kotlin lesson 612: Custom Exceptions",
        "Field age: Age cannot be negative\nنکته: مثال درس «Custom Exceptions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(613,
        "Custom Exception Classes",
        "این درس به موضوع «Custom Exception Classes» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Custom Exception Classes: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Custom Exception Classes: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    val e: Exception = RuntimeException(\"خطای اجرا\")\n    println(e.message)\n    println(e.javaClass.simpleName)\n}\n// Kotlin lesson 613: Custom Exception Classes",
        "خروجی نمونه:\nخطای اجرا\nRuntimeException\nنکته: نتیجهٔ درس «Custom Exception Classes» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(614,
        "Exception Propagation",
        "این درس به موضوع «Exception Propagation» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Exception Propagation: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Exception Propagation: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun parse(text: String): Int = text.toInt()\n\nfun load(text: String): Int = parse(text)\n\nfun main() {\n    try {\n        val result = load(\"not-a-number\")\n        println(result)\n    } catch (e: NumberFormatException) {\n        println(\"Failed in main: \" + e.message)\n    }\n}\n// Kotlin lesson 614: Exception Propagation",
        "Failed in main: For input string: \"not-a-number\"\nنکته: مثال درس «Exception Propagation» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(615,
        "Nested Exception Handling",
        "این درس به موضوع «Nested Exception Handling» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Nested Exception Handling: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nested Exception Handling: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    try {\n        try {\n            error(\"خطای داخلی\")\n        } finally {\n            println(\"پاک‌سازی داخلی\")\n        }\n    } catch (e: IllegalStateException) {\n        println(\"گرفته شد: ${e.message}\")\n    }\n}\n// Kotlin lesson 615: Nested Exception Handling",
        "خروجی نمونه:\nپاک‌سازی داخلی\nگرفته شد: خطای داخلی\nنکته: نتیجهٔ درس «Nested Exception Handling» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(616,
        "Exception Causes",
        "این درس به موضوع «Exception Causes» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Exception Causes: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Exception Causes: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun main() {\n    val root = RuntimeException(\"ریشه\")\n    val wrapper = IllegalStateException(\"لایهٔ بیرونی\", root)\n    println(wrapper.message)\n    println(wrapper.cause?.message)\n}\n// Kotlin lesson 616: Exception Causes",
        "خروجی نمونه:\nلایهٔ بیرونی\nریشه\nنکته: نتیجهٔ درس «Exception Causes» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(617,
        "Stack Traces",
        "این درس به موضوع «Stack Traces» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["Stack Traces: سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Stack Traces: از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun inner(): Nothing = error(\"خطای نمونه\")\n\nfun outer(): Nothing = inner()\n\nfun main() {\n    try {\n        outer()\n    } catch (e: IllegalStateException) {\n        println(e.stackTrace.take(2).joinToString { it.methodName })\n    }\n}\n// Kotlin lesson 617: Stack Traces",
        "خروجی نمونه:\ninner, outer\nنکته: نتیجهٔ درس «Stack Traces» را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(618,
        "require()",
        "این درس به موضوع «require()» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["require(): سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "require(): از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun createUser(name: String, age: Int): String {\n    require(name.isNotBlank()) { \"name is required\" }\n    require(age >= 0) { \"age must be positive\" }\n    return \"$name:$age\"\n}\n\nfun parseAge(text: String): Int {\n    val number = requireNotNull(text.toIntOrNull()) { \"not a number\" }\n    return number\n}\n\nfun main() {\n    println(createUser(\"Sara\", 25))\n    println(parseAge(\"42\"))\n    try {\n        parseAge(\"abc\")\n    } catch (e: IllegalArgumentException) {\n        println(e.message)\n    }\n}\n// Kotlin lesson 618: require()",
        "Sara:25\n42\nnot a number\nنکته: مثال درس «require()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(619,
        "check()",
        "این درس به موضوع «check()» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["check(): سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "check(): از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "class Stack {\n    private val items = mutableListOf<Int>()\n    fun push(value: Int) { items.add(value) }\n    fun pop(): Int {\n        check(items.isNotEmpty()) { \"Stack is empty\" }\n        return items.removeAt(items.lastIndex)\n    }\n}\n\nfun main() {\n    val stack = Stack()\n    stack.push(5)\n    println(stack.pop())\n    try {\n        stack.pop()\n    } catch (e: IllegalStateException) {\n        println(\"State error: \" + e.message)\n    }\n}\n// Kotlin lesson 619: check()",
        "5\nState error: Stack is empty\nنکته: مثال درس «check()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

    add(620,
        "error()",
        "این درس به موضوع «error()» در بخش مدیریت استثناها می‌پردازد. Throwable و Exception و Error، try/catch/finally، چند catch، throw، استثناهای سفارشی، propagation، علت و stack trace، require/check/error و نتیجه‌گیری با Result را یاد می‌گیرید.",
        ["error(): سناریوی خطا را با نوع استثنای مناسب و پیام روشن پیاده‌سازی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "error(): از بلعیدن استثنا پرهیز کنید و خطاهای برنامه‌نویسی را از خطاهای قابل بازیابی جدا نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع اعتبارسنجی با require و یک استثنای سفارشی بنویسید و آن را در try/catch آزمایش کنید."],
        "fun statusName(code: Int): String = when (code) {\n    0 -> \"OK\"\n    1 -> \"ERROR\"\n    else -> error(\"Unknown status: $code\")\n}\n\nfun main() {\n    println(statusName(0))\n    try {\n        statusName(99)\n    } catch (e: IllegalStateException) {\n        println(e.message)\n    }\n}\n// Kotlin lesson 620: error()",
        "OK\nUnknown status: 99\nنکته: مثال درس «error()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای preconditionها از require/check/error استفاده کنید و در مرزهای ورودی خطا را به نتیجه یا پیام کاربر تبدیل کنید.",
        "kotlin");

})();
