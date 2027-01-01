(function () {
    const add = kotlinGroup("34. Kotlin Coroutines Fundamentals");

    add(681,
        "Introduction to Coroutines",
        "این درس به موضوع «Introduction to Coroutines» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Introduction to Coroutines: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Coroutines: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    launch {\n        println(\"از coroutine\")\n    }\n    println(\"از main\")\n}\n// Kotlin lesson 681: Introduction to Coroutines",
        "خروجی نمونه:\nاز main\nاز coroutine\nنکته: خروجی نمونهٔ درس «Introduction to Coroutines» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(682,
        "Asynchronous Programming",
        "این درس به موضوع «Asynchronous Programming» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Asynchronous Programming: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Asynchronous Programming: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nsuspend fun loadData(): String {\n    delay(100)\n    return \"data loaded\"\n}\n\nfun main() = runBlocking {\n    println(\"Loading...\")\n    println(loadData())\n}\n// Kotlin lesson 682: Asynchronous Programming",
        "Loading...\ndata loaded\nنکته: مثال درس «Asynchronous Programming» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(683,
        "Synchronous vs Asynchronous Code",
        "این درس به موضوع «Synchronous vs Asynchronous Code» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Synchronous vs Asynchronous Code: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Synchronous vs Asynchronous Code: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.runBlocking\n\nsuspend fun fetch(): String {\n    delay(100)\n    return \"داده\"\n}\n\nfun main() = runBlocking {\n    println(\"شروع\")\n    println(fetch())\n    println(\"پایان\")\n}\n// Kotlin lesson 683: Synchronous vs Asynchronous Code",
        "خروجی نمونه:\nشروع\nداده\nپایان\nنکته: خروجی نمونهٔ درس «Synchronous vs Asynchronous Code» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(684,
        "Threads vs Coroutines",
        "این درس به موضوع «Threads vs Coroutines» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Threads vs Coroutines: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Threads vs Coroutines: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.async\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val first = async { \"اول\" }\n    val second = async { \"دوم\" }\n    println(\"${first.await()} و ${second.await()}\")\n}\n// Kotlin lesson 684: Threads vs Coroutines",
        "خروجی نمونه:\nاول و دوم\nنکته: خروجی نمونهٔ درس «Threads vs Coroutines» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(685,
        "Suspending Functions",
        "این درس به موضوع «Suspending Functions» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Suspending Functions: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Suspending Functions: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nsuspend fun fetchUser(id: Int): String {\n    delay(100)\n    return \"User $id\"\n}\n\nfun main() = runBlocking {\n    val user = fetchUser(7)\n    println(user)\n}\n// Kotlin lesson 685: Suspending Functions",
        "User 7\nنکته: مثال درس «Suspending Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(686,
        "suspend Keyword",
        "این درس به موضوع «suspend Keyword» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["suspend Keyword: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "suspend Keyword: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.delay\n\nsuspend fun loadUser(): String {\n    delay(50)\n    return \"سارا\"\n}\n\nfun main() = kotlinx.coroutines.runBlocking {\n    println(loadUser())\n}\n// Kotlin lesson 686: suspend Keyword",
        "خروجی نمونه:\nسارا\nنکته: خروجی نمونهٔ درس «suspend Keyword» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(687,
        "Coroutine Builders",
        "این درس به موضوع «Coroutine Builders» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Coroutine Builders: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Builders: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val job = launch {\n        delay(50)\n        println(\"launch done\")\n    }\n    val deferred = async {\n        delay(30)\n        \"async result\"\n    }\n    println(deferred.await())\n    job.join()\n}\n// Kotlin lesson 687: Coroutine Builders",
        "async result\nlaunch done\nنکته: مثال درس «Coroutine Builders» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(688,
        "CoroutineScope",
        "این درس به موضوع «CoroutineScope» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["CoroutineScope: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "CoroutineScope: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.CoroutineScope\nimport kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.launch\n\nfun main() {\n    val scope = CoroutineScope(Dispatchers.Default)\n    scope.launch { println(\"در محدودهٔ coroutine\") }\n    Thread.sleep(100)\n    scope.cancel()\n}\n// Kotlin lesson 688: CoroutineScope",
        "خروجی نمونه:\nدر محدودهٔ coroutine\nنکته: در برنامهٔ واقعی scope را در چرخهٔ عمر مناسب مدیریت کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(689,
        "GlobalScope",
        "این درس به موضوع «GlobalScope» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["GlobalScope: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "GlobalScope: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\n@OptIn(DelicateCoroutinesApi::class)\nfun main() = runBlocking {\n    GlobalScope.launch {\n        delay(100)\n        println(\"global task done\")\n    }\n    delay(300)\n    println(\"main done\")\n}\n// Kotlin lesson 689: GlobalScope",
        "global task done\nmain done\nنکته: مثال درس «GlobalScope» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(690,
        "runBlocking()",
        "این درس به موضوع «runBlocking()» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["runBlocking(): هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "runBlocking(): runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nsuspend fun greet(): String {\n    delay(50)\n    return \"Hello from suspend\"\n}\n\nfun main() = runBlocking {\n    println(greet())\n}\n// Kotlin lesson 690: runBlocking()",
        "Hello from suspend\nنکته: مثال درس «runBlocking()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(691,
        "launch()",
        "این درس به موضوع «launch()» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["launch(): هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "launch(): runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val job = launch {\n        println(\"Job started\")\n        delay(100)\n        println(\"Job finished\")\n    }\n    println(\"Waiting\")\n    job.join()\n    println(\"Done\")\n}\n// Kotlin lesson 691: launch()",
        "Waiting\nJob started\nJob finished\nDone\nنکته: مثال درس «launch()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(692,
        "async()",
        "این درس به موضوع «async()» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["async(): هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "async(): runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val deferred = async {\n        delay(100)\n        21 * 2\n    }\n    println(\"Computed later\")\n    println(deferred.await())\n}\n// Kotlin lesson 692: async()",
        "Computed later\n42\nنکته: مثال درس «async()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(693,
        "Deferred",
        "این درس به موضوع «Deferred» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Deferred: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Deferred: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val deferred: Deferred<String> = async {\n        delay(50)\n        \"ready\"\n    }\n    println(deferred.isActive)\n    println(deferred.await())\n    println(deferred.isCompleted)\n}\n// Kotlin lesson 693: Deferred",
        "true\nready\ntrue\nنکته: مثال درس «Deferred» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(694,
        "await()",
        "این درس به موضوع «await()» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["await(): هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "await(): runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val first = async { delay(80); \"first\" }\n    val second = async { delay(30); \"second\" }\n    println(second.await())\n    println(first.await())\n    println(first.await())\n}\n// Kotlin lesson 694: await()",
        "second\nfirst\nfirst\nنکته: مثال درس «await()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(695,
        "Coroutine Start Options",
        "این درس به موضوع «Coroutine Start Options» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Coroutine Start Options: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Start Options: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.CoroutineStart\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val job = launch(start = CoroutineStart.LAZY) {\n        println(\"اجرا شد\")\n    }\n    println(\"قبل از start\")\n    job.start()\n    job.join()\n}\n// Kotlin lesson 695: Coroutine Start Options",
        "خروجی نمونه:\nقبل از start\nاجرا شد\nنکته: خروجی نمونهٔ درس «Coroutine Start Options» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(696,
        "Coroutine Lifecycle",
        "این درس به موضوع «Coroutine Lifecycle» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Coroutine Lifecycle: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Lifecycle: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val job = launch { println(\"در حال اجرا\") }\n    println(\"active: ${job.isActive}\")\n    job.join()\n    println(\"completed: ${job.isCompleted}\")\n}\n// Kotlin lesson 696: Coroutine Lifecycle",
        "خروجی نمونه:\nactive: true\nدر حال اجرا\ncompleted: true\nنکته: خروجی نمونهٔ درس «Coroutine Lifecycle» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(697,
        "Structured Concurrency",
        "این درس به موضوع «Structured Concurrency» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Structured Concurrency: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Structured Concurrency: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    coroutineScope {\n        launch {\n            delay(80)\n            println(\"child 1\")\n        }\n        launch {\n            delay(40)\n            println(\"child 2\")\n        }\n        println(\"scope started\")\n    }\n    println(\"scope finished\")\n}\n// Kotlin lesson 697: Structured Concurrency",
        "scope started\nchild 2\nchild 1\nscope finished\nنکته: مثال درس «Structured Concurrency» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(698,
        "Parent and Child Coroutines",
        "این درس به موضوع «Parent and Child Coroutines» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Parent and Child Coroutines: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Parent and Child Coroutines: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val parent = launch {\n        launch {\n            println(\"فرزند اول\")\n        }\n        launch {\n            println(\"فرزند دوم\")\n        }\n    }\n    parent.join()\n    println(\"والد تمام شد\")\n}\n// Kotlin lesson 698: Parent and Child Coroutines",
        "خروجی نمونه:\nفرزند اول\nفرزند دوم\nوالد تمام شد\nنکته: خروجی نمونهٔ درس «Parent and Child Coroutines» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(699,
        "Coroutine Hierarchies",
        "این درس به موضوع «Coroutine Hierarchies» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Coroutine Hierarchies: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Hierarchies: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val root = launch {\n        val child = launch { println(\"فرزند\") }\n        child.join()\n    }\n    root.join()\n    println(\"همه تمام شدند\")\n}\n// Kotlin lesson 699: Coroutine Hierarchies",
        "خروجی نمونه:\nفرزند\nهمه تمام شدند\nنکته: خروجی نمونهٔ درس «Coroutine Hierarchies» را با کد مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

    add(700,
        "Coroutine Job",
        "این درس به موضوع «Coroutine Job» در بخش مبانی Coroutine می‌پردازد. برنامه‌نویسی ناهمگام، همزمانی و موازی‌سازی، Coroutine، suspend، builderها، CoroutineScope و GlobalScope، runBlocking، launch و async و Deferred و await، گزینه‌های شروع و چرخه عمر و همزمانی ساخت‌یافته و سلسله‌مراتب Job را یاد می‌گیرید.",
        ["Coroutine Job: هدف همزمانی و دامنه عمر coroutine را قبل از انتخاب builder مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Job: runBlocking را فقط در مرز برنامه یا تست به کار ببرید و از GlobalScope در کد کاربردی پرهیز کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: چند coroutine فرزند را در یک scope اجرا کنید، نتیجه async را await و لغو والد را آزمایش نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val job = launch {\n        delay(1000)\n        println(\"not reached\")\n    }\n    println(job.isActive)\n    job.cancelAndJoin()\n    println(job.isCancelled)\n}\n// Kotlin lesson 700: Coroutine Job",
        "true\ntrue\nنکته: مثال درس «Coroutine Job» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "coroutine را همیشه در scope مدیریت‌شده اجرا کنید تا لغو و خطا به‌درستی منتشر شود.",
        "kotlin");

})();
