(function () {
    const add = kotlinGroup("41. Kotlin Build Tools and Compiler");

    add(836,
        "Kotlin Compiler",
        "این درس به موضوع «Kotlin Compiler» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Kotlin Compiler: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Compiler: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "fun main() {\n    println(\"Compiled by kotlinc\")\n}\n// Kotlin lesson 836: Kotlin Compiler",
        "Compiled by kotlinc\nنکته: مثال درس «Kotlin Compiler» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(837,
        "Kotlin Compiler Architecture",
        "این درس به موضوع «Kotlin Compiler Architecture» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Kotlin Compiler Architecture: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Compiler Architecture: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "fun main() {\n    val stages = listOf(\"Frontend: تجزیه و تحلیل نوع\", \"IR: نمایش میانی\", \"Backend: تولید bytecode\")\n    stages.forEachIndexed { i, stage -> println(\"${i + 1}. $stage\") }\n}\n// Kotlin lesson 837: Kotlin Compiler Architecture",
        "خروجی نمونه:\n1. Frontend: تجزیه و تحلیل نوع\n2. IR: نمایش میانی\n3. Backend: تولید bytecode\nنکته: خروجی نمونهٔ درس «Kotlin Compiler Architecture» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(838,
        "K1 and K2 Compiler",
        "این درس به موضوع «K1 and K2 Compiler» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["K1 and K2 Compiler: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "K1 and K2 Compiler: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "fun main() {\n    val compilers = mapOf(\n        \"K1\" to \"کامپایلر کلاسیک\",\n        \"K2\" to \"خط لولهٔ جدید مبتنی بر FIR\"\n    )\n    compilers.forEach { (name, role) -> println(\"$name: $role\") }\n}\n// Kotlin lesson 838: K1 and K2 Compiler",
        "خروجی نمونه:\nK1: کامپایلر کلاسیک\nK2: خط لولهٔ جدید مبتنی بر FIR\nنکته: خروجی نمونهٔ درس «K1 and K2 Compiler» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(839,
        "Kotlin Compilation Process",
        "این درس به موضوع «Kotlin Compilation Process» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Kotlin Compilation Process: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Compilation Process: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "kotlinc Main.kt -d classes\nls classes/MainKt.class\n# Kotlin lesson 839: Kotlin Compilation Process",
        "خروجی نمونه:\nفایل Main.kt به bytecode تبدیل و فایل کلاس تولید می‌شود.\nنکته: خروجی نمونهٔ درس «Kotlin Compilation Process» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(840,
        "Kotlin Bytecode",
        "این درس به موضوع «Kotlin Bytecode» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Kotlin Bytecode: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Bytecode: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "class Greeter(val name: String) {\n    fun greet(): String = \"Hello, $name\"\n}\n\nfun main() {\n    println(Greeter(\"Sara\").greet())\n}\n// Kotlin lesson 840: Kotlin Bytecode",
        "Hello, Sara\nنکته: مثال درس «Kotlin Bytecode» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(841,
        "Compiler Options",
        "این درس به موضوع «Compiler Options» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Compiler Options: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compiler Options: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "import org.jetbrains.kotlin.gradle.dsl.JvmTarget\n\nkotlin {\n    compilerOptions {\n        jvmTarget.set(JvmTarget.JVM_17)\n        allWarningsAsErrors.set(true)\n        freeCompilerArgs.add(\"-Xjsr305=strict\")\n    }\n}\n// Kotlin lesson 841: Compiler Options",
        "BUILD SUCCESSFUL\nنکته: مثال درس «Compiler Options» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(842,
        "Compiler Warnings",
        "این درس به موضوع «Compiler Warnings» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Compiler Warnings: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compiler Warnings: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "fun main() {\n    val unused = 42\n    val number: Int = 10\n    println(number)\n}\n// Kotlin lesson 842: Compiler Warnings",
        "خروجی نمونه:\n10\nنکته: متغیر استفاده‌نشده معمولاً هشدار کامپایلر تولید می‌کند؛ کد را با -Werror برای تبدیل هشدار به خطا بررسی کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(843,
        "Compiler Plugins",
        "این درس به موضوع «Compiler Plugins» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Compiler Plugins: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compiler Plugins: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "plugins {\n    kotlin(\"jvm\") version \"2.1.0\"\n    kotlin(\"plugin.serialization\") version \"2.1.0\"\n    kotlin(\"plugin.spring\") version \"2.1.0\"\n    kotlin(\"plugin.jpa\") version \"2.1.0\"\n}\n// Kotlin lesson 843: Compiler Plugins",
        "BUILD SUCCESSFUL\nنکته: مثال درس «Compiler Plugins» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(844,
        "Kotlin Gradle Plugin",
        "این درس به موضوع «Kotlin Gradle Plugin» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Kotlin Gradle Plugin: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Gradle Plugin: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "plugins {\n    kotlin(\"jvm\") version \"2.1.0\"\n}\n\nkotlin {\n    jvmToolchain(17)\n}\n\ntasks.test {\n    useJUnitPlatform()\n}\n// Kotlin lesson 844: Kotlin Gradle Plugin",
        "> Task :compileKotlin\nBUILD SUCCESSFUL\nنکته: مثال درس «Kotlin Gradle Plugin» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(845,
        "Gradle Fundamentals",
        "این درس به موضوع «Gradle Fundamentals» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Gradle Fundamentals: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Gradle Fundamentals: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "gradle --version\ngradle tasks\ngradle build\n# Kotlin lesson 845: Gradle Fundamentals",
        "خروجی نمونه:\nنسخهٔ Gradle، فهرست تسک‌ها و خروجی build نمایش داده می‌شود.\nنکته: خروجی نمونهٔ درس «Gradle Fundamentals» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(846,
        "Gradle Kotlin DSL",
        "این درس به موضوع «Gradle Kotlin DSL» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Gradle Kotlin DSL: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Gradle Kotlin DSL: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "plugins {\n    kotlin(\"jvm\") version \"2.1.0\"\n}\n\nkotlin {\n    jvmToolchain(17)\n}\n\ntasks.test {\n    useJUnitPlatform()\n}\n// Kotlin lesson 846: Gradle Kotlin DSL",
        "BUILD SUCCESSFUL\nنکته: مثال درس «Gradle Kotlin DSL» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(847,
        "build.gradle.kts",
        "این درس به موضوع «build.gradle.kts» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["build.gradle.kts: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "build.gradle.kts: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "// build.gradle.kts\nplugins {\n    kotlin(\"jvm\") version \"2.2.10\"\n}\nrepositories { mavenCentral() }\ndependencies {\n    testImplementation(kotlin(\"test\"))\n}\n# Kotlin lesson 847: build.gradle.kts",
        "خروجی نمونه:\nفایل build.gradle.kts با پلاگین Kotlin و وابستگی تست پیکربندی شد.\nنکته: خروجی نمونهٔ درس «build.gradle.kts» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(848,
        "settings.gradle.kts",
        "این درس به موضوع «settings.gradle.kts» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["settings.gradle.kts: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "settings.gradle.kts: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "// settings.gradle.kts\nrootProject.name = \"learn-kotlin\"\ninclude(\":app\", \":core\")\n# Kotlin lesson 848: settings.gradle.kts",
        "خروجی نمونه:\nنام پروژه و ماژول‌ها ثبت می‌شوند.\nنکته: خروجی نمونهٔ درس «settings.gradle.kts» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(849,
        "Gradle Tasks",
        "این درس به موضوع «Gradle Tasks» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Gradle Tasks: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Gradle Tasks: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "./gradlew tasks --all\n./gradlew compileKotlin\n./gradlew test\n# Kotlin lesson 849: Gradle Tasks",
        "خروجی نمونه:\nفهرست تسک‌ها، کامپایل کد و اجرای تست‌ها انجام می‌شود.\nنکته: خروجی نمونهٔ درس «Gradle Tasks» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(850,
        "Gradle Dependencies",
        "این درس به موضوع «Gradle Dependencies» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Gradle Dependencies: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Gradle Dependencies: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "// build.gradle.kts\ndependencies {\n    implementation(\"org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0\")\n    testImplementation(\"org.jetbrains.kotlin:kotlin-test:2.2.10\")\n}\n// بررسی درخت وابستگی‌ها:\n// ./gradlew dependencies\n# Kotlin lesson 850: Gradle Dependencies",
        "خروجی نمونه:\nوابستگی‌ها به پیکربندی implementation و testImplementation اضافه می‌شوند.\nنکته: خروجی نمونهٔ درس «Gradle Dependencies» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(851,
        "Dependency Management",
        "این درس به موضوع «Dependency Management» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Dependency Management: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dependency Management: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "dependencies {\n    implementation(\"org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0\")\n    implementation(\"org.jetbrains.kotlinx:kotlinx-serialization-json:1.7.3\")\n\n    testImplementation(kotlin(\"test\"))\n    testImplementation(\"org.jetbrains.kotlinx:kotlinx-coroutines-test:1.9.0\")\n}\n// Kotlin lesson 851: Dependency Management",
        "BUILD SUCCESSFUL\nنکته: مثال درس «Dependency Management» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(852,
        "Version Catalogs",
        "این درس به موضوع «Version Catalogs» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Version Catalogs: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Version Catalogs: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "// gradle/libs.versions.toml\n// [versions]\n// kotlin = \"2.2.10\"\n// [libraries]\n// coroutines = { module = \"org.jetbrains.kotlinx:kotlinx-coroutines-core\", version.ref = \"kotlin\" }\n// در build.gradle.kts:\n// implementation(libs.coroutines)\n# Kotlin lesson 852: Version Catalogs",
        "خروجی نمونه:\nنسخه‌ها و کتابخانه‌ها در یک کاتالوگ مرکزی نگهداری می‌شوند.\nنکته: خروجی نمونهٔ درس «Version Catalogs» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(853,
        "Gradle Plugins",
        "این درس به موضوع «Gradle Plugins» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Gradle Plugins: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Gradle Plugins: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "// build.gradle.kts\nplugins {\n    kotlin(\"jvm\") version \"2.2.10\" apply false\n}\nsubprojects {\n    apply(plugin = \"org.jetbrains.kotlin.jvm\")\n}\n# Kotlin lesson 853: Gradle Plugins",
        "خروجی نمونه:\nپلاگین Kotlin برای زیرپروژه‌ها فعال می‌شود.\nنکته: خروجی نمونهٔ درس «Gradle Plugins» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(854,
        "Maven",
        "این درس به موضوع «Maven» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Maven: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Maven: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "// pom.xml (simplified):\n// <dependency>\n//   <groupId>org.jetbrains.kotlin</groupId>\n//   <artifactId>kotlin-stdlib</artifactId>\n//   <version>2.1.0</version>\n// </dependency>\n// Run with: mvn test\n\nfun main() {\n    println(\"Maven uses pom.xml; Gradle uses build.gradle.kts\")\n}\n// Kotlin lesson 854: Maven",
        "Maven uses pom.xml; Gradle uses build.gradle.kts\nنکته: مثال درس «Maven» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(855,
        "Maven Kotlin Plugin",
        "این درس به موضوع «Maven Kotlin Plugin» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Maven Kotlin Plugin: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Maven Kotlin Plugin: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "<plugin>\n    <groupId>org.jetbrains.kotlin</groupId>\n    <artifactId>kotlin-maven-plugin</artifactId>\n    <version>2.2.10</version>\n    <executions>\n        <execution>\n            <id>compile</id>\n            <goals><goal>compile</goal></goals>\n        </execution>\n    </executions>\n</plugin>\n<!-- Kotlin lesson 855: Maven Kotlin Plugin -->",
        "خروجی نمونه:\nپلاگین Kotlin در فاز compile پروژهٔ Maven اجرا می‌شود.\nنکته: خروجی نمونهٔ درس «Maven Kotlin Plugin» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "xml");

    add(856,
        "Project Build Lifecycle",
        "این درس به موضوع «Project Build Lifecycle» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Project Build Lifecycle: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Project Build Lifecycle: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "./gradlew clean\n./gradlew compileKotlin\n./gradlew test\n./gradlew build\n# Kotlin lesson 856: Project Build Lifecycle",
        "خروجی نمونه:\nچرخهٔ ساخت از پاک‌سازی تا کامپایل، تست و ساخت خروجی اجرا می‌شود.\nنکته: خروجی نمونهٔ درس «Project Build Lifecycle» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(857,
        "Multi-Module Projects",
        "این درس به موضوع «Multi-Module Projects» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Multi-Module Projects: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multi-Module Projects: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "// settings.gradle.kts\ninclude(\":app\", \":core\", \":data\")\n\n// app/build.gradle.kts\ndependencies {\n    implementation(project(\":core\"))\n    implementation(project(\":data\"))\n}\n// Kotlin lesson 857: Multi-Module Projects",
        "> Task :app:build\nBUILD SUCCESSFUL\nنکته: مثال درس «Multi-Module Projects» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "kotlin");

    add(858,
        "Build Variants Concepts",
        "این درس به موضوع «Build Variants Concepts» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Build Variants Concepts: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Build Variants Concepts: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "./gradlew assembleDebug\n./gradlew assembleRelease\n# Kotlin lesson 858: Build Variants Concepts",
        "خروجی نمونه:\nدو واریانت debug و release با تنظیمات متفاوت ساخته می‌شوند.\nنکته: خروجی نمونهٔ درس «Build Variants Concepts» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(859,
        "Incremental Compilation",
        "این درس به موضوع «Incremental Compilation» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Incremental Compilation: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Incremental Compilation: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "./gradlew compileKotlin --info\n./gradlew compileKotlin --info\n# Kotlin lesson 859: Incremental Compilation",
        "خروجی نمونه:\nاجرای دوم فقط فایل‌های تغییرکرده را کامپایل می‌کند.\nنکته: خروجی نمونهٔ درس «Incremental Compilation» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

    add(860,
        "Build Performance",
        "این درس به موضوع «Build Performance» در بخش ابزار ساخت و کامپایلر می‌پردازد. کامپایلر Kotlin و معماری آن، K1 و K2، فرآیند کامپایل، bytecode، گزینه‌های کامپایلر، هشدارها، پلاگین‌ها، Gradle و Kotlin DSL، build.gradle.kts، settings، task و dependency و version catalog، Maven، چرخه ساخت، multi-module، variant و کامپایل افزایشی و کارایی build را یاد می‌گیرید.",
        ["Build Performance: ابزار build و پیکربندی موردنظر را در یک پروژه نمونه تنظیم کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Build Performance: نسخه Kotlin، Gradle، JDK و پلاگین‌ها را با هم هماهنگ انتخاب کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Gradle با Kotlin DSL بسازید، وابستگی اضافه کنید و task تست را اجرا نمایید."],
        "./gradlew build --profile\n./gradlew build --parallel\n./gradlew build --build-cache\n# Kotlin lesson 860: Build Performance",
        "خروجی نمونه:\nگزارش زمان‌بندی build تولید و گزینه‌های موازی‌سازی و کش فعال می‌شوند.\nنکته: خروجی نمونهٔ درس «Build Performance» را با کد مقایسه کنید.",
        "پیکربندی build را در فایل‌های نسخه‌دار نگه دارید و از version catalog و کش برای پروژه‌های بزرگ استفاده کنید.",
        "bash");

})();
