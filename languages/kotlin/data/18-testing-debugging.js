(function () {
    const add = kotlinGroup('Kotlin Testing and Debugging');

    add(512, 'Kotlin Testing', 'تست‌نویسی در کاتلین برای اطمینان از درستی رفتار کد، جلوگیری از بازگشت خطا و مستندسازی انتظارات استفاده می‌شود. کتابخانهٔ kotlin.test یک API مشترک برای چند پلتفرم فراهم می‌کند و روی JVM معمولاً با JUnit اجرا می‌شود. تست‌ها کد تولیدی را از طریق API عمومی آن بررسی می‌کنند.', 
        ['تست‌ها رفتار مورد انتظار را مشخص و خودکار بررسی می‌کنند.', 'kotlin.test annotationها و assertionهای مشترک را ارائه می‌دهد.', 'روی JVM می‌توان از JUnit 5 یا JUnit 4 به‌عنوان اجراکننده استفاده کرد.', 'تست‌ها باید سریع، مستقل و قابل تکرار باشند.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals

fun add(a: Int, b: Int): Int = a + b

class MathTest {
    @Test
    fun addsTwoNumbers() {
        assertEquals(5, add(2, 3))
        println("test passed")
    }
}`,
        String.raw`test passed`,
        'هر تست را روی یک رفتار مشخص متمرکز کنید و نام تست را طوری بنویسید که شرط موفقیت را بیان کند.');

    add(513, 'Unit Testing', 'تست واحد کوچک‌ترین بخش قابل تست کد، معمولاً یک تابع یا کلاس، را به‌صورت مجزا بررسی می‌کند. یک تست واحد خوب سریع است، به شبکه یا فایل وابسته نیست و مسیرهای عادی و خطا را پوشش می‌دهد. در کاتلین با kotlin.test یا JUnit می‌توان تست‌های واحد نوشت.', 
        ['هر تست یک رفتار یا یک شرط را بررسی می‌کند.', 'ورودی‌ها و خروجی‌های مورد انتظار را صریح مشخص کنید.', 'حالت‌های مرزی و خطا را نیز تست کنید.', 'تست واحد نباید به ترتیب اجرای تست‌های دیگر وابسته باشد.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

class Calculator {
    fun divide(a: Int, b: Int): Int {
        require(b != 0) { "b must not be zero" }
        return a / b
    }
}

class CalculatorTest {
    @Test
    fun dividesNumbers() {
        assertEquals(5, Calculator().divide(10, 2))
        println("divide test passed")
    }

    @Test
    fun rejectsZeroDivisor() {
        assertFailsWith<IllegalArgumentException> {
            Calculator().divide(10, 0)
        }
    }
}`,
        String.raw`divide test passed`,
        'برای هر باگ پیدا شده ابتدا یک تست شکست‌خورده بنویسید، سپس کد را اصلاح کنید تا تست سبز شود.');

    add(514, 'Test Structure', 'تست‌ها معمولاً از الگوی Arrange-Act-Assert یا Given-When-Then پیروی می‌کنند: ابتدا وضعیت و ورودی را آماده می‌کنید، سپس عمل موردنظر را اجرا می‌کنید و در پایان خروجی را بررسی می‌کنید. این ساختار تست را خواناتر و عیب‌یابی آن را ساده‌تر می‌کند.', 
        ['Arrange داده‌ها و شیء مورد آزمایش را آماده می‌کند.', 'Act عملیات یا تابع موردنظر را اجرا می‌کند.', 'Assert نتیجه را با انتظار مقایسه می‌کند.', 'هر تست باید فقط یک دلیل برای شکست داشته باشد.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals

class Stack {
    private val items = mutableListOf<Int>()
    fun push(value: Int) { items.add(value) }
    fun pop(): Int = items.removeAt(items.lastIndex)
    fun size(): Int = items.size
}

class StackTest {
    @Test
    fun pushAddsItemToStack() {
        // Arrange
        val stack = Stack()

        // Act
        stack.push(7)

        // Assert
        assertEquals(1, stack.size())
        assertEquals(7, stack.pop())
        println("test passed")
    }
}`,
        String.raw`test passed`,
        'اگر بخش Arrange تست خیلی طولانی شد، از تابع کمکی fixture بسازید تا هدف تست روشن بماند.');

    add(515, 'Test Assertions', 'Assertionها نتیجهٔ واقعی را با انتظار مقایسه می‌کنند و در صورت عدم تطابق تست را شکست می‌دهند. کاتلین توابعی مثل assertEquals، assertTrue، assertFalse، assertNull، assertNotNull و assertFailsWith را فراهم می‌کند که پیام خطای واضح تولید می‌کنند.', 
        ['assertEquals مقدار واقعی و مورد انتظار را مقایسه می‌کند.', 'assertTrue و assertFalse شرط بولی را بررسی می‌کنند.', 'assertNull و assertNotNull وضعیت null بودن را بررسی می‌کنند.', 'assertFailsWith انتظار پرتاب یک استثنای مشخص را بیان می‌کند.'],
        String.raw`import kotlin.test.*

class AssertionTest {
    @Test
    fun checksCommonAssertions() {
        val list = listOf(1, 2, 3)

        assertEquals(3, list.size)
        assertTrue(list.contains(2))
        assertFalse(list.isEmpty())
        assertNull(list.firstOrNull { it > 10 })
        assertNotNull(list.firstOrNull { it == 1 })
        assertFailsWith<IllegalArgumentException> {
            require(false) { "expected" }
        }
        println("assertions passed")
    }
}`,
        String.raw`assertions passed`,
        'در assertion پیام یا انتظار را دقیق بنویسید تا در صورت شکست، علت بدون دیباگ کردن مشخص باشد.');

    add(516, 'Test Fixtures', 'Fixture داده‌ها و وضعیت مشترکی است که چند تست به آن نیاز دارند. می‌توان fixture را در تابع کمکی، ویژگی کلاس تست یا متدهای setup/teardown ساخت. هدف جلوگیری از تکرار آماده‌سازی و تضمین وضعیت تمیز برای هر تست است.', 
        ['setup قبل از هر تست وضعیت اولیه را می‌سازد.', 'teardown بعد از هر تست منابع را آزاد می‌کند.', 'fixture را در حد نیاز تست کوچک نگه دارید.', 'هر تست نباید به تغییرات تست قبلی وابسته باشد.'],
        String.raw`import kotlin.test.*

class UserRepository {
    private val users = mutableListOf<String>()
    fun add(name: String) { users.add(name) }
    fun all(): List<String> = users.toList()
    fun clear() { users.clear() }
}

class UserRepositoryTest {
    private lateinit var repository: UserRepository

    @BeforeTest
    fun setUp() {
        repository = UserRepository()
        repository.add("Sara")
    }

    @AfterTest
    fun tearDown() {
        repository.clear()
    }

    @Test
    fun containsFixtureUser() {
        assertEquals(listOf("Sara"), repository.all())
        println("fixture test passed")
    }
}`,
        String.raw`fixture test passed`,
        'fixtureهای پیچیده را در توابع کمکی با نام روشن بسازید تا خود تست کوتاه و خوانا بماند.');

    add(517, 'Test Annotations', 'Annotationهای تست چرخهٔ عمر و رفتار تست‌ها را مشخص می‌کنند. در kotlin.test annotationهایی مثل @Test برای تعریف تست، @BeforeTest و @AfterTest برای آماده‌سازی و پاک‌سازی، و @Ignore برای رد کردن موقت تست وجود دارد. روی JVM این‌ها به annotationهای JUnit نگاشت می‌شوند.', 
        ['@Test یک تابع را به‌عنوان تست معرفی می‌کند.', '@BeforeTest قبل از هر تست و @AfterTest بعد از آن اجرا می‌شود.', '@Ignore تست را موقتاً رد می‌کند و باید دلیل آن ذکر شود.', 'annotationها را از بستهٔ kotlin.test import کنید.'],
        String.raw`import kotlin.test.*

class AnnotationTest {
    @BeforeTest
    fun before() {
        println("before each test")
    }

    @AfterTest
    fun after() {
        println("after each test")
    }

    @Test
    fun activeTest() {
        println("running test")
        assertTrue(true)
    }

    @Ignore
    @Test
    fun ignoredTest() {
        println("never runs")
    }
}`,
        String.raw`before each test
running test
after each test`,
        'تست‌های @Ignore را با issue یا دلیل مشخص علامت بزنید و برای مدت طولانی رهایشان نکنید.');

    add(518, 'Kotlin Test', 'کتابخانهٔ kotlin-test یک API چندپلتفرمی برای نوشتن تست فراهم می‌کند که با JUnit، TestNG و سایر فریمورک‌ها سازگار است. با افزودن وابستگی kotlin("test") می‌توانید از annotationها و assertionهای مشترک در کد مشترک Multiplatform نیز استفاده کنید.', 
        ['kotlin("test") وابستگی استاندارد تست در پروژه‌های کاتلین است.', 'assertionها با نام‌های ساده مثل assertEquals در دسترس‌اند.', 'روی JVM می‌توان همان تست‌ها را با JUnit اجرا کرد.', 'برای تست‌های اختصاصی پلتفرم می‌توان از APIهای JUnit نیز استفاده کرد.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals

class StringUtils {
    fun initials(name: String): String =
        name.trim()
            .split(" ")
            .filter { it.isNotBlank() }
            .joinToString("") { it.first().uppercase() }
}

class StringUtilsTest {
    @Test
    fun buildsInitials() {
        val result = StringUtils().initials("sara ahmadi")
        assertEquals("SA", result)
        println("initials test passed")
    }
}`,
        String.raw`initials test passed`,
        'در پروژه‌های Multiplatform تست‌های مشترک را در commonTest بنویسید و تست‌های وابسته به پلتفرم را در source set همان پلتفرم قرار دهید.');

    add(519, 'JUnit', 'JUnit محبوب‌ترین فریمورک تست برای JVM است. نسخهٔ ۵ (JUnit Jupiter) با annotationهایی مثل @Test، @BeforeEach و @AfterEach و کلاس Assertions کار می‌کند. در پروژهٔ Gradle کاتلین کافی است وابستگی JUnit 5 اضافه و useJUnitPlatform فعال شود.', 
        ['JUnit 5 از @BeforeEach و @AfterEach برای چرخهٔ عمر استفاده می‌کند.', 'assertEquals و assertThrows در کلاس Assertions قرار دارند.', 'برای اجرای JUnit 5 در Gradle باید useJUnitPlatform تنظیم شود.', 'JUnit 4 همچنان در پروژه‌های قدیمی رایج است.'],
        String.raw`import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.junit.jupiter.api.Assertions.assertEquals

class PriceCalculator {
    fun total(price: Int, quantity: Int): Int = price * quantity
}

class PriceCalculatorTest {
    private lateinit var calculator: PriceCalculator

    @BeforeEach
    fun setUp() {
        calculator = PriceCalculator()
    }

    @Test
    fun multipliesPriceByQuantity() {
        assertEquals(300, calculator.total(100, 3))
        println("JUnit test passed")
    }
}`,
        String.raw`JUnit test passed`,
        'برای پروژهٔ جدید JUnit 5 را انتخاب کنید؛ JUnit 4 فقط برای سازگاری با کد قدیمی نگه داشته شود.');

    add(520, 'Test-Driven Development', 'توسعهٔ تست‌محور یا TDD چرخهٔ کوتاه قرمز-سبز-بازآرایی دارد: ابتدا یک تست شکست‌خورده برای رفتار جدید می‌نویسید، سپس کمترین کد را برای سبز شدن تست اضافه می‌کنید و در پایان کد را بدون تغییر رفتار بازآرایی می‌کنید. این روش طراحی را از نیاز واقعی شروع می‌کند.', 
        ['Red: تستی بنویسید که برای رفتار پیاده‌نشده شکست بخورد.', 'Green: ساده‌ترین کد را بنویسید تا تست سبز شود.', 'Refactor: ساختار را بهبود دهید و مطمئن شوید تست‌ها سبز می‌مانند.', 'مراحل را کوتاه و مکرر نگه دارید.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals

fun fizzBuzz(n: Int): String = when {
    n % 15 == 0 -> "FizzBuzz"
    n % 3 == 0 -> "Fizz"
    n % 5 == 0 -> "Buzz"
    else -> n.toString()
}

class FizzBuzzTest {
    @Test
    fun returnsFizzForThree() {
        assertEquals("Fizz", fizzBuzz(3))
    }

    @Test
    fun returnsBuzzForFive() {
        assertEquals("Buzz", fizzBuzz(5))
    }

    @Test
    fun returnsFizzBuzzForFifteen() {
        assertEquals("FizzBuzz", fizzBuzz(15))
    }

    @Test
    fun returnsNumberOtherwise() {
        assertEquals("7", fizzBuzz(7))
        println("TDD cycle completed")
    }
}`,
        String.raw`TDD cycle completed`,
        'TDD برای منطق دامنه و رفع باگ عالی است؛ برای کد صرفاً رابط یا نمونهٔ اولیه لازم نیست همه‌چیز را سخت‌گیرانه دنبال کنید.');

    add(521, 'Mocking', 'Mocking یعنی ساختن شیء جایگزین برای وابستگی‌های خارجی مثل سرویس پرداخت، دیتابیس یا API شبکه تا تست فقط روی منطق خود کد تمرکز کند. کتابخانه‌هایی مثل MockK (رایج در کاتلین) و Mockito امکان تعریف رفتار و بررسی فراخوانی‌ها را می‌دهند.', 
        ['وابستگی‌های خارجی را با mock جایگزین کنید.', 'every یا when رفتار mock را تعیین می‌کند.', 'verify بررسی می‌کند متد مورد انتظار صدا زده شده است.', 'mock را برای مرزهای خارجی به کار ببرید، نه برای همهٔ کلاس‌ها.'],
        String.raw`import io.mockk.every
import io.mockk.mockk
import io.mockk.verify
import kotlin.test.Test
import kotlin.test.assertEquals

interface PaymentGateway {
    fun charge(amount: Int): Boolean
}

class Checkout(private val gateway: PaymentGateway) {
    fun pay(amount: Int): String = if (gateway.charge(amount)) "paid" else "failed"
}

class CheckoutTest {
    @Test
    fun chargesThroughGateway() {
        val gateway = mockk<PaymentGateway>()
        every { gateway.charge(100) } returns true

        val checkout = Checkout(gateway)
        assertEquals("paid", checkout.pay(100))
        verify(exactly = 1) { gateway.charge(100) }
        println("mock verification passed")
    }
}`,
        String.raw`mock verification passed`,
        'وابستگی‌ها را از طریق واسط یا تزریق وابستگی بگیرید تا در تست بتوانید به‌راحتی آن‌ها را جایگزین کنید.');

    add(522, 'Test Doubles', 'Test double هر شیء جایگزینی است که در تست به‌جای شیء واقعی استفاده می‌شود. انواع آن شامل Dummy (فقط برای پر کردن پارامتر)، Stub (پاسخ ثابت)، Spy (ثبت فراخوانی‌ها)، Mock (بررسی تعامل) و Fake (پیاده‌سازی سبک و کارا) است. Fake دستی گاهی از mock سنگین خواناتر است.', 
        ['Dummy هیچ رفتاری ندارد و فقط پارامتر را پر می‌کند.', 'Stub پاسخ‌های از پیش تعیین‌شده می‌دهد.', 'Spy فراخوانی‌ها را ثبت می‌کند.', 'Fake پیاده‌سازی ساده‌شده اما واقعی دارد.'],
        String.raw`interface UserRepository {
    fun findName(id: Int): String?
}

class FakeUserRepository(private val users: Map<Int, String>) : UserRepository {
    override fun findName(id: Int): String? = users[id]
}

class UserService(private val repository: UserRepository) {
    fun greeting(id: Int): String = "Hello, " + (repository.findName(id) ?: "guest")
}

fun main() {
    val service = UserService(FakeUserRepository(mapOf(1 to "Sara")))
    println(service.greeting(1))
    println(service.greeting(2))
}`,
        String.raw`Hello, Sara
Hello, guest`,
        'وقتی می‌توانید یک fake ساده و قابل فهم بنویسید، لازم نیست برای هر تست سراغ mock پیچیده بروید.');

    add(523, 'Coroutine Testing', 'تست coroutineها با کتابخانهٔ kotlinx-coroutines-test و تابع runTest انجام می‌شود. runTest زمان مجازی را کنترل می‌کند تا delayها سریع و قابل پیش‌بینی اجرا شوند. برای تست کدهایی که به dispatcher اصلی وابسته‌اند، از Dispatchers.setMain با یک TestDispatcher استفاده می‌شود.', 
        ['runTest تست را در یک TestScope اجرا می‌کند.', 'delayها با زمان مجازی بدون انتظار واقعی پیش می‌روند.', 'StandardTestDispatcher اجرا را تا advanceUntilIdle یا runCurrent کنترل می‌کند.', 'Dispatchers.setMain و resetMain برای تست کد وابسته به Main است.'],
        String.raw`import kotlinx.coroutines.*
import kotlinx.coroutines.test.runTest
import kotlin.test.Test
import kotlin.test.assertEquals

class Loader {
    suspend fun load(): String {
        delay(1000)
        return "loaded"
    }
}

class LoaderTest {
    @Test
    fun loadsWithVirtualTime() = runTest {
        val result = Loader().load()
        assertEquals("loaded", result)
        println("coroutine test passed at " + testScheduler.currentTime)
    }
}`,
        String.raw`coroutine test passed at 1000`,
        'در تست‌های coroutine از Thread.sleep و runBlocking واقعی پرهیز کنید؛ زمان مجازی تست‌ها را سریع و پایدار نگه می‌دارد.');

    add(524, 'Flow Testing', 'Flowها را نیز با runTest می‌توان تست کرد: جریان را با toList یا first جمع کنید و نتیجه را assertion کنید. چون Flow سرد است، هر collect دوباره اجرا می‌شود و زمان مجازی runTest تأخیرهای داخل flow و onEach را سریع پیش می‌برد. برای جریان‌های داغ و هم‌روندی پیچیده‌تر می‌توان از Turbine استفاده کرد.', 
        ['Flow سرد را با toList یا first در تست جمع کنید.', 'runTest زمان delayها را کنترل می‌کند.', 'برای StateFlow مقدار value را مستقیم بررسی کنید.', 'در تست‌های جریان داغ، collector را در backgroundScope یا با Turbine اجرا کنید.'],
        String.raw`import kotlinx.coroutines.flow.*
import kotlinx.coroutines.test.runTest
import kotlin.test.Test
import kotlin.test.assertEquals

class NumberFlowTest {
    @Test
    fun mapsValues() = runTest {
        val values = flowOf(1, 2, 3)
            .map { it * 2 }
            .onEach { delay(500) }
            .toList()

        assertEquals(listOf(2, 4, 6), values)
        println("flow test passed at " + testScheduler.currentTime)
    }
}`,
        String.raw`flow test passed at 1500`,
        'برای تست‌های واقعی‌تر، جریان خطا و لغو را نیز بررسی کنید، نه فقط مسیر موفق را.');

    add(525, 'Debugging Kotlin', 'دیباگ کردن یعنی پیدا کردن علت رفتار نادرست برنامه. ابزارهای اصلی شامل خواندن پیام استثنا و stack trace، افزودن لاگ موقت، استفاده از debugger و کوچک کردن مسئله با تست است. در کاتلین باید به nullability، اجرای تنبل، coroutineها و تفاوت رفتار JVM و پلتفرم‌های دیگر نیز توجه کرد.', 
        ['پیام استثنا و stack trace را کامل بخوانید.', 'مسئله را با یک تست کوچک بازتولید کنید.', 'فرض‌ها را با لاگ یا debugger بررسی کنید، نه با حدس.', 'پس از رفع باگ، تست بازگشت اضافه کنید.'],
        String.raw`fun parseAge(text: String): Int {
    return text.trim().toIntOrNull()
        ?: throw IllegalArgumentException("Invalid age: $text")
}

fun main() {
    try {
        println(parseAge("25"))
        println(parseAge("abc"))
    } catch (e: IllegalArgumentException) {
        println("Debug: " + e.message)
    }
}`,
        String.raw`25
Debug: Invalid age: abc`,
        'ابتدا علت ریشه‌ای را پیدا و اصلاح کنید؛ چسباندن try/catch دور کل برنامه فقط نشانه را پنهان می‌کند.');

    add(526, 'Debugging with IntelliJ IDEA', 'IntelliJ IDEA یک debugger کامل برای کاتلین دارد: می‌توانید برنامه را در حالت Debug اجرا کنید، breakpoint بگذارید، متغیرها را ببینید، expressionها را ارزیابی کنید و coroutineها را ردیابی نمایید. برای شروع کافی است روی خط موردنظر کلیک کنید تا breakpoint ساخته شود و سپس با دکمهٔ Debug اجرا کنید.', 
        ['Run با Shift+F9 یا آیکون Debug اجرا می‌شود.', 'پنجرهٔ Debug متغیرها، فریم‌های پشته و threadها را نشان می‌دهد.', 'Evaluate Expression برای محاسبهٔ عبارت در زمان توقف است.', 'Coroutine Debugger برای دیدن Jobها و سلسله‌مراتب آن‌هاست.'],
        String.raw`fun factorial(n: Int): Int {
    var result = 1
    for (i in 1..n) {
        result *= i
    }
    return result
}

fun main() {
    println(factorial(5))
}`,
        String.raw`120`,
        'برای دیباگ UI یا سرور، breakpoint شرطی یا logpoint بگذارید تا در اجرای طولانی فقط نقطهٔ موردنظر متوقف شود.');

    add(527, 'Breakpoints', 'Breakpoint نقطه‌ای است که اجرای برنامه در آن متوقف می‌شود تا وضعیت را بررسی کنید. IntelliJ از breakpoint خطی، شرطی (وقتی شرط درست باشد متوقف می‌شود)، exception breakpoint (هنگام پرتاب استثنا) و logpoint (چاپ بدون توقف) پشتیبانی می‌کند.', 
        ['line breakpoint با کلیک روی حاشیهٔ خط ساخته می‌شود.', 'conditional breakpoint با شرط مثل i == 3 فقط در آن حالت متوقف می‌شود.', 'exception breakpoint هنگام پرتاب نوع خاصی از استثنا فعال می‌شود.', 'logpoint پیام را چاپ می‌کند و اجرا را متوقف نمی‌کند.'],
        String.raw`fun main() {
    var total = 0
    for (i in 1..5) {
        total += i * i
    }
    println(total)
}`,
        String.raw`55`,
        'برای حلقه‌های بزرگ از breakpoint شرطی استفاده کنید تا مجبور نباشید صدها بار Step بزنید.');

    add(528, 'Step Over', 'Step Over یا F8 خط جاری را اجرا می‌کند و اگر خط شامل فراخوانی تابع باشد، بدون ورود به داخل تابع از آن عبور می‌کند. این گزینه وقتی مفید است که از درستی تابع فراخوانی‌شده مطمئن هستید و فقط می‌خواهید جریان اصلی را خط‌به‌خط دنبال کنید.', 
        ['Step Over خط فعلی را کامل اجرا و به خط بعد می‌رود.', 'وارد بدنهٔ توابع فراخوانی‌شده نمی‌شود.', 'میانبر پیش‌فرض آن F8 است.'],
        String.raw`fun double(n: Int): Int = n * 2

fun main() {
    val a = double(5)
    val b = double(a)
    println(b)
}`,
        String.raw`20`,
        'برای بررسی سریع منطق اصلی از Step Over استفاده کنید و فقط برای توابع مشکوک Step Into بزنید.');

    add(529, 'Step Into', 'Step Into یا F7 اجرای برنامه را به داخل تابع فراخوانی‌شده در خط جاری می‌برد تا بتوانید بدنهٔ آن را خط‌به‌خط بررسی کنید. این گزینه برای پیدا کردن خطای داخل توابع کتابخانه‌ای یا توابع خودتان مفید است، اما در کتابخانه‌های بزرگ می‌تواند شما را در کدهای بی‌ربط غرق کند.', 
        ['Step Into وارد بدنهٔ تابع فراخوانی‌شده می‌شود.', 'میانبر پیش‌فرض آن F7 است.', 'روی توابع کتابخانه‌ای معمولاً نیاز به Step Into نیست.'],
        String.raw`fun square(n: Int): Int {
    return n * n
}

fun main() {
    val result = square(6)
    println(result)
}`,
        String.raw`36`,
        'در صورت ورود ناخواسته به کتابخانه، با Step Out سریعاً به کد خودتان برگردید.');

    add(530, 'Step Out', 'Step Out یا Shift+F8 اجرای تابع جاری را تا پایان ادامه می‌دهد و به فراخواننده برمی‌گردد. این گزینه وقتی استفاده می‌شود که در تابعی هستید و می‌خواهید بدون بررسی خط‌به‌خط بقیهٔ آن، به نقطهٔ فراخوانی برگردید و نتیجه را ببینید.', 
        ['Step Out تا پایان تابع فعلی اجرا می‌کند.', 'پس از بازگشت، به خط بعد از فراخوانی در تابع والد می‌رود.', 'میانبر پیش‌فرض آن Shift+F8 است.'],
        String.raw`fun compute(): Int {
    val a = 10
    val b = 20
    return a + b
}

fun main() {
    val result = compute()
    println(result * 2)
}`,
        String.raw`60`,
        'اگر فقط نتیجهٔ یک تابع مهم است، Step Out سریع‌تر از اجرای خط‌به‌خط بدنهٔ آن است.');

    add(531, 'Evaluate Expressions', 'پنجرهٔ Evaluate Expression یا Alt+F8 در IntelliJ اجازه می‌دهد هنگام توقف در debugger هر عبارت کاتلین را با متغیرهای فعلی محاسبه کنید. می‌توانید محاسبات، فراخوانی متد یا بررسی فرض‌ها را بدون تغییر کد انجام دهید و نتیجه را ببینید.', 
        ['Evaluate Expression در زمان توقف برنامه کار می‌کند.', 'می‌توان از متغیرها و فراخوانی متدهای در دسترس استفاده کرد.', 'در IntelliJ معمولاً میانبر Alt+F8 است.', 'از تغییر مقدار متغیرها با احتیاط استفاده کنید.'],
        String.raw`data class Order(val price: Int, val quantity: Int) {
    val total: Int get() = price * quantity
}

fun main() {
    val order = Order(price = 250, quantity = 4)
    println(order.total)
}`,
        String.raw`1000`,
        'در زمان توقف، عبارت‌های مختلف را امتحان کنید؛ اغلب بدون افزودن println می‌توانید فرضیه را تأیید یا رد کنید.');

    add(532, 'Debugging Coroutines', 'دیباگ coroutineها به دلیل جابه‌جایی بین threadها چالش‌دارتر است. فعال کردن سیستم property kotlinx.coroutines.debug نام coroutineها را در نام thread نشان می‌دهد، CoroutineName به شناسایی کارها کمک می‌کند و IntelliJ Coroutine Debugger سلسله‌مراتب Jobها را نمایش می‌دهد.', 
        ['CoroutineName نام قابل مشاهده در لاگ و debugger را تعیین می‌کند.', 'گزینهٔ JVM -Dkotlinx.coroutines.debug جزئیات coroutine را به thread name اضافه می‌کند.', 'IntelliJ از Coroutine Debugger برای دیدن Jobها پشتیبانی می‌کند.', 'در لاگ‌ها dispatcher و نام coroutine را ثبت کنید.'],
        String.raw`import kotlinx.coroutines.*

fun main() = runBlocking(CoroutineName("root")) {
    val job = launch(CoroutineName("worker"), Dispatchers.Default) {
        delay(50)
        println("name=" + coroutineContext[CoroutineName]?.name)
    }
    job.join()
    println("name=" + coroutineContext[CoroutineName]?.name)
}`,
        String.raw`name=worker
name=root`,
        'برای دیباگ coroutineها، نام‌های معنادار بگذارید و در لاگ‌ها همراه شناسهٔ درخواست ثبت کنید تا دنبال کردن جریان ساده شود.');

    add(533, 'Kotlin Code Inspection', 'Code Inspection در IntelliJ IDEA کد را به‌صورت ایستا تحلیل می‌کند و موارد مشکوک مثل متغیر بی‌استفاده، شرط همیشه درست یا غلط، nullability نادرست، import اضافه و ساده‌سازی‌های ممکن را پیشنهاد می‌دهد. این ابزار جایگزین تست نیست، اما بسیاری از خطاهای رایج را قبل از اجرا پیدا می‌کند.', 
        ['Inspect Code از منوی Analyze گزینهٔ Code Inspection را اجرا می‌کند.', 'هشدارها و پیشنهادهای سطح پروژه را بررسی کنید.', 'بسیاری از هشدارها با Alt+Enter به‌صورت خودکار قابل اصلاح‌اند.', 'Inspection جای تست‌های رفتاری را نمی‌گیرد.'],
        String.raw`fun calculateDiscount(price: Int, isMember: Boolean): Int {
    return if (isMember) price * 90 / 100 else price
}

fun main() {
    println(calculateDiscount(200, true))
    println(calculateDiscount(200, false))
}`,
        String.raw`180
200`,
        'پیش از commit، Inspect Code روی فایل‌های تغییریافته را اجرا کنید تا مشکلات ساده و importهای بی‌استفاده حذف شوند.');

    add(534, 'Static Analysis', 'تحلیل ایستا بدون اجرای برنامه کد را از نظر سبک، باگ‌های احتمالی، پیچیدگی و الگوهای ناامن بررسی می‌کند. در اکوسیستم کاتلین ابزارهایی مثل ktlint برای قالب‌بندی، detekt برای قوانین کیفیت کد و هشدارهای کامپایلر کاتلین رایج‌اند و می‌توان آن‌ها را در CI اجرا کرد تا کیفیت کد تضمین شود.', 
        ['ktlint قالب‌بندی و سبک کد را بررسی می‌کند.', 'detekt قوانین کیفیت و بوی کد را تشخیص می‌دهد.', 'هشدارهای کامپایلر کاتلین را جدی بگیرید.', 'تحلیل ایستا را در CI به‌صورت خودکار اجرا کنید.'],
        String.raw`fun isEven(number: Int): Boolean = number % 2 == 0

fun main() {
    val values = listOf(1, 2, 3, 4)
    println(values.filter(::isEven))
    println("Run static analysis: ./gradlew detekt ktlintCheck")
}`,
        String.raw`[2, 4]
Run static analysis: ./gradlew detekt ktlintCheck`,
        'قوانین سخت‌گیرانه را از ابتدای پروژه فعال کنید؛ اضافه کردن آن‌ها به پروژهٔ بزرگ و قدیمی پرهزینه است.');

    add(535, 'Code Quality', 'کیفیت کد یعنی کد درست، خوانا، تست‌پذیر و قابل نگهداری باشد. این ویژگی با نام‌گذاری خوب، توابع کوچک با مسئولیت واحد، حذف تکرار، مدیریت صحیح خطا، تست کافی و قالب‌بندی یکدست به دست می‌آید. کیفیت کد سرمایه‌گذاری برای سرعت تغییرات آینده است، نه فقط زیبایی ظاهری.', 
        ['نام‌ها باید نیت و دامنه را روشن کنند.', 'توابع را کوتاه و با یک مسئولیت نگه دارید.', 'خطاها را در مرزهای مناسب مدیریت کنید.', 'تست‌ها و ابزارهای ایستا بخشی از کیفیت‌اند.', 'از بازآرایی مداوم و کوچک استفاده کنید.'],
        String.raw`data class Product(val name: String, val price: Int)

fun formatPrice(price: Int): String = "$price USD"

fun main() {
    val products = listOf(Product("Book", 12), Product("Pen", 3))
    val affordable = products
        .filter { it.price <= 10 }
        .map { it.name }
    println(affordable)
    println(formatPrice(15))
}`,
        String.raw`[Pen]
15 USD`,
        'کیفیت کد را در بازبینی و CI بسنجید، اما هدف اصلی کد قابل فهم برای تغییر بعدی است نه رعایت تشریفاتی قواعد.');
})();
