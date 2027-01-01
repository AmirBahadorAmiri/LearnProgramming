(function () {
    const add = kotlinGroup("46. Kotlin Multiplatform");

    add(961,
        "Introduction to Kotlin Multiplatform",
        "این درس به موضوع «Introduction to Kotlin Multiplatform» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Introduction to Kotlin Multiplatform: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Kotlin Multiplatform: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "fun main() {\n    val targets = listOf(\"android\", \"ios\", \"jvm\", \"js\", \"wasmJs\")\n    println(\"هدف‌های پشتیبانی‌شده: ${targets.joinToString(\", \")}\")\n}\n// Kotlin lesson 961: Introduction to Kotlin Multiplatform",
        "خروجی نمونه:\nهدف‌های پشتیبانی‌شده: android, ios, jvm, js, wasmJs\nنکته: خروجی نمونهٔ درس «Introduction to Kotlin Multiplatform» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(962,
        "KMP Architecture",
        "این درس به موضوع «KMP Architecture» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["KMP Architecture: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "KMP Architecture: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "fun main() {\n    val layers = listOf(\"commonMain\", \"platform source set\", \"platform app\")\n    layers.forEach { println(it) }\n}\n// Kotlin lesson 962: KMP Architecture",
        "خروجی نمونه:\ncommonMain\nplatform source set\nplatform app\nنکته: خروجی نمونهٔ درس «KMP Architecture» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(963,
        "Kotlin Multiplatform Project Structure",
        "این درس به موضوع «Kotlin Multiplatform Project Structure» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Kotlin Multiplatform Project Structure: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Multiplatform Project Structure: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// Project layout:\n// shared/\n//   src/commonMain/kotlin/...\n//   src/commonTest/kotlin/...\n//   src/androidMain/kotlin/...\n//   src/jvmMain/kotlin/...\n//   src/iosMain/kotlin/...\n// composeApp/ (optional shared UI)\n// iosApp/ (Xcode project)\n\nfun main() {\n    println(\"Shared module: commonMain + platform source sets\")\n}\n// Kotlin lesson 963: Kotlin Multiplatform Project Structure",
        "Shared module: commonMain + platform source sets\nنکته: مثال درس «Kotlin Multiplatform Project Structure» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(964,
        "Shared Code",
        "این درس به موضوع «Shared Code» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Shared Code: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Shared Code: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "fun normalizeName(name: String): String = name.trim().replaceFirstChar { it.uppercase() }\n\nfun main() {\n    println(normalizeName(\"  sara \"))\n}\n// Kotlin lesson 964: Shared Code",
        "خروجی نمونه:\nSara\nنکته: خروجی نمونهٔ درس «Shared Code» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(965,
        "Common Source Sets",
        "این درس به موضوع «Common Source Sets» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Common Source Sets: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Common Source Sets: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// commonMain کد مشترک همهٔ پلتفرم‌ها را دارد\n// commonTest تست‌های مشترک را نگه می‌دارد\necho \"source set مشترک\"\n# Kotlin lesson 965: Common Source Sets",
        "خروجی نمونه:\nsource set مشترک\nنکته: خروجی نمونهٔ درس «Common Source Sets» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "bash");

    add(966,
        "Platform-Specific Source Sets",
        "این درس به موضوع «Platform-Specific Source Sets» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Platform-Specific Source Sets: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Platform-Specific Source Sets: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// androidMain → API اندروید\n// iosMain → API iOS\n// jvmMain → API JVM\necho \"هر پلتفرم source set جداگانه دارد\"\n# Kotlin lesson 966: Platform-Specific Source Sets",
        "خروجی نمونه:\nهر پلتفرم source set جداگانه دارد\nنکته: خروجی نمونهٔ درس «Platform-Specific Source Sets» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "bash");

    add(967,
        "commonMain",
        "این درس به موضوع «commonMain» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["commonMain: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "commonMain: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// فایل در shared/src/commonMain/kotlin/Greeting.kt\nfun greeting(): String = \"سلام از کد مشترک\"\n\nfun main() {\n    println(greeting())\n}\n// Kotlin lesson 967: commonMain",
        "خروجی نمونه:\nسلام از کد مشترک\nنکته: خروجی نمونهٔ درس «commonMain» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(968,
        "commonTest",
        "این درس به موضوع «commonTest» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["commonTest: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "commonTest: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "import kotlin.test.assertEquals\n\nfun sum(a: Int, b: Int) = a + b\n\nfun main() {\n    assertEquals(5, sum(2, 3))\n    println(\"تست مشترک موفق بود\")\n}\n// Kotlin lesson 968: commonTest",
        "خروجی نمونه:\nتست مشترک موفق بود\nنکته: خروجی نمونهٔ درس «commonTest» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(969,
        "androidMain",
        "این درس به موضوع «androidMain» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["androidMain: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "androidMain: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// فایل در shared/src/androidMain/kotlin/Platform.android.kt\nfun platformName(): String = \"Android ${android.os.Build.VERSION.SDK_INT}\"\n\nfun main() {\n    println(\"کد اختصاصی Android\")\n}\n// Kotlin lesson 969: androidMain",
        "خروجی نمونه:\nکد اختصاصی Android\nنکته: این فایل در source set اندروید قرار می‌گیرد.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(970,
        "iosMain",
        "این درس به موضوع «iosMain» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["iosMain: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "iosMain: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// فایل در shared/src/iosMain/kotlin/Platform.ios.kt\nfun platformName(): String = \"iOS\"\n\nfun main() {\n    println(platformName())\n}\n// Kotlin lesson 970: iosMain",
        "خروجی نمونه:\niOS\nنکته: خروجی نمونهٔ درس «iosMain» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(971,
        "jvmMain",
        "این درس به موضوع «jvmMain» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["jvmMain: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "jvmMain: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// فایل در shared/src/jvmMain/kotlin/Platform.jvm.kt\nfun platformName(): String = \"JVM ${System.getProperty(\"java.version\")}\"\n\nfun main() {\n    println(\"کد اختصاصی JVM\")\n}\n// Kotlin lesson 971: jvmMain",
        "خروجی نمونه:\nکد اختصاصی JVM\nنکته: خروجی نمونهٔ درس «jvmMain» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(972,
        "jsMain",
        "این درس به موضوع «jsMain» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["jsMain: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "jsMain: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// فایل در shared/src/jsMain/kotlin/Platform.js.kt\nfun platformName(): String = \"JavaScript\"\n\nfun main() {\n    println(platformName())\n}\n// Kotlin lesson 972: jsMain",
        "خروجی نمونه:\nJavaScript\nنکته: خروجی نمونهٔ درس «jsMain» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(973,
        "wasmJsMain",
        "این درس به موضوع «wasmJsMain» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["wasmJsMain: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "wasmJsMain: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// فایل در shared/src/wasmJsMain/kotlin/Platform.wasm.kt\nfun platformName(): String = \"Wasm/JS\"\n\nfun main() {\n    println(platformName())\n}\n// Kotlin lesson 973: wasmJsMain",
        "خروجی نمونه:\nWasm/JS\nنکته: خروجی نمونهٔ درس «wasmJsMain» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(974,
        "expect Declarations",
        "این درس به موضوع «expect Declarations» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["expect Declarations: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "expect Declarations: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// در commonMain:\nexpect fun platform(): String\n\nfun main() {\n    println(\"اعلان expect در کد مشترک تعریف شد\")\n}\n// Kotlin lesson 974: expect Declarations",
        "خروجی نمونه:\nاعلان expect در کد مشترک تعریف شد\nنکته: خروجی نمونهٔ درس «expect Declarations» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(975,
        "actual Declarations",
        "این درس به موضوع «actual Declarations» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["actual Declarations: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "actual Declarations: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// در jvmMain:\nactual fun platform(): String = \"JVM\"\n\nfun main() {\n    println(platform())\n}\n// Kotlin lesson 975: actual Declarations",
        "خروجی نمونه:\nJVM\nنکته: پیاده‌سازی actual باید در هر source set پلتفرمی وجود داشته باشد.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(976,
        "Platform-Specific APIs",
        "این درس به موضوع «Platform-Specific APIs» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Platform-Specific APIs: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Platform-Specific APIs: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "import java.util.Locale\n\nfun currentLocale(): String = Locale.forLanguageTag(\"fa\").language\n\nfun main() {\n    println(\"کد زبان نمونه: ${currentLocale()}\")\n}\n// Kotlin lesson 976: Platform-Specific APIs",
        "خروجی نمونه:\nکد زبان نمونه: fa\nنکته: APIهای JVM فقط در source setهای JVM قابل استفاده‌اند.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(977,
        "Sharing Business Logic",
        "این درس به موضوع «Sharing Business Logic» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Sharing Business Logic: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sharing Business Logic: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "data class Item(val name: String, val price: Int)\n\nclass Cart {\n    private val items = mutableListOf<Item>()\n\n    fun add(item: Item) {\n        items.add(item)\n    }\n\n    fun total(): Int = items.sumOf { it.price }\n\n    fun summary(): String =\n        items.joinToString(\", \") { it.name } + \" total=\" + total()\n}\n\nfun main() {\n    val cart = Cart()\n    cart.add(Item(\"Book\", 12))\n    cart.add(Item(\"Pen\", 3))\n    println(cart.summary())\n}\n// Kotlin lesson 977: Sharing Business Logic",
        "Book, Pen total=15\nنکته: مثال درس «Sharing Business Logic» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(978,
        "Sharing UI",
        "این درس به موضوع «Sharing UI» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Sharing UI: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sharing UI: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "import androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\n\n@Composable\nfun Greeting(name: String) {\n    Text(\"Hello, $name\")\n}\n\n// This composable can be used from Android, iOS, desktop, and web targets.\n// Rendered text for name = \"Sara\": Hello, Sara\n\nfun main() {\n    println(\"Hello, Sara\")\n}\n// Kotlin lesson 978: Sharing UI",
        "Hello, Sara\nنکته: مثال درس «Sharing UI» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(979,
        "Compose Multiplatform",
        "این درس به موضوع «Compose Multiplatform» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["Compose Multiplatform: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compose Multiplatform: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "import androidx.compose.material3.Text\nimport androidx.compose.runtime.Composable\n\n@Composable\nfun App() {\n    Text(\"سلام Compose Multiplatform\")\n}\n\nfun main() {\n    println(\"رابط مشترک با Compose Multiplatform\")\n}\n// Kotlin lesson 979: Compose Multiplatform",
        "خروجی نمونه:\nرابط مشترک با Compose Multiplatform\nنکته: خروجی نمونهٔ درس «Compose Multiplatform» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "kotlin");

    add(980,
        "KMP Dependency Management",
        "این درس به موضوع «KMP Dependency Management» در بخش Kotlin Multiplatform می‌پردازد. معماری KMP، ساختار پروژه و source setها (commonMain، commonTest، androidMain، iosMain، jvmMain، jsMain، wasmJsMain)، کد مشترک، expect/actual، APIهای پلتفرمی، اشتراک منطق و UI، Compose Multiplatform و مدیریت وابستگی را یاد می‌گیرید.",
        ["KMP Dependency Management: منطق مشترک و بخش‌های وابسته به پلتفرم را از ابتدا تفکیک کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "KMP Dependency Management: expect/actual باید در source setهای متناظر تعریف شود و API پلتفرم را در لایه مناسب نگه دارد. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس مشترک با expect/actual برای دریافت نام پلتفرم بسازید و در چند target استفاده کنید."],
        "// commonMain.dependencies {\n//     implementation(\"org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0\")\n// }\n// androidMain.dependencies {\n//     implementation(\"androidx.appcompat:appcompat:1.7.0\")\n// }\necho \"وابستگی مشترک و پلتفرمی جداگانه تعریف می‌شوند\"\n# Kotlin lesson 980: KMP Dependency Management",
        "خروجی نمونه:\nوابستگی مشترک و پلتفرمی جداگانه تعریف می‌شوند\nنکته: خروجی نمونهٔ درس «KMP Dependency Management» را با کد مقایسه کنید.",
        "حداقل کد را مشترک و کد پلتفرمی را کوچک نگه دارید و تست‌های مشترک را در commonTest بنویسید.",
        "bash");

})();
