(function () {
    const add = kotlinGroup('Kotlin Control Flow');

    add(127, 'Do While Loop', 'حلقهٔ do-while ابتدا بدنه را اجرا می‌کند و سپس شرط را بررسی می‌کند. بنابراین بدنهٔ آن حداقل یک بار اجرا می‌شود، حتی اگر شرط از ابتدا نادرست باشد.',
        ['بدنه قبل از بررسی شرط اجرا می‌شود.', 'برای منوها و دریافت ورودی تا زمان پایان مناسب است.', 'شرط بعد از بدنه و با while نوشته می‌شود.'],
        String.raw`fun main() {
    var attempts = 0
    do {
        attempts++
        println("Attempt $attempts")
    } while (attempts < 3)
    println("Finished")
}`,
        String.raw`Attempt 1
Attempt 2
Attempt 3
Finished`,
        'اگر ممکن است حلقه حتی یک بار هم نباید اجرا شود، از while استفاده کنید نه do-while.');

    add(128, 'Nested Loops', 'حلقهٔ تودرتو یعنی قرار دادن یک حلقه درون حلقهٔ دیگر. برای هر تکرار حلقهٔ بیرونی، حلقهٔ داخلی به‌طور کامل اجرا می‌شود؛ این ساختار برای جدول‌ها و ترکیب‌ها کاربرد دارد.',
        ['تعداد کل تکرارها حاصل‌ضرب تکرارهای دو حلقه است.', 'حلقهٔ داخلی برای هر تکرار حلقهٔ بیرونی از نو شروع می‌شود.', 'عمق زیاد حلقه‌ها خوانایی را کاهش می‌دهد.'],
        String.raw`fun main() {
    for (row in 1..2) {
        for (col in 1..3) {
            print("$row-$col ")
        }
        println()
    }
}`,
        String.raw`1-1 1-2 1-3 
2-1 2-2 2-3 `,
        'برای کار با ماتریس‌ها و جدول‌ها این الگو رایج است؛ در صورت امکان از توابع مجموعه استفاده کنید.');

    add(129, 'Break Statement', 'دستور break اجرای حلقه را فوراً متوقف می‌کند و کنترل به اولین دستور بعد از حلقه منتقل می‌شود. این دستور برای توقف جستجو پس از یافتن نتیجه مفید است.',
        ['break فقط نزدیک‌ترین حلقه را می‌شکند.', 'در when داخل حلقه نیز می‌توان از break استفاده کرد.', 'در حلقه‌های تودرتو برای شکستن حلقهٔ بیرونی به label نیاز است.'],
        String.raw`fun main() {
    val target = 3
    for (i in 1..5) {
        println("Checking $i")
        if (i == target) {
            println("Found $target")
            break
        }
    }
    println("Loop ended")
}`,
        String.raw`Checking 1
Checking 2
Checking 3
Found 3
Loop ended`,
        'از break در جایی که شرط حلقه هم می‌تواند پایان را بیان کند، با احتیاط استفاده کنید.');

    add(130, 'Continue Statement', 'دستور continue بقیهٔ بدنهٔ حلقهٔ فعلی را نادیده می‌گیرد و به تکرار بعدی می‌رود. حلقه متوقف نمی‌شود، فقط این تکرار رد می‌شود.',
        ['continue در حلقهٔ for به عنصر بعدی می‌رود.', 'در while باید تغییر متغیر قبل از continue انجام شود تا حلقه بی‌پایان نشود.', 'در حلقه‌های تودرتو فقط حلقهٔ نزدیک را تحت تأثیر قرار می‌دهد.'],
        String.raw`fun main() {
    for (i in 1..6) {
        if (i % 2 == 0) continue
        println(i)
    }
    var n = 0
    while (n < 5) {
        n++
        if (n == 3) continue
        println("while $n")
    }
}`,
        String.raw`1
3
5
while 1
while 2
while 4
while 5`,
        'وقتی بخش زیادی از بدنه رد می‌شود، continue می‌تواند شرط‌های تودرتو را ساده کند.');

    add(131, 'Labels', 'برچسب یا label نامی اختیاری است که با @ به یک عبارت یا حلقه می‌چسبد و امکان ارجاع به آن را از داخل کد فراهم می‌کند. بیشترین کاربرد label در break، continue و return است.',
        ['سربرگ حلقه به شکل outer@ for (...) نوشته می‌شود.', 'برای ارجاع از break@outer یا continue@outer استفاده می‌شود.', 'نام label باید یک شناسهٔ معتبر باشد.'],
        String.raw`fun main() {
    outer@ for (i in 1..3) {
        for (j in 1..3) {
            if (i * j == 4) {
                println("Found at $i and $j")
                break@outer
            }
        }
    }
    println("Done")
}`,
        String.raw`Found at 2 and 2
Done`,
        'از label فقط زمانی استفاده کنید که شکستن یا ادامه دادن حلقهٔ بیرونی واقعاً ضروری باشد.');

    add(132, 'Labeled Break', 'شکستن با برچسب یا labeled break به شما اجازه می‌دهد از داخل حلقه‌های تودرتو حلقهٔ مشخصی را متوقف کنید. نوشتار آن break@labelName است.',
        ['break@outer حلقهٔ دارای برچسب outer را ترک می‌کند.', 'بدون برچسب، break فقط حلقهٔ داخلی را می‌شکند.', 'این قابلیت جستجو در ساختارهای چندسطحی را ساده می‌کند.'],
        String.raw`fun main() {
    val matrix = listOf(
        listOf(1, 2),
        listOf(3, 4)
    )
    search@ for (row in matrix) {
        for (value in row) {
            if (value == 3) {
                println("Value $value found")
                break@search
            }
        }
    }
}`,
        String.raw`Value 3 found`,
        'به‌جای شکستن چند حلقه با پرچم، labeled break کد را شفاف‌تر می‌کند.');

    add(133, 'Labeled Continue', 'ادامه با برچسب یا labeled continue اجرای حلقهٔ برچسب‌خورده را از تکرار بعدی ادامه می‌دهد. این ابزار وقتی حلقه‌های تودرتو داریم و می‌خواهیم حلقهٔ بیرونی را جلو ببریم مفید است.',
        ['continue@outer ادامهٔ حلقهٔ بیرونی را درخواست می‌کند.', 'حلقهٔ داخلی نیز بلافاصله رها می‌شود.', 'می‌توان با if شرط ادامه را محدود کرد.'],
        String.raw`fun main() {
    outer@ for (i in 1..3) {
        for (j in 1..3) {
            if (i == 2 && j == 2) {
                continue@outer
            }
            println("$i-$j")
        }
    }
}`,
        String.raw`1-1
1-2
1-3
2-1
3-1
3-2
3-3`,
        'مراقب باشید که labeled continue منطق حلقه را بیش از حد پیچیده نکند.');

    add(134, 'Return Statement', 'دستور return از تابع فعلی خارج می‌شود و در صورت وجود مقدار، آن را به فراخواننده برمی‌گرداند. return می‌تواند در هر نقطه از بدنهٔ تابع، از جمله داخل حلقه‌ها و شرط‌ها استفاده شود.',
        ['return بدون مقدار در تابع‌های Unit استفاده می‌شود.', 'return value نوع مقدار را با نوع بازگشتی تابع هماهنگ می‌کند.', 'در توابع بی‌نام و لامبداها می‌توان با برچسب return زد.'],
        String.raw`fun findFirstEven(numbers: List<Int>): Int? {
    for (number in numbers) {
        if (number % 2 == 0) return number
    }
    return null
}

fun main() {
    println(findFirstEven(listOf(1, 3, 8, 10)))
    println(findFirstEven(listOf(1, 3, 5)))
}`,
        String.raw`8
null`,
        'return زودهنگام برای شرط‌های محافظ بسیار خواناتر از ifهای تودرتو است.');

    add(135, 'Ranges', 'بازه یا range دنباله‌ای از مقادیر بین دو سرحد است که با .. ساخته می‌شود. بازه‌ها در حلقه‌ها، when و بررسی عضویت با in کاربرد دارند.',
        ['بازهٔ 1..5 شامل ۱ تا ۵ است.', 'بازه‌ها lazy هستند و در حافظه کل عناصر را نمی‌سازند.', 'بازه‌های کاراکتری مانند a..z نیز مجاز هستند.'],
        String.raw`fun main() {
    val range = 1..5
    println(range.first)
    println(range.last)
    println(3 in range)
    println('a'..'e')
    for (n in range) {
        print(n)
    }
    println()
}`,
        String.raw`1
5
true
a..e
12345`,
        'بازه‌ها فقط خواندنی هستند و می‌توان آن‌ها را با until، downTo و step تغییر داد.');

    add(136, 'Range Operators', 'ساخت بازه با عملگر .. یا توابع until، downTo و step انجام می‌شود. هر کدام جهت یا گام بازه را تغییر می‌دهند و در حلقه‌ها و بررسی عضویت استفاده می‌شوند.',
        ['a..b بازهٔ صعودی شامل هر دو سر است.', 'a until b صعودی است و سر دوم را شامل نمی‌شود.', 'a downTo b نزولی است.'],
        String.raw`fun main() {
    println((1..3).toList())
    println((1 until 3).toList())
    println((3 downTo 1).toList())
    println((1..5 step 2).toList())
}`,
        String.raw`[1, 2, 3]
[1, 2]
[3, 2, 1]
[1, 3, 5]`,
        'عملگر .. برای مقادیر قابل مقایسه کار می‌کند؛ برای بازه‌های نزولی باید downTo را صریحاً به کار برد.');

    add(137, 'Progressions', 'پیشروی یا progression نوعی بازه است که گام و جهت دارد و در کاتلین با IntProgression، LongProgression و CharProgression نمایش داده می‌شود. بازه‌های step و downTo همگی progression هستند.',
        ['step یک گام مثبت یا منفی برای progression تعیین می‌کند.', 'منفی شدن گام جهت را معکوس می‌کند.', 'می‌توان progression را با for پیمایش یا به لیست تبدیل کرد.'],
        String.raw`fun main() {
    val up = 1..10 step 3
    val down = 10 downTo 1 step 3
    val explicit = IntProgression.fromClosedRange(2, 8, 2)
    println(up.toList())
    println(down.toList())
    println(explicit.toList())
}`,
        String.raw`[1, 4, 7, 10]
[10, 7, 4, 1]
[2, 4, 6, 8]`,
        'گام progression باید مثبت باشد؛ سرحد بالا و پایین جهت را تعیین می‌کنند.');

    add(138, 'Step', 'گام یا step فاصلهٔ بین مقادیر متوالی در بازه را تعیین می‌کند. با 1..10 step 2 مقادیر ۱، ۳، ۵، ۷ و ۹ به دست می‌آیند.',
        ['step روی بازه یا progression قابل استفاده است.', 'مقدار step باید مثبت باشد.', 'ترکیب downTo و step بازهٔ نزولی با گام مشخص می‌سازد.'],
        String.raw`fun main() {
    for (i in 0..20 step 5) {
        println(i)
    }
    val chars = 'a'..'z' step 5
    println(chars.take(4).toList())
}`,
        String.raw`0
5
10
15
20
[a, f, k, p]`,
        'اگر گام بزرگ‌تر از طول بازه باشد، ممکن است فقط یک یا دو مقدار تولید شود.');

    add(139, 'DownTo', 'تابع downTo بازه‌ای نزولی می‌سازد و برای شمارش معکوس به کار می‌رود. برخلاف .. که همیشه صعودی است، downTo از مقدار اول به سمت مقدار دوم حرکت می‌کند.',
        ['5 downTo 1 مقادیر ۵، ۴، ۳، ۲ و ۱ را می‌دهد.', 'می‌توان downTo را با step ترکیب کرد.', 'در پایین‌ترین سطح، downTo از ایجاد progression نزولی استفاده می‌کند.'],
        String.raw`fun main() {
    for (i in 5 downTo 1) {
        print("$i ")
    }
    println()
    println((10 downTo 0 step 5).toList())
}`,
        String.raw`5 4 3 2 1 
[10, 5, 0]`,
        'اگر از .. برای شمارش معکوس استفاده کنید، بازه خالی می‌شود؛ حتماً downTo را به کار ببرید.');

    add(140, 'Until', 'تابع until بازه‌ای صعودی می‌سازد که سرحد بالا را شامل نمی‌شود. این ویژگی برای پیمایش اندیس‌های یک آرایه یا لیست که از ۰ شروع می‌شوند بسیار مناسب است.',
        ['0 until list.size اندیس‌های معتبر را تولید می‌کند.', 'a until a بازهٔ خالی است.', 'until برای شمارش نیم‌باز [a, b) استفاده می‌شود.'],
        String.raw`fun main() {
    val names = listOf("Sara", "Ali", "Reza")
    for (i in 0 until names.size) {
        println("$i: " + names[i])
    }
    println((1 until 1).toList())
}`,
        String.raw`0: Sara
1: Ali
2: Reza
[]`,
        'برای پیمایش با اندیس می‌توان از for ((i, v) in list.withIndex()) که خواناتر است نیز استفاده کرد.');

    add(141, 'Range Iteration', 'پیمایش بازه با for یا foreach انجام می‌شود و هر بار مقدار بعدی progression در متغیر حلقه قرار می‌گیرد. همچنین می‌توان بازه را به لیست، مجموعه یا آرایه تبدیل کرد.',
        ['for (i in 1..3) بازه را به ترتیب پیمایش می‌کند.', 'toList و toSet عناصر بازه را جمع می‌کنند.', 'در بازه‌های بزرگ، پیمایش lazy و بدون ساخت لیست بهتر است.'],
        String.raw`fun main() {
    var sum = 0
    for (i in 1..10) {
        sum += i
    }
    println(sum)
    println((1..3).map { it * it })
    println(5 in 1 until 10)
}`,
        String.raw`55
[1, 4, 9]
true`,
        'بازه‌ها تنبل هستند؛ فقط زمانی که عناصر را مصرف می‌کنید مقادیر محاسبه می‌شوند.');
})();
