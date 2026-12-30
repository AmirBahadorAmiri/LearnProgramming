(function () {
    const add = kotlinGroup('Kotlin Introduction and Setup');

    add(1, 'Kotlin Introduction', 'کاتلین یک زبان برنامه‌نویسی مدرن، ایستا و چندسبکی است که روی JVM، اندروید، مرورگر، سرور و پلتفرم‌های بومی اجرا می‌شود. این دوره از نصب و ابزارها شروع می‌کند و تا مباحث پیشرفته، پروژه و مرجع ادامه می‌دهد.',
        ['کاتلین توسط JetBrains در سال ۲۰۱۱ معرفی شد و در سال ۲۰۱۷ به‌عنوان زبان رسمی توسعهٔ اندروید پذیرفته شد.', 'کد کاتلین کوتاه، خوانا و ایمن است و با جاوا کاملاً تعامل دارد.', 'برای شروع کافی است JDK و یک ابزار مانند IntelliJ IDEA یا کامپایلر kotlinc را داشته باشیم.'],
        String.raw`fun main() {
    println("Kotlin is ready!")
}`,
        String.raw`Kotlin is ready!`,
        'این درسنامه فرض می‌کند با مفاهیم پایهٔ برنامه‌نویسی مانند متغیر، شرط و حلقه آشنا هستید.');

    add(2, 'What is Kotlin?', 'کاتلین زبانی ایستا با استنتاج نوع است که سینتکس آن از جاوا، سوییفت و سی‌شارپ الهام گرفته و کد را قبل از اجرا بررسی می‌کند. کاتلین به بایت‌کد JVM یا جاوااسکریپت یا کد بومی کامپایل می‌شود.',
        ['ایستا بودن نوع یعنی خطاهای نوع در زمان کامپایل شناسایی می‌شوند.', 'کاتلین روی JVM با کتابخانه‌های جاوا سازگار است و از همان JVM استفاده می‌کند.', 'فایل‌های کاتلین پسوند .kt دارند و نیازی به نقطه‌ویرگول پایان دستور ندارند.'],
        String.raw`fun main() {
    val language = "Kotlin"
    println("I am learning " + language)
}`,
        String.raw`I am learning Kotlin`,
        'کاتلین و جاوا می‌توانند در یک پروژه کنار هم باشند و کلاس‌های یکدیگر را صدا بزنند.');

    add(3, 'Kotlin Features', 'کاتلین ویژگی‌هایی دارد که کد را کوتاه‌تر و ایمن‌تر می‌کند: پشتیبانی از null safety، توابع توسعه، لامبداها، هم‌روتین‌ها و کلاس‌های داده. این ویژگی‌ها در طول دوره با مثال بررسی می‌شوند.',
        ['Null safety خطاهای مربوط به مقادیر null را به زمان کامپایل می‌آورد.', 'توابع توسعه به ما اجازه می‌دهند بدون ارث‌بری، تابع جدید به نوع موجود اضافه کنیم.', 'هم‌روتین‌ها برنامه‌نویسی ناهمگام را ساده و قابل‌خواندن می‌کنند.'],
        String.raw`data class User(val name: String, val age: Int)

fun String.shout() = uppercase() + "!"

fun main() {
    println(User("Sara", 25))
    println("hello".shout())
}`,
        String.raw`User(name=Sara, age=25)
HELLO!`,
        'برای هر ویژگی در فصل‌های بعدی درس جداگانه وجود دارد.');

    add(4, 'Kotlin Use Cases', 'کاتلین در توسعهٔ اندروید، بک‌اند با Ktor و Spring Boot، اپلیکیشن‌های دسکتاپ، وب و پروژه‌های چندسکویی کاربرد دارد. یک زبان با اکوسیستم گسترده برای انواع پروژه‌ها.',
        ['اندروید رایج‌ترین حوزهٔ استفادهٔ کاتلین است.', 'Ktor و Spring Boot برای ساخت API و وب‌سرویس با کاتلین استفاده می‌شوند.', 'Kotlin Multiplatform منطق مشترک بین اندروید، iOS، وب و دسکتاپ را ممکن می‌کند.'],
        String.raw`fun main() {
    val useCases = listOf("Android", "Backend", "Web", "Multiplatform")
    useCases.forEach { println(it) }
}`,
        String.raw`Android
Backend
Web
Multiplatform`,
        'انتخاب حوزه به نیاز پروژه بستگی دارد؛ مبانی زبان در همهٔ آن‌ها یکسان است.');

    add(5, 'Kotlin Multiplatform Overview', 'Kotlin Multiplatform یا KMP امکان نوشتن کد مشترک برای چند پلتفرم را می‌دهد. بخش مشترک در source set مشترک قرار می‌گیرد و هر پلتفرم می‌تواند کد اختصاصی خود را داشته باشد.',
        ['کد مشترک معمولاً در پوشهٔ commonMain قرار می‌گیرد.', 'برای هر پلتفرم مانند androidMain، iosMain و jvmMain کد اختصاصی نوشته می‌شود.', 'کتابخانه‌های Ktor، kotlinx.serialization و SQLDelight چندسکویی هستند.'],
        String.raw`fun greeting(): String = "Hello from shared code"

fun main() {
    println(greeting())
}`,
        String.raw`Hello from shared code`,
        'جزئیات ساختار پروژه و expect/actual در فصل ۲۱ بررسی می‌شود.');

    add(6, 'Kotlin Installation', 'برای اجرای کاتلین به JDK نسخهٔ ۱۷ یا بالاتر و یکی از ابزارهای IntelliJ IDEA، Android Studio یا کامپایلر خط فرمان kotlinc نیاز داریم. نصب کامل به سیستم‌عامل و روش انتخابی بستگی دارد.',
        ['JDK را می‌توان از سایت Oracle یا Temurin نصب کرد.', 'IntelliJ IDEA Community Edition رایگان است و پشتیبانی کامل کاتلین دارد.', 'برای بررسی نصب، دستور java -version و kotlinc -version را اجرا می‌کنیم.'],
        String.raw`fun main() {
    println("Check JDK and kotlinc before starting")
}`,
        String.raw`Check JDK and kotlinc before starting`,
        'پیش از نصب ابزار جدید، نسخهٔ JDK را بررسی کنید؛ معمولاً JDK 21 یا 17 انتخاب مطمئنی است.');

    add(7, 'Install Kotlin', 'نصب کاتلین به دو روش اصلی انجام می‌شود: نصب مستقیم کامپایلر kotlinc از سایت JetBrains یا استفاده از مدیریت بسته‌هایی مانند SDKMAN. در پروژه‌های Gradle، پلاگین کاتلین خودش نسخهٔ لازم را مدیریت می‌کند.',
        ['با SDKMAN دستور sdk install kotlin نسخهٔ پایدار را نصب می‌کند.', 'در ویندوز می‌توان از نصب‌کنندهٔ رسمی kotlinc استفاده کرد.', 'برای پروژه‌های Gradle نیازی به نصب جداگانهٔ kotlinc نیست.'],
        String.raw`plugins {
    kotlin("jvm") version "2.2.0"
}

repositories {
    mavenCentral()
}`,
        String.raw`BUILD SUCCESSFUL`,
        'نسخهٔ پلاگین کاتلین را با نسخهٔ Gradle و JDK پروژه هماهنگ انتخاب کنید.');

    add(8, 'Install IntelliJ IDEA', 'IntelliJ IDEA محیط توسعهٔ اصلی JetBrains برای کاتلین است. نسخهٔ Community رایگان برای کاتلین کافی است و قالب پروژه، تکمیل کد، دیباگر و پشتیبانی Gradle را در اختیار می‌گذارد.',
        ['نسخهٔ Community را از سایت JetBrains دانلود و نصب کنید.', 'در صفحهٔ New Project گزینهٔ Kotlin را انتخاب کنید.', 'پس از نصب، پلاگین Kotlin به‌صورت پیش‌فرض فعال است.'],
        String.raw`fun main() {
    println("Hello from IntelliJ IDEA")
}`,
        String.raw`Hello from IntelliJ IDEA`,
        'برای اجرا روی علامت سبز کنار main کلیک کنید یا Shift+F10 را بزنید.');

    add(9, 'Install Android Studio', 'Android Studio نسخهٔ ویژهٔ IntelliJ IDEA برای توسعهٔ اندروید است و کاتلین را به‌صورت پیش‌فرض پشتیبانی می‌کند. قالب پروژهٔ آن ساختار Gradle و فایل‌های لازم را آماده می‌سازد.',
        ['Android Studio را از سایت رسمی developer.android.com دانلود کنید.', 'SDK Manager برای نصب Android SDK و ابزارهای Build استفاده می‌شود.', 'در قالب Empty Activity می‌توانید زبان Kotlin را انتخاب کنید.'],
        String.raw`class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        println("Android app started")
    }
}`,
        String.raw`Android app started`,
        'اندروید استودیو برای شروع اندروید مناسب است، اما برای یادگیری مبانی زبان IntelliJ سبک‌تر است.');

    add(10, 'Kotlin Compiler', 'کامپایلر خط فرمان کاتلین با نام kotlinc فایل‌های .kt را به بایت‌کد JVM یا اجرایی تبدیل می‌کند. این ابزار برای اجرای سریع اسکریپت‌ها و بررسی نمونه‌های بدون پروژه مفید است.',
        ['فرمان kotlinc file.kt -include-runtime -d app.jar یک JAR اجرایی می‌سازد.', 'با kotlinc file.kt -d out فایل‌های کلاس در پوشهٔ out تولید می‌شوند.', 'با kotlin file.kt می‌توان فایل را بدون ساخت JAR اجرا کرد.'],
        String.raw`fun main() {
    println("Compiled by kotlinc")
}`,
        String.raw`Compiled by kotlinc`,
        'برای پروژه‌های بزرگ به‌جای فرمان دستی از Gradle استفاده کنید تا مدیریت وابستگی‌ها ساده شود.');

    add(11, 'Kotlin Playground', 'Kotlin Playground یک محیط آنلاین برای نوشتن و اجرای کد کاتلین بدون نصب است و آدرس آن play.kotlinlang.org است. برای آزمایش سریع قطعه‌کدها و تمرین‌ها بسیار کاربردی است.',
        ['Playground از اجرای کد روی JVM و برخی نسخه‌های دیگر پشتیبانی می‌کند.', 'در بخش settings می‌توان نسخهٔ زبان را انتخاب کرد.', 'کدها در مرورگر اجرا می‌شوند و نیازی به نصب JDK نیست.'],
        String.raw`fun main() {
    val numbers = listOf(1, 2, 3)
    println(numbers.sum())
}`,
        String.raw`6`,
        'Playground برای تمرین سریع عالی است، اما برای پروژهٔ واقعی از IDE استفاده کنید.');

    add(12, 'Create Your First Kotlin Project', 'اولین پروژه را در IntelliJ IDEA با انتخاب New Project و گزینهٔ Kotlin می‌سازیم. نام پروژه، مسیر ذخیره و JDK را مشخص می‌کنیم و Gradle فایل‌های اولیه را می‌سازد.',
        ['در پنجرهٔ New Project گزینهٔ Kotlin را انتخاب کنید.', 'Build system را Gradle (Kotlin DSL) و JDK را نسخهٔ ۱۷ یا بالاتر بگذارید.', 'پس از ساخت پروژه، فایل Main.kt را باز و برنامه را اجرا کنید.'],
        String.raw`fun main() {
    println("My first Kotlin project")
}`,
        String.raw`My first Kotlin project`,
        'برای اولین بار انتخاب قالب Console Application از Android ساده‌تر و سریع‌تر است.');

    add(13, 'Kotlin Project Structure', 'پروژهٔ استاندارد کاتلین با Gradle ساختار مشخصی دارد: پوشهٔ src برای کد، build.gradle.kts برای تنظیمات ساخت و پوشهٔ gradle برای Gradle Wrapper. کد اصلی در src/main/kotlin و تست‌ها در src/test/kotlin قرار می‌گیرند.',
        ['فایل settings.gradle.kts نام پروژه و ماژول‌ها را مشخص می‌کند.', 'پوشهٔ src/main/kotlin کد اصلی و src/test/kotlin تست‌ها را نگه می‌دارد.', 'خروجی ساخت در پوشهٔ build تولید می‌شود.'],
        String.raw`project/
  build.gradle.kts
  settings.gradle.kts
  src/
    main/kotlin/Main.kt
    test/kotlin/MainTest.kt`,
        String.raw`Layout: build.gradle.kts, settings.gradle.kts, src/main/kotlin, src/test/kotlin`,
        'ساختار استاندارد را نگه دارید تا Gradle کد را خودکار پیدا کند.');

    add(14, 'Kotlin Source Files', 'هر فایل کاتلین با پسوند .kt می‌تواند شامل چندین کلاس، تابع و متغیر سطح بالا باشد. نام فایل لزوماً نباید با نام کلاس یکی باشد، اما برای خوانایی بهتر است نام فایل با محتوای اصلی آن هماهنگ باشد.',
        ['فایل‌های کاتلین با کدگذاری UTF-8 ذخیره می‌شوند.', 'می‌توان چند کلاس کوچک را در یک فایل قرار داد.', 'توابع سطح بالا در کاتلین مجاز هستند و به کلاس نیازی ندارند.'],
        String.raw`// File: Utils.kt
fun double(value: Int) = value * 2

fun main() {
    println(double(21))
}`,
        String.raw`42`,
        'برای کلاس‌های بزرگ هر کلاس را در فایل جداگانه قرار دهید.');

    add(15, 'Kotlin Program Entry Point', 'نقطهٔ شروع اجرای برنامهٔ کاتلین تابع main است. برنامه از اولین دستور داخل main شروع می‌شود و پس از پایان آن خاتمه می‌یابد. JVM قبل از اجرا کلاس تولیدشده را بارگذاری می‌کند.',
        ['تابع main می‌تواند بدون پارامتر یا با آرایه‌ای از رشته‌ها تعریف شود.', 'در کاتلین main می‌تواند در سطح فایل و بیرون از کلاس باشد.', 'فقط یک تابع main در هر برنامهٔ اجرایی استفاده می‌شود.'],
        String.raw`fun main() {
    println("Entry point reached")
}`,
        String.raw`Entry point reached`,
        'در صورت نیاز به آرگومان‌های خط فرمان از امضای main(args: Array<String>) استفاده کنید.');

    add(16, 'Kotlin Main Function', 'تابع main در کاتلین دو امضای رایج دارد: بدون پارامتر و یا با پارامتر args از نوع Array<String>. این تابع نقطهٔ ورود برنامه است و می‌تواند دستورهای اجرایی یا فراخوانی سایر توابع را در خود داشته باشد.',
        ['main(args: Array<String>) آرگومان‌های خط فرمان را دریافت می‌کند.', 'در کاتلین می‌توان main را کوتاه‌تر و بدون بدنهٔ کلاس نوشت.', 'تابع main می‌تواند تابع دیگری را صدا بزند تا برنامه مرتب‌تر شود.'],
        String.raw`fun main(args: Array<String>) {
    println("Arguments: " + args.joinToString())
    greet("World")
}

fun greet(name: String) {
    println("Hello, " + name)
}`,
        String.raw`Arguments:
Hello, World`,
        'آرگومان args برای ابزارهای خط فرمان مفید است و در برنامه‌های ساده می‌توان از آن صرف‌نظر کرد.');
})();
