(function () {
    const add = kotlinGroup("02. Kotlin Environment Setup");

    add(21,
        "Installing Kotlin",
        "این درس به موضوع «Installing Kotlin» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Installing Kotlin: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Installing Kotlin: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "# بررسی نصب Kotlin\nwhich java\njava -version\nif [ \"Kotlin\" = \"Kotlin\" ]; then\n  kotlinc -version\nfi\n# Kotlin lesson 21: Installing Kotlin",
        "خروجی نمونه:\nوجود Kotlin را با دستورهای بالا بررسی کنید.\nنکته: نمونهٔ درس «Installing Kotlin» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(22,
        "Installing JDK",
        "این درس به موضوع «Installing JDK» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Installing JDK: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Installing JDK: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "# بررسی نصب JDK\nwhich java\njava -version\nif [ \"JDK\" = \"Kotlin\" ]; then\n  kotlinc -version\nfi\n# Kotlin lesson 22: Installing JDK",
        "خروجی نمونه:\nوجود JDK را با دستورهای بالا بررسی کنید.\nنکته: نمونهٔ درس «Installing JDK» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(23,
        "Installing IntelliJ IDEA",
        "این درس به موضوع «Installing IntelliJ IDEA» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Installing IntelliJ IDEA: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Installing IntelliJ IDEA: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "# بررسی نصب IntelliJ IDEA\nwhich java\njava -version\nif [ \"IntelliJ IDEA\" = \"Kotlin\" ]; then\n  kotlinc -version\nfi\n# Kotlin lesson 23: Installing IntelliJ IDEA",
        "خروجی نمونه:\nوجود IntelliJ IDEA را با دستورهای بالا بررسی کنید.\nنکته: نمونهٔ درس «Installing IntelliJ IDEA» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(24,
        "Installing Android Studio",
        "این درس به موضوع «Installing Android Studio» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Installing Android Studio: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Installing Android Studio: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "# بررسی نصب Android Studio\nwhich java\njava -version\nif [ \"Android Studio\" = \"Kotlin\" ]; then\n  kotlinc -version\nfi\n# Kotlin lesson 24: Installing Android Studio",
        "خروجی نمونه:\nوجود Android Studio را با دستورهای بالا بررسی کنید.\nنکته: نمونهٔ درس «Installing Android Studio» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(25,
        "Kotlin Plugin",
        "این درس به موضوع «Kotlin Plugin» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Kotlin Plugin: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Plugin: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "// در IntelliJ IDEA: Settings > Plugins > Marketplace > Kotlin\n// سپس پروژه را با پلاگین Kotlin باز کنید.\nfun main() {\n    println(\"پلاگین Kotlin فعال است\")\n}\n// Kotlin lesson 25: Kotlin Plugin",
        "خروجی نمونه:\nپلاگین Kotlin فعال است\nنکته: نمونهٔ درس «Kotlin Plugin» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

    add(26,
        "Kotlin Command-Line Compiler",
        "این درس به موضوع «Kotlin Command-Line Compiler» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Kotlin Command-Line Compiler: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Command-Line Compiler: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "kotlinc -version\nkotlinc hello.kt -include-runtime -d hello.jar\njava -jar hello.jar\n# Kotlin lesson 26: Kotlin Command-Line Compiler",
        "خروجی نمونه:\nنسخهٔ کامپایلر و سپس خروجی برنامه چاپ می‌شود.\nنکته: نمونهٔ درس «Kotlin Command-Line Compiler» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(27,
        "Kotlin Playground",
        "این درس به موضوع «Kotlin Playground» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Kotlin Playground: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Playground: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "fun main() {\n    val numbers = listOf(1, 2, 3)\n    println(numbers.sum())\n}\n// Kotlin lesson 27: Kotlin Playground",
        "6\nنکته: مثال درس «Kotlin Playground» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

    add(28,
        "Kotlin REPL",
        "این درس به موضوع «Kotlin REPL» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Kotlin REPL: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin REPL: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "kotlinc\n>>> val name = \"Kotlin\"\n>>> println(\"Hello, $name\")\nHello, Kotlin\n>>> :quit\n# Kotlin lesson 28: Kotlin REPL",
        "خروجی نمونه:\nHello, Kotlin\nنکته: نمونهٔ درس «Kotlin REPL» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(29,
        "Kotlin Project Structure",
        "این درس به موضوع «Kotlin Project Structure» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Kotlin Project Structure: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Project Structure: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "project/\n  build.gradle.kts\n  settings.gradle.kts\n  src/\n    main/kotlin/Main.kt\n    test/kotlin/MainTest.kt\n// Kotlin lesson 29: Kotlin Project Structure",
        "Layout: build.gradle.kts, settings.gradle.kts, src/main/kotlin, src/test/kotlin\nنکته: مثال درس «Kotlin Project Structure» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

    add(30,
        "Creating a Kotlin Project",
        "این درس به موضوع «Creating a Kotlin Project» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Creating a Kotlin Project: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating a Kotlin Project: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "mkdir kotlin-demo\ncd kotlin-demo\nkotlinc -version\n# Kotlin lesson 30: Creating a Kotlin Project",
        "خروجی نمونه:\nساخت پوشهٔ پروژه و بررسی نسخهٔ کامپایلر.\nنکته: نمونهٔ درس «Creating a Kotlin Project» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(31,
        "Creating a Kotlin/JVM Project",
        "این درس به موضوع «Creating a Kotlin/JVM Project» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Creating a Kotlin/JVM Project: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating a Kotlin/JVM Project: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "gradle init --type kotlin-application\n./gradlew run\n# Kotlin lesson 31: Creating a Kotlin/JVM Project",
        "خروجی نمونه:\nپروژهٔ JVM ساخته و برنامه اجرا می‌شود.\nنکته: نمونهٔ درس «Creating a Kotlin/JVM Project» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(32,
        "Creating a Kotlin Console Application",
        "این درس به موضوع «Creating a Kotlin Console Application» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Creating a Kotlin Console Application: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating a Kotlin Console Application: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "fun main() {\n    println(\"برنامهٔ کنسولی آماده است\")\n    print(\"نام شما: \")\n    val name = readlnOrNull() ?: \"کاربر\"\n    println(\"سلام، $name\")\n}\n// Kotlin lesson 32: Creating a Kotlin Console Application",
        "خروجی نمونه:\nبرنامهٔ کنسولی آماده است\nنام شما: سارا\nسلام، سارا\nنکته: ورودی «سارا» را از کنسول وارد کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

    add(33,
        "Creating a Kotlin Script",
        "این درس به موضوع «Creating a Kotlin Script» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Creating a Kotlin Script: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating a Kotlin Script: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "// فایل hello.main.kts\nprintln(\"سلام از اسکریپت Kotlin\")\nprintln(\"جمع: ${2 + 3}\")\n// Kotlin lesson 33: Creating a Kotlin Script",
        "خروجی نمونه:\nسلام از اسکریپت Kotlin\nجمع: 5\nنکته: اسکریپت را با kotlinc -script hello.main.kts اجرا کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

    add(34,
        "Running Kotlin Code",
        "این درس به موضوع «Running Kotlin Code» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Running Kotlin Code: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Running Kotlin Code: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "kotlinc Main.kt -include-runtime -d Main.jar\njava -jar Main.jar\n# Kotlin lesson 34: Running Kotlin Code",
        "خروجی نمونه:\nبرنامهٔ Main.kt اجرا می‌شود.\nنکته: نمونهٔ درس «Running Kotlin Code» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(35,
        "Compiling Kotlin Code",
        "این درس به موضوع «Compiling Kotlin Code» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Compiling Kotlin Code: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Compiling Kotlin Code: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "kotlinc Main.kt -d out\njava -cp out MainKt\n# Kotlin lesson 35: Compiling Kotlin Code",
        "خروجی نمونه:\nکد به بایت‌کد JVM کامپایل و اجرا می‌شود.\nنکته: نمونهٔ درس «Compiling Kotlin Code» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(36,
        "Running Kotlin with Gradle",
        "این درس به موضوع «Running Kotlin with Gradle» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Running Kotlin with Gradle: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Running Kotlin with Gradle: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "./gradlew run\n./gradlew build\n# Kotlin lesson 36: Running Kotlin with Gradle",
        "خروجی نمونه:\nتسک run برنامه را اجرا و build خروجی را می‌سازد.\nنکته: نمونهٔ درس «Running Kotlin with Gradle» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(37,
        "Running Kotlin with Maven",
        "این درس به موضوع «Running Kotlin with Maven» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Running Kotlin with Maven: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Running Kotlin with Maven: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "mvn compile\nmvn exec:java -Dexec.mainClass=MainKt\n# Kotlin lesson 37: Running Kotlin with Maven",
        "خروجی نمونه:\nMaven کد Kotlin را کامپایل و اجرا می‌کند.\nنکته: نمونهٔ درس «Running Kotlin with Maven» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "bash");

    add(38,
        "Configuring Kotlin SDK",
        "این درس به موضوع «Configuring Kotlin SDK» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Configuring Kotlin SDK: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Configuring Kotlin SDK: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "// Project Structure > SDKs: یک JDK نسخهٔ 17 یا بالاتر انتخاب کنید.\n// Gradle: kotlin { jvmToolchain(17) }\nfun main() {\n    val version = System.getProperty(\"java.version\")\n    println(\"JDK فعال است: ${!version.isNullOrBlank()}\")\n}\n// Kotlin lesson 38: Configuring Kotlin SDK",
        "خروجی نمونه:\nJDK فعال است: true\nنکته: نمونهٔ درس «Configuring Kotlin SDK» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

    add(39,
        "Configuring Kotlin Compiler",
        "این درس به موضوع «Configuring Kotlin Compiler» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Configuring Kotlin Compiler: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Configuring Kotlin Compiler: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "// build.gradle.kts\nkotlin {\n    compilerOptions {\n        freeCompilerArgs.add(\"-Xjsr305=strict\")\n    }\n}\n// Kotlin lesson 39: Configuring Kotlin Compiler",
        "خروجی نمونه:\nگزینه‌های کامپایلر برای پروژه تنظیم می‌شود.\nنکته: این قطعه یک فایل تنظیمات Gradle است، نه برنامهٔ اجرایی.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

    add(40,
        "Writing Your First Kotlin Program",
        "این درس به موضوع «Writing Your First Kotlin Program» در بخش راه‌اندازی محیط Kotlin می‌پردازد. ابزارهای موردنیاز برای نوشتن و اجرای کاتلین را می‌شناسید: JDK، IntelliJ IDEA، Android Studio، پلاگین Kotlin، کامپایلر خط فرمان، Playground، REPL و پروژه‌های Gradle یا Maven.",
        ["Writing Your First Kotlin Program: ابزار مناسب سیستم‌عامل و پلتفرم هدف را انتخاب و نسخه آن را بررسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Writing Your First Kotlin Program: مسیر اجرای پروژه را از نوشتن فایل .kt تا کامپایل و اجرا دنبال کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک پروژه Console بسازید و برنامه Hello World را با Gradle یا IDE اجرا کنید."],
        "fun main() {\n    println(\"Hello, Kotlin!\")\n}\n// Kotlin lesson 40: Writing Your First Kotlin Program",
        "خروجی نمونه:\nHello, Kotlin!\nنکته: نمونهٔ درس «Writing Your First Kotlin Program» را اجرا کنید و خروجی را با متن بالا مقایسه کنید.",
        "برای شروع پروژه جدی از Gradle و JDK پایدار استفاده کنید و نسخه ابزارها را در پروژه ثبت نمایید.",
        "kotlin");

})();
