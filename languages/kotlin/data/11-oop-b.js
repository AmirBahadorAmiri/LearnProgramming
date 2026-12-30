(function () {
    const add = kotlinGroup('Kotlin Object-Oriented Programming');

    add(287, 'Method Overriding', 'بازنویسی متد یعنی کلاس فرزند پیاده‌سازی جدیدی برای متدی که در والد open یا abstract بوده ارائه دهد. در کاتلین باید کلمهٔ override را صریحاً بنویسید.',
        ['متد والد باید open، abstract یا override باشد.', 'در فرزند از override استفاده می‌شود.', 'متد override شده به‌طور پیش‌فرض open است مگر با final override بسته شود.'],
        String.raw`open class Animal {
    open fun sound(): String = "..."
}

class Bird : Animal() {
    override fun sound(): String = "Tweet"
    final override fun toString(): String = "Bird"
}

fun main() {
    val bird = Bird()
    println(bird.sound())
    println(bird)
}`,
        String.raw`Tweet
Bird`,
        'قبل از override، قرارداد والد را در نظر بگیرید؛ متد فرزند باید همان معنا را حفظ کند.');

    add(288, 'Property Overriding', 'ویژگی‌های کلاس والد را در صورت open یا abstract بودن می‌توان در فرزند بازنویسی کرد. ویژگی override شده می‌تواند مقداردهی یا getter سفارشی داشته باشد.',
        ['ویژگی والد باید open یا abstract باشد.', 'در فرزند با override تعریف می‌شود.', 'می‌توان val را در فرزند با getter متفاوت پیاده‌سازی کرد.'],
        String.raw`open class Person {
    open val role: String = "Person"
}

class Student : Person() {
    override val role: String = "Student"
}

class Teacher : Person() {
    override val role: String
        get() = "Teacher"
}

fun main() {
    println(Student().role)
    println(Teacher().role)
}`,
        String.raw`Student
Teacher`,
        'ویژگی‌های override را فقط‌خواندنی (val) نگه دارید مگر اینکه تغییر رفتار والد واقعاً لازم باشد.');

    add(289, 'Super Keyword', 'کلمهٔ super به اعضای کلاس والد یا اینترفیس والد دسترسی می‌دهد. برای فراخوانی پیاده‌سازی والد در متد override شده یا حل تعارض چند اینترفیس از super استفاده می‌شود.',
        ['super.method() متد والد را صدا می‌زند.', 'super<InterfaceName>.method() پیاده‌سازی اینترفیس مشخص را صدا می‌زند.', 'می‌توان در سازندهٔ فرزند نیز super(...) را صدا زد.'],
        String.raw`open class Vehicle {
    open fun start(): String = "Vehicle started"
}

class ElectricCar : Vehicle() {
    override fun start(): String = super.start() + " silently"
}

fun main() {
    println(ElectricCar().start())
}`,
        String.raw`Vehicle started silently`,
        'فقط وقتی super را صدا بزنید که به رفتار والد نیاز دارید؛ در غیر این صورت override کامل گویاتر است.');

    add(290, 'This Keyword', 'کلمهٔ this به شیء یا گیرندهٔ فعلی اشاره می‌کند. در کلاس برای دسترسی به اعضای خود، در سازنده‌های ثانویه برای فراخوانی سازندهٔ دیگر و در توابع توسعه برای شیء گیرنده استفاده می‌شود.',
        ['this.name وقتی پارامتر هم‌نام وجود دارد ویژگی را مشخص می‌کند.', 'this() سازندهٔ دیگر همان کلاس را صدا می‌زند.', 'در تابع توسعه، this شیء گیرنده است.'],
        String.raw`class Person(name: String) {
    val name: String = name.trim()
    fun introduce(): String = "I am $name"
}

fun String.shout(): String = this.uppercase() + "!"

fun main() {
    val person = Person("  Sara  ")
    println(person.introduce())
    println("hello".shout())
}`,
        String.raw`I am Sara
HELLO!`,
        'وقتی پارامتر و ویژگی هم‌نام هستند، استفاده از this.name ابهام را از بین می‌برد.');

    add(291, 'Visibility Modifiers', 'سطح دسترسی یا visibility modifier تعیین می‌کند اعضای کلاس از کجا قابل استفاده باشند. کاتلین چهار سطح public، private، protected و internal دارد.',
        ['public پیش‌فرض است و از همه‌جا قابل دسترسی است.', 'private دسترسی را به کلاس یا فایل محدود می‌کند.', 'internal دسترسی را به همان ماژول محدود می‌کند.'],
        String.raw`class BankAccount {
    private var balance = 0
    fun deposit(amount: Int) {
        balance += amount
    }
    fun balance(): Int = balance
}

fun main() {
    val account = BankAccount()
    account.deposit(100)
    println(account.balance())
}`,
        String.raw`100`,
        'کم‌ترین سطح دسترسی لازم را انتخاب کنید؛ این کار API کلاس را کوچک‌تر و امن‌تر می‌کند.');

    add(292, 'Public Modifier', 'سطح دسترسی public پیش‌فرض در کاتلین است و عضو از هر جایی که کلاس یا فایل قابل دسترسی باشد قابل استفاده است. نوشتن public اختیاری است اما می‌تواند قصد را روشن کند.',
        ['اعضای public در API عمومی کلاس دیده می‌شوند.', 'برای تابع‌های عمومی، امضا و نام باید پایدار و روشن باشد.', 'public را برای اعضایی که نباید بیرون استفاده شوند انتخاب نکنید.'],
        String.raw`class Greeter {
    fun greet(name: String): String = "Hello, $name"
}

class Document {
    private var text = ""
    fun write(value: String) {
        text += value
    }
    fun read(): String = text
}

fun main() {
    println(Greeter().greet("Sara"))
    val doc = Document()
    doc.write("Hi")
    println(doc.read())
}`,
        String.raw`Hello, Sara
Hi`,
        'هر عضو public بخشی از قرارداد کلاس است؛ تغییر آن می‌تواند کد مصرف‌کننده را بشکند.');

    add(293, 'Private Modifier', 'عضو private فقط داخل همان کلاس قابل دسترسی است (و در سطح فایل، داخل همان فایل). این سطح دسترسی برای پنهان کردن جزئیات پیاده‌سازی و داده‌های داخلی استفاده می‌شود.',
        ['ویژگی private از بیرون کلاس دیده نمی‌شود.', 'تابع private برای منطق داخلی کلاس استفاده می‌شود.', 'در سطح فایل، private یعنی فقط همان فایل.'],
        String.raw`class PasswordValidator {
    private fun hasDigit(value: String): Boolean = value.any { it.isDigit() }

    fun isValid(value: String): Boolean {
        return value.length >= 6 && hasDigit(value)
    }
}

fun main() {
    val validator = PasswordValidator()
    println(validator.isValid("abc123"))
    println(validator.isValid("abcdef"))
}`,
        String.raw`true
false`,
        'منطق‌های کمکی که از بیرون استفاده نمی‌شوند را private کنید تا سطح API کوچک بماند.');

    add(294, 'Protected Modifier', 'عضو protected در خود کلاس و کلاس‌های فرزند قابل دسترسی است، اما از بیرون کلاس نه. این سطح برای اعضایی است که بخشی از قرارداد وراثت هستند.',
        ['protected از داخل کلاس و ارث‌برها قابل دسترسی است.', 'کلاس‌های غیرمرتبط به آن دسترسی ندارند.', 'در سطح فایل یا اینترفیس معنای protected محدود است.'],
        String.raw`open class Base {
    protected fun secret(): String = "hidden"
}

class Child : Base() {
    fun reveal(): String = secret()
}

fun main() {
    println(Child().reveal())
}`,
        String.raw`hidden`,
        'protected فقط وقتی معنا دارد که کلاس برای وراثت طراحی شده باشد؛ در غیر این صورت از private استفاده کنید.');

    add(295, 'Internal Modifier', 'عضو internal در سراسر ماژول فعلی قابل دسترسی است، اما از ماژول‌های دیگر نه. در Gradle هر ماژول یک unit مستقل است و internal برای APIهای داخلی کتابخانه‌ها یا ماژول‌ها مناسب است.',
        ['internal بین ماژول‌های مختلف قابل دسترسی نیست.', 'در یک ماژول، مانند public عمل می‌کند.', 'برای پنهان کردن جزئیات از مصرف‌کنندگان خارجی کتابخانه مفید است.'],
        String.raw`class ModuleApi {
    internal fun internalValue(): String = "internal"
    fun publicValue(): String = internalValue()
}

fun main() {
    val api = ModuleApi()
    println(api.internalValue())
    println(api.publicValue())
}`,
        String.raw`internal
internal`,
        'internal را برای بخش‌هایی از کتابخانه به کار ببرید که بین ماژول‌های خودتان مشترک‌اند اما جزو API عمومی نیستند.');

    add(296, 'Access Modifiers', 'دسترسی‌سازها یا access modifiers کنترل می‌کنند چه کسی می‌تواند عضو را بخواند یا تغییر دهد. کاتلین علاوه بر تغییر سطح دسترسی کل عضو، امکان محدود کردن setter را نیز می‌دهد.',
        ['public و private و protected و internal سطوح اصلی هستند.', 'می‌توان setter را private کرد تا مقدار فقط از داخل کلاس تغییر کند.', 'سطح دسترسی اعضای سازنده را می‌توان با modifier مشخص کرد.'],
        String.raw`class Counter {
    var value: Int = 0
        private set

    fun increment() {
        value++
    }
}

fun main() {
    val counter = Counter()
    counter.increment()
    println(counter.value)
}`,
        String.raw`1`,
        'برای ویژگی‌هایی که فقط از داخل کلاس تغییر می‌کنند، setter را private کنید تا تغییر کنترل‌شده باشد.');

    add(297, 'Encapsulation', 'کپسوله‌سازی یعنی پنهان کردن وضعیت داخلی شیء و ارائهٔ روش‌های کنترل‌شده برای تعامل با آن. این اصل از تغییر ناخواسته جلوگیری می‌کند و پیاده‌سازی را قابل تغییر نگه می‌دارد.',
        ['ویژگی‌های داخلی را private تعریف می‌کنیم.', 'عملیات مجاز را از طریق متدهای عمومی ارائه می‌دهیم.', 'قوانین تغییر وضعیت در یک نقطه متمرکز می‌شوند.'],
        String.raw`class Temperature {
    private var celsius: Double = 0.0

    fun setCelsius(value: Double) {
        if (value >= -273.15) {
            celsius = value
        }
    }

    fun getCelsius(): Double = celsius
    fun getFahrenheit(): Double = celsius * 9 / 5 + 32
}

fun main() {
    val t = Temperature()
    t.setCelsius(25.0)
    println(t.getFahrenheit())
}`,
        String.raw`77.0`,
        'کپسوله‌سازی به این معنی نیست که همه‌چیز getter و setter داشته باشد؛ فقط عملیات معنادار را عمومی کنید.');

    add(298, 'Inheritance', 'وراثت به کلاس فرزند اجازه می‌دهد ویژگی‌ها و رفتار کلاس والد را به ارث ببرد و در صورت نیاز آن‌ها را بازنویسی یا گسترش دهد. این کار از تکرار کد جلوگیری می‌کند.',
        ['کلاس فرزند از والد open یا abstract ارث می‌برد.', 'می‌توان اعضای open را override کرد.', 'با is می‌توان بررسی کرد شیء از نوع والد است یا نه.'],
        String.raw`open class Employee(val name: String) {
    open fun role(): String = "Employee"
}

class Manager(name: String) : Employee(name) {
    override fun role(): String = "Manager"
}

fun main() {
    val people: List<Employee> = listOf(Employee("Ali"), Manager("Sara"))
    for (person in people) {
        println(person.name + " is " + person.role())
    }
}`,
        String.raw`Ali is Employee
Sara is Manager`,
        'وراثت را وقتی به کار ببرید که رابطهٔ «is-a» واقعی وجود دارد؛ در غیر این صورت ترکیب را ترجیح دهید.');

    add(299, 'Polymorphism', 'چندریختی یا polymorphism اجازه می‌دهد همان نوع یا متد در کلاس‌های مختلف رفتار متفاوتی داشته باشد. کاتلین با override و اینترفیس‌ها این امکان را فراهم می‌کند.',
        ['متغیر از نوع کلاس والد یا اینترفیس می‌تواند به نمونهٔ فرزند اشاره کند.', 'متد فراخوانی‌شده بر اساس نوع واقعی شیء در زمان اجرا انتخاب می‌شود.', 'این ویژگی کدهای عمومی و قابل گسترش می‌سازد.'],
        String.raw`open class Shape {
    open fun area(): Double = 0.0
}

class Rectangle(val w: Double, val h: Double) : Shape() {
    override fun area(): Double = w * h
}

class Circle(val r: Double) : Shape() {
    override fun area(): Double = 3.14 * r * r
}

fun main() {
    val shapes: List<Shape> = listOf(Rectangle(3.0, 4.0), Circle(1.0))
    for (shape in shapes) {
        println(shape.area())
    }
}`,
        String.raw`12.0
3.14`,
        'چندریختی وقتی قدرتمند است که کد مصرف‌کننده به‌جای بررسی نوع، با قرارداد مشترک کار کند.');

    add(300, 'Data Classes', 'کلاس داده یا data class کلاسی است که عمدتاً برای نگه داشتن داده ساخته می‌شود و کاتلین به‌طور خودکار equals، hashCode، toString، copy و componentN را برای آن تولید می‌کند.',
        ['حداقل یک پارامتر در سازندهٔ اصلی لازم است.', 'پارامترها باید val یا var باشند.', 'کلاس داده نمی‌تواند abstract، open، sealed یا inner باشد.'],
        String.raw`data class Product(val id: Int, val name: String, val price: Int)

fun main() {
    val product = Product(1, "Book", 100)
    println(product)
    println(product.name)
    println(product == Product(1, "Book", 100))
}`,
        String.raw`Product(id=1, name=Book, price=100)
Book
true`,
        'اگر رفتار کلاس پیچیده است یا نیاز به ارث‌بری دارد، کلاس معمولی گزینهٔ مناسب‌تری است.');

    add(301, 'Data Class Functions', 'کلاس داده توابع تولیدشدهٔ مفیدی دارد: toString برای نمایش خوانا، equals و hashCode برای مقایسه و استفاده در مجموعه‌ها، copy برای ساخت نسخهٔ تغییر‌یافته و componentN برای تجزیه.',
        ['copy(property = newValue) نسخهٔ جدید با تغییر بخشی از ویژگی‌ها می‌سازد.', 'equals بر اساس ویژگی‌های سازندهٔ اصلی مقایسه می‌کند.', 'toString خروجی خوانا با نام کلاس و ویژگی‌ها می‌دهد.'],
        String.raw`data class User(val id: Int, val name: String, val active: Boolean)

fun main() {
    val user = User(1, "Sara", true)
    val renamed = user.copy(name = "Sara A.")
    val disabled = user.copy(active = false)
    println(renamed)
    println(disabled)
    println(user == renamed)
    println(user)
}`,
        String.raw`User(id=1, name=Sara A., active=true)
User(id=1, name=Sara, active=false)
false
User(id=1, name=Sara, active=true)`,
        'از copy برای تغییر immutableها استفاده کنید؛ خود شیء اصلی دست‌نخورده می‌ماند.');

    add(302, 'Destructuring Data Classes', 'کلاس داده با تولید توابع component1، component2 و غیره امکان تجزیه یا destructuring را فراهم می‌کند. می‌توانید مقادیر یک شیء را در یک خط به چند متغیر نسبت دهید.',
        ['val (id, name) = user ویژگی‌ها را استخراج می‌کند.', 'در حلقه‌ها نیز می‌توان اعضای کلاس داده را تجزیه کرد.', 'برای ویژگی‌های بی‌استفاده از _ استفاده کنید.'],
        String.raw`data class Employee(val id: Int, val name: String, val department: String)

fun main() {
    val employee = Employee(7, "Sara", "Engineering")
    val (id, name, _) = employee
    println("$id $name")

    val employees = listOf(Employee(1, "Ali", "Sales"), Employee(2, "Mina", "HR"))
    for ((empId, empName) in employees) {
        println("$empId: $empName")
    }
}`,
        String.raw`7 Sara
1: Ali
2: Mina`,
        'destructuring برای خوانایی خوب است، اما اگر تعداد ویژگی‌ها زیاد شد نام‌گذاری مستقیم خواناتر است.');

    add(303, 'Enum Classes', 'کلاس شمارشی یا enum class نوعی است که مجموعه‌ای محدود از مقادیر ثابت را تعریف می‌کند. هر مقدار یک نمونهٔ singleton از کلاس enum است و می‌تواند ویژگی و رفتار داشته باشد.',
        ['اعضای enum با کاما جدا می‌شوند.', 'enum می‌تواند سازنده، ویژگی و متد داشته باشد.', 'با when می‌توان روی همهٔ مقادیر enum شاخه‌بندی کامل ایجاد کرد.'],
        String.raw`enum class Direction {
    NORTH, SOUTH, EAST, WEST
}

fun main() {
    val direction = Direction.NORTH
    println(direction)
    println(direction.name)
    println(Direction.valueOf("WEST"))
    println(Direction.entries)
}`,
        String.raw`NORTH
NORTH
WEST
[NORTH, SOUTH, EAST, WEST]`,
        'entries از کاتلین ۱.۹ اضافه شده و جایگزین مدرن values() است.');

    add(304, 'Enum Constants', 'هر ثابت enum یک نمونهٔ منحصربه‌فرد از کلاس enum است و می‌تواند پارامترهای سازنده بگیرد. ویژگی‌های ثابت‌ها از طریق سازنده تعریف می‌شوند.',
        ['ثابت‌ها می‌توانند آرگومان سازنده داشته باشند.', 'هر ثابت می‌تواند متد خود را override کند.', 'name و ordinal ویژگی‌های ذاتی هر ثابت هستند.'],
        String.raw`enum class Color(val hex: String) {
    RED("#FF0000"),
    GREEN("#00FF00"),
    BLUE("#0000FF");

    fun isPrimary(): Boolean = this != GREEN
}

fun main() {
    println(Color.RED.hex)
    println(Color.GREEN.isPrimary())
    println(Color.BLUE.ordinal)
}`,
        String.raw`#FF0000
false
2`,
        'سازندهٔ enum به‌طور پیش‌فرض private است و فقط ثابت‌ها می‌توانند آن را صدا بزنند.');

    add(305, 'Enum Class Functions', 'کلاس‌های enum می‌توانند متدهای معمولی و متدهای انتزاعی داشته باشند. هر ثابت می‌تواند بسته به رفتار موردنیاز، متد را پیاده‌سازی کند.',
        ['متدهای مشترک در بدنهٔ enum تعریف می‌شوند.', 'می‌توان از each constant override برای رفتار خاص استفاده کرد.', 'entries برای پیمایش همهٔ ثابت‌ها مناسب است.'],
        String.raw`enum class Operation {
    ADD {
        override fun apply(a: Int, b: Int) = a + b
    },
    MULTIPLY {
        override fun apply(a: Int, b: Int) = a * b
    };

    abstract fun apply(a: Int, b: Int): Int
}

fun main() {
    println(Operation.ADD.apply(3, 4))
    println(Operation.MULTIPLY.apply(3, 4))
    println(Operation.entries.map { it.name })
}`,
        String.raw`7
12
[ADD, MULTIPLY]`,
        'برای توابع ساده‌تر، متد مشترک با when یا ویژگی سازنده از overrideهای تکراری خواناتر است.');

    add(306, 'Sealed Classes', 'کلاس sealed سلسله‌مراتب بسته‌ای از نوع‌ها را تعریف می‌کند؛ همهٔ زیرکلاس‌ها باید در همان فایل یا پکیج تعریف شوند. این ویژگی when جامع و مدل‌سازی وضعیت‌ها را بسیار امن می‌کند.',
        ['زیرکلاس‌های sealed باید در همان فایل/پکیج باشند.', 'when روی sealed بدون else می‌تواند جامع باشد.', 'برای نمایش وضعیت‌ها مثل Success/Error مناسب است.'],
        String.raw`sealed class Result {
    data class Success(val data: String) : Result()
    data class Error(val message: String) : Result()
}

fun handle(result: Result): String = when (result) {
    is Result.Success -> "OK: " + result.data
    is Result.Error -> "ERROR: " + result.message
}

fun main() {
    println(handle(Result.Success("Saved")))
    println(handle(Result.Error("Failed")))
}`,
        String.raw`OK: Saved
ERROR: Failed`,
        'sealed برای سلسله‌مراتب‌های کوچک و بسته مثل وضعیت شبکه یا نتیجهٔ عملیات ایده‌آل است.');

    add(307, 'Sealed Interfaces', 'اینترفیس sealed نسخهٔ اینترفیسی سلسله‌مراتب بسته است و به کلاس‌ها اجازه می‌دهد چند اینترفیس دیگر را هم پیاده‌سازی کنند. همهٔ پیاده‌سازها باید در همان ماژول و فایل/پکیج تعریف شوند.',
        ['برخلاف sealed class، پیاده‌سازی‌کننده می‌تواند کلاس معمولی، object یا data class باشد.', 'when روی sealed interface نیز می‌تواند جامع باشد.', 'برای نوع‌های جمعی (sum types) انعطاف بیشتری از sealed class دارد.'],
        String.raw`sealed interface Shape

data class Circle(val radius: Double) : Shape
data class Rectangle(val width: Double, val height: Double) : Shape

fun area(shape: Shape): Double = when (shape) {
    is Circle -> 3.14 * shape.radius * shape.radius
    is Rectangle -> shape.width * shape.height
}

fun main() {
    println(area(Circle(2.0)))
    println(area(Rectangle(3.0, 4.0)))
}`,
        String.raw`12.56
12.0`,
        'اگر پیاده‌سازها باید از کلاس دیگری هم ارث ببرند یا ساختار آزادتری داشته باشند، sealed interface را انتخاب کنید.');

    add(308, 'Nested Classes', 'کلاس تودرتو کلاسی است که داخل کلاس دیگری تعریف می‌شود و به‌طور پیش‌فرض static است؛ یعنی برای ساخت آن به نمونهٔ کلاس بیرونی نیاز نیست و به اعضای نمونهٔ بیرونی دسترسی ندارد.',
        ['کلاس nested با نام Outer.Nested شناخته می‌شود.', 'به اعضای static یا companion کلاس بیرونی دسترسی دارد.', 'برای گروه‌بندی کلاس‌های کمکی مرتبط مفید است.'],
        String.raw`class Outer {
    class Nested {
        fun message(): String = "Nested class"
    }
}

fun main() {
    val nested = Outer.Nested()
    println(nested.message())
}`,
        String.raw`Nested class`,
        'اگر کلاس داخلی باید به نمونهٔ بیرونی دسترسی داشته باشد، به‌جای nested از inner استفاده کنید.');

    add(309, 'Inner Classes', 'کلاس inner کلاسی است که داخل کلاس بیرونی تعریف می‌شود و با کلمهٔ inner مشخص می‌گردد. این کلاس به نمونهٔ کلاس بیرونی وابسته است و به اعضای آن دسترسی مستقیم دارد.',
        ['برای ساخت inner باید ابتدا نمونهٔ کلاس بیرونی ساخته شود.', 'inner به this@Outer و ویژگی‌های نمونهٔ بیرونی دسترسی دارد.', 'هنگام استفاده باید Outer().Inner() نوشته شود.'],
        String.raw`class Outer(val name: String) {
    inner class Inner {
        fun greet(): String = "Hello $name"
    }
}

fun main() {
    val outer = Outer("Sara")
    val inner = outer.Inner()
    println(inner.greet())
}`,
        String.raw`Hello Sara`,
        'inner شیء بیرونی را نگه می‌دارد؛ اگر به آن نیاز ندارید از nested استفاده کنید تا حافظه کمتری مصرف شود.');

    add(310, 'Anonymous Objects', 'شیء بی‌نام با object : Type { ... } یا object { ... } ساخته می‌شود و برای پیاده‌سازی سریع یک اینترفیس یا ایجاد شیء موقت بدون تعریف کلاس نام‌دار کاربرد دارد.',
        ['object : Interface پیاده‌سازی بی‌نام می‌سازد.', 'object { ... } شیئی با اعضای سفارشی و بدون نوع نام‌دار است.', 'نوع بی‌نام فقط در محدودهٔ متغیر خود قابل استفاده است.'],
        String.raw`fun main() {
    val runnable = object : Runnable {
        override fun run() {
            println("Running in anonymous object")
        }
    }
    runnable.run()

    val point = object {
        val x = 3
        val y = 4
    }
    println(point.x + point.y)
}`,
        String.raw`Running in anonymous object
7`,
        'اگر منطق بی‌نام چند بار استفاده می‌شود یا طولانی است، آن را به کلاس یا object نام‌دار تبدیل کنید.');

    add(311, 'Object Declarations', 'اعلان object یک singleton است که با کلمهٔ object تعریف می‌شود. این شیء در اولین دسترسی ساخته می‌شود و فقط یک نمونه دارد و می‌تواند اعضای ثابت و متد داشته باشد.',
        ['object Name { ... } یک نمونهٔ یکتا می‌سازد.', 'به اعضای آن با Name.member دسترسی دارید.', 'برای تنظیمات، سرویس‌های بی‌حالت و الگوی singleton مناسب است.'],
        String.raw`object AppLogger {
    var count = 0
    fun log(message: String) {
        count++
        println("[$count] $message")
    }
}

fun main() {
    AppLogger.log("Started")
    AppLogger.log("Finished")
}`,
        String.raw`[1] Started
[2] Finished`,
        'object وضعیت سراسری دارد؛ از آن برای داده‌های تغییرپذیر زیاد استفاده نکنید تا تست‌پذیری حفظ شود.');

    add(312, 'Object Expressions', 'عبارت object یک شیء بی‌نام از یک نوع یا رابط را در همان محل ایجاد می‌کند. این ابزار برای پیاده‌سازی سریع callback، comparator و شنونده‌ها رایج است.',
        ['object : Type { ... } می‌تواند اعضای Type را override کند.', 'می‌توان چند اینترفیس را در یک عبارت پیاده‌سازی کرد.', 'شیء حاصل در متغیر قابل نگه‌داری است.'],
        String.raw`fun main() {
    val comparator = object : Comparator<Int> {
        override fun compare(a: Int, b: Int): Int = b - a
    }
    val numbers = listOf(1, 5, 3)
    println(numbers.sortedWith(comparator))
}`,
        String.raw`[5, 3, 1]`,
        'برای comparatorهای ساده، compareBy یا sortedByDescending خواناتر از object expression است.');

    add(313, 'Companion Objects', 'شیء همراه یا companion object عضوی است که به کلاس وابسته است و می‌توان بدون ساخت نمونه به اعضای آن دسترسی داشت. این جایگزین کاتلینی برای اعضای static جاواست.',
        ['با companion object داخل کلاس تعریف می‌شود.', 'اعضای آن با ClassName.member صدا زده می‌شوند.', 'هر کلاس فقط یک companion object می‌تواند داشته باشد.'],
        String.raw`class User(val name: String) {
    companion object {
        const val TABLE = "users"
        fun create(name: String): User = User(name)
    }
}

fun main() {
    val user = User.create("Sara")
    println(user.name)
    println(User.TABLE)
}`,
        String.raw`Sara
users`,
        'برای توابع کارخانه و ثابت‌های مرتبط با کلاس از companion object استفاده کنید، اما آن را به انبار منطق تبدیل نکنید.');

    add(314, 'Singleton Pattern', 'الگوی singleton تضمین می‌کند از یک کلاس فقط یک نمونه وجود داشته باشد و دسترسی جهانی به آن فراهم شود. در کاتلین ساده‌ترین راه استفاده از object است.',
        ['object فقط یک نمونه دارد و در اولین دسترسی ساخته می‌شود.', 'راه‌اندازی آن thread-safe است.', 'می‌توان در صورت نیاز interface را هم پیاده‌سازی کرد.'],
        String.raw`interface Config {
    fun get(key: String): String
}

object AppConfig : Config {
    override fun get(key: String): String = when (key) {
        "env" -> "production"
        "lang" -> "fa"
        else -> "unknown"
    }
}

fun main() {
    println(AppConfig.get("env"))
    println(AppConfig.get("lang"))
}`,
        String.raw`production
fa`,
        'singleton وضعیت جهانی می‌آورد و تست را سخت‌تر می‌کند؛ فقط برای منابع واقعاً یکتا مثل تنظیمات برنامه مناسب است.');

    add(315, 'Class Delegation', 'واگذاری کلاس یا class delegation به کلاس اجازه می‌دهد پیاده‌سازی یک اینترفیس را به شیء دیگری بسپارد. کاتلین با by این کار را بدون نوشتن متدهای واسطه انجام می‌دهد.',
        ['class Service(impl: Api) : Api by impl', 'متدهای اینترفیس به‌طور خودکار به impl واگذار می‌شوند.', 'می‌توان متدهای خاص را override کرد.'],
        String.raw`interface Sender {
    fun send(message: String)
}

class EmailSender : Sender {
    override fun send(message: String) = println("Email: $message")
}

class NotificationService(sender: Sender) : Sender by sender

fun main() {
    val service = NotificationService(EmailSender())
    service.send("Hello")
}`,
        String.raw`Email: Hello`,
        'class delegation کد boilerplate را حذف می‌کند و ترکیب را بدون از دست دادن رابط حفظ می‌کند.');

    add(316, 'Delegation Pattern', 'الگوی واگذاری یا delegation یعنی یک شیء کار را به شیء دیگری می‌سپارد و رابط خود را حفظ می‌کند. این الگو جایگزین انعطاف‌پذیر وراثت است و در کاتلین با class delegation یا ترکیب پیاده می‌شود.',
        ['کلاس سرویس یک وابستگی را در سازنده می‌گیرد و کار را به آن واگذار می‌کند.', 'می‌توان پیاده‌سازی را در زمان اجرا یا تست عوض کرد.', 'این الگو وابستگی به کلاس‌های concrete را کم می‌کند.'],
        String.raw`interface Repository {
    fun find(id: Int): String
}

class MemoryRepository : Repository {
    override fun find(id: Int): String = "User $id"
}

class UserService(private val repository: Repository) {
    fun getUser(id: Int): String = repository.find(id)
}

fun main() {
    val service = UserService(MemoryRepository())
    println(service.getUser(7))
}`,
        String.raw`User 7`,
        'برای تست، می‌توانید پیاده‌سازی جعلی Repository بسازید و بدون تغییر سرویس، رفتار را بررسی کنید.');
})();
