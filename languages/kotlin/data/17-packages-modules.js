(function () {
    const add = kotlinGroup('Kotlin Packages, Modules and Code Organization');

    add(496, 'Kotlin Packages', 'بسته یا package ابزاری برای گروه‌بندی اعلان‌ها و جلوگیری از تداخل نام‌هاست. هر فایل کاتلین می‌تواند در ابتدای خود یک package داشته باشد و کلاس‌ها، توابع و ویژگی‌های آن فایل در آن بسته قرار می‌گیرند. بسته‌ها در کاتلین الزاماً با ساختار پوشه‌ها یکی نیستند، اما مطابقت با پوشه‌ها رایج و خواناست.', 
        ['package در اولین خط غیرنظری فایل می‌آید.', 'نام بسته معمولاً به شکل دامنهٔ معکوس است؛ مثل com.example.app.', 'اعضای یک بسته با نام ساده و اعضای بسته‌های دیگر با import یا نام کامل قابل دسترسی‌اند.'],
        String.raw`import kotlin.math.abs

fun main() {
    println(abs(-7))
    println("packages organize declarations")
}`,
        String.raw`7
packages organize declarations`,
        'نام بسته را با ساختار پوشه‌ها هماهنگ نگه دارید تا پیدا کردن فایل‌ها ساده بماند.');

    add(497, 'Package Declaration', 'اعلان بسته با کلیدواژهٔ package در بالای فایل نوشته می‌شود و نام کامل اعلان‌های آن فایل را تعیین می‌کند. اگر فایلی package نداشته باشد در بستهٔ پیش‌فرض قرار می‌گیرد. نام بسته فقط سازمان‌دهی منطقی است و بر دسترسی یا عملکرد runtime اثر مستقیم ندارد.', 
        ['package com.example.app در ابتدای فایل نوشته می‌شود.', 'فقط یک اعلان package در هر فایل مجاز است.', 'فایل‌های یک بسته می‌توانند در پوشه‌های مختلف باشند، اما هم‌نامی پوشه و بسته توصیه می‌شود.'],
        String.raw`package com.example.app

fun main() {
    println("Package: com.example.app")
}`,
        String.raw`Package: com.example.app`,
        'نام بسته را کوتاه، معنادار و بدون حروف بزرگ انتخاب کنید؛ برای کتابخانه از نام دامنه استفاده نمایید.');

    add(498, 'Import Declarations', 'برای استفاده از اعلان‌های بستهٔ دیگر از import استفاده می‌شود. می‌توان یک نام مشخص، همهٔ اعضای یک بسته با * یا چند نام را وارد کرد. کاتلین به‌طور پیش‌فرض برخی بسته‌ها مثل kotlin.*، kotlin.collections.* و kotlin.io.* را import می‌کند.', 
        ['import kotlin.math.PI یک نام مشخص را وارد می‌کند.', 'import kotlin.math.* همهٔ اعضای بسته را وارد می‌کند.', 'importها در بالای فایل و بعد از package می‌آیند.', 'import با نام کامل نیز می‌تواند درون کد استفاده شود.'],
        String.raw`import kotlin.math.PI
import kotlin.math.roundToInt

fun main() {
    println(PI > 3.14)
    println((2.6).roundToInt())
}`,
        String.raw`true
3`,
        'از import ستاره‌ای با احتیاط استفاده کنید تا منبع نام‌ها و تداخل‌های احتمالی روشن بماند.');

    add(499, 'Import Aliases', 'کاتلین امکان تغییر نام یک اعلان هنگام import را با کلیدواژهٔ as فراهم می‌کند. این قابلیت وقتی نام‌ها تکراری هستند، نام‌ها طولانی‌اند یا می‌خواهیم API خارجی را با نام دامنه‌ای خواناتر ارائه دهیم مفید است.', 
        ['import path.To as Alias نام را در فایل تغییر می‌دهد.', 'نام اصلی همچنان با نام کامل قابل دسترسی است.', 'برای رفع تداخل دو کلاس هم‌نام از دو بسته مفید است.'],
        String.raw`import kotlin.math.sqrt as squareRoot
import kotlin.math.pow as power

fun main() {
    println(squareRoot(16.0))
    println(2.0.power(3))
}`,
        String.raw`4.0
8.0`,
        'نام مستعار را کوتاه و گویا انتخاب کنید و از aliasهای غیرضروری که خوانایی را کم می‌کنند پرهیز نمایید.');

    add(500, 'Top-Level Declarations', 'در کاتلین برخلاف جاوا می‌توان توابع، ویژگی‌ها، کلاس‌ها و ثابت‌ها را در سطح فایل و بیرون از کلاس تعریف کرد. این اعلان‌ها در بستهٔ فایل قرار می‌گیرند و از سایر فایل‌ها با import قابل استفاده‌اند؛ در بایت‌کد JVM در کلاسی به نام فایل قرار می‌گیرند.', 
        ['val و var سطح بالا در سطح بسته تعریف می‌شوند.', 'توابع سطح بالا نیازی به کلاس wrapper ندارند.', 'const val فقط برای نوع‌های ابتدایی و رشته در سطح بالا یا object مجاز است.'],
        String.raw`const val APP_NAME = "KotlinApp"
var launchCount = 0

fun greet(name: String): String = "Hello, $name"

fun main() {
    launchCount++
    println(APP_NAME)
    println(greet("Sara"))
    println(launchCount)
}`,
        String.raw`KotlinApp
Hello, Sara
1`,
        'برای وضعیت سراسری تغییرپذیر از var سطح بالا پرهیز کنید؛ آن را در کلاس یا object با مدیریت مشخص نگه دارید.');

    add(501, 'Visibility Modifiers', 'کاتلین چهار سطح دسترسی دارد: public (پیش‌فرض)، private، protected و internal. private دسترسی را به فایل یا کلاس محدود می‌کند، protected فقط در کلاس و زیرکلاس‌ها مجاز است و internal دسترسی را به همان ماژول محدود می‌کند. انتخاب سطح دسترسی کوچک‌تر، API را امن‌تر و قابل نگهداری‌تر می‌کند.', 
        ['public پیش‌فرض است و از همه‌جا قابل دسترسی است.', 'private در سطح کلاس یا فایل قابل استفاده است.', 'protected فقط در ارث‌بری معنا دارد.', 'internal در سطح ماژول قابل دسترسی است.'],
        String.raw`private const val SECRET = "hidden"
internal fun internalApi() = "internal-ok"
fun publicApi() = "public-ok"

class Account {
    private var balance = 0

    fun deposit(amount: Int) {
        require(amount > 0)
        balance += amount
    }

    fun balanceText(): String = "balance=$balance"
}

fun main() {
    println(SECRET)
    println(internalApi())
    println(publicApi())
    val account = Account()
    account.deposit(50)
    println(account.balanceText())
}`,
        String.raw`hidden
internal-ok
public-ok
balance=50`,
        'هر عضو را تا حد امکان خصوصی نگه دارید و فقط بخشی را public کنید که بخشی از قرارداد استفاده‌کننده است.');

    add(502, 'Module Structure', 'ساختار ماژول به چیدمان فایل‌ها، بسته‌ها و مسئولیت هر بخش گفته می‌شود. یک چیدمان رایج در پروژه‌های کاتلین جدا کردن ورودی برنامه، مدل‌ها، مخزن داده و سرویس‌ها در پوشه‌ها و بسته‌های مشخص است تا وابستگی‌ها یک‌طرفه و قابل فهم بمانند.', 
        ['هر پوشه یا بسته یک مسئولیت روشن داشته باشد.', 'ورودی برنامه از منطق دامنه و لایهٔ داده جدا باشد.', 'کد تست آینهٔ ساختار کد اصلی باشد.'],
        String.raw`// Typical layout:
// src/main/kotlin/com/example/notes/
//   Main.kt
//   model/Note.kt
//   data/NoteRepository.kt
// src/test/kotlin/com/example/notes/
//   NoteRepositoryTest.kt

data class Note(val id: Int, val title: String)

fun main() {
    val note = Note(1, "Kotlin modules")
    println(note.title)
}`,
        String.raw`Kotlin modules`,
        'ساختار پوشه را بر اساس قابلیت‌ها یا لایه‌ها انتخاب کنید، اما در کل پروژه یک الگوی واحد داشته باشید.');

    add(503, 'Kotlin Modules', 'ماژول در کاتلین مجموعه‌ای از فایل‌های کاتلین است که با هم کامپایل می‌شوند؛ در Gradle معمولاً هر زیرپروژه یک ماژول است. سطح دسترسی internal در محدودهٔ همین ماژول معنا دارد و هر ماژول می‌تواند به ماژول‌های دیگر وابسته باشد.', 
        ['هر ماژول Gradle یا Maven یک واحد کامپایل جداگانه است.', 'internal فقط در همان ماژول قابل دسترسی است.', 'وابستگی بین ماژول‌ها باید یک‌طرفه و بدون چرخه باشد.', 'ماژول‌بندی زمان کامپایل را می‌تواند افزایش دهد.'],
        String.raw`// module-b/build.gradle.kts exposes its API to module-a.
// In module-a/build.gradle.kts:
// implementation(project(":module-b"))

fun main() {
    val modules = listOf("app", "core", "data")
    println("Modules: " + modules.joinToString(" -> "))
}`,
        String.raw`Modules: app -> core -> data`,
        'ماژول‌ها را بر اساس مرزهای دامنه و تیم تقسیم کنید، نه صرفاً برای تعداد فایل‌ها؛ ماژول‌های زیاد هزینهٔ build را بالا می‌برند.');

    add(504, 'Source Sets', 'Source set یا مجموعهٔ منابع، گروهی از فایل‌های منبع است که با تنظیمات کامپایل و وابستگی‌های مشخص کامپایل می‌شوند. در Gradle پروژه‌های کاتلین معمولاً main و test داریم و در پروژه‌های Multiplatform مجموعه‌هایی مثل commonMain، jvmMain، androidMain و iosMain وجود دارد.', 
        ['main شامل کد اصلی و test شامل کد تست است.', 'هر source set وابستگی‌ها و تنظیمات کامپایل خود را دارد.', 'در Multiplatform source setهای مشترک و پلتفرمی داریم.', 'مسیر پیش‌فرض main برابر src/main/kotlin است.'],
        String.raw`// Gradle source sets:
// main -> src/main/kotlin
// test -> src/test/kotlin

fun main() {
    val sourceSets = listOf("main", "test")
    sourceSets.forEach { println("source set: $it") }
}`,
        String.raw`source set: main
source set: test`,
        'کد تست را در source set درست قرار دهید تا وابستگی‌های تست به بستهٔ تولیدی نشت نکند.');

    add(505, 'Code Organization', 'سازمان‌دهی کد یعنی تقسیم مسئولیت‌ها به واحدهای کوچک با نام‌های روشن و وابستگی‌های کنترل‌شده. در کاتلین با ترکیب توابع سطح بالا، کلاس‌ها و بسته‌ها می‌توان کد را طوری چید که هر بخش یک کار مشخص انجام دهد و تست و تغییر آن ساده باشد.', 
        ['هر تابع یا کلاس یک مسئولیت اصلی داشته باشد.', 'لایهٔ داده، منطق دامنه و رابط کاربری را جدا کنید.', 'نام‌ها باید نیت کد را بیان کنند، نه نحوهٔ پیاده‌سازی را.'],
        String.raw`data class User(val id: Int, val name: String)

class UserRepository(private val users: List<User>) {
    fun find(id: Int): User? = users.firstOrNull { it.id == id }
}

class UserService(private val repository: UserRepository) {
    fun displayName(id: Int): String = repository.find(id)?.name ?: "Unknown"
}

fun main() {
    val repository = UserRepository(listOf(User(1, "Sara"), User(2, "Ali")))
    val service = UserService(repository)
    println(service.displayName(1))
    println(service.displayName(3))
}`,
        String.raw`Sara
Unknown`,
        'اگر کلاسی بیش از یک دلیل برای تغییر دارد، مسئولیت‌ها را جدا کنید؛ اما از تقسیم بی‌مورد هم پرهیز نمایید.');

    add(506, 'Code Reuse', 'استفادهٔ مجدد از کد با استخراج منطق تکراری به تابع یا کلاس مشترک، ترکیب (composition) و استفاده از کتابخانهٔ استاندارد انجام می‌شود. هدف حذف تکرار است، اما نباید به قیمت انتزاع‌های پیچیده و وابستگی‌های نامفهوم تمام شود.', 
        ['منطق تکراری را به تابع کوچک و قابل تست منتقل کنید.', 'ترکیب کلاس‌ها را به ارث‌بری عمیق ترجیح دهید.', 'پیش از نوشتن کد جدید، کتابخانهٔ استاندارد و کد پروژه را بررسی کنید.', 'انتزاع را وقتی بسازید که حداقل دو کاربرد واقعی دارد.'],
        String.raw`fun normalize(text: String): String = text.trim().lowercase()

fun isValidName(name: String): Boolean = normalize(name).isNotEmpty()

fun main() {
    println(normalize("  Kotlin  "))
    println(isValidName("   "))
    println(isValidName("  Sara "))
}`,
        String.raw`kotlin
false
true`,
        'قانون سه‌بار را در نظر بگیرید: تا وقتی کد واقعاً تکرار نشده، انتزاع زودهنگام نسازید.');

    add(507, 'API Design', 'طراحی API خوب یعنی ارائهٔ کوچک‌ترین سطح عمومی که نیاز استفاده‌کننده را برآورده کند، نام‌ها و نوع‌ها را روشن نگه دارد و ورودی‌های نامعتبر را در مرز بررسی کند. در کاتلین data class، پارامترهای پیش‌فرض، نوع‌های nullable کنترل‌شده و require به طراحی تمیز کمک می‌کنند.', 
        ['کمترین سطح عمومی را expose کنید.', 'نام تابع‌ها و پارامترها باید معنای دامنه را برسانند.', 'ورودی نامعتبر را در مرز با require یا نوع مناسب رد کنید.', 'برای توسعهٔ آینده از پارامترهای پیش‌فرض و سازگاری عقب‌رو استفاده کنید.'],
        String.raw`data class Request(val path: String, val retries: Int = 3)

fun buildUrl(base: String, request: Request): String {
    require(base.isNotBlank()) { "base is required" }
    return base.trimEnd('/') + "/" + request.path.trimStart('/')
}

fun main() {
    val request = Request("/users")
    println(buildUrl("https://api.example.com/", request))
    println(request.retries)
}`,
        String.raw`https://api.example.com/users
3`,
        'API را از دید استفاده‌کننده طراحی کنید و تغییرات شکستن‌پذیر را با نام‌گذاری یا نسخه‌بندی مدیریت نمایید.');

    add(508, 'Kotlin Coding Conventions', 'قراردادهای کدنویسی کاتلین شامل نام‌گذاری camelCase برای تابع و متغیر، PascalCase برای کلاس، UPPER_SNAKE_CASE برای ثابت، تو رفتگی چهار فاصله، پرانتز آویزان و ترجیح expression function برای توابع کوتاه است. رعایت این قواعد کد را برای همهٔ اعضای تیم یکدست می‌کند.', 
        ['نام کلاس‌ها با حرف بزرگ و camelCase است.', 'نام تابع‌ها و متغیرها با حرف کوچک شروع می‌شود.', 'ثابت‌های const با UPPER_SNAKE_CASE نام‌گذاری می‌شوند.', 'برای توابع تک‌عبارتی از = استفاده کنید.'],
        String.raw`const val MAX_RETRIES = 3

data class UserProfile(val displayName: String)

fun greetUser(profile: UserProfile): String = "Hello, " + profile.displayName

fun main() {
    val userProfile = UserProfile("Sara")
    println(greetUser(userProfile))
    println(MAX_RETRIES)
}`,
        String.raw`Hello, Sara
3`,
        'اتوماسیون قالب‌بندی مثل ktlint یا ابزار IDE را فعال کنید تا اختلاف سلیقه در بازبینی کد کم شود.');

    add(509, 'Documenting Kotlin Code', 'مستندسازی کد توضیح می‌دهد چرا یک بخش وجود دارد، قرارداد آن چیست و چگونه استفاده می‌شود. در کاتلین مستندات با KDoc نوشته می‌شود و توضیح‌های کوتاه درون تابع باید فقط تصمیم‌های غیرواضح را روشن کنند، نه تکرار خود کد.', 
        ['برای APIهای عمومی KDoc بنویسید.', 'قرارداد، پارامترها، خروجی و استثناها را مستند کنید.', 'کامنت‌های داخلی را برای چرایی تصمیم‌های غیرواضح نگه دارید.', 'کامنت قدیمی و نادرست را حذف یا به‌روز کنید.'],
        String.raw`/**
 * Calculates the total price including tax.
 *
 * @param price Base price in cents; must be non-negative.
 * @param taxRate Tax rate between 0.0 and 1.0.
 * @return Total price in cents.
 */
fun totalWithTax(price: Int, taxRate: Double): Int {
    require(price >= 0) { "price must be non-negative" }
    require(taxRate >= 0.0) { "taxRate must be non-negative" }
    return price + (price * taxRate).toInt()
}

fun main() {
    println(totalWithTax(100, 0.1))
}`,
        String.raw`110`,
        'کد را طوری بنویسید که خودش گویا باشد؛ کامنت جای نام‌گذاری خوب و ساختار روشن را نمی‌گیرد.');

    add(510, 'KDoc', 'KDoc سیستم مستندسازی رسمی کاتلین است که شبیه Javadoc با بلوک‌های /* ... */ یا /** ... */ نوشته می‌شود. KDoc از Markdown پشتیبانی می‌کند و تگ‌هایی مثل @param، @return، @throws، @see و @sample دارد. ابزار Dokka این مستندات را به HTML، Markdown و سایر قالب‌ها تبدیل می‌کند.', 
        ['KDoc با /** شروع و با */ تمام می‌شود.', 'تگ @param پارامتر و @return مقدار بازگشتی را توصیف می‌کند.', 'تگ @throws استثنای ممکن را مستند می‌کند.', 'لینک‌دهی با [نام] و Markdown پشتیبانی می‌شود.'],
        String.raw`/**
 * A simple counter with a bounded maximum.
 *
 * @property max Maximum allowed value.
 */
class Counter(val max: Int = 10) {
    private var value = 0

    /**
     * Increments the counter if it is below [max].
     *
     * @return The current value after the operation.
     */
    fun increment(): Int {
        if (value < max) value++
        return value
    }
}

fun main() {
    val counter = Counter(2)
    println(counter.increment())
    println(counter.increment())
    println(counter.increment())
}`,
        String.raw`1
2
2`,
        'KDoc را برای API عمومی بنویسید و از تکرار امضای تابع در متن بپرهیزید؛ به رفتار و قرارداد تمرکز کنید.');

    add(511, 'API Documentation', 'مستندات API توضیح می‌دهد استفاده‌کننده چگونه با کتابخانه یا سرویس کار کند: امضاها، مثال‌ها، محدودیت‌ها و خطاهای ممکن. در پروژه‌های کاتلین معمولاً KDoc در کد نوشته و با Dokka به سایت HTML تولید می‌شود که کنار نسخه‌های کتابخانه منتشر می‌گردد.', 
        ['KDoc منبع اصلی مستندات API در کد است.', 'Dokka با دستور ./gradlew dokkaHtml خروجی HTML می‌سازد.', 'مثال‌های اجراشدنی و توضیح خطاها کیفیت مستندات را بالا می‌برد.', 'مستندات باید همراه تغییر API به‌روز شوند.'],
        String.raw`/**
 * Returns a greeting for the given [name].
 *
 * @param name Display name of the person.
 * @return Greeting message.
 */
fun greeting(name: String): String = "Hello, " + name

fun main() {
    println(greeting("Sara"))
    println("Generate docs: ./gradlew dokkaHtml")
}`,
        String.raw`Hello, Sara
Generate docs: ./gradlew dokkaHtml`,
        'مستندات API را همراه با تغییر رفتار در یک تغییر به‌روز کنید تا مستندات کهنه به منبع گمراه‌کننده تبدیل نشود.');
})();
