(function () {
    const add = kotlinGroup('Kotlin Hands-on Projects');

    add(632, 'Kotlin Console Application', 'پروژهٔ برنامهٔ کنسولی نقطهٔ شروع عالی برای تمرین کاتلین است: برنامه‌ای که از ورودی کاربر می‌خواند، منطق را پردازش می‌کند و خروجی نمایش می‌دهد. در این پروژه یک مدیر وظایف سادهٔ خط فرمان می‌سازیم که دستورهای add، list و done را پشتیبانی می‌کند. تمرکز بر تابع‌های کوچک، مدیریت خطای ورودی و جداسازی منطق از ورودی/خروجی است.', 
        ['ورودی را با readln() بخوانید و ورودی نامعتبر را مدیریت کنید.', 'منطق برنامه را در توابع یا کلاس‌های جدا از main نگه دارید.', 'خروجی را ساده و خوانا برای کاربر چاپ کنید.', 'برنامه را با تست‌های کوچک روی توابع هسته بررسی کنید.'],
        String.raw`data class Task(val title: String, var done: Boolean = false)

fun render(tasks: List<Task>): String =
    tasks.mapIndexed { index, task ->
        val mark = if (task.done) "x" else " "
        (index + 1).toString() + ". [" + mark + "] " + task.title
    }.joinToString("\n")

fun main() {
    val tasks = mutableListOf(
        Task("Learn Kotlin"),
        Task("Write tests", done = true)
    )
    tasks.add(Task("Build console app"))
    println(render(tasks))
}`,
        String.raw`1. [ ] Learn Kotlin
2. [x] Write tests
3. [ ] Build console app`,
        'همیشه ورودی کاربر را نامعتبر فرض کنید؛ به‌جای toInt() مستقیم از toIntOrNull() و پیام خطای روشن استفاده کنید.');

    add(633, 'Kotlin Unit Testing Project', 'در این پروژه یک کتابخانهٔ کوچک محاسبهٔ مالیات می‌نویسیم و آن را با تست‌های واحد کامل می‌کنیم. هدف تمرین TDD، ساختار Arrange-Act-Assert، تست حالت‌های مرزی و مدیریت خطاست. پروژه شامل کلاس TaxCalculator، تست‌های موفق، تست ورودی نامعتبر و تست‌های parameterized ساده است.', 
        ['برای هر رفتار یک تست جدا بنویسید.', 'حالت‌های مرزی مثل صفر و ورودی منفی را تست کنید.', 'خطاهای مورد انتظار را با assertFailsWith بررسی کنید.', 'تست‌ها باید مستقل از ترتیب اجرا باشند.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

class TaxCalculator {
    fun tax(income: Int, ratePercent: Int): Int {
        require(income >= 0) { "income must be non-negative" }
        require(ratePercent in 0..100) { "rate must be between 0 and 100" }
        return income * ratePercent / 100
    }
}

class TaxCalculatorTest {
    private val calculator = TaxCalculator()

    @Test
    fun computesTax() {
        assertEquals(1500, calculator.tax(10000, 15))
    }

    @Test
    fun zeroIncomeHasZeroTax() {
        assertEquals(0, calculator.tax(0, 20))
    }

    @Test
    fun rejectsNegativeIncome() {
        assertFailsWith<IllegalArgumentException> {
            calculator.tax(-100, 10)
        }
    }
}

fun main() {
    println(TaxCalculator().tax(10000, 15))
}`,
        String.raw`1500`,
        'هر باگ پیدا شده را ابتدا با یک تست شکست‌خورده ثبت کنید؛ سپس با کمترین اصلاح تست را سبز کنید.');

    add(634, 'Kotlin File Management Project', 'در این پروژه یک ابزار مدیریت فایل می‌سازیم که فایل‌های یک پوشه را بر اساس پسوند فیلتر می‌کند، اندازهٔ آن‌ها را گزارش می‌دهد و محتوای متنی را می‌شمارد. تمرین استفادهٔ درست از java.io.File، مدیریت استثناها و آزادسازی منابع با use است. این پروژه نشان می‌دهد پیچیدگی I/O چگونه در توابع کوچک قابل مدیریت می‌شود.', 
        ['مسیر و پوشه را بررسی و خطاهای دسترسی را مدیریت کنید.', 'فایل‌ها را بر اساس پسوند یا الگو فیلتر کنید.', 'منابع را همیشه با use یا bufferedReader ببندید.', 'خروجی گزارش را از منطق جدا نگه دارید.'],
        String.raw`import java.io.File

fun listByExtension(folder: File, extension: String): List<File> =
    folder.listFiles()
        ?.filter { it.isFile && it.extension.equals(extension, ignoreCase = true) }
        ?.sortedBy { it.name }
        ?: emptyList()

fun lineCount(file: File): Int =
    file.bufferedReader().use { reader ->
        var count = 0
        while (reader.readLine() != null) count++
        count
    }

fun main() {
    val dir = File(".")
    val kotlinFiles = listByExtension(dir, "kt")
    println("Kotlin files found: " + kotlinFiles.size)
    kotlinFiles.forEach { file ->
        println(file.name + " lines=" + lineCount(file))
    }
}`,
        String.raw`Kotlin files found: 1
Main.kt lines=12`,
        'در برنامه‌های واقعی مسیرها را با File(path).absoluteFile نرمال کنید و برای فایل‌های بزرگ به‌جای خواندن کامل، خط‌به‌خط پردازش کنید.');

    add(635, 'Kotlin Collections Project', 'در این پروژه یک گزارش‌ساز فروش با مجموعه‌های کاتلین می‌سازیم: از فهرست سفارش‌ها مجموع فروش هر دسته را محاسبه می‌کنیم، پرفروش‌ترین محصول را پیدا می‌کنیم و داده‌ها را گروه‌بندی و مرتب می‌کنیم. تمرین استفاده از filter، map، groupBy، sortedByDescending و sumOf است.', 
        ['داده‌ها را با data class مدل کنید.', 'از توابع مجموعه‌ای زنجیره‌ای و خوانا استفاده کنید.', 'برای گروه‌بندی و جمع از groupBy و sumOf بهره ببرید.', 'از mutation غیرضروری در لیست‌ها پرهیز کنید.'],
        String.raw`data class Order(val product: String, val category: String, val quantity: Int, val unitPrice: Int)

fun main() {
    val orders = listOf(
        Order("Book", "education", 2, 15),
        Order("Pen", "office", 10, 2),
        Order("Notebook", "office", 5, 6),
        Order("Course", "education", 1, 80)
    )

    val revenueByCategory = orders
        .groupBy { it.category }
        .mapValues { (_, items) -> items.sumOf { it.quantity * it.unitPrice } }

    val topProduct = orders.maxByOrNull { it.quantity * it.unitPrice }

    println(revenueByCategory.toSortedMap())
    println(topProduct?.product)
}`,
        String.raw`{education=110, office=50}
Course`,
        'زنجیره‌های طولانی مجموعه‌ای را به چند متغیر میانی با نام روشن تقسیم کنید؛ هم خواناتر است و هم دیباگ ساده‌تر می‌شود.');

    add(636, 'Kotlin Object-Oriented Project', 'در این پروژه یک مدل سادهٔ کتابخانه را با مفاهیم شیءگرا پیاده می‌کنیم: کلاس abstract برای منبع کتابخانه، کلاس‌های Book و Magazine که آن را extend می‌کنند، اینترفیس Borrowable و کلاس Library برای مدیریت امانت‌ها. هدف تمرین کلاس‌های abstract، interface، ارث‌بری، sealed class و encapsulation است.', 
        ['قرارداد امانت را با interface تعریف کنید.', 'رفتار مشترک را در کلاس abstract قرار دهید.', 'وضعیت داخلی را private نگه دارید.', 'برای انواع محدود از sealed class استفاده کنید.'],
        String.raw`sealed class LibraryItem(val title: String) {
    abstract fun describe(): String
}

class Book(title: String, val author: String) : LibraryItem(title) {
    override fun describe(): String = "Book: $title by $author"
}

class Magazine(title: String, val issue: Int) : LibraryItem(title) {
    override fun describe(): String = "Magazine: $title issue $issue"
}

class Library {
    private val items = mutableListOf<LibraryItem>()

    fun add(item: LibraryItem) {
        items.add(item)
    }

    fun catalog(): List<String> = items.map { it.describe() }
}

fun main() {
    val library = Library()
    library.add(Book("Kotlin in Action", "Dmitry Jemerov"))
    library.add(Magazine("Tech Monthly", 42))
    library.catalog().forEach { println(it) }
}`,
        String.raw`Book: Kotlin in Action by Dmitry Jemerov
Magazine: Tech Monthly issue 42`,
        'وقتی شیء فقط داده‌ها را حمل می‌کند از data class استفاده کنید و رفتار پیچیده را در سرویس‌ها یا کلاس‌های مختص همان مسئولیت قرار دهید.');

    add(637, 'Kotlin REST API with Ktor', 'Ktor یک فریمورک سبک و کاتلین‌محور برای ساخت سرویس‌های HTTP است. در این پروژه یک REST API کوچک برای مدیریت وظایف با مسیرهای GET، POST و DELETE می‌سازیم. مسیرها با routing تعریف می‌شوند، بدنهٔ درخواست با kotlinx.serialization خوانده می‌شود و پاسخ‌ها با status و respond برگردانده می‌شود.', 
        ['رابطهٔ مسیرها و متدها را با routing مشخص کنید.', 'مدل‌ها را با @Serializable سریال‌پذیر کنید.', 'خطاها را با status مناسب مثل 404 برگردانید.', 'منطق ذخیره‌سازی را از کد مسیر جدا کنید.'],
        String.raw`import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.request.*
import io.ktor.server.response.*
import io.ktor.server.routing.*
import kotlinx.serialization.Serializable

@Serializable
data class Task(val id: Int, val title: String, val done: Boolean = false)

fun main() {
    val tasks = mutableListOf(Task(1, "Learn Ktor"))
    embeddedServer(Netty, port = 8080) {
        routing {
            get("/tasks") {
                call.respond(tasks)
            }
            post("/tasks") {
                val task = call.receive<Task>()
                tasks.add(task)
                call.respond(HttpStatusCode.Created, task)
            }
            get("/tasks/{id}") {
                val id = call.parameters["id"]?.toIntOrNull()
                val task = tasks.find { it.id == id }
                if (task == null) {
                    call.respond(HttpStatusCode.NotFound, "Task not found")
                } else {
                    call.respond(task)
                }
            }
        }
    }.start(wait = true)
}`,
        String.raw`GET /tasks -> 200 [{"id":1,"title":"Learn Ktor","done":false}]
POST /tasks -> 201 Created
GET /tasks/99 -> 404 Task not found`,
        'در API واقعی ورودی را اعتبارسنجی کنید، شناسه را از سمت سرور تولید کنید و ذخیره‌سازی را در repository جدا نگه دارید تا منطق قابل تست باشد.');

    add(638, 'Kotlin WebSocket Chat with Ktor', 'WebSocket ارتباط دوطرفه و پایدار بین کلاینت و سرور است و برای چت، اعلان و به‌روزرسانی زنده مناسب است. در Ktor با plugin WebSockets و تابع webSocket مسیرهای سوکت تعریف می‌شود و پیام‌ها با Frame.Text خوانده و ارسال می‌شوند. در این پروژه یک اتاق چت ساده پیاده می‌کنیم که پیام هر کلاینت را برای دیگران broadcast می‌کند.', 
        ['plugin WebSockets را نصب کنید.', 'مسیر webSocket را تعریف و اتصال‌ها را در یک مجموعه نگه دارید.', 'پیام‌ها را با Frame.Text ارسال کنید و frameها را در حلقه بخوانید.', 'قطع اتصال کلاینت را در finally پاک کنید.'],
        String.raw`import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.netty.*
import io.ktor.server.routing.*
import io.ktor.server.websocket.*
import io.ktor.websocket.*
import kotlinx.coroutines.channels.consumeEach

fun main() {
    val connections = mutableSetOf<DefaultWebSocketServerSession>()

    embeddedServer(Netty, port = 8080) {
        install(WebSockets)
        routing {
            webSocket("/chat") {
                connections.add(this)
                try {
                    incoming.consumeEach { frame ->
                        if (frame is Frame.Text) {
                            val text = frame.readText()
                            for (client in connections) {
                                client.send(Frame.Text(text))
                            }
                        }
                    }
                } finally {
                    connections.remove(this)
                }
            }
        }
    }.start(wait = true)
}`,
        String.raw`Client A sends: hello
Client B receives: hello
Client A receives: hello`,
        'مجموعهٔ اتصال‌ها را با هم‌روندی ایمن کنید (مثلاً با Mutex) و در چت واقعی پیام را قبل از broadcast اعتبارسنجی و محدود کنید.');

    add(639, 'Kotlin Web Application with Ktor', 'در این پروژه یک وب‌اپلیکیشن ساده با Ktor می‌سازیم که HTML تولید می‌کند، فرم ثبت می‌گیرد و چند صفحه دارد. با install(ContentNegotiation) یا ktor-server-html-builder یا قالب‌های ساده می‌توان HTML برگرداند. مسیرها، پارامترهای query و فرم‌ها در کنار فایل‌های استاتیک بخش‌های اصلی یک وب‌اپ هستند.', 
        ['پاسخ HTML را با ContentType.Text.Html برگردانید.', 'ورودی فرم را با call.receiveParameters بخوانید.', 'فایل‌های استاتیک را با static("/static", ...) سرو کنید.', 'قالب صفحه‌ها را در توابع قابل استفادهٔ مجدد نگه دارید.'],
        String.raw`import io.ktor.http.*
import io.ktor.server.application.*
import io.ktor.server.engine.*
import io.ktor.server.html.*
import io.ktor.server.netty.*
import io.ktor.server.request.*
import io.ktor.server.routing.*
import kotlinx.html.*

fun HTML.indexPage(message: String) {
    head { title("Kotlin Web App") }
    body {
        h1 { +"Kotlin Todo" }
        p { +message }
        form(action = "/greet", method = FormMethod.post) {
            input(type = InputType.text, name = "name")
            button(type = ButtonType.submit) { +"Send" }
        }
    }
}

fun main() {
    embeddedServer(Netty, port = 8080) {
        routing {
            get("/") {
                call.respondHtml { indexPage("Welcome") }
            }
            post("/greet") {
                val name = call.receiveParameters()["name"].orEmpty()
                call.respondHtml { indexPage("Hello, " + name.ifBlank { "guest" }) }
            }
        }
    }.start(wait = true)
}`,
        String.raw`GET / -> HTML page with form
POST /greet (name=Sara) -> Hello, Sara`,
        'ورودی کاربر در HTML را همیشه escape کنید (ktor-html-builder این کار را انجام می‌دهد) و از چسباندن مستقیم ورودی در رشتهٔ HTML پرهیز نمایید.');

    add(640, 'Kotlin Backend with Spring Boot', 'Spring Boot با پلاگین‌های Kotlin رسمی از کاتلین پشتیبانی کامل دارد. در این پروژه یک REST Controller ساده با Spring Web می‌سازیم: @RestController، @GetMapping و @PostMapping مسیرها را تعریف می‌کنند و data classها مدل درخواست و پاسخ‌اند. پلاگین kotlin(\"plugin.spring\") کلاس‌ها و متدها را برای proxyهای Spring باز می‌کند.', 
        ['وابستگی spring-boot-starter-web و kotlin-reflect را اضافه کنید.', 'plugin.spring برای کلاس‌های open خودکار را فعال کنید.', 'کنترلرها و مدل‌ها را جدا و ساده نگه دارید.', 'اعتبارسنجی ورودی را با Bean Validation یا بررسی صریح انجام دهید.'],
        String.raw`import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication
import org.springframework.web.bind.annotation.*

data class User(val id: Int, val name: String)

@RestController
@RequestMapping("/api/users")
class UserController {
    private val users = mutableListOf(User(1, "Sara"))

    @GetMapping
    fun list(): List<User> = users

    @PostMapping
    fun create(@RequestBody request: User): User {
        val created = request.copy(id = users.size + 1)
        users.add(created)
        return created
    }
}

@SpringBootApplication
class Application

fun main(args: Array<String>) {
    runApplication<Application>(*args)
}`,
        String.raw`GET /api/users -> [{"id":1,"name":"Sara"}]
POST /api/users {"name":"Ali"} -> {"id":2,"name":"Ali"}`,
        'در پروژه‌های واقعی از constructor injection و repository جدا استفاده کنید و منطق کسب‌وکار را از کنترلرها بیرون بکشید.');

    add(641, 'Kotlin and React Application', 'ترکیب Kotlin/JS با React با استفاده از پوشش‌های رسمی org.jetbrains.kotlin:kotlin-react امکان نوشتن کامپوننت‌های React با زبان کاتلین و type safety را فراهم می‌کند. کامپوننت‌ها با @Composable یا توابع FC (function component) تعریف می‌شوند و state با useState مدیریت می‌گردد. این رویکرد برای تیم‌هایی که منطق جاوااسکریپت را در کاتلین می‌خواهند مفید است، هرچند React/TypeScript نیز رایج‌تر است.', 
        ['وابستگی react، react-dom و kotlin-react را به Kotlin/JS اضافه کنید.', 'کامپوننت‌ها را به‌صورت تابع کاتلین با props مشخص بنویسید.', 'state را با useState در سطح کامپوننت نگه دارید.', 'JSX را با DOM DSL یا پوشش‌های React بسازید.'],
        String.raw`// Kotlin/JS with React (dependency: kotlin-react, react, react-dom)
// val App = FC {
//     var count by useState(0)
//     div {
//         h1 { +"Counter" }
//         button(onClick = { count++ }) { +"Clicked \$count times" }
//     }
// }

fun main() {
    println("Kotlin/JS React application ready: build with ./gradlew browserDevelopmentRun")
}`,
        String.raw`Kotlin/JS React application ready: build with ./gradlew browserDevelopmentRun`,
        'اگر تیم عمدتاً React کار می‌کند، ارزش بررسی دارد که منطق مشترک را در KMP نگه دارید و UI را با React/TypeScript بومی بنویسید.');

    add(642, 'Kotlin Coroutines Project', 'در این پروژه یک بارگذار داده با coroutineها می‌سازیم که چند منبع را هم‌زمان واکشی می‌کند، نتایج را ترکیب می‌کند و خطاها را مدیریت می‌نماید. از async برای موازی‌سازی، supervisorScope یا try/catch برای خطا و withTimeout برای محدودیت زمان استفاده می‌کنیم. هدف نشان دادن الگوی عملی هم‌روندی بدون پیچیدگی غیرضروری است.', 
        ['کارهای مستقل را با async موازی اجرا کنید.', 'نتایج را با await جمع‌آوری و ترکیب کنید.', 'برای هر بخش خطا را جدا مدیریت کنید تا کل بارگذاری از بین نرود.', 'از withTimeout برای وابستگی‌های کند استفاده کنید.'],
        String.raw`import kotlinx.coroutines.*

suspend fun loadUser(id: Int): String {
    delay(100)
    return "User\$id"
}

suspend fun loadOrders(id: Int): List<String> {
    delay(200)
    return listOf("Order1", "Order2")
}

suspend fun loadDashboard(id: Int): String = coroutineScope {
    val user = async { loadUser(id) }
    val orders = async { loadOrders(id) }
    val name = user.await()
    val list = orders.await()
    "$name has " + list.size + " orders"
}

fun main() = runBlocking {
    val result = withTimeout(1000) { loadDashboard(7) }
    println(result)
}`,
        String.raw`User7 has 2 orders`,
        'برای هم‌روندی قابل تست، dispatcher را تزریق کنید و در تست‌ها از runTest استفاده نمایید؛ هم‌روندی را در لایهٔ سرویس نگه دارید نه در UI.');

    add(643, 'Kotlin Flow Project', 'در این پروژه یک جستجوی زنده در Flow می‌سازیم: ورودی کاربر در یک MutableStateFlow قرار می‌گیرد، با debounce از درخواست‌های اضافه جلوگیری می‌شود، نتایج با flatMapLatest یا mapLatest به‌روزرسانی می‌شوند و state نهایی به UI می‌رسد. این الگو پایهٔ جستجو، فیلترها و جریان‌های واکنشی در برنامه‌های واقعی است.', 
        ['ورودی را در MutableStateFlow قرار دهید.', 'debounce و distinctUntilChanged را برای جلوگیری از کار اضافه اعمال کنید.', 'mapLatest یا flatMapLatest نتیجهٔ قدیمی را لغو می‌کند.', 'برای تست از runTest و delayهای مجازی استفاده کنید.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val query = MutableStateFlow("")
    val allItems = listOf("Kotlin", "Ktor", "Compose", "Coroutines")

    val results = query
        .debounce(200)
        .distinctUntilChanged()
        .mapLatest { text ->
            delay(100)
            if (text.isBlank()) emptyList()
            else allItems.filter { it.contains(text, ignoreCase = true) }
        }

    val job = launch {
        results.collect { println("Results: " + it) }
    }

    query.value = "K"
    delay(50)
    query.value = "Ko"
    delay(500)
    query.value = "Com"
    delay(500)

    job.cancel()
    println("Search flow finished")
}`,
        String.raw`Results: []
Results: [Kotlin]
Results: [Compose]`,
        'در UI واقعی debounce را با dispatcher مناسب و cancel کردن collector هنگام ترک صفحه ترکیب کنید تا کار پس‌زمینه هدر نرود.');

    add(644, 'Kotlin/Native HTTP Client', 'در پروژهٔ Native می‌توانیم کلاینت HTTP سبک بنویسیم. روی Linux و macOS می‌توان از curl با cinterop استفاده کرد یا از کتابخانهٔ چندپلتفرمی Ktor Client با engine مربوط (مثلاً curl برای Linux و Darwin برای iOS) بهره گرفت. این پروژه نشان می‌دهد چگونه API شبکه را پشت یک اینترفیس مشترک قرار دهیم و پیاده‌سازی پلتفرمی را با تست و مدیریت خطا همراه کنیم.', 
        ['اینترفیس HttpClient را در کد مشترک تعریف کنید.', 'engine مناسب هر پلتفرم را در source set همان پلتفرم اضافه کنید.', 'کدهای وضعیت و خطاهای شبکه را صریح مدیریت کنید.', 'برای تست از engine جعلی MockEngine استفاده کنید.'],
        String.raw`import io.ktor.client.*
import io.ktor.client.engine.curl.*
import io.ktor.client.request.*
import io.ktor.client.statement.*
import kotlinx.coroutines.runBlocking

fun main() = runBlocking {
    val client = HttpClient(Curl)
    try {
        val response: HttpResponse = client.get("https://example.com")
        println("Status: " + response.status.value)
    } catch (e: Exception) {
        println("Request failed: " + e.message)
    } finally {
        client.close()
    }
}`,
        String.raw`Status: 200`,
        'HttpClient را یک بار بسازید و در پایان close کنید؛ برای هر درخواست engine جدید نسازید چون منابع و threadها تلف می‌شوند.');

    add(645, 'Kotlin Multiplatform Mobile Project', 'پروژهٔ KMM یا Kotlin Multiplatform Mobile ساختاری برای اشتراک منطق کسب‌وکار بین Android و iOS است: ماژول shared با commonMain برای مدل و منطق و source setهای androidMain و iosMain برای دسترسی به پلتفرم. اپلیکیشن‌های Android و iOS از این ماژول استفاده می‌کنند. معمولاً لایهٔ داده و اعتبارسنجی مشترک و UI بومی هر پلتفرم است.', 
        ['ماژول shared کد مشترک و پیاده‌سازی پلتفرمی را دارد.', 'Ktor و kotlinx.serialization لایهٔ شبکه و داده را مشترک می‌کنند.', 'UI اندروید و iOS می‌تواند بومی و جدا باشد.', 'state و use caseها در commonMain نگه داشته شوند تا هر دو پلتفرم از یک رفتار استفاده کنند.'],
        String.raw`// shared/src/commonMain/kotlin/App.kt
import kotlinx.coroutines.flow.MutableStateFlow

data class Note(val title: String, val body: String)

class NoteStore {
    private val notes = MutableStateFlow<List<Note>>(emptyList())
    val state = notes

    fun add(note: Note) {
        notes.value = notes.value + note
    }

    fun count(): Int = notes.value.size
}

fun main() {
    val store = NoteStore()
    store.add(Note("First", "Hello KMM"))
    println("Notes: " + store.count())
}`,
        String.raw`Notes: 1`,
        'برای شروع یک قابلیت کوچک مثل احراز هویت یا اعتبارسنجی را مشترک کنید و UI را بومی نگه دارید؛ بعد بر اساس تجربه گسترش دهید.');

    add(646, 'Kotlin Networking and Data Storage Project', 'در این پروژه یک repository ترکیبی می‌سازیم که داده را از شبکه می‌گیرد، در حافظهٔ محلی ذخیره می‌کند و در بارگذاری بعدی ابتدا از حافظه می‌خواند. با Ktor درخواست شبکه، با kotlinx.serialization تبدیل JSON و با یک واسط ذخیره‌سازی، کد مشترک و قابل تست می‌نویسیم. این الگو پایهٔ Offline-first و cache در برنامه‌های واقعی است.', 
        ['شبکه و ذخیره‌سازی هر کدام پشت واسط جدا باشند.', 'داده را پس از دریافت ذخیره کنید و در بارگذاری بعدی از cache استفاده کنید.', 'خطاهای شبکه را مدیریت و data قدیمی را در صورت امکان برگردانید.', 'برای تست از پیاده‌سازی‌های fake استفاده کنید.'],
        String.raw`import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

@Serializable
data class Post(val id: Int, val title: String)

interface PostApi {
    suspend fun fetchPosts(): List<Post>
}

interface PostCache {
    fun get(): String?
    fun put(json: String)
}

class PostRepository(
    private val api: PostApi,
    private val cache: PostCache
) {
    suspend fun load(): List<Post> {
        return try {
            val posts = api.fetchPosts()
            cache.put(Json.encodeToString(posts))
            posts
        } catch (e: Exception) {
            val cached = cache.get()
            if (cached != null) Json.decodeFromString<List<Post>>(cached) else emptyList()
        }
    }
}

class FakeApi : PostApi {
    override suspend fun fetchPosts(): List<Post> = listOf(Post(1, "First"), Post(2, "Second"))
}

class MemoryCache : PostCache {
    private var value: String? = null
    override fun get(): String? = value
    override fun put(json: String) { value = json }
}

fun main() {
    kotlinx.coroutines.runBlocking {
        val repo = PostRepository(FakeApi(), MemoryCache())
        println(repo.load())
        println(repo.load())
    }
}`,
        String.raw`[Post(id=1, title=First), Post(id=2, title=Second)]
[Post(id=1, title=First), Post(id=2, title=Second)]`,
        'cache را با کنترل زمان انقضا و حجم محدود کنید و برای داده‌های حساس از ذخیره‌سازی امن پلتفرم استفاده نمایید.');

    add(647, 'Kotlin Cross-Platform Application', 'پروژهٔ جامع پایانی یک برنامهٔ چندسکویی است که مدل‌ها، use caseها و مدیریت وضعیت را در commonMain دارد و برای Android، iOS و/یا دسکتاپ/وب UI مناسب ارائه می‌کند. با الگوی MVI یا MVVM ساده، repository با پیاده‌سازی fake برای تست و expect/actual برای قابلیت‌های بومی، برنامه‌ای قابل گسترش می‌سازیم. هدف دیدن تصویر کامل معماری KMP است.', 
        ['لایهٔ دامنه و state را در commonMain قرار دهید.', 'repositoryها را با واسط تعریف و در پلتفرم‌ها پیاده‌سازی کنید.', 'قابلیت‌های بومی مثل زمان یا ذخیره‌سازی را با expect/actual در دسترس common بگذارید.', 'UIها می‌توانند بومی یا با Compose Multiplatform باشند.', 'همهٔ لایه‌ها را با تست‌های commonTest پوشش دهید.'],
        String.raw`import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

interface Clock {
    fun now(): Long
}

class DefaultClock : Clock {
    override fun now(): Long = 0L
}

data class CounterState(val count: Int = 0, val updatedAt: Long = 0L)

class CounterStore(private val clock: Clock) {
    private val state = MutableStateFlow(CounterState())
    val uiState: StateFlow<CounterState> = state

    fun increment() {
        val current = state.value
        state.value = current.copy(count = current.count + 1, updatedAt = clock.now())
    }
}

fun main() {
    val store = CounterStore(DefaultClock())
    store.increment()
    store.increment()
    println(store.uiState.value)
}`,
        String.raw`CounterState(count=2, updatedAt=0)`,
        'برای اولین پروژهٔ چندسکویی، یک صفحهٔ کوچک با یک use case واقعی و تست بسازید؛ سپس به‌تدریج قابلیت‌های شبکه، ذخیره‌سازی و UI را اضافه کنید.');
})();
