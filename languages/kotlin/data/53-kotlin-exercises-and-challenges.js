(function () {
    const add = kotlinGroup("53. Kotlin Exercises and Challenges");

    add(1126,
        "Kotlin Basic Exercises",
        "این درس به موضوع «Kotlin Basic Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Kotlin Basic Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Basic Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val celsius = 25.0\n    val fahrenheit = celsius * 9 / 5 + 32\n    println(\"Temp: \" + fahrenheit + \" F\")\n\n    val length = 4\n    val width = 6\n    println(\"Area: \" + length * width)\n    println(\"Perimeter: \" + 2 * (length + width))\n}\n// Kotlin lesson 1126: Kotlin Basic Exercises",
        "Temp: 77.0 F\nArea: 24\nPerimeter: 20\nنکته: مثال درس «Kotlin Basic Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1127,
        "Syntax Exercises",
        "این درس به موضوع «Syntax Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Syntax Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Syntax Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val language = \"Kotlin\"\n    println(\"سلام $language\")\n}\n// Kotlin lesson 1127: Syntax Exercises",
        "خروجی نمونه:\nسلام Kotlin\nنکته: خروجی نمونهٔ درس «Syntax Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1128,
        "Variables Exercises",
        "این درس به موضوع «Variables Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Variables Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Variables Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "const val TAX_RATE = 10\n\nfun main() {\n    var a = 3\n    var b = 7\n    val temp = a\n    a = b\n    b = temp\n    println(\"a=\" + a + \" b=\" + b)\n\n    var counter = 0\n    counter += 3\n    println(\"counter=\" + counter)\n\n    val price = 200\n    val tax = price * TAX_RATE / 100\n    println(\"tax=\" + tax)\n}\n// Kotlin lesson 1128: Variables Exercises",
        "a=7 b=3\ncounter=3\ntax=20\nنکته: مثال درس «Variables Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1129,
        "Data Types Exercises",
        "این درس به موضوع «Data Types Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Data Types Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Types Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val a = 7\n    val b = 8\n    val c = 10\n    val average = (a + b + c) / 3.0\n    println(\"avg=\" + average)\n\n    val letter = 'A'\n    val code = letter.code\n    println(\"code=\" + code)\n    println(\"char=\" + code.toChar())\n\n    val isAdult = 20 >= 18\n    println(\"adult=\" + isAdult)\n\n    println(\"maxInt=\" + Int.MAX_VALUE)\n}\n// Kotlin lesson 1129: Data Types Exercises",
        "avg=8.333333333333334\ncode=65\nchar=A\nadult=true\nmaxInt=2147483647\nنکته: مثال درس «Data Types Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1130,
        "Type Conversion Exercises",
        "این درس به موضوع «Type Conversion Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Type Conversion Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Type Conversion Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val text = \"123\"\n    val number = text.toIntOrNull() ?: 0\n    println(number + 7)\n    println(number.toDouble())\n}\n// Kotlin lesson 1130: Type Conversion Exercises",
        "خروجی نمونه:\n130\n123.0\nنکته: خروجی نمونهٔ درس «Type Conversion Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1131,
        "Operators Exercises",
        "این درس به موضوع «Operators Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Operators Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Operators Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun sideEffect(): Boolean {\n    println(\"side effect called\")\n    return true\n}\n\nfun main() {\n    println(17 % 5)\n    println(2 shl 4)\n\n    val n = 6\n    println(n % 2 == 0 && n in 1..10)\n\n    val input: String? = null\n    println(input ?: \"default\")\n\n    val first = false && sideEffect()\n    println(\"first=\" + first)\n}\n// Kotlin lesson 1131: Operators Exercises",
        "2\n32\ntrue\ndefault\nfirst=false\nنکته: مثال درس «Operators Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1132,
        "String Exercises",
        "این درس به موضوع «String Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["String Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "String Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val text = \"  Kotlin Programming  \"\n    println(text.trim().uppercase())\n    println(text.trim().split(\" \").size)\n}\n// Kotlin lesson 1132: String Exercises",
        "خروجی نمونه:\nKOTLIN PROGRAMMING\n2\nنکته: خروجی نمونهٔ درس «String Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1133,
        "Number Exercises",
        "این درس به موضوع «Number Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Number Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Number Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val values = listOf(12, 7, 25, 8)\n    println(\"بیشینه: ${values.max()}\")\n    println(\"مجموع: ${values.sum()}\")\n    println(\"میانگین: ${values.average()}\")\n}\n// Kotlin lesson 1133: Number Exercises",
        "خروجی نمونه:\nبیشینه: 25\nمجموع: 52\nمیانگین: 13.0\nنکته: خروجی نمونهٔ درس «Number Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1134,
        "Conditional Statement Exercises",
        "این درس به موضوع «Conditional Statement Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Conditional Statement Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Conditional Statement Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val age = 20\n    val category = if (age >= 18) \"بزرگسال\" else \"کودک\"\n    println(category)\n}\n// Kotlin lesson 1134: Conditional Statement Exercises",
        "خروجی نمونه:\nبزرگسال\nنکته: خروجی نمونهٔ درس «Conditional Statement Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1135,
        "when Expression Exercises",
        "این درس به موضوع «when Expression Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["when Expression Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "when Expression Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val month = 4\n    val season = when (month) {\n        in 1..3 -> \"بهار\"\n        in 4..6 -> \"تابستان\"\n        in 7..9 -> \"پاییز\"\n        else -> \"زمستان\"\n    }\n    println(season)\n}\n// Kotlin lesson 1135: when Expression Exercises",
        "خروجی نمونه:\nتابستان\nنکته: خروجی نمونهٔ درس «when Expression Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1136,
        "Loop Exercises",
        "این درس به موضوع «Loop Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Loop Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Loop Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val sum = (1..10).filter { it % 2 == 0 }.sum()\n    println(sum)\n}\n// Kotlin lesson 1136: Loop Exercises",
        "خروجی نمونه:\n30\nنکته: خروجی نمونهٔ درس «Loop Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1137,
        "Range Exercises",
        "این درس به موضوع «Range Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Range Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Range Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    println((1..20 step 5).toList())\n    println((10 downTo 1 step 3).toList())\n}\n// Kotlin lesson 1137: Range Exercises",
        "خروجی نمونه:\n[1, 6, 11, 16]\n[10, 7, 4, 1]\nنکته: خروجی نمونهٔ درس «Range Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1138,
        "Array Exercises",
        "این درس به موضوع «Array Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Array Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Array Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val values = intArrayOf(3, 9, 1)\n    values.sort()\n    println(values.contentToString())\n}\n// Kotlin lesson 1138: Array Exercises",
        "خروجی نمونه:\n[1, 3, 9]\nنکته: خروجی نمونهٔ درس «Array Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1139,
        "Function Exercises",
        "این درس به موضوع «Function Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Function Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Function Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun isPrime(n: Int): Boolean {\n    if (n < 2) return false\n    for (i in 2..kotlin.math.sqrt(n.toDouble()).toInt()) {\n        if (n % i == 0) return false\n    }\n    return true\n}\n\nfun main() {\n    println(isPrime(17))\n    println(isPrime(18))\n}\n// Kotlin lesson 1139: Function Exercises",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Function Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1140,
        "Recursion Exercises",
        "این درس به موضوع «Recursion Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Recursion Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Recursion Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun sumDigits(n: Int): Int = if (n == 0) 0 else n % 10 + sumDigits(n / 10)\n\nfun main() {\n    println(sumDigits(1234))\n}\n// Kotlin lesson 1140: Recursion Exercises",
        "خروجی نمونه:\n10\nنکته: خروجی نمونهٔ درس «Recursion Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1141,
        "Null Safety Exercises",
        "این درس به موضوع «Null Safety Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Null Safety Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Null Safety Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "data class Profile(val name: String?, val nickname: String?)\n\nfun displayName(profile: Profile): String =\n    profile.nickname?.takeIf { it.isNotBlank() }\n        ?: profile.name?.takeIf { it.isNotBlank() }\n        ?: \"anonymous\"\n\nfun main() {\n    val profiles = listOf(\n        Profile(\"Sara\", \"S\"),\n        Profile(\"Ali\", null),\n        Profile(null, null),\n        Profile(\"\", \"  \")\n    )\n\n    profiles.forEach { println(displayName(it)) }\n\n    val raw: List<String?> = listOf(\"a\", null, \"b\", null)\n    val cleaned = raw.filterNotNull()\n    println(cleaned)\n\n    val name: String? = \"Kotlin\"\n    name?.let { println(\"len=\" + it.length) }\n}\n// Kotlin lesson 1141: Null Safety Exercises",
        "S\nAli\nanonymous\nanonymous\n[a, b]\nlen=6\nنکته: مثال درس «Null Safety Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1142,
        "Class and Object Exercises",
        "این درس به موضوع «Class and Object Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Class and Object Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Class and Object Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "class BankAccount(var balance: Int) {\n    fun deposit(amount: Int) { balance += amount }\n}\n\nfun main() {\n    val account = BankAccount(100)\n    account.deposit(50)\n    println(account.balance)\n}\n// Kotlin lesson 1142: Class and Object Exercises",
        "خروجی نمونه:\n150\nنکته: خروجی نمونهٔ درس «Class and Object Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1143,
        "Constructor Exercises",
        "این درس به موضوع «Constructor Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Constructor Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Constructor Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "class Rectangle(val width: Int, val height: Int) {\n    val area: Int\n        get() = width * height\n}\n\nfun main() {\n    println(Rectangle(4, 5).area)\n}\n// Kotlin lesson 1143: Constructor Exercises",
        "خروجی نمونه:\n20\nنکته: خروجی نمونهٔ درس «Constructor Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1144,
        "Inheritance Exercises",
        "این درس به موضوع «Inheritance Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Inheritance Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Inheritance Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "open class Animal {\n    open fun sound() = \"صدا\"\n}\n\nclass Dog : Animal() {\n    override fun sound() = \"پارس\"\n}\n\nfun main() {\n    println(Dog().sound())\n}\n// Kotlin lesson 1144: Inheritance Exercises",
        "خروجی نمونه:\nپارس\nنکته: خروجی نمونهٔ درس «Inheritance Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1145,
        "Interface Exercises",
        "این درس به موضوع «Interface Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Interface Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Interface Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "interface Drawable {\n    fun draw(): String\n}\n\nclass Circle : Drawable {\n    override fun draw() = \"کشیدن دایره\"\n}\n\nfun main() {\n    println(Circle().draw())\n}\n// Kotlin lesson 1145: Interface Exercises",
        "خروجی نمونه:\nکشیدن دایره\nنکته: خروجی نمونهٔ درس «Interface Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1146,
        "Data Class Exercises",
        "این درس به موضوع «Data Class Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Data Class Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Class Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "data class Book(val title: String, val pages: Int)\n\nfun main() {\n    val book = Book(\"کتاب نمونه\", 120)\n    val updated = book.copy(pages = 150)\n    println(updated)\n    println(book == updated)\n}\n// Kotlin lesson 1146: Data Class Exercises",
        "خروجی نمونه:\nBook(title=کتاب نمونه, pages=150)\nfalse\nنکته: خروجی نمونهٔ درس «Data Class Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1147,
        "Enum Exercises",
        "این درس به موضوع «Enum Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Enum Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Enum Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "enum class Direction(val dx: Int, val dy: Int) {\n    UP(0, 1), DOWN(0, -1), LEFT(-1, 0), RIGHT(1, 0)\n}\n\nfun main() {\n    println(Direction.LEFT.dx)\n    println(Direction.entries.size)\n}\n// Kotlin lesson 1147: Enum Exercises",
        "خروجی نمونه:\n-1\n4\nنکته: خروجی نمونهٔ درس «Enum Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1148,
        "Generics Exercises",
        "این درس به موضوع «Generics Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Generics Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Generics Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "class Box<T>(val value: T) {\n    fun get(): T = value\n    fun <R> map(transform: (T) -> R): Box<R> = Box(transform(value))\n}\n\nfun <T : Comparable<T>> maxOfList(values: List<T>): T? {\n    if (values.isEmpty()) return null\n    var best = values.first()\n    for (value in values) {\n        if (value > best) best = value\n    }\n    return best\n}\n\nfun <T> middleOrNull(values: List<T>): T? =\n    if (values.isEmpty()) null else values[values.size / 2]\n\nfun main() {\n    val box = Box(10).map { it * 2 }\n    println(box.get())\n\n    println(maxOfList(listOf(3, 9, 5)))\n    println(maxOfList(listOf(\"apple\", \"pear\", \"orange\")))\n    println(maxOfList<Int>(emptyList()))\n    println(middleOrNull(listOf(\"a\", \"b\", \"c\")))\n}\n// Kotlin lesson 1148: Generics Exercises",
        "20\n9\npear\nnull\nb\nنکته: مثال درس «Generics Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1149,
        "Extension Function Exercises",
        "این درس به موضوع «Extension Function Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Extension Function Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Extension Function Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun isPrime(n: Int): Boolean {\n    if (n < 2) return false\n    for (i in 2..kotlin.math.sqrt(n.toDouble()).toInt()) {\n        if (n % i == 0) return false\n    }\n    return true\n}\n\nfun main() {\n    println(isPrime(17))\n    println(isPrime(18))\n}\n// Kotlin lesson 1149: Extension Function Exercises",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Extension Function Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1150,
        "Lambda Exercises",
        "این درس به موضوع «Lambda Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Lambda Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lambda Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "data class Server(val host: String = \"localhost\", val port: Int = 80, var secure: Boolean = false)\n\nfun <T> List<T>.filterWith(predicate: (T) -> Boolean): List<T> {\n    val result = mutableListOf<T>()\n    for (item in this) {\n        if (predicate(item)) result.add(item)\n    }\n    return result\n}\n\nfun <A, B, C> compose(f: (A) -> B, g: (B) -> C): (A) -> C = { a -> g(f(a)) }\n\nfun main() {\n    val values = listOf(1, 2, 3, 4, 5).filterWith { it > 2 }\n    println(values)\n\n    val text = buildString {\n        append(\"Hello\")\n        append(\", \")\n        append(\"Lambda\")\n    }\n    println(text)\n\n    val server = Server().apply {\n        secure = true\n        println(\"Configured \" + host + \":\" + port + \" secure=\" + secure)\n    }\n    println(server.secure)\n\n    val doubleThenString = compose<Int, Int, String>({ it * 2 }, { \"value=\" + it })\n    println(doubleThenString(21))\n}\n// Kotlin lesson 1150: Lambda Exercises",
        "[3, 4, 5]\nHello, Lambda\nConfigured localhost:80 secure=true\ntrue\nvalue=42\nنکته: مثال درس «Lambda Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1151,
        "Scope Function Exercises",
        "این درس به موضوع «Scope Function Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Scope Function Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Scope Function Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun isPrime(n: Int): Boolean {\n    if (n < 2) return false\n    for (i in 2..kotlin.math.sqrt(n.toDouble()).toInt()) {\n        if (n % i == 0) return false\n    }\n    return true\n}\n\nfun main() {\n    println(isPrime(17))\n    println(isPrime(18))\n}\n// Kotlin lesson 1151: Scope Function Exercises",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Scope Function Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1152,
        "Collection Exercises",
        "این درس به موضوع «Collection Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Collection Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val words = listOf(\"kotlin\", \"java\", \"kotlin\", \"scala\")\n    println(words.distinct())\n    println(words.groupingBy { it.length }.eachCount())\n}\n// Kotlin lesson 1152: Collection Exercises",
        "خروجی نمونه:\n[kotlin, java, scala]\n{6=2, 4=1, 5=1}\nنکته: طول scala پنج و java چهار است.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1153,
        "Sequence Exercises",
        "این درس به موضوع «Sequence Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Sequence Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun main() {\n    val result = generateSequence(1) { it + 1 }\n        .filter { it % 3 == 0 }\n        .take(4)\n        .toList()\n    println(result)\n}\n// Kotlin lesson 1153: Sequence Exercises",
        "خروجی نمونه:\n[3, 6, 9, 12]\nنکته: خروجی نمونهٔ درس «Sequence Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1154,
        "Exception Handling Exercises",
        "این درس به موضوع «Exception Handling Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Exception Handling Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Exception Handling Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "class InsufficientFundsException(message: String) : Exception(message)\n\nclass Wallet(private var balance: Int) {\n    fun withdraw(amount: Int) {\n        if (amount <= 0) {\n            throw IllegalArgumentException(\"amount must be positive\")\n        }\n        if (amount > balance) {\n            throw InsufficientFundsException(\"balance is \" + balance)\n        }\n        balance -= amount\n    }\n}\n\nfun parseNumber(text: String): Result<Int> =\n    text.toIntOrNull()?.let { Result.success(it) }\n        ?: Result.failure(IllegalArgumentException(\"invalid number: \" + text))\n\nfun main() {\n    val wallet = Wallet(100)\n    try {\n        wallet.withdraw(150)\n    } catch (e: InsufficientFundsException) {\n        println(\"error: \" + e.message)\n    }\n\n    println(parseNumber(\"42\"))\n    println(parseNumber(\"abc\").exceptionOrNull()?.message)\n}\n// Kotlin lesson 1154: Exception Handling Exercises",
        "error: balance is 100\nSuccess(42)\ninvalid number: abc\nنکته: مثال درس «Exception Handling Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1155,
        "Delegation Exercises",
        "این درس به موضوع «Delegation Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Delegation Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Delegation Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "interface Logger { fun log(message: String) }\nclass ConsoleLogger : Logger { override fun log(message: String) = println(\"LOG: $message\") }\nclass App(logger: Logger) : Logger by logger\n\nfun main() {\n    App(ConsoleLogger()).log(\"سلام\")\n}\n// Kotlin lesson 1155: Delegation Exercises",
        "خروجی نمونه:\nLOG: سلام\nنکته: خروجی نمونهٔ درس «Delegation Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1156,
        "Coroutine Exercises",
        "این درس به موضوع «Coroutine Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Coroutine Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Coroutine Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "import kotlinx.coroutines.async\nimport kotlinx.coroutines.runBlocking\n\nfun main() = runBlocking {\n    val first = async { 10 }\n    val second = async { 20 }\n    println(first.await() + second.await())\n}\n// Kotlin lesson 1156: Coroutine Exercises",
        "خروجی نمونه:\n30\nنکته: خروجی نمونهٔ درس «Coroutine Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1157,
        "Flow Exercises",
        "این درس به موضوع «Flow Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Flow Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Flow Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "import kotlinx.coroutines.*\nimport kotlinx.coroutines.flow.*\n\nfun numberFlow(): Flow<Int> = flow {\n    for (i in 1..5) {\n        delay(10)\n        emit(i)\n    }\n}\n\nfun riskyFlow(): Flow<Int> = flow {\n    emit(1)\n    emit(2)\n    throw IllegalStateException(\"boom\")\n}\n\nfun main() = runBlocking {\n    val values = numberFlow()\n        .filter { it % 2 == 0 }\n        .map { it * 10 }\n        .toList()\n    println(values)\n\n    val safe = riskyFlow()\n        .catch { e -> emit(-1) }\n        .toList()\n    println(safe)\n\n    val limited = numberFlow().take(2).toList()\n    println(limited)\n}\n// Kotlin lesson 1157: Flow Exercises",
        "[20, 40]\n[1, 2, -1]\n[1, 2]\nنکته: مثال درس «Flow Exercises» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1158,
        "File Handling Exercises",
        "این درس به موضوع «File Handling Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["File Handling Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "File Handling Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "import java.io.File\n\nfun main() {\n    val file = File.createTempFile(\"words-\", \".txt\")\n    file.deleteOnExit()\n    file.writeText(\"خط اول\" + System.lineSeparator() + \"خط دوم\")\n    println(file.readLines().size)\n}\n// Kotlin lesson 1158: File Handling Exercises",
        "خروجی نمونه:\n2\nنکته: خروجی نمونهٔ درس «File Handling Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1159,
        "Serialization Exercises",
        "این درس به موضوع «Serialization Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Serialization Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Serialization Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class Task(val id: Int, val title: String)\n\nfun main() {\n    println(Json.encodeToString(Task(1, \"تمرین\")))\n}\n// Kotlin lesson 1159: Serialization Exercises",
        "خروجی نمونه:\n{\"id\":1,\"title\":\"تمرین\"}\nنکته: برای اجرا وابستگی kotlinx-serialization-json لازم است.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1160,
        "Unit Testing Exercises",
        "این درس به موضوع «Unit Testing Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Unit Testing Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Unit Testing Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "import kotlin.test.assertEquals\n\nfun fizzBuzz(n: Int): String = when {\n    n % 15 == 0 -> \"FizzBuzz\"\n    n % 3 == 0 -> \"Fizz\"\n    n % 5 == 0 -> \"Buzz\"\n    else -> n.toString()\n}\n\nfun main() {\n    assertEquals(\"FizzBuzz\", fizzBuzz(15))\n    println(\"تست FizzBuzz موفق بود\")\n}\n// Kotlin lesson 1160: Unit Testing Exercises",
        "خروجی نمونه:\nتست FizzBuzz موفق بود\nنکته: خروجی نمونهٔ درس «Unit Testing Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1161,
        "Android Kotlin Challenges",
        "این درس به موضوع «Android Kotlin Challenges» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Android Kotlin Challenges: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Android Kotlin Challenges: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "data class Profile(val name: String, val age: Int)\n\nfun validateProfile(profile: Profile): List<String> = buildList {\n    if (profile.name.isBlank()) add(\"نام خالی است\")\n    if (profile.age !in 0..120) add(\"سن نامعتبر است\")\n}\n\nfun main() {\n    println(validateProfile(Profile(\"سارا\", 25)))\n    println(validateProfile(Profile(\"\", 150)))\n}\n// Kotlin lesson 1161: Android Kotlin Challenges",
        "خروجی نمونه:\n[]\n[نام خالی است, سن نامعتبر است]\nنکته: خروجی نمونهٔ درس «Android Kotlin Challenges» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1162,
        "Jetpack Compose Challenges",
        "این درس به موضوع «Jetpack Compose Challenges» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Jetpack Compose Challenges: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Jetpack Compose Challenges: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "data class CounterState(val count: Int = 0)\n\nfun increment(state: CounterState): CounterState = state.copy(count = state.count + 1)\n\nfun main() {\n    var state = CounterState()\n    repeat(3) { state = increment(state) }\n    println(state)\n}\n// Kotlin lesson 1162: Jetpack Compose Challenges",
        "خروجی نمونه:\nCounterState(count=3)\nنکته: خروجی نمونهٔ درس «Jetpack Compose Challenges» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1163,
        "Kotlin Multiplatform Challenges",
        "این درس به موضوع «Kotlin Multiplatform Challenges» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Kotlin Multiplatform Challenges: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Multiplatform Challenges: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "// commonMain\nexpect fun platformName(): String\n\nfun greeting(): String = \"سلام از ${platformName()}\"\n\nfun main() {\n    println(greeting())\n}\n// Kotlin lesson 1163: Kotlin Multiplatform Challenges",
        "خروجی نمونه:\nسلام از پلتفرم هدف\nنکته: پیاده‌سازی actual در هر source set پلتفرمی تعریف می‌شود.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1164,
        "Algorithm Challenges",
        "این درس به موضوع «Algorithm Challenges» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Algorithm Challenges: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Algorithm Challenges: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun twoSum(numbers: IntArray, target: Int): Pair<Int, Int>? {\n    val seen = mutableMapOf<Int, Int>()\n    for ((index, value) in numbers.withIndex()) {\n        val needed = target - value\n        if (needed in seen) return seen[needed]!! to index\n        seen[value] = index\n    }\n    return null\n}\n\nfun main() {\n    println(twoSum(intArrayOf(2, 7, 11, 15), 9))\n}\n// Kotlin lesson 1164: Algorithm Challenges",
        "خروجی نمونه:\n(0, 1)\nنکته: خروجی نمونهٔ درس «Algorithm Challenges» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1165,
        "Data Structure Challenges",
        "این درس به موضوع «Data Structure Challenges» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Data Structure Challenges: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Data Structure Challenges: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun isBalanced(expression: String): Boolean {\n    val stack = ArrayDeque<Char>()\n    val pairs = mapOf(')' to '(', ']' to '[', '}' to '{')\n    for (char in expression) {\n        if (char in \"([{\") stack.addLast(char)\n        else if (char in \")]}\") {\n            if (stack.removeLastOrNull() != pairs[char]) return false\n        }\n    }\n    return stack.isEmpty()\n}\n\nfun main() {\n    println(isBalanced(\"([]{})\"))\n    println(isBalanced(\"([)]\"))\n}\n// Kotlin lesson 1165: Data Structure Challenges",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Data Structure Challenges» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1166,
        "Debugging Challenges",
        "این درس به موضوع «Debugging Challenges» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Debugging Challenges: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Debugging Challenges: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun average(values: List<Int>): Double {\n    require(values.isNotEmpty()) { \"فهرست نباید خالی باشد\" }\n    return values.sum().toDouble() / values.size\n}\n\nfun main() {\n    println(average(listOf(10, 20, 30)))\n    try {\n        average(emptyList())\n    } catch (e: IllegalArgumentException) {\n        println(e.message)\n    }\n}\n// Kotlin lesson 1166: Debugging Challenges",
        "خروجی نمونه:\n20.0\nفهرست نباید خالی باشد\nنکته: خروجی نمونهٔ درس «Debugging Challenges» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1167,
        "Problem-Solving Exercises",
        "این درس به موضوع «Problem-Solving Exercises» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Problem-Solving Exercises: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Problem-Solving Exercises: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun countWords(text: String): Map<String, Int> =\n    text.lowercase().split(Regex(\"\\\\s+\")).filter { it.isNotBlank() }.groupingBy { it }.eachCount()\n\nfun main() {\n    println(countWords(\"Kotlin kotlin Java\"))\n}\n// Kotlin lesson 1167: Problem-Solving Exercises",
        "خروجی نمونه:\n{kotlin=2, java=1}\nنکته: خروجی نمونهٔ درس «Problem-Solving Exercises» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1168,
        "Kotlin Coding Challenges",
        "این درس به موضوع «Kotlin Coding Challenges» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Kotlin Coding Challenges: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Kotlin Coding Challenges: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "fun rotateRight(values: List<Int>, steps: Int): List<Int> {\n    if (values.isEmpty()) return values\n    val shift = steps % values.size\n    return values.takeLast(shift) + values.dropLast(shift)\n}\n\nfun main() {\n    println(rotateRight(listOf(1, 2, 3, 4), 1))\n}\n// Kotlin lesson 1168: Kotlin Coding Challenges",
        "خروجی نمونه:\n[4, 1, 2, 3]\nنکته: خروجی نمونهٔ درس «Kotlin Coding Challenges» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1169,
        "Real-World Programming Problems",
        "این درس به موضوع «Real-World Programming Problems» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Real-World Programming Problems: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Real-World Programming Problems: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "data class Order(val total: Int, val paid: Boolean)\n\nfun revenue(orders: List<Order>): Int = orders.filter { it.paid }.sumOf { it.total }\nfun unpaidCount(orders: List<Order>): Int = orders.count { !it.paid }\n\nfun main() {\n    val orders = listOf(Order(100, true), Order(50, false), Order(200, true))\n    println(\"درآمد: ${revenue(orders)}\")\n    println(\"پرداخت‌نشده: ${unpaidCount(orders)}\")\n}\n// Kotlin lesson 1169: Real-World Programming Problems",
        "خروجی نمونه:\nدرآمد: 300\nپرداخت‌نشده: 1\nنکته: خروجی نمونهٔ درس «Real-World Programming Problems» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

    add(1170,
        "Final Kotlin Projects",
        "این درس به موضوع «Final Kotlin Projects» در بخش تمرین‌ها و چالش‌ها می‌پردازد. تمرین‌های پایه نحو، متغیر، نوع، تبدیل، عملگر، رشته، عدد، شرط، when، حلقه، بازه، آرایه، تابع، بازگشت، null safety، کلاس و سازنده و ارث‌بری و اینترفیس، data class و enum و جنریک و extension و lambda و scope و مجموعه و sequence و exception و delegation و coroutine و flow و فایل و serialization و تست و چالش‌های اندروید، Compose، KMP، الگوریتم و دیباگ را حل می‌کنید.",
        ["Final Kotlin Projects: مسئله را با مثال‌های کوچک و حالت‌های مرزی تحلیل و سپس کدنویسی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Final Kotlin Projects: ورودی خالی یا نامعتبر و مقادیر حدی را تست کنید و راه‌حل را ساده نگه دارید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: برای هر تمرین یک نمونه ورودی و خروجی و دو تست مرزی بنویسید."],
        "data class Task(val id: Int, val title: String, val done: Boolean = false)\n\nclass TaskManager {\n    private val tasks = mutableListOf<Task>()\n    fun add(title: String) { tasks.add(Task(tasks.size + 1, title)) }\n    fun complete(id: Int) {\n        val index = tasks.indexOfFirst { it.id == id }\n        if (index >= 0) tasks[index] = tasks[index].copy(done = true)\n    }\n    fun pendingTitles(): List<String> = tasks.filterNot { it.done }.map { it.title }\n}\n\nfun main() {\n    val manager = TaskManager()\n    manager.add(\"یادگیری Kotlin\")\n    manager.add(\"ساخت پروژه نهایی\")\n    manager.complete(1)\n    println(manager.pendingTitles())\n}\n// Kotlin lesson 1170: Final Kotlin Projects",
        "خروجی نمونه:\n[ساخت پروژه نهایی]\nنکته: خروجی نمونهٔ درس «Final Kotlin Projects» را با کد مقایسه کنید.",
        "پس از حل، راه‌حل را بازبینی کنید و نام‌گذاری و تجزیه مسئله را بهبود دهید.",
        "kotlin");

})();
