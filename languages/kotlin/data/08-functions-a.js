(function () {
    const add = kotlinGroup('Kotlin Functions');

    add(142, 'Kotlin Functions', 'تابع بلوکی از کد نام‌دار است که برای انجام یک کار مشخص تعریف می‌شود و می‌تواند پارامتر بگیرد و مقدار برگرداند. توابع واحد اصلی ساخت برنامه در کاتلین هستند و در سطح فایل، کلاس یا به‌صورت محلی تعریف می‌شوند.',
        ['تعریف تابع با کلمهٔ fun شروع می‌شود.', 'تابع می‌تواند صفر یا چند پارامتر داشته باشد.', 'فراخوانی تابع با نوشتن نام و آرگومان‌ها انجام می‌شود.'],
        String.raw`fun greet(name: String) {
    println("Hello, " + name)
}

fun main() {
    greet("Sara")
    greet("Ali")
}`,
        String.raw`Hello, Sara
Hello, Ali`,
        'هر تابع را طوری بنویسید که یک کار مشخص و قابل توضیح انجام دهد.');

    add(143, 'Function Declaration', 'اعلان تابع شامل کلمهٔ fun، نام تابع، فهرست پارامترها، نوع بازگشتی اختیاری و بدنه است. بدنه در آکولاد قرار می‌گیرد و نوع بازگشتی با دو نقطه پس از پارامترها نوشته می‌شود.',
        ['الگوی اعلان: fun name(param: Type): ReturnType { ... }', 'اگر نوع بازگشتی حذف شود، Unit فرض می‌شود.', 'پارامترها در فهرست با کاما از هم جدا می‌شوند.'],
        String.raw`fun add(a: Int, b: Int): Int {
    return a + b
}

fun main() {
    println(add(4, 6))
}`,
        String.raw`10`,
        'در کاتلین پارامترها باید نوع داشته باشند، اما نوع بازگشتی در صورت استنتاج قابل حذف است.');

    add(144, 'Function Calls', 'فراخوانی تابع یعنی اجرای بدنهٔ آن با ارسال آرگومان‌ها. کاتلین از فراخوانی با آرگومان‌های موضعی، نام‌دار و مقدار پیش‌فرض پشتیبانی می‌کند.',
        ['نام تابع و پرانتز برای فراخوانی کافی است.', 'آرگومان‌ها باید با پارامترها از نظر تعداد و نوع سازگار باشند.', 'نتیجهٔ تابع را می‌توان ذخیره یا مستقیماً استفاده کرد.'],
        String.raw`fun square(n: Int): Int = n * n

fun main() {
    val result = square(5)
    println(result)
    println(square(3) + square(4))
}`,
        String.raw`25
25`,
        'می‌توان نتیجهٔ تابع را به‌عنوان آرگومان تابع دیگر یا داخل قالب رشته استفاده کرد.');

    add(145, 'Function Parameters', 'پارامترها متغیرهای ورودی تابع هستند که در زمان اعلان تعریف می‌شوند. در کاتلین پارامترها تغییرناپذیرند و نمی‌توان مقدار آن‌ها را داخل تابع تغییر داد.',
        ['نوع هر پارامتر پس از نام و با : مشخص می‌شود.', 'پارامترها می‌توانند مقدار پیش‌فرض داشته باشند.', 'پارامترها به‌صورت val عمل می‌کنند و قابل انتساب مجدد نیستند.'],
        String.raw`fun printSum(a: Int, b: Int) {
    val sum = a + b
    println("Sum: $sum")
}

fun main() {
    printSum(10, 20)
    printSum(5, 7)
}`,
        String.raw`Sum: 30
Sum: 12`,
        'برای تغییر مقدار ورودی داخل تابع، آن را در متغیر محلی جدید کپی کنید.');

    add(146, 'Return Types', 'نوع بازگشتی مشخص می‌کند تابع چه نوع مقداری برمی‌گرداند. اگر تابع مقداری برنمی‌گرداند، نوع Unit است و نوشتن آن اختیاری است.',
        ['نوع بازگشتی بعد از پرانتز پارامترها و با : نوشته می‌شود.', 'برای تابع‌های Unit می‌توان نوع را حذف کرد.', 'نوع بازگشتی باید با مقدار return هماهنگ باشد.'],
        String.raw`fun isPositive(number: Int): Boolean {
    return number > 0
}

fun printMessage(message: String): Unit {
    println(message)
}

fun main() {
    println(isPositive(3))
    printMessage("Hello")
}`,
        String.raw`true
Hello`,
        'برای توابعی که نتیجه برمی‌گردانند، نوع بازگشتی را صریح بنویسید تا API روشن باشد.');

    add(147, 'Return Values', 'تابع با دستور return مقدار نتیجه را به فراخواننده برمی‌گرداند. این مقدار می‌تواند محاسبه، یک شیء یا نتیجهٔ تابع دیگر باشد و از نوع اعلام‌شدهٔ تابع پیروی کند.',
        ['return اجرای تابع را در همان نقطه پایان می‌دهد.', 'تابع می‌تواند در مسیرهای مختلف مقادیر مختلف برگرداند.', 'در تابع‌های تک‌عبارتی return ضمنی است.'],
        String.raw`fun absolute(value: Int): Int {
    if (value < 0) {
        return -value
    }
    return value
}

fun main() {
    println(absolute(-7))
    println(absolute(4))
}`,
        String.raw`7
4`,
        'اگر تابعی در برخی حالت‌ها نتیجه‌ای ندارد، نوع بازگشتی nullable یا نوع Result را در نظر بگیرید.');

    add(148, 'Single-Expression Functions', 'تابع تک‌عبارتی تابعی است که بدنهٔ آن فقط یک عبارت دارد و می‌توان آن را بدون آکولاد و با = نوشت. این شکل کد را کوتاه‌تر و خواناتر می‌کند.',
        ['الگوی آن fun name(params) = expression است.', 'نوع بازگشتی از عبارت استنتاج می‌شود.', 'برای عبارت‌های چندخطی نیز می‌توان از این قالب استفاده کرد.'],
        String.raw`fun double(n: Int) = n * 2
fun greet(name: String) = "Hello, $name"
fun isEven(n: Int): Boolean = n % 2 == 0

fun main() {
    println(double(6))
    println(greet("Sara"))
    println(isEven(10))
}`,
        String.raw`12
Hello, Sara
true`,
        'در تابع‌های تک‌عبارتی اگر عبارت طولانی شد، آن را به چند خط شکسته یا تابع معمولی بنویسید.');

    add(149, 'Unit-Returning Functions', 'تابعی که مقدار معناداری برنمی‌گرداند نوع Unit دارد. این نوع معادل void است و در کاتلین یک نوع واقعی با یک نمونهٔ یگانه است.',
        ['نوع Unit پیش‌فرض توابع بدون نوع بازگشتی است.', 'می‌توان Unit را به‌صورت صریح نوشت یا حذف کرد.', 'تابع Unit در انتها مقدار Unit برمی‌گرداند.'],
        String.raw`fun log(message: String) {
    println("[LOG] $message")
}

fun noop(): Unit = Unit

fun main() {
    log("Started")
    noop()
    println("Done")
}`,
        String.raw`[LOG] Started
Done`,
        'برای توابعی که فقط عارضهٔ جانبی دارند، نوع Unit را معمولاً نمی‌نویسند.');

    add(150, 'Default Arguments', 'آرگومان‌های پیش‌فرض به پارامترها اجازه می‌دهند مقداری داشته باشند که اگر فراخواننده مقداری ندهد استفاده شود. این ویژگی نیاز به بارگذاری بیش‌ازحد توابع را کاهش می‌دهد.',
        ['مقدار پیش‌فرض با = بعد از نام پارامتر نوشته می‌شود.', 'می‌توان فقط برخی پارامترها را مقدار داد و بقیه را پیش‌فرض گذاشت.', 'پارامترهای بدون پیش‌فرض باید قبل از پارامترهای دارای پیش‌فرض باشند یا با نام پاس شوند.'],
        String.raw`fun greet(name: String, prefix: String = "Hello", punctuation: String = "!") {
    println("$prefix, $name$punctuation")
}

fun main() {
    greet("Sara")
    greet("Ali", "Hi")
    greet("Reza", punctuation = ".")
}`,
        String.raw`Hello, Sara!
Hi, Ali!
Hello, Reza.`,
        'مقادیر پیش‌فرض را ثابت و بدون عوارض جانبی نگه دارید تا رفتار تابع قابل پیش‌بینی باشد.');

    add(151, 'Named Arguments', 'آرگومان‌های نام‌دار به شما اجازه می‌دهند مقدار هر پارامتر را با نام آن پاس دهید. این کار ترتیب پارامترها را در فراخوانی بی‌اهمیت می‌کند و خوانایی را بالا می‌برد.',
        ['نوشتار آن name = value در محل فراخوانی است.', 'می‌توان آرگومان‌های نام‌دار را با آرگومان‌های موضعی ترکیب کرد، اما موضعی‌ها باید اول باشند.', 'برای پارامترهای Boolean و مقدارهای تکراری بسیار مفید است.'],
        String.raw`fun createUser(name: String, age: Int, isAdmin: Boolean = false) {
    println("$name, $age, admin=$isAdmin")
}

fun main() {
    createUser(name = "Sara", age = 25)
    createUser(age = 40, name = "Ali", isAdmin = true)
}`,
        String.raw`Sara, 25, admin=false
Ali, 40, admin=true`,
        'هنگام پاس دادن چند آرگومان Boolean یا عددی شبیه هم، از آرگومان نام‌دار استفاده کنید.');

    add(152, 'Variable Number of Arguments', 'گاهی تعداد آرگومان‌های یک تابع از قبل مشخص نیست. کاتلین با کلیدواژهٔ vararg این امکان را می‌دهد و آرگومان‌ها در یک آرایه جمع می‌شوند.',
        ['پارامتر vararg مقادیر بی‌شماری از یک نوع را می‌گیرد.', 'داخل تابع، vararg به‌صورت Array<T> در دسترس است.', 'فقط یک پارامتر vararg در هر تابع مجاز است.'],
        String.raw`fun total(vararg numbers: Int): Int {
    var sum = 0
    for (n in numbers) {
        sum += n
    }
    return sum
}

fun main() {
    println(total(1, 2, 3))
    println(total(10, 20))
}`,
        String.raw`6
30`,
        'اگر از قبل آرایه یا لیستی دارید، با عملگر * آن را به‌عنوان vararg گسترش دهید.');

    add(153, 'Vararg Parameters', 'پارامتر vararg می‌تواند همراه با پارامترهای دیگر بیاید و در صورت نیاز با named argument مشخص شود. همچنین می‌توان آرایهٔ موجود را با spread operator به تابع فرستاد.',
        ['پارامترهای بعد از vararg باید نام‌دار پاس شوند یا از انتها بیایند.', 'nested array با spread * باز می‌شود.', 'vararg برای توابع ساخت لیست و قالب‌بندی مفید است.'],
        String.raw`fun format(separator: String, vararg items: String): String {
    return items.joinToString(separator)
}

fun main() {
    println(format("-", "a", "b", "c"))
    val parts = arrayOf("one", "two")
    println(format(", ", *parts, "three"))
}`,
        String.raw`a-b-c
one, two, three`,
        'اگر پارامترهای دیگری بعد از vararg قرار می‌گیرند، فراخوانی را با نام آن‌ها انجام دهید.');

    add(154, 'Function Overloading', 'بارگذاری بیش‌ازحد یا overloading یعنی چند تابع با یک نام ولی امضای متفاوت تعریف کنیم. کاتلین بر اساس تعداد و نوع آرگومان‌ها تابع مناسب را انتخاب می‌کند.',
        ['امضای تابع شامل نام، پارامترها و نوع آن‌هاست.', 'نوع بازگشتی به‌تنهایی برای تشخیص overload کافی نیست.', 'مقدار پیش‌فرض و vararg می‌توانند باعث ابهام در overload شوند.'],
        String.raw`fun area(width: Int, height: Int): Int = width * height
fun area(size: Int): Int = size * size

fun main() {
    println(area(3, 4))
    println(area(5))
}`,
        String.raw`12
25`,
        'اگر overloadها فقط در نوع بازگشتی متفاوت باشند، کامپایلر خطا می‌دهد.');

    add(155, 'Local Functions', 'تابع محلی تابعی است که داخل تابع دیگر تعریف می‌شود. این تابع به متغیرهای محلی تابع بیرونی دسترسی دارد و برای تقسیم منطق به بخش‌های کوچک‌تر مفید است.',
        ['تابع محلی فقط داخل تابع میزبان قابل استفاده است.', 'به متغیرهای محلی و پارامترهای تابع بیرونی دسترسی دارد.', 'می‌تواند نوع بازگشتی و پارامترهای خود را داشته باشد.'],
        String.raw`fun printReport(numbers: List<Int>) {
    fun total() = numbers.sum()
    fun average() = total().toDouble() / numbers.size
    println("Total: " + total())
    println("Average: " + average())
}

fun main() {
    printReport(listOf(10, 20, 30))
}`,
        String.raw`Total: 60
Average: 20.0`,
        'برای کدهای خیلی کوتاه تابع محلی می‌تواند جایگزین لامبدا یا کلاس کوچک باشد.');

    add(156, 'Top-Level Functions', 'توابع سطح بالا بیرون از هر کلاس تعریف می‌شوند و در کاتلین کاملاً رایج هستند. این توابع به‌صورت عضو استاتیک فایل کلاس تولیدشده در جاوا کامپایل می‌شوند.',
        ['توابع سطح بالا در هر فایلی قابل تعریف هستند.', 'از فایل‌های دیگر با import قابل استفاده‌اند.', 'در جاوا به شکل متد استاتیک کلاس FileKt دیده می‌شوند.'],
        String.raw`// File: MathUtils.kt
package utils

fun factorial(n: Int): Int {
    if (n <= 1) return 1
    return n * factorial(n - 1)
}

fun main() {
    println(factorial(5))
}`,
        String.raw`120`,
        'برای توابع کمکی بی‌حالت، تابع سطح بالا ساده‌تر از کلاس استاتیک است.');

    add(157, 'Member Functions', 'تابع عضو تابعی است که داخل کلاس یا شیء تعریف می‌شود و به ویژگی‌ها و سایر اعضای آن دسترسی دارد. این توابع رفتار شیء را توصیف می‌کنند.',
        ['تابع عضو می‌تواند به this و ویژگی‌های کلاس دسترسی داشته باشد.', 'با نام تابع یا نقطه روی نمونه صدا زده می‌شود.', 'می‌تواند مخفی، محافظت‌شده یا عمومی باشد.'],
        String.raw`class Counter {
    private var value = 0

    fun increment() {
        value++
    }

    fun current(): Int = value
}

fun main() {
    val counter = Counter()
    counter.increment()
    counter.increment()
    println(counter.current())
}`,
        String.raw`2`,
        'تابع عضو را زمانی به کار ببرید که به وضعیت شیء نیاز دارد؛ در غیر این صورت تابع سطح بالا ساده‌تر است.');

    add(158, 'Extension Functions', 'تابع توسعه به شما امکان می‌دهد بدون تغییر کلاس اصلی و بدون ارث‌بری، تابع جدیدی به یک نوع موجود اضافه کنید. نوع گیرنده با نام تابع و یک نقطه مشخص می‌شود.',
        ['در تابع توسعه، این به شیء فراخوانی‌شده اشاره دارد.', 'تابع توسعه به فیلدهای private کلاس دسترسی ندارد.', 'تابع عضو کلاس اولویت بیشتری از تابع توسعه دارد.'],
        String.raw`fun String.lastChar(): Char = this[length - 1]
fun Int.isEven(): Boolean = this % 2 == 0

fun main() {
    println("Kotlin".lastChar())
    println(8.isEven())
}`,
        String.raw`n
true`,
        'توابع توسعه را در فایل‌ها یا بسته‌های مرتبط با نوع قرار دهید تا پیدا کردن آن‌ها آسان باشد.');

    add(159, 'Extension Properties', 'ویژگی توسعه مانند تابع توسعه به نوع موجود ویژگی اضافه می‌کند، اما نمی‌تواند فیلد پشتیبان (backing field) داشته باشد و باید getter (و در صورت نیاز setter) آن صریحاً نوشته شود.',
        ['ویژگی توسعه با val یا var روی نوع گیرنده تعریف می‌شود.', 'بدون backing field است و مقدار را از طریق getter محاسبه می‌کند.', 'برای var می‌توان setter نیز تعریف کرد، اما امکان ذخیرهٔ مستقیم وجود ندارد.'],
        String.raw`val String.lastChar: Char
    get() = this[length - 1]

var StringBuilder.lastChar: Char
    get() = this[length - 1]
    set(value) {
        this.setCharAt(length - 1, value)
    }

fun main() {
    println("Kotlin".lastChar)
    val sb = StringBuilder("Hi")
    sb.lastChar = '!'
    println(sb)
}`,
        String.raw`n
H!`,
        'ویژگی توسعه نمی‌تواند مقدار را در خود نگه دارد؛ اگر به ذخیره‌سازی نیاز دارید از نقشه یا کلاس wrapper استفاده کنید.');
})();
