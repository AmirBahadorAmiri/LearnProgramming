(function () {
    const add = kotlinGroup('Kotlin Data Types');

    add(49, 'Kotlin Data Types', 'هر مقدار در کاتلین نوع مشخصی دارد که تعیین می‌کند چه مقادیری می‌تواند بگیرد و چه عملیاتی روی آن مجاز است. انواع اصلی شامل عدد، بولین، کاراکتر، رشته، آرایه و انواع خاص مانند Unit و Nothing هستند.',
        ['کاتلین همه‌چیز را به‌صورت شیء در نظر می‌گیرد، اما در JVM برخی انواع به‌صورت مقدارهای اولیه بهینه می‌شوند.', 'نوع متغیر پس از تعریف ثابت است و نمی‌توان آن را به نوع دیگر تغییر داد.', 'برای بررسی نوع در زمان اجرا از is و برای تبدیل از توابع تبدیل استفاده می‌کنیم.'],
        String.raw`fun main() {
    val number: Int = 42
    val text: String = "Kotlin"
    val flag: Boolean = true
    val letter: Char = 'K'
    println("$number $text $flag $letter")
}`,
        String.raw`42 Kotlin true K`,
        'نوع را فقط جایی بنویسید که خوانایی یا نیاز کامپایلر ایجاب کند.');

    add(50, 'Basic Types', 'انواع پایه در کاتلین شامل Int، Long، Short، Byte، Float، Double، Boolean، Char و String هستند. این انواع مقادیر ساده را نگه می‌دارند و پایهٔ ساخت ساختارهای بزرگ‌تر هستند.',
        ['اعداد صحیح در چند اندازهٔ مختلف وجود دارند.', 'Boolean فقط دو مقدار true و false دارد.', 'String دنباله‌ای از کاراکترها و تغییرناپذیر است.'],
        String.raw`fun main() {
    val i: Int = 7
    val l: Long = 7000000000L
    val d: Double = 3.5
    val b: Boolean = false
    val c: Char = 'A'
    val s: String = "Hi"
    println("$i $l $d $b $c $s")
}`,
        String.raw`7 7000000000 3.5 false A Hi`,
        'برای مقادیر کوچک از Byte و Short فقط وقتی به صرفه‌جویی حافظه یا هماهنگی با API نیاز باشد استفاده کنید.');

    add(51, 'Numbers', 'اعداد در کاتلین به دو دستهٔ صحیح و اعشاری تقسیم می‌شوند. عملگرهای ریاضی مانند +، -، *، / و % روی آن‌ها تعریف شده و قواعد نوع نتیجه را کامپایلر تعیین می‌کند.',
        ['اگر یکی از عملوندها Double باشد نتیجه Double می‌شود.', 'تقسیم دو عدد صحیح نتیجهٔ صحیح می‌دهد و باقیمانده حذف می‌شود.', 'برای نمایش اعداد بزرگ می‌توان از زیرخط استفاده کرد؛ مانند 1_000_000.'],
        String.raw`fun main() {
    val a = 7
    val b = 2
    println(a + b)
    println(a / b)
    println(a % b)
    println(a / 2.0)
    val big = 1_000_000
    println(big)
}`,
        String.raw`9
3
1
3.5
1000000`,
        'دقت کنید که تقسیم صحیح در کاتلین برخلاف پایتون کسر را نگه نمی‌دارد.');

    add(52, 'Integer Types', 'انواع صحیح در کاتلین عبارت‌اند از Byte (۸ بیت)، Short (۱۶ بیت)، Int (۳۲ بیت) و Long (۶۴ بیت). Int نوع پیش‌فرض اعداد صحیح است و برای مقادیر بزرگ‌تر از آن باید پسوند L به کار برد.',
        ['Byte برای مقادیر بین -128 تا 127 مناسب است.', 'Int محدودهٔ حدود دو میلیارد را پوشش می‌دهد.', 'Long برای عددهای بسیار بزرگ با پسوند L نوشته می‌شود.'],
        String.raw`fun main() {
    val byteValue: Byte = 100
    val shortValue: Short = 30000
    val intValue: Int = 2_000_000_000
    val longValue: Long = 9_000_000_000L
    println("$byteValue $shortValue $intValue $longValue")
}`,
        String.raw`100 30000 2000000000 9000000000`,
        'اگر عددی از محدودهٔ Int بزرگ‌تر باشد کامپایلر خطا می‌دهد؛ پسوند L را فراموش نکنید.');

    add(53, 'Unsigned Integer Types', 'کاتلین انواع بدون علامت UByte، UShort، UInt و ULong را برای ذخیرهٔ مقادیر نامنفی فراهم می‌کند. این انواع برای پروتکل‌ها و داده‌های باینری مفیدند و با پسوند u یا uL نوشته می‌شوند.',
        ['UInt محدودهٔ ۰ تا حدود ۴ میلیارد را پوشش می‌دهد.', 'برای تبدیل اعداد علامت‌دار به بدون علامت از toUInt() استفاده می‌شود.', 'انواع بدون علامت با نوع‌های علامت‌دار بدون تبدیل صریح ترکیب نمی‌شوند.'],
        String.raw`fun main() {
    val small: UByte = 200u
    val medium: UShort = 60000u
    val count: UInt = 4_000_000_000u
    val big: ULong = 18_000_000_000_000_000_000uL
    println("$small $medium $count $big")
}`,
        String.raw`200 60000 4000000000 18000000000000000000`,
        'در صورت نیاز به تعامل با جاوا، انواع بدون علامت را به نوع علامت‌دار متناظر تبدیل کنید.');

    add(54, 'Floating-Point Types', 'کاتلین دو نوع اعشاری دارد: Float با دقت ۳۲ بیت و Double با دقت ۶۴ بیت. Double نوع پیش‌فرض اعداد اعشاری است و Float با پسوند f یا F مشخص می‌شود.',
        ['Double برای محاسبات علمی و مالی معمولی دقیق‌تر است.', 'Float حافظهٔ کمتری مصرف می‌کند اما خطای گرد کردن بیشتری دارد.', 'برای مقادیر ویژه از Double.POSITIVE_INFINITY و Double.NaN استفاده می‌شود.'],
        String.raw`fun main() {
    val pi: Double = 3.14159
    val ratio: Float = 0.5f
    println(pi)
    println(ratio)
    println(10.0 / 4)
}`,
        String.raw`3.14159
0.5
2.5`,
        'برای مقادیر پولی از Double استفاده نکنید؛ محاسبات اعشاری ممکن است خطای گرد کردن ایجاد کند.');

    add(55, 'Boolean Type', 'نوع Boolean فقط دو مقدار true و false دارد و نتیجهٔ مقایسه‌ها و عملگرهای منطقی از این نوع است. در شرط‌ها و حلقه‌ها از Boolean استفاده می‌شود.',
        ['مقایسه‌هایی مانند a > b مقدار Boolean برمی‌گردانند.', 'عملگرهای &&، || و ! روی Boolean کار می‌کنند.', 'کاتلین برخلاف برخی زبان‌ها عدد را به‌طور خودکار به Boolean تبدیل نمی‌کند.'],
        String.raw`fun main() {
    val isAdult = true
    val hasTicket = false
    println(isAdult && !hasTicket)
    println(isAdult || hasTicket)
    println(10 > 3)
}`,
        String.raw`true
true
true`,
        'در کاتلین عبارتی که Boolean نیست نمی‌تواند مستقیم شرط if شود.');

    add(56, 'Character Type', 'نوع Char یک کاراکتر یونیکد را نگه می‌دارد و با تک‌کوتیشن نوشته می‌شود؛ مانند A. کاراکترها در واقع عدد هستند و می‌توان بین آن‌ها و کدهای عددی تبدیل انجام داد.',
        ['Char همیشه یک کاراکتر است و با "..." (رشته) فرق دارد.', 'برای دریافت کد عددی کاراکتر از code یا digitToInt استفاده می‌شود.', 'عملگرهای مقایسه روی Char بر اساس ترتیب یونیکد کار می‌کنند.'],
        String.raw`fun main() {
    val letter: Char = 'A'
    val digit: Char = '7'
    println(letter)
    println(letter.code)
    println(digit.digitToInt())
    println(letter + 1)
}`,
        String.raw`A
65
7
B`,
        'برای نوشتن کاراکتر تک‌کوتیشن و برای رشتهٔ یک‌کاراکتری از دوکوتیشن استفاده کنید.');

    add(57, 'String Type', 'نوع String دنباله‌ای تغییرناپذیر از کاراکترهاست و با دوکوتیشن نوشته می‌شود. رشته‌ها در کاتلین از قالب‌بندی، توابع مفید و عملگرهای مقایسه پشتیبانی می‌کنند.',
        ['String تغییرناپذیر است؛ هر عملیات رشتهٔ جدید تولید می‌کند.', 'برای دسترسی به کاراکتر از اندیس و get استفاده می‌شود.', 'قالب رشته با $name مقادیر را داخل متن قرار می‌دهد.'],
        String.raw`fun main() {
    val language = "Kotlin"
    println(language.length)
    println(language.uppercase())
    println(language[0])
    println("I use " + language)
}`,
        String.raw`6
KOTLIN
K
I use Kotlin`,
        'جزئیات کامل رشته‌ها و توابع آن در فصل ۶ آمده است.');

    add(58, 'Array Type', 'آرایه در کاتلین مجموعه‌ای با اندازهٔ ثابت و اندیس‌گذاری‌شده از عناصر هم‌نوع است. آرایه‌ها با arrayOf یا Array ساخته می‌شوند و دسترسی به عناصر با [] انجام می‌شود.',
        ['اندیس آرایه از صفر شروع می‌شود.', 'اندازهٔ آرایه پس از ساخت تغییر نمی‌کند.', 'برای آرایه‌های ابتدایی از IntArray، DoubleArray و غیره استفاده می‌شود.'],
        String.raw`fun main() {
    val numbers = arrayOf(10, 20, 30)
    println(numbers[0])
    println(numbers.size)
    numbers[1] = 25
    println(numbers.joinToString())
}`,
        String.raw`10
3
10, 25, 30`,
        'برای لیست‌های قابل رشد از List یا MutableList استفاده کنید؛ جزئیات در فصل ۱۰ می‌آید.');

    add(59, 'Unit Type', 'نوع Unit نشان‌دهندهٔ نبود مقدار معنادار است و معادل void در جاواست. توابعی که چیزی برنمی‌گردانند به‌طور پیش‌فرض Unit برمی‌گردانند و می‌توان Unit را به‌صورت صریح نیز نوشت.',
        ['هر تابع بدون نوع بازگشتی در واقع Unit برمی‌گرداند.', 'Unit یک شیء یگانه است و می‌توان آن را مقداردهی کرد.', 'در کاتلین Unit یک نوع واقعی است، نه فقط یک کلیدواژه.'],
        String.raw`fun printMessage(text: String): Unit {
    println(text)
}

fun main() {
    val result: Unit = printMessage("Hello")
    println(result)
    println(Unit)
}`,
        String.raw`Hello
kotlin.Unit
kotlin.Unit`,
        'نوشتن صریح Unit اختیاری است و معمولاً برای وضوح در تابع‌های عمومی استفاده می‌شود.');

    add(60, 'Nothing Type', 'نوع Nothing نشان‌دهندهٔ حالتی است که هرگز مقدار عادی برنمی‌گردد؛ مثلاً تابعی که همیشه استثنا پرتاب می‌کند. Nothing زیرنوع همهٔ نوع‌هاست و در تحلیل جریان کنترل مفید است.',
        ['تابعی که همیشه throw می‌کند می‌تواند نوع Nothing داشته باشد.', 'Nothing هیچ مقداری در زمان اجرا ندارد.', 'بالای Nothing نوع Unit قرار دارد و Nothing پایین‌ترین نوع است.'],
        String.raw`fun fail(message: String): Nothing {
    throw IllegalArgumentException(message)
}

fun main() {
    val value: Int? = null
    val result = value ?: fail("Value is missing")
    println(result)
}`,
        String.raw`Exception in thread "main" java.lang.IllegalArgumentException: Value is missing`,
        'از Nothing برای توابع خطا و همچنین در امضای Nothing? برای مقدار null استفاده می‌شود.');

    add(61, 'Any Type', 'نوع Any ریشهٔ همهٔ نوع‌های غیرnullable است و مشابه Object در جاواست. هر مقدار غیرnull را می‌توان به Any نسبت داد، اما برای استفادهٔ نوع اختصاصی باید بررسی یا تبدیل انجام داد.',
        ['Any بالاترین نوع در سلسله‌مراتب کاتلین است.', 'Any? نسخهٔ nullable آن است و null را هم شامل می‌شود.', 'متدهای equals، hashCode و toString روی Any وجود دارند.'],
        String.raw`fun main() {
    val values: List<Any> = listOf(1, "text", true, 3.5)
    for (value in values) {
        println(value)
    }
    val any: Any = "Kotlin"
    if (any is String) {
        println(any.length)
    }
}`,
        String.raw`1
text
true
3.5
6`,
        'کمتر از Any استفاده کنید؛ نوع‌های مشخص‌تر خطاهای برنامه را زودتر آشکار می‌کنند.');

    add(62, 'Nullable Types', 'در کاتلین هر نوع به‌طور پیش‌فرض غیرnullable است. برای اجازهٔ مقدار null علامت سؤال به انتهای نوع اضافه می‌شود؛ مانند String?. این ویژگی خطاهای null را در زمان کامپایل کاهش می‌دهد.',
        ['String نمی‌تواند null بگیرد اما String? می‌تواند.', 'برای دسترسی به اعضای nullable باید از ?.، !!. یا بررسی null استفاده کرد.', 'کاتلین null را از نوع غیرnullable جدا می‌کند.'],
        String.raw`fun main() {
    val name: String? = null
    val title: String = "Kotlin"
    println(name?.length)
    println(title.length)
}`,
        String.raw`null
6`,
        'جزئیات کامل null safety در فصل ۹ بررسی می‌شود.');

    add(63, 'Type Conversion', 'در کاتلین تبدیل خودکار بین انواع عددی وجود ندارد؛ حتی Int به Long به‌صورت خودکار تبدیل نمی‌شود. برای تبدیل باید از توابع صریح مانند toLong، toInt یا toString استفاده کنیم.',
        ['کاتلین برای جلوگیری از خطاهای پنهان، تبدیل خودکار عددی را حذف کرده است.', 'توابع تبدیل برای همهٔ انواع عددی وجود دارند.', 'تبدیل ممکن است دقت را از دست بدهد؛ مثلاً Long به Int.'],
        String.raw`fun main() {
    val small: Int = 10
    val large: Long = small.toLong()
    val back: Int = large.toInt()
    val text: String = back.toString()
    println(large)
    println(text)
}`,
        String.raw`10
10`,
        'هنگام کوچک کردن نوع عددی، محدودهٔ مقصد را بررسی کنید تا داده از دست نرود.');

    add(64, 'Explicit Type Conversion', 'تبدیل صریح یعنی خود برنامه‌نویس با فراخوانی تابع تبدیل، نوع را عوض می‌کند. کاتلین این کار را برای ایمنی نوع لازم می‌داند و تبدیل خودکار را انجام نمی‌دهد.',
        ['toByte، toShort، toInt، toLong، toFloat، toDouble و toChar توابع تبدیل هستند.', 'برای تبدیل امن رشـته به عدد از toIntOrNull استفاده کنید.', 'تبدیل Char به Int با code یا digitToInt انجام می‌شود.'],
        String.raw`fun main() {
    val number = "42"
    val parsed = number.toIntOrNull()
    val invalid = "abc".toIntOrNull()
    println(parsed)
    println(invalid)
    println('A'.code)
}`,
        String.raw`42
null
65`,
        'برای ورودی کاربر همیشه نسخهٔ OrNull را ترجیح دهید تا برنامه با ورودی نامعتبر کرش نکند.');

    add(65, 'Number Conversion', 'تبدیل اعداد بین Int، Long، Float و Double با توابع to... انجام می‌شود. در تبدیل اعشاری به صحیح، بخش اعشاری حذف می‌شود و رقم‌ها گرد نمی‌شوند.',
        ['toInt روی Double بخش اعشاری را قطع می‌کند.', 'برای گرد کردن از roundToInt استفاده کنید.', 'تبدیل Long بزرگ به Int ممکن است مقدار را تغییر دهد.'],
        String.raw`import kotlin.math.roundToInt

fun main() {
    val value = 9.99
    println(value.toInt())
    println(value.roundToInt())
    println(15.toDouble())
    println(3.9f.toLong())
}`,
        String.raw`9
10
15.0
3`,
        'در محاسبات حساس به محدوده، قبل از تبدیل مقدار را با MIN_VALUE و MAX_VALUE بررسی کنید.');

    add(66, 'Type Checking', 'برای بررسی این‌که یک مقدار در زمان اجرا از نوع خاصی است از عملگر is استفاده می‌کنیم. کاتلین پس از بررسی موفق، در صورت امکان نوع را به‌صورت هوشمند تغییر می‌دهد.',
        ['عبارت x is String در صورت صحیح بودن true برمی‌گرداند.', 'برای بررسی negate شده از !is استفاده می‌شود.', 'بررسی نوع روی Any و نوع‌های والد کاربرد زیادی دارد.'],
        String.raw`fun describe(value: Any): String {
    if (value is Int) {
        return "Integer: " + value
    }
    if (value is String) {
        return "String with length " + value.length
    }
    return "Other"
}

fun main() {
    println(describe(5))
    println(describe("Kotlin"))
}`,
        String.raw`Integer: 5
String with length 6`,
        'بررسی نوع را قبل از تبدیل صریح انجام دهید تا از خطای ClassCastException جلوگیری شود.');

    add(67, 'Is Operator', 'عملگر is بررسی می‌کند که آیا یک شیء از نوع مشخصی است یا زیرنوع آن. نتیجهٔ آن Boolean است و در شرط‌ها باعث smart cast می‌شود.',
        ['x is String بررسی می‌کند x رشته باشد.', 'is با نوع‌های nullable و generic نیز کار می‌کند.', 'پس از is، کامپایلر نوع را در همان بلوک می‌شناسد.'],
        String.raw`fun main() {
    val value: Any = "Hello"
    if (value is String) {
        println(value.uppercase())
    }
    println(value is String)
    println(42 is Number)
}`,
        String.raw`HELLO
true
true`,
        'برای بررسی دقیق نوع در جاوا از getClass استفاده می‌شود، اما is معمولاً کافی و امن‌تر است.');

    add(68, '!Is Operator', 'عملگر !is نسخهٔ نفی‌شدهٔ is است و زمانی true برمی‌گرداند که مقدار از نوع مشخص‌شده نباشد. این عملگر در شرط‌های محافظ و بررسی ورودی‌ها رایج است.',
        ['x !is String یعنی x رشته نیست.', 'در صورت false بودن شرط، smart cast برای ادامهٔ بلوک برقرار می‌شود.', 'برای بررسی نوع‌های null نیز قابل استفاده است.'],
        String.raw`fun printLength(value: Any) {
    if (value !is String) {
        println("Not a string")
        return
    }
    println(value.length)
}

fun main() {
    printLength("Kotlin")
    printLength(42)
}`,
        String.raw`6
Not a string`,
        'الگوی برگشت زودهنگام با !is کد را کم‌عمق و خواناتر می‌کند.');

    add(69, 'Smart Casts', 'Smart cast یعنی کامپایلر پس از بررسی نوع یا null، نوع متغیر را در ادامهٔ کد به‌صورت خودکار دقیق‌تر می‌داند. بنابراین نیازی به تبدیل صریح ندارید.',
        ['پس از if (x is String) می‌توانید بدون تبدیل از x.length استفاده کنید.', 'Smart cast برای متغیرهای محلی و val بهتر کار می‌کند.', 'اگر متغیر بین بررسی و استفاده تغییر کند، smart cast ممکن است مجاز نباشد.'],
        String.raw`fun lengthOf(value: Any?): Int {
    if (value is String) {
        return value.length
    }
    return 0
}

fun main() {
    println(lengthOf("Hello"))
    println(lengthOf(100))
    println(lengthOf(null))
}`,
        String.raw`5
0
0`,
        'برای بهره‌گیری از smart cast، متغیر را در جایی که بررسی می‌شود تغییر ندهید.');

    add(70, 'Unsafe Cast Operator', 'عملگر as تبدیل صریح و ناامن است؛ اگر مقدار واقعاً از نوع مقصد نباشد، در زمان اجرا ClassCastException پرتاب می‌شود. از آن فقط وقتی استفاده کنید که از نوع مطمئن هستید.',
        ['value as String مقدار را به String تبدیل می‌کند.', 'اگر مقدار null باشد و نوع مقصد nullable نباشد خطا رخ می‌دهد.', 'برای تبدیل امن‌تر از as? استفاده کنید.'],
        String.raw`fun main() {
    val value: Any = "Kotlin"
    val text = value as String
    println(text.length)

    val number: Any = 42
    val bad = number as String
    println(bad)
}`,
        String.raw`Exception in thread "main" java.lang.ClassCastException: class java.lang.Integer cannot be cast to class java.lang.String`,
        'اگر احتمال شکست تبدیل وجود دارد، حتماً از as? استفاده کنید.');

    add(71, 'Safe Cast Operator', 'عملگر as? تبدیل امن است و در صورت ناموفق بودن به‌جای پرتاب استثنا مقدار null برمی‌گرداند. این عملگر برای پردازش ورودی‌های نامشخص بسیار مناسب است.',
        ['value as? String در صورت موفقیت String و در غیر این صورت null می‌دهد.', 'نتیجهٔ as? همیشه nullable است.', 'می‌توان آن را با ?. یا ?: ترکیب کرد.'],
        String.raw`fun main() {
    val values: List<Any> = listOf("Kotlin", 42, 3.5)
    for (value in values) {
        val text = value as? String
        println(text ?: "Not a string")
    }
}`,
        String.raw`Kotlin
Not a string
Not a string`,
        'در بیشتر موارد as? جایگزین امن‌تری برای as است.');

    add(72, 'Type Aliases', 'نام مستعار نوع یا typealias نام دیگری برای یک نوع موجود تعریف می‌کند و خوانایی کد را بالا می‌برد. typealias فقط در سطح فایل یا داخل کلاس‌ها مجاز است و نوع جدیدی نمی‌سازد.',
        ['typealias UserId = Int فقط نام جایگزین است.', 'می‌توان برای نوع‌های تابعی و generic نیز alias تعریف کرد.', 'typealias در زمان کامپایل جایگزین می‌شود و در زمان اجرا وجود ندارد.'],
        String.raw`typealias UserId = Int

data class User(val id: UserId, val name: String)

fun loadUser(id: UserId): User = User(id, "Sara")

fun main() {
    val user = loadUser(10)
    println(user)
}`,
        String.raw`User(id=10, name=Sara)`,
        'برای نوع‌های پیچیده مثل callbackها، typealias خوانایی امضا را بسیار بهتر می‌کند.');
})();
