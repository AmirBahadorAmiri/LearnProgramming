(function () {
    const add = kotlinGroup('Kotlin Advanced Language Features');

    add(345, 'Extension Scope', 'دامنهٔ تابع توسعه به فایل، package یا کلاس محل تعریف وابسته است. برای استفاده از تابع در فایل دیگر باید آن را import کرد یا در همان package باشد؛ داخل کلاس نیز می‌توان تابع توسعهٔ عضو تعریف کرد.',
        ['تابع توسعه در سطح فایل برای همان package دیده می‌شود.', 'برای استفاده در جای دیگر import لازم است.', 'تابع توسعهٔ عضو فقط داخل نمونهٔ کلاس قابل دسترسی است.'],
        String.raw`fun String.bracketed(): String = "[$this]"

fun main() {
    println("Hi".bracketed())
}`,
        String.raw`[Hi]`,
        'توابع توسعه را در فایل‌های مرتبط با نوع یا موضوع قرار دهید تا import کردنشان طبیعی باشد.');

    add(346, 'Extension Resolution', 'در زمان فراخوانی، کامپایلر ابتدا عضو واقعی کلاس را بررسی می‌کند و در صورت نبود آن تابع توسعهٔ در دسترس را انتخاب می‌کند. اگر چند تابع توسعه با امضای یکسان وجود داشته باشد، انتخاب بر اساس دامنه و import انجام می‌شود.',
        ['عضو عضو کلاس همیشه بر تابع توسعهٔ هم‌نام اولویت دارد.', 'تابع توسعه به‌صورت استاتیک بر اساس نوع گیرنده انتخاب می‌شود.', 'تابع توسعه در بایت‌کد به تابع استاتیک با پارامتر receiver تبدیل می‌شود.'],
        String.raw`open class Base
class Child : Base()

fun Base.name(): String = "Base"
fun Child.name(): String = "Child"

fun main() {
    val base: Base = Child()
    val child: Child = Child()
    println(base.name())
    println(child.name())
}`,
        String.raw`Base
Child`,
        'چون انتخاب تابع توسعه بر اساس نوع استاتیک است، برای چندریختی واقعی از تابع عضو یا اینترفیس استفاده کنید.');

    add(347, 'Member Extensions', 'تابع توسعهٔ عضو تابعی است که داخل یک کلاس تعریف می‌شود و هم به receiver اضافه و هم به اعضای کلاس میزبان دسترسی دارد. این الگو برای ساخت DSL و builderهای محدودشده مفید است.',
        ['در کلاس host تعریف می‌شود و به اعضای host دسترسی دارد.', 'برای فراخوانی به نمونهٔ host و receiver نیاز دارد.', 'خارج از کلاس فقط از طریق نمونهٔ host قابل استفاده است.'],
        String.raw`class Form {
    val fields = mutableListOf<String>()

    fun String.addField() {
        fields.add(this)
    }
}

fun main() {
    val form = Form()
    with(form) {
        "name".addField()
        "email".addField()
    }
    println(form.fields)
}`,
        String.raw`[name, email]`,
        'member extensionها وابسته به نمونهٔ میزبان‌اند؛ اگر به وضعیت میزبان نیاز ندارید، تابع توسعهٔ سطح فایل ساده‌تر است.');

    add(348, 'Infix Functions', 'تابع infix تابعی است که بدون نقطه و پرانتز میان دو مقدار نوشته می‌شود و خوانایی عبارت‌های شبیه زبان طبیعی را بیشتر می‌کند. این تابع باید عضو کلاس یا extension باشد و دقیقاً یک پارامتر داشته باشد.',
        ['برای تعریف از infix fun استفاده می‌شود.', 'تابع باید یک پارامتر بدون مقدار پیش‌فرض و vararg داشته باشد.', 'تابع infix عضو یا extension است.'],
        String.raw`infix fun Int.times(text: String): String = text.repeat(this)

fun main() {
    println(3 times "ab")
    println("Kotlin" to 2024)
    val result = (5 times "*") + " end"
    println(result)
}`,
        String.raw`ababab
(Kotlin, 2024)
***** end`,
        'infix را برای عملیات طبیعی و خوانا مثل to، and و times به کار ببرید، نه برای هر تابع دوپارامتری.');

    add(349, 'Operator Overloading', 'بارگذاری عملگر یا operator overloading امکان تعریف رفتار عملگرهای استاندارد مانند +، -، *، [] و == را برای کلاس‌های خودتان فراهم می‌کند. تابع باید با operator علامت‌گذاری شده و نام استاندارد داشته باشد.',
        ['plus، minus، times، div عملگرهای حسابی هستند.', 'get و set برای [] استفاده می‌شوند.', 'equals برای == بررسی می‌شود.'],
        String.raw`data class Vector(val x: Int, val y: Int) {
    operator fun plus(other: Vector) = Vector(x + other.x, y + other.y)
    operator fun minus(other: Vector) = Vector(x - other.x, y - other.y)
    operator fun times(scale: Int) = Vector(x * scale, y * scale)
    operator fun get(index: Int): Int = if (index == 0) x else y
}

fun main() {
    val a = Vector(2, 3)
    val b = Vector(1, 4)
    println(a + b)
    println(a - b)
    println(a * 2)
    println(a[1])
}`,
        String.raw`Vector(x=3, y=7)
Vector(x=1, y=-1)
Vector(x=4, y=6)
3`,
        'فقط عملگرهایی را بارگذاری کنید که معنای شهودی و ریاضی روشنی دارند.');

    add(350, 'Destructuring Declarations', 'تجزیه یا destructuring اعلان چند متغیر از یک شیء در یک خط است، مانند val (a, b) = pair. کاتلین از componentN استفاده می‌کند و برای data class، Pair، Map.Entry و لیست‌ها کار می‌کند.',
        ['val (a, b) = obj از component1 و component2 استفاده می‌کند.', 'در حلقه‌ها و لامبداها نیز قابل استفاده است.', 'برای کلاس‌های سفارشی می‌توان operator fun componentN نوشت.'],
        String.raw`data class Point(val x: Int, val y: Int)

fun main() {
    val point = Point(3, 4)
    val (x, y) = point
    println("$x, $y")
    val (first, second) = "a" to "b"
    println("$first $second")
    for ((index, value) in listOf("x", "y").withIndex()) {
        println("$index:$value")
    }
}`,
        String.raw`3, 4
a b
0:x
1:y`,
        'از destructuring برای خوانایی استفاده کنید، اما اگر بیش از چند مقدار دارید نام‌گذاری مستقیم را در نظر بگیرید.');

    add(351, 'Component Functions', 'توابع مؤلفه یا componentN به‌طور خودکار برای data class تولید می‌شوند و امکان destructuring را فراهم می‌کنند. برای کلاس معمولی می‌توانید operator fun component1، component2 و ... را دستی تعریف کنید.',
        ['component1 اولین مقدار را برمی‌گرداند و به همین ترتیب.', 'با operator fun componentN می‌توانید کلاس دلخواه را قابل تجزیه کنید.', 'ترتیب و تعداد componentها باید با نحوهٔ استفاده هماهنگ باشد.'],
        String.raw`class Money(val amount: Int, val currency: String) {
    operator fun component1(): Int = amount
    operator fun component2(): String = currency
}

fun main() {
    val money = Money(500, "USD")
    val (amount, currency) = money
    println("$amount $currency")
    val (justAmount, _) = money
    println(justAmount)
}`,
        String.raw`500 USD
500`,
        'component function را برای کلاس‌های value-like و کوچک معنا دارد؛ برای کلاس‌های بزرگ می‌تواند خوانایی را کم کند.');

    add(352, 'Type Aliases', 'نام مستعار نوع یا typealias نام دیگری برای یک نوع موجود تعریف می‌کند و کد را کوتاه‌تر می‌سازد. typealias نوع جدیدی نمی‌سازد، فقط یک نام جایگزین است و در زمان کامپایل حذف می‌شود.',
        ['typealias UserId = Int نامی برای Int می‌سازد.', 'برای نوع‌های تابعی و جنریک پیچیده مفید است.', 'typealias در سطح فایل/package تعریف می‌شود و نوع جدید نیست.'],
        String.raw`typealias UserId = Int
typealias UserMap = Map<UserId, String>
typealias Callback = (Int, String) -> Unit

fun greet(id: UserId, callback: Callback) {
    callback(id, "Sara")
}

fun main() {
    val users: UserMap = mapOf(1 to "Sara")
    println(users[1])
    greet(2) { id, name -> println("$id:$name") }
}`,
        String.raw`Sara
2:Sara`,
        'typealias خوانایی را زیاد می‌کند اما بررسی نوع واقعی همچنان روی نوع اصلی انجام می‌شود.');

    add(353, 'Inline Classes', 'کلاس inline یا value class نوعی wrapper سبک است که در زمان اجرا تا حد امکان بدون تخصیص شیء استفاده می‌شود. در نسخه‌های جدید کاتلین با @JvmInline value class تعریف می‌شود.',
        ['با @JvmInline و value class تعریف می‌شود.', 'دقیقاً یک ویژگی main باید در سازندهٔ اصلی داشته باشد.', 'می‌تواند متد و ویژگی و اینترفیس داشته باشد.'],
        String.raw`@JvmInline
value class UserId(val value: Int)

fun printUser(id: UserId) {
    println("User $id")
}

fun main() {
    val id = UserId(42)
    printUser(id)
    println(id.value)
}`,
        String.raw`User UserId(value=42)
42`,
        'value class برای ایمنی نوع در شناسه‌ها، واحدها و رشته‌های محدود مناسب است؛ اما جعبه‌بندی در collectionها رخ می‌دهد.');

    add(354, 'Value Classes', 'value class جایگزین نسل جدید inline class است و برای ایجاد نوع‌های سبک و ایمن با یک مقدار پایه استفاده می‌شود. این کلاس در امضاها نوع جدید می‌سازد، اما در runtime در صورت امکان از جعبه‌بندی اجتناب می‌کند.',
        ['value class برای هر نوعی با یک ویژگی main قابل تعریف است.', 'می‌تواند interface را پیاده‌سازی کند.', 'در آرایه‌ها و genericها ممکن است wrapper واقعی تخصیص یابد.'],
        String.raw`@JvmInline
value class Email(val address: String) {
    init {
        require(address.contains("@")) { "Invalid email" }
    }
}

fun send(to: Email) {
    println("Sending to " + to.address)
}

fun main() {
    send(Email("sara@example.com"))
}`,
        String.raw`Sending to sara@example.com`,
        'value class برای اعتبارسنجی سبک و متمایز کردن نوع‌های هم‌شکل عالی است، اما منطق سنگین را در آن نگذارید.');

    add(355, 'Annotation Classes', 'کلاس annotation با annotation class تعریف می‌شود و برای افزودن فراداده به کد استفاده می‌گردد. این کلاس‌ها می‌توانند پارامتر داشته باشند اما نمی‌توانند منطق اجرایی معمولی داشته باشند.',
        ['با annotation class Name(val value: String) تعریف می‌شود.', 'پارامترها فقط از نوع‌های مجاز ثابت هستند.', 'اعضای annotation class نمی‌توانند بدنهٔ اجرایی داشته باشند.'],
        String.raw`annotation class ApiEndpoint(val path: String, val method: String = "GET")

@ApiEndpoint("/users")
fun getUsers(): String = "user list"

@ApiEndpoint(path = "/users", method = "POST")
fun createUser(): String = "created"

fun main() {
    println(getUsers())
    println(createUser())
}`,
        String.raw`user list
created`,
        'annotationها فراداده‌اند و به‌خودی‌خود اجرا نمی‌شوند؛ ابزارها و فریمورک‌ها آن‌ها را در زمان کامپایل یا اجرا می‌خوانند.');

    add(356, 'Annotations', 'حاشیه‌نویسی یا annotation برای علامت‌گذاری کلاس، تابع، ویژگی یا فایل با فراداده به کار می‌رود. کاتلین از annotationهای داخلی مانند Deprecated، OptIn و JvmStatic و annotationهای سفارشی پشتیبانی می‌کند.',
        ['@Name(args) برای اعمال annotation استفاده می‌شود.', 'با @Deprecated می‌توان کد منسوخ را علامت زد.', '@OptIn برای استفاده از APIهای آزمایشی لازم است.'],
        String.raw`@Deprecated("Use newGreet instead", ReplaceWith("newGreet()"))
fun oldGreet(): String = "Hello"

fun newGreet(): String = "Hello from new"

fun main() {
    println(newGreet())
}`,
        String.raw`Hello from new`,
        'annotation جایگزین کامنت نیست؛ اگر ابزار یا فریمورکی آن را نمی‌خواند، کامنت توضیحی معمولاً واضح‌تر است.');

    add(357, 'Annotation Targets', 'هدف annotation یا target مشخص می‌کند annotation به کدام عنصر کد اعمال می‌شود؛ مانند کلاس، تابع، ویژگی، سازنده یا فایل. برای annotation سفارشی می‌توان targetها را با @Target محدود کرد.',
        ['@Target(AnnotationTarget.CLASS) فقط روی کلاس مجاز است.', 'اگر @Target نباشد، همهٔ targets رایج مجاز هستند.', 'AnnotationTarget شامل FUNCTION، PROPERTY، VALUE_PARAMETER و ... است.'],
        String.raw`@Target(AnnotationTarget.CLASS, AnnotationTarget.FUNCTION)
annotation class Marker(val note: String = "")

@Marker("service")
class UserService {
    @Marker("method")
    fun load(): String = "loaded"
}

fun main() {
    println(UserService().load())
}`,
        String.raw`loaded`,
        'target را دقیق محدود کنید تا استفادهٔ نادرست از annotation در زمان کامپایل گرفته شود.');

    add(358, 'Annotation Retention', 'نگهداری annotation یا retention مشخص می‌کند annotation تا چه مرحله‌ای در خروجی کامپایل باقی بماند: منبع، بایت‌کد یا زمان اجرا. برای خواندن annotation در reflection به retention = AnnotationRetention.RUNTIME نیاز دارید.',
        ['SOURCE فقط در سورس دیده می‌شود و در بایت‌کد نیست.', 'BINARY در بایت‌کد هست اما در reflection زمان اجرا دیده نمی‌شود.', 'RUNTIME برای خواندن در زمان اجرا لازم است.'],
        String.raw`annotation class SourceOnly

@Retention(AnnotationRetention.BINARY)
annotation class BinaryOnly

@Retention(AnnotationRetention.RUNTIME)
annotation class RuntimeInfo(val label: String)

@RuntimeInfo("demo")
class Demo

fun main() {
    val info = Demo::class.annotations.filterIsInstance<RuntimeInfo>().firstOrNull()
    println(info?.label)
}`,
        String.raw`demo`,
        'اگر ابزار build یا بازتاب در زمان اجرا annotation را می‌خواند، RUNTIME را فراموش نکنید.');

    add(359, 'Annotation Use-Site Targets', 'در کاتلین یک annotation می‌تواند به جای اعمال روی ویژگی، به getter، setter، field، پارامتر سازنده یا فایل اعمال شود. این کار با use-site target مانند @field:Name یا @get:Name انجام می‌شود.',
        ['@field:Name annotation را روی فیلد پشتیبان می‌گذارد.', '@get:Name روی getter و @set:Name روی setter اعمال می‌شود.', '@file:Name برای کل فایل استفاده می‌شود.'],
        String.raw`@Target(AnnotationTarget.FIELD, AnnotationTarget.PROPERTY_GETTER)
@Retention(AnnotationRetention.RUNTIME)
annotation class Pretty(val label: String)

class User {
    @field:Pretty("db_name")
    @get:Pretty("display_name")
    var name: String = "Sara"
}

fun main() {
    val field = User::class.java.getDeclaredField("name")
    println(field.getAnnotation(Pretty::class.java)?.label)
}`,
        String.raw`db_name`,
        'use-site target را وقتی نیاز دارید که فریمورک جاوا annotation را روی field یا getter مشخصی می‌خواند.');

    add(360, 'Reflection', 'بازتاب یا reflection توانایی بررسی و دستکاری کلاس‌ها، متدها و ویژگی‌ها در زمان اجراست. در کاتلین می‌توان از reflection جاوا یا کتابخانهٔ kotlin-reflect استفاده کرد، اما این کار هزینهٔ اجرا دارد.',
        ['Class references با ::class به اطلاعات نوع دسترسی می‌دهند.', 'javaClass بازتاب جاوا را فراهم می‌کند.', 'برای API کامل کاتلین باید وابستگی kotlin-reflect اضافه شود.'],
        String.raw`class User(val name: String)

fun main() {
    val user = User("Sara")
    println(user::class.simpleName)
    println(user.javaClass.name)
    println(user.javaClass.declaredFields.map { it.name })
}`,
        String.raw`User
User
[name]`,
        'reflection را فقط جایی به کار ببرید که راه ایستای بهتر (generics، interface، annotation processing) وجود ندارد.');

    add(361, 'Kotlin Reflection', 'بازتاب کاتلین با kotlin-reflect و KClass و KProperty و KFunction کار می‌کند و اطلاعات دقیق‌تری از جمله nullability و نوع کاتلینی می‌دهد. این کتابخانه باید به‌عنوان وابستگی اضافه شود.',
        ['KClass با ::class به دست می‌آید.', 'memberProperties ویژگی‌ها را برمی‌گرداند.', 'KProperty1 و KFunction امضای دقیق‌تری دارند.'],
        String.raw`import kotlin.reflect.full.memberProperties

class User(val name: String, val age: Int)

fun main() {
    val kClass = User::class
    println(kClass.simpleName)
    println(kClass.isData)
    val props = kClass.memberProperties.map { it.name }.sorted()
    println(props)
}`,
        String.raw`User
false
[age, name]`,
        'برای استفاده از memberProperties و KClass کامل باید کتابخانهٔ kotlin-reflect در classpath باشد.');

    add(362, 'Class References', 'مرجع کلاس با ::class به دست می‌آید و نوع KClass را می‌دهد. می‌توان از آن برای قابلیت‌های بازتابی، وابستگی‌ها و کار با نوع در زمان اجرا استفاده کرد.',
        ['String::class یک KClass<String> است.', 'obj::class نوع زمان اجرای شیء را می‌دهد.', '::class.java نسخهٔ Class جاوا را فراهم می‌کند.'],
        String.raw`class Product(val id: Int)

fun main() {
    val kClass = Product::class
    println(kClass.simpleName)
    println(kClass.qualifiedName)
    val javaClass = kClass.java
    println(javaClass.simpleName)
    println(Product(1)::class == Product::class)
}`,
        String.raw`Product
Product
Product
true`,
        'برای مقایسهٔ نوع‌ها در زمان اجرا، ::class == ::class معمولاً ساده‌تر از بررسی نام رشته‌ای است.');

    add(363, 'Callable References', 'مرجع فراخوان‌پذیر با :: به تابع، ویژگی یا سازنده اشاره می‌کند و می‌توان آن را به‌عنوان نوع تابعی پاس داد یا فراخوانی کرد. این شکل از lambda کوتاه‌تر است وقتی تابع آماده‌ای وجود دارد.',
        ['::function به تابع سطح بالا اشاره می‌کند.', 'obj::method متد عضو را مرجع می‌کند.', '::ClassName مرجع سازنده است.'],
        String.raw`fun double(n: Int): Int = n * 2

class Greeter(val prefix: String) {
    fun greet(name: String): String = "$prefix $name"
}

fun apply(value: Int, operation: (Int) -> Int): Int = operation(value)

fun main() {
    println(apply(5, ::double))
    val greeter = Greeter("Hi")
    val bound = greeter::greet
    println(bound("Sara"))
}`,
        String.raw`10
Hi Sara`,
        'وقتی تابع موردنیاز از قبل وجود دارد، مرجع فراخوانی را به لامبدای wrapper ترجیح دهید.');

    add(364, 'Property References', 'مرجع ویژگی با ClassName::property یا obj::property به دست می‌آید و نوع KProperty یا KProperty1 را می‌دهد. می‌توانید مقدار را بخوانید، setter را صدا بزنید و اطلاعات بازتابی ویژگی را به دست آورید.',
        ['User::name یک KProperty1<User, String> است.', 'با get(user) مقدار خوانده می‌شود.', 'برای var می‌توان set(user, value) را صدا زد.'],
        String.raw`import kotlin.reflect.KProperty1

class User(var name: String, val age: Int)

fun main() {
    val nameProp: KProperty1<User, String> = User::name
    val user = User("Sara", 25)
    println(nameProp.get(user))
    println(nameProp.name)
    nameProp.set(user, "Mina")
    println(user.name)
}`,
        String.raw`Sara
name
Mina`,
        'property reference برای کدهای عمومی مثل تبدیل داده، اعتبارسنجی و Serialization بسیار کاربردی است.');

    add(365, 'Function References', 'مرجع تابع با ::functionName یا ::methodName ساخته می‌شود و یک شیء تابعی قابل فراخوانی یا پاس دادن است. این مرجع‌ها در توابع مرتبه‌بالا و collection operations جایگاه ویژه‌ای دارند.',
        ['::isEven یک مرجع تابع سطح بالا است.', 'String::uppercase مرجع متد عضو است.', 'می‌توان مرجع متد را با bound receiver نیز ساخت: text::uppercase.'],
        String.raw`fun isEven(n: Int): Boolean = n % 2 == 0

fun main() {
    val numbers = listOf(1, 2, 3, 4, 5)
    val evens = numbers.filter(::isEven)
    println(evens)
    val upper = String::uppercase
    println(upper("kotlin"))
    val text = "hello"
    println(text::uppercase())
}`,
        String.raw`[2, 4]
KOTLIN
HELLO`,
        'مرجع متد عضو را زمانی به کار ببرید که می‌خواهید بدون لامبدا متد را در collection پاس دهید.');

    add(366, 'Java Reflection Interoperability', 'کاتلین روی JVM کاملاً با بازتاب جاوا کار می‌کند؛ از طریق ::class.java و javaClass می‌توان به Field، Method و Constructor دسترسی یافت. این قابلیت برای یکپارچگی با کتابخانه‌های جاوا و ابزارها مفید است.',
        ['KClass.java به Class> جاوا تبدیل می‌شود.', 'getDeclaredMethod و getDeclaredField برای اعضای خاص به کار می‌روند.', 'نام متدها و فیلدهای کاتلین در بایت‌کد ممکن است از سورس متفاوت باشد.'],
        String.raw`import java.lang.reflect.Modifier

class Service {
    fun add(a: Int, b: Int): Int = a + b
}

fun main() {
    val clazz = Service::class.java
    val method = clazz.getDeclaredMethod("add", Int::class.javaPrimitiveType, Int::class.javaPrimitiveType)
    println(Modifier.isPublic(method.modifiers))
    val instance = clazz.getDeclaredConstructor().newInstance()
    println(method.invoke(instance, 2, 3))
}`,
        String.raw`true
5`,
        'وقتی به نام‌های بایت‌کد وابسته می‌شوید، از @JvmName و انعطاف کاتلین آگاه باشید و تست بنویسید.');

    add(367, 'Contracts', 'قرارداد یا contract اطلاعاتی به کامپایلر می‌دهد که تابع چه اثری دارد؛ مثلاً اگر true برگرداند، شرطی برقرار است. این اطلاعات به smart cast و تحلیل بهتر کامپایلر کمک می‌کند و آزمایشی است.',
        ['contract { returns(true) implies (...) } در ابتدای تابع نوشته می‌شود.', 'تابع باید با @OptIn(ExperimentalContracts::class) علامت‌گذاری شود.', 'قرارداد برای توابع inline و شرط‌های null safety کاربرد دارد.'],
        String.raw`import kotlin.contracts.ExperimentalContracts
import kotlin.contracts.contract

@OptIn(ExperimentalContracts::class)
fun isPresent(value: String?): Boolean {
    contract {
        returns(true) implies (value != null)
    }
    return !value.isNullOrEmpty()
}

fun main() {
    val text: String? = "Hi"
    if (isPresent(text)) {
        println(text.length)
    }
}`,
        String.raw`2`,
        'قراردادها با دقت و فقط در کتابخانه‌های عمومی استفاده شوند؛ استفادهٔ نادرست از آن‌ها می‌تواند ایمنی کامپایلر را نقض کند.');

    add(368, 'Context Parameters', 'پارامترهای زمینه یا context parameters امکان تعریف وابستگی‌های ضمنی را برای توابع و ویژگی‌ها فراهم می‌کنند؛ مثلاً یک سرویس لاگ که در امضای تابع هست اما لازم نیست هر بار صریح پاس داده شود. این قابلیت در نسخه‌های جدید به‌صورت آزمایشی با پرچم کامپایلر فعال می‌شود.',
        ['اعلان با context(name: Type) پیش از fun می‌آید.', 'از پارامتر زمینه درون تابع با نام آن استفاده می‌شود.', 'فعال‌سازی نیازمند پرچم -Xcontext-parameters و استفاده از API آزمایشی است.'],
        String.raw`class Logger {
    fun info(message: String) = println("[INFO] $message")
}

// Requires -Xcontext-parameters
context(logger: Logger)
fun report(total: Int) {
    logger.info("total=$total")
}

fun main() {
    val logger = Logger()
    with(logger) {
        report(42)
    }
}`,
        String.raw`[INFO] total=42`,
        'تا زمانی که این ویژگی پایدار نشده، وابستگی‌ها را صریح پاس دهید یا از receiver و پارامتر معمولی استفاده کنید.');

    add(369, 'Context-Sensitive Resolution', 'حل حساس به زمینه یا context-sensitive resolution به کامپایلر اجازه می‌دهد نام‌هایی مانند enum یا مقدار ثابت را بر اساس نوع مورد انتظار در زمینه پیدا کند. این قابلیت نوشتن نام کامل را در برخی موقعیت‌ها کوتاه می‌کند و به صورت آزمایشی معرفی شده است.',
        ['کامپایلر بر اساس نوع مورد انتظار نام را حل می‌کند.', 'برای enumها و ثابت‌ها مفید است اما نیاز به دقت دارد.', 'این ویژگی باید در پروژه‌ها با پرچم مربوط فعال شود.'],
        String.raw`enum class Color { RED, GREEN, BLUE }

// With context-sensitive resolution enabled, the qualifier may be omitted:
fun favorite(): Color = GREEN

fun main() {
    val color = favorite()
    println(color)
    println(color.name)
}`,
        String.raw`GREEN
GREEN`,
        'تا پایدار شدن کامل، نام کامل نوع یا import را صریح بنویسید تا کد در نسخه‌های مختلف کامپایلر قابل فهم بماند.');

    add(370, 'DSL Construction', 'ساخت DSL یا زبان دامنه‌ویژه یعنی طراحی APIای که با syntax شبیه زبان طبیعی، پیکربندی را ممکن کند. کاتلین با lambdaهای دارای receiver، @DslMarker، infix و نام‌گذاری مناسب این کار را بسیار آسان می‌کند.',
        ['lambda گیرنده‌دار (T.() -> Unit) امکان دسترسی مستقیم به اعضا را می‌دهد.', '@DslMarker از دسترسی ناخواسته به scope بیرونی جلوگیری می‌کند.', 'توابع infix و نام‌های طبیعی خوانایی DSL را بالا می‌برند.'],
        String.raw`class PersonBuilder {
    var name = ""
    var age = 0
    fun build() = "$name ($age)"
}

fun person(block: PersonBuilder.() -> Unit): String {
    val builder = PersonBuilder()
    builder.block()
    return builder.build()
}

fun main() {
    val text = person {
        name = "Sara"
        age = 25
    }
    println(text)
}`,
        String.raw`Sara (25)`,
        'DSL زمانی ارزش دارد که پیکربندی‌های پیچیده و تکراری را خوانا کند؛ برای یک شیء ساده سازندهٔ معمولی بهتر است.');

    add(371, 'Type-Safe Builders', 'سازنده‌های نوع‌امن با استفاده از توابع و کلاس‌های تایپ‌دار، ساختارهای تودرتو را به‌صورت ایمن می‌سازند؛ مثل ساخت HTML یا پیکربندی گراف. کاتلین با lambdaهای گیرنده‌دار و @DslMarker از خطاهای ساختاری جلوگیری می‌کند.',
        ['هر بخش DSL نوع مشخص خود را دارد.', '@DslMarker از ترکیب اشتباه scopeها جلوگیری می‌کند.', 'خروجی نهایی پس از build به شکل تغییرناپذیر ساخته می‌شود.'],
        String.raw`@DslMarker
annotation class HtmlDsl

@HtmlDsl
class Div {
    val children = mutableListOf<String>()
    fun p(text: String) { children.add("<p>$text</p>") }
}

fun div(block: Div.() -> Unit): String {
    val d = Div()
    d.block()
    return "<div>" + d.children.joinToString("") + "</div>"
}

fun main() {
    val html = div {
        p("Hello")
        p("Kotlin")
    }
    println(html)
}`,
        String.raw`<div><p>Hello</p><p>Kotlin</p></div>`,
        'builderهای نوع‌امن را در پروژه‌های واقعی با تست‌های کامل همراه کنید تا خطاهای ساختاری سریع مشخص شوند.');
})();
