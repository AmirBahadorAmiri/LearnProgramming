(function () {
    const add = kotlinGroup('Kotlin Build Tools and Dependencies');

    add(536, 'Kotlin Build Tools', 'ابزارهای build وظیفهٔ کامپایل کد، مدیریت وابستگی‌ها، اجرای تست و ساخت خروجی نهایی را بر عهده دارند. در اکوسیستم کاتلین Gradle رایج‌ترین ابزار است، اما Maven و Bazel نیز استفاده می‌شوند. IntelliJ IDEA و Android Studio نیز build را از طریق همین ابزارها مدیریت می‌کنند.', 
        ['Gradle انعطاف‌پذیرترین و رایج‌ترین ابزار build برای کاتلین است.', 'Maven با فایل pom.xml و چرخهٔ عمر ثابت کار می‌کند.', 'Bazel برای مخازن بزرگ چندزبانه مناسب است.', 'ابزار build وابستگی‌ها را دانلود، کامپایل را زمان‌بندی و خروجی را تولید می‌کند.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
}

repositories {
    mavenCentral()
}`,
        String.raw`BUILD SUCCESSFUL`,
        'برای پروژهٔ جدید Gradle با Kotlin DSL را انتخاب کنید؛ Maven را زمانی نگه دارید که سازمان از قبل بر آن استاندارد شده است.');

    add(537, 'Gradle', 'Gradle یک ابزار build مبتنی بر graph وظایف است که با اسکریپت‌های Kotlin DSL یا Groovy پیکربندی می‌شود. چرخهٔ عمر آن شامل initialization، configuration و execution است. دستورهایی مثل build، test، run و clean کارهای رایج را انجام می‌دهند و caching و build افزایشی سرعت را بالا می‌برد.', 
        ['Gradle از build.gradle.kts برای پیکربندی استفاده می‌کند.', 'تسک‌ها گراف وابستگی دارند و فقط کارهای لازم اجرا می‌شوند.', 'build شامل compile، test و ساخت artifact است.', 'Gradle Daemon و caching اجرای مکرر را سریع می‌کنند.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    application
}

application {
    mainClass.set("MainKt")
}

repositories {
    mavenCentral()
}`,
        String.raw`> Task :compileKotlin
> Task :run
> Task :build
BUILD SUCCESSFUL`,
        'از دستور ./gradlew به‌جای gradle سیستمی استفاده کنید تا نسخهٔ Gradle پروژه یکسان بماند.');

    add(538, 'Gradle Kotlin DSL', 'Gradle Kotlin DSL یعنی نوشتن اسکریپت‌های build با زبان کاتلین و پسوند .gradle.kts. این روش type safety، تکمیل خودکار در IDE و خطای زودتر در زمان پیکربندی را فراهم می‌کند. API آن با pluginها و افزونه‌ها به‌صورت توابع و propertyهای کاتلینی در دسترس است.', 
        ['نام فایل build.gradle.kts و settings.gradle.kts است.', 'کد اسکریپت با کاتلین نوع‌دار نوشته می‌شود و IDE پیشنهاد می‌دهد.', 'برای دسترسی به APIهای plugin ممکن است import لازم باشد.', 'Kotlin DSL نسبت به Groovy کمی کندتر پیکربندی می‌شود اما خطای کمتری دارد.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
}

kotlin {
    jvmToolchain(17)
}

tasks.test {
    useJUnitPlatform()
}`,
        String.raw`BUILD SUCCESSFUL`,
        'منطق پیکربندی پیچیده را در buildSrc یا convention plugin قرار دهید تا فایل‌های build ساده بمانند.');

    add(539, 'Kotlin Gradle Plugin', 'Kotlin Gradle Plugin که با kotlin("jvm") یا kotlin("multiplatform") اعمال می‌شود، کامپایل کاتلین، مدیریت source setها و اتصال به چرخهٔ عمر Gradle را فراهم می‌کند. این plugin تسک‌هایی مثل compileKotlin، compileTestKotlin و تست‌های کاتلین را اضافه می‌کند و تنظیم jvmToolchain را ممکن می‌سازد.', 
        ['kotlin("jvm") برای پروژه‌های JVM استفاده می‌شود.', 'kotlin("multiplatform") برای پروژه‌های چندپلتفرمی است.', 'jvmToolchain نسخهٔ JDK مورد استفاده را تعیین می‌کند.', 'plugin برای هر پلتفرم تسک‌های کامپایل مخصوص خود را می‌سازد.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
}

kotlin {
    jvmToolchain(17)
}

tasks.test {
    useJUnitPlatform()
}`,
        String.raw`> Task :compileKotlin
BUILD SUCCESSFUL`,
        'نسخهٔ Kotlin plugin را در یک مکان مثل libs.versions.toml متمرکز کنید تا در ماژول‌ها یکسان بماند.');

    add(540, 'Gradle Project Structure', 'ساختار استاندارد یک پروژهٔ Gradle کاتلین شامل settings.gradle.kts برای تعریف ریشه و ماژول‌ها، build.gradle.kts برای پیکربندی، پوشهٔ src/main/kotlin برای کد اصلی، src/test/kotlin برای تست‌ها و پوشهٔ gradle/wrapper برای Gradle Wrapper است. رعایت این ساختار باعث می‌شود ابزارها و IDE پروژه را به‌درستی بشناسند.', 
        ['settings.gradle.kts نام پروژه و include ماژول‌ها را مشخص می‌کند.', 'build.gradle.kts پیکربندی build ریشه یا هر ماژول است.', 'کد اصلی در src/main/kotlin و تست در src/test/kotlin قرار می‌گیرد.', 'پوشهٔ build خروجی‌های تولیدشده است و نباید commit شود.'],
        String.raw`// Project layout:
// settings.gradle.kts
// build.gradle.kts
// src/main/kotlin/com/example/Main.kt
// src/test/kotlin/com/example/MainTest.kt

fun main() {
    println("Main source set: src/main/kotlin")
}`,
        String.raw`Main source set: src/main/kotlin`,
        'پوشهٔ build و فایل‌های IDE را در .gitignore قرار دهید و Gradle Wrapper را حتماً در مخزن نگه دارید.');

    add(541, 'Build Scripts', 'اسکریپت‌های build فایل‌هایی هستند که Gradle هنگام پیکربندی پروژه اجرا می‌کند. settings.gradle.kts ساختار پروژه و مخازن plugin را تعریف می‌کند و build.gradle.kts پلاگین‌ها، نسخه، وابستگی‌ها و تسک‌ها را پیکربندی می‌کند. اسکریپت‌ها باید کوتاه و قابل خواندن باشند و منطق پیچیده به plugin یا buildSrc منتقل شود.', 
        ['settings.gradle.kts قبل از فایل‌های build ماژول‌ها ارزیابی می‌شود.', 'build.gradle.kts برای هر پروژه یا ماژول وجود دارد.', 'اسکریپت build کد کاتلین است و در زمان configuration اجرا می‌شود.', 'منطق مشترک را در convention plugin قرار دهید.'],
        String.raw`// settings.gradle.kts
rootProject.name = "demo-app"

// build.gradle.kts
plugins {
    kotlin("jvm") version "2.1.0"
}

group = "com.example"
version = "1.0.0"

repositories {
    mavenCentral()
}`,
        String.raw`BUILD SUCCESSFUL`,
        'از قرار دادن منطق طولانی یا دسترسی شبکه‌ای در فاز configuration پرهیز کنید تا build سریع و قابل پیش‌بینی بماند.');

    add(542, 'Build Configuration', 'پیکربندی build شامل تعیین نسخهٔ Kotlin، نسخهٔ JDK، گزینه‌های کامپایلر، تنظیمات تست و متغیرهای محیطی است. در Gradle Kotlin DSL این کار با بلوک‌های kotlin، tasks.test و application یا pluginهای مربوط انجام می‌شود. مقادیر قابل تغییر را در gradle.properties یا version catalog متمرکز کنید.', 
        ['jvmToolchain نسخهٔ JDK کامپایل و اجرا را هماهنگ می‌کند.', 'compilerOptions تنظیمات کامپایلر کاتلین را کنترل می‌کند.', 'application mainClass را برای اجرا مشخص می‌کند.', 'gradle.properties برای flagها و نسخه‌ها مناسب است.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    application
}

kotlin {
    jvmToolchain(17)
}

application {
    mainClass.set("com.example.MainKt")
}

tasks.test {
    maxHeapSize = "1g"
    useJUnitPlatform()
}`,
        String.raw`BUILD SUCCESSFUL`,
        'پیکربندی مشترک چند ماژول را در buildSrc یا convention plugin قرار دهید تا تکرار و ناهماهنگی کم شود.');

    add(543, 'Dependency Management', 'مدیریت وابستگی در Gradle با configurationها انجام می‌شود: implementation برای وابستگی داخلی، api برای کتابخانه‌هایی که نوع‌هایشان در API ما ظاهر می‌شود، compileOnly برای وابستگی فقط زمان کامپایل، runtimeOnly برای زمان اجرا و testImplementation برای تست. انتخاب درست configuration از نشت وابستگی و مشکلات build جلوگیری می‌کند.', 
        ['implementation وابستگی را در زمان کامپایل و اجرا در دسترس کد خودمان قرار می‌دهد.', 'api وابستگی را برای مصرف‌کنندگان کتابخانه نیز expose می‌کند.', 'testImplementation فقط برای source set تست است.', 'نسخه‌ها را با version catalog یا BOM مدیریت کنید.'],
        String.raw`dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3")

    testImplementation(kotlin("test"))
    testImplementation("org.jetbrains.kotlinx:kotlinx-coroutines-test:1.9.0")
}`,
        String.raw`BUILD SUCCESSFUL`,
        'تا جای ممکن از implementation استفاده کنید و فقط نوع‌هایی را که بخشی از API عمومی‌اند با api expose نمایید.');

    add(544, 'Repositories', 'مخازن یا repositories مشخص می‌کنند Gradle وابستگی‌ها و pluginها را از کجا دانلود کند. mavenCentral و google رایج‌ترین مخازن‌اند و می‌توان مخزن Maven خصوصی یا JitPack را با maven و آدرس آن اضافه کرد. ترتیب مخازن و استفاده از تنظیمات امن (مثل اعتبارنامه‌های محیطی) اهمیت دارد.', 
        ['mavenCentral مخزن اصلی کتابخانه‌های JVM و کاتلین است.', 'google برای کتابخانه‌های Android و Jetpack لازم است.', 'maven { url = uri(...) } مخزن سفارشی اضافه می‌کند.', 'اعتبارنامه‌ها را در متغیر محیطی یا فایل امن نگه دارید، نه در کد.'],
        String.raw`repositories {
    google()
    mavenCentral()
    maven {
        url = uri("https://jitpack.io")
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'ترتیب مخازن را از عمومی به خصوصی تنظیم کنید و برای وابستگی‌های حساس، مخزن داخلی و بررسی یکپارچگی داشته باشید.');

    add(545, 'Plugins', 'Pluginها قابلیت‌های build را به Gradle اضافه می‌کنند؛ مثل Kotlin JVM، application، serialization، KSP و Android. با بلوک plugins می‌توان pluginهای هسته Gradle و pluginهای خارجی را همراه نسخه اعمال کرد. هر plugin معمولاً تسک‌ها، configurationها و DSL مخصوص خود را اضافه می‌کند.', 
        ['بلوک plugins در بالای build.gradle.kts قرار می‌گیرد.', 'kotlin("jvm") قابلیت کامپایل کاتلین روی JVM را اضافه می‌کند.', 'application اجرای برنامه و توزیع آن را ساده می‌کند.', 'نسخهٔ pluginهای خارجی باید صریح مشخص شود.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    kotlin("plugin.serialization") version "2.1.0"
    application
}

application {
    mainClass.set("MainKt")
}`,
        String.raw`BUILD SUCCESSFUL`,
        'pluginهای غیرضروری را اضافه نکنید؛ هر plugin زمان پیکربندی و گاهی وابستگی اضافه به build تحمیل می‌کند.');

    add(546, 'Build Tasks', 'تسک‌ها واحدهای کار در Gradle هستند؛ مثل compileKotlin، test، jar، run و build. می‌توان تسک سفارشی با tasks.register ساخت که به‌صورت تنبل ثبت می‌شود و فقط هنگام نیاز پیکربندی می‌گردد. تسک‌ها می‌توانند به تسک‌های دیگر وابسته باشند و Gradle ترتیب اجرا را مدیریت می‌کند.', 
        ['tasks.register تسک جدید را به‌صورت تنبل ثبت می‌کند.', 'doLast کار اصلی تسک را تعریف می‌کند.', 'dependsOn وابستگی تسک‌ها را مشخص می‌کند.', 'gradlew tasks فهرست تسک‌های موجود را نشان می‌دهد.'],
        String.raw`tasks.register("hello") {
    doLast {
        println("Hello from custom task")
    }
}

tasks.register("greet") {
    dependsOn("hello")
    doLast {
        println("Greeting complete")
    }
}`,
        String.raw`> Task :hello
Hello from custom task
> Task :greet
Greeting complete
BUILD SUCCESSFUL`,
        'برای تسک‌های سفارشی از tasks.register استفاده کنید نه tasks.create تا پیکربندی بی‌مورد انجام نشود.');

    add(547, 'Build Variants', 'Variant یا نوع build ترکیبی از تنظیمات مثل debug/release یا flavorهای محصول است که خروجی متفاوتی تولید می‌کند. در Android این مفهوم با buildTypes و productFlavors پیاده می‌شود و در پروژه‌های JVM یا Multiplatform می‌توان با propertyها و source setهای جداگانه variant ساخت. هدف تولید خروجی مناسب برای هر محیط بدون تغییر کد است.', 
        ['هر variant مجموعه‌ای از تنظیمات build و source setهاست.', 'debug برای توسعه و release برای انتشار بهینه می‌شود.', 'flavorها ابعاد محصول مثل free/paid را تعریف می‌کنند.', 'مقادیر variant را از طریق BuildConfig یا منابع تزریق کنید.'],
        String.raw`val buildType = providers.gradleProperty("buildType").orElse("debug")

tasks.register("showVariant") {
    doLast {
        println("Build variant: " + buildType.get())
    }
}`,
        String.raw`> Task :showVariant
Build variant: debug
BUILD SUCCESSFUL`,
        'تنظیمات مختص variant را در کد پراکنده نکنید؛ آن‌ها را در source set یا configuration همان variant نگه دارید.');

    add(548, 'Multi-Module Projects', 'پروژهٔ چندماژولی کد را به زیرپروژه‌های مستقل مثل app، core و data تقسیم می‌کند. فایل settings.gradle.kts ماژول‌ها را با include معرفی می‌کند و هر ماژول build.gradle.kts و source setهای خود را دارد. مزیت آن مرزهای روشن، build موازی و امکان استفادهٔ مجدد است، اما پیکربندی و مدیریت وابستگی بیشتری می‌خواهد.', 
        ['settings.gradle.kts ماژول‌ها را با include ثبت می‌کند.', 'هر ماژول می‌تواند به ماژول دیگر با project(":name") وابسته شود.', 'ماژول‌ها نباید وابستگی چرخه‌ای داشته باشند.', 'convention pluginها پیکربندی مشترک را ساده می‌کنند.'],
        String.raw`// settings.gradle.kts
include(":app", ":core", ":data")

// app/build.gradle.kts
dependencies {
    implementation(project(":core"))
    implementation(project(":data"))
}`,
        String.raw`> Task :app:build
BUILD SUCCESSFUL`,
        'تعداد ماژول‌ها را متناسب با اندازهٔ تیم و مرزهای دامنه انتخاب کنید؛ ماژول‌های ریز بیش از حد هزینهٔ پیکربندی دارند.');

    add(549, 'Gradle Wrapper', 'Gradle Wrapper مجموعه‌ای از فایل‌های gradlew، gradlew.bat و پوشهٔ gradle/wrapper است که نسخهٔ مشخصی از Gradle را دانلود و اجرا می‌کند. با commit کردن wrapper در مخزن، همهٔ اعضای تیم و CI از نسخهٔ یکسان استفاده می‌کنند و نیازی به نصب دستی Gradle نیست.', 
        ['gradlew روی یونیکس/لینوکس و gradlew.bat روی ویندوز اجرا می‌شود.', 'distributionUrl در gradle-wrapper.properties نسخه را تعیین می‌کند.', 'دستور ./gradlew wrapper --gradle-version نسخه را به‌روز می‌کند.', 'پوشهٔ gradle/wrapper و فایل‌های gradlew باید در مخزن باشند.'],
        String.raw`// gradle/wrapper/gradle-wrapper.properties contains:
// distributionUrl=https\://services.gradle.org/distributions/gradle-8.10.2-bin.zip
//
// Run the wrapper:
// ./gradlew build

fun main() {
    println("Use ./gradlew build for reproducible builds")
}`,
        String.raw`Use ./gradlew build for reproducible builds`,
        'برای ارتقای Gradle، فقط فایل wrapper را تغییر دهید و تغییر را همراه پروژه تست کنید؛ نسخهٔ wrapper را در مستندات پروژه ذکر کنید.');

    add(550, 'Maven', 'Maven ابزار build دیگری برای JVM است که با فایل pom.xml کار می‌کند و چرخهٔ عمر ثابت validate، compile، test، package، verify و install دارد. Kotlin با پلاگین kotlin-maven-plugin در Maven پشتیبانی می‌شود. Maven پیکربندی ساده‌تر و استانداردتری دارد، اما در برابر Gradle انعطاف کمتری نشان می‌دهد.', 
        ['پیکربندی Maven در pom.xml نوشته می‌شود.', 'وابستگی‌ها با groupId، artifactId و version مشخص می‌شوند.', 'پلاگین kotlin-maven-plugin کامپایل کاتلین را انجام می‌دهد.', 'دستور mvn test یا mvn package چرخهٔ عمر را اجرا می‌کند.'],
        String.raw`// pom.xml (simplified):
// <dependency>
//   <groupId>org.jetbrains.kotlin</groupId>
//   <artifactId>kotlin-stdlib</artifactId>
//   <version>2.1.0</version>
// </dependency>
// Run with: mvn test

fun main() {
    println("Maven uses pom.xml; Gradle uses build.gradle.kts")
}`,
        String.raw`Maven uses pom.xml; Gradle uses build.gradle.kts`,
        'اگر پروژه از قبل Maven است و نیاز خاصی به Kotlin DSL در build ندارید، مهاجرت به Gradle را با دقت و بر اساس نیاز واقعی انجام دهید.');

    add(551, 'Kotlin Compiler', 'کامپایلر کاتلین یا kotlinc کد کاتلین را به بایت‌کد JVM، جاوااسکریپت، WebAssembly یا باینری Native کامپایل می‌کند. در JVM خروجی فایل‌های .class هستند که در jar بسته‌بندی می‌شوند. Gradle معمولاً کامپایلر را مدیریت می‌کند، اما برای اجرای اسکریپت یا بررسی نسخه می‌توان kotlinc را مستقیم اجرا کرد.', 
        ['kotlinc فایل‌های .kt را کامپایل می‌کند.', 'با -include-runtime می‌توان jar اجرایی ساخت.', 'kotlinc -version نسخهٔ کامپایلر را نشان می‌دهد.', 'در پروژه‌های واقعی نسخهٔ کامپایلر را از طریق plugin کنترل کنید.'],
        String.raw`// Save as Hello.kt
fun main() {
    println("Hello compiler")
}

// Compile:
// kotlinc Hello.kt -include-runtime -d hello.jar
// Run:
// java -jar hello.jar`,
        String.raw`Hello compiler`,
        'برای اسکریپت‌های کوچک می‌توانید از kotlinc -script یا kotlin استفاده کنید، اما پروژه‌های واقعی به build tool نیاز دارند.');

    add(552, 'Compiler Options', 'گزینه‌های کامپایلر رفتار کامپایل کاتلین را کنترل می‌کنند: نسخهٔ JVM target، سطح زبان، فعال کردن استثنای هشدارها به‌عنوان خطا، opt-in برای APIهای آزمایشی و پرچم‌های آزمایشی. در Gradle این گزینه‌ها در بلوک compilerOptions تنظیم می‌شوند تا در همهٔ ماژول‌ها یکدست باشند.', 
        ['jvmTarget نسخهٔ بایت‌کد JVM را تعیین می‌کند.', 'allWarningsAsErrors هشدارها را به خطای build تبدیل می‌کند.', '-Xjsr305=strict بررسی nullability جاوا را سخت‌گیرانه‌تر می‌کند.', 'برای APIهای آزمایشی از optIn یا @OptIn استفاده کنید.'],
        String.raw`import org.jetbrains.kotlin.gradle.dsl.JvmTarget

kotlin {
    compilerOptions {
        jvmTarget.set(JvmTarget.JVM_17)
        allWarningsAsErrors.set(true)
        freeCompilerArgs.add("-Xjsr305=strict")
    }
}`,
        String.raw`BUILD SUCCESSFUL`,
        'پرچم‌های آزمایشی را مستند کنید و در ارتقای نسخهٔ Kotlin آن‌ها را دوباره بررسی نمایید.');

    add(553, 'Compiler Plugins', 'Compiler pluginها به کامپایلر کاتلین قابلیت‌های اضافی در سطح نوع و کد اضافه می‌کنند؛ مثل تولید serializer برای kotlinx.serialization، باز کردن کلاس‌ها با all-open، تولید سازندهٔ بدون آرگومان با no-arg و پردازش annotation با KAPT یا KSP. این pluginها با plugin Gradle متناظر فعال می‌شوند.', 
        ['plugin.serialization کد سریال‌سازی را برای @Serializable تولید می‌کند.', 'all-open کلاس‌های annotated را برای proxyها باز می‌کند.', 'no-arg سازندهٔ بدون پارامتر اضافه می‌کند.', 'KSP جایگزین سریع‌تر KAPT برای پردازش annotation است.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    kotlin("plugin.serialization") version "2.1.0"
    kotlin("plugin.spring") version "2.1.0"
    kotlin("plugin.jpa") version "2.1.0"
}`,
        String.raw`BUILD SUCCESSFUL`,
        'هر compiler plugin را فقط زمانی فعال کنید که واقعاً از قابلیت آن استفاده می‌کنید؛ pluginهای اضافه زمان کامپایل را زیاد می‌کنند.');

    add(554, 'Kotlin Symbol Processing', 'Kotlin Symbol Processing یا KSP یک API برای نوشتن processorهای annotation در کاتلین است. KSP به‌جای تولید کد جاوا و اجرای Kotlin compiler داخلی مانند KAPT، از مدل نمادین کاتلین استفاده می‌کند و سریع‌تر و سازگارتر با Kotlin است. کتابخانه‌هایی مثل Room، Moshi و Hilt از KSP پشتیبانی می‌کنند.', 
        ['KSP روی مدل نمادین Kotlin کار می‌کند نه روی Java stubs.', 'سرعت build نسبت به KAPT بیشتر است.', 'processorها با annotationها کد جدید تولید می‌کنند.', 'نسخهٔ KSP باید با نسخهٔ Kotlin هماهنگ باشد.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    id("com.google.devtools.ksp") version "2.1.0-1.0.29"
}

dependencies {
    implementation("com.google.devtools.ksp:symbol-processing-api:2.1.0-1.0.29")
}`,
        String.raw`BUILD SUCCESSFUL`,
        'پیش از مهاجرت از KAPT به KSP، پشتیبانی processorهای مورد استفاده را بررسی کنید و سپس KAPT را حذف نمایید.');

    add(555, 'KSP', 'KSP در Gradle با plugin com.google.devtools.ksp و configuration ksp فعال می‌شود. processor با پیاده‌سازی SymbolProcessorProvider و SymbolProcessor ساخته می‌شود، با resolver نمادهای annotated را پیدا می‌کند و با codeGenerator فایل‌های کاتلین یا جاوا تولید می‌کند. خروجی KSP در source set تولیدی قرار می‌گیرد و در کامپایل استفاده می‌شود.', 
        ['وابستگی processor با ksp(...) اضافه می‌شود.', 'SymbolProcessorProvider سازندهٔ processor را فراهم می‌کند.', 'resolver.getSymbolsWithAnnotation نمادها را پیدا می‌کند.', 'خروجی codeGenerator در build/generated/ksp قرار می‌گیرد.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    id("com.google.devtools.ksp") version "2.1.0-1.0.29"
}

dependencies {
    implementation("com.google.devtools.ksp:symbol-processing-api:2.1.0-1.0.29")
    ksp(project(":processor"))
}`,
        String.raw`> Task :kspKotlin
BUILD SUCCESSFUL`,
        'برای دیباگ KSP خروجی پوشهٔ build/generated/ksp را بررسی کنید و در صورت خطا پیام processor را کامل بخوانید.');

    add(556, 'Kotlin Serialization', 'کاتلین سریالایزیشن مکانیزم رسمی تبدیل اشیاء به داده (serialize) و بازگردانی داده به شیء (deserialize) است. با annotation @Serializable و plugin کامپایلر، کد serializer تولید می‌شود و کتابخانهٔ kotlinx.serialization قالب‌هایی مثل JSON را فراهم می‌کند. این روش type-safe، multiplatform و بدون reflection است.', 
        ['@Serializable روی کلاس داده یا کلاس معمولی قرار می‌گیرد.', 'plugin.serialization برای تولید serializer در build لازم است.', 'Json.encodeToString و decodeFromString تبدیل را انجام می‌دهند.', 'کتابخانهٔ kotlinx-serialization-json باید در dependency باشد.'],
        String.raw`import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.json.Json

@Serializable
data class User(val id: Int, val name: String)

fun main() {
    val user = User(1, "Sara")
    val text = Json.encodeToString(user)
    println(text)
    val decoded = Json.decodeFromString<User>(text)
    println(decoded.name)
}`,
        String.raw`{"id":1,"name":"Sara"}
Sara`,
        'برای APIهای عمومی که ممکن است فیلد جدید اضافه کنند، ignoreUnknownKeys را در Json فعال کنید و سازگاری داده را تست نمایید.');

    add(557, 'kotlinx.serialization', 'کتابخانهٔ kotlinx.serialization مجموعه‌ای از ماژول‌هاست: core برای قراردادها و serializerها، json برای قالب JSON، cbor، protobuf و properties برای قالب‌های دیگر. این کتابخانه در Kotlin Multiplatform کار می‌کند و به plugin کامپایلر نیاز دارد. نسخهٔ کتابخانه و plugin باید با نسخهٔ Kotlin پروژه سازگار باشد.', 
        ['kotlinx-serialization-core پایهٔ سریالایزیشن است.', 'kotlinx-serialization-json پشتیبانی JSON را اضافه می‌کند.', 'قالب‌های CBOR و ProtoBuf ماژول‌های جداگانه دارند.', 'plugin.serialization باید با نسخهٔ Kotlin هماهنگ باشد.'],
        String.raw`plugins {
    kotlin("jvm") version "2.1.0"
    kotlin("plugin.serialization") version "2.1.0"
}

dependencies {
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3")
}`,
        String.raw`BUILD SUCCESSFUL`,
        'فقط ماژول قالب موردنیاز را اضافه کنید و نسخهٔ کتابخانه را با version catalog مدیریت نمایید.');

    add(558, 'Serialization Formats', 'کتابخانهٔ kotlinx.serialization از چند قالب پشتیبانی می‌کند: JSON برای خوانایی انسانی و APIها، CBOR برای باینری فشرده، ProtoBuf برای سازگاری با قراردادهای Protocol Buffers و Properties برای فایل‌های کلید-مقدار. انتخاب قالب به نیاز به خوانایی، اندازه، سازگاری و ابزارهای طرف مقابل بستگی دارد.', 
        ['JSON متنی، خوانا و رایج‌ترین قالب است.', 'CBOR باینری و سبک‌تر از JSON است.', 'ProtoBuf برای ارتباط بین سرویس‌ها با schema مشخص مناسب است.', 'Properties برای تنظیمات سادهٔ کلید-مقدار است.'],
        String.raw`import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.json.Json

@Serializable
data class Point(val x: Int, val y: Int)

fun main() {
    val json = Json.encodeToString(Point(3, 4))
    println(json)
    println(Json.decodeFromString<Point>(json))
}`,
        String.raw`{"x":3,"y":4}
Point(x=3, y=4)`,
        'قالب را بر اساس نیاز واقعی انتخاب کنید؛ برای دیباگ و APIهای عمومی JSON و برای انتقال باینری فشرده CBOR یا ProtoBuf بهتر است.');

    add(559, 'JSON Serialization', 'کلاس Json در kotlinx.serialization تنظیمات زیادی برای کنترل تبدیل دارد: prettyPrint برای خروجی خوانا، ignoreUnknownKeys برای نادیده گرفتن فیلدهای ناشناخته، encodeDefaults برای نوشتن مقادیر پیش‌فرض، explicitNulls برای nullها و isLenient برای پردازش آزادتر. برای هر کاربرد می‌توان یک نمونهٔ Json با تنظیمات مناسب ساخت.', 
        ['Json { ... } نمونهٔ پیکربندی‌شده می‌سازد.', 'ignoreUnknownKeys هنگام خواندن پاسخ‌های دارای فیلد اضافه لازم است.', 'encodeDefaults مقدارهای پیش‌فرض را نیز می‌نویسد.', 'prettyPrint خروجی را برای خواندن انسان زیباتر می‌کند.'],
        String.raw`import kotlinx.serialization.Serializable
import kotlinx.serialization.encodeToString
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.json.Json

@Serializable
data class Config(val name: String, val port: Int = 8080)

fun main() {
    val encoder = Json { encodeDefaults = true }
    val text = encoder.encodeToString(Config("api"))
    println(text)

    val decoder = Json { ignoreUnknownKeys = true }
    val parsed = decoder.decodeFromString<Config>("""{"name":"web","port":9090,"extra":true}""")
    println(parsed.port)
}`,
        String.raw`{"name":"api","port":8080}
9090`,
        'تنظیمات Json را در یک مکان متمرکز تعریف کنید تا رفتار API در همهٔ بخش‌های برنامه یکسان باشد.');

    add(560, 'Custom Serializers', 'گاهی نوعی مثل تاریخ، رنگ یا شناسه نیاز به قالب سریال‌سازی خاص دارد. با پیاده‌سازی KSerializer یا استفاده از تبدیل‌کنندهٔ ساده می‌توان serializer سفارشی ساخت و با @Serializable(with = ...) روی ویژگی یا کلاس اعمال کرد. این کار قالب خروجی را کنترل می‌کند بدون آنکه منطق در همه‌جا تکرار شود.', 
        ['KSerializer دو متد serialize و deserialize دارد.', 'descriptor نوع داده را توصیف می‌کند.', '@Serializable(with = ...) serializer سفارشی را اعمال می‌کند.', 'برای نوع‌های ساده می‌توان از PrimitiveSerialDescriptor استفاده کرد.'],
        String.raw`import kotlinx.serialization.*
import kotlinx.serialization.descriptors.*
import kotlinx.serialization.json.*

data class Date(val iso: String)

object DateSerializer : KSerializer<Date> {
    override val descriptor: SerialDescriptor =
        PrimitiveSerialDescriptor("Date", PrimitiveKind.STRING)

    override fun serialize(encoder: Encoder, value: Date) {
        encoder.encodeString(value.iso)
    }

    override fun deserialize(decoder: Decoder): Date {
        return Date(decoder.decodeString())
    }
}

@Serializable
data class Event(
    val name: String,
    @Serializable(with = DateSerializer::class) val date: Date
)

fun main() {
    val event = Event("Launch", Date("2024-03-15"))
    val text = Json.encodeToString(event)
    println(text)
    val decoded = Json.decodeFromString<Event>(text)
    println(decoded.date.iso)
}`,
        String.raw`{"name":"Launch","date":"2024-03-15"}
2024-03-15`,
        'serializer سفارشی را برای قالب‌های تکرارشونده و مدل‌های دامنه‌ای به کار ببرید و اعتبارسنجی مقدار را در deserialize انجام دهید.');
})();
