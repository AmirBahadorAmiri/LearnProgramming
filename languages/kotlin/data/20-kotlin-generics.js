(function () {
    const add = kotlinGroup("20. Kotlin Generics");

    add(381,
        "Introduction to Generics",
        "این درس به موضوع «Introduction to Generics» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Introduction to Generics: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Generics: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "class Box<T>(val value: T)\n\nfun main() {\n    val intBox = Box(10)\n    val textBox = Box(\"سلام\")\n    println(intBox.value)\n    println(textBox.value)\n}\n// Kotlin lesson 381: Introduction to Generics",
        "خروجی نمونه:\n10\nسلام\nنکته: خروجی درس «Introduction to Generics» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(382,
        "Generic Classes",
        "این درس به موضوع «Generic Classes» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Generic Classes: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generic Classes: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "class PairBox<A, B>(val first: A, val second: B) {\n    fun describe(): String = \"$first / $second\"\n}\n\nfun main() {\n    val box = PairBox(\"age\", 25)\n    println(box.first)\n    println(box.second)\n    println(box.describe())\n}\n// Kotlin lesson 382: Generic Classes",
        "age\n25\nage / 25\nنکته: مثال درس «Generic Classes» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(383,
        "Generic Functions",
        "این درس به موضوع «Generic Functions» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Generic Functions: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generic Functions: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun <T> identity(value: T): T = value\n\nfun <T> firstOrNull(list: List<T>): T? = list.firstOrNull()\n\nfun main() {\n    println(identity(5))\n    println(identity(\"text\"))\n    println(firstOrNull(listOf(1, 2, 3)))\n    println(firstOrNull(emptyList<String>()))\n}\n// Kotlin lesson 383: Generic Functions",
        "5\ntext\n1\nnull\nنکته: مثال درس «Generic Functions» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(384,
        "Generic Interfaces",
        "این درس به موضوع «Generic Interfaces» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Generic Interfaces: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generic Interfaces: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "interface Repository<T> {\n    fun findById(id: Int): T?\n    fun save(item: T)\n}\n\nclass InMemoryRepo<T> : Repository<T> {\n    private val items = mutableListOf<T>()\n    override fun findById(id: Int): T? = items.getOrNull(id)\n    override fun save(item: T) { items.add(item) }\n}\n\nfun main() {\n    val repo = InMemoryRepo<String>()\n    repo.save(\"first\")\n    println(repo.findById(0))\n    println(repo.findById(5))\n}\n// Kotlin lesson 384: Generic Interfaces",
        "first\nnull\nنکته: مثال درس «Generic Interfaces» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(385,
        "Generic Properties",
        "این درس به موضوع «Generic Properties» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Generic Properties: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generic Properties: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "class Container<T> {\n    var value: T? = null\n}\n\nfun main() {\n    val container = Container<Int>()\n    container.value = 42\n    println(container.value)\n}\n// Kotlin lesson 385: Generic Properties",
        "خروجی نمونه:\n42\nنکته: خروجی درس «Generic Properties» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(386,
        "Generic Type Parameters",
        "این درس به موضوع «Generic Type Parameters» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Generic Type Parameters: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generic Type Parameters: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun <T> identity(value: T): T = value\n\nfun main() {\n    println(identity(5))\n    println(identity(\"متن\"))\n}\n// Kotlin lesson 386: Generic Type Parameters",
        "خروجی نمونه:\n5\nمتن\nنکته: خروجی درس «Generic Type Parameters» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(387,
        "Multiple Type Parameters",
        "این درس به موضوع «Multiple Type Parameters» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Multiple Type Parameters: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multiple Type Parameters: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "class PairBox<A, B>(val first: A, val second: B)\n\nfun main() {\n    val pair = PairBox(1, \"یک\")\n    println(\"${pair.first} -> ${pair.second}\")\n}\n// Kotlin lesson 387: Multiple Type Parameters",
        "خروجی نمونه:\n1 -> یک\nنکته: خروجی درس «Multiple Type Parameters» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(388,
        "Generic Constraints",
        "این درس به موضوع «Generic Constraints» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Generic Constraints: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generic Constraints: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun <T : Comparable<T>> largest(a: T, b: T): T = if (a >= b) a else b\n\nfun main() {\n    println(largest(3, 9))\n    println(largest(\"الف\", \"ب\"))\n}\n// Kotlin lesson 388: Generic Constraints",
        "خروجی نمونه:\n9\nب\nنکته: خروجی درس «Generic Constraints» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(389,
        "Upper Bounds",
        "این درس به موضوع «Upper Bounds» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Upper Bounds: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Upper Bounds: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun <T : Number> sumList(items: List<T>): Double {\n    var total = 0.0\n    for (item in items) {\n        total += item.toDouble()\n    }\n    return total\n}\n\nfun main() {\n    println(sumList(listOf(1, 2, 3)))\n    println(sumList(listOf(1.5, 2.5)))\n}\n// Kotlin lesson 389: Upper Bounds",
        "6.0\n4.0\nنکته: مثال درس «Upper Bounds» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(390,
        "Multiple Upper Bounds",
        "این درس به موضوع «Multiple Upper Bounds» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Multiple Upper Bounds: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Multiple Upper Bounds: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "interface Named { val name: String }\ninterface Aged { val age: Int }\n\nfun <T> describe(value: T): String where T : Named, T : Aged =\n    \"${value.name}: ${value.age}\"\n\ndata class Person(override val name: String, override val age: Int) : Named, Aged\n\nfun main() {\n    println(describe(Person(\"سارا\", 25)))\n}\n// Kotlin lesson 390: Multiple Upper Bounds",
        "خروجی نمونه:\nسارا: 25\nنکته: خروجی درس «Multiple Upper Bounds» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(391,
        "Type Projections",
        "این درس به موضوع «Type Projections» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Type Projections: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Type Projections: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun printAll(values: Array<*>) {\n    values.forEach { println(it) }\n}\n\nfun main() {\n    printAll(arrayOf(1, 2, \"سه\"))\n}\n// Kotlin lesson 391: Type Projections",
        "خروجی نمونه:\n1\n2\nسه\nنکته: خروجی درس «Type Projections» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(392,
        "Declaration-Site Variance",
        "این درس به موضوع «Declaration-Site Variance» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Declaration-Site Variance: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Declaration-Site Variance: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "interface Source<out T> {\n    fun next(): T\n}\n\ninterface Sink<in T> {\n    fun put(item: T)\n}\n\nfun main() {\n    val source: Source<String> = object : Source<String> {\n        override fun next(): String = \"item\"\n    }\n    val anySource: Source<Any> = source\n    println(anySource.next())\n}\n// Kotlin lesson 392: Declaration-Site Variance",
        "item\nنکته: مثال درس «Declaration-Site Variance» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(393,
        "in Keyword",
        "این درس به موضوع «in Keyword» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["in Keyword: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "in Keyword: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "interface Consumer<in T> {\n    fun consume(value: T)\n}\n\nclass AnyConsumer : Consumer<Any> {\n    override fun consume(value: Any) = println(value)\n}\n\nfun main() {\n    val consumer: Consumer<String> = AnyConsumer()\n    consumer.consume(\"سلام\")\n}\n// Kotlin lesson 393: in Keyword",
        "خروجی نمونه:\nسلام\nنکته: خروجی درس «in Keyword» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(394,
        "out Keyword",
        "این درس به موضوع «out Keyword» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["out Keyword: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "out Keyword: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "interface Producer<out T> {\n    fun produce(): T\n}\n\nclass TextProducer : Producer<String> {\n    override fun produce() = \"متن\"\n}\n\nfun main() {\n    val producer: Producer<Any> = TextProducer()\n    println(producer.produce())\n}\n// Kotlin lesson 394: out Keyword",
        "خروجی نمونه:\nمتن\nنکته: خروجی درس «out Keyword» را با نمونهٔ بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(395,
        "Covariance",
        "این درس به موضوع «Covariance» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Covariance: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Covariance: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun printAll(items: List<Any>) {\n    for (item in items) {\n        println(item)\n    }\n}\n\nfun main() {\n    val names: List<String> = listOf(\"Sara\", \"Ali\")\n    printAll(names)\n    val nums: List<Int> = listOf(1, 2)\n    printAll(nums)\n}\n// Kotlin lesson 395: Covariance",
        "Sara\nAli\n1\n2\nنکته: مثال درس «Covariance» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(396,
        "Contravariance",
        "این درس به موضوع «Contravariance» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Contravariance: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Contravariance: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "class Consumer<in T> {\n    fun consume(value: T) {\n        println(\"Consumed: $value\")\n    }\n}\n\nfun main() {\n    val anyConsumer = Consumer<Any>()\n    val stringConsumer: Consumer<String> = anyConsumer\n    stringConsumer.consume(\"Hello\")\n}\n// Kotlin lesson 396: Contravariance",
        "Consumed: Hello\nنکته: مثال درس «Contravariance» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(397,
        "Invariance",
        "این درس به موضوع «Invariance» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Invariance: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Invariance: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun main() {\n    val strings = mutableListOf(\"a\", \"b\")\n    val anyList: List<Any> = strings\n    println(anyList)\n    val copy: MutableList<Any> = strings.toMutableList()\n    copy.add(42)\n    println(copy)\n}\n// Kotlin lesson 397: Invariance",
        "[a, b]\n[a, b, 42]\nنکته: مثال درس «Invariance» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(398,
        "Star Projections",
        "این درس به موضوع «Star Projections» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Star Projections: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Star Projections: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun printSize(list: List<*>) {\n    println(\"size=\" + list.size)\n    println(list.firstOrNull())\n}\n\nfun main() {\n    printSize(listOf(1, 2, 3))\n    printSize(listOf(\"a\", \"b\"))\n    val map: Map<*, *> = mapOf(\"x\" to 1)\n    println(map.size)\n}\n// Kotlin lesson 398: Star Projections",
        "size=3\n1\nsize=2\na\n1\nنکته: مثال درس «Star Projections» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(399,
        "Type Erasure",
        "این درس به موضوع «Type Erasure» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Type Erasure: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Type Erasure: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "fun main() {\n    val strings: List<String> = listOf(\"a\", \"b\")\n    val ints: List<Int> = listOf(1, 2)\n    println(strings is List<*>)\n    println(ints is List<*>)\n    println(strings.javaClass == ints.javaClass)\n}\n// Kotlin lesson 399: Type Erasure",
        "true\ntrue\ntrue\nنکته: مثال درس «Type Erasure» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

    add(400,
        "Reified Type Parameters",
        "این درس به موضوع «Reified Type Parameters» در بخش جنریک‌ها می‌پردازد. کلاس، تابع و اینترفیس جنریک، پارامترهای نوع، محدودیت‌ها، upper boundهای چندگانه، projection، واریانس و in/out، covariance، contravariance، invariance، star projection، type erasure و reified را یاد می‌گیرید.",
        ["Reified Type Parameters: پارامتر نوع و محدودیت‌های آن را قبل از تعریف جنریک مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Reified Type Parameters: واریانس جایگاه استفاده از نوع را مشخص می‌کند و type erasure باعث محدودیت بررسی نوع در runtime می‌شود. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک کلاس جنریک با upper bound بسازید و واریانس آن را با out یا in تنظیم کنید."],
        "inline fun <reified T> isInstance(value: Any): Boolean = value is T\n\ninline fun <reified T> filterByType(values: List<Any>): List<T> {\n    return values.filterIsInstance<T>()\n}\n\nfun main() {\n    println(isInstance<String>(\"Kotlin\"))\n    println(isInstance<Int>(\"Kotlin\"))\n    println(filterByType<String>(listOf(\"a\", 1, \"b\", 2)))\n}\n// Kotlin lesson 400: Reified Type Parameters",
        "true\nfalse\n[a, b]\nنکته: مثال درس «Reified Type Parameters» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "تا حد امکان از جنریک‌های ساده و bounded استفاده کنید و برای reified به inline function نیاز دارید.",
        "kotlin");

})();
