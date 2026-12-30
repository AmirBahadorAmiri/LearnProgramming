(function () {
    const add = kotlinGroup('Kotlin Object-Oriented Programming');

    add(256, 'Kotlin OOP', 'برنامه‌نویسی شی‌گرا در کاتلین با کلاس‌ها، اشیاء، وراثت، اینترفیس‌ها و کپسوله‌سازی انجام می‌شود. کاتلین این مفاهیم را با سینتکس کوتاه‌تر و امنیت نوع بیشتر نسبت به جاوا ارائه می‌دهد.',
        ['کلاس قالب ساخت اشیاء و شیء نمونهٔ واقعی آن است.', 'کاتلین از وراثت تک‌والدی و چند اینترفیس پشتیبانی می‌کند.', 'کپسوله‌سازی با private و protected کنترل دسترسی را ممکن می‌کند.'],
        String.raw`open class Animal(val name: String) {
    open fun sound(): String = "..."
}

class Dog(name: String) : Animal(name) {
    override fun sound(): String = "Woof"
}

fun main() {
    val dog: Animal = Dog("Rex")
    println(dog.name + ": " + dog.sound())
}`,
        String.raw`Rex: Woof`,
        'برای شروع، کلاس‌ها را کوچک و مسئولیت‌ها را روشن نگه دارید.');

    add(257, 'Object-Oriented Programming Concepts', 'برنامه‌نویسی شی‌گرا برنامه را با اشیائی مدل می‌کند که داده و رفتار خود را با هم دارند. مفاهیم اصلی آن کپسوله‌سازی، وراثت، چندریختی و انتزاع هستند.',
        ['کپسوله‌سازی داده را پشت رابط عمومی پنهان می‌کند.', 'وراثت کد مشترک را بین کلاس‌ها به اشتراک می‌گذارد.', 'چندریختی اجازه می‌دهد یک رابط برای چند نوع متفاوت استفاده شود.'],
        String.raw`interface Payment {
    fun pay(amount: Int)
}

class CardPayment : Payment {
    override fun pay(amount: Int) = println("Card paid $amount")
}

fun main() {
    val payment: Payment = CardPayment()
    payment.pay(500)
}`,
        String.raw`Card paid 500`,
        'کاتلین ترجیح می‌دهد به‌جای وراثت پیچیده از ترکیب و اینترفیس استفاده شود.');

    add(258, 'Classes', 'کلاس طرحی برای ساخت اشیاء است که ویژگی‌ها (data) و متدها (behavior) را در خود دارد. در کاتلین کلاس با کلمهٔ class تعریف می‌شود و می‌تواند سازندهٔ اصلی و بدنه داشته باشد.',
        ['کلاس می‌تواند سازندهٔ اصلی در سربرگ و بلوک init داشته باشد.', 'برای ساخت شیء از سازندهٔ کلاس استفاده می‌شود.', 'کلاس‌ها به‌طور پیش‌فرض final هستند.',],
        String.raw`class Book(val title: String, val pages: Int) {
    fun summary(): String = "$title ($pages pages)"
}

fun main() {
    val book = Book("Kotlin Basics", 200)
    println(book.summary())
}`,
        String.raw`Kotlin Basics (200 pages)`,
        'اگر کلاس باید ارث‌بری شود، آن را open اعلام کنید.');

    add(259, 'Objects', 'شیء نمونهٔ ساخته‌شده از یک کلاس است که مقدارهای مستقل خود را در حافظه دارد. ساخت شیء در کاتلین بدون کلمهٔ new و با فراخوانی سازنده انجام می‌شود.',
        ['هر شیء ویژگی‌های مستقل خود را دارد.', 'می‌توان چند شیء از یک کلاس ساخت.', 'دسترسی به اعضاء با نقطه انجام می‌شود.'],
        String.raw`class Counter {
    var count = 0
    fun increment() {
        count++
    }
}

fun main() {
    val first = Counter()
    val second = Counter()
    first.increment()
    first.increment()
    second.increment()
    println(first.count)
    println(second.count)
}`,
        String.raw`2
1`,
        'دو شیء از یک کلاس، وضعیت مشترک ندارند مگر اینکه عضو companion یا object باشد.');

    add(260, 'Class Properties', 'ویژگی‌های کلاس متغیرهایی هستند که وضعیت شیء را نگه می‌دارند. در کاتلین می‌توان ویژگی را در سازندهٔ اصلی با val/var یا در بدنهٔ کلاس تعریف کرد.',
        ['ویژگی val فقط خواندنی و ویژگی var قابل تغییر است.', 'ویژگی‌های سازنده به‌طور خودکار مقداردهی می‌شوند.', 'ویژگی‌های بدنه می‌توانند مقدار اولیه یا مقداردهی در init داشته باشند.'],
        String.raw`class User(val name: String, var age: Int) {
    var active: Boolean = true
}

fun main() {
    val user = User("Sara", 25)
    user.age = 26
    user.active = false
    println("$user.name $user.age $user.active")
}`,
        String.raw`Sara 26 false`,
        'ویژگی‌هایی که نباید از بیرون تغییر کنند را val یا private تعریف کنید.');

    add(261, 'Member Functions', 'تابع عضو تابعی داخل کلاس است که به ویژگی‌های شیء دسترسی دارد و رفتار آن را پیاده‌سازی می‌کند. این توابع با نمونهٔ کلاس صدا زده می‌شوند و می‌توانند به this دسترسی داشته باشند.',
        ['تابع عضو می‌تواند ویژگی‌های همان شیء را بخواند یا تغییر دهد.', 'می‌تواند تابع عضو دیگری را صدا بزند.', 'برای دسترسی از بیرون باید سطح دسترسی مناسب داشته باشد.'],
        String.raw`class Rectangle(val width: Int, val height: Int) {
    fun area(): Int = width * height
    fun isSquare(): Boolean = width == height
    fun summary(): String = "area=" + area() + ", square=" + isSquare()
}

fun main() {
    println(Rectangle(4, 5).summary())
    println(Rectangle(3, 3).summary())
}`,
        String.raw`area=20, square=false
area=9, square=true`,
        'توابع عضو را کوتاه و مبتنی بر یک مسئله نگه دارید تا تست و استفاده از آن‌ها ساده باشد.');

    add(262, 'Constructors', 'سازنده یا constructor بخشی از کلاس است که هنگام ساخت شیء اجرا می‌شود و آن را آمادهٔ استفاده می‌کند. کاتلین سازندهٔ اصلی و سازنده‌های ثانویه دارد.',
        ['سازندهٔ اصلی در سربرگ کلاس و پس از نام آن می‌آید.', 'سازنده‌های ثانویه با constructor تعریف می‌شوند.', 'هر سازندهٔ ثانویه باید در نهایت سازندهٔ اصلی را صدا بزند.'],
        String.raw`class Product(val name: String, val price: Int) {
    var discount: Int = 0
        set(value) {
            field = value.coerceIn(0, 90)
        }
}

fun main() {
    val product = Product("Book", 100)
    product.discount = 120
    println("$product.name $product.price $product.discount")
}`,
        String.raw`Book 100 90`,
        'در صورت امکان از سازندهٔ اصلی با مقادیر پیش‌فرض استفاده کنید و سازنده‌های ثانویه را کم نگه دارید.');

    add(263, 'Primary Constructors', 'سازندهٔ اصلی در سربرگ کلاس نوشته می‌شود و می‌تواند پارامترها را مستقیماً به ویژگی‌های val یا var تبدیل کند. کد اجرایی سازندهٔ اصلی در بلوک init قرار می‌گیرد.',
        ['پارامترهای val/var در سازندهٔ اصلی به ویژگی تبدیل می‌شوند.', 'پارامترهای بدون val/var فقط در init و ویژگی‌ها قابل استفاده‌اند.', 'سازندهٔ اصلی می‌تواند مقدار پیش‌فرض داشته باشد.'],
        String.raw`class Person(val name: String, var age: Int = 0) {
    init {
        require(age >= 0) { "Age must not be negative" }
    }
}

fun main() {
    val person = Person("Sara", 25)
    println(person.name + " " + person.age)
    println(Person("Ali").age)
}`,
        String.raw`Sara 25
0`,
        'سازندهٔ اصلی را ساده نگه دارید و اعتبارسنجی‌های پیچیده را در init یا توابع کارخانه انجام دهید.');

    add(264, 'Secondary Constructors', 'سازندهٔ ثانویه با کلمهٔ constructor داخل بدنهٔ کلاس تعریف می‌شود و باید با this(...) سازندهٔ اصلی یا سازندهٔ دیگری را صدا بزند. این سازنده‌ها برای تبدیل ورودی‌های مختلف به شکل اصلی مفیدند.',
        ['سازندهٔ ثانویه باید سازندهٔ اصلی را صدا بزند.', 'می‌تواند پس از فراخوانی سازنده، ویژگی‌ها را مقداردهی کند.', 'اگر سازندهٔ اصلی وجود ندارد، کاتلین یک سازندهٔ خالی می‌سازد.'],
        String.raw`class Date(val year: Int, val month: Int, val day: Int) {
    constructor(dayOfYear: Int) : this(2025, 1, dayOfYear)
}

fun main() {
    val date = Date(2025, 3, 15)
    val simple = Date(10)
    println(date.year.toString() + "/" + date.month + "/" + date.day)
    println(simple.year.toString() + "/" + simple.month + "/" + simple.day)
}`,
        String.raw`2025/3/15
2025/1/10`,
        'اغلب می‌توان به‌جای سازندهٔ ثانویه از تابع کارخانه (companion object) استفاده کرد.');

    add(265, 'Constructor Parameters', 'پارامترهای سازندهٔ اصلی در سربرگ کلاس می‌آیند. اگر با val یا var علامت‌گذاری شوند به ویژگی تبدیل می‌شوند؛ در غیر این صورت فقط در init و بدنهٔ کلاس در دسترس‌اند.',
        ['پارامتر val/var عضو کلاس می‌شود.', 'پارامتر معمولی در init قابل استفاده است اما از بیرون دیده نمی‌شود.', 'مقدار پیش‌فرض باعث می‌شود فراخواننده بتواند آن را حذف کند.'],
        String.raw`class User(name: String, val age: Int) {
    val displayName: String = name.trim().ifEmpty { "Guest" }
}

fun main() {
    val user = User("  Sara  ", 25)
    println(user.displayName)
    println(user.age)
}`,
        String.raw`Sara
25`,
        'اگر پارامتر فقط برای محاسبهٔ اولیه استفاده می‌شود، لازم نیست آن را ویژگی کلاس کنید.');

    add(266, 'Init Blocks', 'بلوک init درون کلاس قرار می‌گیرد و هنگام ساخت شیء و پس از مقداردهی سازندهٔ اصلی اجرا می‌شود. این بلوک برای اعتبارسنجی و مقداردهی منطق اولیه مناسب است.',
        ['چند بلوک init به ترتیب قرارگیری اجرا می‌شوند.', 'init بعد از سازندهٔ اصلی و مقداردهی ویژگی‌های سربرگ اجرا می‌شود.', 'می‌تواند از this و پارامترهای سازنده استفاده کند.'],
        String.raw`class Account(owner: String, initialBalance: Int) {
    val owner: String = owner.trim()
    var balance: Int = initialBalance
    init {
        require(initialBalance >= 0) { "Balance cannot be negative" }
        println("Account created for $owner")
    }
}

fun main() {
    val account = Account("Sara", 100)
    println(account.balance)
}`,
        String.raw`Account created for Sara
100`,
        'از init برای قوانین ضروری و سریع استفاده کنید؛ منطق سنگین را به تابع جداگانه منتقل کنید.');

    add(267, 'Constructor Overloading', 'بارگذاری بیش‌ازحد سازنده یعنی چند راه برای ساخت یک شیء با پارامترهای متفاوت. کاتلین این کار را با سازنده‌های ثانویه یا مقادیر پیش‌فرض در سازندهٔ اصلی ممکن می‌کند.',
        ['مقادیر پیش‌فرض ساده‌ترین راه برای پشتیبانی از ورودی‌های مختلف هستند.', 'سازنده‌های ثانویه برای تبدیل نوع ورودی کاربرد دارند.', 'کامپایلر بر اساس تعداد و نوع آرگومان‌ها سازنده را انتخاب می‌کند.'],
        String.raw`class Temperature(val celsius: Double) {
    constructor(fahrenheit: Double, isFahrenheit: Boolean) : this(
        if (isFahrenheit) (fahrenheit - 32) * 5 / 9 else fahrenheit
    )
    fun describe(): String = "%.1f C".format(celsius)
}

fun main() {
    println(Temperature(100.0).describe())
    println(Temperature(212.0, true).describe())
}`,
        String.raw`100.0 C
100.0 C`,
        'قبل از اضافه کردن سازندهٔ جدید، بررسی کنید که مقدار پیش‌فرض یا تابع کارخانه مسئله را ساده‌تر حل نمی‌کند.');

    add(268, 'Properties', 'ویژگی یا property در کاتلین جایگزین فیلد و getter/setter سادهٔ جاواست. هر ویژگی با val یا var تعریف می‌شود و به‌طور خودکار متدهای خواندن و نوشتن در بایت‌کد تولید می‌کند.',
        ['val فقط getter دارد و var هم getter و هم setter.', 'ویژگی‌ها می‌توانند در سازنده یا بدنهٔ کلاس تعریف شوند.', 'می‌توان getter و setter سفارشی برای آن‌ها نوشت.'],
        String.raw`class Student {
    var name: String = "Guest"
    val isDefaultName: Boolean
        get() = name == "Guest"
}

fun main() {
    val student = Student()
    println(student.name)
    println(student.isDefaultName)
    student.name = "Sara"
    println(student.isDefaultName)
}`,
        String.raw`Guest
true
false`,
        'ویژگی‌های محاسبه‌شده را با getter تعریف کنید به‌جای نگه داشتن مقدار تکراری.');

    add(269, 'Property Getters', 'getter تابع یا بلوکی است که هنگام خواندن ویژگی اجرا می‌شود. در کاتلین getter ویژگی val/var را می‌توان سفارشی کرد تا مقدار را محاسبه یا تبدیل کند.',
        ['getter با get() تعریف می‌شود و باید مقدار هم‌نوع ویژگی برگرداند.', 'ویژگی محاسبه‌شده معمولاً از field استفاده نمی‌کند.', 'getter روی ویژگی val می‌تواند فقط‌خواندنی باشد.'],
        String.raw`class Rectangle(val width: Int, val height: Int) {
    val area: Int
        get() = width * height
    val description: String
        get() = "Rectangle " + width + "x" + height
}

fun main() {
    val r = Rectangle(3, 4)
    println(r.area)
    println(r.description)
}`,
        String.raw`12
Rectangle 3x4`,
        'ویژگی محاسبه‌شده هر بار هنگام خواندن محاسبه می‌شود؛ اگر محاسبه سنگین است، مقدار را ذخیره یا lazy کنید.');

    add(270, 'Property Setters', 'setter بلوکی است که هنگام مقداردهی به ویژگی var اجرا می‌شود. با setter سفارشی می‌توان مقدار را اعتبارسنجی، تبدیل یا محدود کرد.',
        ['setter با set(value) تعریف می‌شود.', 'برای ذخیرهٔ مقدار نهایی از field استفاده می‌شود.', 'setter فقط برای ویژگی‌های var مجاز است.'],
        String.raw`class User {
    var name: String = ""
        set(value) {
            field = value.trim().ifEmpty { "Guest" }
        }
}

fun main() {
    val user = User()
    user.name = "  Sara  "
    println(user.name)
    user.name = "   "
    println(user.name)
}`,
        String.raw`Sara
Guest`,
        'در setter مقدار را قبل از ذخیره در field اعتبارسنجی یا پاک‌سازی کنید تا شیء همیشه در وضعیت معتبر بماند.');

    add(271, 'Custom Accessors', 'دسترسی‌ساز یا accessor سفارشی به شما اجازه می‌دهد منطق خواندن و نوشتن یک ویژگی را کنترل کنید. می‌توانید فقط getter، فقط setter یا هر دو را سفارشی کنید.',
        ['getter و setter می‌توانند منطق متفاوتی داشته باشند.', 'accessor سفارشی روی ویژگی‌های سازنده نیز تا حدی ممکن است.', 'برای محاسبه‌های ساده و کوتاه از accessor استفاده کنید.'],
        String.raw`class Circle(val radius: Double) {
    var scale: Double = 1.0
        set(value) {
            field = if (value > 0) value else 1.0
        }
    val scaledRadius: Double
        get() = radius * scale
}

fun main() {
    val circle = Circle(5.0)
    circle.scale = 2.0
    println(circle.scaledRadius)
    circle.scale = -3.0
    println(circle.scaledRadius)
}`,
        String.raw`10.0
5.0`,
        'منطق پیچیده را از accessor خارج کنید و در تابع‌های مشخص قرار دهید تا رفتار قابل پیش‌بینی بماند.');

    add(272, 'Backing Fields', 'فیلد پشتیبان یا backing field جایی است که مقدار واقعی یک ویژگی در حافظه ذخیره می‌شود. در کاتلین فقط داخل accessorها می‌توان با شناسهٔ field به آن دسترسی داشت.',
        ['field فقط در getter و setter همان ویژگی در دسترس است.', 'اگر accessor از field استفاده نکند، فیلدی برای آن ویژگی ساخته نمی‌شود.', 'ویژگی‌های محاسبه‌شده معمولاً backing field ندارند.'],
        String.raw`class Product {
    var name: String = ""
        set(value) {
            field = value.trim()
        }
    val nameLength: Int
        get() = name.length
}

fun main() {
    val product = Product()
    product.name = "  Book  "
    println(product.name)
    println(product.nameLength)
}`,
        String.raw`Book
4`,
        'از field فقط در همان accessor استفاده کنید؛ دسترسی مستقیم به آن از جای دیگر ممکن نیست.');

    add(273, 'Backing Properties', 'ویژگی پشتیبان ویژگی خصوصی است که داده را نگه می‌دارد و یک ویژگی عمومی فقط‌خواندنی نمای محدودتری از آن ارائه می‌دهد. این الگو برای محافظت از مجموعه‌های داخلی رایج است.',
        ['ویژگی خصوصی _items لیست داخلی را نگه می‌دارد.', 'ویژگی عمومی getter فقط نمای فقط‌خواندنی می‌دهد.', 'این جداسازی از تغییر ناخواستهٔ داده جلوگیری می‌کند.'],
        String.raw`class Playlist {
    private val _songs = mutableListOf<String>()
    val songs: List<String>
        get() = _songs

    fun add(song: String) {
        _songs.add(song)
    }
}

fun main() {
    val playlist = Playlist()
    playlist.add("Song A")
    playlist.add("Song B")
    println(playlist.songs)
}`,
        String.raw`[Song A, Song B]`,
        'توجه کنید که getter نمای زنده‌ای از _songs برمی‌گرداند؛ برای جداسازی کامل از _songs.toList() استفاده کنید.');

    add(274, 'Late-Initialized Properties', 'ویژگی lateinit به شما اجازه می‌دهد مقداردهی یک ویژگی var غیرnullable را به بعد موکول کنید. این ویژگی برای مقداردهی در چرخهٔ عمر یا تزریق وابستگی مفید است.',
        ['lateinit فقط برای var و نوع‌های غیرnullable و غیرابتدایی مجاز است.', 'قبل از خواندن باید مقداردهی شده باشد وگرنه استثنا رخ می‌دهد.', 'با ::property.isInitialized می‌توان وضعیت مقداردهی را بررسی کرد.'],
        String.raw`class User {
    lateinit var name: String

    fun isReady(): Boolean = ::name.isInitialized
}

fun main() {
    val user = User()
    println(user.isReady())
    user.name = "Sara"
    println(user.isReady())
    println(user.name)
}`,
        String.raw`false
true
Sara`,
        'اگر مقدار ممکن است هیچ‌وقت تعیین نشود، nullable یا مقدار پیش‌فرض امن‌تری انتخاب کنید.');

    add(275, 'Lazy Properties', 'ویژگی lazy با by lazy تعریف می‌شود و مقدار آن فقط در اولین دسترسی محاسبه می‌شود. نتیجه برای دسترسی‌های بعدی ذخیره می‌گردد و thread-safe است.',
        ['by lazy برای val و مقدارهای محاسبه‌شدهٔ گران‌قیمت مناسب است.', 'مقدار در اولین read تولید و سپس cache می‌شود.', 'حالت LazyThreadSafetyMode رفتار هم‌روندی را کنترل می‌کند.'],
        String.raw`class DataService {
    val items: List<String> by lazy {
        println("Loading items...")
        listOf("a", "b", "c")
    }
}

fun main() {
    val service = DataService()
    println("Service created")
    println(service.items)
    println(service.items)
}`,
        String.raw`Service created
Loading items...
[a, b, c]
[a, b, c]`,
        'از lazy برای مقدارهایی استفاده کنید که ممکن است اصلاً استفاده نشوند یا ساختشان زمان‌بر است.');

    add(276, 'Delegated Properties', 'ویژگی واگذارشده کار خواندن و نوشتن ویژگی را به یک شیء delegate می‌سپارد. کاتلین با by و کتابخانهٔ Delegates گزینه‌هایی مانند observable، vetoable و notNull را فراهم می‌کند.',
        ['by lazy و by observable نمونه‌هایی از واگذاری هستند.', 'Delegates.observable پس از تغییر مقدار callback اجرا می‌کند.', 'Delegates.vetoable می‌تواند تغییر را رد کند.'],
        String.raw`import kotlin.properties.Delegates

class User {
    var name: String by Delegates.observable("Guest") { _, old, new ->
        println("$old -> $new")
    }
}

fun main() {
    val user = User()
    println(user.name)
    user.name = "Sara"
    println(user.name)
}`,
        String.raw`Guest
Guest -> Sara
Sara`,
        'برای ویژگی‌های ساده از getter/setter معمولی استفاده کنید و delegation را برای رفتارهای تکراری یا کتابخانه‌ای به کار ببرید.');

    add(277, 'Class Inheritance', 'وراثت در کاتلین با : و فراخوانی سازندهٔ کلاس والد در سربرگ کلاس فرزند انجام می‌شود. کلاس والد باید open باشد و اعضای قابل بازنویسی نیز open یا abstract باشند.',
        ['کلاس فرزند باید سازندهٔ والد را صدا بزند.', 'فقط یک کلاس والد مجاز است، اما چند اینترفیس قابل پیاده‌سازی است.', 'اعضای والد به‌طور پیش‌فرض قابل override نیستند.'],
        String.raw`open class Animal(val name: String) {
    open fun sound(): String = "..."
}

class Cat(name: String) : Animal(name) {
    override fun sound(): String = "Meow"
}

fun main() {
    val cat = Cat("Mimi")
    println(cat.name + ": " + cat.sound())
}`,
        String.raw`Mimi: Meow`,
        'اگر رابطهٔ «is-a» واقعی نبود، به‌جای وراثت از ترکیب یا اینترفیس استفاده کنید.');

    add(278, 'Open Classes', 'کلاس open کلاسی است که می‌توان از آن ارث‌بری کرد. در کاتلین کلاس‌ها به‌طور پیش‌فرض final هستند و برای اجازهٔ وراثت باید open را صریحاً بنویسید.',
        ['open قبل از class قرار می‌گیرد.', 'اعضای قابل بازنویسی نیز باید open باشند.', 'کلاس abstract هم قابل ارث‌بری است.'],
        String.raw`open class Vehicle(val speed: Int) {
    open fun describe(): String = "Speed: $speed"
}

class Car(speed: Int) : Vehicle(speed) {
    override fun describe(): String = "Car " + super.describe()
}

fun main() {
    println(Car(120).describe())
}`,
        String.raw`Car Speed: 120`,
        'فقط کلاس‌هایی را open کنید که از آن‌ها ارث‌بری واقعاً بخشی از طراحی است.');

    add(279, 'Final Classes', 'کلاس final کلاسی است که نمی‌توان از آن ارث‌بری کرد. در کاتلین همهٔ کلاس‌ها به‌طور پیش‌فرض final هستند و می‌توان کلمهٔ final را برای تأکید نوشت.',
        ['final class صراحتاً غیرقابل ارث‌بری است.', 'اعضای یک کلاس final به‌طور پیش‌فرض قابل override نیستند.', 'final به بهینه‌سازی و امنیت طراحی کمک می‌کند.'],
        String.raw`final class Configuration(val mode: String) {
    fun show(): String = "Mode: $mode"
}

fun main() {
    val config = Configuration("prod")
    println(config.show())
}`,
        String.raw`Mode: prod`,
        'اگر کلاس را برای ارث‌بری طراحی نکرده‌اید، آن را final نگه دارید.');

    add(280, 'Abstract Classes', 'کلاس abstract کلاسی است که نمی‌توان از آن شیء ساخت و برای ارائهٔ پایهٔ مشترک و اعضای انتزاعی به کار می‌رود. کلاس‌های فرزند باید اعضای abstract را پیاده‌سازی کنند.',
        ['از کلاس abstract نمی‌توان مستقیم نمونه ساخت.', 'می‌تواند اعضای پیاده‌سازی‌شده و اعضای abstract داشته باشد.', 'کلاس فرزند باید همهٔ اعضای abstract را پیاده‌سازی کند یا خودش abstract باشد.'],
        String.raw`abstract class Shape {
    abstract fun area(): Double
    fun describe(): String = "Area: " + area()
}

class Square(val side: Double) : Shape() {
    override fun area(): Double = side * side
}

fun main() {
    println(Square(3.0).describe())
}`,
        String.raw`Area: 9.0`,
        'برای رابط‌های بدون وضعیت از interface و برای پایهٔ دارای وضعیت یا سازنده از abstract class استفاده کنید.');

    add(281, 'Abstract Members', 'عضو abstract عضوی است که در کلاس abstract اعلان می‌شود اما پیاده‌سازی ندارد و باید در کلاس‌های فرزند پیاده‌سازی شود. اعضای abstract می‌توانند تابع، ویژگی یا هر دو باشند.',
        ['abstract fun بدون بدنه است.', 'abstract val و abstract var باید در فرزند override شوند.', 'کلاس فرزند concrete باید همهٔ اعضای abstract را پیاده‌سازی کند.'],
        String.raw`abstract class Account {
    abstract val id: Int
    abstract fun withdraw(amount: Int)
}

class SavingsAccount(override val id: Int) : Account() {
    var balance = 1000
    override fun withdraw(amount: Int) {
        balance -= amount
    }
}

fun main() {
    val account = SavingsAccount(1)
    account.withdraw(200)
    println(account.id)
    println(account.balance)
}`,
        String.raw`1
800`,
        'اعضای abstract قرارداد کلاس را مشخص می‌کنند؛ از آن‌ها برای مدل‌سازی قابلیت‌های مشترک استفاده کنید.');

    add(282, 'Interfaces', 'اینترفیس قراردادی از اعضای انتزاعی و پیاده‌سازی‌های پیش‌فرض است که کلاس‌ها آن را پیاده‌سازی می‌کنند. کاتلین از چند اینترفیس همزمان و توابع با بدنهٔ پیش‌فرض پشتیبانی می‌کند.',
        ['اینترفیس با interface تعریف می‌شود.', 'اعضای بدون بدنه باید در کلاس پیاده‌سازی شوند.', 'اعضای می‌توانند بدنهٔ پیش‌فرض داشته باشند.'],
        String.raw`interface Greeter {
    fun greet(name: String): String
}

class EnglishGreeter : Greeter {
    override fun greet(name: String): String = "Hello, $name"
}

fun main() {
    val greeter: Greeter = EnglishGreeter()
    println(greeter.greet("Sara"))
}`,
        String.raw`Hello, Sara`,
        'اینترفیس‌ها را کوچک و متمرکز بر توانایی‌ها طراحی کنید؛ الگوی Interface Segregation.');

    add(283, 'Interface Properties', 'اینترفیس می‌تواند ویژگی داشته باشد؛ این ویژگی‌ها abstract هستند یا getter پیش‌فرض دارند. کلاس پیاده‌ساز باید برای ویژگی‌های abstract مقدار یا getter تعریف کند.',
        ['ویژگی abstract در اینترفیس با val یا var اعلان می‌شود.', 'کلاس پیاده‌ساز با override آن را پیاده‌سازی می‌کند.', 'اینترفیس نمی‌تواند backing field داشته باشد.'],
        String.raw`interface Named {
    val name: String
    val label: String
        get() = "Name: $name"
}

class Person(override val name: String) : Named

fun main() {
    val person = Person("Sara")
    println(person.name)
    println(person.label)
}`,
        String.raw`Sara
Name: Sara`,
        'ویژگی‌های اینترفیس را فقط‌خواندنی نگه دارید و پیاده‌سازی‌های پیچیده را در کلاس‌ها قرار دهید.');

    add(284, 'Interface Functions', 'تابع اینترفیس می‌تواند انتزاعی یا دارای پیاده‌سازی پیش‌فرض باشد. کلاس‌ها می‌توانند پیاده‌سازی پیش‌فرض را استفاده یا override کنند.',
        ['تابع بدون بدنه باید در کلاس پیاده‌سازی شود.', 'تابع با بدنه به‌صورت پیش‌فرض در دسترس است.', 'override برای بازنویسی پیاده‌سازی پیش‌فرض لازم است.'],
        String.raw`interface Clickable {
    fun click()
    fun showMessage(): String = "Clicked"
}

class Button : Clickable {
    override fun click() {
        println(showMessage())
    }
}

fun main() {
    Button().click()
}`,
        String.raw`Clicked`,
        'پیاده‌سازی پیش‌فرض را برای رفتارهای مشترک و ساده نگه دارید، نه منطق وابسته به وضعیت کلاس.');

    add(285, 'Interface Inheritance', 'یک اینترفیس می‌تواند اینترفیس دیگری را گسترش دهد و اعضای آن را به قرارداد خود اضافه کند. این کار سلسله‌مراتب اینترفیس‌ها را سازمان‌دهی می‌کند.',
        ['interface Child : Parent اعضای Parent را به ارث می‌برد.', 'کلاس پیاده‌ساز Child باید اعضای هر دو را پیاده کند.', 'اینترفیس می‌تواند از چند اینترفیس دیگر ارث ببرد.'],
        String.raw`interface Readable {
    fun read(): String
}

interface Writable : Readable {
    fun write(text: String)
}

class FileBuffer : Writable {
    private val content = StringBuilder()
    override fun read(): String = content.toString()
    override fun write(text: String) {
        content.append(text)
    }
}

fun main() {
    val file = FileBuffer()
    file.write("Hello")
    println(file.read())
}`,
        String.raw`Hello`,
        'اگر اینترفیس شما اعضای زیادی از اینترفیس دیگر را تکرار می‌کند، ارث‌بری را در نظر بگیرید.');

    add(286, 'Multiple Interface Implementation', 'کاتلین اجازه می‌دهد یک کلاس چند اینترفیس را پیاده‌سازی کند، اما از چند کلاس ارث نمی‌برد. اگر چند اینترفیس عضو هم‌نام با پیاده‌سازی پیش‌فرض داشته باشند، کلاس باید تعارض را حل کند.',
        ['کلاس پس از : اینترفیس‌ها را با کاما می‌آورد.', 'برای فراخوانی پیاده‌سازی هر اینترفیس از super<InterfaceName>.method() استفاده می‌شود.', 'اینترفیس‌ها می‌توانند ویژگی و تابع مشترک داشته باشند.'],
        String.raw`interface A {
    fun show(): String = "A"
}

interface B {
    fun show(): String = "B"
}

class C : A, B {
    override fun show(): String = super<A>.show() + "+" + super<B>.show()
}

fun main() {
    println(C().show())
}`,
        String.raw`A+B`,
        'از پیاده‌سازی چند اینترفیس با عضو هم‌نام زیاد استفاده نکنید؛ نام‌ها را متمایز کنید تا تعارض کم شود.');
})();
