(function () {
    const add = kotlinGroup('Kotlin Platform Development');

    add(609, 'Kotlin/JVM', 'Kotlin/JVM بک‌اند اصلی کاتلین برای اجرا روی ماشین مجازی جاواست. کد کاتلین به بایت‌کد JVM کامپایل می‌شود، با کلاس‌ها و کتابخانه‌های جاوا تعامل کامل دارد و از تمام اکوسیستم JVM مثل Spring، Ktor، Android و ابزارهای build بهره می‌برد. coroutineها در این بک‌اند با dispatcherهای JVM اجرا می‌شوند و کتابخانهٔ استاندارد کاتلین روی JVM در دسترس است.', 
        ['خروجی Kotlin/JVM بایت‌کد سازگار با JVM است.', 'تعامل دوطرفه با جاوا و دسترسی به کتابخانه‌های JVM دارد.', 'coroutineها روی thread poolهای JVM اجرا می‌شوند.', 'مناسب سرور، دسکتاپ، Android و ابزارهای JVM است.'],
        String.raw`fun main() {
    val numbers = listOf(1, 2, 3, 4, 5, 6)
    val evenSum = numbers.filter { it % 2 == 0 }.sum()
    println(evenSum)
    println("Kotlin/JVM backend ready")
}`,
        String.raw`12
Kotlin/JVM backend ready`,
        'برای پروژه‌های JVM از JDK و target سازگار با محیط اجرا استفاده کنید و نسخهٔ آن را در build ثابت نگه دارید.');

    add(610, 'Kotlin/JVM Project Setup', 'راه‌اندازی پروژهٔ Kotlin/JVM با Gradle شامل اعمال plugin kotlin("jvm")، تنظیم repositories، افزودن وابستگی‌ها و در صورت نیاز plugin application برای اجرای برنامه است. فایل settings.gradle.kts نام پروژه را تعیین می‌کند و Gradle Wrapper اجرای ساخت را بدون نصب دستی Gradle ممکن می‌سازد. IntelliJ IDEA می‌تواند پروژه را مستقیم از همین فایل‌ها import کند.', 
        ['plugin kotlin("jvm") کامپایل و تست کاتلین را فعال می‌کند.', 'application برنامهٔ کنسولی با mainClass را اجرا می‌کند.', 'وابستگی تست با testImplementation(kotlin("test")) اضافه می‌شود.', 'settings.gradle.kts ریشهٔ پروژه را تعریف می‌کند.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    application
}

repositories {
    mavenCentral()
}

dependencies {
    testImplementation(kotlin("test"))
}

application {
    mainClass.set("MainKt")
}`,
        String.raw`BUILD SUCCESSFUL`,
        'ساختار پروژه را ساده شروع کنید و فقط وقتی نیاز واقعی داشتید ماژول یا plugin جدید اضافه نمایید.');

    add(611, 'JVM Compilation', 'کامپایل JVM در Gradle با تسک‌هایی مثل compileKotlin و compileTestKotlin انجام می‌شود و خروجی کلاس‌های .class در build/classes/kotlin/main قرار می‌گیرد. کامپایلر کاتلین ابتدا کد را تحلیل و به بایت‌کد JVM تبدیل می‌کند و در صورت نیاز metadata کاتلین را نیز در کلاس‌ها ذخیره می‌کند. برای ساخت artifact نهایی از تسک jar یا build استفاده می‌شود.', 
        ['compileKotlin کد اصلی را به .class کامپایل می‌کند.', 'خروجی در build/classes/kotlin/main ذخیره می‌شود.', 'build شامل کامپایل، تست و بسته‌بندی است.', 'jar فایل‌های کلاس و منابع را بسته‌بندی می‌کند.'],
        String.raw`// Compile with Gradle:
// ./gradlew compileKotlin
// Output: build/classes/kotlin/main/MainKt.class
// Build a jar:
// ./gradlew jar

fun main() {
    println("Compiled to JVM bytecode")
}`,
        String.raw`Compiled to JVM bytecode`,
        'پوشهٔ build را در gitignore قرار دهید؛ خروجی build قابل بازتولید است و نباید در مخزن نگهداری شود.');

    add(612, 'JVM Bytecode', 'بایت‌کد JVM خروجی کامپایل کلاس‌هاست که توسط JVM اجرا می‌شود. ابزارهایی مثل javap، Show Kotlin Bytecode در IntelliJ و decompilerها به بررسی آن کمک می‌کنند. در بایت‌کد کاتلین، کلاس‌ها به‌طور پیش‌فرض final هستند، propertyها به getter/setter تبدیل می‌شوند، توابع سطح بالا در کلاس FileNameKt قرار می‌گیرند و annotationهایی مثل @JvmStatic نمای جاوا را تغییر می‌دهند.', 
        ['هر کلاس کاتلین به یک فایل .class تبدیل می‌شود.', 'javap -c می‌تواند دستورات بایت‌کد را نمایش دهد.', 'کلاس‌ها و متدهای کاتلین پیش‌فرض final هستند.', 'metadata کاتلین برای بازتاب و کامپایلر در annotation ذخیره می‌شود.'],
        String.raw`class Greeter(val name: String) {
    fun greet(): String = "Hello, $name"
}

fun main() {
    println(Greeter("JVM").greet())
    println("Inspect with: javap -c Greeter")
}`,
        String.raw`Hello, JVM
Inspect with: javap -c Greeter`,
        'برای دیباگ تعامل با جاوا یا reflection، بایت‌کد را ببینید اما API خود را بر اساس نام‌های داخلی بایت‌کد طراحی نکنید.');

    add(613, 'JVM Interoperability', 'قابلیت هم‌کاری JVM یعنی کد کاتلین و جاوا می‌توانند بدون لایهٔ واسط در یک برنامه کار کنند. کاتلین کلاس‌های جاوا را مستقیم استفاده می‌کند و جاوا نیز کلاس‌ها و توابع کاتلین را از طریق بایت‌کد JVM می‌بیند. برای کنترل نمای بایت‌کد از annotationهایی مثل @JvmStatic، @JvmField، @JvmOverloads، @JvmName و @Throws استفاده می‌شود.', 
        ['کاتلین و جاوا در یک ماژول کنار هم کامپایل می‌شوند.', 'getter/setter جاوا در کاتلین property می‌شوند.', 'annotationهای JVM نمای API را برای جاوا تنظیم می‌کنند.', 'nullability جاوا بدون annotation به platform type تبدیل می‌شود.'],
        String.raw`import java.util.ArrayList

fun main() {
    val list = ArrayList<String>()
    list.add("Kotlin")
    list.add("Java")
    println(list.joinToString(", "))
    println(list.stream().count())
}`,
        String.raw`Kotlin, Java
2`,
        'در مرز کد جاوا همیشه nullability و استثناهای checked را صریح مدیریت کنید، حتی اگر کامپایلر کاتلین مجبورتان نکند.');

    add(614, 'Kotlin/JS', 'Kotlin/JS کد کاتلین را به JavaScript کامپایل می‌کند تا در مرورگر یا Node.js اجرا شود. کامپایلر IR کاتلین بستهٔ JavaScript تولید می‌کند که می‌تواند با npm، webpack و DOM تعامل داشته باشد. کتابخانه‌های کاتلینی که برای JS منتشر شده‌اند مثل kotlinx.coroutines و kotlinx.serialization در این بک‌اند نیز کار می‌کنند.', 
        ['کد کاتلین به JavaScript قابل اجرا در مرورگر و Node.js تبدیل می‌شود.', 'کامپایلر JS IR استاندارد فعلی است.', 'می‌توان از npm و APIهای DOM استفاده کرد.', 'بعضی کتابخانه‌های JVM در Kotlin/JS در دسترس نیستند.'],
        String.raw`fun main() {
    val values = listOf(1, 2, 3, 4)
    println("sum=" + values.sum())
    println("Kotlin/JS runs as JavaScript")
}`,
        String.raw`sum=10
Kotlin/JS runs as JavaScript`,
        'برای پروژه‌های جدید Kotlin/JS از IR compiler استفاده کنید؛ legacy compiler دیگر پشتیبانی نمی‌شود.');

    add(615, 'Kotlin/JS Overview', 'Kotlin/JS یک بک‌اند چندسکویی است که همان زبان و کتابخانهٔ استاندارد کاتلین را به JavaScript تبدیل می‌کند. با پلاگین Gradle می‌توان هدف مرورگر یا Node.js را فعال کرد، بستهٔ نهایی را با webpack ساخت و وابستگی‌های npm را با DSL کاتلین مدیریت کرد. Kotlin/JS برای frontendهای وب، ابزارهای Node و اشتراک کد در KMP استفاده می‌شود.', 
        ['هدف browser برای مرورگر و هدف nodejs برای Node.js است.', 'webpack بسته‌بندی و dev server را فراهم می‌کند.', 'وابستگی‌های npm با npm(...) اضافه می‌شوند.', 'Kotlin/JS می‌تواند در KMP به‌عنوان target استفاده شود.'],
        String.raw`fun main() {
    println("Kotlin/JS runs in browser and Node.js")
}`,
        String.raw`Kotlin/JS runs in browser and Node.js`,
        'اگر کد مشترک KMP دارید، targetهای JS را از ابتدا در ساختار در نظر بگیرید تا وابستگی‌های JVM در commonMain نشت نکنند.');

    add(616, 'Kotlin/JS Project Setup', 'برای راه‌اندازی پروژهٔ Kotlin/JS مستقل، پلاگین kotlin("js") را اعمال می‌کنید و در بلوک kotlin هدف js(IR) را با browser() یا nodejs() و binaries.executable() پیکربندی می‌کنید. Gradle سپس تسک‌های ساخت بستهٔ JS، اجرای dev server و تست را فراهم می‌کند. در پروژه‌های KMP همین کار با پلاگین multiplatform و target js انجام می‌شود.', 
        ['plugin kotlin("js") برای پروژه‌های مستقل JS است.', 'js(IR) compiler مدرن را فعال می‌کند.', 'browser() و nodejs() محیط اجرا را مشخص می‌کنند.', 'binaries.executable() خروجی اجرایی می‌سازد.'],
        String.raw`plugins {
    kotlin("js") version "2.1.0"
}

repositories {
    mavenCentral()
}

kotlin {
    js(IR) {
        browser()
        nodejs()
        binaries.executable()
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'برای پروژه‌های چندپلتفرمی که JS یکی از targetهاست، به‌جای پلاگین js مستقل از kotlin("multiplatform") استفاده کنید.');

    add(617, 'Kotlin/JS Browser Development', 'توسعهٔ مرورگر با Kotlin/JS شامل دسترسی به DOM و Web APIها، ساخت بسته با webpack و اجرای dev server با browserDevelopmentRun یا browserProductionRun است. می‌توان با kotlinx.browser.document و window به عناصر صفحه دسترسی داشت و با @JsExport توابع کاتلین را برای JavaScript بیرونی قابل فراخوانی کرد. حالت production کد را کوچک‌سازی و بهینه می‌کند.', 
        ['browser() هدف مرورگر را فعال می‌کند.', 'browserDevelopmentRun سرور توسعه را اجرا می‌کند.', 'kotlinx.browser دسترسی به DOM و window را ساده می‌کند.', 'browserProductionRun بستهٔ بهینه و کوچک‌تر می‌سازد.'],
        String.raw`// Browser-specific API usage:
// import kotlinx.browser.document
// val element = document.createElement("p")
// element.textContent = "Hello from Kotlin/JS"
// document.body?.appendChild(element)

fun main() {
    println("Browser bundle ready: ./gradlew browserDevelopmentRun")
}`,
        String.raw`Browser bundle ready: ./gradlew browserDevelopmentRun`,
        'برای دسترسی به DOM از wrapperهای امن و @JsExport استفاده کنید و منطق دامنه را از کد مرورگر جدا نگه دارید تا تست‌پذیر بماند.');

    add(618, 'Kotlin/JS Node.js Development', 'هدف Node.js در Kotlin/JS اجازه می‌دهد کد کاتلین را روی سرور یا اسکریپت‌های Node اجرا کنید. با nodejs() و binaries.executable() خروجی اجرایی JS ساخته می‌شود و با تسک nodeRun می‌توان آن را اجرا کرد. می‌توان از ماژول‌های npm با annotationهای @JsModule و @JsNonModule استفاده کرد و درخواست‌های network یا فایل را از APIهای Node انجام داد.', 
        ['nodejs() target اجرای Node.js را فعال می‌کند.', 'nodeRun برنامه را در Node اجرا می‌کند.', 'ماژول‌های npm با npm(...) و @JsModule وارد می‌شوند.', 'خروجی نهایی در build/dist/js قرار می‌گیرد.'],
        String.raw`fun main() {
    println("Run with: ./gradlew nodeRun")
    println("Bundle: build/dist/js/developmentExecutable")
}`,
        String.raw`Run with: ./gradlew nodeRun
Bundle: build/dist/js/developmentExecutable`,
        'ماژول‌های Node را پشت توابع کوچک کاتلین بپیچید تا منطق برنامه از APIهای بومی Node مستقل بماند.');

    add(619, 'JavaScript Interoperability', 'کاتلین/JS با کلیدواژهٔ external اعلان‌های JavaScript را معرفی می‌کند و می‌تواند توابع و متغیرهای جهانی را مستقیم صدا بزند. با @JsModule و @JsNonModule می‌توان ماژول‌های npm را import کرد و با @JsName نام JavaScript یک اعلان را تغییر داد. نوع‌های dynamic و external برای APIهای بدون تایپ مشخص کاربرد دارند، اما تا حد امکان باید تایپ‌های امن تعریف کرد.', 
        ['external اعلان‌های JS را بدون پیاده‌سازی کاتلین معرفی می‌کند.', '@JsModule ماژول npm را به اعلان external متصل می‌کند.', '@JsName نام JavaScript را تعیین می‌کند.', 'توابع سراسری مثل encodeURIComponent با external قابل استفاده‌اند.'],
        String.raw`external fun encodeURIComponent(value: String): String

fun main() {
    println(encodeURIComponent("hello world"))
    println(encodeURIComponent("Kotlin & JS"))
}`,
        String.raw`hello%20world
Kotlin%20%26%20JS`,
        'تعریف external را در یک فایل جداگانه و با نام امن نگه دارید تا تغییرات API جاوااسکریپت فقط در یک نقطه اصلاح شود.');

    add(620, 'Kotlin/Wasm', 'Kotlin/Wasm کد کاتلین را به WebAssembly کامپایل می‌کند تا با عملکرد نزدیک به بومی در مرورگرها و Node.js اجرا شود. target آن wasmJs نام دارد و می‌تواند با JavaScript interop کند. WebAssembly GC و پشتیبانی مرورگرها در حال پیشرفت است و Kotlin/Wasm برای برنامه‌های وب مدرن و Compose Multiplatform for Web استفاده می‌شود، هرچند برخی کتابخانه‌ها هنوز پشتیبانی کامل ندارند.', 
        ['Kotlin/Wasm به باینری WebAssembly کامپایل می‌شود.', 'target آن wasmJs است و در مرورگر یا Node.js اجرا می‌شود.', 'از JavaScript interop برای دسترسی به DOM و APIهای مرورگر استفاده می‌کند.', 'پشتیبانی کتابخانه‌ها در مقایسه با JVM محدودتر است.'],
        String.raw`fun main() {
    val values = listOf(2, 4, 6, 8)
    println("sum=" + values.sum())
    println("Hello from WebAssembly")
}`,
        String.raw`sum=20
Hello from WebAssembly`,
        'پیش از انتخاب Wasm برای تولید، پشتیبانی مرورگر هدف و کتابخانه‌های موردنیاز را بررسی کنید و اندازهٔ بسته را اندازه‌گیری نمایید.');

    add(621, 'Kotlin/Wasm Overview', 'WebAssembly یک فرمت دستورالعمل دودویی قابل حمل است که مرورگرها و محیط‌های Node آن را اجرا می‌کنند. Kotlin/Wasm با استفاده از WasmGC اشیاء کاتلین را روی heap مدیریت‌شدهٔ Wasm قرار می‌دهد و تعامل با JavaScript را از طریق import/export فراهم می‌کند. این بک‌اند برای UIهای وب سنگین و برنامه‌هایی که به startup و کارایی نزدیک به بومی نیاز دارند جذاب است.', 
        ['Wasm یک فرمت باینری قابل حمل و امن است.', 'Kotlin/Wasm از WasmGC برای اشیاء استفاده می‌کند.', 'ارتباط با JavaScript از طریق interop انجام می‌شود.', 'برای برنامه‌های وب مدرن و Compose Multiplatform مناسب است.'],
        String.raw`fun main() {
    val text = "Kotlin/Wasm"
    println(text.uppercase())
    println("Wasm overview ready")
}`,
        String.raw`KOTLIN/WASM
Wasm overview ready`,
        'Kotlin/Wasm در حال تکامل است؛ نسخهٔ Kotlin و کتابخانه‌ها را هماهنگ نگه دارید و تغییرات سازگاری را در CI بررسی کنید.');

    add(622, 'Kotlin/Wasm Project Setup', 'برای راه‌اندازی Kotlin/Wasm در Gradle معمولاً از پلاگین kotlin("multiplatform") استفاده می‌شود و target wasmJs با browser()، nodejs() و binaries.executable() پیکربندی می‌گردد. وابستگی‌های مخصوص Wasm در source set مربوط اضافه می‌شوند و برای UI وب می‌توان Compose Multiplatform را به پروژه افزود. Gradle تسک‌های ساخت و اجرای بستهٔ Wasm را فراهم می‌کند.', 
        ['wasmJs target در بلوک kotlin تعریف می‌شود.', 'browser() و nodejs() محیط‌های اجرا را مشخص می‌کنند.', 'binaries.executable() خروجی اجرایی می‌سازد.', 'برای Compose Multiplatform وابستگی compose اضافه می‌شود.'],
        String.raw`plugins {
    kotlin("multiplatform") version "2.1.0"
}

kotlin {
    wasmJs {
        browser()
        nodejs()
        binaries.executable()
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'اگر از کتابخانه‌ای استفاده می‌کنید که target wasmJs ندارد، آن را پشت انتزاع common پنهان کنید یا برای وب پیاده‌سازی جایگزین فراهم نمایید.');

    add(623, 'Kotlin/Native', 'Kotlin/Native کد کاتلین را به باینری‌های بومی بدون JVM کامپایل می‌کند و برای iOS، macOS، Linux، Windows و Android NDK استفاده می‌شود. این بک‌اند از LLVM بهره می‌برد، مدیریت حافظهٔ خودکار دارد و امکان تعامل با C، Objective-C و Swift را فراهم می‌کند. Kotlin/Native بخش اصلی KMP برای پلتفرم‌های موبایل و دسکتاپ بومی است.', 
        ['خروجی Kotlin/Native باینری بومی بدون نیاز به JVM است.', 'مدیریت حافظه به‌صورت خودکار با GC انجام می‌شود.', 'تعامل با C و Objective-C از طریق cinterop و platform libraryهاست.', 'هدف‌های Native در KMP با نام‌هایی مثل iosArm64 و linuxX64 تعریف می‌شوند.'],
        String.raw`fun main() {
    val values = (1..5).toList()
    println("Native sum=" + values.sum())
    println("Kotlin/Native binary ready")
}`,
        String.raw`Native sum=15
Kotlin/Native binary ready`,
        'کد Native قابل کامپایل روی میزبان مناسب را فراهم کنید؛ برای iOS به macOS و Xcode نیاز دارید و CI باید میزبان‌های لازم را داشته باشد.');

    add(624, 'Kotlin/Native Overview', 'Kotlin/Native با LLVM کد را به باینری‌های مستقل کامپایل می‌کند و runtime کاتلین شامل GC، coroutineها و پشتیبانی از استاندارد را در باینری قرار می‌دهد. خانواده‌های target شامل Apple (iOS، macOS، tvOS، watchOS)، Linux، Windows و Android Native هستند. Kotlin/Native می‌تواند کتابخانه‌های C، Objective-C و Swift را مصرف کند و برای KMP پایهٔ پلتفرم‌های بومی است.', 
        ['Kotlin/Native از LLVM برای تولید کد ماشین استفاده می‌کند.', 'runtime و GC بخشی از باینری نهایی هستند.', 'Apple targetها به macOS برای build نیاز دارند.', 'می‌توان کتابخانه‌های C و Objective-C را مصرف کرد.', 'Kotlin/Native ستون پلتفرم‌های بومی KMP است.'],
        String.raw`fun main() {
    val platform = "Kotlin/Native"
    println("Runtime: " + platform)
    println("Targets: iOS, macOS, Linux, Windows")
}`,
        String.raw`Runtime: Kotlin/Native
Targets: iOS, macOS, Linux, Windows`,
        'اندازهٔ باینری Native را در release اندازه‌گیری کنید و در صورت نیاز از split debug info و بهینه‌سازی‌های release استفاده نمایید.');

    add(625, 'Kotlin/Native Project Setup', 'در پروژهٔ KMP، هدف‌های Native را با توابعی مثل linuxX64()، mingwX64()، macosArm64()، iosArm64() و iosSimulatorArm64() در بلوک kotlin تعریف می‌کنید. برای هر target می‌توان binaries و executable تعریف کرد تا فایل اجرایی یا کتابخانه ساخته شود. کد مشترک در commonMain و کد هر پلتفرم در source set همان target قرار می‌گیرد.', 
        ['linuxX64، mingwX64 و macosArm64 هدف‌های Native هستند.', 'بلوک binaries نوع خروجی executable یا library را تعیین می‌کند.', 'کد مشترک در commonMain و کد پلتفرمی در source set مربوط است.', 'ساخت هر target به میزبان سازگار یا cross-compilation نیاز دارد.'],
        String.raw`plugins {
    kotlin("multiplatform") version "2.1.0"
}

kotlin {
    linuxX64 {
        binaries {
            executable()
        }
    }
    mingwX64 {
        binaries {
            executable()
        }
    }
    macosArm64 {
        binaries {
            executable()
        }
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'برای شروع فقط targetهایی را فعال کنید که واقعاً توسعه می‌دهید؛ هر target اضافه زمان build و پیچیدگی تست را افزایش می‌دهد.');

    add(626, 'Native Compilation', 'کامپایل Native در Gradle تسک‌هایی مثل linkDebugExecutableLinuxX64 یا linkReleaseExecutableMingwX64 می‌سازد که ابتدا کد را کامپایل و سپس با LLVM لینک می‌کنند. خروجی در build/bin/<target>/<buildType>Executable قرار می‌گیرد. برای پروژه‌های کوچک می‌توان از کامپایلر مستقل konanc نیز استفاده کرد، اما Gradle مدیریت وابستگی‌ها و cinterop را ساده‌تر می‌کند.', 
        ['تسک linkReleaseExecutable خروجی بهینهٔ release می‌سازد.', 'خروجی در build/bin/<target> قرار می‌گیرد.', 'konanc کامپایلر مستقل Kotlin/Native است.', 'کامپایل Native ممکن است زمان‌برتر از JVM باشد.'],
        String.raw`// Gradle tasks:
// ./gradlew linkDebugExecutableLinuxX64
// ./gradlew linkReleaseExecutableMacosArm64
//
// Standalone compiler:
// konanc Main.kt -o main

fun main() {
    println("Native binary compiled")
}`,
        String.raw`Native binary compiled`,
        'در CI خروجی‌های Native را برای هر target جداگانه بسازید و تست‌های بومی را روی همان محیط اجرا کنید.');

    add(627, 'Native Memory Management', 'Kotlin/Native از مدیریت حافظهٔ خودکار مبتنی بر GC tracing استفاده می‌کند؛ بنابراین نیازی به free دستی نیست و چرخه‌های ارجاع نیز جمع‌آوری می‌شوند. در مدل حافظهٔ جدید، اشیاء بین threadها قابل اشتراک‌اند و محدودیت‌های قدیمی freeze برداشته شده‌اند. با این حال باید از نگه داشتن ارجاع‌های طولانی‌عمر، نشتی listenerها و تخصیص زیاد در حلقه‌های داغ پرهیز کرد.', 
        ['مدیریت حافظه در Kotlin/Native خودکار است.', 'GC چرخه‌های ارجاع را نیز جمع‌آوری می‌کند.', 'اشیاء بین threadها قابل اشتراک‌اند.', 'نشتی منابع مثل listener و callback را دستی آزاد کنید.', 'در حلقه‌های حساس به کارایی از تخصیص بی‌مورد پرهیز نمایید.'],
        String.raw`class Node(val value: Int) {
    var next: Node? = null
}

fun main() {
    var head: Node? = Node(0)
    for (i in 1..1000) {
        val next = Node(i)
        next.next = head
        head = next
    }
    println("Created linked list")
}`,
        String.raw`Created linked list`,
        'برای تشخیص مصرف حافظه از profiler پلتفرم هدف استفاده کنید و بهینه‌سازی را بر اساس اندازه‌گیری انجام دهید، نه حدس.');

    add(628, 'C Interoperability', 'Kotlin/Native از طریق ابزار cinterop می‌تواند هدرهای C را به APIهای کاتلین تبدیل کند. با یک فایل .def مشخص می‌کنید کدام هدرها و flagها وارد شوند و Gradle در زمان build bindingها را تولید می‌کند. سپس کد کاتلین می‌تواند توابع، ساختارها و ثابت‌های C را مستقیم صدا بزند. این قابلیت برای پلتفرم‌هایی مثل Linux و Windows و کتابخانه‌های بومی C حیاتی است.', 
        ['.def فایل تنظیمات cinterop است.', 'Gradle در بلوک cinterops binding را تعریف می‌کند.', 'includeDirs مسیر هدرها را مشخص می‌کند.', 'کد کاتلین پس از cinterop می‌تواند APIهای C را import کند.', 'کتابخانهٔ C باید در زمان لینک در دسترس باشد.'],
        String.raw`kotlin {
    linuxX64 {
        compilations.getByName("main") {
            cinterops {
                val mylib by creating {
                    defFile(project.file("src/nativeInterop/cinterop/mylib.def"))
                    includeDirs("src/nativeInterop/cinterop")
                }
            }
        }
        binaries {
            executable()
        }
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'bindingهای cinterop را پشت توابع کوچک کاتلین بپیچید تا کد دامنه به جزئیات C گره نخورد و تست آن ساده بماند.');

    add(629, 'Objective-C Interoperability', 'روی هدف‌های Apple، Kotlin/Native به‌صورت داخلی با Objective-C و فریمورک‌های آن تعامل دارد. کتابخانه‌های platform مثل Foundation، UIKit و CoreLocation به‌صورت بسته‌های کاتلینی در دسترس‌اند و کد کاتلین می‌تواند کلاس‌های Objective-C را استفاده یا extend کند. annotationهایی مثل @ObjCAction و @ObjCOutlet برای اتصال به مکانیزم‌های Objective-C کاربرد دارند.', 
        ['روی Apple، فریمورک‌های Objective-C با import platform.* در دسترس‌اند.', 'کاتلین می‌تواند از کلاس‌های Objective-C ارث ببرد.', 'annotationهای ObjC برای اتصال action و outlet استفاده می‌شوند.', 'مدیریت حافظهٔ Objective-C ARC با GC کاتلین هماهنگ می‌شود.'],
        String.raw`// On Apple targets, Objective-C frameworks are available directly:
// import platform.Foundation.NSDate
// import platform.Foundation.NSLog
//
// NSLog("Hello from Kotlin/Native")

fun main() {
    println("Objective-C interop is available on Apple targets")
}`,
        String.raw`Objective-C interop is available on Apple targets`,
        'در کد مشترک از importهای platform.* استفاده نکنید؛ دسترسی به فریمورک‌های Apple را در source setهای iosMain یا macosMain نگه دارید.');

    add(630, 'Swift Interoperability', 'Kotlin/Native کد را به‌صورت framework یا کتابخانه در دسترس Swift قرار می‌دهد. کلاس‌های کاتلین به کلاس‌های Objective-C و سپس به Swift نگاشت می‌شوند، متدهای suspend به callback یا async Swift تبدیل می‌شوند و annotationهایی مثل @ObjCName و @HiddenFromObjC نام و نمای export را کنترل می‌کنند. در پروژه‌های جدید می‌توان از Swift export نیز استفاده کرد که مستقیم‌تر است و در حال تکامل می‌باشد.', 
        ['Kotlin/Native از طریق framework با Swift تعامل می‌کند.', 'کلاس‌های کاتلین در Swift به شکل کلاس‌های Objective-C دیده می‌شوند.', '@ObjCName نام export و @HiddenFromObjC مخفی کردن عضو را کنترل می‌کند.', 'توابع suspend به async Swift نگاشت می‌شوند.', 'Swift export مستقیم گزینهٔ جدیدتری است.'],
        String.raw`class GreetingService {
    fun greeting(name: String): String = "Hello, $name"
}

fun main() {
    println(GreetingService().greeting("Sara"))
    println("Exported to Swift as GreetingService")
}`,
        String.raw`Hello, Sara
Exported to Swift as GreetingService`,
        'API قابل export به Swift را ساده و بدون نوع‌های پیچیدهٔ کاتلینی نگه دارید و آن را در یک ماژول مشترک با تست مشخص قرار دهید.');

    add(631, 'Native Libraries', 'کتابخانه‌های Native می‌توانند استاتیک (.a) یا داینامیک (.so، .dylib، .dll) باشند یا به‌صورت framework در Apple ارائه شوند. در Gradle با linkerOpts مسیر و نام کتابخانه را به لینکر می‌دهید و در صورت نیاز هدرهای آن را با cinterop معرفی می‌کنید. توزیع کتابخانه باید شامل فایل‌های باینری مناسب هر target و معماری باشد و نسخه‌بندی قرارداد آن‌ها رعایت شود.', 
        ['linkerOpts مسیر و نام کتابخانهٔ بومی را به لینکر می‌دهد.', 'کتابخانهٔ استاتیک در باینری نهایی ادغام می‌شود.', 'کتابخانهٔ داینامیک باید در زمان اجرا در دسترس باشد.', 'frameworkهای Apple با linkerOpts یا export تعریف می‌شوند.', 'معماری و target کتابخانه باید با target کاتلین هماهنگ باشد.'],
        String.raw`kotlin {
    linuxX64 {
        binaries {
            executable {
                linkerOpts("-L/usr/local/lib", "-lmylib")
            }
        }
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'وابستگی‌های Native را برای هر target جداگانه مستند کنید و در CI موجود بودن کتابخانه و معماری درست را بررسی نمایید.');
})();
