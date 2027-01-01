(function () {
    const add = kotlinGroup("28. Kotlin Sequences");

    add(561,
        "Introduction to Sequences",
        "این درس به موضوع «Introduction to Sequences» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Introduction to Sequences: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Sequences: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val sequence = sequenceOf(1, 2, 3, 4)\n    val result = sequence.filter { it % 2 == 0 }.map { it * 10 }.toList()\n    println(result)\n}\n// Kotlin lesson 561: Introduction to Sequences",
        "خروجی نمونه:\n[20, 40]\nنکته: نتیجهٔ درس «Introduction to Sequences» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(562,
        "Sequence Interface",
        "این درس به موضوع «Sequence Interface» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence Interface: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence Interface: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun show(sequence: Sequence<Int>) {\n    println(sequence.toList())\n}\n\nfun main() {\n    show(sequenceOf(1, 2, 3))\n}\n// Kotlin lesson 562: Sequence Interface",
        "خروجی نمونه:\n[1, 2, 3]\nنکته: نتیجهٔ درس «Sequence Interface» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(563,
        "Creating Sequences",
        "این درس به موضوع «Creating Sequences» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Creating Sequences: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Creating Sequences: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val a = sequenceOf(\"الف\", \"ب\")\n    val b = listOf(1, 2).asSequence()\n    val c = generateSequence(1) { if (it < 4) it + 1 else null }\n    println(a.toList())\n    println(b.toList())\n    println(c.toList())\n}\n// Kotlin lesson 563: Creating Sequences",
        "خروجی نمونه:\n[الف, ب]\n[1, 2]\n[1, 2, 3, 4]\nنکته: نتیجهٔ درس «Creating Sequences» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(564,
        "sequenceOf()",
        "این درس به موضوع «sequenceOf()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["sequenceOf(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "sequenceOf(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val sequence = sequenceOf(10, 20, 30)\n    println(sequence.first())\n    println(sequence.toList())\n}\n// Kotlin lesson 564: sequenceOf()",
        "خروجی نمونه:\n10\n[10, 20, 30]\nنکته: نتیجهٔ درس «sequenceOf()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(565,
        "asSequence()",
        "این درس به موضوع «asSequence()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["asSequence(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "asSequence(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val list = listOf(1, 2, 3)\n    val sequence = list.asSequence().map { it * 2 }\n    println(sequence.toList())\n}\n// Kotlin lesson 565: asSequence()",
        "خروجی نمونه:\n[2, 4, 6]\nنکته: نتیجهٔ درس «asSequence()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(566,
        "generateSequence()",
        "این درس به موضوع «generateSequence()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["generateSequence(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "generateSequence(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val even = generateSequence(2) { it + 2 }.take(4)\n    println(even.toList())\n}\n// Kotlin lesson 566: generateSequence()",
        "خروجی نمونه:\n[2, 4, 6, 8]\nنکته: نتیجهٔ درس «generateSequence()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(567,
        "Sequence Builders",
        "این درس به موضوع «Sequence Builders» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence Builders: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence Builders: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val sequence = sequence {\n        yield(1)\n        yieldAll(listOf(2, 3))\n        yield(4)\n    }\n    println(sequence.toList())\n}\n// Kotlin lesson 567: Sequence Builders",
        "خروجی نمونه:\n[1, 2, 3, 4]\nنکته: نتیجهٔ درس «Sequence Builders» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(568,
        "Sequence Iteration",
        "این درس به موضوع «Sequence Iteration» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence Iteration: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence Iteration: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val sequence = sequenceOf(\"الف\", \"ب\", \"ج\")\n    for (item in sequence) {\n        println(item)\n    }\n}\n// Kotlin lesson 568: Sequence Iteration",
        "خروجی نمونه:\nالف\nب\nج\nنکته: نتیجهٔ درس «Sequence Iteration» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(569,
        "Lazy Evaluation",
        "این درس به موضوع «Lazy Evaluation» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Lazy Evaluation: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lazy Evaluation: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val seq = sequenceOf(1, 2, 3, 4).map {\n        println(\"mapping $it\")\n        it * 10\n    }\n    println(\"before terminal\")\n    println(seq.take(2).toList())\n}\n// Kotlin lesson 569: Lazy Evaluation",
        "before terminal\nmapping 1\nmapping 2\n[10, 20]\nنکته: مثال درس «Lazy Evaluation» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(570,
        "Eager vs Lazy Operations",
        "این درس به موضوع «Eager vs Lazy Operations» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Eager vs Lazy Operations: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Eager vs Lazy Operations: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    var calls = 0\n    val lazyResult = sequenceOf(1, 2, 3)\n        .map { calls++; it * 2 }\n        .first()\n    println(lazyResult)\n    println(calls)\n}\n// Kotlin lesson 570: Eager vs Lazy Operations",
        "خروجی نمونه:\n2\n1\nنکته: Sequence فقط تا رسیدن به اولین نتیجهٔ لازم محاسبه می‌کند.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(571,
        "Intermediate Operations",
        "این درس به موضوع «Intermediate Operations» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Intermediate Operations: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Intermediate Operations: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    var executed = 0\n    val sequence = sequenceOf(1, 2, 3).map { executed++; it * 10 }\n    println(executed)\n    println(sequence.toList())\n    println(executed)\n}\n// Kotlin lesson 571: Intermediate Operations",
        "خروجی نمونه:\n0\n[10, 20, 30]\n3\nنکته: عملیات میانی تا فراخوانی عملیات پایانی اجرا نمی‌شوند.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(572,
        "Terminal Operations",
        "این درس به موضوع «Terminal Operations» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Terminal Operations: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Terminal Operations: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val sequence = sequenceOf(3, 1, 2)\n    println(sequence.count())\n    println(sequence.sorted().toList())\n}\n// Kotlin lesson 572: Terminal Operations",
        "خروجی نمونه:\n3\n[1, 2, 3]\nنکته: نتیجهٔ درس «Terminal Operations» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(573,
        "Sequence map()",
        "این درس به موضوع «Sequence map()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence map(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence map(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val result = (1..5).asSequence().map { it * it }.toList()\n    println(result)\n}\n// Kotlin lesson 573: Sequence map()",
        "خروجی نمونه:\n[1, 4, 9, 16, 25]\nنکته: نتیجهٔ درس «Sequence map()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(574,
        "Sequence filter()",
        "این درس به موضوع «Sequence filter()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence filter(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence filter(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val result = (1..10).asSequence().filter { it % 2 == 0 }.toList()\n    println(result)\n}\n// Kotlin lesson 574: Sequence filter()",
        "خروجی نمونه:\n[2, 4, 6, 8, 10]\nنکته: نتیجهٔ درس «Sequence filter()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(575,
        "Sequence flatMap()",
        "این درس به موضوع «Sequence flatMap()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence flatMap(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence flatMap(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val result = listOf(\"ab\", \"cd\").asSequence().flatMap { it.asSequence() }.toList()\n    println(result)\n}\n// Kotlin lesson 575: Sequence flatMap()",
        "خروجی نمونه:\n[a, b, c, d]\nنکته: نتیجهٔ درس «Sequence flatMap()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(576,
        "Sequence take()",
        "این درس به موضوع «Sequence take()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence take(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence take(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val result = generateSequence(1) { it + 1 }.take(5).toList()\n    println(result)\n}\n// Kotlin lesson 576: Sequence take()",
        "خروجی نمونه:\n[1, 2, 3, 4, 5]\nنکته: نتیجهٔ درس «Sequence take()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(577,
        "Sequence drop()",
        "این درس به موضوع «Sequence drop()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence drop(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence drop(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val result = (1..6).asSequence().drop(2).toList()\n    println(result)\n}\n// Kotlin lesson 577: Sequence drop()",
        "خروجی نمونه:\n[3, 4, 5, 6]\nنکته: نتیجهٔ درس «Sequence drop()» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(578,
        "Sequence toList()",
        "این درس به موضوع «Sequence toList()» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence toList(): Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence toList(): Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val sequence = sequenceOf(\"الف\", \"ب\")\n    val list = sequence.toList()\n    println(list)\n    println(list is List)\n}\n// Kotlin lesson 578: Sequence toList()",
        "خروجی نمونه:\n[الف, ب]\ntrue\nنکته: toList عملیات پایانی است و Sequence را به List تبدیل می‌کند.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(579,
        "Sequence Performance",
        "این درس به موضوع «Sequence Performance» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequence Performance: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequence Performance: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val result = (1..1_000_000).asSequence()\n        .filter { it % 2 == 0 }\n        .map { it * 2 }\n        .take(3)\n        .toList()\n    println(result)\n}\n// Kotlin lesson 579: Sequence Performance",
        "خروجی نمونه:\n[4, 8, 12]\nنکته: نتیجهٔ درس «Sequence Performance» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

    add(580,
        "Sequences vs Collections",
        "این درس به موضوع «Sequences vs Collections» در بخش Sequenceها می‌پردازد. رابط Sequence، ساخت با sequenceOf، asSequence، generateSequence و sequence builder، ارزیابی تنبل، عملیات میانی و پایانی، map/filter/flatMap/take/drop و تبدیل toList و تفاوت کارایی با Collection را یاد می‌گیرید.",
        ["Sequences vs Collections: Sequence را در جایی که زنجیره چندمرحله‌ای و داده بزرگ دارید به کار ببرید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sequences vs Collections: Sequence تنبل است و تا عملیات پایانی اجرا نمی‌شود؛ چند بار مصرف کردن آن می‌تواند محاسبه را تکرار کند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک Sequence از اعداد بسازید، چند عملیات میانی بدهید و با take محدود و toList کنید."],
        "fun main() {\n    val numbers = listOf(1, 2, 3, 4)\n    val eager = numbers.map { it * 2 }\n    val lazy = numbers.asSequence().map { it * 2 }.toList()\n    println(eager == lazy)\n}\n// Kotlin lesson 580: Sequences vs Collections",
        "خروجی نمونه:\ntrue\nنکته: نتیجهٔ درس «Sequences vs Collections» را با خروجی بالا مقایسه کنید.",
        "برای داده کوچک Collection کافی است؛ Sequence را وقتی به کاهش حافظه یا محاسبه کوتاه‌مدار نیاز دارید انتخاب کنید.",
        "kotlin");

})();
