(function () {
    const add = kotlinGroup('Kotlin Advanced Language Features');

    add(317, 'Kotlin Generics', 'جنریک‌ها به شما اجازه می‌دهند کلاس‌ها و توابع را با نوع‌های مختلف بازاستفاده کنید و امنیت نوع را حفظ نمایید. به‌جای نوشتن نسخه‌های جداگانه برای Int، String و غیره، یک نوع پارامتری می‌نویسید.',
        ['پارامتر نوع درون <> تعریف می‌شود؛ مانند <T>.', 'کامپایلر نوع واقعی را در محل استفاده بررسی می‌کند.', 'جنریک‌ها در زمان اجرا به دلیل type erasure حذف می‌شوند.'],
        String.raw`class Box<T>(val value: T)

fun main() {
    val intBox = Box(10)
    val strBox = Box("Kotlin")
    println(intBox.value)
    println(strBox.value)
}`,
        String.raw`10
Kotlin`,
        'از جنریک برای کدهایی استفاده کنید که منطق یکسان و نوع متفاوت دارند.');

    add(318, 'Generic Classes', 'کلاس جنریک کلاسی است که یک یا چند پارامتر نوع می‌گیرد و می‌تواند در ویژگی‌ها و متدها از آن‌ها استفاده کند. در محل ساخت شیء نوع واقعی مشخص می‌شود.',
        ['پارامتر نوع پس از نام کلاس می‌آید: class Name<T>.', 'می‌توان چند پارامتر نوع داشت.', 'نوع پارامتر در سازنده و اعضا قابل استفاده است.'],
        String.raw`class PairBox<A, B>(val first: A, val second: B) {
    fun describe(): String = "$first / $second"
}

fun main() {
    val box = PairBox("age", 25)
    println(box.first)
    println(box.second)
    println(box.describe())
}`,
        String.raw`age
25
age / 25`,
        'اگر نوع‌ها از آرگومان‌ها قابل استنتاج‌اند، نوشتن <> در محل ساخت لازم نیست.');

    add(319, 'Generic Functions', 'تابع جنریک تابعی است که یک نوع پارامتر دارد و می‌تواند با نوع‌های مختلف کار کند. پارامتر نوع پس از fun و پیش از نام تابع در <> قرار می‌گیرد.',
        ['شکل اعلان: fun <T> name(value: T): T.', 'نوع T معمولاً از آرگومان‌ها استنتاج می‌شود.', 'می‌توان نوع را صریح نوشت: name<String>(...).'],
        String.raw`fun <T> identity(value: T): T = value

fun <T> firstOrNull(list: List<T>): T? = list.firstOrNull()

fun main() {
    println(identity(5))
    println(identity("text"))
    println(firstOrNull(listOf(1, 2, 3)))
    println(firstOrNull(emptyList<String>()))
}`,
        String.raw`5
text
1
null`,
        'تابع‌های جنریک را زمانی بنویسید که رفتار به نوع وابسته نیست؛ در غیر این صورت نوع مشخص را ترجیح دهید.');

    add(320, 'Generic Interfaces', 'اینترفیس جنریک قراردادی با پارامتر نوع است که کلاس‌های پیاده‌ساز می‌توانند نوع مشخص یا پارامتر نوع خود را به آن بدهند. این الگو در کتابخانهٔ استاندارد مانند List<T> و Comparable<T> رایج است.',
        ['interface Repository<T> نوع T را به متدها می‌دهد.', 'پیاده‌ساز می‌تواند نوع مشخص یا جنریک باشد.', 'می‌توان چند اینترفیس جنریک را پیاده‌سازی کرد.'],
        String.raw`interface Repository<T> {
    fun findById(id: Int): T?
    fun save(item: T)
}

class InMemoryRepo<T> : Repository<T> {
    private val items = mutableListOf<T>()
    override fun findById(id: Int): T? = items.getOrNull(id)
    override fun save(item: T) { items.add(item) }
}

fun main() {
    val repo = InMemoryRepo<String>()
    repo.save("first")
    println(repo.findById(0))
    println(repo.findById(5))
}`,
        String.raw`first
null`,
        'برای انتزاع ذخیره‌سازی و تست، اینترفیس جنریک از کلاس concrete انعطاف‌پذیرتر است.');

    add(321, 'Type Parameters', 'پارامتر نوع نامی است مثل T که به‌عنوان جای‌نگهدار نوع در کلاس، تابع یا اینترفیس به کار می‌رود. می‌توان آن را محدود کرد و به آن نام معنادار داد.',
        ['نام‌های رایج T، K، V و E هستند.', 'هر پارامتر نوع می‌تواند حد بالا داشته باشد.', 'در توابع چندپارامتری، ترتیب پارامترها مهم است.'],
        String.raw`fun <K, V> buildEntry(key: K, value: V): String = "$key=$value"

fun <T : Comparable<T>> maxOfTwo(a: T, b: T): T = if (a > b) a else b

fun main() {
    println(buildEntry("port", 8080))
    println(maxOfTwo(3, 7))
    println(maxOfTwo("apple", "pear"))
}`,
        String.raw`port=8080
7
pear`,
        'نام پارامتر نوع را معنادار انتخاب کنید؛ T برای یک نوع عمومی و K/V برای نقشه مناسب‌اند.');

    add(322, 'Multiple Type Constraints', 'در کاتلین هر پارامتر نوع فقط یک حد بالا می‌تواند داشته باشد، اما می‌توان از چند bound با where استفاده کرد. این کار نوع T را ملزم می‌کند چند اینترفیس را همزمان پیاده‌سازی کند.',
        ['where برای فهرست کردن چند شرط روی یک نوع به کار می‌رود.', 'همهٔ boundها با : و اینترفیس‌ها مشخص می‌شوند.', 'می‌توان روی چند پارامتر نوع نیز where گذاشت.'],
        String.raw`interface Identifiable { val id: Int }
interface Named { val name: String }

fun <T> describe(item: T): String where T : Identifiable, T : Named {
    return item.id.toString() + ":" + item.name
}

class User(override val id: Int, override val name: String) : Identifiable, Named

fun main() {
    println(describe(User(1, "Sara")))
}`,
        String.raw`1:Sara`,
        'اگر ترکیب اینترفیس‌ها مکرر است، یک اینترفیس والد بسازید یا از typealias کمک بگیرید.');

    add(323, 'Upper Bounds', 'حد بالا یا upper bound مشخص می‌کند نوع پارامتر باید از یک نوع مشخص ارث ببرد یا آن را پیاده‌سازی کند. این محدودیت باعث می‌شود متدهای آن نوع درون بدنهٔ جنریک قابل استفاده باشند.',
        ['حد بالا با : پس از پارامتر نوع نوشته می‌شود.', 'T : Number اجازه می‌دهد از متدهای Number استفاده شود.', 'حد بالای پیش‌فرض Any? است.'],
        String.raw`fun <T : Number> sumList(items: List<T>): Double {
    var total = 0.0
    for (item in items) {
        total += item.toDouble()
    }
    return total
}

fun main() {
    println(sumList(listOf(1, 2, 3)))
    println(sumList(listOf(1.5, 2.5)))
}`,
        String.raw`6.0
4.0`,
        'حد بالا را فقط وقتی اضافه کنید که به اعضای آن نوع نیاز دارید یا می‌خواهید ورودی‌ها محدود شوند.');

    add(324, 'Generic Type Inference', 'استنتاج نوع جنریک یعنی کامپایلر نوع پارامتر را از آرگومان‌ها یا زمینه خودش به دست می‌آورد. این ویژگی نوشتن نوع صریح در محل فراخوانی را حذف می‌کند.',
        ['اگر همهٔ آرگومان‌ها نوع یکسان بدهند، نوع استنتاج می‌شود.', 'در صورت ابهام باید type argument را صریح نوشت.', 'نوع متغیر مقصد در استنتاج نقش دارد.'],
        String.raw`fun <T> List<T>.secondOrNull(): T? = getOrNull(1)

fun main() {
    val numbers = listOf(10, 20, 30)
    println(numbers.secondOrNull())
    val names: List<String> = listOf("Ali", "Sara")
    println(names.secondOrNull())
    val empty: List<Int> = emptyList()
    println(empty.secondOrNull())
}`,
        String.raw`20
Sara
null`,
        'اگر کامپایلر نتوانست نوع را استنتاج کند، type argument صریح را در تابع یا نوع متغیر مشخص کنید.');

    add(325, 'Variance', 'واریانس یا variance مشخص می‌کند آیا نوع جنریک با زیرنوع‌های پارامتر خود سازگار است یا نه. در کاتلین out برای تولید (خواندن) و in برای مصرف (نوشتن) به کار می‌رود.',
        ['out نوع را covariant می‌کند (فقط خروجی امن).', 'in نوع را contravariant می‌کند (فقط ورودی امن).', 'بدون modifier نوع invariant است.'],
        String.raw`class Producer<out T>(private val value: T) {
    fun produce(): T = value
}

fun main() {
    val strings: Producer<String> = Producer("Sara")
    val anyProducer: Producer<Any> = strings
    println(anyProducer.produce())
}`,
        String.raw`Sara`,
        'قاعدهٔ ساده: اگر فقط می‌خوانید out، اگر فقط می‌نویسید in و اگر هر دو را انجام می‌دهید بدون modifier.');

    add(326, 'Covariance', 'کوواریانس یعنی اگر A زیرنوع B باشد، Box<A> نیز زیرنوع Box<B> باشد. کاتلین این کار را با out روی پارامتر نوع در محل اعلان یا استفاده فراهم می‌کند.',
        ['out T تضمین می‌کند T فقط در موقعیت خروجی ظاهر شود.', 'List<out E> در کتابخانهٔ استاندارد covariant است.', 'MappedList<out T> می‌تواند جایگزین List<Any> شود.'],
        String.raw`fun printAll(items: List<Any>) {
    for (item in items) {
        println(item)
    }
}

fun main() {
    val names: List<String> = listOf("Sara", "Ali")
    printAll(names)
    val nums: List<Int> = listOf(1, 2)
    printAll(nums)
}`,
        String.raw`Sara
Ali
1
2`,
        'List فقط خواندنی covariant است، اما MutableList به دلیل امکان نوشتن invariant است.');

    add(327, 'Contravariance', 'ضدکوواریانس عکس کوواریانس است: اگر A زیرنوع B باشد، Consumer<B> زیرنوع Consumer<A> می‌شود. کاتلین با in روی پارامتر نوع امکان مصرف‌کننده‌های امن‌تر را می‌دهد.',
        ['in T فقط در موقعیت ورودی قابل استفاده است.', 'Comparator<in T> نمونهٔ معروف کتابخانهٔ استاندارد است.', 'Consumer<Any> می‌تواند جای Consumer<String> بنشیند.'],
        String.raw`class Consumer<in T> {
    fun consume(value: T) {
        println("Consumed: $value")
    }
}

fun main() {
    val anyConsumer = Consumer<Any>()
    val stringConsumer: Consumer<String> = anyConsumer
    stringConsumer.consume("Hello")
}`,
        String.raw`Consumed: Hello`,
        'in برای رابط‌هایی مناسب است که فقط داده را دریافت و پردازش می‌کنند.');

    add(328, 'Invariance', 'نامتغیری یا invariance یعنی نوع جنریک فقط با همان نوع پارامتر دقیق سازگار است. در کاتلین هر ژنریک بدون out یا in نامتغیر است و Box<String> زیرنوع Box<Any> نیست.',
        ['MutableList<String> زیرنوع MutableList<Any> نیست.', 'این محدودیت از نوشتن نوع نادرست در مجموعه جلوگیری می‌کند.', 'برای تبدیل امن به کپی یا تبدیل صریح نیاز دارید.'],
        String.raw`fun main() {
    val strings = mutableListOf("a", "b")
    val anyList: List<Any> = strings
    println(anyList)
    val copy: MutableList<Any> = strings.toMutableList()
    copy.add(42)
    println(copy)
}`,
        String.raw`[a, b]
[a, b, 42]`,
        'وقتی به مجموعه‌ای تغییرپذیر نوع عمومی می‌دهید، کپی بسازید تا از افزودن نوع نادرست جلوگیری شود.');

    add(329, 'Declaration-Site Variance', 'واریانس محل اعلان یعنی out یا in را هنگام تعریف کلاس یا اینترفیس مشخص می‌کنیم. این modifier برای همهٔ استفاده‌های آن نوع اعمال می‌شود.',
        ['class Source<out T> فقط T را برمی‌گرداند.', 'class Sink<in T> فقط T را می‌گیرد.', 'این واریانس در تعریف نوع بررسی می‌شود.'],
        String.raw`interface Source<out T> {
    fun next(): T
}

interface Sink<in T> {
    fun put(item: T)
}

fun main() {
    val source: Source<String> = object : Source<String> {
        override fun next(): String = "item"
    }
    val anySource: Source<Any> = source
    println(anySource.next())
}`,
        String.raw`item`,
        'اگر واریانس ذاتی نوع است، آن را در محل اعلان تعریف کنید تا همهٔ کد مصرف‌کننده سود ببرد.');

    add(330, 'Use-Site Variance', 'واریانس محل استفاده یعنی در محل نوع مشخص می‌کنیم out یا in اعمال شود، مثل Array<out Any>. این روش برای نوع‌هایی که ذاتاً invariant هستند یا کتابخانه‌های جاوا مفید است.',
        ['می‌توان out را در محل نوع نوشت: Box<out Number>.', 'type projection اجازه می‌دهد از type argument خاصی استفاده شود.', 'واریانس محل استفاده در هر تابع قابل تنظیم است.'],
        String.raw`fun copyInto(source: Array<out Any>, destination: Array<Any>) {
    for (i in source.indices) {
        destination[i] = source[i]
    }
}

fun main() {
    val strings = arrayOf("a", "b")
    val anys = arrayOf<Any>("", "")
    copyInto(strings, anys)
    println(anys.contentToString())
}`,
        String.raw`[a, b]`,
        'اگر واریانس فقط در یک تابع خاص لازم است، واریانس محل استفاده مناسب‌تر از تغییر کلاس است.');

    add(331, 'Star Projections', 'پروجکشن ستاره‌ای با * نشان داده می‌شود و یعنی نوع پارامتر ناشناخته است. از List<*> وقتی استفاده می‌کنیم که فقط به خواص عمومی نوع (بدون مصرف T) نیاز داریم.',
        ['List<*> می‌تواند هر لیستی باشد.', 'خواندن عنصر از List<*> نوع Any? می‌دهد.', 'نوشتن در MutableList<*> به دلیل ناشناخته بودن نوع محدود است.'],
        String.raw`fun printSize(list: List<*>) {
    println("size=" + list.size)
    println(list.firstOrNull())
}

fun main() {
    printSize(listOf(1, 2, 3))
    printSize(listOf("a", "b"))
    val map: Map<*, *> = mapOf("x" to 1)
    println(map.size)
}`,
        String.raw`size=3
1
size=2
a
1`,
        'پروجکشن ستاره‌ای آن را به‌عنوان نوع ایمن جایگزین Any? برای ژنریک‌های ناشناخته به کار ببرید.');

    add(332, 'Type Erasure', 'حذف نوع یا type erasure یعنی در JVM اطلاعات type argumentها در زمان اجرا وجود ندارد. بنابراین نمی‌توان داخل کد معمولی بررسی کرد که یک شیء دقیقاً List<String> است یا List<Int>، چون هر دو در زمان اجرا List هستند.',
        ['در زمان اجرا List<String> و List<Int> هر دو List هستند.', 'is List<String> بدون reified مجاز نیست.', 'می‌توان به‌جای آن از reified یا بررسی عناصر استفاده کرد.'],
        String.raw`fun main() {
    val strings: List<String> = listOf("a", "b")
    val ints: List<Int> = listOf(1, 2)
    println(strings is List<*>)
    println(ints is List<*>)
    println(strings.javaClass == ints.javaClass)
}`,
        String.raw`true
true
true`,
        'وقتی به نوع واقعی generic در زمان اجرا نیاز دارید، تابع inline با reified T بنویسید.');

    add(333, 'Reified Type Parameters', 'پارامتر نوع reified در توابع inline باعث می‌شود نوع T در زمان اجرا در دسترس باشد و بتوان عملیاتی مثل is T یا ::class انجام داد. این یکی از راه‌های عبور از محدودیت type erasure است.',
        ['تابع باید inline باشد.', 'با reified می‌توان از T در بررسی نوع استفاده کرد.', 'فقط نوع‌های کامل و قابل استفاده در محل فراخوانی کار می‌کنند.'],
        String.raw`inline fun <reified T> isA(value: Any): Boolean = value is T

inline fun <reified T> List<Any>.filterType(): List<T> = filterIsInstance<T>()

fun main() {
    println(isA<String>("Hi"))
    println(isA<Int>("Hi"))
    println(listOf(1, "a", 2, "b").filterType<String>())
}`,
        String.raw`true
false
[a, b]`,
        'reified را در توابع کوتاه کمکی مثل type checking و تبدیل مجموعه به کار ببرید.');

    add(334, 'Kotlin Delegation', 'واگذاری در کاتلین دو شکل اصلی دارد: واگذاری پیاده‌سازی اینترفیس به شیء دیگر با by، و واگذاری ویژگی‌ها به delegate. هر دو کد boilerplate را حذف می‌کنند.',
        ['class Logger(delegate: Printer) : Printer by delegate', 'ویژگی‌ها با by lazy یا by observable واگذار می‌شوند.', 'می‌توانید متدهای واگذارشده را override کنید.'],
        String.raw`interface Printer {
    fun print(message: String)
}

class ConsolePrinter : Printer {
    override fun print(message: String) = println("PRINT: $message")
}

class Logger(printer: Printer) : Printer by printer

fun main() {
    val logger = Logger(ConsolePrinter())
    logger.print("Hello")
}`,
        String.raw`PRINT: Hello`,
        'واگذاری اینترفیس برای ترکیب بدون boilerplate مناسب است و تست را با جایگزینی delegate ساده می‌کند.');

    add(335, 'Delegated Properties', 'ویژگی واگذارشده ویژگی‌ای است که منطق getter و setter آن به یک شیء جداگانه سپرده می‌شود. کاتلین با by این کار را انجام می‌دهد و delegate می‌تواند رفتارهای قابل استفادهٔ مجدد فراهم کند.',
        ['شکل آن val/var name: Type by delegate است.', 'کتابخانهٔ Delegates چند پیاده‌سازی آماده دارد.', 'می‌توانید delegate سفارشی با getValue و setValue بسازید.'],
        String.raw`import kotlin.properties.Delegates

class Settings {
    var theme: String by Delegates.observable("light") { _, old, new ->
        println("theme: $old -> $new")
    }
}

fun main() {
    val settings = Settings()
    println(settings.theme)
    settings.theme = "dark"
}`,
        String.raw`light
theme: light -> dark`,
        'قبل از نوشتن delegate سفارشی، گزینه‌های آمادهٔ Lazy، Observable و Vetoable را بررسی کنید.');

    add(336, 'Lazy Delegation', 'واگذاری تنبل با by lazy مقدار ویژگی را فقط در اولین دسترسی محاسبه و سپس نگه می‌دارد. این روش برای مقدارهای گران‌قیمت یا وابسته به منابع مناسب است و فقط برای val کار می‌کند.',
        ['by lazy فقط روی val مجاز است.', 'مقدار پس از اولین خواندن cache می‌شود.', 'حالت هم‌روندی پیش‌فرض SYNCHRONIZED است.'],
        String.raw`class Report {
    val summary: String by lazy {
        println("computing...")
        "Generated report"
    }
}

fun main() {
    val report = Report()
    println("created")
    println(report.summary)
    println(report.summary)
}`,
        String.raw`created
computing...
Generated report
Generated report`,
        'اگر مقدار lazy ممکن است هرگز استفاده نشود یا محاسبه‌اش سنگین است، این delegate را انتخاب کنید.');

    add(337, 'Observable Delegation', 'واگذاری قابل مشاهده با Delegates.observable ساخته می‌شود و هر بار که مقدار ویژگی تغییر کند یک callback با مقدار قدیم و جدید اجرا می‌کند. این ابزار برای ثبت تغییرات و به‌روزرسانی UI مفید است.',
        ['observable مقدار اولیه و تابع callback می‌گیرد.', 'callback پس از تغییر مقدار اجرا می‌شود.', 'نمی‌تواند تغییر را متوقف کند.'],
        String.raw`import kotlin.properties.Delegates

class Counter {
    var value: Int by Delegates.observable(0) { _, old, new ->
        println("$old -> $new")
    }
}

fun main() {
    val counter = Counter()
    counter.value = 1
    counter.value = 5
    println(counter.value)
}`,
        String.raw`0 -> 1
1 -> 5
5`,
        'برای واکنش به تغییرات در UI، کتابخانه‌ها معمولاً StateFlow یا observable property می‌دهند؛ observable برای منطق ساده کافی است.');

    add(338, 'Vetoable Delegation', 'واگذاری قابل وتو با Delegates.vetoable تغییر مقدار را قبل از اعمال بررسی می‌کند و اگر شرط برقرار نباشد، تغییر را رد می‌کند. callback باید Boolean برگرداند: true برای اجازه و false برای جلوگیری.',
        ['vetoable مقدار اولیه و تابع تصمیم می‌گیرد.', 'اگر تابع false برگرداند، مقدار قبلی حفظ می‌شود.', 'برای اعتبارسنجی ویژگی‌ها مفید است.'],
        String.raw`import kotlin.properties.Delegates

class Account {
    var balance: Int by Delegates.vetoable(0) { _, old, new ->
        new >= 0
    }
}

fun main() {
    val account = Account()
    account.balance = 100
    println(account.balance)
    account.balance = -50
    println(account.balance)
}`,
        String.raw`100
100`,
        'vetoable برای محدودیت‌های ساده و محلی مناسب است؛ قوانین پیچیده کسب‌وکار را در متد یا سرویس قرار دهید.');

    add(339, 'Map-Backed Delegation', 'می‌توان یک ویژگی را به یک Map واگذار کرد تا مقدار آن از کلید هم‌نام یا کلید دلخواه در Map خوانده و نوشته شود. این الگو برای پیکربندی پویا، JSON و آبجکت‌های داده مفید است.',
        ['val user = mapOf("name" to "Sara")', 'یک ویژگی می‌تواند مقدار را از map[key] بخواند.', 'در MutableMap مقدارها قابل تغییر و ذخیره‌اند.'],
        String.raw`class UserProfile(val attributes: MutableMap<String, Any?>) {
    var name: String by attributes
    var age: Int by attributes
}

fun main() {
    val profile = UserProfile(mutableMapOf("name" to "Sara", "age" to 25))
    println(profile.name)
    println(profile.age)
    profile.age = 26
    println(profile.attributes)
}`,
        String.raw`Sara
25
{name=Sara, age=26}`,
        'اگر ویژگی‌ها در Map با نام‌های متفاوت ذخیره می‌شوند از delegate سفارشی با getValue و setValue استفاده کنید.');

    add(340, 'Local Delegated Properties', 'ویژگی‌های محلی نیز می‌توانند delegate داشته باشند؛ برای مثال یک متغیر محلی lazy که فقط هنگام استفاده محاسبه می‌شود. این امکان در توابع نیز در دسترس است.',
        ['متغیر محلی با by lazy قابل تعریف است.', 'متغیر محلی mutable می‌تواند observable یا delegate سفارشی داشته باشد.', 'لازم نیست delegate در سطح کلاس باشد.'],
        String.raw`fun main() {
    val expensiveValue: String by lazy {
        println("computing local")
        "result"
    }
    println("start")
    println(expensiveValue)
    println(expensiveValue)
}`,
        String.raw`start
computing local
result
result`,
        'برای محاسبهٔ محلی گران‌قیمت که ممکن است استفاده نشود، lazy محلی کد را تمیز نگه می‌دارد.');

    add(341, 'Custom Property Delegates', 'می‌توانید delegate سفارشی بسازید که قرارداد getValue و setValue را پیاده‌سازی می‌کند. برای ویژگی val فقط getValue و برای var هر دو متد لازم است و می‌توان operator fun تعریف کرد.',
        ['getValue(thisRef, property): T را پیاده‌سازی کنید.', 'برای var، setValue(thisRef, property, value) لازم است.', 'می‌توان از KProperty برای دسترسی به نام ویژگی استفاده کرد.'],
        String.raw`import kotlin.reflect.KProperty

class UpperCaseDelegate {
    private var value = ""
    operator fun getValue(thisRef: Any?, property: KProperty<*>): String = value
    operator fun setValue(thisRef: Any?, property: KProperty<*>, value: String) {
        this.value = value.uppercase()
    }
}

class User {
    var name: String by UpperCaseDelegate()
}

fun main() {
    val user = User()
    user.name = "sara"
    println(user.name)
}`,
        String.raw`SARA`,
        'delegate سفارشی را برای رفتارهای تکرارشونده مثل trim، کدگذاری یا cache بسازید و تست کنید.');

    add(342, 'Kotlin Extensions', 'افزونه‌ها یا extensions به شما امکان می‌دهند به یک نوع موجود بدون تغییر آن یا ارث‌بری، تابع یا ویژگی جدید اضافه کنید. این قابلیت کدهای کمکی را روی نوع‌های کتابخانه‌ای و جاوا ممکن می‌کند.',
        ['توابع توسعه در محل استفاده شبیه متد عضو عمل می‌کنند.', 'ویژگی‌های توسعه فقط از طریق getter/setter کار می‌کنند.', 'افزونه‌ها در واقع تابع سطح بالا با receiver هستند.'],
        String.raw`fun String.withPrefix(prefix: String): String = prefix + this
fun Int.squared(): Int = this * this

fun main() {
    println("Kotlin".withPrefix("> "))
    println(5.squared())
}`,
        String.raw`> Kotlin
25`,
        'تابع توسعه را وقتی بسازید که عملیات طبیعی روی نوع است و تغییر کلاس اصلی در اختیار شما نیست.');

    add(343, 'Extension Functions', 'تابع توسعه تابعی است که با نوع گیرنده تعریف می‌شود و داخل آن this به شیء گیرنده اشاره دارد. این تابع نمی‌تواند به اعضای private کلاس دسترسی داشته باشد و در صورت هم‌نامی، عضو کلاس اولویت دارد.',
        ['شکل اعلان: fun Receiver.name(params): Return { ... }.', 'داخل تابع، this همان شیء است.', 'تابع توسعه در فایل مربوطه یا package قابل import است.'],
        String.raw`fun String.isPalindrome(): Boolean {
    val cleaned = this.lowercase()
    return cleaned == cleaned.reversed()
}

fun main() {
    println("level".isPalindrome())
    println("kotlin".isPalindrome())
}`,
        String.raw`true
false`,
        'توابع توسعه را در فایل‌های نزدیک به نوع یا موضوعشان قرار دهید تا پیدا و import کردنشان ساده باشد.');

    add(344, 'Extension Properties', 'ویژگی توسعه به نوع موجود ویژگی اضافه می‌کند اما نمی‌تواند backing field داشته باشد. بنابراین باید getter (و برای var، setter) را صریح بنویسید و مقدار را از اعضای موجود محاسبه کنید.',
        ['ویژگی توسعه با val/var Receiver.name تعریف می‌شود.', 'همیشه باید get() یا set() داشته باشد.', 'نمی‌تواند مقدار را در خود ذخیره کند.'],
        String.raw`val String.lastChar: Char
    get() = this[length - 1]

val List<Int>.sumEven: Int
    get() = filter { it % 2 == 0 }.sum()

fun main() {
    println("Kotlin".lastChar)
    println(listOf(1, 2, 3, 4).sumEven)
}`,
        String.raw`n
6`,
        'ویژگی توسعه برای محاسبه‌های سادهٔ مشتق‌شده مناسب است، نه برای نگه داشتن وضعیت.');
})();
