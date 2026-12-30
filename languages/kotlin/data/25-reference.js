(function () {
    const add = kotlinGroup('Kotlin Reference and Further Learning');

    add(674, 'Kotlin Language Specification', 'مشخصات زبان کاتلین (Kotlin Language Specification) سند رسمی و مرجع دقیق قواعد نحو، سیستم نوع، overload resolution، دامنه‌ها و مدل اجرای زبان است. این سند برای توسعه‌دهندگان روزمره لازم نیست خوانده شود، اما هنگام برخورد با رفتارهای ظریف کامپایلر، طراحی کتابخانه یا نوشتن ابزار، منبع نهایی و قابل استناد است.', 
        ['مرجع رسمی و دقیق نحو و معنای زبان است.', 'برای رفع ابهام‌های ظریف کامپایلر به آن مراجعه کنید.', 'نسخهٔ سند را با نسخهٔ Kotlin پروژه هماهنگ کنید.', 'برای یادگیری روزمره، مستندات و راهنماهای ساده‌تر کافی‌اند.'],
        String.raw`// Example of a subtle question answered by the specification:
// What does overloading choose for:
fun show(value: Int) = println("Int: " + value)
fun show(value: Long) = println("Long: " + value)

fun main() {
    show(42)
    show(42L)
}`,
        String.raw`Int: 42
Long: 42L`,
        'مشخصات زبان را به‌عنوان مرجع نهایی نگه دارید و در بحث‌های فنی به بخش مربوط آن ارجاع دهید تا بحث بر اساس رفتار مستند باشد.');

    add(675, 'Kotlin Keywords', 'کلمات کلیدی کاتلین واژه‌هایی هستند که معنای خاصی در زبان دارند و نمی‌توان از آن‌ها به‌عنوان نام عادی شناسه استفاده کرد، مگر با escape با بک‌تیک. کلمات سخت مثل class، fun، val، var، if، when، return و کلمات نرم مثل data، sealed، inline و suspend در موقعیت‌های خاص معنا می‌یابند. شناخت این کلمات به خواندن کد و نام‌گذاری درست کمک می‌کند.', 
        ['کلمات سخت در همه جا رزرو شده‌اند: fun، val، class، when، return.', 'کلمات نرم فقط در زمینهٔ خاص معنا دارند مثل data class و sealed class.', 'می‌توان با بک‌تیک از نام‌های رزروشده به‌عنوان شناسه استفاده کرد اما توصیه نمی‌شود.', 'شامل کلمات ویژه مثل it، field و getter/setterهای property است.'],
        String.raw`class Book(val title: String, val edition: Int) {
    fun describe(): String = title + " #" + edition
}

fun main() {
    val book = Book("Kotlin", 5)
    println(book.describe())
    println("Keywords: class, val, fun, when, data, sealed")
}`,
        String.raw`Kotlin #5
Keywords: class, val, fun, when, data, sealed`,
        'برای نام‌گذاری متغیر و تابع از کلمات رزرو و نام‌های مبهم مثل data یا value با دقت استفاده کنید و به‌جای escape با بک‌تیک نام روشن‌تری انتخاب نمایید.');

    add(676, 'Kotlin Operators Reference', 'عملگرهای کاتلین شامل عملگرهای حسابی، مقایسه‌ای، منطقی، بیتی، بازه‌ای، عضویت، elvis، safe call و عملگرهای ارجاع مثل :: هستند. بسیاری از آن‌ها به توابع عضو یا extension نگاشت می‌شوند؛ مثلاً a + b به a.plus(b) و a in b به b.contains(a). دانستن این نگاشت برای overload کردن عملگرها و خواندن کد مفید است.', 
        ['عملگرهای حسابی: + - * / % و inc/dec.', 'مقایسه: == != < <= > >= و === برای هویت مرجع.', 'منطقی: && || ! با ارزیابی کوتاه‌مدت.', 'عضویت و بازه: in، !in، ..، until، downTo، step.', 'دسترسی امن: ?.، ?:، !! و :: برای ارجاع.'],
        String.raw`fun main() {
    println(10 / 3)
    println(10 % 3)
    println(2 + 3 * 4)
    println(5 in 1..10)
    println("abc" !in listOf("x", "y"))

    val nullable: String? = null
    println(nullable?.length ?: -1)

    val numbers = 10 downTo 1 step 3
    println(numbers.toList())

    val isSame = "a" === "a"
    println("same=" + isSame)
}`,
        String.raw`3
1
14
true
true
-1
[10, 7, 4, 1]
same=true`,
        'از == برای مقایسهٔ محتوا استفاده کنید و === را فقط وقتی به هویت مرجع نیاز دارید به کار ببرید؛ عملگرهای سفارشی را فقط وقتی overload کنید که معنای طبیعی دارند.');

    add(677, 'Kotlin Standard Library API', 'کتابخانهٔ استاندارد کاتلین شامل توابع عمومی مثل let، run، with، apply، also، takeIf، require، check و lazy، انواع پایه و مجموعه‌هاست. این توابع در همهٔ پلتفرم‌ها در دسترس‌اند و بخش زیادی از idiomهای کاتلین از آن‌ها می‌آید. آشنایی با این API باعث کوتاه‌تر و خواناتر شدن کد می‌شود.', 
        ['let برای تبدیل مقدار nullable و اجرای بلوک استفاده می‌شود.', 'apply شیء را پیکربندی و خود شیء را برمی‌گرداند.', 'also برای عوارض جانبی مثل لاگ و بررسی استفاده می‌شود.', 'require/check پیش‌شرط و وضعیت را اعتبارسنجی می‌کنند.', 'lazy محاسبه را تا اولین استفاده به تعویق می‌اندازد.'],
        String.raw`class Config {
    var host: String = "localhost"
    var port: Int = 80
}

fun main() {
    val config = Config().apply {
        host = "example.com"
        port = 443
    }
    println(config.host + ":" + config.port)

    val name: String? = "Kotlin"
    name?.let { println(it.length) }

    val lazyValue by lazy {
        println("computing")
        42
    }
    println("before")
    println(lazyValue)
    println(lazyValue)

    try {
        require(2 + 2 == 4) { "math works" }
        println("checks passed")
    } catch (e: IllegalArgumentException) {
        println(e.message)
    }
}`,
        String.raw`example.com:443
6
before
computing
42
42
checks passed`,
        'تابع‌های اسکوپی را وقتی به کار ببرید که کد را خواناتر کنند؛ زنجیره‌های تودرتوی let/run زیاد درک کد را سخت می‌کند.');

    add(678, 'Kotlin Collections API', 'API مجموعه‌های کاتلین روی List، Set و Map دو نوع فقط‌خواندنی و تغییرپذیر ارائه می‌دهد و مجموعه‌ای وسیع از عملیات را به‌صورت extension فراهم می‌کند: filter، map، flatMap، reduce، fold، groupBy، associate، sortedBy، zip، chunked و windowed. این توابع زنجیره‌ای و بدون تغییر مجموعهٔ اصلی کار می‌کنند و برای پردازش داده بسیار قدرتمندند.', 
        ['filter/map/forEach برای پیمایش و تبدیل هستند.', 'groupBy و associate داده را به Map تبدیل می‌کنند.', 'reduce/fold محاسبهٔ تجمعی انجام می‌دهند.', 'sortedBy و sortedWith ترتیب را تعیین می‌کنند.', 'chunked و windowed زیربخش‌های لیست را می‌سازند.'],
        String.raw`data class Product(val name: String, val category: String, val price: Int)

fun main() {
    val products = listOf(
        Product("Book", "edu", 15),
        Product("Pen", "office", 2),
        Product("Course", "edu", 80),
        Product("Notebook", "office", 6)
    )

    val grouped = products.groupBy { it.category }
    println(grouped.keys)

    val byName = products.associateBy { it.name }
    println(byName["Book"])

    val total = products.fold(0) { sum, product -> sum + product.price }
    println("total=" + total)

    val pairs = products.chunked(2).map { chunk -> chunk.joinToString("+") { it.name } }
    println(pairs)

    val names = products.sortedByDescending { it.price }.map { it.name }
    println(names)
}`,
        String.raw`[edu, office]
Product(name=Book, category=edu, price=15)
total=103
[Book+Pen, Course+Notebook]
[Course, Book, Notebook, Pen]`,
        'برای مجموعه‌های بزرگ یا زنجیره‌های طولانی، Sequence را در نظر بگیرید تا پردازش تنبل و بدون ساخت لیست‌های میانی انجام شود.');

    add(679, 'Kotlin Text API', 'API متن در کاتلین توابع متعددی برای پردازش رشته‌ها در اختیار می‌گذارد: trim، split، replace، substring، startsWith، indexOf، padStart/padEnd، uppercase/lowercase، regex و buildString. بسیاری از این توابع با پارامترهای lamdba یا نگه‌دارنده‌های منعطف کار می‌کنند. این API برای اعتبارسنجی، قالب‌بندی و تجزیهٔ متن ضروری است.', 
        ['trim و trimStart/trimEnd با predicate کار می‌کنند.', 'split با چند جداکننده یا regex قابل استفاده است.', 'replace و replaceFirst الگوهای متنی را تغییر می‌دهند.', 'Regex برای جستجو و استخراج پیشرفته است.', 'padStart و padEnd قالب‌بندی عددی را ساده می‌کنند.'],
        String.raw`fun main() {
    val csv = "  kotlin, java ,  javascript  "
    val items = csv.split(",").map { it.trim() }
    println(items)

    val text = "Order #1234 created #5678"
    val ids = Regex("#" + "\\d+").findAll(text).map { it.value }.toList()
    println(ids)

    val formatted = 7.toString().padStart(4, '0')
    println(formatted)

    val masked = "13801234567".replaceRange(3, 7, "****")
    println(masked)

    val html = buildString {
        append("<ul>")
        for (item in items) {
            append("<li>").append(item).append("</li>")
        }
        append("</ul>")
    }
    println(html)
}`,
        String.raw`[kotlin, java, javascript]
[#1234, #5678]
0007
138****4567
<ul><li>kotlin</li><li>java</li><li>javascript</li></ul>`,
        'برای عملیات تکراری روی رشته‌ها (مثل اعتبارسنجی کد پستی)، یک Regex از قبل کامپایل کنید و از ساخت دوبارهٔ آن در حلقه پرهیز نمایید.');

    add(680, 'Kotlin Coroutines API', 'API اصلی coroutineها در بستهٔ kotlinx.coroutines قرار دارد و شامل CoroutineScope، launch، async، await، withContext، Dispatchers، Job، SupervisorJob، withTimeout و CancellationException است. درک این مفاهیم پایه‌ای برای نوشتن کد هم‌روند ایمن و قابل لغو ضروری است. هر coroutine در یک scope قرار می‌گیرد و ساختار سلسله‌مراتبی والد-فرزند دارد.', 
        ['CoroutineScope anchor چرخهٔ عمر coroutineهاست.', 'launch کار بدون نتیجه و async کار با نتیجه برمی‌گرداند.', 'withContext dispatcher را برای یک بخش تغییر می‌دهد.', 'SupervisorJob شکست یک فرزند را به بقیه منتقل نمی‌کند.', 'لغو با CancellationException انجام می‌شود و باید cooperative باشد.'],
        String.raw`import kotlinx.coroutines.*

suspend fun fetchData(): String {
    delay(100)
    return "result"
}

fun main() = runBlocking {
    val job = launch {
        try {
            repeat(5) { i ->
                println("working " + i)
                delay(100)
            }
        } finally {
            println("cleanup done")
        }
    }

    delay(250)
    job.cancelAndJoin()
    println("cancelled")

    val result = withContext(Dispatchers.Default) {
        fetchData()
    }
    println(result)
}`,
        String.raw`working 0
working 1
working 2
cleanup done
cancelled
result`,
        'هر coroutine باید قابل لغو باشد؛ delay و توابع suspend این کار را انجام می‌دهند اما در حلقه‌های محاسباتی سنگین از ensureActive یا yield استفاده کنید.');

    add(681, 'Kotlin Flow API', 'API Flow در kotlinx.coroutines برای جریان‌های دادهٔ ناهم‌زمان سرد است و شامل سازندهٔ flow، تبدیل‌های map/filter/transform، اپراتورهای هم‌روندی مثل flatMapLatest، buffer، conflate، debounce، جمع‌کننده‌ها مثل toList، first، collect و جریان‌های داغ StateFlow و SharedFlow است. Flow با structured concurrency یکپارچه است و لغو collect کل زنجیره را لغو می‌کند.', 
        ['flow { emit(...) } جریان سرد می‌سازد.', 'filter/map/onEach روی جریان اعمال می‌شوند.', 'flatMapLatest کار قبلی را هنگام ورودی جدید لغو می‌کند.', 'StateFlow وضعیت جاری و SharedFlow رویدادها را حمل می‌کند.', 'catch خطاهای بالادست را مدیریت می‌کند.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.flow.*

fun main() = runBlocking {
    val state = MutableStateFlow(0)
    val doubled = state.map { it * 2 }

    val job = launch {
        doubled.collect { println("value=" + it) }
    }

    state.value = 1
    delay(20)
    state.value = 5
    delay(20)
    state.value = 5
    delay(20)

    job.cancel()

    val events = MutableSharedFlow<String>()
    val collector = launch {
        events.take(2).collect { println("event=" + it) }
    }
    delay(10)
    events.emit("start")
    events.emit("stop")
    collector.join()
}`,
        String.raw`value=0
value=2
value=10
event=start
event=stop`,
        'Flow را برای پردازش جریان، StateFlow برای وضعیت قابل مشاهده و SharedFlow/Channel برای رویدادهای یک‌بارمصرف به کار ببرید.');

    add(682, 'Kotlin Reflection API', 'Reflection API کاتلین در ماژول kotlin-reflect امکان بررسی کلاس‌ها، توابع، ویژگی‌ها و annotationها در زمان اجرا را فراهم می‌کند. با ::ClassName یا ::function ارجاع KClass یا KFunction می‌گیرید و می‌توانید نام، نوع، پارامترها و اعضا را بخوانید. Reflection برای فریمورک‌ها و ابزارها قدرتمند است اما هزینهٔ عملکرد دارد و در Kotlin/Native و JS محدود است.', 
        ['kotlin-reflect وابستگی اضافی برای reflection کامل است.', '::MyClass یک KClass برمی‌گرداند.', '::function یا Class::method برای ارجاع تابع استفاده می‌شود.', 'memberProperties و memberFunctions اعضا را فهرست می‌کنند.', 'Reflection در common code KMP قابل استفاده نیست.'],
        String.raw`import kotlin.reflect.full.memberProperties
import kotlin.reflect.full.memberFunctions

data class User(val id: Int, val name: String)

fun main() {
    val kClass = User::class
    println(kClass.simpleName)

    kClass.memberProperties.forEach { property ->
        println("property=" + property.name)
    }

    val constructor = kClass.constructors.first()
    val user = constructor.call(1, "Sara")
    println(user)

    kClass.memberFunctions
        .filter { it.name == "toString" }
        .forEach { println("function=" + it.name) }
}`,
        String.raw`User
property=id
property=name
User(id=1, name=Sara)
function=toString`,
        'Reflection را از مسیرهای داغ و کد پرتکرار دور نگه دارید؛ اگر فقط نیاز به نام یا annotation دارید گاهی کد تولیدشده یا KSP سریع‌تر و چندپلتفرمی‌تر است.');

    add(683, 'Kotlin Serialization API', 'API سریالایزیشن کاتلین شامل annotationها (@Serializable، @SerialName، @Transient، @Contextual)، کلاس Json و توابع encodeToString/decodeFromString، serializersModule و قالب‌های دیگر است. با این API می‌توان مدل‌ها را به JSON و قالب‌های باینری تبدیل کرد. برای محافظت در برابر تغییر مدل‌ها از تنظیمات Json و @SerialName استفاده کنید.', 
        ['@Serializable کلاس را برای تولید serializer علامت می‌زند.', '@SerialName نام فیلد در JSON را تغییر می‌دهد.', '@Transient فیلد را از سریالایزیشن کنار می‌گذارد.', 'Json { ignoreUnknownKeys = true } سازگاری رو به جلو را بهتر می‌کند.', 'encodeToString/decodeFromString توابع اصلی تبدیل‌اند.'],
        String.raw`import kotlinx.serialization.*
import kotlinx.serialization.json.*

@Serializable
data class User(
    val id: Int,
    @SerialName("full_name") val name: String,
    @Transient val cached: Boolean = false
)

fun main() {
    val user = User(1, "Sara", cached = true)
    val text = Json.encodeToString(user)
    println(text)

    val decoded = Json.decodeFromString<User>(text)
    println(decoded)

    val lenient = Json { ignoreUnknownKeys = true }
    val parsed = lenient.decodeFromString<User>("""
        {"id":2,"full_name":"Ali","extra":"ignored"}
    """.trimIndent())
    println(parsed.name)
}`,
        String.raw`{"id":1,"full_name":"Sara"}
User(id=1, name=Sara, cached=false)
Ali`,
        'قرارداد JSON را برای مصرف‌کنندگان بیرونی پایدار نگه دارید: نام فیلدها را با @SerialName صریح کنید و تغییرات سازگارنما را با تست بررسی نمایید.');

    add(684, 'Kotlin Gradle Plugin Reference', 'پلاگین Gradle کاتلین با شناسه‌هایی مثل org.jetbrains.kotlin.jvm، org.jetbrains.kotlin.multiplatform و org.jetbrains.kotlin.android اعمال می‌شود و DSL کاتلین در بلوک kotlin تنظیمات jvmToolchain، compilerOptions، sourceSets و targetها را فراهم می‌کند. این پلاگین نسخهٔ کامپایلر را تعیین می‌کند و تسک‌های ساخت، تست و انتشار را به Gradle اضافه می‌نماید.', 
        ['kotlin(\"jvm\") پروژهٔ JVM و kotlin(\"multiplatform\") پروژهٔ KMP را پیکربندی می‌کند.', 'jvmToolchain نسخهٔ JDK را تنظیم می‌کند.', 'compilerOptions پرچم‌های کامپایلر و opt-in را کنترل می‌کند.', 'sourceSets وابستگی‌ها و تنظیمات هر source set را نگه می‌دارد.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
}

kotlin {
    jvmToolchain(17)
    compilerOptions {
        freeCompilerArgs.add("-Xjsr305=strict")
    }
}

dependencies {
    implementation(kotlin("stdlib"))
    testImplementation(kotlin("test"))
}`,
        String.raw`BUILD SUCCESSFUL`,
        'نسخهٔ پلاگین Kotlin را در یک مکان مرکزی (version catalog یا plugin management) تعیین کنید تا بین ماژول‌ها ناهماهنگی ایجاد نشود.');

    add(685, 'Kotlin Multiplatform Gradle DSL Reference', 'DSL پلاگین Kotlin Multiplatform در بلوک kotlin شامل تعریف targetها مثل jvm()، androidTarget()، js، wasmJs و iosArm64()، پیکربندی sourceSets و وابستگی‌ها، ساختار hierarchies و تنظیمات انتشار است. این DSL کنترل کامل بر source setها، کامپایل‌ها و taskها می‌دهد و برای ساختاردهی صحیح کد مشترک ضروری است.', 
        ['targetها در بلوک kotlin تعریف می‌شوند.', 'sourceSets وابستگی‌ها و کد هر بخش را سازمان می‌دهند.', 'applyDefaultHierarchyTemplate ساختار میانی را خودکار می‌سازد.', 'دارایی‌های انتشار با maven-publish تنظیم می‌شوند.', 'وابستگی‌ها در commonMain و platform source setها جدا هستند.'],
        String.raw`plugins {
    kotlin("multiplatform") version "2.1.0"
}

kotlin {
    jvm()
    js {
        browser()
        nodejs()
    }
    iosArm64()
    iosSimulatorArm64()

    sourceSets {
        commonMain.dependencies {
            implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
            implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3")
        }
        commonTest.dependencies {
            implementation(kotlin("test"))
        }
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'برای افزودن target جدید، ابتدا بررسی کنید کد common فقط به APIهای مشترک وابسته باشد؛ سپس actualها و وابستگی‌های پلتفرمی را در source set همان target اضافه کنید.');

    add(686, 'Kotlin Compiler Reference', 'کامپایلر کاتلین kotlinc نقاط ورود مختلفی دارد: کامپایل مستقیم فایل‌ها، اجرای اسکریپت با -script، REPL با kotlinc -repl و کامپایل به JS یا Native در ابزارهای جداگانه. گزینه‌های مهم شامل -language-version، -api-version، -jvm-target، -Xjsr305، opt-inها و -Werror هستند. در پروژه‌های Gradle معمولاً Gradle این گزینه‌ها را مدیریت می‌کند.', 
        ['kotlinc فایل‌ها را به JVM bytecode کامپایل می‌کند.', '-include-runtime برای ساخت jar قابل اجرا مفید است.', '-language-version و -api-version سطح سازگاری را کنترل می‌کنند.', 'PRAGMAها و opt-in برای APIهای آزمایشی به کار می‌روند.', 'در Gradle گزینه‌ها در compilerOptions تنظیم شوند.'],
        String.raw`// Hello.kt
fun main() {
    println("Hello from kotlinc")
}

// Commands:
// kotlinc Hello.kt -include-runtime -d hello.jar
// java -jar hello.jar
// kotlinc -script script.kts
// kotlinc -language-version 2.0 Hello.kt

fun main() {
    println("Hello from kotlinc")
}`,
        String.raw`Hello from kotlinc`,
        'پرچم‌های کامپایلر را در build script پروژه مستند کنید و هنگام ارتقای نسخهٔ Kotlin، گزینه‌های منسوخ یا حذف‌شده را بررسی کنید.');

    add(687, 'Kotlin Coding Conventions', 'قراردادهای کدنویسی کاتلین توسط JetBrains منتشر می‌شود و شامل قالب‌بندی (تودرتویی ۴ فاصله)، نام‌گذاری (camelCase برای متغیر/تابع، PascalCase برای کلاس، UPPER_SNAKE_CASE برای const)، ساختار فایل، ترتیب اعضا، فاصله‌گذاری و طول خط است. رعایت این قراردادها کد را برای همهٔ اعضای تیم خوانا و ابزارها را دقیق‌تر می‌کند.', 
        ['نام کلاس PascalCase و نام تابع/ویژگی camelCase است.', 'ثابت‌ها با UPPER_SNAKE_CASE و val/var معنادار نام‌گذاری شوند.', 'تودرتویی با ۴ فاصله و خطوط حداکثر حدود ۱۲۰ کاراکتر.', 'importهای اضافه حذف و importها مرتب شوند.', 'از ktlint یا دستور IDE برای بررسی خودکار استفاده کنید.'],
        String.raw`const val MAX_RETRY_COUNT = 3

data class OrderSummary(
    val orderId: Int,
    val totalPrice: Int
)

class OrderService {
    fun applyDiscount(summary: OrderSummary, percent: Int): OrderSummary {
        val discounted = summary.totalPrice * (100 - percent) / 100
        return summary.copy(totalPrice = discounted)
    }
}

fun main() {
    val summary = OrderSummary(1, 100)
    println(OrderService().applyDiscount(summary, 10))
}`,
        String.raw`OrderSummary(orderId=1, totalPrice=90)`,
        'سبک تیم را در یک تنظیمات مشترک ktlint یا EditorConfig ثبت کنید تا بررسی به سلیقهٔ شخصی تبدیل نشود و بازبینی روی منطق تمرکز کند.');

    add(688, 'Kotlin Idioms', 'این درس الگوهای رایج و idiomatic کاتلین را مرور می‌کند: داده‌های تغییرناپذیر با data class، استفاده از expression function، when روی sealed class، let برای nullableها، apply برای ساختن شیء، collection pipeline، با تابع‌های سطح بالا و propertyهای محاسبه‌شده. هدف نوشتن کدی است که برای یک کاتلینی‌نویس آشنا و قابل فهم باشد.', 
        ['برای مدل داده از data class و val استفاده کنید.', 'when روی sealed class را کامل و بدون else بنویسید.', 'توابع کوچک را به expression body تبدیل کنید.', 'از کتابخانهٔ استاندارد به‌جای حلقه‌های دستی استفاده کنید.', 'قابلیت‌های nullable را با ?. و ?: مدیریت کنید.'],
        String.raw`sealed interface PaymentResult {
    data class Success(val transactionId: String) : PaymentResult
    data class Failure(val reason: String) : PaymentResult
}

fun describe(result: PaymentResult): String = when (result) {
    is PaymentResult.Success -> "paid: " + result.transactionId
    is PaymentResult.Failure -> "failed: " + result.reason
}

fun main() {
    val results = listOf(
        PaymentResult.Success("T-100"),
        PaymentResult.Failure("insufficient funds")
    )
    results.map(::describe).forEach(::println)

    val names = listOf("Sara", "Ali", "Mina")
    println(names.filter { it.length > 3 }.joinToString(", "))
}`,
        String.raw`paid: T-100
failed: insufficient funds
Sara, Mina`,
        'idiomها راهنما هستند نه قانون مقدس؛ اگر الگویی کد را برای تیم نامفهوم کرد، سادگی و خوانایی را ترجیح دهید و دلیل را در بازبینی توضیح دهید.');

    add(689, 'Kotlin Learning Materials', 'منابع یادگیری رسمی کاتلین شامل مستندات kotlinlang.org، Kotlin Koans، Kotlin by Example، راهنماهای KMP و بلاگ JetBrains است. برای یادگیری مسیرمند، ترکیبی از خواندن مستندات، تمرین‌های تعاملی و پروژه‌های کوچک واقعی بهترین نتیجه را می‌دهد. تمرکز اولیه بر مبانی زبان و سپس انتخاب یک حوزه مثل Android، سرور یا KMP توصیه می‌شود.', 
        ['مستندات رسمی kotlinlang.org مرجع اصلی است.', 'Kotlin Koans و Kotlin by Example تمرین‌های تعاملی عالی دارند.', 'برای هر حوزه (Android، KMP، سرور) راهنمای اختصاصی وجود دارد.', 'یادگیری را با پروژهٔ کوچک واقعی تمرین کنید.', 'نسخهٔ مستندات را با نسخهٔ Kotlin پروژه هماهنگ نگه دارید.'],
        String.raw`// A simple learning plan in code-like steps:
// 1. kotlinlang.org/docs -> basics, null safety, collections
// 2. Kotlin Koans -> finish all exercises
// 3. Build a console app and add tests
// 4. Choose a track: Android, Ktor server, or KMP
// 5. Read official docs for that track and build a small project

fun main() {
    println("Official docs: https://kotlinlang.org/docs/home.html")
    println("Koans: https://play.kotlinlang.org/koans/overview")
    println("Kotlin by Example: https://play.kotlinlang.org/byExample/overview")
}`,
        String.raw`Official docs: https://kotlinlang.org/docs/home.html
Koans: https://play.kotlinlang.org/koans/overview
Kotlin by Example: https://play.kotlinlang.org/byExample/overview`,
        'به‌جای تماشای بی‌پایان آموزش، هر مفهوم را بلافاصله در یک پروژهٔ کوچک به کار ببرید؛ ساختن چیزی که کار کند یادگیری را تثبیت می‌کند.');

    add(690, 'Kotlin Documentation PDF', 'مستندات رسمی کاتلین در وب با فایل‌های PDF هم قابل دسترسی است؛ صفحات مستندات امکان دانلود نسخهٔ PDF یا چاپ صفحه را دارند و برخی نسخه‌های آفلاین برای مطالعه بدون اینترنت مفیدند. این فایل‌ها برای مرور مباحث و آموزش تیم مناسب‌اند، اما وب‌سایت رسمی به‌روزتر و کامل‌تر است و باید نسخهٔ آن را با نسخهٔ Kotlin تطبیق دهید.', 
        ['PDFها نسخهٔ آفلاین و قابل چاپ مستندات‌اند.', 'برای جدیدترین تغییرات، وب‌سایت رسمی را ترجیح دهید.', 'صفحات مستندات معمولاً دکمهٔ دانلود PDF یا چاپ دارند.', 'نسخهٔ زبان و کتابخانهٔ سند را با پروژه بررسی کنید.', 'برای مرجع تیمی، فایل‌های PDF را در مخزن مستندات نگه دارید.'],
        String.raw`fun main() {
    val sources = listOf(
        "Official site: kotlinlang.org/docs",
        "PDF: use the print/download option on documentation pages",
        "Offline copy: store the PDF with your project docs"
    )
    sources.forEach { println(it) }
}`,
        String.raw`Official site: kotlinlang.org/docs
PDF: use the print/download option on documentation pages
Offline copy: store the PDF with your project docs`,
        'مستندات وب را همراه نسخهٔ Kotlin پروژه بررسی کنید؛ اگر PDF آفلاین نگه می‌دارید، تاریخ و نسخهٔ آن را یادداشت کنید تا کهنه شدن آن مشخص باشد.');

    add(691, 'Kotlin Books', 'کتاب‌های خوب کاتلین برای عمق‌بخشی به دانش زبان و حوزه‌های تخصصی مفیدند: کتاب‌هایی مثل «Kotlin in Action» برای مبانی و idiomatic کاتلین، «Atomic Kotlin» برای تمرین گام‌به‌گام، «Programming Kotlin» و کتاب‌های KMP و Android با Compose. کتاب‌ها ساختارمند پیش می‌روند، اما باید نسخهٔ کتاب با نسخهٔ Kotlin و ابزارهای فعلی هماهنگ باشد.', 
        ['برای مبانی Kotlin in Action و Atomic Kotlin منابع شناخته‌شده‌ای هستند.', 'برای Android کتاب‌های Compose و Android Architecture را بررسی کنید.', 'برای KMP کتاب‌ها و راهنماهای رسمی جدیدترند.', 'نسخهٔ چاپ کتاب را با نسخهٔ Kotlin پروژه تطبیق دهید.', 'کتاب را با تمرین‌های عملی همراه کنید.'],
        String.raw`data class Book(val title: String, val topic: String, val level: String)

fun main() {
    val suggestions = listOf(
        Book("Kotlin in Action", "language", "beginner-intermediate"),
        Book("Atomic Kotlin", "language", "beginner"),
        Book("Android Development with Kotlin", "android", "intermediate"),
        Book("Kotlin Multiplatform by Tutorials", "kmp", "intermediate-advanced")
    )
    suggestions.forEach { println(it.title + " (" + it.topic + ", " + it.level + ")") }
}`,
        String.raw`Kotlin in Action (language, beginner-intermediate)
Atomic Kotlin (language, beginner)
Android Development with Kotlin (android, intermediate)
Kotlin Multiplatform by Tutorials (kmp, intermediate-advanced)`,
        'هر کتاب را با نسخهٔ فعلی Kotlin و ابزارها بررسی کنید؛ برخی APIها و توصیه‌های کتاب‌های قدیمی ممکن است منسوخ یا تغییر کرده باشند.');

    add(692, 'Kotlin Tips', 'این درس مجموعه‌ای از نکته‌های کاربردی روزمره است: استفاده از val تا حد امکان، تبدیل if/when به expression، استفادهٔ درست از let/apply/also، پرهیز از !!، نوشتن named argument برای پارامترهای Boolean، استفاده از Sequence برای زنجیره‌های بزرگ، و کوتاه‌نگه‌داشتن توابع و فایل‌ها. این tips به کیفیت و خوانایی کد کمک می‌کنند.', 
        ['ترجیح val به var و ترجیح تغییرناپذیری.', 'پارامترهای Boolean را با named argument صدا بزنید.', 'از !! پرهیز و از ?. و ?: استفاده کنید.', 'عملگرهای دامنه را با نام‌های واضح جدا کنید.', 'توابع طولانی را به توابع کوچک‌تر با نام معنادار تقسیم کنید.'],
        String.raw`data class Connection(val host: String, val port: Int, val encrypted: Boolean)

fun connect(connection: Connection): String =
    if (connection.port == 443 && connection.encrypted) {
        "secure://" + connection.host
    } else {
        "http://" + connection.host + ":" + connection.port
    }

fun main() {
    println(connect(Connection("example.com", 443, encrypted = true)))
    println(connect(Connection(host = "localhost", port = 8080, encrypted = false)))
}`,
        String.raw`secure://example.com
http://localhost:8080`,
        'از named argument برای پارامترهای Boolean و پارامترهای هم‌نوع استفاده کنید تا فراخوانی بدون مراجعه به تعریف تابع قابل فهم باشد.');

    add(693, 'Kotlin Core Track', 'مسیر Core Track یا مبانی کاتلین مسیری ساختارمند برای یادگیری زبان است: شروع از syntax و متغیرها، سپس کنترل جریان، توابع، null safety، مجموعه‌ها، شیءگرایی، جنریک‌ها، lambda، مدیریت خطا و coroutineها. پس از این هسته، انتخاب یک مسیر تخصصی مثل Android، Ktor، KMP یا پردازش داده معنا پیدا می‌کند. این دورهٔ ۶۹۵ درسی همین مسیر را پوشش می‌دهد.', 
        ['مبانی: syntax، متغیرها، نوع‌ها، عملگرها.', 'ساختار برنامه: شرط، حلقه، توابع، null safety.', 'کتابخانه: مجموعه‌ها، رشته‌ها، exceptionها.', 'پیشرفته: شیءگرایی، جنریک‌ها، coroutineها، Flow.', 'تخصصی: KMP، ابزار build، تعامل Java، تست و پروژه‌ها.'],
        String.raw`// Core track checklist:
// [x] syntax and types
// [x] control flow and functions
// [x] null safety and collections
// [x] OOP, generics, lambdas
// [ ] coroutines and flows in depth
// [ ] testing and build tools
// [ ] choose a specialization track

fun main() {
    println("Complete the core, then pick a specialization")
}`,
        String.raw`Complete the core, then pick a specialization`,
        'هیچ مرحله‌ای را بدون تمرین عملی رد نکنید؛ برای هر مبحث هسته یک قطعه کد کوچک بنویسید و خروجی آن را با انتظار خود مقایسه کنید.');

    add(694, 'Kotlin Advent of Code', 'Advent of Code مجموعه‌ای از چالش‌های سالانه الگوریتمی است که برای تمرین کاتلین بسیار محبوب است. هر روز یک مسئله با ورودی متنی دارد که باید تجزیه، پردازش و حل شود. با کاتلین می‌توان از مجموعه‌ها، data class، regex و توابع زنجیره‌ای برای حل کوتاه و خوانا استفاده کرد. تمرین اصلی، خواندن ورودی، شکستن مسئله و تست با مثال‌های کوچک است.', 
        ['ورودی روزانه را با توابع فایل یا string بخوانید.', 'برای هر روز تست کوچک روی مثال رسمی بنویسید.', 'از data class و مجموعه‌ها برای مدل‌سازی استفاده کنید.', 'راه‌حل را ساده و سپس بهینه بنویسید.', 'کد خود را در مخزن جدا نگه دارید.'],
        String.raw`fun solve(input: String): Int {
    return input.lineSequence()
        .mapNotNull { it.trim().toIntOrNull() }
        .zipWithNext()
        .count { (a, b) -> b > a }
}

fun main() {
    val sample = """
        199
        200
        208
        210
        200
        207
        240
        269
        260
        263
    """.trimIndent()
    println(solve(sample))
}`,
        String.raw`7`,
        'Advent of Code را با کد و تست تمیز انجام دهید؛ هدف تمام‌کردن سریع نیست، تمرین حل مسئله با مجموعه‌ها و الگوریتم‌های درست است.');

    add(695, 'Kotlin Hands-on Tutorials', 'آموزش‌های عملی کاتلین (Hands-on Tutorials) در سایت رسمی، پروژه‌های گام‌به‌گامی هستند که در آن‌ها یک برنامهٔ واقعی ساخته می‌شود: مثلاً ساخت API با Ktor، برنامهٔ Android با Compose، پروژهٔ KMP یا بازی/ابزار خط فرمان. این آموزش‌ها با کد واقعی و اجرای مرحله‌به‌مرحله، شکاف بین یادگیری زبان و ساخت پروژه را پر می‌کنند و پایان این دوره بهترین نقطهٔ شروع برای آن‌ها است.', 
        ['آموزش‌های رسمی kotlinlang.org پروژه‌محور و گام‌به‌گام‌اند.', 'آن‌ها را همراه با اجرای واقعی کد دنبال کنید.', 'برای هر آموزش، پروژه را کمی تغییر دهید تا مفاهیم تثبیت شوند.', 'پس از آن، پروژه‌های شخصی خودتان را بسازید و تست بنویسید.', 'منابع رسمی را با نسخهٔ فعلی Kotlin و کتابخانه‌ها بررسی کنید.'],
        String.raw`// Suggested next steps after this course:
// 1. Build a Ktor REST API with tests
// 2. Build a Compose Multiplatform or Android screen
// 3. Build a Kotlin Multiplatform shared module
// 4. Publish a small library and write docs

fun main() {
    println("Course complete: 695 lessons")
    println("Next: pick a hands-on tutorial on kotlinlang.org and build it")
}`,
        String.raw`Course complete: 695 lessons
Next: pick a hands-on tutorial on kotlinlang.org and build it`,
        'یادگیری کاتلین با ساخت پروژه‌های واقعی ادامه می‌یابد؛ یک آموزش عملی انتخاب کنید، آن را کامل کنید و سپس پروژه را با نیازهای خودتان گسترش دهید.');
})();
