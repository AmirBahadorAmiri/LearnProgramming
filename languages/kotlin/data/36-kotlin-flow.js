(function () {
    const add = kotlinGroup("36. Kotlin Flow");

    add(721,
        "Introduction to Flow",
        "این درس به موضوع «Introduction to Flow» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["Introduction to Flow: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Flow: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flow\nimport kotlinx.coroutines.flow.collect\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val numbers = flow { emit(1); emit(2) }\n    numbers.collect { println(it) }\n}\n// Kotlin lesson 721: Introduction to Flow",
        "خروجی نمونه:\n1\n2\nنکته: خروجی نمونهٔ درس «Introduction to Flow» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(722,
        "Flow API",
        "این درس به موضوع «Flow API» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["Flow API: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Flow API: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.flow.*\n\nfun main() = runBlocking {\n    val state = MutableStateFlow(0)\n    val doubled = state.map { it * 2 }\n\n    val job = launch {\n        doubled.collect { println(\"value=\" + it) }\n    }\n\n    state.value = 1\n    delay(20)\n    state.value = 5\n    delay(20)\n    state.value = 5\n    delay(20)\n\n    job.cancel()\n\n    val events = MutableSharedFlow<String>()\n    val collector = launch {\n        events.take(2).collect { println(\"event=\" + it) }\n    }\n    delay(10)\n    events.emit(\"start\")\n    events.emit(\"stop\")\n    collector.join()\n}\n// Kotlin lesson 722: Flow API",
        "value=0\nvalue=2\nvalue=10\nevent=start\nevent=stop\nنکته: مثال درس «Flow API» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(723,
        "Cold Flows",
        "این درس به موضوع «Cold Flows» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["Cold Flows: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Cold Flows: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.flow.*\n\nfun main() = runBlocking {\n    var executions = 0\n    val cold = flow {\n        executions++\n        emit(\"value-$executions\")\n    }\n    println(cold.first())\n    println(cold.first())\n    println(cold.toList())\n}\n// Kotlin lesson 723: Cold Flows",
        "value-1\nvalue-2\n[value-3]\nنکته: مثال درس «Cold Flows» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(724,
        "Hot Flows",
        "این درس به موضوع «Hot Flows» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["Hot Flows: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Hot Flows: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.flow.*\n\nfun main() = runBlocking {\n    val hot = MutableStateFlow(42)\n    println(hot.value)\n    hot.value = 43\n    println(hot.value)\n}\n// Kotlin lesson 724: Hot Flows",
        "42\n43\nنکته: مثال درس «Hot Flows» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(725,
        "flow Builder",
        "این درس به موضوع «flow Builder» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["flow Builder: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "flow Builder: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flow\n\nfun countdown() = flow {\n    for (i in 3 downTo 1) emit(i)\n}\n\nfun main() = kotlinx.coroutines.runBlocking {\n    countdown().collect { println(it) }\n}\n// Kotlin lesson 725: flow Builder",
        "خروجی نمونه:\n3\n2\n1\nنکته: خروجی نمونهٔ درس «flow Builder» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(726,
        "flowOf()",
        "این درس به موضوع «flowOf()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["flowOf(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "flowOf(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(\"الف\", \"ب\", \"ج\").collect { println(it) }\n}\n// Kotlin lesson 726: flowOf()",
        "خروجی نمونه:\nالف\nب\nج\nنکته: خروجی نمونهٔ درس «flowOf()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(727,
        "asFlow()",
        "این درس به موضوع «asFlow()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["asFlow(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "asFlow(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.asFlow\n\nfun main() = kotlinx.coroutines.runBlocking {\n    listOf(1, 2, 3).asFlow().collect { println(it) }\n}\n// Kotlin lesson 727: asFlow()",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی نمونهٔ درس «asFlow()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(728,
        "emit()",
        "این درس به موضوع «emit()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["emit(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "emit(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flow\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flow {\n        emit(\"اول\")\n        emit(\"دوم\")\n    }.collect { println(it) }\n}\n// Kotlin lesson 728: emit()",
        "خروجی نمونه:\nاول\nدوم\nنکته: خروجی نمونهٔ درس «emit()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(729,
        "collect()",
        "این درس به موضوع «collect()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["collect(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "collect(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\n\nfun main() = kotlinx.coroutines.runBlocking {\n    var sum = 0\n    flowOf(10, 20, 30).collect { sum += it }\n    println(sum)\n}\n// Kotlin lesson 729: collect()",
        "خروجی نمونه:\n60\nنکته: خروجی نمونهٔ درس «collect()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(730,
        "Flow Operators",
        "این درس به موضوع «Flow Operators» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["Flow Operators: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Flow Operators: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.flow.*\n\nfun main() = runBlocking {\n    val pipeline = flowOf(1, 2, 3, 4, 5)\n        .filter { it > 2 }\n        .map { it * 10 }\n        .take(2)\n\n    println(\"Pipeline is ready\")\n    val result = pipeline.toList()\n    println(result)\n}\n// Kotlin lesson 730: Flow Operators",
        "Pipeline is ready\n[30, 40]\nنکته: مثال درس «Flow Operators» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(731,
        "map()",
        "این درس به موضوع «map()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["map(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "map(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\nimport kotlinx.coroutines.flow.map\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2, 3).map { it * 10 }.collect { println(it) }\n}\n// Kotlin lesson 731: map()",
        "خروجی نمونه:\n10\n20\n30\nنکته: خروجی نمونهٔ درس «map()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(732,
        "filter()",
        "این درس به موضوع «filter()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["filter(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "filter(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\nimport kotlinx.coroutines.flow.filter\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2, 3, 4).filter { it % 2 == 0 }.collect { println(it) }\n}\n// Kotlin lesson 732: filter()",
        "خروجی نمونه:\n2\n4\nنکته: خروجی نمونهٔ درس «filter()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(733,
        "transform()",
        "این درس به موضوع «transform()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["transform(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "transform(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\nimport kotlinx.coroutines.flow.transform\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2).transform { emit(it); emit(it * 10) }.collect { println(it) }\n}\n// Kotlin lesson 733: transform()",
        "خروجی نمونه:\n1\n10\n2\n20\nنکته: خروجی نمونهٔ درس «transform()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(734,
        "onEach()",
        "این درس به موضوع «onEach()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["onEach(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "onEach(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\nimport kotlinx.coroutines.flow.onEach\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(\"الف\", \"ب\").onEach { println(\"قبل: $it\") }.collect { println(\"مقدار: $it\") }\n}\n// Kotlin lesson 734: onEach()",
        "خروجی نمونه:\nقبل: الف\nمقدار: الف\nقبل: ب\nمقدار: ب\nنکته: خروجی نمونهٔ درس «onEach()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(735,
        "onStart()",
        "این درس به موضوع «onStart()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["onStart(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "onStart(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\nimport kotlinx.coroutines.flow.onStart\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2).onStart { println(\"شروع\") }.collect { println(it) }\n}\n// Kotlin lesson 735: onStart()",
        "خروجی نمونه:\nشروع\n1\n2\nنکته: خروجی نمونهٔ درس «onStart()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(736,
        "onCompletion()",
        "این درس به موضوع «onCompletion()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["onCompletion(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "onCompletion(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\nimport kotlinx.coroutines.flow.onCompletion\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2).onCompletion { println(\"پایان\") }.collect { println(it) }\n}\n// Kotlin lesson 736: onCompletion()",
        "خروجی نمونه:\n1\n2\nپایان\nنکته: خروجی نمونهٔ درس «onCompletion()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(737,
        "catch()",
        "این درس به موضوع «catch()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["catch(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "catch(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flow\nimport kotlinx.coroutines.flow.catch\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flow {\n        emit(1)\n        error(\"خطای جریان\")\n    }.catch { e -> println(\"گرفته شد: ${e.message}\") }\n        .collect { println(it) }\n}\n// Kotlin lesson 737: catch()",
        "خروجی نمونه:\n1\nگرفته شد: خطای جریان\nنکته: خروجی نمونهٔ درس «catch()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(738,
        "retry()",
        "این درس به موضوع «retry()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["retry(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "retry(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flow\nimport kotlinx.coroutines.flow.retry\n\nvar attempts = 0\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flow {\n        attempts++\n        if (attempts < 3) error(\"تلاش ناموفق\")\n        emit(\"موفق\")\n    }.retry(2).collect { println(it) }\n}\n// Kotlin lesson 738: retry()",
        "خروجی نمونه:\nموفق\nنکته: خروجی نمونهٔ درس «retry()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(739,
        "combine()",
        "این درس به موضوع «combine()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["combine(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "combine(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.combine\nimport kotlinx.coroutines.flow.flowOf\n\nfun main() = kotlinx.coroutines.runBlocking {\n    val a = flowOf(1, 2)\n    val b = flowOf(\"الف\", \"ب\")\n    a.combine(b) { n, s -> \"$n:$s\" }.collect { println(it) }\n}\n// Kotlin lesson 739: combine()",
        "خروجی نمونه:\n1:الف\n2:ب\nنکته: خروجی نمونهٔ درس «combine()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(740,
        "zip()",
        "این درس به موضوع «zip()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["zip(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "zip(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flowOf\nimport kotlinx.coroutines.flow.zip\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2, 3).zip(flowOf(\"الف\", \"ب\")) { n, s -> \"$n-$s\" }\n        .collect { println(it) }\n}\n// Kotlin lesson 740: zip()",
        "خروجی نمونه:\n1-الف\n2-ب\nنکته: خروجی نمونهٔ درس «zip()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(741,
        "flatMapConcat()",
        "این درس به موضوع «flatMapConcat()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["flatMapConcat(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "flatMapConcat(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flatMapConcat\nimport kotlinx.coroutines.flow.flowOf\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2).flatMapConcat { n -> flowOf(n, n * 10) }.collect { println(it) }\n}\n// Kotlin lesson 741: flatMapConcat()",
        "خروجی نمونه:\n1\n10\n2\n20\nنکته: خروجی نمونهٔ درس «flatMapConcat()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(742,
        "flatMapMerge()",
        "این درس به موضوع «flatMapMerge()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["flatMapMerge(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "flatMapMerge(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flatMapMerge\nimport kotlinx.coroutines.flow.flowOf\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2).flatMapMerge { n -> flowOf(n, n + 10) }.collect { println(it) }\n}\n// Kotlin lesson 742: flatMapMerge()",
        "خروجی نمونه:\n1\n2\n11\n12\nنکته: خروجی نمونهٔ درس «flatMapMerge()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(743,
        "flatMapLatest()",
        "این درس به موضوع «flatMapLatest()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["flatMapLatest(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "flatMapLatest(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.flatMapLatest\nimport kotlinx.coroutines.flow.flowOf\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flowOf(1, 2).flatMapLatest { n -> flowOf(n * 100) }.collect { println(it) }\n}\n// Kotlin lesson 743: flatMapLatest()",
        "خروجی نمونه:\n100\n200\nنکته: خروجی نمونهٔ درس «flatMapLatest()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(744,
        "buffer()",
        "این درس به موضوع «buffer()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["buffer(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "buffer(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.flow.buffer\nimport kotlinx.coroutines.flow.flow\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flow { repeat(3) { emit(it); delay(100) } }\n        .buffer()\n        .collect { println(\"دریافت $it\") }\n}\n// Kotlin lesson 744: buffer()",
        "خروجی نمونه:\nدریافت 0\nدریافت 1\nدریافت 2\nنکته: خروجی نمونهٔ درس «buffer()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(745,
        "conflate()",
        "این درس به موضوع «conflate()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["conflate(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "conflate(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.delay\nimport kotlinx.coroutines.flow.conflate\nimport kotlinx.coroutines.flow.flow\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flow { repeat(5) { emit(it); delay(50) } }\n        .conflate()\n        .collect { println(\"آخرین $it\") }\n}\n// Kotlin lesson 745: conflate()",
        "خروجی نمونه:\nآخرین 0\nآخرین 4\nنکته: conflate مقادیر میانی را نادیده می‌گیرد و ممکن است خروجی به زمان‌بندی وابسته باشد.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(746,
        "flowOn()",
        "این درس به موضوع «flowOn()» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["flowOn(): نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "flowOn(): Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.Dispatchers\nimport kotlinx.coroutines.flow.flow\nimport kotlinx.coroutines.flow.flowOn\n\nfun main() = kotlinx.coroutines.runBlocking {\n    flow { emit(\"پردازش\") }.flowOn(Dispatchers.Default).collect { println(it) }\n}\n// Kotlin lesson 746: flowOn()",
        "خروجی نمونه:\nپردازش\nنکته: خروجی نمونهٔ درس «flowOn()» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(747,
        "StateFlow",
        "این درس به موضوع «StateFlow» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["StateFlow: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "StateFlow: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.flow.*\n\nfun main() = runBlocking {\n    val state = MutableStateFlow(\"idle\")\n    val history = mutableListOf<String>()\n    val job = launch {\n        state.collect { history.add(it) }\n    }\n    delay(50)\n    state.value = \"loading\"\n    delay(20)\n    state.update { \"ready\" }\n    delay(20)\n    job.cancel()\n    println(state.value)\n    println(history)\n}\n// Kotlin lesson 747: StateFlow",
        "ready\n[idle, loading, ready]\nنکته: مثال درس «StateFlow» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(748,
        "MutableStateFlow",
        "این درس به موضوع «MutableStateFlow» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["MutableStateFlow: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "MutableStateFlow: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.MutableStateFlow\n\nfun main() {\n    val state = MutableStateFlow(0)\n    state.value = 5\n    println(state.value)\n}\n// Kotlin lesson 748: MutableStateFlow",
        "خروجی نمونه:\n5\nنکته: خروجی نمونهٔ درس «MutableStateFlow» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(749,
        "SharedFlow",
        "این درس به موضوع «SharedFlow» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["SharedFlow: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "SharedFlow: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.flow.*\n\nfun main() = runBlocking {\n    val shared = MutableSharedFlow<Int>(replay = 1)\n    val received = mutableListOf<Int>()\n    val job = launch {\n        shared.collect { received.add(it) }\n    }\n    delay(20)\n    shared.emit(1)\n    delay(20)\n    shared.emit(2)\n    delay(20)\n    job.cancel()\n    println(received)\n    println(shared.replayCache)\n}\n// Kotlin lesson 749: SharedFlow",
        "[1, 2]\n[2]\nنکته: مثال درس «SharedFlow» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

    add(750,
        "MutableSharedFlow",
        "این درس به موضوع «MutableSharedFlow» در بخش Flow می‌پردازد. Flow API، cold و hot flow، builderهای flow، flowOf، asFlow، emit و collect، عملگرهای map/filter/transform/onEach، catch/retry، combine/zip و flatMapها، buffer/conflate، flowOn، StateFlow و SharedFlow و mutableها را یاد می‌گیرید.",
        ["MutableSharedFlow: نوع جریان داده و اینکه سرد است یا داغ و چگونه جمع‌آوری می‌شود را مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "MutableSharedFlow: Flow به‌طور پیش‌فرض سرد است و تا collect فراخوانی نشود اجرا نمی‌شود؛ flowOn تغییر dispatcher بالادستی را کنترل می‌کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک flow بسازید، با filter و map پردازش و در runBlocking جمع‌آوری کنید."],
        "import kotlinx.coroutines.flow.MutableSharedFlow\nimport kotlinx.coroutines.launch\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val events = MutableSharedFlow<String>()\n    val job = launch { events.collect { println(\"رویداد: $it\") } }\n    events.emit(\"شروع\")\n    kotlinx.coroutines.delay(50)\n    job.cancel()\n}\n// Kotlin lesson 750: MutableSharedFlow",
        "خروجی نمونه:\nرویداد: شروع\nنکته: خروجی نمونهٔ درس «MutableSharedFlow» را با کد مقایسه کنید.",
        "برای وضعیت جاری UI از StateFlow و برای رویدادهای چندمصرف‌کننده از SharedFlow استفاده کنید و buffer/conflate را آگاهانه انتخاب نمایید.",
        "kotlin");

})();
