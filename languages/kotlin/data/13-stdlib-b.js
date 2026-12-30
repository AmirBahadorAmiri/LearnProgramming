(function () {
    const add = kotlinGroup('Kotlin Scope Functions and Standard Library');

    add(388, 'check', 'تابع check برای بررسی وضعیت داخلی برنامه یا شیء استفاده می‌شود و در صورت false بودن شرط IllegalStateException پرتاب می‌کند. برخلاف require که برای ورودی است، check وضعیت نامعتبر را نشان می‌دهد.',
        ['check(condition) { "message" } استثنای وضعیت می‌دهد.', 'checkNotNull(value) مقدار غیرnull برمی‌گرداند یا خطا می‌دهد.', 'برای قرارداد وضعیت شیء قبل از انجام عملیات مناسب است.'],
        String.raw`class Stack {
    private val items = mutableListOf<Int>()
    fun push(value: Int) { items.add(value) }
    fun pop(): Int {
        check(items.isNotEmpty()) { "Stack is empty" }
        return items.removeAt(items.lastIndex)
    }
}

fun main() {
    val stack = Stack()
    stack.push(5)
    println(stack.pop())
    try {
        stack.pop()
    } catch (e: IllegalStateException) {
        println("State error: " + e.message)
    }
}`,
        String.raw`5
State error: Stack is empty`,
        'check را برای تضمین وضعیت داخلی شیء به‌کار ببرید و پیام آن را بازگوکنندهٔ مشکل بنویسید.');

    add(389, 'error', 'تابع error همیشه IllegalStateException با پیام داده‌شده پرتاب می‌کند و نوع بازگشتی آن Nothing است. این تابع برای مسیرهای غیرقابل‌ادامه یا حالت‌های پیش‌بینی‌نشده در کنترل جریان استفاده می‌شود.',
        ['error("message") نوع Nothing دارد و در همهٔ شاخه‌ها قابل استفاده است.', 'IllegalStateException با پیام مشخص ایجاد می‌کند.', 'در when و if برای شاخه‌های نامعتبر مفید است.'],
        String.raw`fun statusName(code: Int): String = when (code) {
    0 -> "OK"
    1 -> "ERROR"
    else -> error("Unknown status: $code")
}

fun main() {
    println(statusName(0))
    try {
        statusName(99)
    } catch (e: IllegalStateException) {
        println(e.message)
    }
}`,
        String.raw`OK
Unknown status: 99`,
        'برای ورودی کاربر خطای قابل مدیریت‌تر مثل require یا Result برگردانید؛ error برای حالت‌های داخلی نامعتبر است.');

    add(390, 'Kotlin Ranges Library', 'کتابخانهٔ بازه‌های کاتلین نوع‌های IntRange، LongRange و CharRange و توابع rangeTo، until، downTo و step را فراهم می‌کند. این بازه‌ها در حلقه‌ها، when و بررسی عضویت با in پرکاربردند.',
        ['1..5 یک IntRange شامل ۱ تا ۵ است.', '1 until 5 شامل ۵ نیست.', 'می‌توان range را پیمایش یا به مجموعه تبدیل کرد.'],
        String.raw`fun main() {
    val closed = 1..5
    val halfOpen = 1 until 5
    val backward = 5 downTo 1
    println(closed.toList())
    println(halfOpen.toList())
    println(backward.toList())
    println(closed.first)
    println(closed.last)
    println(3 in closed)
    println((1..10 step 2).toList())
}`,
        String.raw`[1, 2, 3, 4, 5]
[1, 2, 3, 4]
[5, 4, 3, 2, 1]
1
5
true
[1, 3, 5, 7, 9]`,
        'برای پیمایش اندیس‌های مجموعه از 0 until size یا indices استفاده کنید تا خطای اندیس کم شود.');

    add(391, 'Kotlin Text Functions', 'کتابخانهٔ متنی کاتلین توابع گسترده‌ای برای رشته‌ها فراهم می‌کند: trim، split، replace، substring، padStart، isDigit، toIntOrNull، buildString و بسیاری دیگر که کار با متن را ساده می‌کنند.',
        ['trim و trimIndent حذف فاصله‌های اضافه را ممکن می‌کنند.', 'toIntOrNull تبدیل امن بدون استثنا می‌دهد.', 'buildString برای ساخت تدریجی رشته بهینه است.'],
        String.raw`fun main() {
    val text = "  Kotlin Programming  "
    println("[" + text.trim() + "]")
    println(text.trim().split(" "))
    println("abc123".toIntOrNull())
    println("42".toIntOrNull())
    println("7".padStart(3, '0'))
    val built = buildString {
        append("Hello")
        append(", ")
        append("World")
    }
    println(built)
    println("Kotlin".substring(1, 4))
}`,
        String.raw`[Kotlin Programming]
[Kotlin, Programming]
null
42
007
Hello, World
otl`,
        'برای متن نامطمئن ورودی کاربر از نسخه‌های OrNull مثل toIntOrNull و toDoubleOrNull استفاده کنید.');

    add(392, 'Kotlin Collections Library', 'کتابخانهٔ مجموعه‌ها مجموعه‌ای وسیع از توابع پردازش دادهٔ تابعی را در اختیار می‌گذارد: filter، map، flatMap، groupBy، associate، sortedBy، partition، distinct و sumOf. این توابع کدهای حلقه‌ای طولانی را جایگزین می‌کنند.',
        ['این توابع معمولاً مجموعهٔ جدید می‌سازند و مجموعهٔ اصلی را تغییر نمی‌دهند.', 'می‌توان آن‌ها را به‌صورت زنجیره‌ای ترکیب کرد.', 'برای محاسبات سنگین‌تر از Sequence استفاده کنید.'],
        String.raw`data class User(val name: String, val city: String, val age: Int)

fun main() {
    val users = listOf(
        User("Sara", "Tehran", 25),
        User("Ali", "Tehran", 30),
        User("Mina", "Shiraz", 22)
    )
    val byCity = users.groupBy { it.city }
    println(byCity.keys)
    val names = users.filter { it.age >= 25 }.map { it.name }
    println(names)
    println(users.sumOf { it.age })
    val (adults, young) = users.partition { it.age >= 25 }
    println(adults.size.toString() + " / " + young.size)
}`,
        String.raw`[Tehran, Shiraz]
[Sara, Ali]
77
2 / 1`,
        'زنجیره‌های طولانی را به مراحل قابل درک بشکنید و در صورت خوانایی بهتر از حلقهٔ واضح استفاده کنید.');

    add(393, 'Kotlin Sequences Library', 'کتابخانهٔ دنباله‌ها امکان پردازش تنبل مجموعه‌ها را با generateSequence، sequenceOf، asSequence و عملیات زنجیره‌ای می‌دهد. عناصر فقط هنگام مصرف محاسبه می‌شوند و می‌توان دنباله‌های بی‌پایان ساخت.',
        ['generateSequence تابع تولید عنصر بعدی را می‌گیرد.', 'عملیات میانی تنبل‌اند و با عملیات پایانی اجرا می‌شوند.', 'مصرف چندبارهٔ یک Sequence از ابتدا محاسبه را تکرار می‌کند.'],
        String.raw`fun main() {
    val squares = generateSequence(1) { it + 1 }
        .map { it * it }
        .take(5)
        .toList()
    println(squares)

    val fib = generateSequence(0 to 1) { (a, b) -> b to (a + b) }
        .map { it.first }
        .take(8)
        .toList()
    println(fib)

    val evenCount = (1..20).asSequence().filter { it % 2 == 0 }.count()
    println(evenCount)
}`,
        String.raw`[1, 4, 9, 16, 25]
[0, 1, 1, 2, 3, 5, 8, 13]
10`,
        'استفاده از Sequence زمانی مفید است که داده بزرگ است یا زنجیرهٔ عملیات طولانی دارید؛ برای دادهٔ کوچک List ساده‌تر است.');

    add(394, 'Kotlin Standard Input and Output', 'ورودی و خروجی استاندارد در کاتلین با println، print، readln و readlnOrNull انجام می‌شود. این توابع برای برنامه‌های کنسولی و اسکریپت‌ها کافی‌اند و در JVM روی System.out و System.in کار می‌کنند.',
        ['println خروجی را با خط جدید چاپ می‌کند.', 'print خروجی را بدون خط جدید می‌نویسد.', 'readlnOrNull یک خط می‌خواند و در پایان ورودی null برمی‌گرداند.'],
        String.raw`fun main() {
    print("Name: ")
    // readln() reads a line from standard input.
    val name = "Sara"
    println("Hello, $name")
    val number = "25".toIntOrNull() ?: 0
    println("Next year: " + (number + 1))
}`,
        String.raw`Name: Hello, Sara
Next year: 26`,
        'برای خواندن واقعی از کاربر از readlnOrNull استفاده کنید و همیشه ورودی را اعتبارسنجی نمایید.');

    add(395, 'Kotlin File Operations', 'کار با فایل در کاتلین روی JVM معمولاً از java.io.File یا java.nio.file.Files استفاده می‌کند. توابع الحاقی readText، writeText، forEachLine و appendText کارهای رایج را کوتاه می‌کنند.',
        ['File(path).writeText محتوا را می‌نویسد.', 'readText کل فایل را به رشته می‌خواند.', 'exists و delete وضعیت و حذف فایل را مدیریت می‌کنند.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-demo.txt")
    file.writeText("Hello Kotlin")
    println(file.exists())
    println(file.readText())
    println(file.delete())
}`,
        String.raw`true
Hello Kotlin
true`,
        'نوشتن فایل در مسیر موقت برای نمونه مناسب است؛ در برنامهٔ واقعی مسیر و خطاهای دسترسی را مدیریت کنید.');

    add(396, 'Kotlin Date and Time', 'برای تاریخ و زمان در کاتلین/JVM معمولاً از java.time استفاده می‌شود: LocalDate، LocalTime، LocalDateTime و Instant. کتابخانهٔ kotlin.time برای اندازه‌گیری زمان اجرا و Duration کاربرد دارد.',
        ['LocalDate تاریخ بدون ساعت و منطقهٔ زمانی است.', 'Duration در kotlin.time تفاوت زمانی را نمایش می‌دهد.', 'DateTimeFormatter قالب‌بندی خروجی را کنترل می‌کند.'],
        String.raw`import java.time.LocalDate
import java.time.LocalTime
import java.time.format.DateTimeFormatter

fun main() {
    val date = LocalDate.of(2024, 3, 15)
    println(date)
    println(date.plusDays(10))
    println(date.dayOfWeek)
    println(date.format(DateTimeFormatter.ofPattern("yyyy/MM/dd")))
    val time = LocalTime.of(14, 30)
    println(time)
    println(time.plusMinutes(45))
}`,
        String.raw`2024-03-15
2024-03-25
FRIDAY
2024/03/15
14:30
15:15`,
        'برای تاریخ‌ها از نوع‌های تغییرناپذیر java.time استفاده کنید و از java.util.Date در کد جدید پرهیز نمایید.');

    add(397, 'Kotlin Random', 'کاتلین تولید اعداد تصادفی را با kotlin.random.Random فراهم می‌کند. می‌توان از Random.Default برای تصادفی واقعی یا Random(seed) برای خروجی قابل تکرار در تست‌ها استفاده کرد.',
        ['Random.nextInt(from, until) عددی در بازهٔ نیم‌باز می‌دهد.', 'Random(seed) ایجاد شده و قابل تکرار است.', 'shuffled و random روی مجموعه‌ها نیز Random می‌پذیرند.'],
        String.raw`import kotlin.random.Random

fun main() {
    val random = Random(42)
    val dice = random.nextInt(1, 7)
    println(dice in 1..6)
    val list = listOf(1, 2, 3, 4).shuffled(random)
    println(list.size == 4 && list.containsAll(listOf(1, 2, 3, 4)))
    println(dice % 2 == 0 || dice % 2 == 1)
    val range = random.nextInt(10, 20)
    println(range in 10..19)
}`,
        String.raw`true
true
true
true`,
        'برای تست‌های قابل بازتولید از seed ثابت استفاده کنید و در کد امنیتی از Random برای توکن یا رمزنگاری استفاده نکنید.');

    add(398, 'Kotlin Regex', 'کلاس Regex در کاتلین برای تطبیق، جستجو، استخراج گروه‌ها و جایگزینی الگوهای متنی استفاده می‌شود. الگوها را می‌توان با کوتاه‌نویسی مثل \d برای رقم و \w برای کاراکتر واژه نوشت.',
        ['Regex(pattern).matches کل رشته را بررسی می‌کند.', 'findAll همهٔ تطابق‌ها را به صورت دنباله می‌دهد.', 'گروه‌های پرانتزی در groupValues قابل دسترسی‌اند.'],
        String.raw`fun main() {
    val word = Regex("""[a-z]+""")
    println(word.matches("hello"))
    println(word.matches("Hello"))
    val numbers = Regex("""\d+""").findAll("a12b345").map { it.value }.toList()
    println(numbers)
    val email = Regex("""(\w+)@(\w+)\.com""")
    val match = email.matchEntire("sara@example.com")
    println(match?.groupValues?.get(1))
    println(match?.groupValues?.get(2))
    println(Regex("""\s+""").replace("a  b   c", " "))
}`,
        String.raw`true
false
[12, 345]
sara
example
a b c`,
        'در الگوهای Regex از raw string سه‌نقل‌قولی استفاده کنید تا از escapeهای اضافهٔ بک‌اسلش جلوگیری شود.');

    add(399, 'Kotlin Pair and Triple', 'کلاس‌های داده‌ای Pair و Triple برای نگه داشتن دو یا سه مقدار با نوع‌های احتمالی متفاوت بدون تعریف کلاس جدید هستند. این نوع‌ها از destructuring، copy و toString استاندارد پشتیبانی می‌کنند.',
        ['Pair(first, second) یا a to b ساخته می‌شود.', 'Triple(first, second, third) سه مقدار را نگه می‌دارد.', 'می‌توان آن‌ها را به متغیرها تجزیه کرد.'],
        String.raw`fun main() {
    val point = Pair(3, 4)
    println(point.first)
    println(point.second)
    val entry = "age" to 25
    println(entry)
    val (key, value) = entry
    println("$key=$value")
    val triple = Triple("Sara", 25, true)
    println(triple.third)
    val (name, age, active) = triple
    println("$name $age $active")
    println(triple.toList())
}`,
        String.raw`3
4
(age, 25)
age=25
true
Sara 25 true
[Sara, 25, true]`,
        'برای معناهای مشخص‌تر، data class سفارشی با نام‌های گویا بسازید؛ Pair/Triple برای موقت و کوتاه مناسب‌اند.');

    add(400, 'Kotlin Result', 'نوع Result کاتلین نتیجهٔ یک عملیات را به‌صورت موفق یا شکست‌خورده بدون پرتاب مستقیم استثنا نگه می‌دارد. با runCatching، map، fold، getOrElse و getOrNull می‌توان نتیجه را پردازش کرد.',
        ['Result.success(value) نتیجهٔ موفق می‌سازد.', 'Result.failure(exception) شکست را نگه می‌دارد.', 'getOrNull در صورت شکست null می‌دهد.'],
        String.raw`fun parseNumber(text: String): Result<Int> {
    return runCatching { text.toInt() }
}

fun main() {
    val ok = parseNumber("42")
    println(ok.isSuccess)
    println(ok.getOrNull())
    println(ok.getOrElse { -1 })

    val bad = parseNumber("abc")
    println(bad.isFailure)
    println(bad.getOrElse { -1 })
    println(bad.exceptionOrNull()?.message != null)

    val folded = ok.map { it * 2 }.fold(onSuccess = { "value=$it" }, onFailure = { "error" })
    println(folded)
}`,
        String.raw`true
42
42
true
-1
true
value=84`,
        'Result برای APIهای قابل شکست خوب است، اما اگر خطا بخشی از جریان عادی است، nullable یا sealed result معنادارتر است.');

    add(401, 'Kotlin Lazy Evaluation', 'ارزیابی تنبل در کاتلین با تابع lazy یا delegate by lazy انجام می‌شود. بلوک فقط یک بار در اولین خواندن اجرا و نتیجه نگه داشته می‌شود؛ Sequence نیز ارزیابی تنبل عملیات را فراهم می‌کند.',
        ['val value by lazy { ... } تابع را تا اولین دسترسی اجرا نمی‌کند.', 'lazy Builder مقدار را همان‌جا تنظیم می‌کند.', 'می‌توان حالت هم‌روندی را با LazyThreadSafetyMode انتخاب کرد.'],
        String.raw`class Config {
    val loaded: String by lazy {
        println("loading config")
        "default-config"
    }
}

fun main() {
    val config = Config()
    println("created")
    println(config.loaded)
    println(config.loaded)

    val lazyList = lazy { listOf(1, 2, 3) }
    println(lazyList.isInitialized())
    println(lazyList.value)
    println(lazyList.isInitialized())
}`,
        String.raw`created
loading config
default-config
default-config
false
[1, 2, 3]
true`,
        'lazy را برای مقدارهای گران‌قیمت و یک‌بارمصرف به کار ببرید؛ اگر مقدار تغییر می‌کند یا همیشه استفاده می‌شود، lazy لازم نیست.');

    add(402, 'Kotlin Functional Operations', 'کاتلین از برنامه‌نویسی تابعی با توابع مرتبه‌بالا، لامبدا، ترکیب توابع و عملیات مجموعه‌ای پشتیبانی می‌کند. می‌توان توابع را به‌عنوان مقدار ذخیره، پاس داد و از آن‌ها تابع جدید ساخت.',
        ['توابع مرتبه‌بالا تابع می‌گیرند یا برمی‌گردانند.', 'ترکیب تابع (composition) خروجی یک تابع را ورودی بعدی می‌کند.', 'عملیات مجموعه‌ای مانند fold و reduce پردازش داده را بیانی می‌کنند.'],
        String.raw`fun <A, B, C> ((A) -> B).andThen(next: (B) -> C): (A) -> C = { a -> next(this(a)) }

fun main() {
    val parse = { text: String -> text.trim().toInt() }
    val double = { n: Int -> n * 2 }
    val composed = parse.andThen(double)
    println(composed(" 21 "))

    val times = { n: Int -> { value: Int -> value * n } }
    val triple = times(3)
    println(triple(5))

    val total = (1..5).fold(0) { acc, value -> acc + value }
    println(total)
}`,
        String.raw`42
15
15`,
        'ترکیب توابع را برای pipelineهای کوتاه و قابل تست به کار ببرید؛ برای زنجیره‌های پیچیده نام‌گذاری مراحل را فراموش نکنید.');
})();
