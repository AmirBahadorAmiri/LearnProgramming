(function () {
    const add = kotlinGroup('Kotlin Multiplatform');

    add(589, 'Kotlin Multiplatform', 'Kotlin Multiplatform یا KMP فناوری‌ای است که اجازه می‌دهد بخش مشترکی از کد کاتلین را یک بار بنویسید و روی چند پلتفرم مثل Android، iOS، JVM، JavaScript، WebAssembly و Native اجرا کنید. بخش‌های وابسته به پلتفرم با expect/actual یا source setهای جداگانه پیاده‌سازی می‌شوند و منطق مشترک در commonMain قرار می‌گیرد.', 
        ['کد مشترک در commonMain یک بار نوشته می‌شود.', 'کد اختصاصی هر پلتفرم در source set همان پلتفرم قرار می‌گیرد.', 'KMP برای اشتراک منطق کسب‌وکار طراحی شده و می‌تواند با Compose Multiplatform UI را هم مشترک کند.', 'کامپایلر کاتلین برای هر target خروجی مناسب تولید می‌کند.'],
        String.raw`import kotlin.math.sqrt

fun distance(x1: Double, y1: Double, x2: Double, y2: Double): Double {
    val dx = x2 - x1
    val dy = y2 - y1
    return sqrt(dx * dx + dy * dy)
}

fun main() {
    println(distance(0.0, 0.0, 3.0, 4.0))
}`,
        String.raw`5.0`,
        'قبل از انتخاب KMP مشخص کنید کدام بخش‌ها واقعاً مشترک‌اند؛ اشتراک اجباری همه‌چیز می‌تواند پیچیدگی بی‌مورد بسازد.');

    add(590, 'Kotlin Multiplatform Overview', 'در نمای کلی KMP، کد به source setهای مشترک و پلتفرمی تقسیم می‌شود: commonMain برای منطق و مدل‌ها، platform source setها برای دسترسی به APIهای سیستم‌عامل و رابط کاربری. Gradle ماژول‌ها، targetها و وابستگی‌ها را مدیریت می‌کند و تست‌های مشترک در commonTest اجرا می‌شوند. هدف اصلی کاهش تکرار منطق بین پلتفرم‌ها بدون از بین بردن تجربهٔ بومی هر پلتفرم است.', 
        ['commonMain کد مستقل از پلتفرم را نگه می‌دارد.', 'Android، iOS، JVM، JS و Native هر کدام source set خود را دارند.', 'KMP با Compose Multiplatform می‌تواند UI مشترک هم بسازد.', 'می‌توان فقط بخشی از پروژه مثل لایهٔ داده را مشترک کرد.'],
        String.raw`data class User(val name: String, val email: String)

fun validate(user: User): List<String> {
    val errors = mutableListOf<String>()
    if (user.name.isBlank()) errors.add("name is required")
    if (!user.email.contains("@")) errors.add("email is invalid")
    return errors
}

fun main() {
    println(validate(User("Sara", "sara@example.com")))
    println(validate(User("", "bad")))
}`,
        String.raw`[]
[name is required, email is invalid]`,
        'KMP را به‌صورت تدریجی شروع کنید: ابتدا مدل‌ها و اعتبارسنجی را مشترک کنید، سپس لایه‌های داده و شبکه را منتقل نمایید.');

    add(591, 'Multiplatform Project Structure', 'ساختار پروژهٔ KMP معمولاً یک ماژول shared یا composeApp دارد که در آن source setهای commonMain، commonTest و source setهای پلتفرمی مثل androidMain، jvmMain و iosMain قرار می‌گیرند. کنار آن پروژه‌های پلتفرمی مثل iosApp یا app اندروید قرار می‌گیرند که از خروجی shared استفاده می‌کنند. Gradle با targetها و source setها این ساختار را می‌شناسد.', 
        ['commonMain کد مشترک و commonTest تست مشترک را نگه می‌دارد.', 'androidMain، jvmMain و iosMain کد اختصاصی هر پلتفرم را دارند.', 'iosApp پروژهٔ Xcode و app/android پروژهٔ Android است.', 'فایل settings.gradle.kts ماژول‌ها را include می‌کند.'],
        String.raw`// Project layout:
// shared/
//   src/commonMain/kotlin/...
//   src/commonTest/kotlin/...
//   src/androidMain/kotlin/...
//   src/jvmMain/kotlin/...
//   src/iosMain/kotlin/...
// composeApp/ (optional shared UI)
// iosApp/ (Xcode project)

fun main() {
    println("Shared module: commonMain + platform source sets")
}`,
        String.raw`Shared module: commonMain + platform source sets`,
        'ساختار پوشه‌ها را با source setهای Gradle هماهنگ نگه دارید و کد مشترک را از importهای java.* و Android پاک نگه دارید.');

    add(592, 'Kotlin Multiplatform Gradle Plugin', 'پلاگین kotlin("multiplatform") در Gradle قابلیت تعریف چند target، source set و کامپایل مشترک را اضافه می‌کند. در بلوک kotlin targetsهایی مثل jvm()، js، iosArm64 و linuxX64 تعریف می‌شوند و وابستگی‌های هر source set در بخش sourceSets تنظیم می‌گردد. با active شدن plugin، Gradle برای هر target تسک‌های کامپایل و تست می‌سازد.', 
        ['kotlin("multiplatform") جایگزین kotlin("jvm") برای پروژه‌های چندپلتفرمی است.', 'هر target مثل jvm() یک کامپایل جداگانه می‌سازد.', 'sourceSets وابستگی‌ها و کد هر بخش را تعریف می‌کنند.', 'default hierarchy template در Kotlin 1.9.20+ اکثر source setهای میانی را خودکار می‌سازد.'],
        String.raw`plugins {
    kotlin("multiplatform") version "2.1.0"
}

kotlin {
    jvm()
    js {
        browser()
        nodejs()
    }
    linuxX64()
    iosArm64()

    sourceSets {
        commonMain.dependencies {
            implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
        }
        commonTest.dependencies {
            implementation(kotlin("test"))
        }
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'اگر فقط بخشی از کد را مشترک می‌کنید، پلاگین KMP را روی همان ماژول مشترک اعمال کنید و ماژول‌های پلتفرمی را ساده نگه دارید.');

    add(593, 'Targets', 'Target در KMP ترکیبی از پلتفرم و معماری است که کد برای آن کامپایل می‌شود؛ مثل jvm()، androidTarget()، js، wasmJs، iosArm64()، iosSimulatorArm64()، macosArm64()، linuxX64() و mingwX64(). هر target یک کامپایل و source set مربوط به خود دارد و کد مشترک از طریق hierarchy به آن‌ها می‌رسد. بعضی targetها فقط روی میزبان سازگار قابل کامپایل‌اند؛ مثلاً iOS روی macOS ساخته می‌شود.', 
        ['jvm() خروجی بایت‌کد JVM می‌سازد.', 'js و wasmJs برای مرورگر و Node.js هستند.', 'iosArm64 و iosSimulatorArm64 برای دستگاه و شبیه‌ساز iOS هستند.', 'native targetها برای Linux، macOS و Windows تعریف می‌شوند.', 'Android با androidTarget() و پلاگین Android فعال می‌شود.'],
        String.raw`kotlin {
    jvm()
    js {
        nodejs()
    }
    wasmJs {
        nodejs()
    }
    iosArm64()
    iosSimulatorArm64()
    linuxX64()
}`,
        String.raw`Targets: JVM, JS, Wasm, iOS, Linux`,
        'تعداد targetها را با نیاز واقعی محصول هماهنگ کنید؛ هر target زمان build و تست را افزایش می‌دهد.');

    add(594, 'Source Sets', 'Source Setها مجموعه‌های منطقی از فایل‌های منبع هستند که برای یک یا چند target کامپایل می‌شوند. commonMain بین همهٔ targetها مشترک است، source setهای میانی مثل nativeMain بین چند target مشترک‌اند و source setهای برگ مثل jvmMain یا iosMain فقط برای همان target هستند. تست‌ها نیز source setهای متناظر دارند و وابستگی‌ها در سطح source set تعریف می‌شوند.', 
        ['commonMain کد مشترک همهٔ targetهاست.', 'commonTest تست‌های مشترک را نگه می‌دارد.', 'nativeMain کد مشترک بین targetهای Native است.', 'jvmMain، jsMain و iosMain کد اختصاصی هر target هستند.', 'هر source set می‌تواند وابستگی‌های خود را داشته باشد.'],
        String.raw`// Source set hierarchy:
// commonMain
//   jvmMain
//   jsMain
//   nativeMain
//     iosMain
//     linuxMain
// commonTest mirrors commonMain

fun main() {
    println("commonMain -> platform-specific source sets")
}`,
        String.raw`commonMain -> platform-specific source sets`,
        'تا حد امکان کد را در پایین‌ترین source set مشترک قرار دهید تا تکرار کم شود، اما برای خوانایی می‌توانید کد اختصاصی را در source set دقیق‌تر نگه دارید.');

    add(595, 'Common Code', 'کد مشترک یا Common Code کدی است که فقط از زبان کاتلین و کتابخانه‌های چندپلتفرمی استفاده می‌کند و به API سیستم‌عامل وابسته نیست. این کد در commonMain قرار می‌گیرد و برای همهٔ targetها کامپایل می‌شود. مدل‌های دامنه، اعتبارسنجی، محاسبات و قواعد کسب‌وکار بهترین نامزدهای اشتراک هستند.', 
        ['کد commonMain نباید از java.* یا APIهای اختصاصی پلتفرم استفاده کند.', 'از کتابخانه‌های KMP مثل kotlinx.coroutines و kotlinx.serialization استفاده کنید.', 'کد مشترک باید برای همهٔ targetها قابل کامپایل باشد.', 'کدهای وابسته به پلتفرم را پشت انتزاع common قرار دهید.'],
        String.raw`data class Money(val cents: Long, val currency: String) {
    fun format(): String {
        val whole = cents / 100
        val fraction = (cents % 100).toString().padStart(2, '0')
        return "$whole.$fraction $currency"
    }
}

fun main() {
    println(Money(1234, "USD").format())
    println(Money(50, "USD").format())
}`,
        String.raw`12.34 USD
0.50 USD`,
        'هر بار که قصد import یک API پلتفرمی در commonMain دارید، بررسی کنید آیا می‌توان آن را پشت یک واسط مشترک یا expect/actual پنهان کرد.');

    add(596, 'Platform-Specific Code', 'کد اختصاصی پلتفرم در source setهای همان پلتفرم مثل jvmMain، androidMain یا iosMain قرار می‌گیرد و می‌تواند از APIهای بومی آن پلتفرم استفاده کند. این کد از طریق expect/actual یا واسط‌های مشترک به کد common متصل می‌شود. هدف این است که پیاده‌سازی‌های متفاوت پشت یک قرارداد مشترک قرار بگیرند تا بقیهٔ برنامه از جزئیات پلتفرم مستقل بماند.', 
        ['کد پلتفرمی فقط برای target خودش کامپایل می‌شود.', 'می‌تواند از APIهای بومی مثل java.time یا Foundation استفاده کند.', 'با expect/actual یا interface مشترک به common متصل می‌شود.', 'کد پلتفرمی را تا حد امکان کوچک و متمرکز نگه دارید.'],
        String.raw`// commonMain
expect fun platformName(): String

// jvmMain
actual fun platformName(): String = "JVM"

// iosMain
// actual fun platformName(): String = "iOS"

fun main() {
    println("Running on " + platformName())
}`,
        String.raw`Running on JVM`,
        'منطق کسب‌وکار را در common نگه دارید و فقط دسترسی به قابلیت‌های سیستم‌عامل را در کد پلتفرمی پیاده کنید.');

    add(597, 'Expected and Actual Declarations', 'اعلان‌های expect و actual مکانیزم KMP برای تعریف API در کد مشترک و پیاده‌سازی آن در هر پلتفرم هستند. در commonMain با expect امضا و قرارداد را اعلام می‌کنید و در هر source set پلتفرمی با actual پیاده‌سازی متناظر را می‌نویسید. کامپایلر بررسی می‌کند که همهٔ targetها اعلان actual سازگار داشته باشند.', 
        ['expect در commonMain و actual در source set پلتفرم نوشته می‌شود.', 'امضای actual باید با expect سازگار باشد.', 'هر target باید actual مربوط را فراهم کند.', 'expect/actual برای توابع، کلاس‌ها، ویژگی‌ها و typealiasها کار می‌کند.'],
        String.raw`// commonMain
expect fun platformName(): String

fun greeting(): String = "Hello from " + platformName()

// jvmMain
actual fun platformName(): String = "JVM"

fun main() {
    println(greeting())
}`,
        String.raw`Hello from JVM`,
        'expect/actual را برای مرزهای واقعی پلتفرم به کار ببرید؛ برای منطق قابل نوشتن با کد مشترک، انتزاع ساده‌تر و قابل تست‌تری انتخاب کنید.');

    add(598, 'expect Keyword', 'کلیدواژهٔ expect در commonMain یک اعلان را بدون پیاده‌سازی معرفی می‌کند و به کامپایلر می‌گوید هر target پلتفرمی باید نسخهٔ actual آن را فراهم کند. expect می‌تواند روی تابع، ویژگی، کلاس یا typealias قرار بگیرد. امضای expect قرارداد مشترک است و کد commonMain می‌تواند بدون دانستن جزئیات پلتفرم از آن استفاده کند.', 
        ['expect فقط در source setهای مشترک مجاز است.', 'اعلان expect بدنه ندارد.', 'همهٔ targetها باید actual متناظر داشته باشند.', 'expect نوع و امضای قرارداد را مشخص می‌کند.'],
        String.raw`// commonMain
expect fun platformName(): String

fun summary(): String = "Platform: " + platformName()

// jvmMain
actual fun platformName(): String = "JVM"

fun main() {
    println(summary())
}`,
        String.raw`Platform: JVM`,
        'نام و امضای expect را ساده و پایدار نگه دارید تا افزودن target جدید فقط نیازمند پیاده‌سازی actual باشد.');

    add(599, 'actual Keyword', 'کلیدواژهٔ actual پیاده‌سازی یک اعلان expect را در source set یک پلتفرم مشخص می‌کند. هر target باید دقیقاً نسخهٔ actual سازگار با expect را داشته باشد. اگر یک target پیاده‌سازی actual نداشته باشد، کامپایل آن target شکست می‌خورد؛ این ویژگی تضمین می‌کند قرارداد مشترک روی همهٔ پلتفرم‌ها اجرا شود.', 
        ['actual در source set پلتفرمی نوشته می‌شود.', 'امضا و نوع بازگشتی باید با expect هماهنگ باشد.', 'هر target باید actual خود را داشته باشد.', 'actual می‌تواند از APIهای بومی همان پلتفرم استفاده کند.'],
        String.raw`// commonMain
expect fun currentTimeMillis(): Long

fun hasClock(): Boolean = currentTimeMillis() > 0

// jvmMain
actual fun currentTimeMillis(): Long = System.currentTimeMillis()

fun main() {
    println(hasClock())
}`,
        String.raw`true`,
        'اگر چند target رفتار مشابهی دارند، پیاده‌سازی را در source set میانی مثل nativeMain مشترک کنید تا actualها تکرار نشوند.');

    add(600, 'Platform APIs', 'APIهای پلتفرم قابلیت‌هایی مثل زمان، فایل، شبکه، دوربین یا ذخیره‌سازی هستند که در کتابخانهٔ استاندارد مشترک وجود ندارند و باید از سیستم‌عامل یا پلتفرم گرفته شوند. در KMP این APIها را در کد پلتفرمی صدا می‌زنید و از طریق expect/actual یا واسط مشترک در دسترس common قرار می‌دهید. این جداسازی باعث می‌شود منطق برنامه به جزئیات هر پلتفرم گره نخورد.', 
        ['APIهای بومی را در source set پلتفرمی صدا بزنید.', 'برای هر قابلیت بومی یک قرارداد مشترک تعریف کنید.', 'جزئیات پلتفرم را پشت تابع یا کلاس مشترک پنهان کنید.', 'پیاده‌سازی‌های پلتفرمی را جداگانه تست کنید.'],
        String.raw`// commonMain
expect fun platformName(): String
expect fun platformVersion(): String

fun platformInfo(): String = platformName() + " " + platformVersion()

// jvmMain
actual fun platformName(): String = "JVM"
actual fun platformVersion(): String = System.getProperty("java.version")

fun main() {
    println(platformName())
    println(platformVersion().isNotEmpty())
}`,
        String.raw`JVM
true`,
        'کد common را تا حد امکان از APIهای بومی دور نگه دارید؛ این کار تست منطق و افزودن پلتفرم جدید را بسیار ساده‌تر می‌کند.');

    add(601, 'Multiplatform Dependencies', 'وابستگی‌ها در KMP در سطح source set تعریف می‌شوند: وابستگی‌های commonMain برای همهٔ پلتفرم‌ها قابل استفاده‌اند و وابستگی‌های jvmMain، iosMain یا androidMain فقط در همان پلتفرم دیده می‌شوند. کتابخانه‌های چندپلتفرمی مثل kotlinx.coroutines در commonMain قرار می‌گیرند و کتابخانه‌های بومی مثل OkHttp در jvmMain. Gradle هنگام کامپایل هر target فقط source setهای مربوط به آن را با وابستگی‌هایشان ترکیب می‌کند.', 
        ['وابستگی commonMain در همهٔ targetها در دسترس است.', 'وابستگی پلتفرمی فقط در همان source set و target دیده می‌شود.', 'کتابخانه‌های KMP باید برای target موردنظر artifact داشته باشند.', 'نسخه‌ها را با version catalog مدیریت کنید.'],
        String.raw`kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
            implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3")
        }
        jvmMain.dependencies {
            implementation("com.squareup.okhttp3:okhttp:4.12.0")
        }
        iosMain.dependencies {
            implementation("io.ktor:ktor-client-darwin:3.0.0")
        }
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'وابستگی پلتفرمی را در commonMain اضافه نکنید؛ اگر نوعی از کتابخانه در API مشترک ظاهر می‌شود، آن را پشت واسط مشترک پنهان کنید.');

    add(602, 'Multiplatform Libraries', 'کتابخانه‌های Multiplatform کتابخانه‌هایی هستند که برای چند target کاتلین artifact منتشر می‌کنند و در commonMain قابل استفاده‌اند. Ktor برای شبکه، kotlinx.coroutines برای هم‌روندی، kotlinx.serialization برای سریالایزیشن، SQLDelight برای دیتابیس، Koin برای تزریق وابستگی و Compose Multiplatform برای UI نمونه‌های رایج‌اند. انتخاب کتابخانه باید بر اساس پشتیبانی از targetها و بلوغ نسخه باشد.', 
        ['کتابخانه باید artifact مناسب همهٔ targetهای شما را داشته باشد.', 'Ktor برای HTTP چندپلتفرمی رایج است.', 'kotlinx.coroutines و kotlinx.serialization پایه‌های استاندارد KMP هستند.', 'SQLDelight و Room KMP گزینه‌های ذخیره‌سازی محلی هستند.', 'پیش از انتخاب، نسخه و پشتیبانی targetها را بررسی کنید.'],
        String.raw`commonMain.dependencies {
    implementation("io.ktor:ktor-client-core:3.0.0")
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3")
}`,
        String.raw`BUILD SUCCESSFUL`,
        'وابستگی‌ها را در commonMain در حد نیاز نگه دارید و کتابخانه‌های سنگین را فقط در platform source set مربوط قرار دهید.');

    add(603, 'Sharing Business Logic', 'اشتراک منطق کسب‌وکار اصلی‌ترین کاربرد KMP است: مدل‌ها، قوانین اعتبارسنجی، محاسبات قیمت، use caseها و مدیریت وضعیت را در commonMain می‌نویسید و در Android، iOS، وب و سرور استفاده می‌کنید. این کار رفتار یکسان در همهٔ پلتفرم‌ها تضمین می‌کند و تست و نگهداری را ساده می‌سازد. رابط کاربری می‌تواند بومی بماند یا با Compose Multiplatform مشترک شود.', 
        ['مدل‌ها و قوانین دامنه را در commonMain قرار دهید.', 'منطق را از UI و APIهای پلتفرم جدا نگه دارید.', 'کد مشترک را با تست‌های commonTest پوشش دهید.', 'هر پلتفرم می‌تواند UI بومی خودش را داشته باشد.'],
        String.raw`data class Item(val name: String, val price: Int)

class Cart {
    private val items = mutableListOf<Item>()

    fun add(item: Item) {
        items.add(item)
    }

    fun total(): Int = items.sumOf { it.price }

    fun summary(): String =
        items.joinToString(", ") { it.name } + " total=" + total()
}

fun main() {
    val cart = Cart()
    cart.add(Item("Book", 12))
    cart.add(Item("Pen", 3))
    println(cart.summary())
}`,
        String.raw`Book, Pen total=15`,
        'منطق کسب‌وکار را هرگز به کلاس‌های UI یا API پلتفرم وابسته نکنید تا قابل اشتراک و تست بماند.');

    add(604, 'Sharing UI', 'اشتراک UI در KMP معمولاً با Compose Multiplatform انجام می‌شود که UI اعلانی Compose را روی Android، iOS، دسکتاپ و وب در دسترس قرار می‌دهد. می‌توان کل UI یا بخشی از آن را مشترک کرد، در حالی که قابلیت‌های پلتفرمی از طریق expect/actual یا کتابخانه‌های چندپلتفرمی تأمین می‌شوند. گزینهٔ دیگر نگه داشتن UI بومی و اشتراک فقط منطق و state است.', 
        ['Compose Multiplatform UI را بین چند پلتفرم مشترک می‌کند.', 'می‌توان فقط بخشی از UI مثل فرم‌ها یا صفحات مشترک را مشترک کرد.', 'UI بومی برای هر پلتفرم همچنان گزینهٔ معتبری است.', 'دسترسی به قابلیت‌های پلتفرم از طریق انتزاع انجام می‌شود.'],
        String.raw`import androidx.compose.material3.Text
import androidx.compose.runtime.Composable

@Composable
fun Greeting(name: String) {
    Text("Hello, $name")
}

// This composable can be used from Android, iOS, desktop, and web targets.
// Rendered text for name = "Sara": Hello, Sara

fun main() {
    println("Hello, Sara")
}`,
        String.raw`Hello, Sara`,
        'انتخاب بین Compose Multiplatform و UI بومی را بر اساس تجربهٔ کاربری، تیم و پشتیبانی کتابخانه‌ها انجام دهید، نه صرفاً کاهش کد.');

    add(605, 'Kotlin Multiplatform Testing', 'تست در KMP در دو سطح انجام می‌شود: تست‌های مشترک در commonTest که روی همهٔ targetها اجرا می‌شوند و تست‌های اختصاصی پلتفرم در jvmTest، androidTest یا iosTest. کتابخانهٔ kotlin.test API مشترک assertion را می‌دهد و برای تست کدهای هم‌روندی از kotlinx-coroutines-test استفاده می‌شود. اجرای تست روی هر target از خطاهای وابسته به پلتفرم جلوگیری می‌کند.', 
        ['commonTest برای تست کد مشترک است و روی همهٔ targetها اجرا می‌شود.', 'تست‌های وابسته به پلتفرم را در source set همان target بنویسید.', 'kotlin.test API مشترک Test و assertEquals را فراهم می‌کند.', 'در CI همهٔ targetهای ممکن را تست کنید.'],
        String.raw`import kotlin.test.Test
import kotlin.test.assertEquals

data class Item(val name: String, val price: Int)

class Cart {
    private val items = mutableListOf<Item>()
    fun add(item: Item) { items.add(item) }
    fun total(): Int = items.sumOf { it.price }
}

class CartTest {
    @Test
    fun calculatesTotal() {
        val cart = Cart()
        cart.add(Item("Book", 12))
        cart.add(Item("Pen", 3))
        assertEquals(15, cart.total())
        println("common test passed")
    }
}`,
        String.raw`common test passed`,
        'منطق مشترک را با تست‌های commonTest پوشش دهید و تست‌های پلتفرمی را فقط برای کد اختصاصی همان پلتفرم نگه دارید.');

    add(606, 'Kotlin Multiplatform Networking', 'شبکه در KMP معمولاً با Ktor Client انجام می‌شود که یک API مشترک برای درخواست‌های HTTP دارد و برای هر پلتفرم از engine مناسب استفاده می‌کند: OkHttp یا CIO روی JVM/Android، Darwin روی iOS و Js روی مرورگر. کد درخواست و مدل‌ها در commonMain می‌ماند و فقط وابستگی engine در source set پلتفرمی اضافه می‌شود.', 
        ['Ktor Client API مشترک HTTP را فراهم می‌کند.', 'engine هر پلتفرم جداگانه اضافه می‌شود.', 'ContentNegotiation و kotlinx.serialization تبدیل JSON را ساده می‌کنند.', 'مدیریت خطا، timeout و لغو درخواست را در لایهٔ مشترک طراحی کنید.'],
        String.raw`import io.ktor.client.*
import io.ktor.client.request.*
import io.ktor.client.statement.*

suspend fun fetchStatus(client: HttpClient, url: String): Int {
    val response: HttpResponse = client.get(url)
    return response.status.value
}

fun main() {
    println("Shared Ktor client function: fetchStatus")
}`,
        String.raw`Shared Ktor client function: fetchStatus`,
        'HttpClient را در سطح برنامه یا لایهٔ سرویس یک بار بسازید و بین فراخوانی‌ها به اشتراک بگذارید؛ برای هر درخواست نمونهٔ جدید نسازید.');

    add(607, 'Kotlin Multiplatform Data Storage', 'ذخیره‌سازی داده در KMP با یک واسط مشترک در commonMain طراحی می‌شود و هر پلتفرم پیاده‌سازی بومی خود را دارد: DataStore یا SharedPreferences در Android، UserDefaults در iOS، فایل یا SQLite در JVM. کتابخانه‌هایی مثل SQLDelight و Room KMP نیز دیتابیس رابطه‌ای مشترک فراهم می‌کنند. این الگو منطق برنامه را از جزئیات ذخیره‌سازی جدا می‌کند.', 
        ['قرارداد ذخیره‌سازی را در commonMain تعریف کنید.', 'پیاده‌سازی هر پلتفرم در source set همان پلتفرم است.', 'SQLDelight دیتابیس SQL چندپلتفرمی می‌دهد.', 'داده‌های حساس را با API امن هر پلتفرم ذخیره کنید.'],
        String.raw`interface SettingsStorage {
    fun getString(key: String): String?
    fun putString(key: String, value: String)
}

class InMemorySettings : SettingsStorage {
    private val values = mutableMapOf<String, String>()

    override fun getString(key: String): String? = values[key]

    override fun putString(key: String, value: String) {
        values[key] = value
    }
}

fun main() {
    val storage: SettingsStorage = InMemorySettings()
    storage.putString("theme", "dark")
    println(storage.getString("theme"))
    println(storage.getString("missing"))
}`,
        String.raw`dark
null`,
        'ذخیره‌سازی را پشت واسط مشترک پنهان کنید تا تست‌ها بتوانند از پیاده‌سازی درون‌حافظه‌ای استفاده کنند و تغییر backend ساده باشد.');

    add(608, 'Kotlin Multiplatform Architecture', 'معماری خوب در KMP لایه‌های مشترک و پلتفرمی را روشن جدا می‌کند: مدل‌ها، use caseها و قرارداد repositoryها در commonMain، پیاده‌سازی repository و دسترسی به سیستم‌عامل در کد پلتفرمی و UI در لایهٔ ارائه. تزریق وابستگی مرزها را قابل تست می‌کند و expect/actual فقط برای قابلیت‌های واقعاً بومی به کار می‌رود. این ساختار از وابستگی منطق به پلتفرم جلوگیری می‌کند.', 
        ['لایهٔ دامنه و use caseها را در commonMain قرار دهید.', 'repository را با واسط مشترک تعریف و در هر پلتفرم پیاده‌سازی کنید.', 'UI و دسترسی به APIهای بومی در لایهٔ پلتفرمی بمانند.', 'تزریق وابستگی را صریح و قابل تست نگه دارید.', 'expect/actual را برای مرزهای بومی محدود کنید.'],
        String.raw`import kotlinx.coroutines.runBlocking

interface UserRepository {
    suspend fun loadUser(id: Int): String?
}

class GetUserGreeting(private val repository: UserRepository) {
    suspend fun execute(id: Int): String {
        val name = repository.loadUser(id) ?: return "Guest"
        return "Hello, $name"
    }
}

class FakeUserRepository : UserRepository {
    override suspend fun loadUser(id: Int): String? =
        if (id == 1) "Sara" else null
}

fun main() = runBlocking {
    val useCase = GetUserGreeting(FakeUserRepository())
    println(useCase.execute(1))
    println(useCase.execute(2))
}`,
        String.raw`Hello, Sara
Guest`,
        'معماری را با اندازهٔ پروژه تنظیم کنید؛ برای پروژه‌های کوچک لایه‌های ساده و برای پروژه‌های بزرگ use case و repository صریح کافی است.');
})();
