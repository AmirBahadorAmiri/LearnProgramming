(function () {
    const add = kotlinGroup('Kotlin Basic Syntax');

    add(17, 'Kotlin Syntax', 'سینتکس کاتلین بر پایهٔ تابع‌ها، متغیرهای val و var، کلاس‌ها و بلوک‌های کد است. بدنهٔ توابع و کنترل جریان با آکولاد مشخص می‌شود و اعلان نوع در صورت نیاز با دو نقطه نوشته می‌شود.',
        ['برای تعریف مقدار تغییرناپذیر از val و برای متغیر تغییرپذیر از var استفاده می‌کنیم.', 'نوع متغیر پس از نام و با : می‌آید؛ مانند val age: Int = 25.', 'توابع با کلمهٔ fun تعریف می‌شوند.'],
        String.raw`fun main() {
    val name: String = "Sara"
    var age = 25
    age = age + 1
    println(name)
    println(age)
}`,
        String.raw`Sara
26`,
        'کاتلین با استنتاج نوع، نوشتن نوع را در بسیاری از موارد حذف می‌کند.');

    add(18, 'Kotlin Statements', 'دستور یا statement یک عمل قابل اجرا در برنامه است، مانند اعلان متغیر، فراخوانی تابع یا حلقه. در کاتلین هر خط معمولاً یک دستور است و دستورها از بالا به پایین اجرا می‌شوند.',
        ['اعلان متغیر و فراخوانی تابع نمونه‌هایی از دستور هستند.', 'دستورها می‌توانند داخل بلوک‌های تابع یا کنترل جریان قرار بگیرند.', 'قالب‌بندی مناسب، مرز دستورها را برای خواننده روشن می‌کند.'],
        String.raw`fun main() {
    val price = 500
    val count = 3
    val total = price * count
    println(total)
}`,
        String.raw`1500`,
        'دستور در کاتلین می‌تواند در یک خط یا چند خط نوشته شود؛ خوانایی را مقدم بدانید.');

    add(19, 'Kotlin Expressions', 'عبارت یا expression قطعه‌ای از کد است که مقداری تولید می‌کند؛ مانند 2 + 3 یا if به‌عنوان عبارت. بسیاری از ساختارها در کاتلین عبارت هستند و می‌توان نتیجهٔ آن‌ها را به متغیر نسبت داد.',
        ['هر مقدار ثابت، متغیر و فراخوانی تابع یک عبارت است.', 'if و when در کاتلین مقدار برمی‌گردانند.', 'عبارت‌ها را می‌توان به‌عنوان آرگومان تابع یا مقدار متغیر به کار برد.'],
        String.raw`fun main() {
    val a = 10
    val b = 20
    val max = if (a > b) a else b
    println(max)
    println(a + b * 2)
}`,
        String.raw`20
50`,
        'تفاوت statement و expression در کاتلین مهم است؛ عبارت همیشه مقدار دارد.');

    add(20, 'Kotlin Keywords', 'کلیدواژه‌ها واژه‌های رزروشدهٔ زبان هستند که معنای خاصی دارند و نمی‌توانند به‌عنوان نام متغیر استفاده شوند. واژه‌هایی مانند fun، val، var، if، when، class و object از این دسته‌اند.',
        ['کلیدواژه‌های سخت مانند val و fun قابل استفاده به‌عنوان نام نیستند.', 'برخی واژه‌ها نرم هستند و در جایگاه‌های خاص معنا پیدا می‌کنند.', 'برای نام‌گذاری از نام‌های معنادار و غیررزرو استفاده کنید.'],
        String.raw`fun main() {
    val isReady = true
    val count = 2
    loop@ for (i in 1..count) {
        if (!isReady) break@loop
    }
    println("Keywords used correctly")
}`,
        String.raw`Keywords used correctly`,
        'فهرست کامل کلیدواژه‌ها در فصل مرجع آمده است.');

    add(21, 'Kotlin Identifiers', 'شناسه یا identifier نامی است که به متغیر، تابع، کلاس، بسته و پارامتر می‌دهیم. شناسه باید با حرف یا زیرخط شروع شود و می‌تواند شامل حروف، رقم و زیرخط باشد.',
        ['شناسه‌ها به حروف بزرگ و کوچک حساس هستند؛ count و Count متفاوت‌اند.', 'نام‌ها نباید با رقم شروع شوند و نباید فاصله داشته باشند.', 'برای خوانایی از قاعدهٔ camelCase استفاده می‌کنیم.'],
        String.raw`fun main() {
    val user_name = "Ali"
    val userName = "Sara"
    println(user_name)
    println(userName)
}`,
        String.raw`Ali
Sara`,
        'در صورت نیاز می‌توان نامی را داخل بک‌تیک قرار داد، اما در کد معمولی توصیه نمی‌شود.');

    add(22, 'Kotlin Packages', 'بسته یا package برای گروه‌بندی کدها و جلوگیری از تداخل نام‌ها استفاده می‌شود. در بالای فایل کاتلین با کلمهٔ package نام بسته را تعیین می‌کنیم.',
        ['اعلان package در ابتدای فایل و قبل از importها می‌آید.', 'نام بسته معمولاً با نام دامنهٔ سازمانی شروع می‌شود، مانند com.example.app.', 'بسته‌های مختلف می‌توانند کلاس‌هایی با نام یکسان داشته باشند.'],
        String.raw`package com.example.learn

fun main() {
    println("Package example")
}`,
        String.raw`Package example`,
        'ساختار پوشه‌ها در پروژه‌های بزرگ معمولاً با نام بسته هماهنگ است.');

    add(23, 'Kotlin Imports', 'برای استفاده از کلاس‌ها و توابع بسته‌های دیگر، آن‌ها را با دستور import وارد می‌کنیم. کاتلین به‌صورت خودکار برخی بسته‌ها مانند kotlin.* را وارد می‌کند.',
        ['import kotlin.math.sqrt تابع sqrt را وارد می‌کند.', 'با import می‌توان همهٔ اعضای یک بسته را با * وارد کرد.', 'import هم می‌تواند بالای فایل یا داخل بلوک باشد.'],
        String.raw`import kotlin.math.sqrt

fun main() {
    val result = sqrt(81.0)
    println(result)
}`,
        String.raw`9.0`,
        'از import با * کم استفاده کنید تا وابستگی‌ها و تداخل نام‌ها مشخص باشند.');

    add(24, 'Kotlin Comments', 'کامنت‌ها متن‌هایی هستند که کامپایلر آن‌ها را نادیده می‌گیرد و برای توضیح کد یا غیرفعال کردن موقت بخشی از آن به کار می‌روند. کاتلین کامنت تک‌خطی //، چندخطی /* */ و تودرتو را پشتیبانی می‌کند.',
        ['کامنت تک‌خطی با // شروع می‌شود.', 'کامنت چندخطی بین /* و */ قرار می‌گیرد و می‌تواند تودرتو باشد.', 'کامنت‌های // و /* */ در همهٔ جاهای کد مجاز هستند.'],
        String.raw`// Single-line comment
/* Multi-line
   comment */
fun main() {
    // println("ignored")
    println("Comments are ignored")
}`,
        String.raw`Comments are ignored`,
        'کامنت را برای توضیح دلیل منطق بنویسید، نه تکرار خود کد.');

    add(25, 'Kotlin Documentation Comments', 'کامنت مستندسازی یا KDoc با /** شروع می‌شود و برای توضیح کلاس‌ها و توابع به کار می‌رود. ابزار مستندسازی کاتلین می‌تواند این کامنت‌ها را به مستندات HTML تبدیل کند.',
        ['KDoc از برچسب‌هایی مانند @param، @return و @throws پشتیبانی می‌کند.', 'KDoc قبل از اعلان تابع یا کلاس قرار می‌گیرد.', 'لینک به نمادها با براکت‌های مربع نوشته می‌شود.'],
        String.raw`/**
 * Calculates the sum of two numbers.
 * @param a first number
 * @param b second number
 * @return the sum of a and b
 */
fun add(a: Int, b: Int): Int = a + b

fun main() {
    println(add(2, 3))
}`,
        String.raw`5`,
        'KDoc برای APIهای عمومی پروژه ضروری است، اما برای توابع خصوصی کوتاه لازم نیست.');

    add(26, 'Kotlin Output', 'برای نمایش خروجی در کاتلین از توابع چاپی مانند print و println استفاده می‌کنیم. خروجی در کنسول IDE یا ترمینال نمایش داده می‌شود.',
        ['println پس از چاپ مقدار، خط جدید اضافه می‌کند.', 'print مقدار را بدون خط جدید چاپ می‌کند.', 'می‌توان چند مقدار را با جداکننده به print یا println داد.'],
        String.raw`fun main() {
    print("Name: ")
    println("Sara")
    print("Age: ")
    println(25)
}`,
        String.raw`Name: Sara
Age: 25`,
        'برای نمایش خروجی خوانا، بین بخش‌های پیام از فاصله و خط جدید استفاده کنید.');

    add(27, 'Print', 'تابع print مقدار را بدون افزودن خط جدید چاپ می‌کند. این تابع برای ساختن خروجی‌های پشت‌سرهم یا نمایش پیش‌رفت روی یک خط مناسب است.',
        ['print می‌تواند رشته، عدد یا هر مقداری را چاپ کند.', 'print خروجی را در همان خط ادامه می‌دهد.', 'برای رفتن به خط بعد باید از println استفاده کرد یا n را چاپ کرد.'],
        String.raw`fun main() {
    print("Loading")
    print(".")
    print(".")
    print(".")
    println()
    print("Done")
}`,
        String.raw`Loading...
Done`,
        'برای پیام‌های نهایی معمولاً println خواناتر است.');

    add(28, 'Println', 'تابع println مقدار را چاپ کرده و سپس خط جدید ایجاد می‌کند. اگر بدون آرگومان صدا زده شود، فقط یک خط خالی چاپ می‌کند.',
        ['println برای چاپ هر مقدار در یک خط جداگانه رایج‌ترین انتخاب است.', 'println() بدون آرگومان یک خط خالی تولید می‌کند.', 'می‌توان چند مقدار را با کاما به println داد.'],
        String.raw`fun main() {
    println("Line one")
    println()
    println("Line", "two")
}`,
        String.raw`Line one

Line two`,
        'در چاپ چند مقدار با println، مقادیر با فاصله از هم جدا می‌شوند.');

    add(29, 'Kotlin Input', 'ورودی استاندارد یا stdin برای خواندن داده‌های کاربر به کار می‌رود. در کاتلین روی JVM معمولاً از readLine() یا Scanner استفاده می‌کنیم.',
        ['readLine() یک خط از ورودی را به‌صورت String یا null برمی‌گرداند.', 'برای خواندن عدد باید ورودی را تبدیل کنیم.', 'Scanner از java.util برای خواندن انواع مختلف مفید است.'],
        String.raw`fun main() {
    print("Enter your name: ")
    val name = readLine() ?: "Guest"
    println("Welcome, " + name)
}`,
        String.raw`Enter your name: Sara
Welcome, Sara`,
        'readLine ممکن است null برگرداند؛ همیشه مقدار پیش‌فرض یا بررسی null داشته باشید.');

    add(30, 'Read Standard Input', 'برای خواندن ورودی استاندارد در کاتلین از readln()، readLine() یا Scanner استفاده می‌شود. readln() در نسخه‌های جدید کاتلین خط را می‌خواند و در صورت پایان ورودی خطا می‌دهد.',
        ['readln() یک خط ورودی را بدون null برمی‌گرداند.', 'برای چند مقدار در یک خط می‌توان ورودی را split کرد.', 'Scanner روشی جاوا است که در کاتلین نیز کار می‌کند.'],
        String.raw`fun main() {
    println("Enter two numbers separated by space:")
    val parts = readln().split(" ")
    val a = parts[0].toInt()
    val b = parts[1].toInt()
    println("Sum = " + (a + b))
}`,
        String.raw`Enter two numbers separated by space:
4 7
Sum = 11`,
        'هنگام تبدیل ورودی کاربر به عدد، خطای ورودی نامعتبر را مدیریت کنید.');

    add(31, 'Kotlin String Templates', 'قالب رشته یا string template اجازه می‌دهد مقدار متغیرها و عبارت‌ها را مستقیماً داخل رشته قرار دهیم. با علامت $ نام متغیر و با آکولاد عبارت پیچیده‌تر را جایگزین می‌کنیم.',
        ['برای متغیر ساده از $name استفاده می‌شود.', 'برای عبارت‌ها از نوشتار آکولادی استفاده می‌کنیم.', 'برای چاپ خود علامت $ باید آن را escape کرد.'],
        String.raw`fun main() {
    val name = "Sara"
    val age = 25
    val message = "Name: $name, Age: $age"
    println(message)
    println("Next year: " + (age + 1))
}`,
        String.raw`Name: Sara, Age: 25
Next year: 26`,
        'قالب رشته خواناتر از الحاق رشته با + است.');

    add(32, 'Kotlin Code Blocks', 'بلوک کد مجموعه‌ای از دستورهاست که با آکولاد باز و بسته احاطه می‌شود. بدنهٔ توابع، شرط‌ها، حلقه‌ها و کلاس‌ها همگی بلوک دارند.',
        ['متغیرهای تعریف‌شده داخل یک بلوک فقط در همان بلوک در دسترس هستند.', 'بلوک‌ها می‌توانند تودرتو باشند.', 'آخرین عبارت داخل بلوک می‌تواند مقدار بلوک باشد.'],
        String.raw`fun main() {
    val outer = 10
    if (outer > 5) {
        val inner = 20
        println(outer + inner)
    }
}`,
        String.raw`30`,
        'عمق بلوک‌ها را کم نگه دارید تا خواندن کد ساده‌تر باشد.');

    add(33, 'Kotlin Semicolons', 'در کاتلین نوشتن نقطه‌ویرگول در پایان دستورها اختیاری است و معمولاً حذف می‌شود. فقط زمانی که چند دستور در یک خط قرار می‌گیرند، برای جدا کردن آن‌ها به نقطه‌ویرگول نیاز است.',
        ['پایان خط به‌عنوان جداکنندهٔ دستورها عمل می‌کند.', 'اگر دو دستور در یک خط باشند، با ; از هم جدا می‌شوند.', 'نقطه‌ویرگول اضافه خطا نیست، اما در سبک کاتلین توصیه نمی‌شود.'],
        String.raw`fun main() {
    val a = 1; val b = 2
    println(a + b)
}`,
        String.raw`3`,
        'برای هماهنگی با سبک رسمی کاتلین، نقطه‌ویرگول را حذف کنید.');

    add(34, 'Kotlin Coding Conventions', 'قواعد سبک کاتلین شامل نام‌گذاری camelCase برای متغیرها و توابع، PascalCase برای کلاس‌ها، تورفتگی چهار فاصله و پرهیز از خطوط طولانی است. رعایت این قواعد کد را برای همهٔ اعضای تیم خوانا می‌کند.',
        ['نام بسته‌ها با حروف کوچک و بدون زیرخط نوشته می‌شود.', 'نام فایل‌ها معمولاً با نام کلاس اصلی یا محتوای آن هماهنگ است.', 'از فاصله‌گذاری منظم دور عملگرها و کاماها استفاده کنید.'],
        String.raw`class UserProfile(val fullName: String)

fun calculateTotal(price: Int, count: Int): Int {
    return price * count
}

fun main() {
    val user = UserProfile("Sara")
    println(user.fullName)
    println(calculateTotal(100, 3))
}`,
        String.raw`Sara
300`,
        'IDE می‌تواند با Reformat Code قواعد سبک را به‌صورت خودکار اعمال کند.');
})();
