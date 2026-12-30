(function () {
    const add = kotlinGroup('Kotlin Exceptions and Error Handling');

    add(403, 'Kotlin Errors', 'خطاها در کاتلین به دو دستهٔ کلی خطاهای منطقی/برنامه‌نویسی و استثناهای قابل مدیریت تقسیم می‌شوند. Errorها معمولاً مشکلات جدی مانند کمبود حافظه هستند که برنامه نباید آن‌ها را معمولاً catch کند، در حالی که Exceptionها شرایط قابل پیش‌بینی را نشان می‌دهند.',
        ['Error مشکل جدی runtime است و معمولاً نباید بازیابی شود.', 'Exception شرایطی مثل ورودی نامعتبر یا فایل ناموجود را نشان می‌دهد.', 'در کاتلین همهٔ استثناها از Throwable ارث می‌برند.'],
        String.raw`fun main() {
    val text = "abc"
    val number = try {
        text.toInt()
    } catch (e: NumberFormatException) {
        -1
    }
    println(number)
}`,
        String.raw`-1`,
        'برای شرایط قابل انتظار مثل ورودی نامعتبر، به‌جای تکیه بر Error از Exception و Result استفاده کنید.');

    add(404, 'Kotlin Exceptions', 'استثنا یا exception شیئی از نوع Throwable است که نشان می‌دهد اجرای عادی کد ممکن نیست. کاتلین همهٔ استثناها را unchecked می‌داند و برخلاف جاوا اعلان throws در امضای تابع لازم نیست.',
        ['همهٔ استثناها از کلاس Throwable مشتق می‌شوند.', 'Exceptionها با throw پرتاب و با try/catch مدیریت می‌شوند.', 'کاتلین checked exception ندارد.'],
        String.raw`fun divide(a: Int, b: Int): Int {
    if (b == 0) {
        throw IllegalArgumentException("Division by zero")
    }
    return a / b
}

fun main() {
    println(divide(10, 2))
    try {
        divide(5, 0)
    } catch (e: IllegalArgumentException) {
        println("Error: " + e.message)
    }
}`,
        String.raw`5
Error: Division by zero`,
        'استثنا را برای شرایط استثنایی واقعی به کار ببرید، نه به‌عنوان جایگزین منطق عادی برنامه.');

    add(405, 'Exception Handling', 'مدیریت استثنا در کاتلین با try، catch و finally انجام می‌شود. این ساختار به برنامه اجازه می‌دهد در صورت بروز خطا اجرای امن‌تری داشته باشد و منابع را به‌درستی آزاد کند.',
        ['try بلوک مشکوک را اجرا می‌کند.', 'catch استثنای مطابق را می‌گیرد.', 'finally در هر حالت، چه خطا رخ دهد چه نه، اجرا می‌شود.'],
        String.raw`fun main() {
    val values = listOf("10", "20", "bad", "30")
    for (value in values) {
        try {
            println("Parsed: " + value.toInt())
        } catch (e: NumberFormatException) {
            println("Skipped: $value")
        }
    }
}`,
        String.raw`Parsed: 10
Parsed: 20
Skipped: bad
Parsed: 30`,
        'بلوک try را کوچک نگه دارید تا فقط عملیات مشکوک زیر پوشش قرار گیرد.');

    add(406, 'Try Expression', 'در کاتلین try یک عبارت است و می‌تواند مقدار تولید کند: مقدار try در صورت موفقیت و مقدار catch در صورت بروز استثنا برمی‌گردد. همین ویژگی کد مقداردهی با خطای قابل پیش‌بینی را کوتاه می‌کند.',
        ['مقدار عبارت try، آخرین عبارت بلوک try است.', 'هر catch نیز می‌تواند مقدار تولید کند.', 'نوع همهٔ شاخه‌ها باید سازگار باشد.'],
        String.raw`fun parseOrDefault(text: String, default: Int): Int {
    return try {
        text.trim().toInt()
    } catch (e: NumberFormatException) {
        default
    }
}

fun main() {
    println(parseOrDefault(" 42 ", 0))
    println(parseOrDefault("abc", -1))
}`,
        String.raw`42
-1`,
        'وقتی نتیجهٔ try را به متغیر می‌دهید، نتیجهٔ همهٔ مسیرها از جمله catch را مشخص کنید.');

    add(407, 'Catch Blocks', 'بلوک catch نوع استثنای موردنظر را می‌گیرد و می‌تواند با نام متغیر به شیء استثنا دسترسی داشته باشد. در کاتلین catch فقط یک نوع می‌گیرد و برای چند نوع باید چند catch نوشت یا از when استفاده کرد.',
        ['catch (e: ExceptionType) نوع مشخص را می‌گیرد.', 'می‌توان از e.message و e.cause استفاده کرد.', 'اگر نوع ذکر نشود، Throwable گرفته می‌شود.'],
        String.raw`fun readNumber(text: String) {
    try {
        val number = text.toInt()
        println("Number: $number")
    } catch (e: NumberFormatException) {
        println("Invalid number: " + e.message)
    } catch (e: Exception) {
        println("Unexpected error: " + e.message)
    }
}

fun main() {
    readNumber("15")
    readNumber("xyz")
}`,
        String.raw`Number: 15
Invalid number: For input string: "xyz"`,
        'در هر catch از نوع استثنای دقیق استفاده کنید و از گرفتن Exception برای همه‌چیز پرهیز نمایید.');

    add(408, 'Finally Block', 'بلوک finally همیشه و در هر شرایطی پس از try و catch اجرا می‌شود، حتی اگر استثنا مدیریت نشود یا return داشته باشیم. این بلوک برای آزادسازی منابع و پاک‌سازی مناسب است.',
        ['finally بعد از catchها قرار می‌گیرد و اختیاری است.', 'حتی با return در try نیز finally اجرا می‌شود.', 'در کاتلین برای منابع از use نیز می‌توان استفاده کرد.'],
        String.raw`fun main() {
    try {
        println("Opening resource")
        throw IllegalStateException("Something failed")
    } catch (e: IllegalStateException) {
        println("Caught: " + e.message)
    } finally {
        println("Closing resource")
    }
    println("Done")
}`,
        String.raw`Opening resource
Caught: Something failed
Closing resource
Done`,
        'برای بستن فایل، stream و اتصال از finally یا تابع use استفاده کنید تا نشتی منابع رخ ندهد.');

    add(409, 'Multiple Catch Blocks', 'در کاتلین می‌توان چند بلوک catch برای نوع‌های مختلف استثنا نوشت. ترتیب catchها مهم است: نوع‌های خاص‌تر باید پیش از نوع‌های عمومی‌تر بیایند تا مسیر درست انتخاب شود.',
        ['هر catch فقط یک نوع می‌گیرد.', 'catchهای خاص‌تر را اول بنویسید.', 'در صورت نیاز می‌توان با when(e) نوع را تشخیص داد.'],
        String.raw`fun process(text: String) {
    try {
        val number = text.toInt()
        val result = 100 / number
        println("Result: $result")
    } catch (e: NumberFormatException) {
        println("Not a number")
    } catch (e: ArithmeticException) {
        println("Cannot divide by zero")
    } catch (e: Exception) {
        println("Other error")
    }
}

fun main() {
    process("5")
    process("abc")
    process("0")
}`,
        String.raw`Result: 20
Not a number
Cannot divide by zero`,
        'اگر دو استثنا با یک مسیر مدیریت می‌شوند، می‌توان چند catch را با منطق مشترک در تابع کوچک جمع کرد.');

    add(410, 'Throw Expression', 'در کاتلین throw نیز یک عبارت است و نوع Nothing دارد؛ بنابراین می‌تواند در سمت راست ?: یا در شاخه‌های when و if قرار بگیرد. این ویژگی کد بررسی شرط و توقف اجرا را کوتاه می‌کند.',
        ['throw ExceptionType("message") اجرای برنامه را متوقف می‌کند.', 'نوع Nothing در هر جای عبارت قابل استفاده است.', 'با ?: throw می‌توان مقدار null را به خطای واضح تبدیل کرد.'],
        String.raw`fun requireName(input: String?): String {
    return input?.trim()?.takeIf { it.isNotEmpty() }
        ?: throw IllegalArgumentException("Name is required")
}

fun main() {
    println(requireName(" Sara "))
    try {
        requireName("   ")
    } catch (e: IllegalArgumentException) {
        println(e.message)
    }
}`,
        String.raw`Sara
Name is required`,
        'پیام throw را به‌گونه‌ای بنویسید که کاربر یا توسعه‌دهنده بداند چه چیزی نامعتبر بوده است.');

    add(411, 'Custom Exceptions', 'استثنای سفارشی کلاسی است که از Exception یا RuntimeException مشتق می‌شود و خطای خاص دامنهٔ برنامه را نمایش می‌دهد. این استثناها می‌توانند اطلاعات اضافی مثل کد خطا یا نام فیلد داشته باشند.',
        ['کلاس سفارشی از Exception ارث می‌برد.', 'می‌توان سازنده‌ای با پیام و cause تعریف کرد.', 'catch نوع سفارشی، خطای دامنه را دقیق‌تر مدیریت می‌کند.'],
        String.raw`class ValidationException(val field: String, message: String) : Exception(message)

fun validateAge(age: Int) {
    if (age < 0) {
        throw ValidationException("age", "Age cannot be negative")
    }
}

fun main() {
    try {
        validateAge(-5)
    } catch (e: ValidationException) {
        println("Field " + e.field + ": " + e.message)
    }
}`,
        String.raw`Field age: Age cannot be negative`,
        'استثناهای سفارشی را برای خطاهای معنادار دامنه بسازید، نه برای تکرار Exceptionهای عمومی.');

    add(412, 'Checked and Unchecked Exceptions', 'کاتلین برخلاف جاوا checked exception ندارد؛ هیچ استثنایی در امضای تابع اجباری اعلام نمی‌شود و کامپایلر شما را مجبور به catch کردن نمی‌کند. برای تعامل با جاوا می‌توان با @Throws استثناها را برای کد جاوا اعلام کرد.',
        ['همهٔ استثناها در کاتلین unchecked محسوب می‌شوند.', '@Throws برای سازگاری با کد جاوا استفاده می‌شود.', 'خودتان تصمیم می‌گیرید کجا catch کنید.'],
        String.raw`import java.io.IOException

@Throws(IOException::class)
fun readConfig(path: String): String {
    if (path.isBlank()) throw IOException("Empty path")
    return "config"
}

fun main() {
    val result = try {
        readConfig("app.conf")
    } catch (e: IOException) {
        "default"
    }
    println(result)
}`,
        String.raw`config`,
        'در کد کاتلینی خودتان مستند کنید چه استثناهایی ممکن است پرتاب شود و در مرز جاوا از @Throws استفاده کنید.');

    add(413, 'Exception Propagation', 'انتشار استثنا یعنی اگر تابعی استثنا را catch نکند، استثنا به فراخوانندهٔ بالاتر منتقل می‌شود تا جایی که مدیریت شود. این مکانیزم اجازه می‌دهد خطا در لایهٔ مناسب و با اطلاعات کافی مدیریت شود.',
        ['استثنای مدیریت‌نشده در زنجیرهٔ فراخوانی بالا می‌رود.', 'می‌توان دوباره throw کرد یا با cause استثنای جدید ساخت.', 'استثنا در نهایت اگر جایی گرفته نشود برنامه را متوقف می‌کند.'],
        String.raw`fun parse(text: String): Int = text.toInt()

fun load(text: String): Int = parse(text)

fun main() {
    try {
        val result = load("not-a-number")
        println(result)
    } catch (e: NumberFormatException) {
        println("Failed in main: " + e.message)
    }
}`,
        String.raw`Failed in main: For input string: "not-a-number"`,
        'خطا را در لایه‌ای مدیریت کنید که می‌تواند کار معناداری انجام دهد؛ نه در همهٔ لایه‌ها.');

    add(414, 'Exception Handling Best Practices', 'مدیریت درست استثنا باعث می‌شود برنامه در برابر خطا مقاوم و قابل نگهداری باشد. اصول شامل گرفتن استثنای مشخص، نگه داشتن cause، مدیریت منابع و پرهیز از بلعیدن خطا است.',
        ['catch را فقط دور کد مشکوک بگذارید.', 'هیچ‌وقت استثنا را بی‌صدا نادیده نگیرید.', 'در صورت تبدیل خطا، cause را در استثنای جدید نگه دارید.', 'برای خطای قابل انتظار از nullable یا Result استفاده کنید.'],
        String.raw`fun loadUser(id: Int): Result<String> {
    return runCatching {
        require(id > 0) { "Invalid id" }
        "User $id"
    }
}

fun main() {
    println(loadUser(1).getOrElse { "failed" })
    println(loadUser(-1).exceptionOrNull()?.message)
}`,
        String.raw`User 1
Invalid id`,
        'اگر catch می‌کنید، یا خطا را حل کنید یا با throw و پیام روشن دوباره پرتاب نمایید.');

    add(415, 'Result Type', 'نوع Result نتیجهٔ یک عملیات را بدون پرتاب استثنا در جریان اصلی برنامه نگه می‌دارد. با Result.success و Result.failure یا runCatching ساخته می‌شود و با map، recover، fold و getOrElse پردازش می‌گردد.',
        ['Result<T> یا موفق است یا شکست‌خورده.', 'map روی موفقیت و recover روی شکست عمل می‌کند.', 'getOrThrow در صورت شکست استثنا را پرتاب می‌کند.'],
        String.raw`fun divide(a: Int, b: Int): Result<Int> {
    if (b == 0) return Result.failure(IllegalArgumentException("b is zero"))
    return Result.success(a / b)
}

fun main() {
    val ok = divide(10, 2)
    println(ok.getOrNull())
    println(ok.map { it * 2 }.getOrNull())

    val bad = divide(10, 0)
    println(bad.isFailure)
    println(bad.exceptionOrNull()?.message)
    println(bad.recover { 0 }.getOrNull())
}`,
        String.raw`5
10
true
b is zero
0`,
        'Result برای APIهایی مناسب است که خطایشان قابل انتظار و قابل بازیابی است؛ برای خطاهای برنامه‌نویسی throw واضح‌تر است.');

    add(416, 'runCatching', 'تابع runCatching یک بلوک را اجرا و نتیجه یا استثنای آن را در Result می‌بندد. این تابع برای ساده‌سازی تبدیل عملیات ممکن‌الخطا به Result و جمع‌آوری نتیجه مفید است.',
        ['runCatching { ... } نتیجه را به Result تبدیل می‌کند.', 'onSuccess و onFailure برای شاخه‌بندی بدون try/catch هستند.', 'mapCatching هنگام تبدیل ممکن‌الخطا مناسب است.'],
        String.raw`fun main() {
    val result = runCatching {
        "Kotlin".toInt()
    }
    println(result.isFailure)
    println(result.exceptionOrNull()?.javaClass?.simpleName)

    runCatching { 10 / 2 }
        .onSuccess { println("Value: $it") }
        .onFailure { println("Error: " + it.message) }

    runCatching { listOf(1, 2, 3) }
        .mapCatching { it.sum() }
        .onSuccess { println("Sum: $it") }
}`,
        String.raw`true
NumberFormatException
Value: 5
Sum: 6`,
        'runCatching را برای بلوک‌های کوچک استفاده کنید؛ catch کردن همهٔ Throwableها می‌تواند خطاهای جدی مثل CancellationException را پنهان کند.');

    add(417, 'Error Handling with Nullable Types', 'برای خطاهای قابل انتظار و ساده مثل نبود نتیجه یا تبدیل ناموفق، برگرداندن null اغلب از استثنا خواناتر است. توابعی مانند toIntOrNull، firstOrNull، getOrNull و singleOrNull این سبک را پشتیبانی می‌کنند.',
        ['null یعنی نتیجه‌ای وجود ندارد، نه لزوماً خطا.', 'با ?: مقدار پیش‌فرض منطقی تعیین کنید.', 'در مرز داده‌های خارجی از توابع OrNull استفاده کنید.'],
        String.raw`fun findUser(ids: List<Int>, id: Int): String? {
    val index = ids.indexOf(id)
    if (index == -1) return null
    return "User $id"
}

fun main() {
    val ids = listOf(10, 20, 30)
    println(findUser(ids, 20))
    println(findUser(ids, 99))
    println("abc".toIntOrNull())
    println(listOf("a", "b").getOrNull(5))
    println(findUser(ids, 99) ?: "Guest")
}`,
        String.raw`User 20
null
null
null
Guest`,
        'وقتی نبودن نتیجه بخشی از قرارداد است از null استفاده کنید؛ وقتی خطا باید گزارش شود از Result یا Exception استفاده کنید.');
})();
