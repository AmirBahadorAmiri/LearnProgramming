(function () {
    const add = kotlinGroup("35. Kotlin Coroutine Context and Cancellation");

    add(701,
        "Coroutine Context",
        "این درس به موضوع «Coroutine Context» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Coroutine Context: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Context: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val context = CoroutineName(\"worker\") + Dispatchers.Default\n    val job = launch(context) {\n        println(coroutineContext[CoroutineName]?.name)\n    }\n    job.join()\n}\n// Kotlin lesson 701: Coroutine Context",
        "worker\nنکته: مثال درس «Coroutine Context» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(702,
        "CoroutineContext Interface",
        "این درس به موضوع «CoroutineContext Interface» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["CoroutineContext Interface: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "CoroutineContext Interface: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.Job\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val context = coroutineContext\n    println(context[Job] != null)\n    println(context[Dispatchers.Default] == null)\n}\n// Kotlin lesson 702: CoroutineContext Interface",
        "خروجی نمونه:\ntrue\ntrue\nنکته: خروجی نمونهٔ درس «CoroutineContext Interface» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(703,
        "Coroutine Dispatchers",
        "این درس به موضوع «Coroutine Dispatchers» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Coroutine Dispatchers: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Dispatchers: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val a = withContext(Dispatchers.Default) { \"default\" }\n    val b = withContext(Dispatchers.IO) { \"io\" }\n    println(a)\n    println(b)\n}\n// Kotlin lesson 703: Coroutine Dispatchers",
        "default\nio\nنکته: مثال درس «Coroutine Dispatchers» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(704,
        "Dispatchers.Default",
        "این درس به موضوع «Dispatchers.Default» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Dispatchers.Default: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dispatchers.Default: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val result = (1..4).map { n ->\n        async(Dispatchers.Default) {\n            delay(20)\n            n * n\n        }\n    }.awaitAll()\n    println(result)\n}\n// Kotlin lesson 704: Dispatchers.Default",
        "[1, 4, 9, 16]\nنکته: مثال درس «Dispatchers.Default» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(705,
        "Dispatchers.IO",
        "این درس به موضوع «Dispatchers.IO» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Dispatchers.IO: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dispatchers.IO: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nsuspend fun loadFromDisk(): String = withContext(Dispatchers.IO) {\n    // Blocking I/O would run here.\n    \"file content\"\n}\n\nfun main() = runBlocking {\n    println(loadFromDisk())\n}\n// Kotlin lesson 705: Dispatchers.IO",
        "file content\nنکته: مثال درس «Dispatchers.IO» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(706,
        "Dispatchers.Main",
        "این درس به موضوع «Dispatchers.Main» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Dispatchers.Main: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dispatchers.Main: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nsuspend fun updateUi() {\n    withContext(Dispatchers.Main) {\n        // Update UI controls here\n        println(\"UI updated\")\n    }\n}\n\nfun main() = runBlocking {\n    updateUi()\n}\n// Kotlin lesson 706: Dispatchers.Main",
        "UI updated\nنکته: مثال درس «Dispatchers.Main» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(707,
        "Dispatchers.Unconfined",
        "این درس به موضوع «Dispatchers.Unconfined» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Dispatchers.Unconfined: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dispatchers.Unconfined: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    launch(Dispatchers.Unconfined) {\n        println(\"اجرای فوری\")\n    }\n}\n// Kotlin lesson 707: Dispatchers.Unconfined",
        "خروجی نمونه:\nاجرای فوری\nنکته: خروجی نمونهٔ درس «Dispatchers.Unconfined» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(708,
        "withContext()",
        "این درس به موضوع «withContext()» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["withContext(): Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "withContext(): لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nsuspend fun readData(): String = withContext(Dispatchers.IO) {\n    delay(20)\n    \"data from IO\"\n}\n\nfun main() = runBlocking {\n    println(\"start\")\n    val text = readData()\n    println(text)\n    println(\"end\")\n}\n// Kotlin lesson 708: withContext()",
        "start\ndata from IO\nend\nنکته: مثال درس «withContext()» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(709,
        "Coroutine Cancellation",
        "این درس به موضوع «Coroutine Cancellation» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Coroutine Cancellation: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Cancellation: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val job = launch {\n        try {\n            repeat(100) { i ->\n                println(\"working $i\")\n                delay(100)\n            }\n        } finally {\n            println(\"cleanup done\")\n        }\n    }\n    delay(250)\n    job.cancelAndJoin()\n    println(\"cancelled=\" + job.isCancelled)\n}\n// Kotlin lesson 709: Coroutine Cancellation",
        "working 0\nworking 1\nworking 2\ncleanup done\ncancelled=true\nنکته: مثال درس «Coroutine Cancellation» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(710,
        "cancel()",
        "این درس به موضوع «cancel()» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["cancel(): Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "cancel(): لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val job = launch {\n        repeat(5) {\n            println(\"کار $it\")\n            delay(100)\n        }\n    }\n    delay(50)\n    job.cancel()\n    println(\"لغو شد\")\n}\n// Kotlin lesson 710: cancel()",
        "خروجی نمونه:\nکار 0\nلغو شد\nنکته: خروجی نمونهٔ درس «cancel()» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(711,
        "cancelAndJoin()",
        "این درس به موضوع «cancelAndJoin()» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["cancelAndJoin(): Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "cancelAndJoin(): لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val job = launch {\n        try {\n            delay(1000)\n        } finally {\n            println(\"پاک‌سازی\")\n        }\n    }\n    job.cancelAndJoin()\n    println(\"تمام شد\")\n}\n// Kotlin lesson 711: cancelAndJoin()",
        "خروجی نمونه:\nپاک‌سازی\nتمام شد\nنکته: خروجی نمونهٔ درس «cancelAndJoin()» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(712,
        "ensureActive()",
        "این درس به موضوع «ensureActive()» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["ensureActive(): Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "ensureActive(): لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.ensureActive\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val job = launch {\n        repeat(1_000_000) {\n            ensureActive()\n        }\n        println(\"پایان\")\n    }\n    job.cancel()\n    println(\"لغو شد\")\n}\n// Kotlin lesson 712: ensureActive()",
        "خروجی نمونه:\nلغو شد\nنکته: خروجی نمونهٔ درس «ensureActive()» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(713,
        "isActive",
        "این درس به موضوع «isActive» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["isActive: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "isActive: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val job = launch {\n        while (isActive) {\n            delay(100)\n        }\n    }\n    delay(50)\n    job.cancel()\n    println(\"حلقه متوقف شد\")\n}\n// Kotlin lesson 713: isActive",
        "خروجی نمونه:\nحلقه متوقف شد\nنکته: خروجی نمونهٔ درس «isActive» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(714,
        "Cancellation Exceptions",
        "این درس به موضوع «Cancellation Exceptions» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Cancellation Exceptions: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Cancellation Exceptions: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    try {\n        delay(10_000)\n    } catch (e: kotlinx.coroutines.CancellationException) {\n        println(\"لغو شد\")\n        throw e\n    }\n}\n// Kotlin lesson 714: Cancellation Exceptions",
        "خروجی نمونه:\nلغو شد\nنکته: CancellationException را دوباره پرتاب کنید تا لغو به والد منتقل شود.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(715,
        "Timeouts",
        "این درس به موضوع «Timeouts» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Timeouts: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Timeouts: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.runBlocking\nimport kotlinx.coroutines.withTimeoutOrNull\n\nfun main() = runBlocking {\n    val result = withTimeoutOrNull(100) {\n        delay(500)\n        \"داده\"\n    }\n    println(result ?: \"زمان تمام شد\")\n}\n// Kotlin lesson 715: Timeouts",
        "خروجی نمونه:\nزمان تمام شد\nنکته: خروجی نمونهٔ درس «Timeouts» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(716,
        "withTimeout()",
        "این درس به موضوع «withTimeout()» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["withTimeout(): Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "withTimeout(): لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.runBlocking\nimport kotlinx.coroutines.withTimeout\n\nfun main() = runBlocking {\n    try {\n        withTimeout(100) { delay(500) }\n    } catch (e: kotlinx.coroutines.TimeoutCancellationException) {\n        println(\"مهلت تمام شد\")\n    }\n}\n// Kotlin lesson 716: withTimeout()",
        "خروجی نمونه:\nمهلت تمام شد\nنکته: خروجی نمونهٔ درس «withTimeout()» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(717,
        "withTimeoutOrNull()",
        "این درس به موضوع «withTimeoutOrNull()» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["withTimeoutOrNull(): Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "withTimeoutOrNull(): لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.runBlocking\nimport kotlinx.coroutines.withTimeoutOrNull\n\nfun main() = runBlocking {\n    val result = withTimeoutOrNull(100) {\n        delay(20)\n        \"انجام شد\"\n    }\n    println(result)\n}\n// Kotlin lesson 717: withTimeoutOrNull()",
        "خروجی نمونه:\nانجام شد\nنکته: خروجی نمونهٔ درس «withTimeoutOrNull()» را با کد مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(718,
        "Coroutine Exception Handling",
        "این درس به موضوع «Coroutine Exception Handling» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["Coroutine Exception Handling: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Exception Handling: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val result = async {\n        delay(30)\n        throw IllegalStateException(\"async failed\")\n    }\n    try {\n        println(result.await())\n    } catch (e: IllegalStateException) {\n        println(\"caught: \" + e.message)\n    }\n    println(\"still running\")\n}\n// Kotlin lesson 718: Coroutine Exception Handling",
        "caught: async failed\nstill running\nنکته: مثال درس «Coroutine Exception Handling» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(719,
        "CoroutineExceptionHandler",
        "این درس به موضوع «CoroutineExceptionHandler» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["CoroutineExceptionHandler: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "CoroutineExceptionHandler: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val handler = CoroutineExceptionHandler { _, e ->\n        println(\"handled: \" + e.message)\n    }\n    val scope = CoroutineScope(Dispatchers.Default + handler)\n    scope.launch {\n        throw RuntimeException(\"boom\")\n    }\n    delay(100)\n    scope.cancel()\n    println(\"finished\")\n}\n// Kotlin lesson 719: CoroutineExceptionHandler",
        "handled: boom\nfinished\nنکته: مثال درس «CoroutineExceptionHandler» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

    add(720,
        "SupervisorJob",
        "این درس به موضوع «SupervisorJob» در بخش Context و لغو Coroutine می‌پردازد. CoroutineContext، عناصر آن، Dispatcherها (Default، IO، Main، Unconfined)، withContext، لغو و cancel/cancelAndJoin، ensureActive، isActive، Timeoutها، withTimeout، با exception handler و SupervisorJob را یاد می‌گیرید.",
        ["SupervisorJob: Dispatcher و زمان‌بند یا سیاست لغو مناسب عملیات را انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "SupervisorJob: لغو تعاونی است؛ در حلقه‌های طولانی نقطه بررسی یا suspend قرار دهید و با withTimeout محدودیت زمانی بگذارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کار IO را در Dispatchers.IO اجرا کنید و با withTimeoutOrNull زمان‌بندی آن را کنترل نمایید."],
        "import kotlinx.coroutines.*\n\nfun main() = runBlocking {\n    val handler = CoroutineExceptionHandler { _, e ->\n        println(\"first failed: \" + e.message)\n    }\n    val scope = CoroutineScope(SupervisorJob() + Dispatchers.Default + handler)\n    val first = scope.launch {\n        throw IllegalStateException(\"first failed\")\n    }\n    val second = scope.launch {\n        delay(50)\n        println(\"second still runs\")\n    }\n    first.join()\n    second.join()\n    println(\"parent active=\" + scope.isActive)\n    scope.cancel()\n}\n// Kotlin lesson 720: SupervisorJob",
        "first failed: first failed\nsecond still runs\nparent active=true\nنکته: مثال درس «SupervisorJob» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای عملیات مسدودکننده از Dispatchers.IO و برای محاسبات CPU از Dispatchers.Default استفاده کنید.",
        "kotlin");

})();
