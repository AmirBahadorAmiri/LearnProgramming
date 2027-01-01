(function () {
    const add = kotlinGroup("38. Kotlin Input, Output and File Handling");

    add(771,
        "Input and Output",
        "این درس به موضوع «Input and Output» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Input and Output: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Input and Output: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "fun main() {\n    print(\"Hello \")\n    println(\"Kotlin\")\n    val message = \"Input and output\"\n    println(message)\n}\n// Kotlin lesson 771: Input and Output",
        "Hello Kotlin\nInput and output\nنکته: مثال درس «Input and Output» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(772,
        "Reading Console Input",
        "این درس به موضوع «Reading Console Input» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Reading Console Input: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Reading Console Input: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.util.Scanner\n\nfun main() {\n    val scanner = Scanner(System.`in`)\n    val number = scanner.nextInt()\n    println(number * 2)\n}\n// Kotlin lesson 772: Reading Console Input",
        "خروجی نمونه:\n14\nنکته: ورودی 7 را وارد کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(773,
        "readLine()",
        "این درس به موضوع «readLine()» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["readLine(): منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "readLine(): از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "fun main() {\n    val line = readLine() ?: \"خالی\"\n    println(\"شما نوشتید: $line\")\n}\n// Kotlin lesson 773: readLine()",
        "خروجی نمونه:\nشما نوشتید: سلام\nنکته: ورودی «سلام» را وارد کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(774,
        "readln()",
        "این درس به موضوع «readln()» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["readln(): منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "readln(): از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "fun main() {\n    val name = readln()\n    println(\"سلام $name\")\n}\n// Kotlin lesson 774: readln()",
        "خروجی نمونه:\nسلام علی\nنکته: ورودی «علی» را وارد کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(775,
        "readlnOrNull()",
        "این درس به موضوع «readlnOrNull()» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["readlnOrNull(): منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "readlnOrNull(): از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "fun main() {\n    val input = readlnOrNull()\n    println(input ?: \"ورودی وجود ندارد\")\n}\n// Kotlin lesson 775: readlnOrNull()",
        "خروجی نمونه:\nورودی وجود ندارد\nنکته: در صورت پایان جریان ورودی، readlnOrNull مقدار null برمی‌گرداند.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(776,
        "Standard Input",
        "این درس به موضوع «Standard Input» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Standard Input: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Standard Input: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "fun main() {\n    // Example input line: 25\n    val line = readlnOrNull()\n    val age = line?.trim()?.toIntOrNull()\n    if (age != null && age >= 0) {\n        println(\"Next year: \" + (age + 1))\n    } else {\n        println(\"Invalid input\")\n    }\n}\n// Kotlin lesson 776: Standard Input",
        "Next year: 26\nنکته: مثال درس «Standard Input» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(777,
        "Standard Output",
        "این درس به موضوع «Standard Output» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Standard Output: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Standard Output: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "fun main() {\n    print(\"A\")\n    print(\"B\")\n    println()\n    println(\"C\")\n\n    val name = \"Sara\"\n    println(\"Name: $name\")\n\n    val score = 42\n    println(\"Score: %03d\".format(score))\n    println(\"Price: %.2f\".format(19.5))\n}\n// Kotlin lesson 777: Standard Output",
        "AB\nC\nName: Sara\nScore: 042\nPrice: 19.50\nنکته: مثال درس «Standard Output» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(778,
        "File Handling",
        "این درس به موضوع «File Handling» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["File Handling: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Handling: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File(System.getProperty(\"java.io.tmpdir\"), \"kotlin-file-intro.txt\")\n    file.writeText(\"Hello File\")\n    println(file.exists())\n    println(file.readText())\n    println(file.delete())\n}\n// Kotlin lesson 778: File Handling",
        "true\nHello File\ntrue\nنکته: مثال درس «File Handling» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(779,
        "File Class",
        "این درس به موضوع «File Class» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["File Class: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Class: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File(\"sample.txt\")\n    println(file.name)\n    println(file.extension)\n}\n// Kotlin lesson 779: File Class",
        "خروجی نمونه:\nsample.txt\ntxt\nنکته: خروجی نمونهٔ درس «File Class» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(780,
        "Creating Files",
        "این درس به موضوع «Creating Files» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Creating Files: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating Files: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File.createTempFile(\"kotlin-\", \".txt\")\n    file.deleteOnExit()\n    println(file.exists())\n}\n// Kotlin lesson 780: Creating Files",
        "خروجی نمونه:\ntrue\nنکته: خروجی نمونهٔ درس «Creating Files» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(781,
        "Reading Files",
        "این درس به موضوع «Reading Files» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Reading Files: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Reading Files: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File(System.getProperty(\"java.io.tmpdir\"), \"kotlin-read-demo.txt\")\n    file.writeText(\"alpha\\nbeta\\ngamma\")\n\n    println(file.readText())\n    println(file.readLines().size)\n    val upper = file.readLines().map { it.uppercase() }\n    println(upper)\n\n    file.delete()\n}\n// Kotlin lesson 781: Reading Files",
        "alpha\nbeta\ngamma\n3\n[ALPHA, BETA, GAMMA]\nنکته: مثال درس «Reading Files» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(782,
        "Writing Files",
        "این درس به موضوع «Writing Files» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Writing Files: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Writing Files: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File(System.getProperty(\"java.io.tmpdir\"), \"kotlin-write-demo.txt\")\n    file.writeText(\"First line\\n\", Charsets.UTF_8)\n    file.appendText(\"Second line\\n\", Charsets.UTF_8)\n    println(file.readText(Charsets.UTF_8).lines().filter { it.isNotBlank() })\n    file.delete()\n}\n// Kotlin lesson 782: Writing Files",
        "[First line, Second line]\nنکته: مثال درس «Writing Files» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(783,
        "Appending to Files",
        "این درس به موضوع «Appending to Files» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Appending to Files: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Appending to Files: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File.createTempFile(\"append-\", \".txt\")\n    file.deleteOnExit()\n    file.writeText(\"اول\\n\")\n    file.appendText(\"دوم\\n\")\n    println(file.readLines())\n}\n// Kotlin lesson 783: Appending to Files",
        "خروجی نمونه:\n[اول, دوم]\nنکته: خروجی نمونهٔ درس «Appending to Files» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(784,
        "Deleting Files",
        "این درس به موضوع «Deleting Files» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Deleting Files: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Deleting Files: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File.createTempFile(\"delete-\", \".txt\")\n    println(file.delete())\n    println(file.exists())\n}\n// Kotlin lesson 784: Deleting Files",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Deleting Files» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(785,
        "File Existence",
        "این درس به موضوع «File Existence» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["File Existence: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Existence: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File(\"missing-file.txt\")\n    println(file.exists())\n    println(file.isFile)\n}\n// Kotlin lesson 785: File Existence",
        "خروجی نمونه:\nfalse\nfalse\nنکته: خروجی نمونهٔ درس «File Existence» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(786,
        "File Properties",
        "این درس به موضوع «File Properties» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["File Properties: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Properties: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File.createTempFile(\"props-\", \".txt\")\n    file.deleteOnExit()\n    file.writeText(\"سلام\")\n    println(file.length() > 0)\n    println(file.canRead())\n}\n// Kotlin lesson 786: File Properties",
        "خروجی نمونه:\ntrue\ntrue\nنکته: خروجی نمونهٔ درس «File Properties» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(787,
        "Directory Operations",
        "این درس به موضوع «Directory Operations» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Directory Operations: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Directory Operations: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val dir = File(System.getProperty(\"java.io.tmpdir\"), \"kotlin-dir-demo\")\n    dir.deleteRecursively()\n    dir.mkdirs()\n\n    File(dir, \"a.txt\").writeText(\"a\")\n    File(dir, \"b.txt\").writeText(\"b\")\n    File(dir, \"sub\").mkdirs()\n\n    val names = dir.listFiles()?.map { it.name }?.sorted() ?: emptyList()\n    println(names)\n    println(names.size)\n\n    dir.deleteRecursively()\n    println(dir.exists())\n}\n// Kotlin lesson 787: Directory Operations",
        "[a.txt, b.txt, sub]\n3\nfalse\nنکته: مثال درس «Directory Operations» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(788,
        "File Paths",
        "این درس به موضوع «File Paths» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["File Paths: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Paths: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\nimport java.nio.file.Paths\n\nfun main() {\n    val base = Paths.get(\"data\", \"users\")\n    val file = base.resolve(\"profiles\").resolve(\"..\").resolve(\"users.txt\").normalize()\n\n    fun show(path: java.nio.file.Path): String = path.toString().replace(File.separatorChar, '/')\n\n    println(show(file))\n    println(file.fileName)\n    println(show(file.parent))\n    println(file.isAbsolute)\n    println(file.nameCount)\n}\n// Kotlin lesson 788: File Paths",
        "data/users/users.txt\nusers.txt\ndata/users\nfalse\n3\nنکته: مثال درس «File Paths» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(789,
        "File Streams",
        "این درس به موضوع «File Streams» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["File Streams: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Streams: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File.createTempFile(\"stream-\", \".txt\")\n    file.deleteOnExit()\n    file.outputStream().use { it.write(\"داده\".toByteArray()) }\n    val text = file.inputStream().bufferedReader().use { it.readText() }\n    println(text)\n}\n// Kotlin lesson 789: File Streams",
        "خروجی نمونه:\nداده\nنکته: خروجی نمونهٔ درس «File Streams» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

    add(790,
        "Buffered I/O",
        "این درس به موضوع «Buffered I/O» در بخش ورودی، خروجی و فایل می‌پردازد. ورودی و خروجی استاندارد، readLine و readln و readlnOrNull، کار با File، ساخت، خواندن، نوشتن، افزودن، حذف، بررسی وجود، ویژگی‌ها، پوشه‌ها، مسیرها، streamها و I/O بافرشده را یاد می‌گیرید.",
        ["Buffered I/O: منبع ورودی یا خروجی و مسیر فایل را مشخص و خطاهای دسترسی را مدیریت کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Buffered I/O: از use برای بستن منابع استفاده کنید و عملیات فایل را در try/catch انجام دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک فایل موقت بسازید، چند خط بنویسید، بخوانید و سپس حذف کنید."],
        "import java.io.File\n\nfun main() {\n    val file = File.createTempFile(\"buffer-\", \".txt\")\n    file.deleteOnExit()\n    file.bufferedWriter().use { writer ->\n        writer.write(\"خط اول\")\n        writer.newLine()\n        writer.write(\"خط دوم\")\n    }\n    file.bufferedReader().use { reader ->\n        repeat(2) { println(reader.readLine()) }\n    }\n}\n// Kotlin lesson 790: Buffered I/O",
        "خروجی نمونه:\nخط اول\nخط دوم\nنکته: خروجی نمونهٔ درس «Buffered I/O» را با کد مقایسه کنید.",
        "برای فایل‌های متنی از readLines/writeText و برای رشته‌های بزرگ از stream یا use استفاده کنید.",
        "kotlin");

})();
