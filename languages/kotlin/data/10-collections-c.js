(function () {
    const add = kotlinGroup('Kotlin Arrays and Collections');

    add(236, 'Map Creation', 'Mapها با mapOf، mutableMapOf، emptyMap، hashMapOf، linkedMapOf و buildMap ساخته می‌شوند. برای ساختن جفت کلید-مقدار از عملگر to یا سازندهٔ Pair استفاده می‌کنیم.',
        ['mapOf("a" to 1) نقشهٔ فقط‌خواندنی می‌سازد.', 'mutableMapOf نقشهٔ قابل تغییر تولید می‌کند.', 'linkedMapOf ترتیب درج کلیدها را حفظ می‌کند.'],
        String.raw`fun main() {
    val readonly = mapOf("one" to 1, "two" to 2)
    val mutable = mutableMapOf<String, Int>()
    mutable["three"] = 3
    val linked = linkedMapOf("b" to 2, "a" to 1)
    val built = buildMap {
        put("x", 10)
        put("y", 20)
    }
    println(readonly)
    println(mutable)
    println(linked)
    println(built)
}`,
        String.raw`{one=1, two=2}
{three=3}
{b=2, a=1}
{x=10, y=20}`,
        'اگر نوع کلید و مقدار از زمینه مشخص است، می‌توانید type parameter را در mutableMapOf حذف کنید.');

    add(237, 'Read-Only Maps', 'نوع Map فقط خواندن را فراهم می‌کند و متدهای put و remove ندارد. مانند سایر مجموعه‌ها، این یک نمای فقط‌خواندنی است و تغییر از طریق ارجاع MutableMap به همان شیء قابل مشاهده است.',
        ['map[key] مقدار یا null را برمی‌گرداند.', 'size، containsKey و entries در دسترس‌اند.', 'mapOf یک Map فقط‌خواندنی برمی‌گرداند.'],
        String.raw`fun describe(settings: Map<String, String>) {
    println(settings["theme"] ?: "default")
    println(settings.containsKey("font"))
    println(settings.size)
}

fun main() {
    val config = mapOf("theme" to "dark", "font" to "sans")
    describe(config)
}`,
        String.raw`dark
true
2`,
        'برای جلوگیری از تغییر ناخواسته، تابع‌ها را با نوع Map بگیرید نه MutableMap.');

    add(238, 'Mutable Maps', 'نقشهٔ قابل تغییر یا MutableMap امکان افزودن، حذف و به‌روزرسانی کلیدها را فراهم می‌کند. مهم‌ترین عملیات آن put، remove، clear و getOrPut هستند.',
        ['map[key] = value مقدار را اضافه یا جایگزین می‌کند.', 'remove کلید را حذف می‌کند.', 'getOrPut در صورت نبود کلید مقدار جدید می‌سازد و ذخیره می‌کند.'],
        String.raw`fun main() {
    val scores = mutableMapOf("Sara" to 10)
    scores["Ali"] = 20
    scores["Sara"] = 15
    scores.remove("Ali")
    println(scores)
    val count = scores.getOrPut("Reza") { 5 }
    println(count)
    println(scores)
}`,
        String.raw`{Sara=15}
5
{Sara=15, Reza=5}`,
        'برای ساخت مقدار فقط در صورت نبود کلید، getOrPut از بررسی دستی و جلوگیری از کد تکراری بهتر است.');

    add(239, 'Map Keys and Values', 'هر Map دو نمای اصلی دارد: keys مجموعهٔ کلیدها و values مجموعهٔ مقدارها. مقدارها می‌توانند تکراری باشند اما کلیدها یکتا هستند.',
        ['keys از نوع Set است و ترتیب کلیدها را دارد.', 'values از نوع Collection است و ممکن است تکراری داشته باشد.', 'با getValue می‌توان مقدار را گرفت و در نبود کلید استثنا ایجاد کرد.'],
        String.raw`fun main() {
    val ages = linkedMapOf("Sara" to 25, "Ali" to 30, "Reza" to 25)
    println(ages.keys)
    println(ages.values)
    println(ages.getValue("Ali"))
    println(ages.getOrDefault("Mina", 0))
    println(ages.getOrElse("Mina") { -1 })
}`,
        String.raw`[Sara, Ali, Reza]
[25, 30, 25]
30
0
-1`,
        'اگر نبود کلید در منطق شما عادی است، از getOrDefault یا getOrElse استفاده کنید نه getValue.');

    add(240, 'Map Entries', 'هر جفت کلید-مقدار در Map به‌صورت Map.Entry نمایش داده می‌شود و مجموعهٔ آن‌ها با entries در دسترس است. هر Entry دارای ویژگی‌های key و value است و قابل destructuring است.',
        ['map.entries مجموعه‌ای از Entryها را می‌دهد.', 'می‌توان entry را به‌صورت val (key, value) باز کرد.', 'Entryها در پیمایش از ترتیب Map پیروی می‌کنند.'],
        String.raw`fun main() {
    val items = mapOf("apple" to 3, "banana" to 5)
    val first = items.entries.first()
    val (key, value) = first
    println("$key -> $value")
    for ((name, count) in items) {
        println("$name: $count")
    }
}`,
        String.raw`apple -> 3
apple: 3
banana: 5`,
        'با entries می‌توانید روی کلید و مقدار همزمان در یک حلقهٔ واحد پیمایش کنید.');

    add(241, 'Map Operations', 'عملیات متداول Map شامل جستجو با containsKey و containsValue، حذف با remove، فیلتر کردن و ادغام با putAll است. MutableMap متدهای تغییردهنده را دارد.',
        ['containsKey بررسی می‌کند کلید وجود دارد.', 'containsValue وجود یک مقدار را بررسی می‌کند.', 'putAll چند جفت را یکجا اضافه می‌کند.'],
        String.raw`fun main() {
    val scores = mutableMapOf("Sara" to 10, "Ali" to 20)
    scores.putAll(mapOf("Reza" to 15, "Sara" to 12))
    println(scores)
    println(scores.containsKey("Ali"))
    println(scores.containsValue(99))
    println(scores.getOrPut("Mina") { 0 })
    println(scores)
}`,
        String.raw`{Sara=12, Ali=20, Reza=15}
true
false
0
{Sara=12, Ali=20, Reza=15, Mina=0}`,
        'put و putAll مقدار کلید موجود را بازنویسی می‌کنند؛ اگر این رفتار را نمی‌خواهید، ابتدا containsKey را بررسی کنید.');

    add(242, 'Map Iteration', 'پیمایش Map می‌تواند روی entries، keys یا values انجام شود. رایج‌ترین روش، حلقهٔ for با destructuring روی entries است تا کلید و مقدار همزمان در دسترس باشند.',
        ['for ((k, v) in map) هر جفت را می‌دهد.', 'map.forEach { (k, v) -> ... } شکل تابعی پیمایش است.', 'پیمایش keys یا values وقتی فقط یکی از طرفین لازم است کافی است.'],
        String.raw`fun main() {
    val prices = linkedMapOf("book" to 100, "pen" to 20, "bag" to 200)
    for ((item, price) in prices) {
        println("$item = $price")
    }
    prices.forEach { (item, price) ->
        println("$item costs $price")
    }
    println(prices.keys.joinToString(", "))
    println(prices.values.sum())
}`,
        String.raw`book = 100
pen = 20
bag = 200
book costs 100
pen costs 20
bag costs 200
book, pen, bag
320`,
        'در حین پیمایش Map، ساختار آن را تغییر ندهید؛ در صورت نیاز ابتدا کلیدها یا entries را در لیست کپی کنید.');

    add(243, 'Map Transformations', 'Mapها با توابعی مانند mapKeys، mapValues، filterKeys و filterValues تبدیل می‌شوند. نتیجه یک Map جدید است و نقشهٔ اصلی تغییر نمی‌کند.',
        ['mapValues فقط مقدارها را تغییر می‌دهد و کلیدها را نگه می‌دارد.', 'mapKeys کلیدها را تبدیل می‌کند و در صورت تکراری شدن کلید، مقدار آخر غالب می‌شود.', 'filterKeys و filterValues زیرمجموعه می‌سازند.'],
        String.raw`fun main() {
    val ages = mapOf("sara" to 25, "ali" to 30)
    println(ages.mapValues { it.value + 1 })
    println(ages.mapKeys { it.key.uppercase() })
    println(ages.filterKeys { it.startsWith("s") })
    println(ages.filterValues { it >= 30 })
    println(ages.entries.associate { it.key to it.value * 2 })
}`,
        String.raw`{sara=26, ali=31}
{SARA=25, ALI=30}
{sara=25}
{ali=30}
{sara=50, ali=60}`,
        'در صورت تبدیل کلیدها، مطمئن شوید که کلیدهای جدید تکراری نباشند تا داده از دست نرود.');

    add(244, 'Collection Destructuring', 'کاتلین اجازه می‌دهد عناصر List، Entryهای Map و جفت‌های withIndex را به‌صورت تجزیه‌ای در متغیرها باز کنید. این کار پیمایش کد را کوتاه می‌کند و برای مجموعه‌های تا پنج عنصر در دسترس است.',
        ['val (a, b, c) = listOf(1, 2, 3) عناصر لیست را در سه متغیر قرار می‌دهد.', 'Map.Entry با (key, value) باز می‌شود.', 'withIndex جفت‌های (index, value) تولید می‌کند.'],
        String.raw`fun main() {
    val (a, b, c) = listOf(10, 20, 30)
    println("$a $b $c")
    for ((index, value) in listOf("x", "y").withIndex()) {
        println("$index:$value")
    }
    val (key, value) = mapOf("k" to 9).entries.first()
    println("$key=$value")
}`,
        String.raw`10 20 30
0:x
1:y
k=9`,
        'برای عنصرهای بی‌استفاده از _ کمک بگیرید؛ مانند val (first, _) = pair.');

    add(245, 'Collection Extension Functions', 'کتابخانهٔ استاندارد کاتلین مجموعه بزرگی از توابع توسعه برای مجموعه‌ها دارد که کد را فشرده و گویا می‌کند: distinct، distinctBy، associateBy، sumOf و partition از آن جمله‌اند.',
        ['distinctBy عناصر یکتا بر اساس کلید را نگه می‌دارد.', 'associateBy یک لیست را به Map تبدیل می‌کند.', 'sumOf مجموع مقدار محاسبه‌شده را برمی‌گرداند.'],
        String.raw`fun main() {
    val words = listOf("apple", "ant", "banana", "berry")
    println(words.distinctBy { it.first() })
    val users = listOf("Sara", "Ali", "Reza")
    println(users.associateBy { it.first() })
    println(users.sumOf { it.length })
    val (long, short) = words.partition { it.length > 4 }
    println(long)
    println(short)
}`,
        String.raw`[apple, banana]
{S=Sara, A=Ali, R=Reza}
11
[apple, banana, berry]
[ant]`,
        'قبل از نوشتن حلقهٔ دستی، بررسی کنید که تابع آماده‌ای برای عملیات مجموعه وجود داشته باشد.');

    add(246, 'Kotlin Sequences', 'دنباله یا Sequence نوعی مجموعهٔ تنبل (lazy) است که عناصر آن تنها هنگام درخواست پردازش می‌شوند. این ویژگی برای زنجیره‌های طولانی عملیات روی داده‌های بزرگ حافظه و زمان کمتری مصرف می‌کند.',
        ['Sequence عناصر را تک‌به‌تک پردازش می‌کند نه مرحله‌به‌مرحله.', 'عملیات میانی مانند map و filter تنبل می‌مانند.', 'عملیات پایانی مانند toList یا first باعث اجرا می‌شوند.'],
        String.raw`fun main() {
    val numbers = sequenceOf(1, 2, 3, 4, 5)
    val result = numbers.filter { it % 2 == 1 }.map { it * 10 }.toList()
    println(result)
}`,
        String.raw`[10, 30, 50]`,
        'برای زنجیره‌های کوتاه و مجموعه‌های کوچک، Sequence سربار اضافه دارد و List کافی است.');

    add(247, 'Sequence Creation', 'دنباله‌ها با sequenceOf، asSequence و generateSequence ساخته می‌شوند. generateSequence برای دنباله‌های نامتناهی با تابع تولید عنصر بعدی کاربرد دارد.',
        ['sequenceOf مقادیر مشخص را در Sequence قرار می‌دهد.', 'list.asSequence لیست را به نمای تنبل تبدیل می‌کند.', 'generateSequence تا پایان تابع یا null ادامه می‌یابد.'],
        String.raw`fun main() {
    val simple = sequenceOf(1, 2, 3)
    println(simple.toList())
    val fromList = listOf(4, 5).asSequence()
    println(fromList.map { it * 2 }.toList())
    val powers = generateSequence(1) { it * 2 }.take(5).toList()
    println(powers)
    val countdown = generateSequence(3) { if (it > 1) it - 1 else null }.toList()
    println(countdown)
}`,
        String.raw`[1, 2, 3]
[8, 10]
[1, 2, 4, 8, 16]
[3, 2, 1]`,
        'از generateSequence بدون take یا شرط پایان مراقب باشید؛ دنباله می‌تواند بی‌پایان باشد.');

    add(248, 'Sequence Operations', 'عملیات Sequence به دو دستهٔ میانی و پایانی تقسیم می‌شوند. عملیات میانی مثل map، filter و take دنبالهٔ جدید می‌سازند و تنبل‌اند؛ عملیات پایانی مثل toList، first و count اجرا را آغاز می‌کنند.',
        ['عملیات میانی تا زمان اجرای عملیات پایانی اجرا نمی‌شوند.', 'هر عنصر از تمام مراحل میانی عبور می‌کند.', 'می‌توان چند عملیات پایانی را جداگانه اجرا کرد، اما هر بار از ابتدا محاسبه می‌شود.'],
        String.raw`fun main() {
    val seq = (1..100).asSequence()
        .filter { it % 5 == 0 }
        .map { it * 2 }
    println(seq.take(4).toList())
    println(seq.count())
    println(seq.first())
}`,
        String.raw`[10, 20, 30, 40]
20
10`,
        'اگر نتیجهٔ Sequence را چند بار مصرف می‌کنید، آن را یک بار به List تبدیل و ذخیره کنید.');

    add(249, 'Lazy Evaluation', 'ارزیابی تنبل یعنی عملیات تا زمانی که نتیجه‌ای واقعاً نیاز نشود اجرا نمی‌شوند. Sequence با این ویژگی می‌تواند از محاسبات غیرضروری و ساخت لیست‌های میانی جلوگیری کند.',
        ['بدون عملیات پایانی هیچ کاری در Sequence انجام نمی‌شود.', 'take باعث می‌شود پردازش بعد از رسیدن به تعداد لازم متوقف شود.', 'در List عملیات هر مرحله فوری اجرا می‌شود.'],
        String.raw`fun main() {
    val seq = sequenceOf(1, 2, 3, 4).map {
        println("mapping $it")
        it * 10
    }
    println("before terminal")
    println(seq.take(2).toList())
}`,
        String.raw`before terminal
mapping 1
mapping 2
[10, 20]`,
        'برای دنباله‌های بزرگ، ارزیابی تنبل می‌تواند هزینهٔ محاسبه را به‌شدت کاهش دهد.');

    add(250, 'Sequence vs Collection', 'List عملیات را فوری و مرحله‌به‌مرحله روی مجموعه‌های میانی اجرا می‌کند، در حالی که Sequence آن‌ها را تنبل و عنصر‌به‌عنصر پردازش می‌کند. انتخاب بین آن‌ها به اندازهٔ داده و طول زنجیره بستگی دارد.',
        ['برای مجموعه‌های کوچک، List سریع‌تر و ساده‌تر است.', 'برای زنجیره‌های طولانی روی داده‌های بزرگ، Sequence حافظهٔ کمتری مصرف می‌کند.', 'نتیجهٔ Sequence را می‌توان با toList یا toSet به مجموعه تبدیل کرد.'],
        String.raw`fun main() {
    val listResult = (1..10).map { it * 2 }.filter { it > 10 }
    val seqResult = (1..10).asSequence().map { it * 2 }.filter { it > 10 }.toList()
    println(listResult)
    println(seqResult)
    println(listResult == seqResult)
}`,
        String.raw`[12, 14, 16, 18, 20]
[12, 14, 16, 18, 20]
true`,
        'Sequence را به‌عنوان بهینه‌سازی وقتی زنجیره عملیات چندمرحله‌ای و داده بزرگ است در نظر بگیرید.');

    add(251, 'Sequence Processing', 'پردازش Sequence شامل زنجیره‌ای از عملیات میانی و یک عملیات پایانی است. می‌توان دنباله‌ای تولید کرد، شرط گذاشت، مقادیر را تبدیل کرد و سپس در جایی که لازم است مصرف نمود.',
        ['عملیات‌های میانی را کوتاه و قابل خواندن بنویسید.', 'عملیات‌های پایانی را در پایان زنجیره قرار دهید.', 'برای محاسبات سنگین، به‌جای List از Sequence استفاده کنید.'],
        String.raw`fun main() {
    val evenSquares = generateSequence(1) { it + 1 }
        .filter { it % 2 == 0 }
        .map { it * it }
        .take(4)
        .toList()
    println(evenSquares)

    val names = listOf("Sara", "Ali", "Reza", "Mina")
    val shortNames = names.asSequence()
        .filter { it.length <= 3 }
        .map { it.uppercase() }
        .toList()
    println(shortNames)
}`,
        String.raw`[4, 16, 36, 64]
[ALI]`,
        'برای خروجی قابل بازتولید، ترتیب عملیات take و filter را طوری بچینید که منطق برنامه را دقیقاً بیان کند.');

    add(252, 'Kotlin Iterators', 'هر مجموعه یا شیء قابل پیمایش در کاتلین می‌تواند یک Iterator برگرداند که امکان پیمایش عناصر را یکی‌یکی فراهم می‌کند. حلقهٔ for در واقع از همین Iterator استفاده می‌کند.',
        ['iterator() یک شیء Iterator برمی‌گرداند.', 'Iterator متدهای hasNext و next دارد.', 'پیمایش دستی با while برای پیاده‌سازی الگوریتم‌های خاص مفید است.'],
        String.raw`fun main() {
    val items = listOf("a", "b", "c")
    val iterator = items.iterator()
    while (iterator.hasNext()) {
        val item = iterator.next()
        println(item)
    }
}`,
        String.raw`a
b
c`,
        'اگر نیاز به پیمایش ساده دارید، for و forEach خواناتر از Iterator دستی هستند.');

    add(253, 'Iterator', 'Iterator رابط استاندارد پیمایش است که دو عضو اصلی دارد: hasNext برای بررسی وجود عنصر بعدی و next برای دریافت آن. پس از پایان عناصر، next نباید صدا زده شود.',
        ['hasNext بدون تغییر موقعیت، وجود عنصر بعدی را بررسی می‌کند.', 'next عنصر بعدی را برمی‌گرداند و موقعیت را جلو می‌برد.', 'به‌ندرت لازم است Iterator را دستی پیاده‌سازی کنید.'],
        String.raw`fun main() {
    val numbers = listOf(10, 20, 30)
    val it = numbers.iterator()
    var sum = 0
    while (it.hasNext()) {
        sum += it.next()
    }
    println(sum)
}`,
        String.raw`60`,
        'هنگام استفاده از Iterator دستی، همیشه قبل از next() از hasNext() مطمئن شوید.');

    add(254, 'MutableIterator', 'MutableIterator نسخه‌ای از Iterator است که متد remove دارد و به شما اجازه می‌دهد عنصر آخرین بار برگردانده‌شده را در حین پیمایش حذف کنید. این روش برای حذف امن عناصر در مجموعه‌های تغییرپذیر استفاده می‌شود.',
        ['remove آخرین عنصری را که next برگردانده حذف می‌کند.', 'حذف مستقیم مجموعه در حین پیمایش may خطای ConcurrentModificationException بدهد.', 'MutableIterator روی MutableCollection در دسترس است.'],
        String.raw`fun main() {
    val numbers = mutableListOf(1, 2, 3, 4, 5, 6)
    val iterator = numbers.iterator()
    while (iterator.hasNext()) {
        if (iterator.next() % 2 == 0) {
            iterator.remove()
        }
    }
    println(numbers)
}`,
        String.raw`[1, 3, 5]`,
        'در Kotlin 1.9+ می‌توان از removeAll یا retainAll نیز برای همین کار استفاده کرد.');

    add(255, 'ListIterator', 'ListIterator نوعی Iterator دوطرفه برای List است که می‌تواند جلو و عقب حرکت کند و عملیات add و set را انجام دهد. از listIterator() یا listIterator(index) به دست می‌آید.',
        ['hasPrevious و previous امکان حرکت به عقب را می‌دهند.', 'set مقدار آخرین عنصر برگردانده‌شده را تغییر می‌دهد.', 'add عنصر جدید را در موقعیت cursor درج می‌کند.'],
        String.raw`fun main() {
    val list = mutableListOf(1, 2, 3)
    val it = list.listIterator()
    println(it.next())
    it.next()
    it.set(20)
    println(it.previous())
    println(list)
    it.add(99)
    println(list)
}`,
        String.raw`1
20
[1, 20, 3]
[1, 99, 20, 3]`,
        'ListIterator برای ویرایش هم‌زمان لیست در حین پیمایش دوطرفه بسیار کاربردی است، اما کد را پیچیده می‌کند.');
})();
