(function () {
    const add = kotlinGroup('Kotlin Arrays and Collections');

    add(214, 'Collection Aggregation', 'تجمیع یعنی محاسبهٔ یک مقدار از همهٔ عناصر مجموعه؛ مانند sum، average، count، minOrNull، maxOrNull، fold و reduce. این توابع بخش مهمی از پردازش داده در کاتلین هستند.',
        ['fold مقدار اولیه می‌گیرد و می‌تواند نوع نتیجه را تغییر دهد.', 'reduce مقدار اولیه ندارد و از اولین عنصر شروع می‌کند.', 'average فقط برای مجموعهٔ عددی معنا دارد و Double برمی‌گرداند.'],
        String.raw`fun main() {
    val numbers = listOf(2, 4, 6, 8)
    println(numbers.sum())
    println(numbers.average())
    println(numbers.reduce { acc, n -> acc + n })
    println(numbers.fold(10) { acc, n -> acc + n })
    println(numbers.count { it > 4 })
}`,
        String.raw`20
5.0
20
30
2`,
        'برای مجموعهٔ خالی reduce خطا می‌دهد؛ در داده‌های نامشخص fold یا reduceOrNull ایمن‌تر است.');

    add(215, 'Collection Ordering', 'مرتب‌سازی مجموعه با sorted، sortedBy، sortedDescending و sortedWith انجام می‌شود. این توابع مجموعهٔ جدید می‌سازند و ترتیب مجموعهٔ اصلی را تغییر نمی‌دهند.',
        ['sortedBy با یک کلید مرتب‌سازی می‌کند.', 'sortedWith مقایسه‌گر سفارشی می‌گیرد.', 'برای مرتب‌سازی درجا روی MutableList از sortWith یا sortBy استفاده کنید.'],
        String.raw`fun main() {
    val numbers = listOf(5, 2, 8, 1)
    println(numbers.sorted())
    println(numbers.sortedDescending())
    val words = listOf("bb", "a", "ccc")
    println(words.sortedBy { it.length })
    println(words.sortedByDescending { it.length })
    println(numbers.sortedWith(compareBy<Int> { it % 2 }.thenBy { it }))
}`,
        String.raw`[1, 2, 5, 8]
[8, 5, 2, 1]
[a, bb, ccc]
[ccc, bb, a]
[2, 8, 1, 5]`,
        'اگر چند معیار مرتب‌سازی دارید، compareBy را با thenBy زنجیره کنید.');

    add(216, 'Collection Searching', 'جستجو در مجموعه با توابعی مانند find، first، firstOrNull، indexOf، contains و any انجام می‌شود. بیشتر این توابع شرط یا عنصر مورد جستجو را می‌گیرند.',
        ['find اولین عنصری را که شرط را برآورده کند برمی‌گرداند.', 'indexOf اندیس اولین وقوع یا -۱ می‌دهد.', 'firstOrNull به‌جای خطا در نبود نتیجه null برمی‌گرداند.'],
        String.raw`fun main() {
    val numbers = listOf(3, 7, 12, 18)
    println(numbers.find { it > 10 })
    println(numbers.indexOf(12))
    println(numbers.contains(7))
    println(numbers.firstOrNull { it > 100 })
    println(numbers.any { it % 2 == 0 })
}`,
        String.raw`12
2
true
null
true`,
        'در جستجوهای احتمالی از find و firstOrNull استفاده کنید تا نبود نتیجه باعث استثنا نشود.');

    add(217, 'Collection Element Access', 'دسترسی به عناصر مجموعه با first، last، elementAt، getOrNull و یا اندیس انجام می‌شود. برای مجموعه‌های نامرتب مانند Set نمی‌توان از اندیس استفاده کرد.',
        ['first و last به ترتیب عنصر اول و آخر را می‌دهند.', 'elementAt اندیس‌دار روی List و Set کار می‌کند.', 'getOrNull دسترسی امن بدون استثنا است.'],
        String.raw`fun main() {
    val items = listOf("a", "b", "c")
    println(items.first())
    println(items.last())
    println(items.elementAt(1))
    println(items.getOrNull(10))
    println(items.singleOrNull())
}`,
        String.raw`a
c
b
null
null`,
        'first و last روی مجموعهٔ خالی استثنا می‌دهند؛ نسخه‌های firstOrNull و lastOrNull را برای داده‌های اختیاری انتخاب کنید.');

    add(218, 'Collection Plus and Minus Operators', 'عملگرهای + و - روی مجموعه‌ها نسخهٔ جدیدی از مجموعه می‌سازند. + عنصر یا مجموعه را اضافه می‌کند و - عنصر یا مجموعه‌ای را حذف می‌کند.',
        ['list + element عنصر را به انتها اضافه می‌کند.', 'list + other مجموعهٔ دیگر را الحاق می‌کند.', 'list - element همهٔ عناصر برابر آن را حذف می‌کند.'],
        String.raw`fun main() {
    val base = listOf(1, 2, 3)
    println(base + 4)
    println(base + listOf(4, 5))
    println(base - 2)
    println(base - listOf(1, 3))
    println(setOf(1, 2) + setOf(2, 3))
}`,
        String.raw`[1, 2, 3, 4]
[1, 2, 3, 4, 5]
[1, 3]
[2]
[1, 2, 3]`,
        'عملگر + روی Set عناصر تکراری را حذف می‌کند؛ نتیجهٔ مطلوب را با نوع مجموعه هماهنگ انتخاب کنید.');

    add(219, 'Collection Predicates', 'پرس‌وجوهای predicates بررسی می‌کنند که آیا عناصر مجموعه شرطی را دارند یا نه. any، all و none مقدار Boolean می‌دهند و count تعداد عناصر مطابق شرط را برمی‌گرداند.',
        ['any اگر حداقل یک عنصر شرط را برقرار کند true است.', 'all اگر همهٔ عناصر شرط را برقرار کنند true است.', 'none اگر هیچ عنصری شرط را برقرار نکند true است.'],
        String.raw`fun main() {
    val numbers = listOf(2, 4, 6, 8)
    println(numbers.any { it > 7 })
    println(numbers.all { it % 2 == 0 })
    println(numbers.none { it < 0 })
    println(numbers.count { it >= 6 })
    println(emptyList<Int>().all { it > 0 })
}`,
        String.raw`true
true
true
2
true`,
        'برای مجموعهٔ خالی، all و none همیشه true هستند؛ این رفتار را در منطق برنامه در نظر بگیرید.');

    add(220, 'Collection Processing', 'پردازش مجموعه ترکیبی از توابع تکه‌بندی، پنجره‌بندی، تقسیم و جفت‌سازی است. chunked، windowed، partition و zipWithNext ابزارهای مفیدی برای تحلیل داده‌های ترتیبی هستند.',
        ['chunked(n) مجموعه را به قطعه‌های nتایی تقسیم می‌کند.', 'windowed(n) پنجره‌های لغزان می‌سازد.', 'partition به دو مجموعهٔ مطابق و نامطابق تقسیم می‌کند.'],
        String.raw`fun main() {
    val numbers = listOf(1, 2, 3, 4, 5)
    println(numbers.chunked(2))
    println(numbers.windowed(3))
    println(numbers.partition { it % 2 == 0 })
    println(numbers.zipWithNext())
}`,
        String.raw`[[1, 2], [3, 4], [5]]
[[1, 2, 3], [2, 3, 4], [3, 4, 5]]
([2, 4], [1, 3, 5])
[(1, 2), (2, 3), (3, 4), (4, 5)]`,
        'windowed برای محاسبهٔ میانگین متحرک و chunked برای ارسال دسته‌ای داده مفیدند.');

    add(221, 'Kotlin Lists', 'لیست یا List مجموعه‌ای ترتیبی و اندیس‌دار است که عناصر تکراری را نیز می‌پذیرد. کاتلین List فقط‌خواندنی و MutableList قابل تغییر دارد و پیاده‌سازی‌های رایج آن ArrayList و LinkedList هستند.',
        ['ترتیب در List حفظ می‌شود.', 'عناصر تکراری مجاز هستند.', 'دسترسی با اندیس O(1) در ArrayList انجام می‌شود.'],
        String.raw`fun main() {
    val list = listOf("Sara", "Ali", "Sara")
    println(list.size)
    println(list[0])
    println(list.indexOf("Sara"))
    println(list.lastIndexOf("Sara"))
    println("Ali" in list)
}`,
        String.raw`3
Sara
0
2
true`,
        'وقتی یکتایی مهم است Set و وقتی نگاشت کلید-مقدار لازم است Map انتخاب کنید.');

    add(222, 'List Creation', 'لیست‌ها با listOf، mutableListOf، emptyList، ArrayList و buildList ساخته می‌شوند. listOf لیست فقط‌خواندنی و mutableListOf لیست قابل تغییر می‌سازد.',
        ['listOf(args) لیست فقط‌خواندنی می‌سازد.', 'mutableListOf(args) لیست تغییرپذیر می‌سازد.', 'buildList برای ساخت شرطی و مرحله‌ای لیست مناسب است.'],
        String.raw`fun main() {
    val readonly = listOf(1, 2, 3)
    val mutable = mutableListOf("a", "b")
    mutable.add("c")
    val built = buildList {
        add(10)
        if (true) add(20)
    }
    println(readonly)
    println(mutable)
    println(built)
}`,
        String.raw`[1, 2, 3]
[a, b, c]
[10, 20]`,
        'برای لیست خالی بدون عنصر، emptyList<Int>() یا mutableListOf<Int>() با نوع مشخص بنویسید.');

    add(223, 'Read-Only Lists', 'نوع List فقط خواندن را تضمین می‌کند و متدهای تغییردهنده ندارد. با این حال، اگر همان شیء به‌صورت MutableList در جای دیگری ارجاع داشته باشد، ممکن است تغییر کند.',
        ['List اجازهٔ add و set را نمی‌دهد.', 'می‌توان List را با listOf یا mutableListOf ساخته و به نوع List تبدیل کرد.', 'برای امنیت بیشتر، کپی فقط‌خواندنی یا ساختار تغییرناپذیر استفاده کنید.'],
        String.raw`fun printItems(items: List<String>) {
    for (item in items) {
        println(item)
    }
}

fun main() {
    val source = mutableListOf("Sara", "Ali")
    printItems(source)
    source.add("Reza")
    printItems(source)
}`,
        String.raw`Sara
Ali
Sara
Ali
Reza`,
        'نمای فقط‌خواندنی از یک MutableList مانع تغییر از بیرون نمی‌شود؛ اگر نیاز به جداسازی دارید کپی بگیرید.');

    add(224, 'Mutable Lists', 'لیست قابل تغییر یا MutableList امکان افزودن، حذف، جایگزینی و پاک کردن عناصر را می‌دهد. این نوع برای وقتی است که مجموعه باید در طول برنامه تغییر کند.',
        ['add عنصر به انتها اضافه می‌کند.', 'removeAt عنصر را با اندیس حذف می‌کند.', 'clear همهٔ عناصر را پاک می‌کند.'],
        String.raw`fun main() {
    val tasks = mutableListOf("learn", "code")
    tasks.add("test")
    tasks.removeAt(0)
    tasks[0] = "build"
    println(tasks)
    tasks.clear()
    println(tasks.isEmpty())
}`,
        String.raw`[build, test]
true`,
        'اگر مجموعه فقط تغییر می‌کند اما ترتیب اهمیتی ندارد، MutableSet گزینهٔ سبک‌تری است.');

    add(225, 'List Elements', 'عناصر List با اندیس از صفر تا size-1 در دسترس‌اند و می‌توان آن‌ها را با get، [] و elementAt خواند. در MutableList می‌توان با اندیس مقدار را جایگزین کرد.',
        ['list[2] عنصر سوم را می‌دهد.', 'first و last عناصر دو سر را برمی‌گردانند.', 'در MutableList عملگر [] در سمت چپ انتساب قابل استفاده است.'],
        String.raw`fun main() {
    val numbers = mutableListOf(10, 20, 30)
    println(numbers[1])
    numbers[1] = 99
    println(numbers)
    println(numbers.first())
    println(numbers.last())
    println(numbers.getOrNull(5))
}`,
        String.raw`20
[10, 99, 30]
10
30
null`,
        'برای جلوگیری از خطای اندیس در ورودی‌های نامطمئن از getOrNull استفاده کنید.');

    add(226, 'List Operations', 'عملیات رایج List شامل add، addAll، remove، removeAt، contains، indexOf، subList و reverse هستند. این عملیات هم روی Listهای فقط‌خواندنی (خواندن) و هم روی MutableListها (تغییر) کاربرد دارند.',
        ['addAll چند عنصر را با هم اضافه می‌کند.', 'subList نمای بخشی از لیست را برمی‌گرداند.', 'contains و indexOf برای جستجو استفاده می‌شوند.'],
        String.raw`fun main() {
    val list = mutableListOf(1, 2, 3)
    list.addAll(listOf(4, 5))
    list.remove(2)
    println(list)
    println(list.subList(1, 3))
    println(list.indexOf(4))
    println(list.contains(5))
}`,
        String.raw`[1, 3, 4, 5]
[3, 4]
2
true`,
        'subList یک نمای زنده است؛ اگر لیست اصلی تغییر کند، نمای حاصل نیز می‌تواند تغییر کند. برای کپی از toList استفاده کنید.');

    add(227, 'List Iteration', 'پیمایش List با for، forEach، forEachIndexed و iterator انجام می‌شود. چون List ترتیب دارد، اندیس‌ها معنای مشخصی دارند و پیمایش ترتیبی قابل پیش‌بینی است.',
        ['for (item in list) هر عنصر را به ترتیب می‌دهد.', 'forEachIndexed اندیس را نیز در اختیار می‌گذارد.', 'برای پیمایش معکوس از asReversed یا indices نزولی استفاده کنید.'],
        String.raw`fun main() {
    val names = listOf("Sara", "Ali", "Reza")
    for (i in names.indices) {
        println("$i -> " + names[i])
    }
    names.forEachIndexed { index, name ->
        print("$index:$name ")
    }
    println()
    for (name in names.reversed()) {
        print("$name ")
    }
    println()
}`,
        String.raw`0 -> Sara
1 -> Ali
2 -> Reza
0:Sara 1:Ali 2:Reza 
Reza Ali Sara `,
        'اگر در حین پیمایش عنصر حذف می‌کنید، از removeIf یا iterator استفاده کنید تا خطای هم‌روندی رخ ندهد.');

    add(228, 'List Sorting', 'مرتب‌سازی List با sorted، sortedBy، sortedDescending و sortedWith انجام می‌شود. برای MutableList می‌توان از sort، sortBy و reverse درجا استفاده کرد.',
        ['sortedBy بر اساس مقدار محاسبه‌شده مرتب می‌کند.', 'sortWith مقایسه‌گر سفارشی می‌گیرد.', 'reverse ترتیب عناصر را برمی‌گرداند.'],
        String.raw`fun main() {
    val numbers = mutableListOf(3, 1, 4, 2)
    println(numbers.sorted())
    numbers.sort()
    println(numbers)
    numbers.reverse()
    println(numbers)
    val words = listOf("kiwi", "apple", "banana")
    println(words.sortedBy { it.length })
}`,
        String.raw`[1, 2, 3, 4]
[1, 2, 3, 4]
[4, 3, 2, 1]
[kiwi, apple, banana]`,
        'مرتب‌سازی پایدار است: عناصری که از نظر کلید برابرند ترتیب نسبی خود را حفظ می‌کنند.');

    add(229, 'Kotlin Sets', 'مجموعه یا Set مجموعه‌ای از عناصر یکتاست که تکراری نمی‌پذیرد. Set ترتیب مشخصی ندارد مگر اینکه از پیاده‌سازی مرتب یا حفظ‌کنندهٔ ورود مانند LinkedHashSet استفاده شود.',
        ['افزودن عنصر تکراری تأثیری ندارد.', 'contains معمولاً سریع‌تر از List است.', 'Set برای عضویت و حذف تکراری‌ها کاربرد دارد.'],
        String.raw`fun main() {
    val numbers = setOf(1, 2, 3, 2, 1)
    println(numbers)
    println(numbers.size)
    println(4 in numbers)
    val unique = listOf(1, 1, 2, 3, 3).toSet()
    println(unique)
}`,
        String.raw`[1, 2, 3]
3
false
[1, 2, 3]`,
        'اگر ترتیب درج اهمیت دارد، linkedSetOf و اگر ترتیب طبیعی می‌خواهید sortedSetOf را انتخاب کنید.');

    add(230, 'Set Creation', 'Setها با setOf، mutableSetOf، hashSetOf، linkedSetOf و sortedSetOf ساخته می‌شوند. هر پیاده‌سازی ویژگی‌های متفاوتی از نظر ترتیب و کارایی دارد.',
        ['setOf مجموعهٔ فقط‌خواندنی می‌سازد.', 'linkedSetOf ترتیب درج را حفظ می‌کند.', 'sortedSetOf عناصر را مرتب نگه می‌دارد.'],
        String.raw`fun main() {
    val readonly = setOf("a", "b")
    val mutable = mutableSetOf(1, 2)
    val linked = linkedSetOf("first", "second")
    val sorted = sortedSetOf(3, 1, 2)
    println(readonly)
    println(mutable)
    println(linked)
    println(sorted)
}`,
        String.raw`[a, b]
[1, 2]
[first, second]
[1, 2, 3]`,
        'HashSet سریع‌ترین جستجوی عمومی است، اما ترتیب را تضمین نمی‌کند؛ برای خروجی مرتب از LinkedHashSet یا sortedSetOf استفاده کنید.');

    add(231, 'Read-Only Sets', 'نوع Set فقط خواندن و بررسی عضویت را فراهم می‌کند و متدهای تغییردهنده ندارد. مانند List، این فقط‌خواندنی بودن نمای مجموعه است و اگر منبع تغییر کند، محتوا تغییر می‌کند.',
        ['Set از add و remove پشتیبانی نمی‌کند.', 'contains، size و iteration در دسترس هستند.', 'setOf() یک Set فقط‌خواندنی می‌سازد.'],
        String.raw`fun hasPermission(permissions: Set<String>, required: String): Boolean {
    return required in permissions
}

fun main() {
    val perms = setOf("read", "write")
    println(hasPermission(perms, "write"))
    println(hasPermission(perms, "delete"))
    println(perms.size)
}`,
        String.raw`true
false
2`,
        'پارامتر توابع را تا حد امکان Set یا List فقط‌خواندنی بگیرید تا وابستگی به تغییرپذیری کم شود.');

    add(232, 'Mutable Sets', 'MutableSet امکان افزودن و حذف عناصر را می‌دهد و از add، remove، addAll و retainAll پشتیبانی می‌کند. add روی عنصر تکراری false برمی‌گرداند.',
        ['add عنصر جدید را اضافه می‌کند و نتیجهٔ Boolean می‌دهد.', 'removeIf و retainAll برای حذف دسته‌ای مناسب‌اند.', 'clear همهٔ عناصر را پاک می‌کند.'],
        String.raw`fun main() {
    val tags = mutableSetOf("kotlin", "android")
    println(tags.add("kotlin"))
    println(tags.add("backend"))
    tags.remove("android")
    println(tags)
    tags.addAll(listOf("web", "kotlin"))
    println(tags)
}`,
        String.raw`false
true
[kotlin, backend]
[kotlin, backend, web]`,
        'نتیجهٔ add نشان می‌دهد عنصر واقعاً جدید بوده است یا از قبل وجود داشته.');

    add(233, 'Set Operations', 'عملیات مجموعه‌ای شامل اجتماع (union)، اشتراک (intersect)، تفاضل (subtract) و عملگرهای + و - است. این عملیات مجموعهٔ جدید تولید می‌کنند.',
        ['union همهٔ عناصر دو مجموعه را یکتا برمی‌گرداند.', 'intersect عناصر مشترک را می‌دهد.', 'subtract عناصری را می‌دهد که در مجموعهٔ اول هستند و در دومی نیستند.'],
        String.raw`fun main() {
    val a = setOf(1, 2, 3)
    val b = setOf(2, 3, 4)
    println(a union b)
    println(a intersect b)
    println(a subtract b)
    println(a + b)
    println(a - b)
}`,
        String.raw`[1, 2, 3, 4]
[2, 3]
[1]
[1, 2, 3, 4]
[1]`,
        'ترتیب نتیجه در Set معمولاً ترتیب درج در مجموعهٔ اول است و نباید به آن به‌عنوان قرارداد قطعی تکیه کنید.');

    add(234, 'Set Elements', 'دسترسی به عناصر Set شامل first، last، contains، size و elementAt است. چون Set اندیس‌گذاری‌شده نیست، دسترسی اندیسی هزینهٔ خطی دارد.',
        ['first و last به اولین و آخرین عنصر در ترتیب پیمایش دسترسی می‌دهند.', 'contains برای بررسی عضویت استفاده می‌شود.', 'elementAt در Set روی ترتیب پیمایش عمل می‌کند.'],
        String.raw`fun main() {
    val set = linkedSetOf("a", "b", "c")
    println(set.size)
    println(set.contains("b"))
    println(set.first())
    println(set.last())
    println(set.elementAt(1))
}`,
        String.raw`3
true
a
c
b`,
        'خروجی random در هر اجرا متفاوت است؛ آن را فقط برای انتخاب تصادفی واقعی به کار ببرید.');

    add(235, 'Kotlin Maps', 'نقشه یا Map مجموعه‌ای از جفت‌های کلید-مقدار است که هر کلید یکتا به یک مقدار نگاشت می‌شود. Map از Collection ارث نمی‌برد، اما پیمایش و توابع پردازشی مشابه دارد.',
        ['کلیدها یکتا هستند و مقدار تکراری مجاز است.', 'دسترسی به مقدار با map[key] انجام می‌شود.', 'mapOf و mutableMapOf رایج‌ترین سازنده‌ها هستند.'],
        String.raw`fun main() {
    val ages = mapOf("Sara" to 25, "Ali" to 30)
    println(ages["Sara"])
    println(ages["Reza"])
    println(ages.size)
    println(ages.keys)
    println(ages.values)
}`,
        String.raw`25
null
2
[Sara, Ali]
[25, 30]`,
        'وقتی کلید در Map وجود ندارد، map[key] مقدار null برمی‌گرداند؛ برای مقدار پیش‌فرض از getOrDefault یا getOrElse استفاده کنید.');
})();
