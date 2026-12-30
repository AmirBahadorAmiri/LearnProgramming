(function () {
    const add = kotlinGroup('Kotlin Scope Functions and Standard Library');

    add(372, 'Kotlin Standard Library', 'کتابخانهٔ استاندارد کاتلین مجموعه‌ای از توابع و نوع‌های آماده برای کار با مجموعه‌ها، رشته‌ها، اعداد، ورودی‌خروجی، هم‌روندی و غیره است که بدون وابستگی خارجی در دسترس‌اند. شناخت این کتابخانه کد را کوتاه‌تر و خواناتر می‌کند.',
        ['توابع مجموعه‌ای مثل filter، map و fold در kotlin.collections هستند.', 'توابع رشته‌ای و تبدیل نوع در kotlin.text و kotlin هستند.', 'Scope functionها بخش مهمی از کتابخانهٔ استانداردند.'],
        String.raw`fun main() {
    val numbers = listOf(1, 2, 3, 4, 5)
    val sum = numbers.filter { it % 2 == 0 }.sum()
    println(sum)
    println("Kotlin".reversed())
    println(numbers.joinToString("-"))
}`,
        String.raw`6
niltoK
1-2-3-4-5`,
        'پیش از نوشتن حلقه یا تابع کمکی، بررسی کنید کتابخانهٔ استاندارد راه‌حل آماده دارد.');

    add(373, 'Scope Functions', 'توابع دامنه یا scope functionها توابعی هستند که یک شیء را به‌صورت موقت در اختیار یک بلوک قرار می‌دهند. پنج تابع اصلی let، run، with، apply و also هستند که در نحوهٔ دسترسی به شیء و مقدار بازگشتی تفاوت دارند.',
        ['let و also از it استفاده می‌کنند.', 'run، with و apply از this به‌عنوان receiver استفاده می‌کنند.', 'با ?. می‌توان آن‌ها را روی مقدار nullable به‌کار برد.'],
        String.raw`fun main() {
    val text = " Kotlin ".trim().let { it.uppercase() }
    println(text)
    val list = mutableListOf<Int>().apply {
        add(1)
        add(2)
    }
    println(list)
}`,
        String.raw`KOTLIN
[1, 2]`,
        'scope functionها ابزار خوانایی‌اند نه هدف؛ اگر کد بدون آن‌ها ساده‌تر است، از آن‌ها استفاده نکنید.');

    add(374, 'let', 'تابع let شیء را به‌عنوان پارامتر it به بلوک می‌دهد و نتیجهٔ بلوک را برمی‌گرداند. رایج‌ترین کاربرد آن اجرای امن روی مقدار nullable با ?.let و محدود کردن دامنهٔ یک متغیر است.',
        ['T.let { it -> ... } نتیجهٔ بلوک را برمی‌گرداند.', 'با ?.let بلوک فقط برای مقدار غیرnull اجرا می‌شود.', 'برای تغییر نام یا گرفتن مقدار محاسبه‌شده مناسب است.'],
        String.raw`fun main() {
    val name: String? = "Sara"
    val length = name?.let { it.length } ?: 0
    println(length)

    val list = listOf(3, 1, 2)
    list.let { println(it.sorted()) }

    val message = "hello".let { value ->
        value.uppercase() + "!"
    }
    println(message)
}`,
        String.raw`4
[1, 2, 3]
HELLO!`,
        'let برای بلوک‌های کوتاه و تبدیل مقدار مناسب است؛ برای پیکربندی شیء از apply استفاده کنید.');

    add(375, 'run', 'تابع run بلوک را با شیء به‌عنوان receiver اجرا می‌کند و نتیجهٔ بلوک را برمی‌گرداند. نسخهٔ بدون گیرندهٔ run نیز برای ساخت یک بلوک محاسباتی محدودشده کاربرد دارد.',
        ['T.run { this ... } نتیجه را برمی‌گرداند.', 'run { ... } بدون گیرنده یک scope محلی می‌سازد.', 'برای محاسبهٔ چندخطی که در انتها مقدار می‌دهد مناسب است.'],
        String.raw`fun main() {
    val text = "kotlin".run {
        val size = length
        "$this:$size"
    }
    println(text)

    val total = run {
        val a = 10
        val b = 20
        a + b
    }
    println(total)
}`,
        String.raw`kotlin:6
30`,
        'از run برای عبارت‌های محاسباتی قابل تفسیر استفاده کنید و از قرار دادن منطق طولانی در آن بپرهیزید.');

    add(376, 'with', 'تابع with یک شیء را به‌عنوان receiver به بلوک می‌دهد و نتیجهٔ بلوک را برمی‌گرداند. برخلاف run، with به‌صورت تابع معمولی صدا زده می‌شود و receiver را به‌عنوان آرگومان اول می‌گیرد.',
        ['شکل آن with(obj) { this ... } است.', 'از داخل بلوک می‌توان بدون obj. به اعضا دسترسی داشت.', 'برای خواندن چند ویژگی یا فراخوانی چند متد روی یک شیء خوانا است.'],
        String.raw`data class User(val firstName: String, val lastName: String, val age: Int)

fun main() {
    val user = User("Sara", "Ahmadi", 25)
    val summary = with(user) {
        "$firstName $lastName ($age)"
    }
    println(summary)
}`,
        String.raw`Sara Ahmadi (25)`,
        'با with می‌توانید از تکرار نام شیء جلوگیری کنید، اما بلوک‌های خیلی طولانی خوانایی را کم می‌کنند.');

    add(377, 'apply', 'تابع apply شیء را به بلوک receiver می‌دهد و در پایان خود شیء را برمی‌گرداند. این تابع برای پیکربندی شیء در یک زنجیرهٔ fluent و ساخت builderهای کوتاه بسیار رایج است.',
        ['apply خود شیء را برمی‌گرداند، نه نتیجهٔ بلوک را.', 'از this برای دسترسی به ویژگی‌ها و متدها استفاده می‌شود.', 'برای ساخت شیء و مقداردهی اولیهٔ آن عالی است.'],
        String.raw`class Dialog {
    var title = ""
    var width = 0
    var resizable = false
    override fun toString(): String = "$title ($width) resizable=$resizable"
}

fun main() {
    val dialog = Dialog().apply {
        title = "Settings"
        width = 400
        resizable = true
    }
    println(dialog)
}`,
        String.raw`Settings (400) resizable=true`,
        'apply را برای پیکربندی انتخاب کنید، نه برای محاسبهٔ نتیجه؛ اگر مقدار نتیجه را می‌خواهید run یا let بهتر است.');

    add(378, 'also', 'تابع also شیء را به‌عنوان پارامتر it به بلوک می‌دهد و خود شیء را برمی‌گرداند. از آن بیشتر برای کارهای جانبی مثل لاگ کردن، اعتبارسنجی یا دیباگ در میان زنجیرهٔ فراخوانی استفاده می‌شود.',
        ['also خود شیء را برمی‌گرداند.', 'شیء با نام it در دسترس است و this تغییر نمی‌کند.', 'برای عمل‌های جانبی (side effect) مانند println یا assert مفید است.'],
        String.raw`fun main() {
    val numbers = mutableListOf(3, 1, 2)
        .also { println("before: $it") }
        .apply { sort() }
        .also { println("after: $it") }
    println(numbers)
}`,
        String.raw`before: [3, 1, 2]
after: [1, 2, 3]
[1, 2, 3]`,
        'also را برای عارضهٔ جانبی کوتاه به کار ببرید؛ تغییر اصلی شیء را در apply یا let نگه دارید.');

    add(379, 'Scope Function Context', 'در scope functionها شیء مرجع به دو شکل در دسترس است: به‌صورت this (receiver) یا به‌صورت it (پارامتر). let و also از it استفاده می‌کنند؛ run، with و apply از this.',
        ['با this می‌توان بدون نام به اعضا دسترسی داشت.', 'با it می‌توان شیء را با نام صریح در بلوک به کار برد.', 'می‌توان نام پارامتر را در let و also تغییر داد.'],
        String.raw`fun main() {
    val name: String? = "Kotlin"
    name?.let { value ->
        println("it=$value")
    }
    val builder = StringBuilder().apply {
        append("Hi")
        append("!")
    }
    println(builder.toString())
}`,
        String.raw`it=Kotlin
Hi!`,
        'اگر به this نیاز دارید run/with/apply و اگر می‌خواهید شیء را با نام پاس دهید let/also را انتخاب کنید.');

    add(380, 'Scope Function Return Values', 'یکی از تفاوت‌های کلیدی scope functionها مقدار بازگشتی آن‌هاست: let، run و with نتیجهٔ بلوک را برمی‌گردانند، اما apply و also خود شیء receiver را برمی‌گردانند.',
        ['let/run/with برای تولید مقدار یا تبدیل استفاده می‌شوند.', 'apply/also برای زنجیره‌سازی روی همان شیء هستند.', 'نتیجهٔ بلوک آخرین عبارت یا مقدار return آن است.'],
        String.raw`fun main() {
    val value = "10".let { it.toInt() * 2 }
    println(value)

    val list = mutableListOf<Int>().apply { addAll(listOf(1, 2)) }
    println(list)

    val result = listOf(1, 2, 3).also { println("size=" + it.size) }
        .map { it * 10 }
    println(result)
}`,
        String.raw`20
[1, 2]
size=3
[10, 20, 30]`,
        'مقدار بازگشتی را قبل از انتخاب scope function در نظر بگیرید؛ این تصمیم بیشترین اثر را بر خوانایی دارد.');

    add(381, 'Scope Function Selection', 'انتخاب scope function مناسب بر اساس دو سؤال است: شیء را با this می‌خواهم یا it؟ و خروجی باید خود شیء باشد یا نتیجهٔ بلوک؟ جدول تصمیم به شما کمک می‌کند درست انتخاب کنید.',
        ['نیاز به this + خروجی بلوک: run', 'نیاز به this + خروجی شیء: apply', 'نیاز به it + خروجی بلوک: let', 'نیاز به it + خروجی شیء: also', 'بدون نیاز به nullcheck: with برای این‌که receiver نباشد'],
        String.raw`fun main() {
    val raw = " 42 "
    val number = raw.let { it.trim().toInt() }
    println(number)

    val config = mutableMapOf<String, String>().apply {
        put("env", "dev")
    }
    println(config)

    val log = number.also { println("number=$it") }
    println(log)
}`,
        String.raw`42
{env=dev}
number=42
42`,
        'اگر شک دارید، let و apply اغلب کافی‌اند؛ از استفادهٔ بی‌مورد از scope functionهای متعدد پرهیز کنید.');

    add(382, 'takeIf', 'تابع takeIf یک شیء را در صورت برقرار بودن شرط برمی‌گرداند و در غیر این صورت null می‌دهد. این تابع در زنجیره‌ها برای اعتبارسنجی کوتاه و تبدیل شرط به مقدار مناسب است.',
        ['obj.takeIf { condition } یا obj یا null برمی‌گرداند.', 'روی مقدار nullable نیز با ?. قابل استفاده است.', 'می‌توان آن را با ?.let یا ?: ترکیب کرد.'],
        String.raw`fun main() {
    val text = "Kotlin"
    val longText = text.takeIf { it.length > 3 }
    val shortText = text.takeIf { it.length > 10 }
    println(longText)
    println(shortText)
    val upper = text.takeIf { it.isNotEmpty() }?.uppercase() ?: "EMPTY"
    println(upper)
}`,
        String.raw`Kotlin
null
KOTLIN`,
        'takeIf جای if کوچک را برای شرط‌های ساده می‌گیرد؛ برای منطق پیچیده if را صریح بنویسید.');

    add(383, 'takeUnless', 'تابع takeUnless عکس takeIf عمل می‌کند: اگر شرط برقرار نباشد شیء را برمی‌گرداند و در غیر این صورت null می‌دهد. این تابع برای بیان شرط‌های منفی به شکل طبیعی مفید است.',
        ['obj.takeUnless { condition } وقتی شرط false باشد obj را می‌دهد.', 'نتیجه در صورت true بودن شرط null است.', 'مانند takeIf با ?: و ?.let ترکیب می‌شود.'],
        String.raw`fun main() {
    val value = 5
    val nonZero = value.takeUnless { it == 0 }
    println(nonZero)
    println(value.takeUnless { it > 10 })
    println(value.takeUnless { it > 0 })
}`,
        String.raw`5
5
null`,
        'از takeUnless وقتی استفاده کنید که «مگر اینکه» شرط برقرار باشد، معنای جمله را خواناتر می‌کند.');

    add(384, 'repeat', 'تابع repeat یک بلوک را تعداد مشخصی بار اجرا می‌کند و اندیس صفر تا n-1 را در اختیار بلوک می‌گذارد. این تابع جایگزین کوتاه حلقهٔ for (i in 0 until n) برای کارهای ساده است.',
        ['repeat(n) { index -> ... } بلوک را n بار اجرا می‌کند.', 'اگر n صفر یا منفی باشد، بلوک اجرا نمی‌شود.', 'برای تکرار یک عمل بدون منطق حلقوی پیچیده مناسب است.'],
        String.raw`fun main() {
    repeat(3) { index ->
        println("$index: Hello")
    }
    repeat(0) {
        println("not printed")
    }
    var count = 0
    repeat(4) { count += it }
    println(count)
}`,
        String.raw`0: Hello
1: Hello
2: Hello
6`,
        'اگر به break یا continue یا شرط پایان نیاز دارید، از حلقهٔ معمولی استفاده کنید نه repeat.');

    add(385, 'TODO Function', 'تابع TODO به‌عنوان جای‌نگهدار کد ناتمام استفاده می‌شود و هنگام اجرا خطای NotImplementedError با پیام شما پرتاب می‌کند. نوع بازگشتی آن Nothing است، بنابراین در هر جایی که هر نوعی لازم باشد قابل قرار گرفتن است.',
        ['TODO("reason") نوع Nothing دارد.', 'اجرای آن NotImplementedError می‌دهد.', 'برای کدهای هنوز پیاده‌سازی‌نشده در توسعه مناسب است.'],
        String.raw`fun notReady(): String = TODO("Implement later")

fun main() {
    println("Before")
    try {
        val value = notReady()
        println(value)
    } catch (e: NotImplementedError) {
        println("Caught: " + e.message)
    }
    println("After")
}`,
        String.raw`Before
Caught: Implement later
After`,
        'TODO را قبل از انتشار حل کنید یا با issue پیگیری نمایید؛ در کد تولیدی نباید باقی بماند.');

    add(386, 'Preconditions', 'پیش‌شرط‌ها توابع کتابخانه‌ای برای بررسی سریع ورودی و وضعیت برنامه هستند: require برای پارامترها، check برای وضعیت داخلی و error برای پایان دادن به اجرا با استثنا. این توابع شکست‌های زودهنگام و واضح ایجاد می‌کنند.',
        ['require برای ورودی نامعتبر IllegalArgumentException می‌دهد.', 'check برای وضعیت نامعتبر IllegalStateException می‌دهد.', 'error همیشه IllegalStateException را با پیام پرتاب می‌کند.'],
        String.raw`fun divide(a: Int, b: Int): Int {
    require(b != 0) { "b must not be zero" }
    return a / b
}

fun main() {
    println(divide(10, 2))
    try {
        divide(10, 0)
    } catch (e: IllegalArgumentException) {
        println("Invalid: " + e.message)
    }
}`,
        String.raw`5
Invalid: b must not be zero`,
        'پیام پیش‌شرط را کوتاه و دقیق بنویسید تا منبع خطا سریع مشخص شود.');

    add(387, 'require', 'تابع require برای اعتبارسنجی پارامترهای ورودی است و اگر شرط false باشد IllegalArgumentException پرتاب می‌کند. نسخه‌های requireNotNull و نیاز به lambda پیام را پشتیبانی می‌کنند.',
        ['require(condition) { "message" } اجرا را با استثنا متوقف می‌کند.', 'requireNotNull(value) مقدار غیرnull را برمی‌گرداند.', 'برای قراردادهای ورودی API مناسب است.'],
        String.raw`fun createUser(name: String, age: Int): String {
    require(name.isNotBlank()) { "name is required" }
    require(age >= 0) { "age must be positive" }
    return "$name:$age"
}

fun parseAge(text: String): Int {
    val number = requireNotNull(text.toIntOrNull()) { "not a number" }
    return number
}

fun main() {
    println(createUser("Sara", 25))
    println(parseAge("42"))
    try {
        parseAge("abc")
    } catch (e: IllegalArgumentException) {
        println(e.message)
    }
}`,
        String.raw`Sara:25
42
not a number`,
        'require را در ابتدای تابع برای ورودی‌ها به کار ببرید تا بدنه از دادهٔ نامعتبر محافظت شود.');
})();
