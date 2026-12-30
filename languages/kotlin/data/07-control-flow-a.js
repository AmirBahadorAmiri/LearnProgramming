(function () {
    const add = kotlinGroup('Kotlin Control Flow');

    add(112, 'Kotlin Control Flow', 'کنترل جریان تعیین می‌کند کد بر اساس شرایط چگونه اجرا شود یا چند بار تکرار شود. ابزارهای اصلی در کاتلین if، when، for، while، do-while و دستورهای break، continue و return هستند.',
        ['شرط‌ها با if و when نوشته می‌شوند.', 'حلقه‌ها با for، while و do-while ساخته می‌شوند.', 'break و continue مسیر اجرای حلقه را تغییر می‌دهند.'],
        String.raw`fun main() {
    val score = 75
    val grade = if (score >= 60) "Pass" else "Fail"
    println(grade)
    for (i in 1..3) {
        println("Round $i")
    }
}`,
        String.raw`Pass
Round 1
Round 2
Round 3`,
        'در کاتلین if و when عبارت‌اند و می‌توانند مقدار برگردانند؛ همین ویژگی کد را کوتاه‌تر می‌کند.');

    add(113, 'If Expression', 'if در کاتلین یک عبارت است و می‌تواند مقدار تولید کند. اگر شرط درست باشد مقدار شاخهٔ اول و در غیر این صورت مقدار شاخهٔ else برگردانده می‌شود.',
        ['شرط if باید Boolean باشد.', 'در قالب عبارت، شاخهٔ else الزامی است.', 'نتیجهٔ if را می‌توان به متغیر نسبت داد.'],
        String.raw`fun main() {
    val age = 20
    val status = if (age >= 18) "Adult" else "Minor"
    println(status)
    val max = if (10 > 5) 10 else 5
    println(max)
}`,
        String.raw`Adult
10`,
        'اگر از نتیجهٔ if استفاده نمی‌کنید، آن یک statement است؛ در غیر این صورت expression.');

    add(114, 'If...Else', 'ساختار if...else در صورت درست بودن شرط بدنهٔ if و در غیر این صورت بدنهٔ else را اجرا می‌کند. این ساختار برای انتخاب بین دو مسیر منطقی کاربرد دارد.',
        ['بدنهٔ else وقتی اجرا می‌شود که شرط if نادرست باشد.', 'هر دو شاخه می‌توانند چند دستور داشته باشند.', 'در قالب عبارت باید هر دو شاخه مقدار برگردانند.'],
        String.raw`fun main() {
    val number = 7
    if (number % 2 == 0) {
        println("Even")
    } else {
        println("Odd")
    }
}`,
        String.raw`Odd`,
        'برای دو حالت ساده، if...else از when خواناتر و سریع‌تر است.');

    add(115, 'Else If', 'وقتی بیش از دو شرط داریم، با else if شرط‌های بیشتری را به ترتیب بررسی می‌کنیم. کاتلین اولین شرطی را اجرا می‌کند که درست باشد و بقیه را بررسی نمی‌کند.',
        ['شرط‌ها از بالا به پایین ارزیابی می‌شوند.', 'ترتیب شرط‌ها مهم است؛ شرط خاص‌تر را اول بنویسید.', 'در انتها می‌توان else نهایی برای حالت پیش‌فرض داشت.'],
        String.raw`fun grade(score: Int): String {
    if (score >= 90) return "A"
    else if (score >= 80) return "B"
    else if (score >= 70) return "C"
    else return "F"
}

fun main() {
    println(grade(85))
    println(grade(72))
    println(grade(40))
}`,
        String.raw`B
C
F`,
        'اگر تعداد حالت‌ها زیاد شد، when عبارتی خواناتر و کم‌خطاتر است.');

    add(116, 'Nested If', 'if تودرتو یعنی قرار دادن یک شرط if داخل بدنهٔ if دیگر. این ساختار برای تصمیم‌های وابسته به چند شرط به کار می‌رود، اما می‌تواند کد را پیچیده کند.',
        ['شرط داخلی فقط زمانی بررسی می‌شود که شرط بیرونی درست باشد.', 'هر شاخه می‌تواند if، else if و else مستقل داشته باشد.', 'می‌توان با عملگرهای منطقی شرط‌های تودرتو را ساده کرد.'],
        String.raw`fun main() {
    val age = 22
    val hasTicket = true
    if (age >= 18) {
        if (hasTicket) {
            println("Entry allowed")
        } else {
            println("Buy a ticket")
        }
    } else {
        println("Too young")
    }
}`,
        String.raw`Entry allowed`,
        'اغلب می‌توان if تودرتو را با && به یک شرط ساده‌تر تبدیل کرد تا عمق کد کمتر شود.');

    add(117, 'If Expressions', 'در کاتلین if فقط یک دستور نیست، بلکه عبارت است و مقدار برمی‌گرداند. این ویژگی جایگزین عملگر سه‌تایی در زبان‌های دیگر است و کد را خواناتر می‌سازد.',
        ['مقدار if expression در شاخهٔ انتخاب‌شده آخرین عبارت بلوک است.', 'اگر شاخه‌ها بلوک چندخطی هستند، مقدارشان آخرین خط است.', 'نوع نتیجهٔ if باید سازگار باشد.'],
        String.raw`fun main() {
    val points = 85
    val result = if (points >= 50) {
        val bonus = 5
        points + bonus
    } else {
        0
    }
    println(result)
    val label = if (points % 2 == 0) "even" else "odd"
    println(label)
}`,
        String.raw`90
odd`,
        'از if expression برای مقداردهی اولیهٔ شرطی استفاده کنید و از تکرار تخصیص در دو شاخه پرهیز نمایید.');

    add(118, 'When Expression', 'عبارت when مقدار یک متغیر یا عبارت را با چند حالت مقایسه می‌کند و نتیجه را برمی‌گرداند. این ساختار جایگزین قدرتمند switch است و می‌تواند به‌عنوان عبارت مقدار بدهد.',
        ['شاخه‌ها با -> مشخص می‌شوند.', 'when به‌عنوان عبارت باید جامع باشد یا شاخهٔ else داشته باشد.', 'می‌توان به‌جای مقدار ثابت، شرط دلخواه نوشت.'],
        String.raw`fun describe(day: Int): String {
    return when (day) {
        1 -> "Monday"
        2 -> "Tuesday"
        6, 7 -> "Weekend"
        else -> "Other day"
    }
}

fun main() {
    println(describe(1))
    println(describe(7))
    println(describe(4))
}`,
        String.raw`Monday
Weekend
Other day`,
        'when عبارت را زمانی به کار ببرید که باید یک مقدار را از بین چند حالت انتخاب کنید.');

    add(119, 'When Statement', 'وقتی از مقدار when استفاده نمی‌کنیم، it یک دستور است و شاخه‌ها فقط کار انجام می‌دهند. در این حالت داشتن else یا پوشش همهٔ حالت‌ها الزام کمتری دارد.',
        ['when statement نیازی به تولید مقدار ندارد.', 'هر شاخه می‌تواند چند دستور اجرا کند.', 'در صورت نبود تطابق و نبود else، هیچ کاری انجام نمی‌شود.'],
        String.raw`fun main() {
    val command = "start"
    when (command) {
        "start" -> println("Starting...")
        "stop" -> println("Stopping...")
        "status" -> {
            println("Checking status")
            println("Everything is fine")
        }
        else -> println("Unknown command")
    }
}`,
        String.raw`Starting...`,
        'وقتی نتیجهٔ when را جایی استفاده نمی‌کنید، دستور when کافی است و نیازی به else ندارید.');

    add(120, 'When with Multiple Conditions', 'در when می‌توان چند مقدار را در یک شاخه با کاما ترکیب کرد تا یک کار برای همهٔ آن‌ها انجام شود. همچنین می‌توان از شرط‌های دلخواه استفاده کرد.',
        ['مقادیر یک شاخه با کاما جدا می‌شوند؛ مانند 1, 2, 3 -> ...', 'شاخه می‌تواند با شرط when (a) { ... } ارزیابی کند.', 'ترتیب شاخه‌ها از بالا به پایین بررسی می‌شود.'],
        String.raw`fun classify(char: Char): String {
    return when (char) {
        'a', 'e', 'i', 'o', 'u' -> "vowel"
        'A', 'E', 'I', 'O', 'U' -> "vowel"
        in 'a'..'z' -> "lowercase"
        in 'A'..'Z' -> "uppercase"
        else -> "other"
    }
}

fun main() {
    println(classify('e'))
    println(classify('b'))
    println(classify('Z'))
}`,
        String.raw`vowel
lowercase
uppercase`,
        'برای جلوگیری از تکرار، می‌توان قبل از when کاراکتر را به یک شکل نرمال کرد.');

    add(121, 'When with Ranges', 'شاخه‌های when می‌توانند بازه‌ها یا مجموعه‌ها را با عملگر in بررسی کنند. این ویژگی برای دسته‌بندی امتیازها، سن‌ها و محدوده‌های عددی بسیار مفید است.',
        ['in 1..10 بررسی می‌کند مقدار در بازه باشد.', '!in 1..10 خارج از بازه را بررسی می‌کند.', 'بازه‌ها می‌توانند با step یا downTo نیز ساخته شوند.'],
        String.raw`fun scoreLabel(score: Int): String {
    return when (score) {
        in 90..100 -> "Excellent"
        in 70..89 -> "Good"
        in 50..69 -> "Average"
        !in 0..100 -> "Invalid"
        else -> "Fail"
    }
}

fun main() {
    println(scoreLabel(95))
    println(scoreLabel(60))
    println(scoreLabel(-5))
}`,
        String.raw`Excellent
Average
Invalid`,
        'برای جلوگیری از حالت‌های هم‌پوشان، بازه‌ها را از کوچک‌تر یا خاص‌تر مرتب کنید.');

    add(122, 'When with Type Checks', 'می‌توان در when نوع مقدار را با is و !is بررسی کرد. اگر when به‌عنوان عبارت استفاده شود، در هر شاخه smart cast برقرار است و می‌توان از اعضای نوع استفاده کرد.',
        ['شاخه is String نوع را بررسی و smart cast را فعال می‌کند.', 'شاخه else باقی نوع‌ها را پوشش می‌دهد.', 'when با is می‌تواند جای زنجیرهٔ طولانی if...else if را بگیرد.'],
        String.raw`fun show(value: Any): String {
    return when (value) {
        is String -> "String length=" + value.length
        is Int -> "Int value=" + value
        is Double -> "Double value=" + value
        is Boolean -> "Boolean " + value
        else -> "Unknown"
    }
}

fun main() {
    println(show("Kotlin"))
    println(show(42))
    println(show(false))
}`,
        String.raw`String length=6
Int value=42
Boolean false`,
        'در شاخه‌های is، کامپایلر نوع را دقیق می‌داند و نیازی به as نیست.');

    add(123, 'When without an Argument', 'when بدون آرگومان هر شاخه را به‌صورت یک شرط Boolean ارزیابی می‌کند. این شکل زمانی مفید است که شرط‌ها به متغیر مشخصی وابسته نیستند.',
        ['هر شاخه یک عبارت Boolean است.', 'اولین شاخهٔ true اجرا می‌شود.', 'شاخهٔ else نقش پیش‌فرض را دارد.'],
        String.raw`fun main() {
    val age = 25
    val student = true
    when {
        age < 18 -> println("Minor")
        age < 30 && student -> println("Young student")
        age < 30 -> println("Young adult")
        else -> println("Adult")
    }
}`,
        String.raw`Young student`,
        'when بدون آرگومان جایگزین خوبی برای زنجیرهٔ if...else if است.');

    add(124, 'Kotlin Loops', 'حلقه‌ها برای تکرار یک بلوک کد استفاده می‌شوند. کاتلین سه نوع حلقه دارد: for برای پیمایش محدوده‌ها و مجموعه‌ها، while و do-while برای تکرار شرطی.',
        ['for روی بازه‌ها، آرایه‌ها و مجموعه‌ها پیمایش می‌کند.', 'while ابتدا شرط را بررسی می‌کند.', 'do-while حداقل یک بار بدنه را اجرا می‌کند.'],
        String.raw`fun main() {
    for (i in 1..3) {
        println("for $i")
    }
    var n = 1
    while (n <= 2) {
        println("while $n")
        n++
    }
}`,
        String.raw`for 1
for 2
for 3
while 1
while 2`,
        'برای جلوگیری از حلقهٔ بی‌پایان، تغییر شرط پایان را در بدنهٔ while تضمین کنید.');

    add(125, 'For Loop', 'حلقهٔ for در کاتلین روی هر چیزی که iterator داشته باشد کار می‌کند: بازه‌ها، آرایه‌ها، رشته‌ها و مجموعه‌ها. برخلاف جاوا، حلقهٔ for کاتلین شبیه foreach است.',
        ['for (i in 1..5) مقادیر ۱ تا ۵ را پیمایش می‌کند.', 'for (item in list) اعضای لیست را می‌دهد.', 'برای دسترسی به اندیس از withIndex یا forEachIndexed استفاده کنید.'],
        String.raw`fun main() {
    for (i in 1..3) {
        println(i)
    }
    val names = listOf("Sara", "Ali")
    for (name in names) {
        println("Hello $name")
    }
    for ((index, name) in names.withIndex()) {
        println("$index: $name")
    }
}`,
        String.raw`1
2
3
Hello Sara
Hello Ali
0: Sara
1: Ali`,
        'در کاتلین نمی‌توان به سبک جاوا حلقهٔ for با سه بخش نوشت؛ از while یا for با بازه استفاده کنید.');

    add(126, 'While Loop', 'حلقهٔ while تا زمانی که شرط آن درست باشد بدنه را تکرار می‌کند. شرط قبل از هر بار اجرای بدنه بررسی می‌شود، بنابراین ممکن است بدنه هرگز اجرا نشود.',
        ['اگر شرط در ابتدا نادرست باشد، بدنه اجرا نمی‌شود.', 'متغیر شرط باید در بدنه تغییر کند تا حلقه پایان یابد.', 'while برای تکرار نامعین تعداد مشخص مناسب است.'],
        String.raw`fun main() {
    var count = 3
    while (count > 0) {
        println("Countdown $count")
        count--
    }
    println("Done")
}`,
        String.raw`Countdown 3
Countdown 2
Countdown 1
Done`,
        'شرط while را ساده و قابل بررسی نگه دارید و مطمئن شوید متغیر کنترل در مسیر حلقه تغییر می‌کند.');
})();
