(function () {
    const add = kotlinGroup('Kotlin Variables and Constants');

    add(35, 'Kotlin Variables', 'متغیر ظرفی برای نگه‌داری مقدار در حافظه است که در کاتلین با val یا var تعریف می‌شود. val مقدار فقط‌خواندنی و var مقدار قابل تغییر ایجاد می‌کند.',
        ['هر متغیر نام، نوع و مقدار دارد و نوع می‌تواند استنتاج شود.', 'از val برای مقادیری که تغییر نمی‌کنند و از var برای مقادیر متغیر استفاده کنید.', 'متغیرها باید قبل از استفاده مقداردهی شوند.'],
        String.raw`fun main() {
    val city = "Tehran"
    var temperature = 22
    temperature = 25
    println(city)
    println(temperature)
}`,
        String.raw`Tehran
25`,
        'پیش‌فرض را val بگذارید و فقط در صورت نیاز واقعی به تغییر، var انتخاب کنید.');

    add(36, 'Var Keyword', 'کلمهٔ کلیدی var متغیری می‌سازد که مقدار آن در طول اجرای برنامه قابل تغییر است. نوع متغیر var ثابت می‌ماند، اما می‌توان مقدار جدیدی از همان نوع به آن داد.',
        ['var را می‌توان دوباره مقداردهی کرد.', 'نوع متغیر پس از تعریف تغییر نمی‌کند.', 'برای شمارنده‌ها و وضعیت‌های متغیر از var استفاده می‌شود.'],
        String.raw`fun main() {
    var score = 10
    score = 20
    score += 5
    println(score)
}`,
        String.raw`25`,
        'اگر مقدار متغیر تغییر نمی‌کند، به‌جای var از val استفاده کنید.');

    add(37, 'Val Keyword', 'کلمهٔ کلیدی val یک متغیر فقط‌خواندنی تعریف می‌کند که پس از مقداردهی اولیه دیگر نمی‌تواند دوباره مقدار بگیرد. این مفهوم شبیه final در جاواست، اما val یک متغیر است نه ثابت کامپایل‌زمانی.',
        ['مقدار val فقط یک بار در زمان تعریف یا مقداردهی اولیه تعیین می‌شود.', 'شیء داخل val می‌تواند در صورت mutable بودن تغییر کند.', 'val می‌تواند مقدار خود را از یک محاسبه بگیرد.'],
        String.raw`fun main() {
    val pi = 3.14
    val radius = 2
    val area = pi * radius * radius
    println(area)
}`,
        String.raw`12.56`,
        'val در کاتلین شبیه final جاواست و مانع تغییر ناخواستهٔ مقدار می‌شود.');

    add(38, 'Const Val', 'کلمهٔ const برای تعریف ثابت‌های کامپایل‌زمانی به کار می‌رود و فقط با val در سطح فایل، object یا companion object و با نوع پایه یا String مجاز است. مقدار const val باید در زمان کامپایل مشخص باشد.',
        ['const val باید در سطح فایل، object یا companion object تعریف شود.', 'فقط انواع پایه و String برای const val مجاز هستند.', 'مقدار const val می‌تواند در annotationها استفاده شود.'],
        String.raw`const val APP_NAME = "LearnKotlin"
const val MAX_USERS = 100

fun main() {
    println(APP_NAME)
    println(MAX_USERS)
}`,
        String.raw`LearnKotlin
100`,
        'برای مقدارهایی که در زمان اجرا محاسبه می‌شوند از val معمولی استفاده کنید، نه const val.');

    add(39, 'Variable Declaration', 'اعلان متغیر یعنی مشخص کردن نام و نوع آن برای کامپایلر. در کاتلین اعلان با val یا var شروع می‌شود و نوع در صورت نیاز بعد از نام و با دو نقطه نوشته می‌شود.',
        ['الگوی اعلان: val یا var سپس نام، سپس نوع اختیاری و سپس مقدار.', 'در اعلان بدون مقدار، نوع باید مشخص باشد.', 'اعلان متغیرها می‌تواند در سطح فایل یا داخل تابع باشد.'],
        String.raw`fun main() {
    val name: String
    name = "Ali"
    var count: Int = 0
    count = count + 1
    println(name)
    println(count)
}`,
        String.raw`Ali
1`,
        'اگر مقدار اولیه را بعداً تعیین می‌کنید، حتماً نوع را مشخص کنید.');

    add(40, 'Variable Initialization', 'مقداردهی اولیه یعنی دادن اولین مقدار به متغیر. در کاتلین متغیرهای محلی باید قبل از خوانده شدن مقداردهی شوند وگرنه کامپایلر خطا می‌دهد.',
        ['val باید دقیقاً یک بار مقداردهی شود.', 'var می‌تواند بارها مقدار جدید بگیرد.', 'متغیر محلی بدون مقدار اولیه تا زمان مقداردهی قابل استفاده نیست.'],
        String.raw`fun main() {
    val message: String
    if (true) {
        message = "Initialized"
    } else {
        message = "Also initialized"
    }
    println(message)
}`,
        String.raw`Initialized`,
        'کامپایلر کاتلین هوشمند است و بررسی می‌کند که متغیر در همهٔ مسیرها مقدار گرفته باشد.');

    add(41, 'Multiple Variable Declarations', 'در کاتلین می‌توان چند متغیر را با یکدیگر و با استفاده از destructuring تعریف کرد. برای جدا کردن مقادیر از Pair، Triple یا کلاس‌های داده از اعلان تجزیه‌ای استفاده می‌شود.',
        ['می‌توان چند متغیر را در خطوط جداگانه یا با destructuring تعریف کرد.', 'برای جابه‌جایی دو مقدار از تکنیک swap استفاده می‌شود.', 'کاتلین اعلان هم‌زمان چند متغیر با یک نوع را به شکل زبان‌های دیگر ندارد، اما destructuring این کار را انجام می‌دهد.'],
        String.raw`fun main() {
    val (name, age) = Pair("Sara", 25)
    var a = 1
    var b = 2
    val temp = a
    a = b
    b = temp
    println(name + " " + age)
    println(a.toString() + ", " + b)
}`,
        String.raw`Sara 25
2, 1`,
        'برای جابه‌جایی دو مقدار می‌توان از a = b.also { b = a } نیز استفاده کرد.');

    add(42, 'Type Inference', 'استنتاج نوع یعنی کامپایلر نوع متغیر را از مقدار اولیهٔ آن تشخیص می‌دهد. به همین دلیل در بیشتر مواقع نیازی به نوشتن صریح نوع نیست.',
        ['val count = 10 نوع Int را استنتاج می‌کند.', 'val price = 12.5 نوع Double را استنتاج می‌کند.', 'نوع استنتاج‌شده ثابت است و بعداً تغییر نمی‌کند.'],
        String.raw`fun main() {
    val count = 10
    val price = 12.5
    val active = true
    val title = "Kotlin"
    println(count)
    println(price)
    println(active)
    println(title)
}`,
        String.raw`10
12.5
true
Kotlin`,
        'استنتاج نوع کد را کوتاه می‌کند، اما در APIهای عمومی نوشتن نوع گاهی خوانایی را بیشتر می‌کند.');

    add(43, 'Explicit Type Declaration', 'در اعلان صریح، نوع متغیر را خودمان پس از نام و با دو نقطه مشخص می‌کنیم. این کار وقتی مفید است که مقدار اولیه نداریم یا می‌خواهیم نوع مشخصی مثل Long یا Float را تحمیل کنیم.',
        ['نوشتار صریح: val name: String = "Ali".', 'برای عدد اعشاری Float باید پسوند f بگذاریم.', 'نوع صریح هنگام تعریف متغیر بدون مقدار الزامی است.'],
        String.raw`fun main() {
    val name: String = "Ali"
    val age: Int = 30
    val rate: Double = 2.5
    val discount: Float = 1.5f
    println("$name $age $rate $discount")
}`,
        String.raw`Ali 30 2.5 1.5`,
        'نوع صریح را جایی به کار ببرید که استنتاج نوع گمراه‌کننده یا ناکافی باشد.');

    add(44, 'Variable Scope', 'دامنهٔ متغیر یا scope محدوده‌ای است که متغیر در آن قابل دسترسی است. متغیرهای محلی در بلوک تعریف خود و بلوک‌های داخلی‌تر در دسترس‌اند و بیرون از آن دیده نمی‌شوند.',
        ['متغیر تعریف‌شده داخل تابع در همان تابع معتبر است.', 'متغیر داخل if یا for فقط در همان بلوک قابل استفاده است.', 'متغیر سطح فایل در سراسر فایل قابل دسترسی است.'],
        String.raw`val appName = "Demo"

fun main() {
    val local = 10
    if (local > 5) {
        val inside = 20
        println(appName)
        println(local + inside)
    }
}`,
        String.raw`Demo
30`,
        'متغیرها را در نزدیک‌ترین بلوک ممکن تعریف کنید تا دامنهٔ آن‌ها کوچک و کنترل‌پذیر بماند.');

    add(45, 'Top-Level Variables', 'متغیر سطح بالا بیرون از هر کلاس یا تابع تعریف می‌شود و در سراسر فایل و در صورت عمومی بودن از فایل‌های دیگر قابل دسترسی است. این ویژگی در کاتلین برخلاف جاوا مجاز است.',
        ['متغیر سطح بالا در بستهٔ فایل قرار می‌گیرد.', 'val سطح بالا مانند فیلد استاتیک رفتار می‌کند.', 'برای ثابت‌های واقعاً ثابت از const val استفاده کنید.'],
        String.raw`val appVersion = "1.0"
const val MAX_ITEMS = 50

fun main() {
    println(appVersion)
    println(MAX_ITEMS)
}`,
        String.raw`1.0
50`,
        'از متغیرهای سطح بالای زیاد پرهیز کنید؛ وضعیت سراسری برنامه را پیچیده می‌کند.');

    add(46, 'Local Variables', 'متغیر محلی داخل تابع یا بلوک تعریف می‌شود و فقط در همان محدوده معتبر است. این متغیرها پس از پایان اجرای تابع از بین می‌روند.',
        ['متغیر محلی فقط در تابع خود قابل دسترسی است.', 'هر فراخوانی تابع نسخهٔ تازه‌ای از متغیرهای محلی می‌سازد.', 'پارامترهای تابع نیز نوعی متغیر محلی هستند.'],
        String.raw`fun greet(name: String) {
    val prefix = "Hello, "
    println(prefix + name)
}

fun main() {
    greet("Sara")
    greet("Ali")
}`,
        String.raw`Hello, Sara
Hello, Ali`,
        'اگر مقدار محاسبه‌شده فقط در یک تابع استفاده می‌شود، آن را محلی نگه دارید.');

    add(47, 'Variable Naming', 'نام‌گذاری متغیرها باید معنادار و مطابق سبک کاتلین باشد. متغیرها و توابع با camelCase، کلاس‌ها با PascalCase و ثابت‌های کامپایل‌زمانی با UPPER_SNAKE_CASE نام‌گذاری می‌شوند.',
        ['نام متغیر با حرف کوچک شروع می‌شود و کلمات بعدی با حرف بزرگ جدا می‌شوند.', 'نام‌های کوتاه و مبهم مانند x یا temp را فقط در محدوده‌های کوتاه به کار ببرید.', 'نام‌ها نباید با کلیدواژه‌های کاتلین یکی باشند.'],
        String.raw`const val MAX_RETRY = 3

fun main() {
    val userName = "Sara"
    val loginAttempts = 2
    println(userName + " " + loginAttempts + " " + MAX_RETRY)
}`,
        String.raw`Sara 2 3`,
        'نام خوب توضیح می‌دهد که متغیر چه چیزی را نگه می‌دارد، نه اینکه چه نوعی دارد.');

    add(48, 'Destructuring Declarations', 'اعلان تجزیه‌ای به شما اجازه می‌دهد اعضای یک شیء مانند Pair، Triple یا کلاس داده را در چند متغیر جداگانه باز کنید. این کار با component1، component2 و غیره انجام می‌شود.',
        ['val (x, y) = pair مقادیر اول و دوم را استخراج می‌کند.', 'destructuring در حلقه‌ها و لامبداها نیز کاربرد دارد.', 'کلاس داده به‌صورت خودکار توابع component را تولید می‌کند.'],
        String.raw`data class Point(val x: Int, val y: Int)

fun main() {
    val (x, y) = Point(3, 4)
    val (name, age) = Pair("Sara", 25)
    println("$x, $y")
    println("$name is $age")
}`,
        String.raw`3, 4
Sara is 25`,
        'اگر به همهٔ مقادیر نیاز ندارید، می‌توانید بخشی را با _ نادیده بگیرید؛ مانند val (_, age) = person.');
})();
