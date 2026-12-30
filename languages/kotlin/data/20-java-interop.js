(function () {
    const add = kotlinGroup('Kotlin and Java Interoperability');

    add(561, 'Kotlin and Java Interoperability', 'کاتلین روی JVM طوری طراحی شده که با جاوا تعامل دوطرفه و روان داشته باشد: کد کاتلین می‌تواند کلاس‌ها و کتابخانه‌های جاوا را مستقیم صدا بزند و کد جاوا نیز می‌تواند از کلاس‌ها و توابع کاتلین استفاده کند. این ویژگی مهاجرت تدریجی پروژه‌های جاوا را ممکن می‌کند و دسترسی به اکوسیستم عظیم JVM را حفظ می‌نماید.', 
        ['کاتلین می‌تواند کلاس‌ها، متدها و کتابخانه‌های جاوا را مستقیم استفاده کند.', 'جاوا می‌تواند کلاس‌ها و توابع کاتلین را از طریق بایت‌کد JVM صدا بزند.', 'بسیاری از نوع‌های جاوا در کاتلین به‌صورت خودکار به نوع‌های کاتلینی نگاشت می‌شوند.', 'برای تعامل بهتر با جاوا از annotationهای JVM استفاده می‌شود.'],
        String.raw`import java.util.ArrayList

fun main() {
    val list = ArrayList<String>()
    list.add("Java")
    list.add("Kotlin")
    println("size=" + list.size)
    println(list.joinToString(" + "))
}`,
        String.raw`size=2
Java + Kotlin`,
        'برای مهاجرت پروژه‌های قدیمی، به‌جای بازنویسی یکجا، ماژول‌ها و فایل‌ها را تدریجاً به کاتلین منتقل کنید و تست‌ها را همراه تغییرات نگه دارید.');

    add(562, 'Calling Java from Kotlin', 'فراخوانی کد جاوا از کاتلین بسیار طبیعی است: کلاس‌های java.* و کتابخانه‌های خارجی را import می‌کنید، شیء می‌سازید و متدها را مانند کد کاتلین صدا می‌زنید. getterها و setterهای جاوا به property کاتلینی نگاشت می‌شوند و استثناهای checked نیازی به اعلان یا catch اجباری ندارند.', 
        ['import کلاس جاوا مانند کلاس‌های کاتلین انجام می‌شود.', 'getterهای جاوا مثل getTime() به صورت property time در دسترس‌اند.', 'متدهای static جاوا با نام کلاس صدا زده می‌شوند.', 'می‌توان روی کلاس‌های جاوا extension function کاتلین تعریف کرد.'],
        String.raw`import java.time.LocalDate
import java.util.StringJoiner

fun main() {
    val date = LocalDate.of(2024, 5, 1)
    println(date.plusDays(10))

    val joiner = StringJoiner(", ", "[", "]")
    joiner.add("Kotlin").add("Java")
    println(joiner.toString())
}`,
        String.raw`2024-05-11
[Kotlin, Java]`,
        'برای کلاس‌های جاوا که null برمی‌گردانند، نوع برگشتی را بازبینی کنید و در مرز ورودی از safe call یا بررسی null استفاده نمایید.');

    add(563, 'Calling Kotlin from Java', 'کد جاوا می‌تواند توابع سطح بالا، کلاس‌ها، ویژگی‌ها و اعضای object کاتلین را صدا بزند. توابع سطح بالا در کلاسی به نام فایل (مثل FileNameKt) به‌صورت static قرار می‌گیرند و با @file:JvmName می‌توان نام این کلاس را تغییر داد. ویژگی‌ها در جاوا به getter/setter و پارامترهای پیش‌فرض نیازمند @JvmOverloads هستند.', 
        ['توابع سطح بالا در کلاس FileNameKt به‌صورت static دیده می‌شوند.', '@file:JvmName نام کلاس facade را تغییر می‌دهد.', 'propertyها در جاوا getter و setter معمولی می‌شوند.', 'اعضای companion object بدون @JvmStatic از طریق Companion قابل دسترسی‌اند.'],
        String.raw`@file:JvmName("KotlinApi")

class Greeter(private val name: String) {
    fun greet(): String = "Hello, $name"
}

fun topLevelGreeting(): String = "Hi from top level"

fun main() {
    println(Greeter("Sara").greet())
    println(topLevelGreeting())
    println("Java class facade: KotlinApi")
}`,
        String.raw`Hello, Sara
Hi from top level
Java class facade: KotlinApi`,
        'برای APIهایی که مستقیماً از جاوا استفاده می‌شوند، @file:JvmName و @JvmOverloads را بررسی کنید تا فراخوانی از جاوا ساده باشد.');

    add(564, 'Java Classes in Kotlin', 'کلاس‌های جاوا را می‌توان در کاتلین نمونه‌سازی کرد، به ارث برد و از آن‌ها استفاده کرد. برخلاف کلاس‌های کاتلین که به‌طور پیش‌فرض final هستند، کلاس‌های جاوا معمولاً open هستند و کاتلین می‌تواند از آن‌ها ارث ببرد. هنگام ارث‌بری از کلاس جاوا باید سازندهٔ والد را مشخص کنید و متدهای override شده را با override علامت بزنید.', 
        ['کلاس‌های جاوا با new در جاوا و با فراخوانی سازنده در کاتلین ساخته می‌شوند.', 'ارث‌بری از کلاس جاوا با دو نقطه و سازندهٔ والد انجام می‌شود.', 'متدهای جاوا برای override شدن نیازی به open ندارند و کاتلین آن‌ها را قابل override می‌بیند.', 'کلاس‌های نهایی جاوا مثل String قابل ارث‌بری نیستند.'],
        String.raw`import java.util.ArrayList

class FixedList(private val items: List<String>) : ArrayList<String>(items)

fun main() {
    val list = FixedList(listOf("a", "b"))
    println(list)
    println(list.size)
    println(list is ArrayList<*>)
}`,
        String.raw`[a, b]
2
true`,
        'ارث‌بری از کلاس‌های جاوا را فقط وقتی به کار ببرید که واقعاً رابطهٔ «هست یک» وجود دارد؛ ترکیب معمولاً انعطاف‌پذیرتر است.');

    add(565, 'Java Methods in Kotlin', 'متدهای جاوا در کاتلین مانند توابع معمولی صدا زده می‌شوند و از overloadها، پارامترهای varargs و متدهای static پشتیبانی می‌شود. کاتلین برای متدهای جاوا named argument ندارد، اما می‌توانید از پارامترهای پیش‌فرض کاتلین برای API خودتان استفاده کنید. برخی متدهای جاوا با نام‌های خاص به عملگر یا property نگاشت می‌شوند.', 
        ['overloadهای جاوا بر اساس نوع و تعداد آرگومان انتخاب می‌شوند.', 'varargs جاوا به‌صورت vararg کاتلین قابل فراخوانی است.', 'named argument برای متدهای جاوا در دسترس نیست.', 'متدهای static با نام کلاس صدا زده می‌شوند.'],
        String.raw`fun main() {
    val builder = StringBuilder()
    builder.append("Hello")
    builder.append(" ")
    builder.append("World")
    println(builder.toString())

    val formatted = String.format("%s has %d items", "Cart", 3)
    println(formatted)

    println(Math.max(10, 25))
}`,
        String.raw`Hello World
Cart has 3 items
25`,
        'وقتی متد جاوا پارامترهای زیادی دارد، نام متغیرهای واسطه یا تابع کمکی کاتلین را برای خوانایی بیشتر به کار ببرید.');

    add(566, 'Java Fields in Kotlin', 'فیلدهای public جاوا در کاتلین به‌صورت property قابل دسترسی هستند: خواندن و نوشتن فیلد با سینتکس نقطه‌ای انجام می‌شود. اگر فیلد static باشد با نام کلاس و اگر instance باشد با نام شیء به آن دسترسی دارید. در سمت کاتلین نیز @JvmField یک ویژگی را به فیلد public جاوا تبدیل می‌کند.', 
        ['فیلد public جاوا مانند property کاتلین خوانده و نوشته می‌شود.', 'فیلد static جاوا با نام کلاس در دسترس است.', '@JvmField ویژگی کاتلین را بدون getter/setter به جاوا می‌دهد.', 'فیلد final جاوا در کاتلین read-only دیده می‌شود.'],
        String.raw`import java.awt.Point

fun main() {
    val point = Point(10, 20)
    println(point.x)
    println(point.y)
    point.x = 30
    println(point.x + point.y)
}`,
        String.raw`10
20
50`,
        'برای APIهای جدید به‌جای فیلد public از property با کنترل دسترسی استفاده کنید؛ @JvmField را فقط برای تعامل یا کارایی لازم به کار ببرید.');

    add(567, 'Java Properties', 'کاتلین متدهای getter و setter جاوا را به property تبدیل می‌کند: متد getX() به ویژگی x و setX(value) به ویژگی قابل‌نوشتن x نگاشت می‌شود. این کار خوانایی کد را بالا می‌برد، اما اگر نام متد با قواعد JavaBean هماهنگ نباشد یا متد پارامتر اضافه داشته باشد، به‌صورت متد معمولی باقی می‌ماند.', 
        ['getTime() در جاوا در کاتلین به property time تبدیل می‌شود.', 'setTime(value) امکان انتساب به time را فراهم می‌کند.', 'getter بدون setter ویژگی read-only می‌سازد.', 'متدهایی مثل get(index) که پارامتر دارند property نمی‌شوند.'],
        String.raw`import java.util.Date

fun main() {
    val date = Date(0)
    println(date.time)
    date.time = 1000
    println(date.time)
}`,
        String.raw`0
1000`,
        'اگر در تیم از کد جاوا و کاتلین به‌طور هم‌زمان استفاده می‌کنید، نام‌گذاری JavaBean را رعایت کنید تا propertyها در هر دو زبان طبیعی دیده شوند.');

    add(568, 'Java Getters and Setters', 'Getterها و setterهای جاوا در کاتلین به‌شکل property با نام حذف پیشوند get/set ظاهر می‌شوند. برای getterهای بولی با پیشوند is نیز نام property بدون is یا با is بسته به نام متد مشخص می‌شود. در سمت مقابل، propertyهای کاتلین در جاوا به getter/setter تبدیل می‌شوند مگر با @JvmField تغییر دهید.', 
        ['getLanguage() به property language تبدیل می‌شود.', 'setName(value) به انتساب name = value تبدیل می‌شود.', 'getterهای isActive() معمولاً به isActive نگاشت می‌شوند.', 'propertyهای کاتلین برای جاوا getter/setter تولید می‌کنند.'],
        String.raw`import java.util.Locale

fun main() {
    val locale = Locale.forLanguageTag("fa-IR")
    println(locale.language)
    println(locale.country)
    println("Setter calls map to assignment")
}`,
        String.raw`fa
IR
Setter calls map to assignment`,
        'در کد کاتلین به‌جای صدا زدن مستقیم getX/setX از سینتکس property استفاده کنید تا کد طبیعی و کوتاه‌تر باشد.');

    add(569, 'Java Static Members', 'اعضای static جاوا شامل فیلدها و متدهای static هستند که در کاتلین با نام کلاس فراخوانی می‌شوند؛ مثلاً Integer.parseInt یا Integer.MAX_VALUE و Math.max. در سمت کاتلین برای دسترسی جاوا به اعضای companion object به‌صورت static از @JvmStatic یا @JvmField استفاده می‌شود.', 
        ['متد static جاوا با ClassName.method() صدا زده می‌شود.', 'فیلد static مثل Integer.MAX_VALUE مانند property خوانده می‌شود.', 'در کاتلین @JvmStatic متد companion را static می‌کند.', '@JvmField فیلد static در object یا companion می‌سازد.'],
        String.raw`fun main() {
    println(Integer.parseInt("42"))
    println(Integer.MAX_VALUE)
    println(Math.max(3, 5))
}`,
        String.raw`42
2147483647
5`,
        'برای utilityهای کاتلینی به‌جای کلاس پر از static، تابع سطح بالا یا object با @JvmStatic در نظر بگیرید.');

    add(570, 'Java Packages', 'کد جاوا در بسته‌های جاوا سازمان‌دهی می‌شود و کاتلین همان ساختار package را می‌شناسد. می‌توان کلاس‌های جاوا را با import معمولی، import ستاره‌ای یا نام کامل وارد کرد. اگر نام کلاس جاوا با کلاس کاتلین یا کلاس دیگری تداخل داشت، با import alias نام مستعار تعریف کنید.', 
        ['import java.util.ArrayList کلاس را وارد می‌کند.', 'import java.time.* همهٔ اعضای بسته را وارد می‌کند.', 'import java.util.Date as JavaDate نام مستعار می‌سازد.', 'نام کامل کلاس نیز بدون import قابل استفاده است.'],
        String.raw`import java.time.LocalDate
import java.util.ArrayList
import java.util.Date as JavaDate

fun main() {
    val list = ArrayList<String>()
    list.add("Kotlin")
    println(list)
    println(LocalDate.of(2024, 1, 1))
    println(JavaDate(0).time)
}`,
        String.raw`[Kotlin]
2024-01-01
0`,
        'importهای بی‌استفاده را حذف کنید و برای کلاس‌های هم‌نام از alias استفاده نمایید تا خوانایی حفظ شود.');

    add(571, 'Java Collections', 'کاتلین مجموعه‌های جاوا مثل ArrayList، HashMap، HashSet و LinkedList را به‌خوبی پشتیبانی می‌کند. نوع‌های مجموعهٔ جاوا در کاتلین به واسط‌های List/MutableList، Map/MutableMap و Set/MutableSet نگاشت می‌شوند و می‌توان روی آن‌ها توابع الحاقی کاتلین مثل filter و map را نیز به کار برد.', 
        ['ArrayList در کاتلین به‌صورت MutableList قابل استفاده است.', 'HashMap به‌صورت MutableMap نگاشت می‌شود.', 'توابع الحاقی کاتلین روی مجموعه‌های جاوا نیز کار می‌کنند.', 'نوع‌های جاوا در برخی مرزها platform type هستند و nullability آن‌ها تضمین‌شده نیست.'],
        String.raw`import java.util.ArrayList
import java.util.HashMap

fun main() {
    val list: MutableList<String> = ArrayList()
    list.add("a")
    list.add("b")
    println(list)

    val map = HashMap<String, Int>()
    map["one"] = 1
    map.put("two", 2)
    println(map["one"])
    println(map["two"])
    println(map.size)
}`,
        String.raw`[a, b]
1
2
2`,
        'در کد جدید کاتلین معمولاً listOf/mutableListOf و mapOf/mutableMapOf کافی‌اند؛ کلاس‌های جاوا را وقتی نگه دارید که API خارجی آن‌ها را الزام کرده است.');

    add(572, 'Java Streams', 'Stream API جاوا ۸ برای پردازش اعلانی مجموعه‌ها با filter، map، flatMap و collect استفاده می‌شود. کاتلین می‌تواند Streamهای جاوا را مصرف یا تولید کند، اما در کد کاتلینی خالص معمولاً توالی‌ها (Sequence) و توابع مجموعه‌ای کاتلین خواناتر و بدون سربارهٔ اضافه هستند. اگر API جاوا Stream برمی‌گرداند، می‌توانید با toList یا asSequence به دنیای کاتلین بیایید.', 
        ['list.stream() یک Stream جاوا می‌سازد.', 'Collectors.toList خروجی Stream را به لیست تبدیل می‌کند.', 'Kotlin extensionهای asSequence و toList پل تعامل با Stream هستند.', 'برای زنجیره‌های ساده در کاتلین، Sequence یا List کافی است.'],
        String.raw`import java.util.stream.Collectors

fun main() {
    val values = listOf(1, 2, 3, 4, 5, 6)
    val evensSquared = values.stream()
        .filter { it % 2 == 0 }
        .map { it * it }
        .collect(Collectors.toList())
    println(evensSquared)
}`,
        String.raw`[4, 16, 36]`,
        'Stream جاوا را فقط در مرز تعامل نگه دارید و بلافاصله به List یا Sequence کاتلین تبدیل کنید تا API داخلی ساده بماند.');

    add(573, 'Java Functional Interfaces', 'جاوا اینترفیس‌های تابعی مثل Runnable، Callable، Comparator، Predicate، Function و Consumer را با یک متد abstract تعریف می‌کند. در کاتلین می‌توان این اینترفیس‌ها را با lambda یا با نوع‌های تابع کاتلین پیاده‌سازی کرد و از آن‌ها در APIهای جاوا و کاتلین استفاده نمود.', 
        ['Predicate<T> با lambda به شرط تبدیل می‌شود.', 'Comparator<T> در sortedWith و sortedBy قابل استفاده است.', 'Runnable با بلوک بدون پارامتر پیاده می‌شود.', 'در کاتلین می‌توان lambda را مستقیم به پارامتر نوع تابعی جاوا داد.'],
        String.raw`import java.util.Comparator
import java.util.function.Predicate

fun main() {
    val isEven = Predicate<Int> { it % 2 == 0 }
    println(isEven.test(4))
    println(isEven.test(5))

    val byLength = Comparator<String> { a, b -> a.length - b.length }
    val words = listOf("kotlin", "is", "fun").sortedWith(byLength)
    println(words)
}`,
        String.raw`true
false
[is, fun, kotlin]`,
        'وقتی API شما فقط در کاتلین استفاده می‌شود، نوع تابعی (Int) -> Boolean را ترجیح دهید و در مرز جاوا به اینترفیس تابعی تبدیل کنید.');

    add(574, 'SAM Conversions', 'SAM مخفف Single Abstract Method است. کاتلین وقتی یک اینترفیس جاوا یا اینترفیس کاتلینی با fun interface یک متد abstract داشته باشد، lambda را به‌صورت خودکار به پیاده‌سازی آن اینترفیس تبدیل می‌کند. این تبدیل در سازنده‌ها، پارامترهای متد و متغیرها کار می‌کند و کد را بسیار کوتاه می‌سازد.', 
        ['اینترفیس SAM فقط یک متد abstract دارد.', 'کاتلین lambda را به‌طور خودکار به SAM جاوا تبدیل می‌کند.', 'اینترفیس کاتلینی برای SAM باید با fun interface علامت بخورد.', 'SAM conversion در سطح Kotlin نیز از Kotlin 1.4 پشتیبانی می‌شود.'],
        String.raw`fun interface Validator {
    fun validate(input: String): Boolean
}

fun runValidation(input: String, validator: Validator): Boolean = validator.validate(input)

fun main() {
    val notEmpty = Validator { it.isNotBlank() }
    println(runValidation("Kotlin", notEmpty))
    println(runValidation("   ", notEmpty))

    val thread = Thread { println("running in thread") }
    thread.start()
    thread.join()
}`,
        String.raw`true
false
running in thread`,
        'برای اینترفیس‌های تک‌متدی کاتلین از fun interface استفاده کنید؛ اگر اینترفیس چند متد دارد، lambda کوتاه‌ترین راه نیست.');

    add(575, 'Platform Types', 'نوع‌های جاوا که با annotationهای nullability مشخص نشده‌اند در کاتلین به‌صورت platform type مثل String! دیده می‌شوند. کامپایلر کاتلین اجازه می‌دهد آن‌ها را nullable یا non-null در نظر بگیرید و در زمان کامپایل اجباری به بررسی null اعمال نمی‌کند. خطر اصلی این است که مقدار null در runtime باعث NullPointerException شود، بنابراین در مرز کد جاوا باید محتاط بود.', 
        ['platform type با علامت ! در IDE نمایش داده می‌شود.', 'می‌توان مقدار جاوا را به String یا String? نسبت داد.', 'کامپایلر شما را مجبور به nullcheck نمی‌کند.', 'بهترین کار، بررسی null در نزدیک‌ترین مرز ورودی است.'],
        String.raw`fun main() {
    val value = System.getProperty("definitely.missing.key")
    println(value == null)
    val length = value?.length ?: -1
    println(length)
}`,
        String.raw`true
-1`,
        'در کد کاتلینی خود همیشه نوع nullable را صریح بنویسید و برای کد جاوا بدون annotation، فرض null بودن را در مرز بررسی کنید.');

    add(576, 'Nullability Interoperability', 'کاتلین nullability را در بایت‌کد با annotationهای @NotNull و @Nullable حفظ می‌کند: تابع کاتلینی که String? برمی‌گرداند برای جاوا @Nullable و String برای جاوا @NotNull دیده می‌شود. در جهت مخالف، جاوا می‌تواند از annotationهایی مثل JetBrains @Nullable/@NotNull یا JSpecify استفاده کند تا کاتلین نوع دقیق‌تر ببیند.', 
        ['String? در کاتلین برای جاوا Nullable است.', 'String در کاتلین برای جاوا NotNull است.', 'annotationهای nullability جاوا در کاتلین نوع دقیق می‌سازند.', 'بدون annotation جاوا، platform type ایجاد می‌شود.'],
        String.raw`fun findName(id: Int): String? = if (id == 1) "Sara" else null

fun nameLength(value: String): Int = value.length

fun main() {
    val name = findName(2)
    println(name?.length ?: 0)
    println(nameLength("Kotlin"))
}`,
        String.raw`0
6`,
        'در APIهای مشترک بین کاتلین و جاوا، nullability را با annotationهای شناخته‌شده مشخص کنید تا platform typeهای خطرناک حذف شوند.');

    add(577, 'Java Annotations', 'کاتلین می‌تواند annotationهای جاوا را روی کلاس‌ها، توابع، ویژگی‌ها و پارامترها استفاده کند. چون در کاتلین یک ویژگی معادل فیلد، getter، setter و پارامتر سازنده است، گاهی باید با use-site target مثل @field:، @get:، @set: یا @param: مشخص کنید annotation روی کدام بخش بایت‌کد قرار بگیرد.', 
        ['annotation جاوا با @Name استفاده می‌شود.', 'use-site target مثل @field: محل اعمال را مشخص می‌کند.', 'برای propertyها @get و @set دسترسی به getter/setter می‌دهند.', 'برخی annotationها فقط برای هدف خاصی مجازند و کامپایلر هدف نامعتبر را رد می‌کند.'],
        String.raw`class Service {
    @field:SuppressWarnings("unused")
    var oldField: String = "old"
}

fun main() {
    println(Service().oldField)
    println("Java annotations can target fields, methods, and parameters")
}`,
        String.raw`old
Java annotations can target fields, methods, and parameters`,
        'هنگام استفاده از annotationهای جاوا که چند هدف دارند، use-site target را صریح بنویسید تا رفتار روی JVM قابل پیش‌بینی باشد.');

    add(578, 'Java Generics', 'کاتلین جنریک‌ها را با نوع‌های جاوا به‌خوبی ترکیب می‌کند. wildcardهای جاوا به variance کاتلین نگاشت می‌شوند: ? extends T به out T و ? super T به in T. کاتلین declaration-site variance دارد و List کاتلین به‌طور پیش‌فرض covariant است، بنابراین List<Number> می‌تواند List<Int> را بپذیرد. نوع‌های خام جاوا به‌صورت platform type و با هشدار دیده می‌شوند.', 
        ['? extends T در جاوا معادل out T در کاتلین است.', '? super T در جاوا معادل in T است.', 'List کاتلین covariant است اما MutableList نه.', 'از نوع‌های خام جاوا در کد جدید پرهیز کنید.'],
        String.raw`// Java: void printAll(List<? extends Number> list)
// Kotlin equivalent: fun printAll(list: List<Number>)

fun sum(values: List<Number>): Double {
    var total = 0.0
    for (value in values) {
        total += value.toDouble()
    }
    return total
}

fun main() {
    val integers = ArrayList<Int>()
    integers.add(1)
    integers.add(2)
    println(integers)

    val numbers: List<Number> = listOf(1, 2.5, 3)
    println(sum(numbers))
}`,
        String.raw`[1, 2]
6.5`,
        'در APIهای عمومی کاتلین از List و Set covariant استفاده کنید و فقط جایی که تغییر لازم است MutableList یا MutableSet بگیرید.');

    add(579, 'Java Checked Exceptions', 'کاتلین استثناهای checked جاوا را در امضای تابع اجباری نمی‌کند و کد کاتلین می‌تواند متد جاوایی که IOException پرتاب می‌کند را بدون try/catch صدا بزند. این کار کد را کوتاه می‌کند، اما استثنا همچنان در runtime پرتاب می‌شود؛ اگر API کاتلینی برای مصرف‌کنندهٔ جاوا است، با @Throws آن را مستند و اجباری کنید.', 
        ['کاتلین checked exception در سطح زبان ندارد.', 'استثنای جاوا همچنان در runtime منتشر می‌شود و قابل catch است.', 'برای مصرف‌کنندهٔ جاوا از @Throws استفاده کنید.', 'در مرزهای ورودی/خروجی، خطاهای قابل انتظار را مدیریت یا به Result تبدیل کنید.'],
        String.raw`import java.io.File
import java.io.IOException

fun readFirstLine(path: String): String? {
    return try {
        File(path).bufferedReader().use { it.readLine() }
    } catch (e: IOException) {
        null
    }
}

fun main() {
    println(readFirstLine("definitely-missing-file.txt"))
}`,
        String.raw`null`,
        'استثنای checked را نادیده نگیرید؛ حتی اگر کامپایلر مجبور نکند، در مرز فایل و شبکه مدیریت خطا را صریح انجام دهید.');

    add(580, 'JVM Platform Annotations', 'annotationهای پلتفرم JVM در کاتلین رفتار بایت‌کد و نحوهٔ دیده شدن API از جاوا را کنترل می‌کنند. مهم‌ترین آن‌ها @JvmStatic، @JvmField، @JvmOverloads، @JvmName، @JvmSynthetic و @Throws هستند. این annotationها منطق کاتلین را تغییر نمی‌دهند و فقط برای تعامل با JVM و جاوا استفاده می‌شوند.', 
        ['@JvmStatic عضو companion/object را static می‌کند.', '@JvmField ویژگی را به فیلد public تبدیل می‌کند.', '@JvmOverloads برای پارامترهای پیش‌فرض overload می‌سازد.', '@JvmName نام متد یا facade را تغییر می‌دهد.', '@Throws استثناهای checked را برای جاوا اعلام می‌کند.'],
        String.raw`class User(val name: String) {
    @JvmField
    val id = 1

    @JvmOverloads
    fun greet(prefix: String = "Hello"): String = "$prefix, $name"
}

fun main() {
    val user = User("Sara")
    println(user.greet())
    println("Platform annotations shape bytecode")
}`,
        String.raw`Hello, Sara
Platform annotations shape bytecode`,
        'فقط annotationهایی را اضافه کنید که مصرف‌کنندهٔ جاوا واقعاً به آن‌ها نیاز دارد؛ در پروژه‌های تمام‌کاتلین معمولاً لازم نیستند.');

    add(581, '@JvmStatic', 'annotation @JvmStatic روی متد یا ویژگی در companion object یا object باعث می‌شود JVM علاوه بر عضو نمونه، متد static نیز روی کلاس بیرونی تولید کند. در نتیجه جاوا می‌تواند آن را مثل متد static معمولی صدا بزند: ClassName.method(). در کاتلین تفاوت فراخوانی محسوسی ندارد.', 
        ['روی متد یا property در companion object قرار می‌گیرد.', 'برای جاوا یک متد static روی کلاس بیرونی تولید می‌کند.', 'در کاتلین همچنان از طریق نام کلاس یا companion قابل دسترسی است.', '@JvmStatic روی property فقط برای val/var با getter/setter معنا دارد.'],
        String.raw`class MathUtils {
    companion object {
        @JvmStatic
        fun square(n: Int): Int = n * n

        fun cube(n: Int): Int = n * n * n
    }
}

fun main() {
    println(MathUtils.square(5))
    println(MathUtils.cube(3))
    println("Java calls MathUtils.square(5) directly")
}`,
        String.raw`25
27
Java calls MathUtils.square(5) directly`,
        'اگر متد کمکی به وضعیت object وابسته نیست، تابع سطح بالا با @file:JvmName گاهی از companion object ساده‌تر است.');

    add(582, '@JvmField', 'annotation @JvmField یک ویژگی کاتلین را در بایت‌کد به‌صورت فیلد public بدون getter و setter قرار می‌دهد. این کار برای دسترسی مستقیم جاوا و گاهی کارایی مفید است. @JvmField روی ویژگی‌هایی مجاز است که backing field دارند، private نیستند، getter/setter سفارشی ندارند و override یا const/lateinit نیستند.', 
        ['ویژگی را به فیلد public در جاوا تبدیل می‌کند.', 'getter و setter تولید نمی‌شود.', 'روی private، override یا property با accessor سفارشی مجاز نیست.', 'برای const val نیازی به @JvmField نیست چون خودش static final است.'],
        String.raw`class Config {
    @JvmField
    var debug: Boolean = false

    @JvmField
    val version: Int = 2
}

fun main() {
    val config = Config()
    println(config.debug)
    config.debug = true
    println(config.debug)
    println(config.version)
}`,
        String.raw`false
true
2`,
        'در کد کاتلین همچنان مثل property رفتار کنید؛ @JvmField صرفاً نمای بایت‌کد برای جاوا را تغییر می‌دهد.');

    add(583, '@JvmOverloads', 'annotation @JvmOverloads برای توابع و سازنده‌هایی با پارامترهای پیش‌فرض، در بایت‌کد overloadهای متوالی تولید می‌کند تا کد جاوا بتواند با تعداد کمتر آرگومان فراخوانی کند. بدون این annotation، جاوا باید همهٔ پارامترها را بدهد یا از متد $default استفاده کند که از کد جاوا دلپذیر نیست.', 
        ['روی fun یا constructor با پارامتر پیش‌فرض اعمال می‌شود.', 'برای جاوا overloadهای متوالی حذف پارامترهای انتهایی تولید می‌کند.', 'در کاتلین همان تابع با named/default argument کار می‌کند.', 'روی متدهای abstract، interface یا open با احتیاط استفاده کنید تا overloadها درست تولید شوند.'],
        String.raw`class Button @JvmOverloads constructor(
    val text: String,
    val width: Int = 100,
    val height: Int = 40
) {
    fun describe(): String = "$text ($width x $height)"
}

fun main() {
    println(Button("OK").describe())
    println(Button("Cancel", 120).describe())
    println(Button("Save", 80, 30).describe())
}`,
        String.raw`OK (100 x 40)
Cancel (120 x 40)
Save (80 x 30)`,
        '@JvmOverloads تعداد overloadها را زیاد می‌کند؛ فقط برای APIهایی که از جاوا استفاده می‌شوند و پارامترهای پیش‌فرض دارند به کار ببرید.');

    add(584, '@JvmName', 'annotation @JvmName نام متد یا کلاس facade تولیدشده در JVM را تغییر می‌دهد. برای توابع سطح بالا می‌توان با @file:JvmName نام کلاس فایل را از FileNameKt به نامی معنادار تغییر داد و برای توابع یا getterها در صورت تداخل امضای JVM نام متفاوتی انتخاب کرد. این annotation روی کد کاتلین اثری ندارد و فقط نام بایت‌کد را عوض می‌کند.', 
        ['@file:JvmName("Utils") نام کلاس facade فایل را تغییر می‌دهد.', '@JvmName("newName") روی تابع نام JVM آن را عوض می‌کند.', 'برای رفع تداخل erasure یا ارائهٔ نام بهتر به جاوا مفید است.', 'نام جدید باید در JVM معتبر و یکتا باشد.'],
        String.raw`@file:JvmName("StringUtils")

fun String.initials(): String =
    split(" ")
        .filter { it.isNotBlank() }
        .joinToString("") { it.first().uppercase() }

fun main() {
    println("sara ahmadi".initials())
    println("File facade: StringUtils")
}`,
        String.raw`SA
File facade: StringUtils`,
        'نام JVM را زمانی تغییر دهید که مصرف‌کنندهٔ جاوا دارد؛ در کد کاتلینی نام اصلی تابع و فایل را حفظ کنید تا جستجو ساده بماند.');

    add(585, '@Throws', 'annotation @Throws استثناهایی را که یک تابع کاتلین ممکن است پرتاب کند در بایت‌کد JVM اعلام می‌کند. این کار برای مصرف‌کنندهٔ جاوا لازم است تا بداند باید آن استثناهای checked را catch کند یا در امضای خود اعلام نماید. در کاتلین این annotation اجباری برای فراخوانی ایجاد نمی‌کند، اما قرارداد API را مستند می‌کند.', 
        ['@Throws(IOException::class) در بایت‌کد throws clause می‌سازد.', 'جاوا مجبور به مدیریت استثناهای checked اعلام‌شده می‌شود.', 'برای کد کاتلین همچنان استثنا در runtime پرتاب می‌شود.', 'چند استثنا را می‌توان با کاما در annotation آورد.'],
        String.raw`import java.io.IOException

@Throws(IOException::class)
fun validate(path: String) {
    if (path.isBlank()) {
        throw IOException("Path is empty")
    }
}

fun main() {
    try {
        validate(" ")
    } catch (e: IOException) {
        println("Caught: " + e.message)
    }
}`,
        String.raw`Caught: Path is empty`,
        'فقط استثناهایی را در @Throws بنویسید که واقعاً پرتاب می‌شوند؛ اعلام استثنای غیرواقعی قرارداد جاوا را پیچیده می‌کند.');

    add(586, 'Kotlin Bytecode', 'بایت‌کد JVM خروجی کامپایل کاتلین است و با ابزارهایی مثل Show Kotlin Bytecode در IntelliJ یا javap می‌توان آن را دید. در بایت‌کد، توابع سطح بالا در کلاس FileNameKt، propertyها به getter/setter، پارامترهای پیش‌فرض به متد کمکی $default، data class به متدهای equals/hashCode/toString/copy و object به singleton با INSTANCE تبدیل می‌شوند.', 
        ['IntelliJ از Tools > Kotlin > Show Kotlin Bytecode دسترسی می‌دهد.', 'می‌توان بایت‌کد را به جاوا decompile کرد.', 'top-level functionها در کلاس فایل قرار می‌گیرند.', 'data class و object کد boilerplate تولید می‌کنند.', 'به نام‌های داخلی بایت‌کد به‌عنوان API پایدار تکیه نکنید.'],
        String.raw`class Greeter(val name: String) {
    fun greet(): String = "Hello, $name"
}

fun main() {
    println(Greeter("Sara").greet())
}`,
        String.raw`Hello, Sara`,
        'وقتی رفتار عجیبی در تعامل با جاوا یا reflection می‌بینید، بایت‌کد را بررسی کنید؛ اما طراحی API را بر اساس نام‌های داخلی بایت‌کد انجام ندهید.');

    add(587, 'JVM Target', 'JVM Target نسخهٔ بایت‌کد JVM را که کامپایلر کاتلین تولید می‌کند مشخص می‌کند، مثلاً 1.8، 11، 17 یا 21. این نسخه باید با نسخهٔ JDK مورد استفاده در build و محیط اجرا سازگار باشد. در Gradle با jvmToolchain و compilerOptions.jvmTarget تنظیم می‌شود و بهتر است target کاتلین و جاوا یکسان باشد تا خطای ناسازگاری رخ ندهد.', 
        ['jvmTarget نسخهٔ بایت‌کد خروجی را تعیین می‌کند.', 'نسخهٔ target نباید از نسخهٔ JDK محیط اجرا جدیدتر باشد.', 'jvmToolchain نسخهٔ JDK کامپایل را هم تنظیم می‌کند.', 'target کاتلین و جاوا باید هماهنگ باشند.'],
        String.raw`import org.jetbrains.kotlin.gradle.dsl.JvmTarget

plugins {
    kotlin("jvm") version "2.1.0"
}

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_17)
    }
}

java {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
}`,
        String.raw`BUILD SUCCESSFUL`,
        'اگر کتابخانه‌ای روی JDK قدیمی اجرا می‌شود، target را پایین‌تر تنظیم کنید و سازگاری را با تست روی همان JDK بررسی نمایید.');

    add(588, 'Java to Kotlin Migration', 'مهاجرت از جاوا به کاتلین می‌تواند تدریجی و فایل‌به‌فایل باشد، چون هر دو زبان در یک ماژول با هم کار می‌کنند. IntelliJ ابزار J2K (Convert Java File to Kotlin File) را دارد که بیشتر کد را تبدیل می‌کند، اما بازبینی دستی برای nullability، platform typeها، propertyها، annotationها و ساده‌سازی idiomهای کاتلینی ضروری است. تست‌ها باید در هر مرحله سبز بمانند.', 
        ['می‌توان فایل‌ها را یکی‌یکی و بدون توقف پروژه تبدیل کرد.', 'J2K ساختار را تبدیل می‌کند اما همیشه کاتلین idiomatic تولید نمی‌کند.', 'nullability و platform typeها را بعد از تبدیل بازبینی کنید.', 'تست‌ها را قبل و بعد از هر مهاجرت اجرا کنید.', 'کد جدید را از ابتدا با کاتلین بنویسید.'],
        String.raw`// Java:
// public class UserService {
//     public String greet(String name) {
//         return "Hello, " + (name == null ? "guest" : name);
//     }
// }

class UserService {
    fun greet(name: String?): String = "Hello, " + (name ?: "guest")
}

fun main() {
    val service = UserService()
    println(service.greet("Sara"))
    println(service.greet(null))
}`,
        String.raw`Hello, Sara
Hello, guest`,
        'پس از تبدیل خودکار، کد را با قراردادهای کاتلین مثل expression function، data class و null safety بازنویسی کنید و تغییرات را کوچک نگه دارید.');
})();
