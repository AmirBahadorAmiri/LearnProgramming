(function () {
    const add = kotlinGroup('Kotlin Strings and Characters');

    add(89, 'Kotlin Strings', 'رشته یا String در کاتلین دنباله‌ای تغییرناپذیر از کاراکترهاست. رشته‌ها با دوکوتیشن نوشته می‌شوند و کتابخانهٔ استاندارد توابع فراوانی برای جستجو، برش، جایگزینی و قالب‌بندی آن‌ها دارد.',
        ['رشته‌ها تغییرناپذیرند و هر تابع رشتهٔ جدید برمی‌گرداند.', 'برای نوشتن رشتهٔ چندخطی از رشتهٔ خام استفاده می‌شود.', 'رشته‌ها از قالب‌بندی با $ پشتیبانی می‌کنند.'],
        String.raw`fun main() {
    val greeting = "Hello"
    val name = "Sara"
    println("$greeting, $name!")
    println(greeting.length)
    println(greeting.uppercase())
}`,
        String.raw`Hello, Sara!
5
HELLO`,
        'رشته‌ها در کاتلین از پشتیبانی کامل UTF-16 برخوردارند و متن فارسی را به‌خوبی نگه می‌دارند.');

    add(90, 'String Literals', 'رشته‌ها در کاتلین با دوکوتیشن ("...") یا به‌صورت خام با سه دوکوتیشن ("\"\"\"...\"\"\"") نوشته می‌شوند. رشتهٔ خام escapeها را پردازش نمی‌کند و برای متن‌های چندخطی مناسب است.',
        ['رشتهٔ معمولی از کاراکترهای escape مانند n و t پشتیبانی می‌کند.', 'رشتهٔ خام می‌تواند چند خط و کاراکترهای ویژه را بدون escape نگه دارد.', 'کاراکتر تکی با تک‌کوتیشن و رشته با دوکوتیشن نوشته می‌شود.'],
        String.raw`fun main() {
    val regular = "Hello\nWorld"
    val raw = """Hello
World"""
    println(regular == raw)
    println(regular)
}`,
        String.raw`true
Hello
World`,
        'برای مسیرهای ویندوزی و عبارات منظم، رشتهٔ خام نوشتن بک‌اسلش‌های تکراری را ساده می‌کند.');

    add(91, 'String Templates', 'قالب رشته اجازه می‌دهد مقدار متغیر یا عبارت را مستقیماً درون رشته قرار دهید. با $name متغیر ساده و با آکولاد می‌توان عبارت محاسباتی را جایگزین کرد.',
        ['قالب رشته در رشته‌های معمولی و خام کار می‌کند.', 'برای چاپ $ واقعی باید آن را escape کرد.', 'قالب‌بندی خواناتر از الحاق با + است.'],
        String.raw`fun main() {
    val item = "Book"
    val price = 120
    println("Item: $item")
    println("Price with tax: " + (price * 1.1))
    println("Length of item: " + item.length)
}`,
        String.raw`Item: Book
Price with tax: 132.0
Length of item: 4`,
        'داخل قالب رشته می‌توان فراخوانی تابع و دسترسی به ویژگی نیز نوشت.');

    add(92, 'String Concatenation', 'الحاق یا concatenation یعنی چسباندن چند رشته به هم که با عملگر + یا تابع plus انجام می‌شود. در کاتلین + روی رشته و هر مقدار دیگر، مقدار غیررشته را به رشته تبدیل می‌کند.',
        ['عبارت "Age: " + 25 نتیجهٔ "Age: 25" را می‌دهد.', 'الحاق مکرر در حلقه‌ها می‌تواند کند باشد؛ StringBuilder بهتر است.', 'قالب رشته جایگزین خواناتر الحاق است.'],
        String.raw`fun main() {
    val first = "Kotlin"
    val second = " " + 2
    val result = first + second
    println(result)
    println(first.plus(" Basics"))
}`,
        String.raw`Kotlin 2
Kotlin Basics`,
        'برای ساخت متن از قطعات زیاد در حلقه، از StringBuilder یا buildString استفاده کنید.');

    add(93, 'String Length', 'ویژگی length تعداد کاراکترهای یک رشته را برمی‌گرداند. این ویژگی یک مقدار Int است و در حلقه‌ها و بررسی اعتبار ورودی کاربرد دارد.',
        ['length برای رشتهٔ خالی صفر است.', 'length تعداد واحدهای کد UTF-16 را می‌شمارد.', 'برای بررسی خالی بودن، isEmpty خواناتر است.'],
        String.raw`fun main() {
    val text = "Kotlin"
    val empty = ""
    println(text.length)
    println(empty.length)
    println(empty.isEmpty())
    println(text.length > 5)
}`,
        String.raw`6
0
true
true`,
        'برای متن‌های حاوی ایموجی، تعداد کاراکترهای نمایشی ممکن است با length متفاوت باشد.');

    add(94, 'String Indexing', 'هر کاراکتر رشته با اندیس از صفر قابل دسترسی است و می‌توان از [] یا get استفاده کرد. اندیس نامعتبر باعث خطای StringIndexOutOfBoundsException می‌شود.',
        ['text[0] اولین کاراکتر را برمی‌گرداند.', 'lastIndex اندیس آخرین کاراکتر است.', 'برای دسترسی امن می‌توان از getOrNull استفاده کرد.'],
        String.raw`fun main() {
    val text = "Kotlin"
    println(text[0])
    println(text[text.lastIndex])
    println(text.getOrNull(10))
    println(text[2])
}`,
        String.raw`K
n
null
t`,
        'قبل از دسترسی با اندیس، عدد را در محدودهٔ 0..lastIndex بررسی یا از getOrNull استفاده کنید.');

    add(95, 'String Iteration', 'می‌توان روی کاراکترهای یک رشته با حلقهٔ for پیمایش کرد. هر بار کاراکتر بعدی از نوع Char در متغیر حلقه قرار می‌گیرد.',
        ['for (ch in text) همهٔ کاراکترها را به ترتیب می‌دهد.', 'می‌توان از forEach یا forEachIndexed نیز استفاده کرد.', 'رشته در حلقه تغییر نمی‌کند.'],
        String.raw`fun main() {
    val word = "Kotlin"
    for (letter in word) {
        print(letter + "-")
    }
    println()
    word.forEachIndexed { index, ch ->
        println("$index:$ch")
    }
}`,
        String.raw`K-o-t-l-i-n-
0:K
1:o
2:t
3:l
4:i
5:n`,
        'برای پیمایش معکوس می‌توان از text.reversed() یا اندیس نزولی استفاده کرد.');

    add(96, 'String Comparison', 'مقایسهٔ رشته‌ها با ==، !=، < و > انجام می‌شود و بر اساس ترتیب واژه‌نامه‌ای است. برای مقایسهٔ حساس نبودن به بزرگی و کوچکی حروف از compareTo با ignoreCase استفاده کنید.',
        ['== برابری محتوایی و === برابری هویتی را بررسی می‌کند.', 'عملگر < و > ترتیب الفبایی را برمی‌گرداند.', 'compareTo مقدار منفی، صفر یا مثبت برمی‌گرداند.'],
        String.raw`fun main() {
    println("apple" < "banana")
    println("Kotlin" == "Kotlin")
    println("Kotlin".compareTo("kotlin", ignoreCase = true))
    println("abc".compareTo("xyz") < 0)
}`,
        String.raw`true
true
0
true`,
        'برای مقایسهٔ بدون حساسیت به حروف، هر دو رشته را lowercase کنید یا compareTo با ignoreCase را به کار ببرید.');

    add(97, 'String Equality', 'برابری رشته‌ها در کاتلین با == به‌صورت محتوایی انجام می‌شود و برای رشته‌های برابر true برمی‌گرداند. عملگر === فقط بررسی می‌کند دو متغیر به یک نمونهٔ رشته‌ای یکسان اشاره کنند.',
        ['== محتوای رشته‌ها را مقایسه می‌کند.', '=== هویت مرجع را مقایسه می‌کند و در کد معمولی کمتر لازم است.', 'equals با ignoreCase برای مقایسهٔ بدون حساسیت به حروف استفاده می‌شود.'],
        String.raw`fun main() {
    val a = "Hello"
    val b = "Hel" + "lo"
    val c = String(charArrayOf('H', 'e', 'l', 'l', 'o'))
    println(a == b)
    println(a == c)
    println(a === c)
    println(a.equals("HELLO", ignoreCase = true))
}`,
        String.raw`true
true
false
true`,
        'برای منطق برنامه همیشه == را به کار ببرید و === را فراموش کنید.');

    add(98, 'String Functions', 'کتابخانهٔ استاندارد کاتلین مجموعهٔ بزرگی از توابع رشته‌ای دارد: uppercase، lowercase، reversed، trim، replace، split، contains و غیره. این توابع تغییرناپذیرند و رشتهٔ جدید می‌سازند.',
        ['uppercase و lowercase تبدیل حروف را انجام می‌دهند.', 'reversed ترتیب کاراکترها را برعکس می‌کند.', 'startsWith و endsWith ابتدا و انتهای رشته را بررسی می‌کنند.'],
        String.raw`fun main() {
    val text = "  Kotlin Basics  "
    println(text.trim().uppercase())
    println("abc".reversed())
    println("hello".startsWith("he"))
    println("hello".endsWith("lo"))
}`,
        String.raw`KOTLIN BASICS
cba
true
true`,
        'می‌توان این توابع را به صورت زنجیره‌ای (chaining) روی خروجی هم به کار برد.');

    add(99, 'String Manipulation', 'دستکاری رشته شامل ترکیب، برش، تبدیل حروف، پرکردن و تغییر بخش‌هایی از متن است. در کاتلین با توابع استاندارد این کارها بدون تغییر رشتهٔ اصلی انجام می‌شود.',
        ['drop و take بخش‌هایی از رشته را برمی‌دارند.', 'padStart و padEnd طول رشته را با کاراکتر مشخص پر می‌کنند.', 'repeat رشته را چند بار تکرار می‌کند.'],
        String.raw`fun main() {
    val code = "42"
    val padded = code.padStart(5, '0')
    val title = "Kotlin".repeat(2)
    val sliced = "abcdef".drop(2).take(3)
    println(padded)
    println(title)
    println(sliced)
}`,
        String.raw`00042
KotlinKotlin
cde`,
        'چون رشته‌ها تغییرناپذیرند، نتیجهٔ هر تابع را در متغیر جدید ذخیره کنید.');

    add(100, 'String Replacement', 'تابع replace بخش‌هایی از رشته را با متن جدید جایگزین می‌کند. این تابع می‌تواند یک رشته یا یک regex و تابع تبدیل را بپذیرد.',
        ['replace(old, new) همهٔ نمونه‌های old را جایگزین می‌کند.', 'پارامتر ignoreCase حساسیت به حروف را کنترل می‌کند.', 'برای جایگزینی با الگو از Regex و replace استفاده می‌شود.'],
        String.raw`fun main() {
    val text = "I like Java and Java."
    println(text.replace("Java", "Kotlin"))
    println("a-b-c".replace("-", "_"))
    println("Hello".replace("hello", "Hi", ignoreCase = true))
    val regex = Regex("[0-9]+")
    println("user123".replace(regex, "#"))
}`,
        String.raw`I like Kotlin and Kotlin.
a_b_c
Hi
user#`,
        'replace رشته‌ای به‌صورت literal جایگزین می‌کند و کاراکترهای regex را تفسیر نمی‌کند.');

    add(101, 'String Splitting', 'تابع split رشته را بر اساس جداکننده به لیست رشته‌ها تقسیم می‌کند. جداکننده می‌تواند رشته، کاراکتر یا الگوی regex باشد.',
        ['split(",") نتیجه را به List<String> تبدیل می‌کند.', 'می‌توان محدودیت تعداد قسمت‌ها را با limit تعیین کرد.', 'برای تقسیم روی چند جداکننده می‌توان از regex یا آرگومان‌های متعدد استفاده کرد.'],
        String.raw`fun main() {
    val csv = "Ali,25,Tehran"
    println(csv.split(","))
    val words = "one two   three".split(Regex("\\s+"))
    println(words)
    println("a-b-c".split("-", limit = 2))
}`,
        String.raw`[Ali, 25, Tehran]
[one, two, three]
[a, b-c]`,
        'برای ورودی‌های کاربر با فاصله‌های نامنظم، split با Regex("\\s+") بهتر است.');

    add(102, 'String Trimming', 'توابع trim، trimStart و trimEnd فاصله‌های اضافی یا کاراکترهای مشخص را از ابتدا و انتهای رشته حذف می‌کنند. این کار برای تمیز کردن ورودی کاربر و مقادیر فایل مفید است.',
        ['trim() فاصله‌های ابتدا و انتها را حذف می‌کند.', 'trimStart و trimEnd فقط یک طرف را تمیز می‌کنند.', 'می‌توان مجموعه‌ای از کاراکترها را برای حذف مشخص کرد.'],
        String.raw`fun main() {
    val input = "  hello  "
    println("[" + input.trim() + "]")
    println("[" + input.trimStart() + "]")
    println("[" + input.trimEnd() + "]")
    println("xxhelloxx".trim('x'))
}`,
        String.raw`[hello]
[hello  ]
[  hello]
hello`,
        'هنگام خواندن ورودی متنی کاربر، trim را قبل از مقایسه یا تبدیل عدد انجام دهید.');

    add(103, 'String Searching', 'برای جستجو در رشته از توابعی مانند contains، indexOf، lastIndexOf، startsWith و endsWith استفاده می‌شود. این توابع معمولاً مقدار Boolean یا اندیس برمی‌گردانند.',
        ['contains بررسی می‌کند زیررشته وجود دارد.', 'indexOf اندیس اولین وقوع یا -۱ را برمی‌گرداند.', 'startsWith و endsWith ابتدا و انتهای رشته را بررسی می‌کنند.'],
        String.raw`fun main() {
    val text = "Kotlin is concise and safe"
    println(text.contains("concise"))
    println(text.indexOf("is"))
    println(text.lastIndexOf("a"))
    println(text.startsWith("Kotlin"))
    println(text.indexOf("missing"))
}`,
        String.raw`true
7
22
true
-1`,
        'contains با ignoreCase گزینهٔ خوبی برای جستجوی بدون حساسیت به حروف است.');

    add(104, 'String Substrings', 'استخراج زیررشته با substring، take، drop، first و last انجام می‌شود. substring(start, end) از اندیس شروع تا قبل از پایان را برمی‌گرداند.',
        ['substring(1, 4) کاراکترهای اندیس ۱ تا ۳ را می‌دهد.', 'take(n) n کاراکتر اول و drop(n) بقیه را برمی‌گرداند.', 'takeLast و dropLast از انتهای رشته کار می‌کنند.'],
        String.raw`fun main() {
    val text = "Kotlin Programming"
    println(text.substring(0, 6))
    println(text.take(3))
    println(text.drop(7))
    println(text.takeLast(11))
    println(text.substringAfter(" "))
}`,
        String.raw`Kotlin
Kot
Programming
Programming
Programming`,
        'در اندیس‌گذاری کاتلین، end در substring انحصاری است؛ یعنی خود آن اندیس شامل نمی‌شود.');

    add(105, 'String Formatting', 'قالب‌بندی رشته برای کنترل تعداد رقم اعشار، پرکردن با صفر و چیدمان خروجی استفاده می‌شود. در کاتلین از String.format یا تابع format روی رشته استفاده می‌کنیم.',
        ['"%.2f".format(value) عدد را با دو رقم اعشار نمایش می‌دهد.', '%d برای عدد صحیح و %s برای رشته است.', 'برای راست‌چین کردن از %5d یا %-10s استفاده می‌شود.'],
        String.raw`fun main() {
    val price = 12.3456
    val count = 7
    println("%.2f".format(price))
    println("%05d".format(count))
    println("%-10s|".format("Kotlin"))
    println(String.format("Sum: %.1f", 10.55))
}`,
        String.raw`12.35
00007
Kotlin    |
Sum: 10.6`,
        'قالب‌بندی از locale سیستم تأثیر می‌گیرد؛ برای خروجی مستقل از منطقه از Locale.US استفاده کنید.');

    add(106, 'Escape Characters', 'کاراکترهای escape با بک‌اسلش شروع می‌شوند و کاراکترهای ویژه را داخل رشتهٔ معمولی وارد می‌کنند؛ مانند n برای خط جدید و t برای تب. در کاتلین escapeهای یونیکد نیز پشتیبانی می‌شوند.',
        ['\\n خط جدید و \\t تب ایجاد می‌کند.', '\\" و \\\\ به‌ترتیب دوکوتیشن و بک‌اسلش واقعی می‌سازند.', '\\$ برای چاپ علامت دلار در قالب رشته لازم است.'],
        String.raw`fun main() {
    println("Line1\nLine2")
    println("Name:\tSara")
    println("She said: \"Hi\"")
    println("Path: C:\\Users\\Ali")
    println("Price: \$25")
}`,
        String.raw`Line1
Line2
Name:	Sara
She said: "Hi"
Path: C:\Users\Ali
Price: $25`,
        'در رشتهٔ خام ""\"...""\" escapeها اعمال نمی‌شوند؛ برای مسیرها و regex مناسب‌تر است.');

    add(107, 'Raw Strings', 'رشتهٔ خام با سه دوکوتیشن نوشته می‌شود و بک‌اسلش‌ها را تغییر نمی‌دهد. این رشته‌ها برای مسیر فایل، عبارات منظم و متن‌های چندخطی ایده‌آل هستند.',
        ['رشتهٔ خام \\n را به‌صورت دو کاراکتر نگه می‌دارد.', 'می‌تواند شامل خطوط جدید واقعی باشد.', 'trimIndent تورفتگی اضافی رشته‌های خام را حذف می‌کند.'],
        String.raw`fun main() {
    val path = """C:\Users\Ali\Documents"""
    val regex = """\d+\.\d+"""
    println(path)
    println(regex)
    println(Regex(regex).matches("3.14"))
}`,
        String.raw`C:\Users\Ali\Documents
\d+\.\d+
true`,
        'رشتهٔ خام هنوز از قالب‌بندی متغیر با علامت دلار پشتیبانی می‌کند؛ برای چاپ دلار واقعی از escape استفاده کنید.');

    add(108, 'Multiline Strings', 'رشتهٔ چندخطی با سه دوکوتیشن اجازه می‌دهد متن را در چند خط بنویسیم. برای حذف تورفتگی و خطوط خالی اضافه از trimIndent یا trimMargin استفاده می‌شود.',
        ['متن بین سه دوکوتیشن دقیقاً همان‌طور که نوشته شده نگه داشته می‌شود.', 'trimIndent تورفتگی مشترک خطوط را حذف می‌کند.', 'trimMargin خطوط را با یک پیشوند مشخص حذف می‌کند.'],
        String.raw`fun main() {
    val text = """
        Line one
        Line two
    """.trimIndent()
    println(text)

    val config = """
        |host=localhost
        |port=8080
    """.trimMargin()
    println(config)
}`,
        String.raw`Line one
Line two
host=localhost
port=8080`,
        'برای Json یا پیکربندی چندخطی در نمونه‌های آموزشی، trimIndent خوانایی را حفظ می‌کند.');

    add(109, 'StringBuilder', 'برای ساخت رشته از تعداد زیادی قطعه، StringBuilder کارایی بهتری از الحاق مکرر دارد. کلاس StringBuilder امکان append، insert و reverse را فراهم می‌کند و در نهایت با toString به رشته تبدیل می‌شود.',
        ['append مقدار جدید را به انتهای بافر اضافه می‌کند.', 'buildString یک builder راحت با scope فراهم می‌کند.', 'StringBuilder برای حلقه‌های تولید متن مناسب است.'],
        String.raw`fun main() {
    val builder = StringBuilder()
    for (i in 1..5) {
        builder.append(i)
        if (i < 5) builder.append("-")
    }
    println(builder.toString())

    val result = buildString {
        append("Hello")
        append(", ")
        append("Kotlin")
    }
    println(result)
}`,
        String.raw`1-2-3-4-5
Hello, Kotlin`,
        'برای متن‌های کوتاه و ساده، قالب رشته و + کافی است؛ StringBuilder برای حجم زیاد و حلقه‌هاست.');

    add(110, 'Kotlin Characters', 'نوع Char یک کاراکتر یونیکد را نگه می‌دارد و با تک‌کوتیشن نوشته می‌شود. کاراکترها در مقایسه، حلقه‌ها و پردازش متن کاربرد دارند.',
        ['Char با تک‌کوتیشن و String با دوکوتیشن نوشته می‌شود.', 'عملگرهای مقایسه روی Char ترتیب یونیکد را بررسی می‌کنند.', 'می‌توان کاراکتر را به کد عددی و برعکس تبدیل کرد.'],
        String.raw`fun main() {
    val letter = 'K'
    val digit = '5'
    println(letter < 'Z')
    println(letter.code)
    println(Char(75))
    println(digit - '0')
}`,
        String.raw`true
75
K
5`,
        'برای تبدیل یک کاراکتر انگلیسی به عدد یا برعکس، digitToInt و digitToChar روش‌های امن‌تری هستند.');

    add(111, 'Character Functions', 'کتابخانهٔ استاندارد برای Char توابع مفیدی دارد: isDigit، isLetter، isWhitespace، isUpperCase، uppercaseChar، lowercaseChar و digitToInt. این توابع در اعتبارسنجی ورودی کاربرد فراوان دارند.',
        ['isDigit بررسی می‌کند کاراکتر رقم باشد.', 'isLetter برای حروف و isWhitespace برای فاصله‌ها استفاده می‌شود.', 'digitToInt رقم را به مقدار عددی تبدیل می‌کند.'],
        String.raw`fun main() {
    val ch = '7'
    println(ch.isDigit())
    println(ch.isLetter())
    println('A'.lowercaseChar())
    println('7'.digitToInt() + 1)
    println(' '.isWhitespace())
}`,
        String.raw`true
false
a
8
true`,
        'برای بررسی حروف فارسی، isLetter در بیشتر موارد کار می‌کند اما محدودهٔ دقیق یونیکد را در نظر داشته باشید.');
})();
