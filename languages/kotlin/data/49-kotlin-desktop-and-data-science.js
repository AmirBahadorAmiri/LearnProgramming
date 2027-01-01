(function () {
    const add = kotlinGroup("49. Kotlin Desktop and Data Science");

    add(1026,
        "Kotlin Desktop Development",
        "این درس به موضوع «Kotlin Desktop Development» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Kotlin Desktop Development: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Desktop Development: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "fun main() {\n    println(\"Kotlin Desktop روی JVM با Swing، JavaFX یا Compose Desktop اجرا می‌شود\")\n}\n// Kotlin lesson 1026: Kotlin Desktop Development",
        "خروجی نمونه:\nKotlin Desktop روی JVM با Swing، JavaFX یا Compose Desktop اجرا می‌شود\nنکته: خروجی نمونهٔ درس «Kotlin Desktop Development» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1027,
        "JavaFX with Kotlin",
        "این درس به موضوع «JavaFX with Kotlin» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["JavaFX with Kotlin: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JavaFX with Kotlin: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "import javafx.application.Application\nimport javafx.scene.Scene\nimport javafx.scene.control.Label\nimport javafx.stage.Stage\n\nclass DemoApp : Application() {\n    override fun start(stage: Stage) {\n        stage.title = \"JavaFX\"\n        stage.scene = Scene(Label(\"سلام JavaFX\"), 300, 100)\n        stage.show()\n    }\n}\n\nfun main() {\n    println(\"برنامهٔ JavaFX با Kotlin تعریف شد\")\n}\n// Kotlin lesson 1027: JavaFX with Kotlin",
        "خروجی نمونه:\nبرنامهٔ JavaFX با Kotlin تعریف شد\nنکته: برای اجرا JavaFX باید در classpath باشد.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1028,
        "Swing with Kotlin",
        "این درس به موضوع «Swing with Kotlin» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Swing with Kotlin: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Swing with Kotlin: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "import javax.swing.JLabel\nimport javax.swing.JFrame\n\nfun main() {\n    val frame = JFrame(\"Swing\")\n    frame.add(JLabel(\"سلام Swing\"))\n    frame.setSize(300, 100)\n    println(\"پنجرهٔ Swing آماده است\")\n}\n// Kotlin lesson 1028: Swing with Kotlin",
        "خروجی نمونه:\nپنجرهٔ Swing آماده است\nنکته: برای نمایش واقعی پنجره باید در محیط گرافیکی اجرا شود.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1029,
        "Compose Desktop",
        "این درس به موضوع «Compose Desktop» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Compose Desktop: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compose Desktop: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "import androidx.compose.material.Text\nimport androidx.compose.ui.window.Window\nimport androidx.compose.ui.window.application\n\nfun main() = application {\n    Window(onCloseRequest = ::exitApplication, title = \"Compose Desktop\") {\n        Text(\"سلام دسکتاپ\")\n    }\n}\n// Kotlin lesson 1029: Compose Desktop",
        "خروجی نمونه:\nپنجرهٔ Compose Desktop باز می‌شود\nنکته: برای اجرا وابستگی Compose Desktop لازم است.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1030,
        "Desktop Application Structure",
        "این درس به موضوع «Desktop Application Structure» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Desktop Application Structure: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Desktop Application Structure: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "// src/main/kotlin/ui/  → پنجره‌ها و کامپوننت‌ها\n// src/main/kotlin/data/ → داده و تنظیمات\n// src/main/kotlin/app/  → نقطهٔ ورود\necho \"ساختار لایه‌ای برنامهٔ دسکتاپ\"\n# Kotlin lesson 1030: Desktop Application Structure",
        "خروجی نمونه:\nساختار لایه‌ای برنامهٔ دسکتاپ\nنکته: خروجی نمونهٔ درس «Desktop Application Structure» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "bash");

    add(1031,
        "Desktop UI Components",
        "این درس به موضوع «Desktop UI Components» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Desktop UI Components: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Desktop UI Components: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "fun main() {\n    val components = listOf(\"Window\", \"MenuBar\", \"Button\", \"TextField\")\n    println(components.joinToString(\" | \"))\n}\n// Kotlin lesson 1031: Desktop UI Components",
        "خروجی نمونه:\nWindow | MenuBar | Button | TextField\nنکته: خروجی نمونهٔ درس «Desktop UI Components» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1032,
        "Desktop Application Packaging",
        "این درس به موضوع «Desktop Application Packaging» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Desktop Application Packaging: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Desktop Application Packaging: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "./gradlew packageDistributionForCurrentOS\n./gradlew packageDmg\n./gradlew packageMsi\n# Kotlin lesson 1032: Desktop Application Packaging",
        "خروجی نمونه:\nبستهٔ نصبی برای سیستم‌عامل فعلی ساخته می‌شود.\nنکته: خروجی نمونهٔ درس «Desktop Application Packaging» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "bash");

    add(1033,
        "Kotlin for Data Science",
        "این درس به موضوع «Kotlin for Data Science» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Kotlin for Data Science: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin for Data Science: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "fun mean(values: List<Double>): Double = values.sum() / values.size\n\nfun main() {\n    val data = listOf(12.0, 15.0, 18.0)\n    println(\"میانگین: ${mean(data)}\")\n}\n// Kotlin lesson 1033: Kotlin for Data Science",
        "خروجی نمونه:\nمیانگین: 15.0\nنکته: خروجی نمونهٔ درس «Kotlin for Data Science» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1034,
        "Kotlin Notebooks",
        "این درس به موضوع «Kotlin Notebooks» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Kotlin Notebooks: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Notebooks: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "// در یک سلول نوت‌بوک Kotlin:\nval numbers = listOf(1, 2, 3, 4)\nval total = numbers.sum()\nprintln(\"مجموع: $total\")\nprintln(\"میانگین: ${numbers.average()}\")\n// Kotlin lesson 1034: Kotlin Notebooks",
        "خروجی نمونه:\nمجموع: 10\nمیانگین: 2.5\nنکته: خروجی نمونهٔ درس «Kotlin Notebooks» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1035,
        "Kotlin DataFrames",
        "این درس به موضوع «Kotlin DataFrames» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Kotlin DataFrames: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin DataFrames: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "// import org.jetbrains.kotlinx.dataframe.api.dataFrameOf\n// val df = dataFrameOf(\"name\", \"score\")(\"علی\", 18, \"سارا\", 20)\n// println(df.filter { score > 18 })\nfun main() {\n    println(\"DataFrame داده‌های جدولی را به‌صورت نوع‌دار نگه می‌دارد\")\n}\n// Kotlin lesson 1035: Kotlin DataFrames",
        "خروجی نمونه:\nDataFrame داده‌های جدولی را به‌صورت نوع‌دار نگه می‌دارد\nنکته: خروجی نمونهٔ درس «Kotlin DataFrames» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1036,
        "Data Processing",
        "این درس به موضوع «Data Processing» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Data Processing: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Processing: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "data class Sale(val product: String, val amount: Int)\n\nfun main() {\n    val sales = listOf(Sale(\"کتاب\", 120), Sale(\"دفتر\", 80), Sale(\"کتاب\", 100))\n    val totals = sales.groupBy { it.product }.mapValues { entry -> entry.value.sumOf { it.amount } }\n    println(totals)\n}\n// Kotlin lesson 1036: Data Processing",
        "خروجی نمونه:\n{کتاب=220, دفتر=80}\nنکته: خروجی نمونهٔ درس «Data Processing» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1037,
        "Data Analysis",
        "این درس به موضوع «Data Analysis» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Data Analysis: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Analysis: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "data class Record(val city: String, val temperature: Int)\n\nfun main() {\n    val records = listOf(Record(\"تهران\", 28), Record(\"شیراز\", 31), Record(\"تهران\", 30))\n    val average = records.filter { it.city == \"تهران\" }.map { it.temperature }.average()\n    println(\"میانگین تهران: $average\")\n}\n// Kotlin lesson 1037: Data Analysis",
        "خروجی نمونه:\nمیانگین تهران: 29.0\nنکته: خروجی نمونهٔ درس «Data Analysis» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1038,
        "Statistical Computing",
        "این درس به موضوع «Statistical Computing» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Statistical Computing: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Statistical Computing: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "import kotlin.math.sqrt\n\nfun stdDev(values: List<Double>): Double {\n    val mean = values.average()\n    val variance = values.sumOf { (it - mean) * (it - mean) } / values.size\n    return sqrt(variance)\n}\n\nfun main() {\n    println(stdDev(listOf(2.0, 4.0, 4.0, 4.0, 5.0, 5.0, 7.0, 9.0)))\n}\n// Kotlin lesson 1038: Statistical Computing",
        "خروجی نمونه:\n2.0\nنکته: خروجی نمونهٔ درس «Statistical Computing» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1039,
        "Machine Learning Ecosystem",
        "این درس به موضوع «Machine Learning Ecosystem» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Machine Learning Ecosystem: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Machine Learning Ecosystem: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "fun main() {\n    val tools = listOf(\"KotlinDL\", \"ONNX Runtime\", \"Smile\", \"Kotlin DataFrame\")\n    println(\"ابزارهای یادگیری ماشین: ${tools.joinToString(\", \")}\")\n}\n// Kotlin lesson 1039: Machine Learning Ecosystem",
        "خروجی نمونه:\nابزارهای یادگیری ماشین: KotlinDL, ONNX Runtime, Smile, Kotlin DataFrame\nنکته: خروجی نمونهٔ درس «Machine Learning Ecosystem» را با کد مقایسه کنید.",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

    add(1040,
        "Kotlin Scripting",
        "این درس به موضوع «Kotlin Scripting» در بخش دسکتاپ و علم داده می‌پردازد. توسعه دسکتاپ با JavaFX، Swing و Compose Desktop، ساختار برنامه دسکتاپ، اجزای UI و بسته‌بندی، Kotlin Notebook، DataFrame و پردازش و تحلیل داده، آمار، اکوسیستم یادگیری ماشین و اسکریپت‌نویسی Kotlin را یاد می‌گیرید.",
        ["Kotlin Scripting: ابزار یا کتابخانه مناسب دسکتاپ یا علم داده را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Scripting: برای دسکتاپ، چرخه عمر پنجره و نخ UI و بسته‌بندی را در نظر بگیرید؛ برای داده، نوع و حجم داده را مشخص کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک برنامه دسکتاپ کوچک یا یک نوت‌بوک تحلیل داده با خواندن و پردازش یک مجموعه نمونه بسازید."],
        "// فایل hello.main.kts\nprintln(\"سلام از اسکریپت Kotlin\")\nprintln(\"حاصل: ${6 * 7}\")\n// Kotlin lesson 1040: Kotlin Scripting",
        "خروجی نمونه:\nسلام از اسکریپت Kotlin\nحاصل: 42\nنکته: برای اجرا: kotlinc -script hello.main.kts",
        "برای پروژه‌های داده از DataFrame و نوت‌بوک برای کاوش و از کد ماژولار برای تولید استفاده کنید.",
        "kotlin");

})();
