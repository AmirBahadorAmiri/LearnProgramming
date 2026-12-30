(function () {
    const add = kotlinGroup('Kotlin Functions');

    add(160, 'Infix Functions', 'تابع میانوندی یا infix تابعی است که با یک پارامتر و به‌صورت میان دو عملوند بدون نقطه و پرانتز صدا زده می‌شود. این توابع باید عضو کلاس یا تابع توسعه باشند و فقط یک پارامتر داشته باشند.',
        ['برای تعریف از کلیدواژهٔ infix قبل از fun استفاده می‌شود.', 'تابع infix باید دقیقاً یک پارامتر بدون مقدار پیش‌فرض یا vararg داشته باشد.', 'تابع باید عضو کلاس یا extension function باشد.'],
        String.raw`infix fun Int.add(other: Int): Int = this + other

fun main() {
    println(5 add 3)
    println(10 add 25)
}`,
        String.raw`8
35`,
        'تابع infix را فقط برای عملیات طبیعی و خوانا مثل and، or یا ترکیب استفاده کنید.');

    add(161, 'Operator Functions', 'تابع عملگر تابعی است که با کلیدواژهٔ operator تعریف می‌شود و عملگرهای استاندارد کاتلین را برای کلاس شما فعال می‌کند. نام‌های مشخصی مانند plus، minus، get و contains با عملگرهای مربوطه نگاشت می‌شوند.',
        ['نام تابع باید نام استاندارد عملگر مانند plus باشد.', 'امضای پارامترها باید با قرارداد آن عملگر هماهنگ باشد.', 'عملگرها را با operator fun در کلاس یا به‌صورت extension تعریف می‌کنید.'],
        String.raw`data class Point(val x: Int, val y: Int) {
    operator fun plus(other: Point) = Point(x + other.x, y + other.y)
    operator fun get(index: Int): Int = if (index == 0) x else y
}

fun main() {
    val sum = Point(1, 2) + Point(3, 4)
    println(sum)
    println(sum[1])
}`,
        String.raw`Point(x=4, y=6)
6`,
        'عملگرهای سفارشی باید رفتاری قابل پیش‌بینی داشته باشند و از عوارض جانبی غیرمنتظره پرهیز کنند.');

    add(162, 'Higher-Order Functions', 'تابع مرتبه‌بالا تابعی است که تابع دیگری را به‌عنوان پارامتر می‌گیرد یا تابعی برمی‌گرداند. این مفهوم پایهٔ برنامه‌نویسی تابعی و توابع مجموعه‌ای مانند filter و map است.',
        ['پارامتر تابعی با نوع (Input) -> Output مشخص می‌شود.', 'می‌توان لامبدا یا مرجع تابع را به آن پاس داد.', 'تابع مرتبه‌بالا می‌تواند تابع جدید بسازد و برگرداند.'],
        String.raw`fun applyTwice(value: Int, operation: (Int) -> Int): Int {
    return operation(operation(value))
}

fun main() {
    println(applyTwice(3) { it * 2 })
    println(applyTwice(2) { n -> n + 5 })
}`,
        String.raw`12
12`,
        'نام پارامترهای تابعی را روشن انتخاب کنید تا امضای تابع مرتبه‌بالا خودتوضیح باشد.');

    add(163, 'Function Types', 'نوع تابعی مشخص می‌کند تابع چه پارامترهایی می‌گیرد و چه مقداری برمی‌گرداند؛ مانند (Int, Int) -> Int. از نوع تابعی برای تعریف پارامترها، متغیرها و نوع بازگشتی استفاده می‌شود.',
        ['سمت چپ فلش نوع پارامترها و سمت راست نوع خروجی است.', '()->Unit نوع تابع بدون پارامتر و بدون خروجی است.', 'نوع تابعی می‌تواند nullable یا typealias شود.'],
        String.raw`val add: (Int, Int) -> Int = { a, b -> a + b }
val logger: (String) -> Unit = { println(it) }

fun choose(flag: Boolean): (Int) -> Int {
    return if (flag) { n -> n * 2 } else { n -> n * n }
}

fun main() {
    println(add(2, 3))
    logger("Hello")
    println(choose(true)(4))
}`,
        String.raw`5
Hello
8`,
        'برای نوع‌های تابعی پرکاربرد، typealias تعریف کنید تا امضاها خواناتر شوند.');

    add(164, 'Function References', 'مرجع تابع با :: به تابع یا سازندهٔ مشخصی اشاره می‌کند و می‌توان آن را هر جا که نوع تابعی لازم است به کار برد. این روش از لامبدا کوتاه‌تر است وقتی فقط می‌خواهیم تابع موجود را پاس دهیم.',
        ['::isEven به تابع سطح بالا اشاره می‌کند.', 'ClassName::method به متد عضو کلاس اشاره دارد.', '::Constructor مرجع سازنده است.'],
        String.raw`fun isEven(n: Int): Boolean = n % 2 == 0

data class User(val name: String)

fun main() {
    val predicate: (Int) -> Boolean = ::isEven
    println(predicate(4))
    println(listOf(1, 2, 3, 4).filter(::isEven))
    val create = ::User
    println(create("Sara"))
}`,
        String.raw`true
[2, 4]
User(name=Sara)`,
        'وقتی تابع آماده‌ای دارید، مرجع تابع را به لامبدای اضافی ترجیح دهید.');

    add(165, 'Anonymous Functions', 'تابع بی‌نام تابعی است که نام ندارد و به‌صورت عبارت در جاهایی که نوع تابعی لازم است استفاده می‌شود. برخلاف لامبدا، تابع بی‌نام با fun و بدنهٔ آکولادی نوشته می‌شود.',
        ['شکل آن fun(params): Type { ... } است.', 'می‌توان آن را به متغیر نسبت داد یا مستقیم پاس داد.', 'برای منطق چندخطی با return صریح مناسب است.'],
        String.raw`fun main() {
    val double = fun(n: Int): Int {
        return n * 2
    }
    println(double(5))

    val values = listOf(1, 2, 3, 4).filter(fun(n): Boolean {
        return n > 2
    })
    println(values)
}`,
        String.raw`10
[3, 4]`,
        'برای عبارت‌های کوتاه لامبدا خواناتر است؛ تابع بی‌نام برای منطق طولانی‌تر یا return صریح مفید است.');

    add(166, 'Lambda Expressions', 'لامبدا تابع بی‌نامی است که بین آکولاد نوشته می‌شود و می‌تواند پارامتر و بدنه داشته باشد. لامبداها در کاتلین پایهٔ کار با مجموعه‌ها، رویدادها و توابع مرتبه‌بالا هستند.',
        ['شکل سادهٔ آن { expression } است.', 'پارامترها قبل از -> و بدنه بعد از آن می‌آید.', 'نتیجهٔ لامبدا آخرین عبارت بدنه است.'],
        String.raw`fun main() {
    val square = { x: Int -> x * x }
    println(square(5))

    val greeting = { name: String -> "Hello, $name" }
    println(greeting("Sara"))

    val numbers = listOf(1, 2, 3).map { it * 10 }
    println(numbers)
}`,
        String.raw`25
Hello, Sara
[10, 20, 30]`,
        'اگر لامبدا بیش از چند خط شد، آن را به تابع نام‌دار تبدیل کنید تا تست و خواندن آن ساده‌تر شود.');

    add(167, 'Lambda Parameters', 'پارامترهای لامبدا بعد از آکولاد باز و قبل از -> نوشته می‌شوند. نوع پارامترها اغلب از زمینه استنتاج می‌شود و می‌توان برای پارامترهای بی‌استفاده از _ استفاده کرد.',
        ['اگر نوع از زمینه مشخص باشد، نوشتن نوع لازم نیست.', 'پارامترهای متعدد با کاما جدا می‌شوند.', 'برای پارامترهای بی‌استفاده از _ استفاده کنید.'],
        String.raw`fun main() {
    val add = { a: Int, b: Int -> a + b }
    println(add(3, 4))

    val pairs = listOf("a" to 1, "b" to 2)
    pairs.forEach { (key, value) ->
        println("$key=$value")
    }

    val values = listOf(10, 20).map { _ -> 0 }
    println(values)
}`,
        String.raw`7
a=1
b=2
[0, 0]`,
        'نوع پارامتر را وقتی زمینه مشخص نیست یا خوانایی می‌طلبد بنویسید.');

    add(168, 'Implicit It Parameter', 'وقتی لامبدا فقط یک پارامتر دارد، می‌توان از پارامتر ضمنی it استفاده کرد و نام و فلش را حذف نمود. کاتلین به‌طور خودکار مقدار پارامتر را در it قرار می‌دهد.',
        ['it برای لامبداهای تک‌پارامتری در دسترس است.', 'اگر خودتان پارامتری نام‌گذاری کنید، it دیگر در دسترس نیست.', 'در لامبداهای تودرتو باید مراقب it درونی و بیرونی باشید.'],
        String.raw`fun main() {
    val doubled = listOf(1, 2, 3).map { it * 2 }
    println(doubled)
    val evens = listOf(5, 8, 11, 14).filter { it % 2 == 0 }
    println(evens)
    val lengths = listOf("a", "bb", "ccc").map { it.length }
    println(lengths)
}`,
        String.raw`[2, 4, 6]
[8, 14]
[1, 2, 3]`,
        'در لامبداهای پیچیده یا تودرتو، نام‌گذاری صریح پارامتر از it خواناتر است.');

    add(169, 'Lambda Return Values', 'مقدار بازگشتی لامبدا آخرین عبارت بدنهٔ آن است. برای خروج زودهنگام از لامبدا نمی‌توان از return ساده استفاده کرد، مگر با return@label یا استفاده از inline.',
        ['آخرین عبارت بدنه مقدار لامبدا است.', 'return ساده در لامبدای معمولی مجاز نیست و باید برچسب‌دار باشد.', 'return@forEach به تکرار فعلی پایان می‌دهد.'],
        String.raw`fun main() {
    val values = listOf(1, 2, 3, 4, 5)
    values.forEach {
        if (it == 3) return@forEach
        println(it)
    }

    val sum = run {
        val a = 10
        val b = 20
        a + b
    }
    println("Sum: $sum")
}`,
        String.raw`1
2
4
5
Sum: 30`,
        'برای منطق شرطی داخل لامبدا، اگر پیچیده شد از تابع نام‌دار استفاده کنید.');

    add(170, 'Closures', 'بستار یا closure لامبدا یا تابعی است که به متغیرهای بیرون از دامنهٔ خود دسترسی دارد و آن‌ها را حتی پس از پایان تابع میزبان نگه می‌دارد. کاتلین از بستارهای تغییرپذیر پشتیبانی می‌کند.',
        ['لامبدا می‌تواند متغیرهای بیرونی را بخواند و تغییر دهد.', 'حتی پس از بازگشت تابع سازنده، مقدار متغیر حفظ می‌شود.', 'این ویژگی ابزار اصلی ساخت شمارنده و کارخانهٔ تابع است.'],
        String.raw`fun makeCounter(): () -> Int {
    var count = 0
    return {
        count++
        count
    }
}

fun main() {
    val counter = makeCounter()
    println(counter())
    println(counter())
    println(counter())
}`,
        String.raw`1
2
3`,
        'نگه داشتن وضعیت زیاد در closureها می‌تواند سبب مصرف حافظه شود؛ مراقب چرخهٔ عمر آن‌ها باشید.');

    add(171, 'Inline Functions', 'توابع inline باعث می‌شوند کامپایلر بدنهٔ تابع و لامبداهای آن را در محل فراخوانی جای‌گذاری کند. این کار برای توابع مرتبه‌بالا و افزایش کارایی یا فعال کردن return غیرمحلی مفید است.',
        ['کلمهٔ inline قبل از fun می‌آید.', 'پارامترهای تابعی inline در محل فراخوانی کپی می‌شوند.', 'تابع inline نباید حاوی کد بزرگ باشد تا حجم بایت‌کد زیاد نشود.'],
        String.raw`inline fun runTwice(action: () -> Unit) {
    action()
    action()
}

fun main() {
    runTwice {
        println("Hello")
    }
}`,
        String.raw`Hello
Hello`,
        'از inline به‌طور پیش‌فرض و بی‌رویه استفاده نکنید؛ برای توابع کوچک مرتبه‌بالا یا نیاز به reified مفید است.');

    add(172, 'Crossinline', 'پارامتر crossinline به کامپایلر می‌گوید لامبدا ممکن است از داخل شیء یا لامبدای دیگر صدا زده شود، پس return غیرمحلی در آن مجاز نیست. این گزینه هنگام inline کردن لامبدای درون‌ساختنی مثل Runnable استفاده می‌شود.',
        ['crossinline قبل از نوع پارامتر تابعی نوشته می‌شود.', 'return سادهٔ غیرمحلی در آن ممنوع است، اما return@label مجاز است.', 'برای جلوگیری از خطای غیرمحلی در inline لازم است.'],
        String.raw`inline fun runLater(crossinline action: () -> Unit) {
    val runnable = Runnable { action() }
    runnable.run()
}

fun main() {
    runLater {
        println("Crossinline works")
    }
}`,
        String.raw`Crossinline works`,
        'اگر لامبدا داخل یک کلاس یا نخ ذخیره می‌شود، crossinline یا noinline لازم است.');

    add(173, 'Noinline', 'پارامتر noinline از inline شدن لامبدای ارسالی جلوگیری می‌کند. بنابراین می‌توان آن را به‌عنوان مقدار ذخیره، برگرداند یا به تابع دیگری پاس داد، اما return غیرمحلی از آن ممکن نیست.',
        ['noinline قبل از نوع پارامتر تابعی می‌آید.', 'لامبدا همچنان به‌عنوان شیء تابع تولید می‌شود.', 'برای ذخیرهٔ لامبدا در فیلد یا مجموعه کاربرد دارد.'],
        String.raw`inline fun perform(noinline action: () -> Unit) {
    val tasks = listOf(action)
    tasks.forEach { it() }
}

fun main() {
    perform {
        println("Stored and called")
    }
}`,
        String.raw`Stored and called`,
        'فقط پارامترهایی را noinline کنید که واقعاً باید به‌عنوان شیء تابع استفاده شوند.');

    add(174, 'Reified Type Parameters', 'پارامتر نوع reified به شما اجازه می‌دهد در زمان اجرا به نوع generic دسترسی داشته باشید، برای مثال بررسی is T. این قابلیت فقط در توابع inline و با کلیدواژهٔ reified کار می‌کند.',
        ['تابع باید inline باشد تا reified مجاز شود.', 'می‌توان از T در is، as و ::class استفاده کرد.', 'reified برای توابع کمکی generic بسیار رایج است.'],
        String.raw`inline fun <reified T> isInstance(value: Any): Boolean = value is T

inline fun <reified T> filterByType(values: List<Any>): List<T> {
    return values.filterIsInstance<T>()
}

fun main() {
    println(isInstance<String>("Kotlin"))
    println(isInstance<Int>("Kotlin"))
    println(filterByType<String>(listOf("a", 1, "b", 2)))
}`,
        String.raw`true
false
[a, b]`,
        'قدرت reified را با inlineهای سبک به کار ببرید؛ تابع‌های سنگین inline را تکرار نکنید.');

    add(175, 'Recursive Functions', 'تابع بازگشتی تابعی است که خودش را صدا می‌زند تا مسئله را به نسخهٔ کوچک‌تری کاهش دهد. هر تابع بازگشتی باید شرط پایان داشته باشد تا از فراخوانی بی‌نهایت جلوگیری شود.',
        ['شرط پایه یا base case اجرای بازگشت را متوقف می‌کند.', 'هر فراخوانی یک قاب در پشتهٔ فراخوانی می‌سازد.', 'بازگشت برای مسائل درختی و تقسیم‌وغلبه مناسب است.'],
        String.raw`fun factorial(n: Int): Int {
    if (n <= 1) return 1
    return n * factorial(n - 1)
}

fun main() {
    println(factorial(5))
    println(factorial(0))
}`,
        String.raw`120
1`,
        'برای ورودی‌های بزرگ، عمق بازگشت می‌تواند پشته را پر کند؛ در این موارد نسخهٔ حلقه‌ای یا tailrec را بررسی کنید.');

    add(176, 'Tail Recursive Functions', 'تابع بازگشتی دمی تابعی است که فراخوانی بازگشتی آن آخرین کار قبل از بازگشت است. کامپایلر می‌تواند چنین بازگشتی را به حلقه تبدیل کند و از رشد پشته جلوگیری نماید.',
        ['فراخوانی بازگشتی باید آخرین عبارت باشد.', 'نتیجهٔ فراخوانی نباید بعد از بازگشت پردازش شود.', 'این الگو برای جمع تجمعی و شمارش طول لیست مفید است.'],
        String.raw`fun sumTail(list: List<Int>, index: Int = 0, acc: Int = 0): Int {
    if (index == list.size) return acc
    return sumTail(list, index + 1, acc + list[index])
}

fun main() {
    println(sumTail(listOf(1, 2, 3, 4)))
}`,
        String.raw`10`,
        'در tail recursion نتیجه را در پارامتر تجمعی نگه دارید تا لازم نباشد بعد از فراخوانی بازگشتی محاسبه‌ای انجام شود.');

    add(177, 'Tailrec Modifier', 'کلیدواژهٔ tailrec به کامپایلر می‌گوید تابع بازگشتی را بهینه کند و در صورت امکان آن را به حلقه تبدیل نماید. اگر تابع واقعاً دمی نباشد، کامپایلر هشدار می‌دهد و بهینه‌سازی انجام نمی‌شود.',
        ['tailrec قبل از fun نوشته می‌شود.', 'تابع باید مستقیماً خودش را صدا بزند و فراخوانی آخرین عمل باشد.', 'کامپایلر در صورت عدم امکان بهینه‌سازی هشدار می‌دهد.'],
        String.raw`tailrec fun factorial(n: Long, acc: Long = 1): Long {
    if (n <= 1) return acc
    return factorial(n - 1, acc * n)
}

fun main() {
    println(factorial(6))
}`,
        String.raw`720`,
        'tailrec فقط کارایی و مصرف پشته را بهتر می‌کند؛ منطق بازگشتی را باید همچنان درست طراحی کنید.');
})();
