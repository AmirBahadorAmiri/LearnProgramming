(function () {
    const add = kotlinGroup('Kotlin Arrays and Collections');

    add(192, 'Kotlin Arrays', 'آرایه مجموعه‌ای با اندازهٔ ثابت و هم‌نوع است که عناصر آن با اندیس از صفر قابل دسترسی‌اند. کاتلین برای آرایه‌های شیء از Array و برای انواع ابتدایی از IntArray، DoubleArray و غیره استفاده می‌کند.',
        ['اندازهٔ آرایه پس از ساخت تغییر نمی‌کند.', 'اندیس‌گذاری آرایه از صفر تا size-1 است.', 'برای چاپ محتوای آرایه از contentToString یا joinToString استفاده کنید.'],
        String.raw`fun main() {
    val numbers = arrayOf(10, 20, 30)
    println(numbers.contentToString())
    println(numbers.size)
    println(numbers[1])
}`,
        String.raw`[10, 20, 30]
3
20`,
        'اگر به مجموعه‌ای با اندازهٔ پویا نیاز دارید، از MutableList یا ArrayList استفاده کنید.');

    add(193, 'Array Declaration', 'آرایه را می‌توان با استنتاج نوع یا با نوع صریح تعریف کرد. اعلان آرایه نوع عناصر و [] را نشان می‌دهد، مانند Array<String> یا IntArray.',
        ['val arr = arrayOf(1, 2, 3) نوع Array<Int> را استنتاج می‌کند.', 'می‌توان نوع را صریح نوشت: val arr: Array<String>.', 'برای آرایهٔ خالی باید نوع مشخص باشد.'],
        String.raw`fun main() {
    val names: Array<String> = arrayOf("Sara", "Ali")
    val empty: Array<Int> = emptyArray()
    val scores: IntArray = intArrayOf(10, 20)
    println(names.contentToString())
    println(empty.size)
    println(scores.contentToString())
}`,
        String.raw`[Sara, Ali]
0
[10, 20]`,
        'آرایهٔ خالی بدون مشخص کردن نوع قابل استنتاج نیست؛ از emptyArray<String>() استفاده کنید.');

    add(194, 'Array Creation', 'آرایه‌ها با توابعی مانند arrayOf، arrayOfNulls، Array و توابع اختصاصی نوع‌های ابتدایی ساخته می‌شوند. Array(size) { ... } هر عنصر را با لامبدا می‌سازد.',
        ['arrayOf مقادیر داده‌شده را در آرایه می‌گذارد.', 'Array(n) { index -> ... } آرایه‌ای با n عنصر می‌سازد.', 'arrayOfNulls(n) آرایه‌ای از nullها با نوع مشخص تولید می‌کند.'],
        String.raw`fun main() {
    val fromValues = arrayOf("a", "b", "c")
    val squares = Array(5) { i -> i * i }
    val nullable = arrayOfNulls<String>(2)
    println(fromValues.contentToString())
    println(squares.contentToString())
    println(nullable.contentToString())
}`,
        String.raw`[a, b, c]
[0, 1, 4, 9, 16]
[null, null]`,
        'در Array(size) { ... } مقدار index از صفر تا size-1 در اختیار لامبدا قرار می‌گیرد.');

    add(195, 'Array Initialization', 'مقداردهی اولیهٔ آرایه می‌تواند همزمان با ساخت یا با استفاده از اندیس انجام شود. آرایه‌های ابتدایی به‌طور پیش‌فرض مقدار صفر دارند و آرایه‌های شیء به‌طور پیش‌فرض null هستند.',
        ['arrayOfNulls و Array با مقداردهی اولیه کار می‌کنند.', 'IntArray(3) مقادیر صفر دارد.', 'می‌توان عناصر را پس از ساخت با حلقه مقداردهی کرد.'],
        String.raw`fun main() {
    val flags = BooleanArray(3)
    val names = arrayOfNulls<String>(3)
    for (i in names.indices) {
        names[i] = "User $i"
    }
    println(flags.contentToString())
    println(names.contentToString())
}`,
        String.raw`[false, false, false]
[User 0, User 1, User 2]`,
        'آرایه‌های ابتدایی را همیشه با تابع نوع مانند intArrayOf یا IntArray بسازید تا boxing اضافه نداشته باشید.');

    add(196, 'Access Array Elements', 'به عناصر آرایه با عملگر [] و اندیس دسترسی داریم. اندیس باید بین 0 و size-1 باشد؛ در غیر این صورت خطای ArrayIndexOutOfBoundsException رخ می‌دهد.',
        ['numbers[0] اولین عنصر را برمی‌گرداند.', 'numbers.indices بازهٔ معتبر اندیس‌ها را می‌دهد.', 'getOrNull دسترسی امن بدون استثنا را ممکن می‌کند.'],
        String.raw`fun main() {
    val numbers = intArrayOf(5, 10, 15, 20)
    println(numbers[0])
    println(numbers[3])
    println(numbers.getOrNull(10))
    println(numbers.first())
    println(numbers.last())
}`,
        String.raw`5
20
null
5
20`,
        'برای جلوگیری از خطای اندیس، به‌جای پیمایش دستی از حلقهٔ for با indices یا withIndex استفاده کنید.');

    add(197, 'Modify Array Elements', 'عناصر آرایه قابل تغییرند و می‌توان مقدار آن‌ها را با اندیس عوض کرد. خود آرایه تغییرناپذیر نیست؛ فقط اندازهٔ آن ثابت می‌ماند.',
        ['numbers[1] = 99 مقدار عنصر دوم را تغییر می‌دهد.', 'می‌توان روی همهٔ عناصر با حلقه اعمال تغییر کرد.', 'آرایه‌های IntArray و Array هر دو mutable هستند.'],
        String.raw`fun main() {
    val numbers = intArrayOf(1, 2, 3)
    numbers[1] = 20
    for (i in numbers.indices) {
        numbers[i] = numbers[i] * 10
    }
    println(numbers.contentToString())
}`,
        String.raw`[10, 200, 30]`,
        'هنگام تغییر هم‌زمان عناصر، متغیر اندیس را در محدودهٔ درست نگه دارید.');

    add(198, 'Array Size', 'ویژگی size تعداد عناصر آرایه را برمی‌گرداند و lastIndex برابر size-1 است. این مقادیر برای حلقه‌های اندیس‌محور و بررسی محدوده ضروری‌اند.',
        ['size همیشه مقدار نامنفی دارد.', 'lastIndex برای آرایهٔ خالی -1 است.', 'اندیس‌های معتبر با indices نمایش داده می‌شوند.'],
        String.raw`fun main() {
    val numbers = arrayOf(4, 8, 15, 16)
    println(numbers.size)
    println(numbers.lastIndex)
    println(numbers.indices)
    val empty = emptyArray<Int>()
    println(empty.lastIndex)
}`,
        String.raw`4
3
0..3
-1`,
        'برای پیمایش از numbers.indices یا for (n in numbers) استفاده کنید و از hardcode کردن اندازه بپرهیزید.');

    add(199, 'Array Iteration', 'برای پیمایش آرایه می‌توان از حلقهٔ for روی عناصر، روی اندیس‌ها یا با withIndex استفاده کرد. for (item in array) ساده‌ترین و امن‌ترین حالت است.',
        ['for (n in numbers) عناصر را پیمایش می‌کند.', 'for (i in numbers.indices) به اندیس نیاز دارد.', 'forEach و forEachIndexed نیز در دسترس‌اند.'],
        String.raw`fun main() {
    val names = arrayOf("Sara", "Ali", "Reza")
    for (name in names) {
        println(name)
    }
    for ((index, name) in names.withIndex()) {
        println("$index: $name")
    }
}`,
        String.raw`Sara
Ali
Reza
0: Sara
1: Ali
2: Reza`,
        'اگر به اندیس نیاز ندارید، از حلقهٔ سادهٔ روی عناصر استفاده کنید تا کد کوتاه‌تر باشد.');

    add(200, 'Array Functions', 'آرایه‌ها از توابع کتابخانهٔ استاندارد مانند sum، max، min، contains، joinToString، map و filter پشتیبانی می‌کنند. این توابع اغلب آرایه را تغییر نمی‌دهند و نتیجهٔ جدید می‌سازند.',
        ['sum و average برای آرایه‌های عددی کاربرد دارند.', 'contains برای بررسی وجود مقدار استفاده می‌شود.', 'map و filter خروجی List یا آرایهٔ جدید می‌دهند.'],
        String.raw`fun main() {
    val numbers = intArrayOf(5, 2, 9, 1)
    println(numbers.sum())
    println(numbers.maxOrNull())
    println(numbers.minOrNull())
    println(numbers.contains(9))
    println(numbers.joinToString("-"))
    val doubled = numbers.map { it * 2 }
    println(doubled)
}`,
        String.raw`17
9
1
true
5-2-9-1
[10, 4, 18, 2]`,
        'برای آرایه‌های خالی، توابعی مانند max و min خطا می‌دهند؛ ابتدا isEmpty را بررسی کنید.');

    add(201, 'Array Sorting', 'آرایه‌ها را می‌توان با sort (مرتب‌سازی درجا) یا sortedArray و sorted (تولید آرایهٔ جدید) مرتب کرد. برای سفارشی‌سازی ترتیب از sortedWith و comparator استفاده می‌شود.',
        ['sort روی آرایهٔ قابل تغییر اثر می‌گذارد.', 'sortedArray نسخهٔ مرتبشدهٔ جدید برمی‌گرداند.', 'sortedDescending ترتیب نزولی می‌دهد.'],
        String.raw`fun main() {
    val numbers = arrayOf(3, 1, 4, 2)
    val sorted = numbers.sortedArray()
    println(sorted.contentToString())
    numbers.sort()
    println(numbers.contentToString())
    println(numbers.sortedDescending())
}`,
        String.raw`[1, 2, 3, 4]
[1, 2, 3, 4]
[4, 3, 2, 1]`,
        'مراقب باشید sort آرایهٔ اصلی را تغییر می‌دهد؛ اگر نسخهٔ اصلی لازم است از sortedArray استفاده کنید.');

    add(202, 'Multidimensional Arrays', 'آرایهٔ چندبعدی در کاتلین معمولاً آرایه‌ای از آرایه‌هاست که با Array(rows) { Array(cols) { ... } } ساخته می‌شود. به هر عنصر با دو اندیس دسترسی دارید.',
        ['Array(2) { Array(3) { 0 } } ماتریس ۲ در ۳ می‌سازد.', 'اندیس اول سطر و اندیس دوم ستون را مشخص می‌کند.', 'برای ماتریس‌ها می‌توان از IntArray و Array<IntArray> استفاده کرد.'],
        String.raw`fun main() {
    val matrix = Array(2) { row -> Array(3) { col -> row * 3 + col } }
    for (row in matrix) {
        println(row.contentToString())
    }
    println(matrix[1][2])
}`,
        String.raw`[0, 1, 2]
[3, 4, 5]
5`,
        'برای ماتریس‌های عددی، Array(rows) { IntArray(cols) } حافظهٔ کمتری مصرف می‌کند.');

    add(203, 'Primitive Type Arrays', 'برای جلوگیری از هزینهٔ boxing، کاتلین آرایه‌های ابتدایی اختصاصی دارد: IntArray، LongArray، ShortArray، ByteArray، FloatArray، DoubleArray، CharArray و BooleanArray.',
        ['intArrayOf (1, 2, 3) یک IntArray می‌سازد.', 'IntArray(5) آرایه‌ای با پنج صفر می‌سازد.', 'این آرایه‌ها در تعامل با جاوا نیز به آرایهٔ ابتدایی تبدیل می‌شوند.'],
        String.raw`fun main() {
    val ints = intArrayOf(1, 2, 3)
    val doubles = DoubleArray(3) { (it + 1) * 1.5 }
    val chars = charArrayOf('a', 'b', 'c')
    println(ints.contentToString())
    println(doubles.contentToString())
    println(chars.joinToString(""))
}`,
        String.raw`[1, 2, 3]
[1.5, 3.0, 4.5]
abc`,
        'برای عملکرد بهتر و سازگاری با جاوا، در داده‌های عددی از همین آرایه‌های ابتدایی استفاده کنید.');

    add(204, 'Kotlin Collections', 'مجموعه‌ها ساختارهای داده‌ای انعطاف‌پذیری برای گروه‌بندی چند مقدار هستند. کاتلین سه خانوادهٔ اصلی دارد: List (ترتیبی و اندیس‌دار)، Set (بدون تکرار) و Map (کلید-مقدار).',
        ['List ترتیب عناصر را حفظ می‌کند و تکراری مجاز است.', 'Set عناصر یکتا نگه می‌دارد.', 'Map هر کلید را به یک مقدار نگاشت می‌کند.'],
        String.raw`fun main() {
    val list = listOf(1, 2, 2, 3)
    val set = setOf(1, 2, 2, 3)
    val map = mapOf("a" to 1, "b" to 2)
    println(list)
    println(set)
    println(map)
}`,
        String.raw`[1, 2, 2, 3]
[1, 2, 3]
{a=1, b=2}`,
        'کتابخانهٔ مجموعه‌های کاتلین دو نسخهٔ فقط‌خواندنی و قابل تغییر برای هر خانواده دارد.');

    add(205, 'Collection Types', 'خانواده‌های مجموعه در کاتلین شامل List، Set، Map و نسخه‌های Mutable آن‌ها هستند. همهٔ مجموعه‌ها از Iterable ارث می‌برند و از توابع مشترک پیمایش و پردازش پشتیبانی می‌کنند.',
        ['Collection ریشهٔ List و Set است.', 'Map از Collection ارث نمی‌برد اما از توابع مشابه پشتیبانی می‌کند.', 'نسخه‌های Mutable امکان افزودن و حذف عنصر دارند.'],
        String.raw`fun main() {
    val names: List<String> = listOf("Sara", "Ali")
    val unique: Set<Int> = setOf(1, 2, 3)
    val ages: Map<String, Int> = mapOf("Sara" to 25, "Ali" to 30)
    println(names.size)
    println(unique.contains(2))
    println(ages["Sara"])
}`,
        String.raw`2
true
25`,
        'برای انتخاب نوع، به ترتیب، یکتایی و نگاشت کلید-مقدار نیاز خود توجه کنید.');

    add(206, 'Read-Only Collections', 'مجموعه‌های فقط‌خواندنی مانند List، Set و Map فقط اجازهٔ خواندن می‌دهند و متدهای تغییردهنده ندارند. این مجموعه‌ها در واقع نمای فقط‌خواندنی از یک مجموعه هستند و ممکن است در جای دیگری تغییر کنند.',
        ['listOf، setOf و mapOf مجموعه‌های فقط‌خواندنی می‌سازند.', 'نمی‌توان از طریق این نوع‌ها عنصر اضافه یا حذف کرد.', 'نوع فقط‌خواندنی تضمین می‌کند کد شما تغییر ناخواسته انجام ندهد.'],
        String.raw`fun total(items: List<Int>): Int = items.sum()

fun main() {
    val numbers = listOf(1, 2, 3)
    println(total(numbers))
    println(numbers[0])
    println(numbers.size)
}`,
        String.raw`6
1
3`,
        'اگرچه listOf تغییرناپذیر است، برای مجموعه‌ای که واقعاً باید دست‌نخورده بماند از ساختارهای تغییرناپذیر یا کپی دفاعی استفاده کنید.');

    add(207, 'Mutable Collections', 'نسخه‌های Mutable مانند MutableList، MutableSet و MutableMap امکان افزودن، حذف و تغییر عناصر را می‌دهند. این مجموعه‌ها معمولاً با mutableListOf، mutableSetOf و mutableMapOf ساخته می‌شوند.',
        ['add و remove برای تغییر عناصر به کار می‌روند.', 'در Map کلید جدید با put یا [] اضافه می‌شود.', 'می‌توان یک Mutable را به نوع فقط‌خواندنی تبدیل کرد.'],
        String.raw`fun main() {
    val names = mutableListOf("Sara", "Ali")
    names.add("Reza")
    names.remove("Ali")
    println(names)
    val scores = mutableMapOf("Sara" to 10)
    scores["Ali"] = 20
    println(scores)
}`,
        String.raw`[Sara, Reza]
{Sara=10, Ali=20}`,
        'اگر تابعی نیازی به تغییر مجموعه ندارد، پارامتر را از نوع فقط‌خواندنی List یا Set بگیرید.');

    add(208, 'Collection Operations', 'کتابخانهٔ استاندارد کاتلین توابع متنوعی برای پیمایش، فیلتر، تبدیل، مرتب‌سازی و تجمیع مجموعه‌ها فراهم می‌کند. این توابع زنجیره‌ای‌اند و کد را کوتاه و خوانا می‌سازند.',
        ['size، isEmpty و contains پرس‌وجوهای پایه هستند.', 'forEach برای اجرای عمل روی هر عنصر استفاده می‌شود.', 'توابعی مانند filter و map مجموعهٔ جدید می‌سازند.'],
        String.raw`fun main() {
    val numbers = listOf(1, 2, 3, 4, 5)
    println(numbers.size)
    println(numbers.contains(3))
    println(numbers.filter { it % 2 == 0 })
    println(numbers.map { it * it })
    numbers.forEach { print("$it ") }
    println()
}`,
        String.raw`5
true
[2, 4]
[1, 4, 9, 16, 25]
1 2 3 4 5 `,
        'توابع مجموعه‌ای زنجیره‌ای را کوتاه نگه دارید؛ زنجیره‌های طولانی را می‌توان به متغیرهای میانی تفکیک کرد.');

    add(209, 'Collection Iteration', 'پیمایش مجموعه با for، forEach، forEachIndexed و iterator انجام می‌شود. کاتلین برای List اندیس و برای Set ترتیب iteration را در اختیار شما می‌گذارد.',
        ['for (item in collection) ساده‌ترین شکل پیمایش است.', 'forEachIndexed اندیس و مقدار را می‌دهد.', 'برای Map می‌توان روی entries، keys یا values پیمایش کرد.'],
        String.raw`fun main() {
    val fruits = listOf("apple", "banana", "cherry")
    for (fruit in fruits) {
        println(fruit)
    }
    fruits.forEachIndexed { index, fruit ->
        println("$index: $fruit")
    }
}`,
        String.raw`apple
banana
cherry
0: apple
1: banana
2: cherry`,
        'هنگام حذف عنصر از مجموعه در حین پیمایش، از iterator و remove استفاده کنید یا ابتدا کپی بگیرید.');

    add(210, 'Collection Filtering', 'فیلتر کردن مجموعه یعنی انتخاب عناصری که با یک شرط مطابقت دارند. توابع filter، filterNot، filterIndexed و filterIsInstance نسخهٔ جدیدی از مجموعه برمی‌گردانند.',
        ['filter شرط درست را نگه می‌دارد.', 'filterNot شرط را برعکس می‌کند.', 'filterIndexed و filterIsInstance برای اندیس و نوع کاربرد دارند.'],
        String.raw`fun main() {
    val numbers = listOf(1, 2, 3, 4, 5, 6)
    println(numbers.filter { it % 2 == 0 })
    println(numbers.filterNot { it % 2 == 0 })
    println(numbers.filterIndexed { index, _ -> index % 2 == 0 })
    val mixed: List<Any> = listOf(1, "a", 2, "b")
    println(mixed.filterIsInstance<String>())
}`,
        String.raw`[2, 4, 6]
[1, 3, 5]
[1, 3, 5]
[a, b]`,
        'filter همیشه یک مجموعهٔ جدید برمی‌گرداند و مجموعهٔ اصلی را تغییر نمی‌دهد.');

    add(211, 'Collection Mapping', 'تبدیل یا mapping هر عنصر مجموعه را به مقدار جدیدی تبدیل می‌کند. تابع map نتیجهٔ لامبدا را برای هر عنصر برمی‌گرداند و mapIndexed اندیس را هم ارائه می‌دهد.',
        ['map اندازهٔ مجموعه را حفظ می‌کند.', 'mapIndexed برای تبدیل وابسته به اندیس مناسب است.', 'mapNotNull عناصر null حاصل را حذف می‌کند.'],
        String.raw`fun main() {
    val numbers = listOf(1, 2, 3, 4)
    println(numbers.map { it * 10 })
    println(numbers.mapIndexed { index, value -> "$index:$value" })
    val words = listOf("a", "bb", "ccc")
    println(words.mapNotNull { if (it.length > 1) it.uppercase() else null })
}`,
        String.raw`[10, 20, 30, 40]
[0:1, 1:2, 2:3, 3:4]
[BB, CCC]`,
        'تبدیل map را با filter ترکیب کنید تا فقط داده‌های لازم پردازش شوند.');

    add(212, 'Collection Transformation', 'تبدیل مجموعه شامل عملیات‌هایی مانند flatMap، flatten، zip، unzip و associate است که ساختار مجموعه را تغییر می‌دهند. این توابع برای مرتب‌سازی داده‌ها و ساخت Map کاربرد دارند.',
        ['flatMap هر عنصر را به مجموعه تبدیل و همه را صاف می‌کند.', 'zip دو مجموعه را به جفت‌ها تبدیل می‌کند.', 'associate یک Map از عناصر می‌سازد.'],
        String.raw`fun main() {
    val nested = listOf(listOf(1, 2), listOf(3, 4))
    println(nested.flatten())
    println(nested.flatMap { it.map { n -> n * 10 } })
    val names = listOf("Sara", "Ali")
    val ages = listOf(25, 30)
    println(names.zip(ages))
    println(names.associateWith { it.length })
}`,
        String.raw`[1, 2, 3, 4]
[10, 20, 30, 40]
[(Sara, 25), (Ali, 30)]
{Sara=4, Ali=3}`,
        'برای داده‌های تودرتو ابتدا flatMap را در نظر بگیرید تا حلقه‌های تودرتو حذف شوند.');

    add(213, 'Collection Grouping', 'گروه‌بندی مجموعه با groupBy عناصر را بر اساس کلید در Map<List> دسته‌بندی می‌کند. groupingBy نیز امکان محاسبهٔ تجمعی مثل هر تعداد و مجموع را فراهم می‌کند.',
        ['groupBy کلید را از هر عنصر می‌گیرد و لیست عناصر را می‌دهد.', 'groupingBy + eachCount تعداد هر گروه را محاسبه می‌کند.', 'groupingBy + fold برای محاسبات گروهی پیچیده‌تر است.'],
        String.raw`fun main() {
    val words = listOf("apple", "ant", "banana", "berry", "cat")
    val byFirst = words.groupBy { it.first() }
    println(byFirst)
    println(byFirst["a"])
    val counts = words.groupingBy { it.first() }.eachCount()
    println(counts)
}`,
        String.raw`{a=[apple, ant], b=[banana, berry], c=[cat]}
[apple, ant]
{a=2, b=2, c=1}`,
        'groupBy نتیجهٔ کامل را می‌سازد؛ اگر فقط به شمارش یا تجمیع نیاز دارید groupingBy سبک‌تر است.');
})();
