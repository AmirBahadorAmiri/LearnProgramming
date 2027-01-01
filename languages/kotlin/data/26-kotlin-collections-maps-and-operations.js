(function () {
    const add = kotlinGroup("26. Kotlin Collections: Maps and Operations");

    add(501,
        "Map Interface",
        "این درس به موضوع «Map Interface» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Interface: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Interface: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val map: Map<String, Int> = mapOf(\"الف\" to 1, \"ب\" to 2)\n    println(map[\"الف\"])\n    println(map.keys)\n    println(map.values)\n}\n// Kotlin lesson 501: Map Interface",
        "خروجی نمونه:\n1\n[الف, ب]\n[1, 2]\nنکته: نتیجهٔ درس «Map Interface» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(502,
        "mapOf()",
        "این درس به موضوع «mapOf()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["mapOf(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "mapOf(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val capitals = mapOf(\"ایران\" to \"تهران\", \"فرانسه\" to \"پاریس\")\n    println(capitals)\n}\n// Kotlin lesson 502: mapOf()",
        "خروجی نمونه:\n{ایران=تهران, فرانسه=پاریس}\nنکته: نتیجهٔ درس «mapOf()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(503,
        "mutableMapOf()",
        "این درس به موضوع «mutableMapOf()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["mutableMapOf(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "mutableMapOf(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val capitals = mapOf(\"ایران\" to \"تهران\", \"فرانسه\" to \"پاریس\")\n    println(capitals)\n}\n// Kotlin lesson 503: mutableMapOf()",
        "خروجی نمونه:\n{ایران=تهران, فرانسه=پاریس}\nنکته: نتیجهٔ درس «mutableMapOf()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(504,
        "HashMap",
        "این درس به موضوع «HashMap» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["HashMap: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "HashMap: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val map = HashMap<Int, String>()\n    map[1] = \"یک\"\n    map[2] = \"دو\"\n    println(map[1])\n    println(map.size)\n}\n// Kotlin lesson 504: HashMap",
        "خروجی نمونه:\nیک\n2\nنکته: نتیجهٔ درس «HashMap» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(505,
        "LinkedHashMap",
        "این درس به موضوع «LinkedHashMap» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["LinkedHashMap: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LinkedHashMap: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val map = HashMap<Int, String>()\n    map[1] = \"یک\"\n    map[2] = \"دو\"\n    println(map[1])\n    println(map.size)\n}\n// Kotlin lesson 505: LinkedHashMap",
        "خروجی نمونه:\nیک\n2\nنکته: نتیجهٔ درس «LinkedHashMap» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(506,
        "Map Keys and Values",
        "این درس به موضوع «Map Keys and Values» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Keys and Values: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Keys and Values: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val ages = linkedMapOf(\"Sara\" to 25, \"Ali\" to 30, \"Reza\" to 25)\n    println(ages.keys)\n    println(ages.values)\n    println(ages.getValue(\"Ali\"))\n    println(ages.getOrDefault(\"Mina\", 0))\n    println(ages.getOrElse(\"Mina\") { -1 })\n}\n// Kotlin lesson 506: Map Keys and Values",
        "[Sara, Ali, Reza]\n[25, 30, 25]\n30\n0\n-1\nنکته: مثال درس «Map Keys and Values» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(507,
        "Map Entries",
        "این درس به موضوع «Map Entries» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Entries: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Entries: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val items = mapOf(\"apple\" to 3, \"banana\" to 5)\n    val first = items.entries.first()\n    val (key, value) = first\n    println(\"$key -> $value\")\n    for ((name, count) in items) {\n        println(\"$name: $count\")\n    }\n}\n// Kotlin lesson 507: Map Entries",
        "apple -> 3\napple: 3\nbanana: 5\nنکته: مثال درس «Map Entries» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(508,
        "Map Iteration",
        "این درس به موضوع «Map Iteration» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Iteration: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Iteration: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val prices = linkedMapOf(\"book\" to 100, \"pen\" to 20, \"bag\" to 200)\n    for ((item, price) in prices) {\n        println(\"$item = $price\")\n    }\n    prices.forEach { (item, price) ->\n        println(\"$item costs $price\")\n    }\n    println(prices.keys.joinToString(\", \"))\n    println(prices.values.sum())\n}\n// Kotlin lesson 508: Map Iteration",
        "book = 100\npen = 20\nbag = 200\nbook costs 100\npen costs 20\nbag costs 200\nbook, pen, bag\n320\nنکته: مثال درس «Map Iteration» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(509,
        "Map Lookup",
        "این درس به موضوع «Map Lookup» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Lookup: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Lookup: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val ages = mapOf(\"علی\" to 30, \"سارا\" to 25)\n    println(ages[\"علی\"])\n    println(ages[\"رضا\"])\n    println(ages.getOrElse(\"رضا\") { 0 })\n    println(ages.getOrDefault(\"رضا\", -1))\n}\n// Kotlin lesson 509: Map Lookup",
        "خروجی نمونه:\n30\nnull\n0\n-1\nنکته: نتیجهٔ درس «Map Lookup» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(510,
        "Map Updating",
        "این درس به موضوع «Map Updating» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Updating: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Updating: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val map = mutableMapOf(\"الف\" to 1)\n    map[\"ب\"] = 2\n    map.put(\"الف\", 10)\n    map.remove(\"ب\")\n    println(map)\n}\n// Kotlin lesson 510: Map Updating",
        "خروجی نمونه:\n{الف=10}\nنکته: نتیجهٔ درس «Map Updating» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(511,
        "Map Filtering",
        "این درس به موضوع «Map Filtering» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Filtering: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Filtering: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val scores = mapOf(\"علی\" to 15, \"سارا\" to 20, \"رضا\" to 12)\n    val passed = scores.filterValues { it >= 18 }\n    println(passed)\n}\n// Kotlin lesson 511: Map Filtering",
        "خروجی نمونه:\n{سارا=20}\nنکته: نتیجهٔ درس «Map Filtering» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(512,
        "Map Transformation",
        "این درس به موضوع «Map Transformation» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Map Transformation: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Map Transformation: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val prices = mapOf(\"کتاب\" to 100, \"دفتر\" to 50)\n    val withTax = prices.mapValues { (_, price) -> price * 110 / 100 }\n    val labels = prices.map { (name, price) -> \"$name:$price\" }\n    println(withTax)\n    println(labels)\n}\n// Kotlin lesson 512: Map Transformation",
        "خروجی نمونه:\n{کتاب=110, دفتر=55}\n[کتاب:100, دفتر:50]\nنکته: نتیجهٔ درس «Map Transformation» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(513,
        "Collection add()",
        "این درس به موضوع «Collection add()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection add(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection add(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val list = mutableListOf(1, 2)\n    println(list.add(3))\n    println(list)\n}\n// Kotlin lesson 513: Collection add()",
        "خروجی نمونه:\ntrue\n[1, 2, 3]\nنکته: نتیجهٔ درس «Collection add()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(514,
        "Collection remove()",
        "این درس به موضوع «Collection remove()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection remove(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection remove(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val list = mutableListOf(\"الف\", \"ب\", \"ج\")\n    println(list.remove(\"ب\"))\n    println(list.removeAt(0))\n    println(list)\n}\n// Kotlin lesson 514: Collection remove()",
        "خروجی نمونه:\ntrue\nالف\n[ج]\nنکته: نتیجهٔ درس «Collection remove()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(515,
        "Collection contains()",
        "این درس به موضوع «Collection contains()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection contains(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection contains(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val names = listOf(\"علی\", \"سارا\")\n    println(names.contains(\"سارا\"))\n    println(\"رضا\" in names)\n}\n// Kotlin lesson 515: Collection contains()",
        "خروجی نمونه:\ntrue\nfalse\nنکته: نتیجهٔ درس «Collection contains()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(516,
        "Collection size",
        "این درس به موضوع «Collection size» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection size: عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection size: دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val values = listOf(1, 2, 3)\n    println(values.size)\n    println(values.count())\n}\n// Kotlin lesson 516: Collection size",
        "خروجی نمونه:\n3\n3\nنکته: نتیجهٔ درس «Collection size» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(517,
        "Collection isEmpty()",
        "این درس به موضوع «Collection isEmpty()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection isEmpty(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection isEmpty(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val empty = emptyList<Int>()\n    val filled = listOf(1)\n    println(empty.isEmpty())\n    println(filled.isNotEmpty())\n}\n// Kotlin lesson 517: Collection isEmpty()",
        "خروجی نمونه:\ntrue\ntrue\nنکته: نتیجهٔ درس «Collection isEmpty()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(518,
        "Collection first()",
        "این درس به موضوع «Collection first()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection first(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection first(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val numbers = listOf(5, 6, 7)\n    println(numbers.first())\n    println(numbers.firstOrNull { it > 6 })\n}\n// Kotlin lesson 518: Collection first()",
        "خروجی نمونه:\n5\n7\nنکته: نتیجهٔ درس «Collection first()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(519,
        "Collection last()",
        "این درس به موضوع «Collection last()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection last(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection last(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val values = listOf(1, 2, 3)\n    println(values.last())\n    println(values.lastOrNull { it < 3 })\n}\n// Kotlin lesson 519: Collection last()",
        "خروجی نمونه:\n3\n2\nنکته: نتیجهٔ درس «Collection last()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

    add(520,
        "Collection count()",
        "این درس به موضوع «Collection count()» در بخش مجموعه‌ها: Map و عملیات می‌پردازد. Map، mapOf، mutableMapOf، HashMap و LinkedHashMap، کلید و مقدار، entry، پیمایش، جست‌وجو و به‌روزرسانی، فیلتر و تبدیل Map و عملیات رایج مجموعه مثل add، remove، contains، size، isEmpty، first، last و count را مرور می‌کنید.",
        ["Collection count(): عملیات نگاشت یا مجموعه موردنظر را با کلید و مقدار مشخص آزمایش کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection count(): دسترسی به کلید ناموجود null برمی‌گرداند؛ از getValue یا getOrElse برای رفتار مشخص استفاده کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Map بسازید، مقدار کلید را به‌روزرسانی و ورودی‌ها را فیلتر و به لیست تبدیل کنید."],
        "fun main() {\n    val values = listOf(1, 2, 3, 4, 5)\n    println(values.count())\n    println(values.count { it % 2 == 1 })\n}\n// Kotlin lesson 520: Collection count()",
        "خروجی نمونه:\n5\n3\nنکته: نتیجهٔ درس «Collection count()» را با خروجی بالا مقایسه کنید.",
        "Map ترتیب را تضمین نمی‌کند مگر LinkedHashMap؛ برای دسترسی مطمئن از getOrElse یا getValue استفاده کنید.",
        "kotlin");

})();
