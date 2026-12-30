(function () {
    const add = kotlinGroup('Kotlin Input, Output and File Handling');

    add(478, 'Kotlin Input and Output', 'کاتلین روی JVM برای ورودی و خروجی از امکانات کتابخانهٔ استاندارد و APIهای جاوا استفاده می‌کند: println و print برای کنسول، readlnOrNull برای خواندن خط، File برای فایل و streamها برای داده‌های خام. درک این ابزارها پایهٔ ساخت برنامه‌های کنسولی، ابزارها و سرویس‌هاست.', 
        ['خروجی استاندارد با print و println انجام می‌شود.', 'ورودی استاندارد با readln یا readlnOrNull خوانده می‌شود.', 'کار با فایل از طریق java.io.File و java.nio.file انجام می‌شود.', 'برای داده‌های خام از InputStream و OutputStream استفاده کنید.'],
        String.raw`fun main() {
    print("Hello ")
    println("Kotlin")
    val message = "Input and output"
    println(message)
}`,
        String.raw`Hello Kotlin
Input and output`,
        'برای برنامه‌های واقعی، ورودی و خروجی را در توابع جداگانه بپیچید تا منطق برنامه از I/O جدا بماند.');

    add(479, 'Standard Input', 'ورودی استاندارد در کاتلین با readln، readlnOrNull و یا java.util.Scanner خوانده می‌شود. readlnOrNull در پایان ورودی به‌جای استثنا null برمی‌گرداند و برای پردازش خط‌به‌خط امن‌تر است. همیشه ورودی کاربر را قبل از تبدیل به عدد یا استفادهٔ منطقی اعتبارسنجی کنید.', 
        ['readln یک خط را می‌خواند و در پایان جریان استثنا می‌دهد.', 'readlnOrNull در پایان جریان null برمی‌گرداند.', 'ورودی همیشه رشته است و باید به نوع موردنظر تبدیل و بررسی شود.'],
        String.raw`fun main() {
    // Example input line: 25
    val line = readlnOrNull()
    val age = line?.trim()?.toIntOrNull()
    if (age != null && age >= 0) {
        println("Next year: " + (age + 1))
    } else {
        println("Invalid input")
    }
}`,
        String.raw`Next year: 26`,
        'هرگز به toInt یا toDouble روی ورودی نامطمئن اعتماد نکنید؛ نسخه‌های OrNull و بررسی null را ترجیح دهید.');

    add(480, 'Standard Output', 'خروجی استاندارد با print، println و توابع قالب‌بندی مثل format یا printf نوشته می‌شود. print خط جدید نمی‌زند و println در پایان خط جدید اضافه می‌کند. برای لاگ‌های دیباگ می‌توان از println استفاده کرد، اما در برنامه‌های جدی بهتر است از یک کتابخانهٔ logging استفاده شود.', 
        ['print بدون خط جدید و println با خط جدید چاپ می‌کند.', 'String.format یا format قالب‌بندی عدد و متن را ممکن می‌کند.', 'println به خروجی استاندارد و System.err به خطا می‌نویسد.'],
        String.raw`fun main() {
    print("A")
    print("B")
    println()
    println("C")

    val name = "Sara"
    println("Name: $name")

    val score = 42
    println("Score: %03d".format(score))
    println("Price: %.2f".format(19.5))
}`,
        String.raw`AB
C
Name: Sara
Score: 042
Price: 19.50`,
        'در کد کتابخانه‌ای به‌جای چاپ مستقیم، نتیجه را برگردانید تا تست و استفادهٔ مجدد ممکن شود.');

    add(481, 'File Handling', 'کار با فایل در کاتلین/JVM با کلاس java.io.File یا APIهای مدرن‌تر java.nio.file انجام می‌شود. کلاس File ساختار مسیر، خواندن، نوشتن، حذف و پیمایش را فراهم می‌کند و توابع الحاقی کاتلین مثل readText، writeText و use کار را کوتاه‌تر می‌کنند.', 
        ['File(path) یا File(parent, child) یک شیء فایل یا مسیر می‌سازد.', 'ساخت شیء File فایل را روی دیسک ایجاد نمی‌کند.', 'عملیات واقعی مثل readText و writeText باید در try/catch مدیریت شوند.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-file-intro.txt")
    file.writeText("Hello File")
    println(file.exists())
    println(file.readText())
    println(file.delete())
}`,
        String.raw`true
Hello File
true`,
        'برای نوشتن یا پاک کردن فایل واقعی، مسیر و مجوزها را بررسی کنید؛ در نمونه‌ها از پوشهٔ موقت استفاده کنید.');

    add(482, 'Reading Files', 'خواندن فایل در کاتلین با توابع readText، readLines، forEachLine، bufferedReader و useLines انجام می‌شود. برای فایل‌های کوچک readText کافی است؛ برای فایل‌های بزرگ باید خط‌به‌خط بخوانید تا حافظه اشغال نشود.', 
        ['readText کل فایل را به یک رشته می‌خواند.', 'readLines لیست خطوط را برمی‌گرداند.', 'forEachLine یا useLines بدون نگه داشتن کل فایل خطوط را پردازش می‌کند.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-read-demo.txt")
    file.writeText("alpha\nbeta\ngamma")

    println(file.readText())
    println(file.readLines().size)
    val upper = file.readLines().map { it.uppercase() }
    println(upper)

    file.delete()
}`,
        String.raw`alpha
beta
gamma
3
[ALPHA, BETA, GAMMA]`,
        'برای فایل‌های بزرگ از readLines پرهیز کنید و با useLines یا bufferedReader خط‌به‌خط پردازش نمایید.');

    add(483, 'Writing Files', 'نوشتن فایل با writeText، appendText، writeBytes و bufferedWriter انجام می‌شود. writeText محتوای قبلی را جایگزین می‌کند و appendText به انتهای فایل اضافه می‌کند. در پایان همیشه مطمئن شوید منبع بسته شده و در صورت خطا فایل نیمه‌نوشته باقی نماند.', 
        ['writeText متن را جایگزین و appendText به آن اضافه می‌کند.', 'writeBytes برای دادهٔ خام مناسب است.', 'Charsets.UTF_8 را برای متن فارسی صریح مشخص کنید.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-write-demo.txt")
    file.writeText("First line\n", Charsets.UTF_8)
    file.appendText("Second line\n", Charsets.UTF_8)
    println(file.readText(Charsets.UTF_8).lines().filter { it.isNotBlank() })
    file.delete()
}`,
        String.raw`[First line, Second line]`,
        'برای نوشتن امن‌تر در برنامه‌های واقعی ابتدا در فایل موقت بنویسید و سپس آن را جایگزین فایل اصلی کنید.');

    add(484, 'File Paths', 'مسیر فایل در کاتلین/JVM با java.io.File یا java.nio.file.Path مدیریت می‌شود. Path امکان ترکیب مسیر با resolve، نرمال‌سازی با normalize، استخراج نام فایل، والد و ریشه را می‌دهد و از جداسازی مسیر وابسته به سیستم‌عامل انتزاع می‌کند.', 
        ['Paths.get یا Path.of مسیر را می‌سازد.', 'resolve قطعه‌های مسیر را به هم متصل می‌کند.', 'normalize بخش‌های . و .. را ساده می‌کند.', 'toAbsolutePath مسیر مطلق می‌سازد.'],
        String.raw`import java.io.File
import java.nio.file.Paths

fun main() {
    val base = Paths.get("data", "users")
    val file = base.resolve("profiles").resolve("..").resolve("users.txt").normalize()

    fun show(path: java.nio.file.Path): String = path.toString().replace(File.separatorChar, '/')

    println(show(file))
    println(file.fileName)
    println(show(file.parent))
    println(file.isAbsolute)
    println(file.nameCount)
}`,
        String.raw`data/users/users.txt
users.txt
data/users
false
3`,
        'برای مسیرهای واقعی از Path مطلق و resolve استفاده کنید؛ اتصال دستی رشته‌ها با / روی ویندوز خطا می‌سازد.');

    add(485, 'File Operations', 'عملیات رایج فایل شامل بررسی وجود، اندازه، ساخت، تغییر نام، کپی و حذف است. در کاتلین می‌توان از متدهای java.io.File مثل exists، length، renameTo، delete و توابع الحاقی copyTo و deleteRecursively استفاده کرد.', 
        ['exists وجود فایل یا پوشه را بررسی می‌کند.', 'length اندازهٔ فایل به بایت است.', 'renameTo و copyTo جابه‌جایی و کپی را انجام می‌دهند.', 'delete خروجی موفقیت یا شکست را برمی‌گرداند.'],
        String.raw`import java.io.File

fun main() {
    val dir = File(System.getProperty("java.io.tmpdir"), "kotlin-ops-demo")
    dir.mkdirs()
    val source = File(dir, "notes.txt")
    val renamed = File(dir, "renamed.txt")
    source.delete()
    renamed.delete()

    source.writeText("hello")
    println(source.exists())
    println(source.length())

    println(source.renameTo(renamed))
    println(source.exists())
    println(renamed.exists())

    renamed.delete()
    dir.delete()
}`,
        String.raw`true
5
true
false
true`,
        'قبل از حذف یا تغییر نام، مسیر مقصد و وجود فایل را بررسی کنید تا داده‌های مهم از دست نروند.');

    add(486, 'Directory Operations', 'پوشه‌ها با mkdir و mkdirs ساخته، با listFiles یا listFiles(filter) فهرست و با delete حذف می‌شوند. برای حذف بازگشتی پوشه و محتویاتش در کاتلین از deleteRecursively استفاده می‌شود، اما این کار باید با احتیاط انجام شود.', 
        ['mkdir یک پوشه و mkdirs پوشه‌های والد را نیز می‌سازد.', 'listFiles محتویات پوشه را برمی‌گرداند یا null می‌دهد.', 'isDirectory و isFile نوع ورودی را مشخص می‌کنند.'],
        String.raw`import java.io.File

fun main() {
    val dir = File(System.getProperty("java.io.tmpdir"), "kotlin-dir-demo")
    dir.deleteRecursively()
    dir.mkdirs()

    File(dir, "a.txt").writeText("a")
    File(dir, "b.txt").writeText("b")
    File(dir, "sub").mkdirs()

    val names = dir.listFiles()?.map { it.name }?.sorted() ?: emptyList()
    println(names)
    println(names.size)

    dir.deleteRecursively()
    println(dir.exists())
}`,
        String.raw`[a.txt, b.txt, sub]
3
false`,
        'برای حذف بازگشتی همیشه مسیر را با مسیر مورد انتظار مقایسه کنید؛ deleteRecursively روی پوشهٔ اشتباه خطرناک است.');

    add(487, 'File Traversal', 'پیمایش فایل‌ها در کاتلین با توابع الحاقی walk، walkTopDown و walkBottomUp انجام می‌شود که توالی (Sequence) از فایل‌ها و پوشه‌ها تولید می‌کنند. می‌توان با filter، maxDepth و onEnter/onLeave پیمایش را کنترل و فایل‌های موردنظر را پیدا کرد.', 
        ['walkTopDown از ریشه به سمت پایین پیمایش می‌کند.', 'maxDepth عمق پیمایش را محدود می‌کند.', 'Sequence نتیجه تنبل است و فقط هنگام مصرف محاسبه می‌شود.'],
        String.raw`import java.io.File

fun main() {
    val root = File(System.getProperty("java.io.tmpdir"), "kotlin-walk-demo")
    root.deleteRecursively()
    root.mkdirs()
    File(root, "a.txt").writeText("a")
    File(root, "sub").mkdirs()
    File(root, "sub/b.txt").writeText("b")

    fun relative(file: File): String = file.relativeTo(root).path.replace(File.separatorChar, '/')

    val files = root.walkTopDown()
        .filter { it.isFile }
        .map { relative(it) }
        .sorted()
        .toList()
    println(files)

    val txtCount = root.walkTopDown().count { it.isFile && it.extension == "txt" }
    println(txtCount)

    root.deleteRecursively()
}`,
        String.raw`[a.txt, sub/b.txt]
2`,
        'در پوشه‌های بزرگ از maxDepth یا فیلتر استفاده کنید و Sequence را زودتر از موعد به List تبدیل نکنید.');

    add(488, 'Buffered Reading', 'خواندن بافر‌شده با BufferedReader تعداد فراخوانی‌های سیستمی را کم و سرعت خواندن خط‌به‌خط را زیاد می‌کند. در کاتلین توابع bufferedReader، useLines و readLines از خواندن بافر‌شده استفاده می‌کنند؛ useLines بافر را پس از پایان به‌صورت خودکار می‌بندد.', 
        ['bufferedReader یک BufferedReader برمی‌گرداند.', 'useLines خواندن خط‌به‌خط و بستن خودکار منبع را تضمین می‌کند.', 'BufferedReader برای فایل‌های متنی بزرگ مناسب است.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-buffered-read.txt")
    file.writeText("first\nsecond\nthird")

    val lines = file.bufferedReader().useLines { sequence ->
        sequence.map { it.uppercase() }.toList()
    }
    println(lines)
    println(file.bufferedReader().useLines { it.count() })

    file.delete()
}`,
        String.raw`[FIRST, SECOND, THIRD]
3`,
        'از useLines به‌جای نگه داشتن دستی BufferedReader استفاده کنید تا بسته شدن منبع حتی در صورت استثنا تضمین شود.');

    add(489, 'Buffered Writing', 'نوشتن بافر‌شده با BufferedWriter یا bufferedWriter خروجی را در حافظه جمع و به‌صورت دسته‌ای روی دیسک می‌نویسد که برای نوشتن خطوط زیاد سریع‌تر است. استفاده از use تضمین می‌کند writer در پایان بسته و محتوای بافر روی دیسک تخلیه شود.', 
        ['file.bufferedWriter() یک BufferedWriter می‌سازد.', 'write متن و newLine خط جدید می‌نویسد.', 'use بستن و flush خودکار را تضمین می‌کند.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-buffered-write.txt")
    file.bufferedWriter().use { writer ->
        writer.write("line one")
        writer.newLine()
        writer.write("line two")
        writer.newLine()
    }

    println(file.readLines())
    println(file.length() > 0)

    file.delete()
}`,
        String.raw`[line one, line two]
true`,
        'بدون بستن writer ممکن است بخشی از بافر نوشته نشود؛ همیشه از use استفاده کنید.');

    add(490, 'Resource Management', 'مدیریت منابع یعنی بستن فایل‌ها، streamها، اتصال‌های شبکه و دیتابیس بعد از پایان کار تا نشتی حافظه و قفل فایل رخ ندهد. در کاتلین/JVM می‌توان از try/finally یا تابع use روی Closeable/AutoCloseable استفاده کرد؛ use کوتاه‌تر و امن‌تر است.', 
        ['منابع باید در همهٔ مسیرها از جمله هنگام استثنا بسته شوند.', 'try/finally روش صریح آزادسازی منبع است.', 'use بستن خودکار را ساده می‌کند.', 'منابع تودرتو را به ترتیب معکوس ببندید.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-resource-demo.txt")
    file.writeText("line one\nline two")

    val reader = file.bufferedReader()
    try {
        println(reader.readLine())
    } finally {
        reader.close()
    }

    println(file.readLines().size)
    file.delete()
}`,
        String.raw`line one
2`,
        'برای منابعی که AutoCloseable هستند از use استفاده کنید؛ try/finally را زمانی نگه دارید که کنترل دستی مراحل لازم است.');

    add(491, 'use Function', 'تابع use یک تابع الحاقی روی Closeable/AutoCloseable است که بلوک داده‌شده را اجرا و در پایان، حتی در صورت بروز استثنا، منبع را می‌بندد. این تابع نتیجهٔ بلوک را برمی‌گرداند و جایگزین استاندارد try/finally در کاتلین است.', 
        ['resource.use { r -> ... } منبع را بعد از بلوک می‌بندد.', 'نتیجهٔ بلوک برگردانده می‌شود.', 'اگر بستن منبع خطا بدهد، مدیریت خطا طبق قرارداد Closeable انجام می‌شود.'],
        String.raw`class Resource(val name: String) : AutoCloseable {
    fun read(): String = "data from $name"

    override fun close() {
        println("$name closed")
    }
}

fun main() {
    val text = Resource("database").use { resource ->
        println("opened")
        resource.read()
    }
    println(text)
}`,
        String.raw`opened
database closed
data from database`,
        'use را روی هر منبعی که AutoCloseable است به کار ببرید تا فراموشی close در مسیرهای استثنا از بین برود.');

    add(492, 'Working with Streams', 'Streamها در جاوا برای خواندن و نوشتن دادهٔ خام بایتی به کار می‌روند: InputStream و OutputStream کلاس‌های پایه هستند و FileInputStream، FileOutputStream، BufferedInputStream و BufferedOutputStream پیاده‌سازی‌های رایج‌اند. در کاتلین می‌توان با inputStream()، outputStream() و copyTo کار کرد.', 
        ['InputStream داده را می‌خواند و OutputStream می‌نویسد.', 'streamها باید بسته شوند و use بهترین روش است.', 'copyTo جریان داده را بین streamها کپی می‌کند.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-stream-demo.txt")

    file.outputStream().use { output ->
        output.write("stream data".toByteArray(Charsets.UTF_8))
    }

    val text = file.inputStream().use { input ->
        input.readBytes().decodeToString()
    }
    println(text)
    println(file.length())

    file.delete()
}`,
        String.raw`stream data
11`,
        'برای فایل‌های بزرگ به‌جای readBytes کل جریان را در حافظه ذخیره نکنید؛ از بافر و حلقهٔ خواندن استفاده کنید.');

    add(493, 'Working with Byte Arrays', 'آرایهٔ بایتی یا ByteArray برای نگه‌داری دادهٔ خام مثل محتوای فایل، تصویر یا بستهٔ شبکه استفاده می‌شود. کاتلین توابع toByteArray، decodeToString، contentEquals، copyOf و joinToString را برای تبدیل و مقایسهٔ آن فراهم می‌کند.', 
        ['String.toByteArray متن را به بایت‌های UTF-8 تبدیل می‌کند.', 'ByteArray.decodeToString بایت‌ها را به رشته برمی‌گرداند.', 'contentEquals محتوای دو آرایه را مقایسه می‌کند، نه مرجع آن‌ها را.', 'بایت‌ها در کاتلین علامت‌دار هستند و از -128 تا 127 مقدار می‌گیرند.'],
        String.raw`fun main() {
    val bytes = "Kotlin".toByteArray(Charsets.UTF_8)
    println(bytes.size)
    println(bytes.decodeToString())

    val expected = byteArrayOf(75, 111, 116, 108, 105, 110)
    println(bytes.contentEquals(expected))

    val firstThree = bytes.copyOfRange(0, 3)
    println(firstThree.decodeToString())
    println(bytes.joinToString("-") { it.toString() })
}`,
        String.raw`6
Kotlin
true
Kot
75-111-116-108-105-110`,
        'برای داده‌های متنی از Charset صریح UTF-8 استفاده کنید تا خروجی روی همهٔ پلتفرم‌ها یکسان باشد.');

    add(494, 'Working with Text Files', 'فایل متنی فایلی است که محتوای آن به صورت رشته با یک کدگذاری مثل UTF-8 ذخیره می‌شود. کاتلین با writeText، appendText، readText، readLines و useLines کار با آن را ساده می‌کند؛ برای متن فارسی همیشه UTF-8 را صریح مشخص کنید تا کاراکترها خراب نشوند.', 
        ['writeText و readText کل متن را یکجا می‌خوانند یا می‌نویسند.', 'Charsets.UTF_8 برای متن‌های چندزبانه مناسب است.', 'readLines و useLines برای پردازش خطی مناسب‌اند.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-text-demo.txt")
    file.writeText("سلام\nKotlin", Charsets.UTF_8)

    val lines = file.readLines(Charsets.UTF_8)
    println(lines.size)
    println(lines[0])
    println(lines[1])
    println(file.readText(Charsets.UTF_8).length)

    file.delete()
}`,
        String.raw`2
سلام
Kotlin
11`,
        'وقتی متن را بین سیستم‌ها رد و بدل می‌کنید، کدگذاری را در قرارداد مشخص کنید و به پیش‌فرض سیستم‌عامل تکیه نکنید.');

    add(495, 'Working with Binary Files', 'فایل باینری دادهٔ خام را بدون تفسیر متنی نگه می‌دارد؛ مثل تصویر، صوت یا فرمت اختصاصی. در کاتلین/JVM می‌توان با writeBytes/readBytes روی File یا DataInputStream/DataOutputStream برای خواندن و نوشتن نوع‌های دادهٔ ابتدایی استفاده کرد.', 
        ['writeBytes و readBytes برای بایت‌های خام ساده‌اند.', 'DataOutputStream امکان نوشتن Int، Double و Boolean را دارد.', 'در فایل باینری اندازه و ترتیب بایت‌ها بخشی از قرارداد است.', 'همیشه stream را با use ببندید.'],
        String.raw`import java.io.File

fun main() {
    val file = File(System.getProperty("java.io.tmpdir"), "kotlin-binary-demo.bin")
    val original = byteArrayOf(0, 1, 2, 127, -1)
    file.writeBytes(original)

    val loaded = file.readBytes()
    println(loaded.size)
    println(loaded.contentEquals(original))
    println(loaded.joinToString(",") { it.toString() })

    file.delete()
}`,
        String.raw`5
true
0,1,2,127,-1`,
        'برای فرمت‌های باینری واقعی از کتابخانه‌های تخصصی یا قرارداد نسخه‌دار استفاده کنید تا سازگاری داده حفظ شود.');
})();
