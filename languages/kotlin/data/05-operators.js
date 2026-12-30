(function () {
    const add = kotlinGroup('Kotlin Operators');

    add(73, 'Kotlin Operators', 'عملگرها نمادهایی هستند که روی مقدارها عملیات انجام می‌دهند؛ مانند جمع، مقایسه، منطق و بازه. در کاتلین بسیاری از عملگرها به توابع مشخصی نگاشت می‌شوند و می‌توان آن‌ها را برای کلاس‌های خود بازنویسی کرد.',
        ['عملگرهای حسابی روی اعداد و عملگرهای منطقی روی Boolean کار می‌کنند.', 'عملگرهای مقایسه مقدار Boolean برمی‌گردانند.', 'عملگرها اولویت و ترتیب اجرای مشخصی دارند.'],
        String.raw`fun main() {
    val a = 10
    val b = 3
    println(a + b)
    println(a > b)
    println(a > 5 && b > 1)
}`,
        String.raw`13
true
true`,
        'برای جلوگیری از ابهام در اولویت عملگرها از پرانتز استفاده کنید.');

    add(74, 'Arithmetic Operators', 'عملگرهای حسابی شامل جمع +، تفریق -، ضرب *، تقسیم / و باقیمانده % هستند. نتیجهٔ آن‌ها به نوع عملوندها بستگی دارد؛ تقسیم دو عدد صحیح نتیجهٔ صحیح می‌دهد.',
        ['% باقیماندهٔ تقسیم را برمی‌گرداند.', 'اگر یکی از عملوندها اعشاری باشد نتیجه اعشاری است.', 'عملگر + روی رشته‌ها نیز برای الحاق کار می‌کند.'],
        String.raw`fun main() {
    val a = 17
    val b = 5
    println(a + b)
    println(a - b)
    println(a * b)
    println(a / b)
    println(a % b)
    println(a / 5.0)
}`,
        String.raw`22
12
85
3
2
3.4`,
        'برای نتیجهٔ اعشاری از تقسیم، حداقل یکی از عملوندها را اعشاری کنید.');

    add(75, 'Assignment Operators', 'عملگر تخصیص = مقدار سمت راست را در متغیر سمت چپ ذخیره می‌کند. عملگرهای ترکیبی مانند += و *= عملیات را با تخصیص ترکیب می‌کنند.',
        ['+= مقدار را به متغیر اضافه و نتیجه را ذخیره می‌کند.', 'عملگرهای -=، *=، /= و %= نیز وجود دارند.', 'عملگر = در کاتلین فقط برای var و در زمان مقداردهی val کار می‌کند.'],
        String.raw`fun main() {
    var score = 10
    score += 5
    score -= 3
    score *= 2
    score /= 4
    score %= 4
    println(score)
}`,
        String.raw`2`,
        'عملگرهای ترکیبی کد را کوتاه‌تر می‌کنند و خواندن تغییر مقدار را ساده‌تر می‌سازند.');

    add(76, 'Comparison Operators', 'عملگرهای مقایسه شامل ==، !=، <، <=، > و >= هستند و همیشه مقدار Boolean برمی‌گردانند. این عملگرها برای اعداد، کاراکترها، رشته‌ها و اشیاء قابل مقایسه کار می‌کنند.',
        ['== برابری ساختاری و != نابرابری را بررسی می‌کند.', 'عملگرهای < و > با استفاده از compareTo تعریف می‌شوند.', 'می‌توان نتایج مقایسه را با && و || ترکیب کرد.'],
        String.raw`fun main() {
    val a = 10
    val b = 20
    println(a == b)
    println(a != b)
    println(a < b)
    println(a >= b)
    println("apple" < "banana")
}`,
        String.raw`false
true
true
false
true`,
        'برای مقایسهٔ برابری اشیاء از == استفاده کنید و === را فقط برای بررسی هویت به کار ببرید.');

    add(77, 'Logical Operators', 'عملگرهای منطقی && (و)، || (یا) و ! (نفی) روی مقادیر Boolean عمل می‌کنند. && و || ارزیابی کوتاه‌مدت دارند؛ یعنی در صورت مشخص بودن نتیجه، سمت راست ارزیابی نمی‌شود.',
        ['&& فقط وقتی true است که هر دو طرف true باشند.', '|| وقتی true است که حداقل یک طرف true باشد.', '! مقدار Boolean را برعکس می‌کند.'],
        String.raw`fun isPositiveRange(value: Int): Boolean {
    return value > 0 && value < 100
}

fun main() {
    println(isPositiveRange(50))
    println(!true)
    println(false || true)
    println(false && (10 / 0 > 1))
}`,
        String.raw`true
false
true
false`,
        'ارزیابی کوتاه‌مدت && در شرایطی که بررسی دوم فقط با شرط اول معتبر است بسیار مفید است.');

    add(78, 'Increment Operators', 'عملگر ++ مقدار متغیر را یک واحد افزایش می‌دهد و برای شمارنده‌ها رایج است. کاتلین دو شکل پیش‌افزایش ++x و پس‌افزایش x++ را پشتیبانی می‌کند.',
        ['++x ابتدا مقدار را افزایش می‌دهد و سپس نتیجه را برمی‌گرداند.', 'x++ ابتدا مقدار فعلی را برمی‌گرداند و سپس افزایش می‌دهد.', 'عملگر ++ روی متغیرهای var و برای Int و انواع عددی کار می‌کند.'],
        String.raw`fun main() {
    var count = 5
    println(++count)
    println(count)
    var other = 5
    println(other++)
    println(other)
}`,
        String.raw`6
6
5
6`,
        'در کاتلین ++ به تابع inc() نگاشت می‌شود و روی var قابل استفاده است.');

    add(79, 'Decrement Operators', 'عملگر -- مقدار متغیر را یک واحد کاهش می‌دهد. مانند ++ دو حالت پیش‌کاهش --x و پس‌کاهش x-- دارد که ترتیب برگرداندن مقدار متفاوت است.',
        ['--x ابتدا کاهش می‌دهد و سپس مقدار جدید را برمی‌گرداند.', 'x-- مقدار قدیمی را برمی‌گرداند و سپس کاهش می‌دهد.', 'این عملگر برای شمارش معکوس و حلقه‌ها کاربرد دارد.'],
        String.raw`fun main() {
    var count = 5
    println(--count)
    println(count)
    var other = 5
    println(other--)
    println(other)
}`,
        String.raw`4
4
5
4`,
        'در حلقه‌ها نوشتن i-- یا --i معمولاً تفاوت ظاهری ندارد، اما در عبارت‌های پیچیده دقت کنید.');

    add(80, 'Unary Operators', 'عملگرهای یگانی روی یک عملوند کار می‌کنند و شامل +، -، ! و ++/-- هستند. برای مثال -number مقدار عدد را منفی می‌کند و !flag مقدار Boolean را برعکس می‌کند.',
        ['عملگر - علامت عدد را تغییر می‌دهد.', 'عملگر + برای تأکید بر مثبت بودن است و روی بیشتر انواع اثری ندارد.', '! فقط روی Boolean یا در صورت overload کاربرد دارد.'],
        String.raw`fun main() {
    val number = 7
    println(-number)
    println(+number)
    println(!true)
    val flag = false
    println(!flag)
}`,
        String.raw`-7
7
false
true`,
        'عملگرهای یگانی در تعریف کلاس‌ها با unaryPlus و unaryMinus قابل بارگذاری مجدد هستند.');

    add(81, 'Equality Operators', 'در کاتلین == برابری ساختاری و === برابری هویتی را بررسی می‌کند. برای بیشتر مقایسه‌ها == انتخاب درست است؛ === بررسی می‌کند دو متغیر به یک شیء یکسان اشاره می‌کنند.',
        ['a == b معادل a.equals(b) است.', 'a != b نقیض برابری ساختاری است.', 'a === b تنها وقتی true است که هر دو به یک نشانی حافظه اشاره کنند.'],
        String.raw`fun main() {
    val a = "Kotlin"
    val b = "Kotlin"
    println(a == b)
    println(a === b)
    val c = String(charArrayOf('K', 'o', 't', 'l', 'i', 'n'))
    println(a == c)
    println(a === c)
}`,
        String.raw`true
true
true
false`,
        'برای مقایسهٔ محتوای اشیاء همیشه == را به کار ببرید.');

    add(82, 'Referential Equality', 'برابری ارجاعی با عملگر === بررسی می‌کند که دو متغیر به یک نمونهٔ یکسان در حافظه اشاره کنند. این عملگر برای شناسایی هویت اشیاء و بررسی singleton بودن کاربرد دارد.',
        ['در کاتلین === معادل == در جاوا برای مرجع‌هاست.', 'برای اعداد کوچک ممکن است بهینه‌سازی caching باعث یکسان بودن مرجع شود.', '=== و !== روی مقدارهای null نیز کار می‌کنند.'],
        String.raw`fun main() {
    val first = StringBuilder("Hi")
    val second = StringBuilder("Hi")
    val same = first
    println(first == second)
    println(first === second)
    println(first === same)
}`,
        String.raw`false
false
true`,
        'برای منطق برنامه معمولاً برابری ساختاری کافی است؛ === را فقط وقتی بدانید چه می‌کنید استفاده کنید.');

    add(83, 'Structural Equality', 'برابری ساختاری با == بررسی می‌کند دو شیء از نظر محتوا برابر باشند. این عملگر در واقع تابع equals را فراخوانی می‌کند و کلاس‌های داده پیاده‌سازی مناسبی برای آن دارند.',
        ['data class به‌طور خودکار equals تولید می‌کند.', 'کلاس‌های معمولی باید equals را بازنویسی کنند تا برابری محتوایی درست کار کند.', 'برای مقایسهٔ امن در کد همیشه == را ترجیح دهید.'],
        String.raw`data class User(val id: Int, val name: String)

fun main() {
    val a = User(1, "Sara")
    val b = User(1, "Sara")
    val c = User(2, "Ali")
    println(a == b)
    println(a != c)
    println(a === b)
}`,
        String.raw`true
true
false`,
        'وقتی equals را بازنویسی می‌کنید، hashCode را هم هماهنگ با آن پیاده‌سازی کنید.');

    add(84, 'Identity Checks', 'بررسی هویت یا identity check با === انجام می‌شود و برای تشخیص یکسان بودن نمونه‌ها، مقایسه با null و بررسی singletonها مفید است. این عملگر به محتوای شیء کاری ندارد.',
        ['value === null فقط برای مقادیر null صحیح است.', 'در پیمایش گراف‌ها می‌توان از هویت برای جلوگیری از حلقه استفاده کرد.', 'شیء object همیشه یک نمونهٔ یگانه دارد.'],
        String.raw`object Config {
    var debug = false
}

fun main() {
    val a = Config
    val b = Config
    println(a === b)
    val maybe: String? = null
    println(maybe === null)
}`,
        String.raw`true
true`,
        'برای بررسی null در کاتلین راه‌های idiomatic مثل == null یا ?. وجود دارد؛ === null هم کار می‌کند.');

    add(85, 'In Operator', 'عملگر in بررسی می‌کند که آیا مقداری در یک مجموعه، محدوده یا شیء دیگر وجود دارد. کاتلین in را به تابع contains نگاشت می‌کند و نسخهٔ نفی آن !in است.',
        ['x in listOf(1, 2, 3) عضویت در لیست را بررسی می‌کند.', 'x in 1..10 بررسی می‌کند x در بازه باشد.', 'x !in set نتیجهٔ نفی contains را می‌دهد.'],
        String.raw`fun main() {
    val names = listOf("Sara", "Ali", "Reza")
    println("Ali" in names)
    println("Mina" !in names)
    val age = 25
    println(age in 18..40)
    println('x' in "text")
}`,
        String.raw`true
true
true
true`,
        'برای مجموعه‌های بزرگ، Set جستجوی in سریع‌تری نسبت به List دارد.');

    add(86, 'Range Operators', 'بازه‌ها در کاتلین با ..، until، downTo و step ساخته می‌شوند و می‌توانند در حلقه‌ها و بررسی عضویت استفاده شوند. بازه‌ها با نوع‌های قابل مقایسه مثل Int و Char کار می‌کنند.',
        ['1..5 شامل هر دو سر بازه است.', '1 until 5 شامل ۱ تا ۴ است و ۵ را ندارد.', '5 downTo 1 نزولی است و step فاصلهٔ گام را تعیین می‌کند.'],
        String.raw`fun main() {
    println((1..5).toList())
    println((1 until 5).toList())
    println((5 downTo 1).toList())
    println((1..10 step 3).toList())
}`,
        String.raw`[1, 2, 3, 4, 5]
[1, 2, 3, 4]
[5, 4, 3, 2, 1]
[1, 4, 7, 10]`,
        'جزئیات بیشتر بازه‌ها در درس‌های فصل کنترل جریان آمده است.');

    add(87, 'Operator Precedence', 'اولویت عملگرها تعیین می‌کند کدام عملگر ابتدا ارزیابی شود؛ ضرب و تقسیم قبل از جمع و تفریق، و عملگرهای منطقی پایین‌تر از مقایسه هستند. پرانتز می‌تواند ترتیب را صریح و خوانا کند.',
        ['*، / و % اولویت بالاتری از + و - دارند.', 'عملگرهای مقایسه بالاتر از && و || هستند.', 'عملگر تخصیص کمترین اولویت را دارد.'],
        String.raw`fun main() {
    val result = 2 + 3 * 4
    val grouped = (2 + 3) * 4
    val logic = true || false && false
    val explicit = (true || false) && false
    println(result)
    println(grouped)
    println(logic)
    println(explicit)
}`,
        String.raw`14
20
true
false`,
        'حتی وقتی اولویت را می‌دانید، برای عبارت‌های ترکیبی از پرانتز استفاده کنید.');

    add(88, 'Operator Overloading', 'کاتلین اجازه می‌دهد عملگرهای استاندارد را برای کلاس‌های خود با تابع‌های operator بازنویسی کنید. برای مثال تابع operator fun plus تعریف می‌کند که عملگر + چگونه کار کند.',
        ['نام تابع باید دقیقاً با عملگر موردنظر مطابقت داشته باشد.', 'عملگرهای محبوب شامل plus، minus، times، contains و compareTo هستند.', 'عملگرهای overload شده باید رفتار شهودی و بدون عوارض جانبی عجیب داشته باشند.'],
        String.raw`data class Money(val amount: Int) {
    operator fun plus(other: Money): Money {
        return Money(amount + other.amount)
    }
}

fun main() {
    val total = Money(1500) + Money(2500)
    println(total)
}`,
        String.raw`Money(amount=4000)`,
        'بیش‌ازحد از operator overload استفاده نکنید؛ فقط جایی که معنای عملگر کاملاً روشن است.');
})();
