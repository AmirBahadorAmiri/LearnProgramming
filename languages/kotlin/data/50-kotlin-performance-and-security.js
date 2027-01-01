(function () {
    const add = kotlinGroup("50. Kotlin Performance and Security");

    add(1041,
        "Kotlin Performance Fundamentals",
        "این درس به موضوع «Kotlin Performance Fundamentals» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Kotlin Performance Fundamentals: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Performance Fundamentals: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    var sum = 0L\n    for (i in 1..1_000_000) sum += i\n    println(\"مجموع: $sum\")\n}\n// Kotlin lesson 1041: Kotlin Performance Fundamentals",
        "خروجی نمونه:\nمجموع: 500000500000\nنکته: پیچیدگی الگوریتم و تعداد تخصیص‌ها را قبل از بهینه‌سازی اندازه‌گیری کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1042,
        "JVM Performance",
        "این درس به موضوع «JVM Performance» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["JVM Performance: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JVM Performance: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    val runtime = Runtime.getRuntime()\n    println(\"پردازنده‌ها فعال است: ${runtime.availableProcessors() >= 1}\")\n    println(\"حافظهٔ بیشینه مثبت است: ${runtime.maxMemory() > 0}\")\n}\n// Kotlin lesson 1042: JVM Performance",
        "خروجی نمونه:\nپردازنده‌ها فعال است: true\nحافظهٔ بیشینه مثبت است: true\nنکته: مقادیر واقعی به سیستم و تنظیمات JVM وابسته است.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1043,
        "Memory Management",
        "این درس به موضوع «Memory Management» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Memory Management: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Memory Management: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    val runtime = Runtime.getRuntime()\n    val before = runtime.freeMemory()\n    val list = List(10_000) { it }\n    val after = runtime.freeMemory()\n    println(\"طول لیست: ${list.size}\")\n    println(\"حافظهٔ آزاد تغییر کرد: ${before != after}\")\n}\n// Kotlin lesson 1043: Memory Management",
        "خروجی نمونه:\nطول لیست: 10000\nحافظهٔ آزاد تغییر کرد: true\nنکته: مقدار حافظه به GC وابسته است.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1044,
        "Garbage Collection",
        "این درس به موضوع «Garbage Collection» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Garbage Collection: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Garbage Collection: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    var created = 0\n    repeat(1000) {\n        val temp = StringBuilder(\"موقت\")\n        created++\n    }\n    println(\"شیءهای موقت ساخته‌شده: $created\")\n}\n// Kotlin lesson 1044: Garbage Collection",
        "خروجی نمونه:\nشیءهای موقت ساخته‌شده: 1000\nنکته: کاهش تخصیص شیء در مسیرهای داغ فشار GC را کم می‌کند.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1045,
        "Inline Functions and Performance",
        "این درس به موضوع «Inline Functions and Performance» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Inline Functions and Performance: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inline Functions and Performance: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "inline fun <T> measure(block: () -> T): T = block()\n\nfun main() {\n    val value = measure { 2 + 3 }\n    println(value)\n}\n// Kotlin lesson 1045: Inline Functions and Performance",
        "خروجی نمونه:\n5\nنکته: inline هزینهٔ ساخت شیء تابعی را در مسیرهای داغ کاهش می‌دهد.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1046,
        "Allocation and Object Creation",
        "این درس به موضوع «Allocation and Object Creation» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Allocation and Object Creation: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Allocation and Object Creation: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    var text = \"\"\n    repeat(5) { text += it }\n    val builder = StringBuilder()\n    repeat(5) { builder.append(it) }\n    println(text == builder.toString())\n}\n// Kotlin lesson 1046: Allocation and Object Creation",
        "خروجی نمونه:\ntrue\nنکته: برای الحاق مکرر رشته از StringBuilder استفاده کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1047,
        "Collection Performance",
        "این درس به موضوع «Collection Performance» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Collection Performance: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection Performance: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    val list = (1..50_000).toList()\n    var count = 0\n    for (value in list) if (value % 2 == 0) count++\n    println(count)\n}\n// Kotlin lesson 1047: Collection Performance",
        "خروجی نمونه:\n25000\nنکته: خروجی نمونهٔ درس «Collection Performance» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1048,
        "Sequence Performance",
        "این درس به موضوع «Sequence Performance» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Sequence Performance: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence Performance: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    val result = (1..1_000_000).asSequence()\n        .filter { it % 2 == 0 }\n        .map { it * 3 }\n        .take(3)\n        .toList()\n    println(result)\n}\n// Kotlin lesson 1048: Sequence Performance",
        "خروجی نمونه:\n[6, 12, 18]\nنکته: خروجی نمونهٔ درس «Sequence Performance» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1049,
        "Coroutine Performance",
        "این درس به موضوع «Coroutine Performance» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Coroutine Performance: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Performance: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "import kotlinx.coroutines.async\nimport kotlinx.coroutines.awaitAll\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val results = (1..4).map { value ->\n        async { value * value }\n    }.awaitAll()\n    println(results)\n}\n// Kotlin lesson 1049: Coroutine Performance",
        "خروجی نمونه:\n[1, 4, 9, 16]\nنکته: خروجی نمونهٔ درس «Coroutine Performance» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1050,
        "Profiling Kotlin Applications",
        "این درس به موضوع «Profiling Kotlin Applications» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Profiling Kotlin Applications: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Profiling Kotlin Applications: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "java -XX:StartFlightRecording=duration=30s,filename=app.jfr -jar app.jar\njfr summary app.jfr\n# Kotlin lesson 1050: Profiling Kotlin Applications",
        "خروجی نمونه:\nپروفایل JFR برای برنامه ضبط و خلاصه می‌شود.\nنکته: خروجی نمونهٔ درس «Profiling Kotlin Applications» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "bash");

    add(1051,
        "Benchmarking",
        "این درس به موضوع «Benchmarking» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Benchmarking: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Benchmarking: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "import kotlin.system.measureTimeMillis\n\nfun main() {\n    val elapsed = measureTimeMillis {\n        var sum = 0L\n        for (i in 1..100_000) sum += i\n    }\n    println(\"زمان اجرا ثبت شد: ${elapsed >= 0}\")\n}\n// Kotlin lesson 1051: Benchmarking",
        "خروجی نمونه:\nزمان اجرا ثبت شد: true\nنکته: برای benchmark دقیق از JMH یا kotlinx-benchmark استفاده کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1052,
        "Android Performance",
        "این درس به موضوع «Android Performance» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Android Performance: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Performance: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    val frames = 60\n    val budgetMs = 1000.0 / frames\n    println(\"بودجهٔ هر فریم: ${\"%.2f\".format(budgetMs)} میلی‌ثانیه\")\n}\n// Kotlin lesson 1052: Android Performance",
        "خروجی نمونه:\nبودجهٔ هر فریم: 16.67 میلی‌ثانیه\nنکته: کار سنگین را از نخ اصلی UI خارج کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1053,
        "Kotlin Native Performance",
        "این درس به موضوع «Kotlin Native Performance» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Kotlin Native Performance: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Native Performance: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    var sum = 0L\n    for (i in 1..100) sum += i\n    println(\"نتیجه: $sum\")\n}\n// Kotlin lesson 1053: Kotlin Native Performance",
        "خروجی نمونه:\nنتیجه: 5050\nنکته: Kotlin/Native مدل حافظهٔ خود را دارد و تخصیص‌های زیاد را باید پروفایل کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1054,
        "Security Fundamentals",
        "این درس به موضوع «Security Fundamentals» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Security Fundamentals: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Security Fundamentals: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    val principles = listOf(\"اعتبارسنجی ورودی\", \"کمترین دسترسی\", \"رمزنگاری امن\")\n    principles.forEach { println(it) }\n}\n// Kotlin lesson 1054: Security Fundamentals",
        "خروجی نمونه:\nاعتبارسنجی ورودی\nکمترین دسترسی\nرمزنگاری امن\nنکته: خروجی نمونهٔ درس «Security Fundamentals» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1055,
        "Secure Coding Practices",
        "این درس به موضوع «Secure Coding Practices» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Secure Coding Practices: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Secure Coding Practices: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun maskEmail(email: String): String {\n    val parts = email.split(\"@\")\n    if (parts.size != 2) return \"نامعتبر\"\n    return \"${parts[0].take(2)}***@${parts[1]}\"\n}\n\nfun main() {\n    println(maskEmail(\"sara@example.com\"))\n}\n// Kotlin lesson 1055: Secure Coding Practices",
        "خروجی نمونه:\nsa***@example.com\nنکته: خروجی نمونهٔ درس «Secure Coding Practices» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1056,
        "Input Validation",
        "این درس به موضوع «Input Validation» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Input Validation: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Input Validation: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun parseAge(input: String): Int? {\n    val value = input.toIntOrNull() ?: return null\n    return if (value in 0..120) value else null\n}\n\nfun main() {\n    println(parseAge(\"25\"))\n    println(parseAge(\"-4\"))\n    println(parseAge(\"abc\"))\n}\n// Kotlin lesson 1056: Input Validation",
        "خروجی نمونه:\n25\nnull\nnull\nنکته: خروجی نمونهٔ درس «Input Validation» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1057,
        "Dependency Security",
        "این درس به موضوع «Dependency Security» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Dependency Security: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dependency Security: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "./gradlew dependencyCheckAnalyze\n./gradlew dependencies\n# Kotlin lesson 1057: Dependency Security",
        "خروجی نمونه:\nوابستگی‌ها از نظر آسیب‌پذیری بررسی می‌شوند.\nنکته: برای اجرای dependencyCheck پلاگین OWASP Dependency-Check لازم است.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "bash");

    add(1058,
        "Serialization Security",
        "این درس به موضوع «Serialization Security» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Serialization Security: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Serialization Security: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class User(val name: String)\n\nfun main() {\n    val json = Json { ignoreUnknownKeys = false }\n    val user = json.decodeFromString<User>(\"\"\"{\"name\":\"سارا\"}\"\"\")\n    println(user)\n}\n// Kotlin lesson 1058: Serialization Security",
        "خروجی نمونه:\nUser(name=سارا)\nنکته: ورودی سریال‌شده نامعتمد را اعتبارسنجی کنید و از deserializer ناامن Java پرهیز نمایید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1059,
        "Cryptography Interoperability",
        "این درس به موضوع «Cryptography Interoperability» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Cryptography Interoperability: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Cryptography Interoperability: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "import java.security.MessageDigest\n\nfun main() {\n    val digest = MessageDigest.getInstance(\"SHA-256\")\n    val hash = digest.digest(\"سلام\".toByteArray())\n    println(hash.joinToString(\"\") { \"%02x\".format(it) }.take(16))\n}\n// Kotlin lesson 1059: Cryptography Interoperability",
        "خروجی نمونه:\nbda1fa4834533661\nنکته: مقدار هش نمونه است و به ورودی واقعی وابسته است؛ برای رمز عبور از PBKDF2/Argon2 استفاده کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

    add(1060,
        "Secure Application Design",
        "این درس به موضوع «Secure Application Design» در بخش کارایی و امنیت می‌پردازد. مبانی کارایی Kotlin و JVM، مدیریت حافظه، garbage collection، inline و تخصیص شیء، کارایی مجموعه و Sequence و coroutine، پروفایل و benchmark، کارایی اندروید و Native، امنیت، کدنویسی امن، اعتبارسنجی ورودی، امنیت وابستگی و سریال‌سازی، رمزنگاری و طراحی امن را یاد می‌گیرید.",
        ["Secure Application Design: گلوگاه یا سطح حمله موردنظر را با اندازه‌گیری یا تهدید مشخص ارزیابی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Secure Application Design: بهینه‌سازی را فقط بعد از اندازه‌گیری انجام دهید و ورودی نامعتمد را در مرزهای اعتماد اعتبارسنجی کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک مسیر داغ را benchmark کنید و یک ورودی نامعتبر را با اعتبارسنجی امن رد کنید."],
        "fun main() {\n    val checklist = listOf(\n        \"اعتبارسنجی در مرز اعتماد\",\n        \"عدم ذخیرهٔ اسرار در کد\",\n        \"ورود امن و مدیریت خطا\"\n    )\n    checklist.forEach { println(\"بررسی: $it\") }\n}\n// Kotlin lesson 1060: Secure Application Design",
        "خروجی نمونه:\nبررسی: اعتبارسنجی در مرز اعتماد\nبررسی: عدم ذخیرهٔ اسرار در کد\nبررسی: ورود امن و مدیریت خطا\nنکته: خروجی نمونهٔ درس «Secure Application Design» را با کد مقایسه کنید.",
        "امنیت را در طراحی و وابستگی‌ها لحاظ کنید و از رمزنگاری دست‌ساز و ذخیره اسرار پرهیز نمایید.",
        "kotlin");

})();
