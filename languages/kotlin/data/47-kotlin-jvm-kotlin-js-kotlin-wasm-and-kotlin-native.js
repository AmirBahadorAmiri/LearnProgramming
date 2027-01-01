(function () {
    const add = kotlinGroup("47. Kotlin/JVM, Kotlin/JS, Kotlin/Wasm and Kotlin/Native");

    add(981,
        "Kotlin/JVM",
        "این درس به موضوع «Kotlin/JVM» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Kotlin/JVM: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin/JVM: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    val numbers = listOf(1, 2, 3, 4, 5, 6)\n    val evenSum = numbers.filter { it % 2 == 0 }.sum()\n    println(evenSum)\n    println(\"Kotlin/JVM backend ready\")\n}\n// Kotlin lesson 981: Kotlin/JVM",
        "12\nKotlin/JVM backend ready\nنکته: مثال درس «Kotlin/JVM» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(982,
        "JVM Target Configuration",
        "این درس به موضوع «JVM Target Configuration» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["JVM Target Configuration: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JVM Target Configuration: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// kotlin {\n//     jvmToolchain(17)\n// }\necho \"هدف JVM با JDK 17 پیکربندی شد\"\n# Kotlin lesson 982: JVM Target Configuration",
        "خروجی نمونه:\nهدف JVM با JDK 17 پیکربندی شد\nنکته: خروجی نمونهٔ درس «JVM Target Configuration» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(983,
        "JVM Bytecode",
        "این درس به موضوع «JVM Bytecode» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["JVM Bytecode: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JVM Bytecode: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "class Greeter(val name: String) {\n    fun greet(): String = \"Hello, $name\"\n}\n\nfun main() {\n    println(Greeter(\"JVM\").greet())\n    println(\"Inspect with: javap -c Greeter\")\n}\n// Kotlin lesson 983: JVM Bytecode",
        "Hello, JVM\nInspect with: javap -c Greeter\nنکته: مثال درس «JVM Bytecode» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(984,
        "Java Virtual Machine",
        "این درس به موضوع «Java Virtual Machine» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Java Virtual Machine: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Java Virtual Machine: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    println(\"JVM در حال اجراست: ${System.getProperty(\"java.version\") != null}\")\n    println(\"معماری در دسترس است: ${System.getProperty(\"os.arch\") != null}\")\n}\n// Kotlin lesson 984: Java Virtual Machine",
        "خروجی نمونه:\nJVM در حال اجراست: true\nمعماری در دسترس است: true\nنکته: مقدار واقعی به محیط اجرا وابسته است.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(985,
        "Kotlin/JS",
        "این درس به موضوع «Kotlin/JS» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Kotlin/JS: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin/JS: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    val values = listOf(1, 2, 3, 4)\n    println(\"sum=\" + values.sum())\n    println(\"Kotlin/JS runs as JavaScript\")\n}\n// Kotlin lesson 985: Kotlin/JS",
        "sum=10\nKotlin/JS runs as JavaScript\nنکته: مثال درس «Kotlin/JS» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(986,
        "JavaScript Compilation",
        "این درس به موضوع «JavaScript Compilation» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["JavaScript Compilation: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JavaScript Compilation: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "./gradlew compileKotlinJs\nls build/compileSync/js/main/productionExecutable\n# Kotlin lesson 986: JavaScript Compilation",
        "خروجی نمونه:\nکد Kotlin به فایل JavaScript کامپایل می‌شود.\nنکته: خروجی نمونهٔ درس «JavaScript Compilation» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(987,
        "Browser Target",
        "این درس به موضوع «Browser Target» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Browser Target: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Browser Target: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// در Kotlin/JS برای مرورگر\nfun main() {\n    println(\"هدف مرورگر فعال است\")\n}\n// Kotlin lesson 987: Browser Target",
        "خروجی نمونه:\nهدف مرورگر فعال است\nنکته: خروجی JS در صفحهٔ HTML بارگذاری می‌شود.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(988,
        "Node.js Target",
        "این درس به موضوع «Node.js Target» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Node.js Target: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Node.js Target: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// nodejs { }\n// در Kotlin/JS:\n// fun main() { console.log(\"سلام Node\") }\necho \"هدف Node.js با node اجرا می‌شود\"\n# Kotlin lesson 988: Node.js Target",
        "خروجی نمونه:\nهدف Node.js با node اجرا می‌شود\nنکته: خروجی نمونهٔ درس «Node.js Target» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(989,
        "npm Integration",
        "این درس به موضوع «npm Integration» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["npm Integration: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "npm Integration: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// npmDependencies[\"express\"] = \"4.19.2\"\n./gradlew kotlinNpmInstall\n# Kotlin lesson 989: npm Integration",
        "خروجی نمونه:\nوابستگی‌های npm نصب می‌شوند.\nنکته: خروجی نمونهٔ درس «npm Integration» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(990,
        "JavaScript Interoperability",
        "این درس به موضوع «JavaScript Interoperability» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["JavaScript Interoperability: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JavaScript Interoperability: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "external fun encodeURIComponent(value: String): String\n\nfun main() {\n    println(encodeURIComponent(\"hello world\"))\n    println(encodeURIComponent(\"Kotlin & JS\"))\n}\n// Kotlin lesson 990: JavaScript Interoperability",
        "hello%20world\nKotlin%20%26%20JS\nنکته: مثال درس «JavaScript Interoperability» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(991,
        "Kotlin/Wasm",
        "این درس به موضوع «Kotlin/Wasm» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Kotlin/Wasm: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin/Wasm: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    val values = listOf(2, 4, 6, 8)\n    println(\"sum=\" + values.sum())\n    println(\"Hello from WebAssembly\")\n}\n// Kotlin lesson 991: Kotlin/Wasm",
        "sum=20\nHello from WebAssembly\nنکته: مثال درس «Kotlin/Wasm» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(992,
        "WebAssembly Compilation",
        "این درس به موضوع «WebAssembly Compilation» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["WebAssembly Compilation: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "WebAssembly Compilation: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "./gradlew compileKotlinWasmJs\necho \"خروجی wasm تولید شد\"\n# Kotlin lesson 992: WebAssembly Compilation",
        "خروجی نمونه:\nخروجی wasm تولید شد\nنکته: خروجی نمونهٔ درس «WebAssembly Compilation» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(993,
        "Web Browser Integration",
        "این درس به موضوع «Web Browser Integration» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Web Browser Integration: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Web Browser Integration: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// در Kotlin/Wasm\nfun main() {\n    println(\"اتصال Wasm به DOM مرورگر\")\n}\n// Kotlin lesson 993: Web Browser Integration",
        "خروجی نمونه:\nاتصال Wasm به DOM مرورگر\nنکته: خروجی نمونهٔ درس «Web Browser Integration» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(994,
        "WASI Concepts",
        "این درس به موضوع «WASI Concepts» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["WASI Concepts: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "WASI Concepts: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    println(\"WASI رابط سیستمی استاندارد برای Wasm است\")\n}\n// Kotlin lesson 994: WASI Concepts",
        "خروجی نمونه:\nWASI رابط سیستمی استاندارد برای Wasm است\nنکته: خروجی نمونهٔ درس «WASI Concepts» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(995,
        "Kotlin/Native",
        "این درس به موضوع «Kotlin/Native» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Kotlin/Native: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin/Native: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    val values = (1..5).toList()\n    println(\"Native sum=\" + values.sum())\n    println(\"Kotlin/Native binary ready\")\n}\n// Kotlin lesson 995: Kotlin/Native",
        "Native sum=15\nKotlin/Native binary ready\nنکته: مثال درس «Kotlin/Native» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(996,
        "Native Compilation",
        "این درس به موضوع «Native Compilation» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Native Compilation: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Native Compilation: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// Gradle tasks:\n// ./gradlew linkDebugExecutableLinuxX64\n// ./gradlew linkReleaseExecutableMacosArm64\n//\n// Standalone compiler:\n// konanc Main.kt -o main\n\nfun main() {\n    println(\"Native binary compiled\")\n}\n// Kotlin lesson 996: Native Compilation",
        "Native binary compiled\nنکته: مثال درس «Native Compilation» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(997,
        "LLVM Backend",
        "این درس به موضوع «LLVM Backend» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["LLVM Backend: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LLVM Backend: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// Kotlin/Native از LLVM برای تولید کد ماشین استفاده می‌کند.\necho \"کامپایل Native از LLVM استفاده می‌کند\"\n# Kotlin lesson 997: LLVM Backend",
        "خروجی نمونه:\nکامپایل Native از LLVM استفاده می‌کند\nنکته: خروجی نمونهٔ درس «LLVM Backend» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(998,
        "Native Memory Management",
        "این درس به موضوع «Native Memory Management» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Native Memory Management: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Native Memory Management: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "class Node(val value: Int) {\n    var next: Node? = null\n}\n\nfun main() {\n    var head: Node? = Node(0)\n    for (i in 1..1000) {\n        val next = Node(i)\n        next.next = head\n        head = next\n    }\n    println(\"Created linked list\")\n}\n// Kotlin lesson 998: Native Memory Management",
        "Created linked list\nنکته: مثال درس «Native Memory Management» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(999,
        "C Interoperability",
        "این درس به موضوع «C Interoperability» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["C Interoperability: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "C Interoperability: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "kotlin {\n    linuxX64 {\n        compilations.getByName(\"main\") {\n            cinterops {\n                val mylib by creating {\n                    defFile(project.file(\"src/nativeInterop/cinterop/mylib.def\"))\n                    includeDirs(\"src/nativeInterop/cinterop\")\n                }\n            }\n        }\n        binaries {\n            executable()\n        }\n    }\n}\n// Kotlin lesson 999: C Interoperability",
        "BUILD SUCCESSFUL\nنکته: مثال درس «C Interoperability» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(1000,
        "Objective-C Interoperability",
        "این درس به موضوع «Objective-C Interoperability» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Objective-C Interoperability: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Objective-C Interoperability: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// On Apple targets, Objective-C frameworks are available directly:\n// import platform.Foundation.NSDate\n// import platform.Foundation.NSLog\n//\n// NSLog(\"Hello from Kotlin/Native\")\n\nfun main() {\n    println(\"Objective-C interop is available on Apple targets\")\n}\n// Kotlin lesson 1000: Objective-C Interoperability",
        "Objective-C interop is available on Apple targets\nنکته: مثال درس «Objective-C Interoperability» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(1001,
        "Swift Interoperability",
        "این درس به موضوع «Swift Interoperability» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Swift Interoperability: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Swift Interoperability: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "class GreetingService {\n    fun greeting(name: String): String = \"Hello, $name\"\n}\n\nfun main() {\n    println(GreetingService().greeting(\"Sara\"))\n    println(\"Exported to Swift as GreetingService\")\n}\n// Kotlin lesson 1001: Swift Interoperability",
        "Hello, Sara\nExported to Swift as GreetingService\nنکته: مثال درس «Swift Interoperability» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(1002,
        "iOS Framework Integration",
        "این درس به موضوع «iOS Framework Integration» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["iOS Framework Integration: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "iOS Framework Integration: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "// kotlin {\n//     iosArm64()\n//     binaries.framework { baseName = \"Shared\" }\n// }\necho \"فریم‌ورک Shared برای iOS ساخته می‌شود\"\n# Kotlin lesson 1002: iOS Framework Integration",
        "خروجی نمونه:\nفریم‌ورک Shared برای iOS ساخته می‌شود\nنکته: خروجی نمونهٔ درس «iOS Framework Integration» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(1003,
        "Native Targets",
        "این درس به موضوع «Native Targets» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Native Targets: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Native Targets: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    val targets = listOf(\"linuxX64\", \"macosArm64\", \"iosArm64\", \"mingwX64\")\n    println(targets.joinToString(\", \"))\n}\n// Kotlin lesson 1003: Native Targets",
        "خروجی نمونه:\nlinuxX64, macosArm64, iosArm64, mingwX64\nنکته: خروجی نمونهٔ درس «Native Targets» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

    add(1004,
        "Cross-Platform Compilation",
        "این درس به موضوع «Cross-Platform Compilation» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Cross-Platform Compilation: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Cross-Platform Compilation: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "./gradlew allTests\n./gradlew assemble\n# Kotlin lesson 1004: Cross-Platform Compilation",
        "خروجی نمونه:\nکد مشترک برای همهٔ targetهای پیکربندی‌شده ساخته می‌شود.\nنکته: خروجی نمونهٔ درس «Cross-Platform Compilation» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "bash");

    add(1005,
        "Platform-Specific Limitations",
        "این درس به موضوع «Platform-Specific Limitations» در بخش پلتفرم‌های Kotlin: JVM، JS، Wasm و Native می‌پردازد. هدف‌های Kotlin/JVM، Kotlin/JS (مرورگر و Node.js و npm)، Kotlin/Wasm (مرورگر و WASI)، Kotlin/Native (LLVM، حافظه، C/Objective-C/Swift، framework و targetها) و محدودیت‌ها و کامپایل چندسکویی را مقایسه می‌کنید.",
        ["Platform-Specific Limitations: پلتفرم هدف و محدودیت‌های runtime آن را برای قطعه کد مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Platform-Specific Limitations: APIهای هر پلتفرم متفاوت است و بعضی کتابخانه‌ها فقط برای target خاص ساخته می‌شوند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک تابع مشترک بسازید و اجرای آن را برای JVM و JS یا Native بررسی کنید."],
        "fun main() {\n    println(\"APIهای JVM فقط در JVM و APIهای iOS فقط در iOS در دسترس‌اند\")\n}\n// Kotlin lesson 1005: Platform-Specific Limitations",
        "خروجی نمونه:\nAPIهای JVM فقط در JVM و APIهای iOS فقط در iOS در دسترس‌اند\nنکته: خروجی نمونهٔ درس «Platform-Specific Limitations» را با کد مقایسه کنید.",
        "برای هر target وابستگی و تنظیمات جدا نگه دارید و تفاوت مدل حافظه و runtime را در تست لحاظ کنید.",
        "kotlin");

})();
