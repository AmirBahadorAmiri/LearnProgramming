(function () {
    const add = kotlinGroup('Kotlin Exercises and Practice');

    add(648, 'Kotlin Basic Exercises', 'این درس تمرین‌های پایه‌ای برای گرم کردن دست با نحو کاتلین است: چاپ خروجی، محاسبات ساده، خواندن ورودی فرضی و تعریف متغیرها. تمرین‌ها کوتاه‌اند و هدفشان ساختن روانی در نوشتن main، println و تبدیل‌های ساده است. پاسخ را همیشه با اجرای واقعی و مقایسه با خروجی مورد انتظار بررسی کنید.', 
        ['برنامه‌ای بنویسید که نام و سن را در یک خط چاپ کند.', 'مجموع، تفاضل و حاصل‌ضرب دو عدد را محاسبه کنید.', 'تبدیل دما از سلسیوس به فارنهایت را پیاده کنید.', 'مساحت مستطیل را با طول و عرض حساب کنید.'],
        String.raw`fun main() {
    val celsius = 25.0
    val fahrenheit = celsius * 9 / 5 + 32
    println("Temp: " + fahrenheit + " F")

    val length = 4
    val width = 6
    println("Area: " + length * width)
    println("Perimeter: " + 2 * (length + width))
}`,
        String.raw`Temp: 77.0 F
Area: 24
Perimeter: 20`,
        'هر تمرین را اول بدون نگاه به پاسخ بنویسید، سپس خروجی را با مقدار مورد انتظار مقایسه کنید و تفاوت‌ها را رفع نمایید.');

    add(649, 'Kotlin Variables Exercises', 'در این تمرین‌ها با val و var، نام‌گذاری، دامنه و نوع‌های استنتاجی کار می‌کنید. هدف تشخیص درست متغیر تغییرناپذیر از تغییرپذیر، جلوگیری از shadowing و درک خطای کامپایلر هنگام انتساب دوباره به val است. تمرین‌ها شامل محاسبهٔ ساده، جابه‌جایی مقادیر و شمارنده هستند.', 
        ['دو متغیر را بدون متغیر کمکی جابه‌جا کنید.', 'شمارنده‌ای بسازید که سه بار افزایش یابد.', 'const val را برای مقدار ثابت استفاده کنید.', 'از نام‌گذاری camelCase و معنادار پیروی کنید.'],
        String.raw`const val TAX_RATE = 10

fun main() {
    var a = 3
    var b = 7
    val temp = a
    a = b
    b = temp
    println("a=" + a + " b=" + b)

    var counter = 0
    counter += 3
    println("counter=" + counter)

    val price = 200
    val tax = price * TAX_RATE / 100
    println("tax=" + tax)
}`,
        String.raw`a=7 b=3
counter=3
tax=20`,
        'اگر مقداری پس از تعریف تغییر نمی‌کند از val استفاده کنید؛ این عادت باگ‌های ناشی از تغییر ناخواسته را کم می‌کند.');

    add(650, 'Kotlin Data Types Exercises', 'این تمرین‌ها روی نوع‌های عددی، Boolean، Char، String و تبدیل‌های بین آن‌ها تمرکز دارند. باید تفاوت Int و Long، دقت Double، تبدیل صریح با toInt/toDouble و محدودهٔ نوع‌ها را تمرین کنید. همچنین بررسی کنید چه زمانی سرریز یا برش اعشاری رخ می‌دهد.', 
        ['میانگین سه عدد را با Double حساب کنید.', 'یک Char را به کد عددی و دوباره به Char تبدیل کنید.', 'Boolean نتیجهٔ مقایسه را ذخیره و چاپ کنید.', 'بزرگ‌ترین مقدار Int را چاپ و سرریز آن را مشاهده کنید.'],
        String.raw`fun main() {
    val a = 7
    val b = 8
    val c = 10
    val average = (a + b + c) / 3.0
    println("avg=" + average)

    val letter = 'A'
    val code = letter.code
    println("code=" + code)
    println("char=" + code.toChar())

    val isAdult = 20 >= 18
    println("adult=" + isAdult)

    println("maxInt=" + Int.MAX_VALUE)
}`,
        String.raw`avg=8.333333333333334
code=65
char=A
adult=true
maxInt=2147483647`,
        'هنگام تقسیم دو Int اگر نتیجهٔ اعشاری می‌خواهید یکی از عملوندها را به Double تبدیل کنید؛ در غیر این صورت قسمت اعشاری حذف می‌شود.');

    add(651, 'Kotlin Operators Exercises', 'تمرین‌های عملگرها شامل محاسبات ریاضی، عملگرهای مقایسه‌ای و منطقی، عملگر elvis و عملگرهای افزایش/کاهش است. هدف ترکیب درست عملگرها با رعایت اولویت و نوشتن شرط‌های خوانا با && و || است. حتماً نتایج بولی و عددی را با چاپ بررسی کنید.', 
        ['باقی‌ماندهٔ تقسیم و توان دو عدد را حساب کنید.', 'بررسی کنید عددی هم زوج است و هم بین ۱ تا ۱۰.', 'با elvis مقدار پیش‌فرض برای null بدهید.', 'نتیجهٔ short-circuit در && را با تابع چاپ بررسی کنید.'],
        String.raw`fun sideEffect(): Boolean {
    println("side effect called")
    return true
}

fun main() {
    println(17 % 5)
    println(2 shl 4)

    val n = 6
    println(n % 2 == 0 && n in 1..10)

    val input: String? = null
    println(input ?: "default")

    val first = false && sideEffect()
    println("first=" + first)
}`,
        String.raw`2
32
true
default
first=false`,
        'در شرط‌های منطقی ابتدا شرط ارزان‌تر و محدودکننده‌تر را بنویسید تا short-circuit از کار اضافه جلوگیری کند.');

    add(652, 'Kotlin Strings Exercises', 'تمرین‌های رشته‌ای شامل برش، جستجو، جایگزینی، تقسیم، trim و ساخت رشتهٔ نهایی است. باید با توابع استاندارد String مثل substring، indexOf، replace، split و joinToString کار کنید و به رفتار ایندکس‌ها و رشته‌های خالی توجه داشته باشید. یک تمرین خوب، بررسی palindrome و شمارش کلمات است.', 
        ['رشته را برعکس کنید و palindrome بودن را بررسی نمایید.', 'تعداد کلمات یک جمله را با split بشمارید.', 'حروف بزرگ را به کوچک تبدیل و فاصله‌ها را trim کنید.', 'نام‌ها را با joinToString به جمله تبدیل کنید.'],
        String.raw`fun isPalindrome(text: String): Boolean {
    val cleaned = text.lowercase().filter { it.isLetterOrDigit() }
    return cleaned == cleaned.reversed()
}

fun main() {
    println(isPalindrome("Never odd or even"))
    println(isPalindrome("Kotlin"))

    val sentence = "  Kotlin is fun to learn  "
    val words = sentence.trim().split(" ")
    println("words=" + words.size)
    println(words.joinToString("-") { it.uppercase() })
}`,
        String.raw`true
false
words=5
KOTLIN-IS-FUN-TO-LEARN`,
        'برای مقایسهٔ رشته‌ها از == استفاده کنید نه ===؛ == محتوا را مقایسه می‌کند و === هویت مرجع را.');

    add(653, 'Kotlin Conditions Exercises', 'این تمرین‌ها روی if به‌عنوان عبارت، when ساده و when با شرط‌های بازه‌ای تمرکز دارند. هدف نوشتن شرط‌های خوانا، پوشش همهٔ حالت‌ها و برگرداندن مقدار از if/when بدون متغیر اضافه است. مثال‌ها شامل رتبه‌بندی نمره، تشخیص نوع ورودی و محاسبهٔ تخفیف هستند.', 
        ['نمره را به رتبهٔ A تا F نگاشت کنید.', 'با when بازه‌ای دستهٔ سنی را تعیین کنید.', 'برای مقدار null یا ناشناخته شاخهٔ else بگذارید.', 'if را به‌صورت expression برگردانید.'],
        String.raw`fun grade(score: Int): String = when {
    score >= 90 -> "A"
    score >= 80 -> "B"
    score >= 70 -> "C"
    score >= 60 -> "D"
    else -> "F"
}

fun discount(age: Int): Int = when (age) {
    in 0..12 -> 50
    in 13..17 -> 25
    in 65..120 -> 30
    else -> 0
}

fun main() {
    println(grade(85))
    println(grade(45))
    println(discount(70))
    println(discount(30))
}`,
        String.raw`B
F
30
0`,
        'در whenهای بازه‌ای ترتیب شاخه‌ها مهم است؛ شرط‌های خاص‌تر را قبل از شرط‌های کلی‌تر قرار دهید.');

    add(654, 'Kotlin Loops Exercises', 'تمرین‌های حلقه شامل for با بازه و withIndex، while، do-while و break/continue است. هدف پیاده‌سازی جمع، میانگین، جدول ضرب، شمارش معکوس و جستجو در لیست است. مراقب حلقه‌های بی‌پایان و شرط پایان باشید و خروجی را گام‌به‌گام بررسی کنید.', 
        ['اعداد فرد ۱ تا ۹ را چاپ کنید.', 'جدول ضرب ۳ را با for بسازید.', 'با while شمارش معکوس انجام دهید.', 'اولین عدد بخش‌پذیر بر ۷ را با break پیدا کنید.'],
        String.raw`fun main() {
    for (i in 1..9 step 2) {
        print(i)
        print(" ")
    }
    println()

    for (i in 1..5) {
        print(3 * i)
        print(" ")
    }
    println()

    var count = 3
    while (count > 0) {
        print(count)
        print(" ")
        count--
    }
    println()

    var n = 1
    while (n <= 100) {
        if (n % 7 == 0) {
            println("first divisible: " + n)
            break
        }
        n++
    }
}`,
        String.raw`1 3 5 7 9 
3 6 9 12 15 
3 2 1 
first divisible: 7`,
        'از for روی مجموعه‌ها مستقیم استفاده کنید و از تغییر مجموعه در حین پیمایش پرهیز نمایید؛ در صورت نیاز ابتدا کپی بگیرید.');

    add(655, 'Kotlin Arrays Exercises', 'تمرین‌های آرایه شامل ساخت، مقداردهی، پیمایش، جستجو، معکوس‌سازی و محاسبهٔ آمار است. با Array<Int> و توابعی مثل contentToString، indexOf و sum کار می‌کنید و تفاوت آرایهٔ ثابت با لیست تغییرپذیر را می‌بینید. یک تمرین کلاسیک، پیدا کردن بزرگ‌ترین و دومین بزرگ‌ترین عضو است.', 
        ['بزرگ‌ترین و کوچک‌ترین عضو آرایه را پیدا کنید.', 'آرایه را بدون تابع آماده معکوس کنید.', 'میانگین اعضا را با toDouble حساب کنید.', 'آرایه را با joinToString چاپ کنید.'],
        String.raw`fun main() {
    val numbers = intArrayOf(4, 8, 15, 16, 23, 42)
    println("sum=" + numbers.sum())
    println("max=" + numbers.max())
    println("min=" + numbers.min())
    println("avg=" + numbers.average())

    var left = 0
    var right = numbers.lastIndex
    while (left < right) {
        val temp = numbers[left]
        numbers[left] = numbers[right]
        numbers[right] = temp
        left++
        right--
    }
    println(numbers.joinToString(", "))
}`,
        String.raw`sum=108
max=42
min=4
avg=18.0
42, 23, 16, 15, 8, 4`,
        'اندازهٔ آرایه در کاتلین ثابت است؛ اگر به افزودن و حذف پویا نیاز دارید از MutableList استفاده کنید.');

    add(656, 'Kotlin Functions Exercises', 'تمرین‌های تابع شامل تعریف تابع، پارامترهای پیش‌فرض، named argument، تابع expression و برگرداندن چند مقدار با Pair یا data class است. هدف طراحی امضای روشن، کوچک نگه داشتن توابع و حذف تکرار است. همچنین overload و فراخوانی تابع سطح بالا و تابع عضو را تمرین کنید.', 
        ['تابعی بنویسید که مساحت دایره را با مقدار پیش‌فرض pi حساب کند.', 'تابعی بسازید که کمینه و بیشینهٔ لیست را برگرداند.', 'از named argument برای خوانایی فراخوانی استفاده کنید.', 'تابع کوچک را به expression body تبدیل کنید.'],
        String.raw`import kotlin.math.PI

fun circleArea(radius: Double, pi: Double = PI): Double = pi * radius * radius

fun minMax(values: List<Int>): Pair<Int, Int> {
    var min = values.first()
    var max = values.first()
    for (value in values) {
        if (value < min) min = value
        if (value > max) max = value
    }
    return min to max
}

fun main() {
    println(circleArea(radius = 2.0))
    val (min, max) = minMax(listOf(7, 2, 9, 4))
    println("min=" + min + " max=" + max)
}`,
        String.raw`12.566370614359172
min=2 max=9`,
        'تابع را وقتی کوتاه و یک‌منظوره است به expression body تبدیل کنید؛ در توابع پیچیده‌تر بدنهٔ بلوکی خواناتر است.');

    add(657, 'Kotlin Null Safety Exercises', 'تمرین‌های null safety شامل safe call، elvis، let، !! و بررسی صریح null است. هدف نوشتن زنجیره‌های امن روی دادهٔ اختیاری و جلوگیری از NullPointerException است. تمرین‌ها شامل استخراج طول نام، مقدار پیش‌فرض برای تنظیمات غایب و فیلتر کردن لیست nullableها هستند.', 
        ['طول نام nullable را با safe call و elvis برگردانید.', 'با let کاری را فقط در صورت غیرnull بودن انجام دهید.', 'لیست رشته‌های nullable را پاکسازی کنید.', 'با requireNotNull مقدار حیاتی را اعتبارسنجی کنید.'],
        String.raw`data class Profile(val name: String?, val nickname: String?)

fun displayName(profile: Profile): String =
    profile.nickname?.takeIf { it.isNotBlank() }
        ?: profile.name?.takeIf { it.isNotBlank() }
        ?: "anonymous"

fun main() {
    val profiles = listOf(
        Profile("Sara", "S"),
        Profile("Ali", null),
        Profile(null, null),
        Profile("", "  ")
    )

    profiles.forEach { println(displayName(it)) }

    val raw: List<String?> = listOf("a", null, "b", null)
    val cleaned = raw.filterNotNull()
    println(cleaned)

    val name: String? = "Kotlin"
    name?.let { println("len=" + it.length) }
}`,
        String.raw`S
Ali
anonymous
anonymous
[a, b]
len=6`,
        'از !! فقط جایی استفاده کنید که null بودن واقعاً غیرممکن است و شکست برنامه قابل قبول است؛ در غیر این صورت پیام خطای روشن‌تر یا مقدار پیش‌فرض انتخاب کنید.');

    add(658, 'Kotlin Collections Exercises', 'تمرین‌های مجموعه شامل filter، map، flatMap، groupBy، sortedBy، partition، associate و reduce است. هدف حل مسئله‌های داده‌ای با زنجیره‌های خوانا و اجتناب از حلقه‌های دستی غیرضروری است. مثال‌ها شامل تحلیل دانشجوها، دسته‌بندی محصولات و محاسبهٔ آمار هستند.', 
        ['اعداد زوج را فیلتر و مربعشان را حساب کنید.', 'نام‌ها را بر اساس حرف اول گروه‌بندی کنید.', 'لیست را به دو بخش قبول/رد با partition تقسیم کنید.', 'مجموع قیمت‌ها را با sumOf حساب کنید.'],
        String.raw`data class Student(val name: String, val score: Int)

fun main() {
    val numbers = listOf(1, 2, 3, 4, 5, 6, 7, 8)
    val evenSquares = numbers.filter { it % 2 == 0 }.map { it * it }
    println(evenSquares)

    val students = listOf(
        Student("Sara", 90),
        Student("Ali", 45),
        Student("Mina", 72),
        Student("Reza", 58)
    )

    val (passed, failed) = students.partition { it.score >= 60 }
    println("passed=" + passed.map { it.name })
    println("failed=" + failed.map { it.name })

    val byInitial = students.groupBy { it.name.first() }
    println(byInitial.keys)
}`,
        String.raw`[4, 16, 36, 64]
passed=[Sara, Mina]
failed=[Ali, Reza]
[S, A, M, R]`,
        'وقتی زنجیرهٔ مجموعه‌ای بیش از دو یا سه مرحله می‌شود یا چند بار استفاده می‌شود، آن را به تابعی با نام روشن منتقل کنید.');

    add(659, 'Kotlin OOP Exercises', 'تمرین‌های شیءگرا شامل کلاس، سازنده، property، ارث‌بری، interface و data class است. هدف مدل‌سازی اشیاء واقعی مثل حساب بانکی، کارمند و شکل‌های هندسی با encapsulation و چندریختی است. باید تصمیم بگیرید کدام رفتار باید در والد مشترک و کدام در فرزند باشد.', 
        ['کلاس BankAccount با متدهای deposit و withdraw بسازید.', 'کلاس‌های Manager و Developer را از Employee ارث ببرید.', 'برای شکل‌ها interface با متد area تعریف کنید.', 'با data class مقدارها را بدون boilerplate نگه دارید.'],
        String.raw`sealed class Shape {
    abstract fun area(): Double
}

class Rectangle(val width: Double, val height: Double) : Shape() {
    override fun area(): Double = width * height
}

class Circle(val radius: Double) : Shape() {
    override fun area(): Double = 3.14159 * radius * radius
}

class BankAccount(private var balance: Double = 0.0) {
    fun deposit(amount: Double) {
        require(amount > 0)
        balance += amount
    }

    fun withdraw(amount: Double): Boolean {
        if (amount <= 0 || amount > balance) return false
        balance -= amount
        return true
    }

    fun balance(): Double = balance
}

fun main() {
    val shapes = listOf(Rectangle(3.0, 4.0), Circle(2.0))
    shapes.forEach { println(it.area()) }

    val account = BankAccount(100.0)
    account.deposit(50.0)
    println(account.withdraw(30.0))
    println(account.balance())
}`,
        String.raw`12.0
12.56636
true
120.0`,
        'وضعیت mutable را تا حد ممکن private نگه دارید و فقط عملیات معنادار را در دسترس قرار دهید تا قوانین کلاس نقض نشوند.');

    add(660, 'Kotlin Generics Exercises', 'تمرین‌های جنریک شامل توابع جنریک، کلاس‌های جنریک، محدودیت نوع و variance است. هدف نوشتن کد قابل استفادهٔ مجدد بدون تکرار و با حفظ type safety است. مثال‌ها شامل تابع firstOrNull برای لیست هر نوع، کش جنریک و محدودیت Number برای محاسبهٔ جمع هستند.', 
        ['تابع جنریک برای برگرداندن وسط لیست بنویسید.', 'کلاس Box<T> برای نگهداری یک مقدار بسازید.', 'با <T : Comparable<T>> تابع max را پیاده کنید.', 'از تابع جنریک روی چند نوع مختلف استفاده کنید.'],
        String.raw`class Box<T>(val value: T) {
    fun get(): T = value
    fun <R> map(transform: (T) -> R): Box<R> = Box(transform(value))
}

fun <T : Comparable<T>> maxOfList(values: List<T>): T? {
    if (values.isEmpty()) return null
    var best = values.first()
    for (value in values) {
        if (value > best) best = value
    }
    return best
}

fun <T> middleOrNull(values: List<T>): T? =
    if (values.isEmpty()) null else values[values.size / 2]

fun main() {
    val box = Box(10).map { it * 2 }
    println(box.get())

    println(maxOfList(listOf(3, 9, 5)))
    println(maxOfList(listOf("apple", "pear", "orange")))
    println(maxOfList<Int>(emptyList()))
    println(middleOrNull(listOf("a", "b", "c")))
}`,
        String.raw`20
9
pear
null
b`,
        'محدودیت نوع را تا حد لازم دقیق انتخاب کنید تا API هم امن باشد و هم قابل استفاده با نوع‌های بیشتر؛ برای مصرف‌کننده از out و برای سازنده از in استفاده کنید.');

    add(661, 'Kotlin Lambda Exercises', 'تمرین‌های lambda شامل تابع‌های مرتبهٔ بالاتر، پارامتر تابعی، closure، returning function و توابع اسکوپی مثل let، run، apply و also است. هدف نوشتن کد اعلانی کوتاه و فهم تفاوت get/postfix و lambda با receiver است. تمرین‌ها شامل فیلتر سفارشی، compose و ساخت متن با buildString هستند.', 
        ['تابعی بنویسید که شرطی از نوع (Int) -> Boolean بگیرد.', 'از buildString برای ساخت متن استفاده کنید.', 'با apply پیکربندی شیء را بسازید.', 'دو تابع transformation را compose کنید.'],
        String.raw`data class Server(val host: String = "localhost", val port: Int = 80, var secure: Boolean = false)

fun <T> List<T>.filterWith(predicate: (T) -> Boolean): List<T> {
    val result = mutableListOf<T>()
    for (item in this) {
        if (predicate(item)) result.add(item)
    }
    return result
}

fun <A, B, C> compose(f: (A) -> B, g: (B) -> C): (A) -> C = { a -> g(f(a)) }

fun main() {
    val values = listOf(1, 2, 3, 4, 5).filterWith { it > 2 }
    println(values)

    val text = buildString {
        append("Hello")
        append(", ")
        append("Lambda")
    }
    println(text)

    val server = Server().apply {
        secure = true
        println("Configured " + host + ":" + port + " secure=" + secure)
    }
    println(server.secure)

    val doubleThenString = compose<Int, Int, String>({ it * 2 }, { "value=" + it })
    println(doubleThenString(21))
}`,
        String.raw`[3, 4, 5]
Hello, Lambda
Configured localhost:80 secure=true
true
value=42`,
        'از apply برای پیکربندی شیء و از also برای عوارض جانبی مثل logging استفاده کنید؛ selection مناسب خوانایی را بیشتر می‌کند.');

    add(662, 'Kotlin Extension Functions Exercises', 'تمرین‌های extension function شامل افزودن تابع به نوع‌های موجود بدون تغییر آن‌هاست: String، List، Int و حتی کلاس‌های خودتان. هدف نوشتن extensionهای کوچک با نام روشن، درک scope و پرهیز از تکرار منطق است. همچنین تفاوت extension و member و محدودیت دسترسی به اعضای private را تمرین می‌کنیم.', 
        ['تابع extension برای capitalize words روی String بنویسید.', 'extension برای List<Int> جهت محاسبهٔ میانگین بسازید.', 'extension برای String جهت masking نام کاربری بسازید.', 'extension را در یک فایل یا package جدا نگه دارید.'],
        String.raw`fun String.titleCase(): String =
    split(" ")
        .filter { it.isNotBlank() }
        .joinToString(" ") { word ->
            word.replaceFirstChar { it.uppercase() }
        }

fun String.mask(): String =
    if (length <= 2) "*" else first() + "*".repeat(length - 2) + last()

fun List<Int>.rangeText(): String =
    if (isEmpty()) "empty" else min() + ".." + max()

fun main() {
    println("hello kotlin world".titleCase())
    println("sara".mask())
    println("a".mask())
    println(listOf(4, 9, 2).rangeText())
}`,
        String.raw`Hello Kotlin World
s**a
*
2..9`,
        'extension function همان تابع استاتیک است و overriding پویا روی آن انجام نمی‌شود؛ برای چندریختی واقعی از member یا interface استفاده کنید.');

    add(663, 'Kotlin Exception Handling Exercises', 'تمرین‌های مدیریت استثنا شامل try/catch/finally، پرتاب استثنای سفارشی، use-site و تبدیل خطا به Result است. هدف مدیریت خطا در مرزهای مناسب، عدم بلعیدن خطا و ارائهٔ پیام روشن به کاربر است. مثال‌ها شامل تجزیهٔ عدد، بررسی موجودی و خواندن منبع با بستن مطمئن هستند.', 
        ['تابعی بنویسید که ورودی نامعتبر را با IllegalArgumentException رد کند.', 'استثنای سفارشی برای موجودی ناکافی تعریف کنید.', 'از Result برای برگرداندن موفقیت یا خطا استفاده کنید.', 'منابع را در finally یا use ببندید.'],
        String.raw`class InsufficientFundsException(message: String) : Exception(message)

class Wallet(private var balance: Int) {
    fun withdraw(amount: Int) {
        if (amount <= 0) {
            throw IllegalArgumentException("amount must be positive")
        }
        if (amount > balance) {
            throw InsufficientFundsException("balance is " + balance)
        }
        balance -= amount
    }
}

fun parseNumber(text: String): Result<Int> =
    text.toIntOrNull()?.let { Result.success(it) }
        ?: Result.failure(IllegalArgumentException("invalid number: " + text))

fun main() {
    val wallet = Wallet(100)
    try {
        wallet.withdraw(150)
    } catch (e: InsufficientFundsException) {
        println("error: " + e.message)
    }

    println(parseNumber("42"))
    println(parseNumber("abc").exceptionOrNull()?.message)
}`,
        String.raw`error: balance is 100
Success(42)
invalid number: abc`,
        'استثنا را فقط برای شرایط غیرمنتظره یا واقعاً استثنایی پرتاب کنید؛ برای خطاهای قابل پیش‌بینی و برگرداندنی Result یا مقدار null گاهی قرارداد روشن‌تری است.');

    add(664, 'Kotlin Coroutines Exercises', 'تمرین‌های coroutine شامل launch، async/await، withContext، supervisorScope، timeout و لغو کار است. هدف اجرای هم‌زمان وظایف، مدیریت خطا و پرهیز از block کردن thread است. یک تمرین خوب، دریافت موازی چند URL شبیه‌سازی‌شده و ترکیب نتایج با مدیریت خطای هر بخش است.', 
        ['چند وظیفه را با async موازی اجرا کنید.', 'از withContext برای جابه‌جایی dispatcher استفاده کنید.', 'با supervisorScope خطای یک فرزند را از بقیه جدا کنید.', 'از withTimeoutOrNull برای عملیات کند استفاده نمایید.'],
        String.raw`import kotlinx.coroutines.*

suspend fun fetch(id: Int, delayMs: Long): String {
    delay(delayMs)
    return "data" + id
}

suspend fun loadAll(): List<String> = supervisorScope {
    val first = async { runCatching { fetch(1, 100) }.getOrElse { "error1" } }
    val second = async { fetch(2, 200) }
    listOf(first.await(), second.await())
}

fun main() = runBlocking {
    val result = withTimeoutOrNull(1000) { loadAll() }
    println(result)

    val slow = withTimeoutOrNull(50) {
        delay(500)
        "done"
    }
    println("slow=" + slow)
}`,
        String.raw`[data1, data2]
slow=null`,
        'coroutine را در سطح برنامه یا ViewModel با scope مناسب مدیریت کنید و از GlobalScope پرهیز نمایید تا لغو و مدیریت چرخهٔ عمر درست انجام شود.');

    add(665, 'Kotlin Flow Exercises', 'تمرین‌های Flow شامل ساخت flow سرد، تبدیل‌های map/filter، جمع‌آوری با collect/toList، اپراتورهای flowOn و catch و مدیریت جریان داغ است. هدف درک اجرای تنبل و ترتیبی جریان‌ها و اعمال هم‌روندی در جای درست است. مثال‌ها شامل فیلتر اعداد، تبدیل به جریان داغ و مدیریت خطا هستند.', 
        ['یک flow از اعداد ۱ تا ۵ بسازید و زوج‌ها را برگردانید.', 'با flowOn محاسبات سنگین را روی dispatcher دیگر اجرا کنید.', 'خطای flow را با catch مدیریت کنید.', 'جریان را با take محدود کنید.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun numberFlow(): Flow<Int> = flow {
    for (i in 1..5) {
        delay(10)
        emit(i)
    }
}

fun riskyFlow(): Flow<Int> = flow {
    emit(1)
    emit(2)
    throw IllegalStateException("boom")
}

fun main() = runBlocking {
    val values = numberFlow()
        .filter { it % 2 == 0 }
        .map { it * 10 }
        .toList()
    println(values)

    val safe = riskyFlow()
        .catch { e -> emit(-1) }
        .toList()
    println(safe)

    val limited = numberFlow().take(2).toList()
    println(limited)
}`,
        String.raw`[20, 40]
[1, 2, -1]
[1, 2]`,
        'Flow برای جریان سرد و ترتیبی است؛ برای state قابل مشاهدهٔ مشترک از StateFlow و برای رویدادها از SharedFlow یا Channel استفاده کنید.');

    add(666, 'Kotlin Problem Solving', 'این درس روی روش حل مسئله تمرکز دارد: فهم صورت مسئله، نوشتن مثال‌های کوچک، شکستن مسئله به مراحل، انتخاب ساختار داده مناسب و بررسی حالت‌های مرزی. تمرین نمونه، پیداکردن اولین عدد تکراری در یک لیست است که با مجموعه (Set) در زمان خطی حل می‌شود. هدف تقویت تفکر قبل از کدنویسی است.', 
        ['ورودی و خروجی و محدودیت‌ها را قبل از کد بنویسید.', 'چند مثال کوچک شامل حالت خالی و تک‌عضوی بسازید.', 'الگوریتم را با شبه‌کد امتحان کنید.', 'با مجموعه یا نقشه از جستجوی تکراری جلوگیری کنید.'],
        String.raw`fun firstDuplicate(values: List<Int>): Int? {
    val seen = mutableSetOf<Int>()
    for (value in values) {
        if (!seen.add(value)) return value
    }
    return null
}

fun main() {
    println(firstDuplicate(listOf(1, 2, 3, 2, 1)))
    println(firstDuplicate(listOf(1, 2, 3)))
    println(firstDuplicate(emptyList()))
}`,
        String.raw`2
null
null`,
        'قبل از بهینه‌سازی، راه‌حل درست و ساده را بنویسید و پیچیدگی زمانی/حافظه را توضیح دهید؛ سپس فقط در صورت نیاز آن را بهبود دهید.');

    add(667, 'Kotlin Build the Logic', 'در تمرین‌های «ساختن منطق» باید قواعد کسب‌وکار را به شرط‌ها و توابع کوچک تبدیل کنید. مثال این درس، محاسبهٔ مبلغ نهایی سفارش با قوانین تخفیف، مالیات و هزینهٔ ارسال است. هدف تجزیهٔ قاعده‌های پیچیده به توابع خالص و قابل تست و اعتبارسنجی ورودی‌هاست تا منطق از UI جدا بماند.', 
        ['قواعد را به توابع کوچک تک‌منظوره تقسیم کنید.', 'ورودی‌های نامعتبر را در مرز رد کنید.', 'ترتیب اعمال تخفیف و مالیات را صریح مشخص کنید.', 'برای هر قاعده تست جدا بنویسید.'],
        String.raw`data class Order(val subtotal: Int, val itemCount: Int, val isMember: Boolean)

fun discount(order: Order): Int = when {
    order.subtotal >= 500 -> 20
    order.isMember -> 10
    order.itemCount >= 3 -> 5
    else -> 0
}

fun shipping(subtotalAfterDiscount: Int): Int =
    if (subtotalAfterDiscount >= 100) 0 else 10

fun total(order: Order): Int {
    require(order.subtotal >= 0) { "subtotal must be non-negative" }
    require(order.itemCount >= 0) { "itemCount must be non-negative" }
    val afterDiscount = order.subtotal * (100 - discount(order)) / 100
    val withShipping = afterDiscount + shipping(afterDiscount)
    val tax = withShipping * 9 / 100
    return withShipping + tax
}

fun main() {
    println(total(Order(600, 2, false)))
    println(total(Order(80, 3, false)))
    println(total(Order(80, 1, true)))
}`,
        String.raw`523
93
89`,
        'قواعد کسب‌وکار را در توابع خالص و قابل تست نگه دارید و مطمئن شوید UI فقط ورودی را جمع می‌کند و خروجی را نمایش می‌دهد.');

    add(668, 'Kotlin Test Cases', 'این درس دربارهٔ طراحی تست‌کیس‌های خوب است: پوشش مسیر عادی، حالت‌های مرزی، ورودی‌های نامعتبر و خطاهای مورد انتظار. برای یک تابع تقسیم باید تقسیم عادی، تقسیم بر صفر، اعداد منفی و اعشار را بررسی کنیم. تمرین شامل نوشتن جدول تست‌کیس و پیاده‌سازی چند تست با kotlin.test است.', 
        ['برای هر تابع حداقل یک تست عادی و یک تست مرزی بنویسید.', 'خطاها را با assertFailsWith بررسی کنید.', 'نام تست را به‌صورت رفتاری بنویسید.', 'تست‌ها را سریع و بدون وابستگی خارجی نگه دارید.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

fun safeDivide(a: Int, b: Int): Int {
    require(b != 0) { "division by zero" }
    return a / b
}

class SafeDivideTest {
    @Test
    fun dividesPositiveNumbers() {
        assertEquals(5, safeDivide(10, 2))
    }

    @Test
    fun handlesNegativeNumbers() {
        assertEquals(-4, safeDivide(-8, 2))
    }

    @Test
    fun truncatesRemainder() {
        assertEquals(2, safeDivide(7, 3))
    }

    @Test
    fun rejectsZeroDivisor() {
        assertFailsWith<IllegalArgumentException> {
            safeDivide(10, 0)
        }
    }
}

fun main() {
    println(safeDivide(10, 2))
}`,
        String.raw`5`,
        'قبل از نوشتن تست، فهرست حالت‌های مرزی را روی کاغذ بنویسید؛ همین کار باعث می‌شود باگ‌های پنهان قبل از انتشار پیدا شوند.');

    add(669, 'Kotlin Code Challenges', 'چالش‌های کدنویسی تمرین‌های کوتاه الگوریتمی و منطقی هستند: شمارش کاراکترها، دو جمع (Two Sum)، معکوس‌کردن کلمه‌ها و بررسی anagram. هدف تمرین ترجمهٔ راه‌حل به کاتلین idiomatic با استفاده از مجموعه‌ها، نقشه‌ها و توابع استاندارد است. در این درس دو چالش نمونه را حل و خروجی آن‌ها را بررسی می‌کنیم.', 
        ['برای جستجوی سریع از Map یا Set استفاده کنید.', 'پیچیدگی زمانی راه‌حل را تحلیل کنید.', 'حالت‌های مرزی مثل لیست خالی را فراموش نکنید.', 'از توابع استاندارد برای خوانایی بیشتر بهره ببرید.'],
        String.raw`fun twoSum(numbers: IntArray, target: Int): Pair<Int, Int>? {
    val seen = mutableMapOf<Int, Int>()
    for (index in numbers.indices) {
        val needed = target - numbers[index]
        val other = seen[needed]
        if (other != null) return other to index
        seen[numbers[index]] = index
    }
    return null
}

fun isAnagram(a: String, b: String): Boolean {
    fun normalize(text: String) = text.lowercase().filter { it.isLetter() }.toCharArray().sorted()
    return normalize(a) == normalize(b)
}

fun main() {
    println(twoSum(intArrayOf(2, 7, 11, 15), 9))
    println(isAnagram("Listen", "Silent"))
    println(isAnagram("Kotlin", "Java"))
}`,
        String.raw`(0, 1)
true
false`,
        'پس از رسیدن به راه‌حل درست، آن را با توابع استاندارد کاتلین ساده کنید اما خوانایی را قربانی کوتاه‌نویسی نکنید.');

    add(670, 'Kotlin Practice Problems', 'این درس مجموعه‌ای از مسائل تمرینی متنوع است: شمارش مصوت‌ها، پیدا کردن کلمات تکراری، محاسبهٔ فاکتوریل، سری فیبوناچی و بررسی عدد اول. هدف تمرین تطبیق مسئله با ابزار مناسب است: حلقه، بازگشت، مجموعه یا تابع استاندارد. برای هر مسئله ابتدا خروجی را دستی حساب کنید سپس کد را بنویسید.', 
        ['فاکتوریل را هم با حلقه و هم با بازگشت بنویسید.', 'فیبوناچی را با دو متغیر کمکی حساب کنید.', 'عدد اول را با آزمون تقسیم تا جذر بررسی کنید.', 'مصوت‌ها را با شمارش مجموعه‌ای از کاراکترها بشمارید.'],
        String.raw`fun factorial(n: Int): Long {
    var result = 1L
    for (i in 2..n) result *= i
    return result
}

fun isPrime(n: Int): Boolean {
    if (n < 2) return false
    var i = 2
    while (i * i <= n) {
        if (n % i == 0) return false
        i++
    }
    return true
}

fun vowelCount(text: String): Int {
    val vowels = setOf('a', 'e', 'i', 'o', 'u')
    return text.lowercase().count { it in vowels }
}

fun main() {
    println(factorial(5))
    println(isPrime(29))
    println(isPrime(1))
    println(vowelCount("Kotlin is fun"))
}`,
        String.raw`120
true
false
4`,
        'هر مسئله را با حالت‌های کوچک و معروف تست کنید؛ مثلاً fibonacci(0) و fibonacci(1) را همیشه بررسی نمایید.');

    add(671, 'Kotlin Koans', 'Kotlin Koans مجموعه تمرین‌های تعاملی رسمی برای یادگیری زبان کاتلین است که مفاهیم را از نحو پایه تا lambda، مجموعه‌ها، propertyها و چندریختی تمرین می‌دهد. هر تمرین شامل کد ناقص و تست‌هایی است که باید سبز شوند. کار با Koans معمولاً از طریق IDE یا مرورگر و مخزن رسمی Kotlin انجام می‌شود و برای تثبیت مفاهیم بسیار مؤثر است.', 
        ['Koans را به‌صورت ترتیب‌دار و بدون پریدن از مبانی انجام دهید.', 'برای هر تمرین ابتدا چند راه‌حل بسازید سپس idiomaticترین را انتخاب کنید.', 'تست‌های تمرین را کامل بخوانید تا انتظار دقیق را بفهمید.', 'راه‌حل‌های خود را با استفاده از standard library کوتاه‌تر کنید.'],
        String.raw`// Koans example style: fill in the blanks until tests pass
fun joinOptions(options: Collection<String>) =
    options.joinToString(", ", "[", "]")

fun main() {
    println(joinOptions(listOf("a", "b", "c")))
    println("Koans practice: make failing tests pass")
}`,
        String.raw`[a, b, c]
Koans practice: make failing tests pass`,
        'Koans را با سرعت پایین و دقت انجام دهید؛ هدف رد کردن تست‌ها نیست، یادگیری الگوهای idiomatic کاتلین است.');

    add(672, 'Kotlin Quiz', 'کوئیز کاتلین برای سنجش درک مفاهیم پایه و میانی است: تفاوت val/var، null safety، تفاوت List و MutableList، رفتار data class، معنی expression و statement، نحوهٔ اجرای coroutineها و تفاوت == با ===. این درس چند پرسش نمونه با پاسخ و توضیح کوتاه را مرور می‌کند تا آمادگی خود را بسنجید.', 
        ['val مرجع را تغییرناپذیر می‌کند اما شیء داخل آن می‌تواند تغییرپذیر باشد.', '== برابری ساختاری و === برابری مرجع را می‌سنجد.', 'listOf فهرست فقط‌خواندنی و mutableListOf تغییرپذیر می‌سازد.', 'data class به‌طور خودکار equals، hashCode، toString و copy را می‌سازد.', 'coroutine با runBlocking در main یا scope مناسب اجرا می‌شود.'],
        String.raw`data class Point(val x: Int, val y: Int)

fun main() {
    val a = Point(1, 2)
    val b = Point(1, 2)
    println(a == b)
    println(a === b)

    val list = mutableListOf(1, 2)
    list.add(3)
    println(list)

    val readOnly: List<Int> = list
    println(readOnly == list)

    val check: String? = null
    println(check ?: "none")
}`,
        String.raw`true
false
[1, 2, 3]
true
none`,
        'پس از هر کوئیز، بخش‌هایی را که اشتباه پاسخ دادید در یک فهرست یادداشت کنید و همان مباحث را با کدنویسی دستی مرور نمایید.');

    add(673, 'Kotlin Examples', 'این درس مجموعه‌ای از مثال‌های کوتاه و کاربردی کاتلین است که چند مفهوم را کنار هم نشان می‌دهد: lambda، مجموعه‌ها، data class، when، extension و هم‌روندی ساده. هدف این است که با دیدن کد نهایی، الگوهای کسب‌شده را در کنار هم ببینید و بتوانید آن‌ها را در مسائل جدید ترکیب کنید. هر مثال را تغییر دهید و خروجی را پیش‌بینی کنید.', 
        ['الگوهای کوچک را در قالب توابع مستقل بنویسید.', 'برای هر مثال ورودی و خروجی را مشخص کنید.', 'کد را با تغییر داده تست کنید تا رفتار را بفهمید.', 'از تکرار الگوها در پروژه‌های واقعی پرهیز کنید.'],
        String.raw`data class Employee(val name: String, val department: String, val salary: Int)

fun main() {
    val employees = listOf(
        Employee("Sara", "Engineering", 120),
        Employee("Ali", "Engineering", 100),
        Employee("Mina", "Design", 90),
        Employee("Reza", "Sales", 80)
    )

    val highestPaid = employees.maxByOrNull { it.salary }
    println("Top: " + highestPaid?.name)

    val averageByDept = employees
        .groupBy { it.department }
        .mapValues { (_, list) -> list.map { it.salary }.average() }
    println(averageByDept)

    val bonus = employees
        .filter { it.department == "Engineering" }
        .map { it.name to it.salary * 110 / 100 }
    println(bonus)
}`,
        String.raw`Top: Sara
{Engineering=110.0, Design=90.0, Sales=80.0}
[(Sara, 132), (Ali, 110)]`,
        'با تغییر مثال‌ها و اضافه کردن شرط‌های جدید تمرین کنید؛ یادگیری کاتلین با نوشتن و اجرای مداوم کد تثبیت می‌شود.');
})();
