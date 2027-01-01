(function () {
    const add = kotlinGroup("15. Kotlin Null Safety");

    add(281,
        "Introduction to Null Safety",
        "این درس به موضوع «Introduction to Null Safety» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Introduction to Null Safety: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Null Safety: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val name: String? = null\n    val length = name?.length\n    println(length)\n}\n// Kotlin lesson 281: Introduction to Null Safety",
        "خروجی نمونه:\nnull\nنکته: خروجی درس «Introduction to Null Safety» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(282,
        "Nullable Types",
        "این درس به موضوع «Nullable Types» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Nullable Types: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nullable Types: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val name: String? = null\n    val title: String = \"Kotlin\"\n    println(name?.length)\n    println(title.length)\n}\n// Kotlin lesson 282: Nullable Types",
        "null\n6\nنکته: مثال درس «Nullable Types» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(283,
        "Non-Nullable Types",
        "این درس به موضوع «Non-Nullable Types» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Non-Nullable Types: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Non-Nullable Types: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun greet(name: String): String {\n    return \"Hello, \" + name\n}\n\nfun main() {\n    val name = \"Sara\"\n    println(greet(name))\n    println(name.length)\n}\n// Kotlin lesson 283: Non-Nullable Types",
        "Hello, Sara\n4\nنکته: مثال درس «Non-Nullable Types» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(284,
        "Nullable Type Declaration",
        "این درس به موضوع «Nullable Type Declaration» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Nullable Type Declaration: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nullable Type Declaration: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    var nickname: String? = \"علی\"\n    nickname = null\n    println(nickname)\n}\n// Kotlin lesson 284: Nullable Type Declaration",
        "خروجی نمونه:\nnull\nنکته: خروجی درس «Nullable Type Declaration» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(285,
        "Null Values",
        "این درس به موضوع «Null Values» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Null Values: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Null Values: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val empty: String = \"\"\n    val nothing: String? = null\n    println(empty.isEmpty())\n    println(nothing == null)\n    println(nothing?.length ?: -1)\n}\n// Kotlin lesson 285: Null Values",
        "true\ntrue\n-1\nنکته: مثال درس «Null Values» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(286,
        "Null Assignment",
        "این درس به موضوع «Null Assignment» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Null Assignment: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Null Assignment: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    var city: String? = \"تهران\"\n    println(city)\n    city = null\n    println(city)\n}\n// Kotlin lesson 286: Null Assignment",
        "خروجی نمونه:\nتهران\nnull\nنکته: خروجی درس «Null Assignment» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(287,
        "Null Checking",
        "این درس به موضوع «Null Checking» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Null Checking: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Null Checking: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val name: String? = null\n    if (name != null) {\n        println(name.length)\n    } else {\n        println(\"نام خالی است\")\n    }\n}\n// Kotlin lesson 287: Null Checking",
        "خروجی نمونه:\nنام خالی است\nنکته: خروجی درس «Null Checking» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(288,
        "Safe Call Operator",
        "این درس به موضوع «Safe Call Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Safe Call Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Safe Call Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "data class Address(val city: String?)\ndata class User(val address: Address?)\n\nfun main() {\n    val user = User(Address(\"Tehran\"))\n    val noAddress = User(null)\n    println(user.address?.city)\n    println(user.address?.city?.length)\n    println(noAddress.address?.city)\n}\n// Kotlin lesson 288: Safe Call Operator",
        "Tehran\n6\nnull\nنکته: مثال درس «Safe Call Operator» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(289,
        "?. Operator",
        "این درس به موضوع «?. Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["?. Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "?. Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val text: String? = \"Kotlin\"\n    val empty: String? = null\n    println(text?.length)\n    println(empty?.length)\n}\n// Kotlin lesson 289: ?. Operator",
        "خروجی نمونه:\n6\nnull\nنکته: خروجی درس «?. Operator» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(290,
        "Not-Null Assertion Operator",
        "این درس به موضوع «Not-Null Assertion Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Not-Null Assertion Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Not-Null Assertion Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val name: String? = \"Kotlin\"\n    println(name!!.length)\n    val missing: String? = null\n    println(missing?.length ?: 0)\n}\n// Kotlin lesson 290: Not-Null Assertion Operator",
        "6\n0\nنکته: مثال درس «Not-Null Assertion Operator» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(291,
        "!! Operator",
        "این درس به موضوع «!! Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["!! Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "!! Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val text: String? = \"سلام\"\n    println(text!!.length)\n}\n// Kotlin lesson 291: !! Operator",
        "خروجی نمونه:\n4\nنکته: اگر مقدار null باشد، عملگر !! استثنای NullPointerException ایجاد می‌کند.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(292,
        "Elvis Operator",
        "این درس به موضوع «Elvis Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Elvis Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Elvis Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val nickname: String? = null\n    val displayName = nickname ?: \"Guest\"\n    println(displayName)\n    val maybe: String? = \"Sara\"\n    println(maybe?.length ?: 0)\n    val fallback = maybe ?: throw IllegalStateException(\"Missing\")\n    println(fallback)\n}\n// Kotlin lesson 292: Elvis Operator",
        "Guest\n4\nSara\nنکته: مثال درس «Elvis Operator» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(293,
        "?: Operator",
        "این درس به موضوع «?: Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["?: Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "?: Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val input: String? = null\n    val name = input ?: \"مهمان\"\n    println(name)\n}\n// Kotlin lesson 293: ?: Operator",
        "خروجی نمونه:\nمهمان\nنکته: خروجی درس «?: Operator» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(294,
        "Safe Cast Operator",
        "این درس به موضوع «Safe Cast Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Safe Cast Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Safe Cast Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val values: List<Any> = listOf(\"Kotlin\", 42, 3.5)\n    for (value in values) {\n        val text = value as? String\n        println(text ?: \"Not a string\")\n    }\n}\n// Kotlin lesson 294: Safe Cast Operator",
        "Kotlin\nNot a string\nNot a string\nنکته: مثال درس «Safe Cast Operator» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(295,
        "as? Operator",
        "این درس به موضوع «as? Operator» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["as? Operator: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "as? Operator: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val value: Any = 12\n    val text = value as? String\n    val number = value as? Int\n    println(text)\n    println(number)\n}\n// Kotlin lesson 295: as? Operator",
        "خروجی نمونه:\nnull\n12\nنکته: خروجی درس «as? Operator» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(296,
        "Nullable Properties",
        "این درس به موضوع «Nullable Properties» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Nullable Properties: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nullable Properties: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "class Profile(val name: String, val website: String?)\n\nfun main() {\n    val p = Profile(\"سارا\", null)\n    println(p.website?.uppercase() ?: \"وب‌سایت ندارد\")\n}\n// Kotlin lesson 296: Nullable Properties",
        "خروجی نمونه:\nوب‌سایت ندارد\nنکته: خروجی درس «Nullable Properties» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(297,
        "Nullable Function Parameters",
        "این درس به موضوع «Nullable Function Parameters» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Nullable Function Parameters: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nullable Function Parameters: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun greet(name: String?) {\n    println(\"سلام ${name ?: \"مهمان\"}\")\n}\n\nfun main() {\n    greet(\"علی\")\n    greet(null)\n}\n// Kotlin lesson 297: Nullable Function Parameters",
        "خروجی نمونه:\nسلام علی\nسلام مهمان\nنکته: خروجی درس «Nullable Function Parameters» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(298,
        "Nullable Return Types",
        "این درس به موضوع «Nullable Return Types» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Nullable Return Types: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Nullable Return Types: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun findUser(id: Int): String? = if (id == 1) \"سارا\" else null\n\nfun main() {\n    println(findUser(1))\n    println(findUser(2))\n}\n// Kotlin lesson 298: Nullable Return Types",
        "خروجی نمونه:\nسارا\nnull\nنکته: خروجی درس «Nullable Return Types» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(299,
        "Let with Nullable Values",
        "این درس به موضوع «Let with Nullable Values» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Let with Nullable Values: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Let with Nullable Values: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "fun main() {\n    val email: String? = \"user@example.com\"\n    email?.let { value ->\n        println(\"ایمیل: $value\")\n        println(\"طول: ${value.length}\")\n    }\n}\n// Kotlin lesson 299: Let with Nullable Values",
        "خروجی نمونه:\nایمیل: user@example.com\nطول: 16\nنکته: خروجی درس «Let with Nullable Values» را با نمونهٔ بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

    add(300,
        "Null Safety Best Practices",
        "این درس به موضوع «Null Safety Best Practices» در بخش Null Safety می‌پردازد. انواع nullable و غیرnullable، مقدار null، بررسی null، عملگرهای ?.، !!، ?: و as?، گیرنده nullable و let را می‌آموزید تا خطاهای null را به زمان کامپایل بیاورید.",
        ["Null Safety Best Practices: مسیر null بودن مقدار را بررسی و نوع nullable یا غیرnullable را درست انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Null Safety Best Practices: از !! فقط وقتی null قطعاً غیرممکن است استفاده کنید و راه امن‌تری مثل ?. یا ?: را ترجیح دهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک زنجیره دسترسی nullable را با safe call و Elvis مدیریت و خروجی null را آزمایش کنید."],
        "data class Profile(val name: String, val bio: String?)\n\nfun formatProfile(profile: Profile?): String {\n    val current = profile ?: return \"No profile\"\n    val bio = current.bio?.trim()?.takeIf { it.isNotEmpty() } ?: \"No bio\"\n    return current.name + \": \" + bio\n}\n\nfun main() {\n    println(formatProfile(Profile(\"Sara\", \"  Kotlin learner  \")))\n    println(formatProfile(null))\n}\n// Kotlin lesson 300: Null Safety Best Practices",
        "Sara: Kotlin learner\nNo profile\nنکته: مثال درس «Null Safety Best Practices» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "null را در مرزهای داده جدی بگیرید؛ safe call، Elvis و let معمولاً از !! امن‌ترند.",
        "kotlin");

})();
