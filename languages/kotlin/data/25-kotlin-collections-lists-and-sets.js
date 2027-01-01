(function () {
    const add = kotlinGroup("25. Kotlin Collections: Lists and Sets");

    add(481,
        "Introduction to Collections",
        "این درس به موضوع «Introduction to Collections» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["Introduction to Collections: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Collections: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val list = listOf(\"الف\", \"ب\")\n    val set = setOf(1, 2, 2)\n    println(list)\n    println(set)\n}\n// Kotlin lesson 481: Introduction to Collections",
        "خروجی نمونه:\n[الف, ب]\n[1, 2]\nنکته: نتیجهٔ درس «Introduction to Collections» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(482,
        "Collection Hierarchy",
        "این درس به موضوع «Collection Hierarchy» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["Collection Hierarchy: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection Hierarchy: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun show(collection: Collection<Int>) {\n    println(collection.size)\n}\n\nfun main() {\n    show(listOf(1, 2))\n    show(setOf(3, 4, 5))\n}\n// Kotlin lesson 482: Collection Hierarchy",
        "خروجی نمونه:\n2\n3\nنکته: نتیجهٔ درس «Collection Hierarchy» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(483,
        "Iterable Interface",
        "این درس به موضوع «Iterable Interface» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["Iterable Interface: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Iterable Interface: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val iterable: Iterable<Int> = listOf(1, 2, 3)\n    for (value in iterable) {\n        print(value)\n    }\n    println()\n}\n// Kotlin lesson 483: Iterable Interface",
        "خروجی نمونه:\n123\nنکته: نتیجهٔ درس «Iterable Interface» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(484,
        "Collection Interface",
        "این درس به موضوع «Collection Interface» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["Collection Interface: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Collection Interface: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val collection: Collection<String> = listOf(\"کتاب\", \"قلم\")\n    println(collection.isEmpty())\n    println(collection.contains(\"کتاب\"))\n    println(collection.size)\n}\n// Kotlin lesson 484: Collection Interface",
        "خروجی نمونه:\nfalse\ntrue\n2\nنکته: نتیجهٔ درس «Collection Interface» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(485,
        "MutableCollection",
        "این درس به موضوع «MutableCollection» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["MutableCollection: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "MutableCollection: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val items: MutableCollection<Int> = mutableListOf(1, 2)\n    items.add(3)\n    items.remove(1)\n    println(items)\n}\n// Kotlin lesson 485: MutableCollection",
        "خروجی نمونه:\n[2, 3]\nنکته: نتیجهٔ درس «MutableCollection» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(486,
        "Read-Only Collections",
        "این درس به موضوع «Read-Only Collections» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["Read-Only Collections: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Read-Only Collections: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun total(items: List<Int>): Int = items.sum()\n\nfun main() {\n    val numbers = listOf(1, 2, 3)\n    println(total(numbers))\n    println(numbers[0])\n    println(numbers.size)\n}\n// Kotlin lesson 486: Read-Only Collections",
        "6\n1\n3\nنکته: مثال درس «Read-Only Collections» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(487,
        "Mutable Collections",
        "این درس به موضوع «Mutable Collections» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["Mutable Collections: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Mutable Collections: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val names = mutableListOf(\"Sara\", \"Ali\")\n    names.add(\"Reza\")\n    names.remove(\"Ali\")\n    println(names)\n    val scores = mutableMapOf(\"Sara\" to 10)\n    scores[\"Ali\"] = 20\n    println(scores)\n}\n// Kotlin lesson 487: Mutable Collections",
        "[Sara, Reza]\n{Sara=10, Ali=20}\nنکته: مثال درس «Mutable Collections» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(488,
        "List Interface",
        "این درس به موضوع «List Interface» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["List Interface: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "List Interface: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val names: List<String> = listOf(\"سارا\", \"علی\", \"مریم\")\n    println(names[0])\n    println(names.indexOf(\"مریم\"))\n    println(names.subList(0, 2))\n}\n// Kotlin lesson 488: List Interface",
        "خروجی نمونه:\nسارا\n2\n[سارا, علی]\nنکته: نتیجهٔ درس «List Interface» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(489,
        "listOf()",
        "این درس به موضوع «listOf()» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["listOf(): نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "listOf(): خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val empty = listOf<Int>()\n    val values = listOf(1, 2, 3)\n    println(empty)\n    println(values)\n}\n// Kotlin lesson 489: listOf()",
        "خروجی نمونه:\n[]\n[1, 2, 3]\nنکته: نتیجهٔ درس «listOf()» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(490,
        "mutableListOf()",
        "این درس به موضوع «mutableListOf()» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["mutableListOf(): نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "mutableListOf(): خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val empty = listOf<Int>()\n    val values = listOf(1, 2, 3)\n    println(empty)\n    println(values)\n}\n// Kotlin lesson 490: mutableListOf()",
        "خروجی نمونه:\n[]\n[1, 2, 3]\nنکته: نتیجهٔ درس «mutableListOf()» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(491,
        "ArrayList",
        "این درس به موضوع «ArrayList» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["ArrayList: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "ArrayList: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val arrayList = ArrayList<Int>()\n    arrayList.add(10)\n    arrayList.add(20)\n    println(arrayList)\n    println(arrayList.contains(20))\n}\n// Kotlin lesson 491: ArrayList",
        "خروجی نمونه:\n[10, 20]\ntrue\nنکته: نتیجهٔ درس «ArrayList» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(492,
        "LinkedList Concepts",
        "این درس به موضوع «LinkedList Concepts» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["LinkedList Concepts: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "LinkedList Concepts: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "import java.util.LinkedList\n\nfun main() {\n    val list = LinkedList<String>()\n    list.add(\"اول\")\n    list.addFirst(\"شروع\")\n    list.addLast(\"پایان\")\n    println(list)\n}\n// Kotlin lesson 492: LinkedList Concepts",
        "خروجی نمونه:\n[شروع, اول, پایان]\nنکته: LinkedList در کاتلین از کتابخانهٔ Java در دسترس است.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(493,
        "List Indexing",
        "این درس به موضوع «List Indexing» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["List Indexing: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "List Indexing: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val letters = listOf(\"A\", \"B\", \"C\")\n    println(letters[1])\n    println(letters.getOrNull(5))\n    println(letters.first())\n    println(letters.last())\n}\n// Kotlin lesson 493: List Indexing",
        "خروجی نمونه:\nB\nnull\nA\nC\nنکته: نتیجهٔ درس «List Indexing» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(494,
        "List Iteration",
        "این درس به موضوع «List Iteration» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["List Iteration: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "List Iteration: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val names = listOf(\"Sara\", \"Ali\", \"Reza\")\n    for (i in names.indices) {\n        println(\"$i -> \" + names[i])\n    }\n    names.forEachIndexed { index, name ->\n        print(\"$index:$name \")\n    }\n    println()\n    for (name in names.reversed()) {\n        print(\"$name \")\n    }\n    println()\n}\n// Kotlin lesson 494: List Iteration",
        "0 -> Sara\n1 -> Ali\n2 -> Reza\n0:Sara 1:Ali 2:Reza \nReza Ali Sara\nنکته: مثال درس «List Iteration» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(495,
        "List Elements",
        "این درس به موضوع «List Elements» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["List Elements: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "List Elements: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val numbers = mutableListOf(10, 20, 30)\n    println(numbers[1])\n    numbers[1] = 99\n    println(numbers)\n    println(numbers.first())\n    println(numbers.last())\n    println(numbers.getOrNull(5))\n}\n// Kotlin lesson 495: List Elements",
        "20\n[10, 99, 30]\n10\n30\nnull\nنکته: مثال درس «List Elements» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(496,
        "List Sorting",
        "این درس به موضوع «List Sorting» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["List Sorting: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "List Sorting: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val numbers = mutableListOf(3, 1, 4, 2)\n    println(numbers.sorted())\n    numbers.sort()\n    println(numbers)\n    numbers.reverse()\n    println(numbers)\n    val words = listOf(\"kiwi\", \"apple\", \"banana\")\n    println(words.sortedBy { it.length })\n}\n// Kotlin lesson 496: List Sorting",
        "[1, 2, 3, 4]\n[1, 2, 3, 4]\n[4, 3, 2, 1]\n[kiwi, apple, banana]\nنکته: مثال درس «List Sorting» را اجرا کنید و نتیجه را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(497,
        "List Filtering",
        "این درس به موضوع «List Filtering» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["List Filtering: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "List Filtering: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val numbers = listOf(1, 2, 3, 4, 5)\n    println(numbers.filter { it % 2 == 0 })\n    println(numbers.filterIndexed { index, _ -> index < 2 })\n}\n// Kotlin lesson 497: List Filtering",
        "خروجی نمونه:\n[2, 4]\n[1, 2]\nنکته: نتیجهٔ درس «List Filtering» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(498,
        "Set Interface",
        "این درس به موضوع «Set Interface» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["Set Interface: نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Set Interface: خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val set: Set<String> = setOf(\"الف\", \"ب\", \"الف\")\n    println(set)\n    println(set.contains(\"ب\"))\n}\n// Kotlin lesson 498: Set Interface",
        "خروجی نمونه:\n[الف, ب]\ntrue\nنکته: نتیجهٔ درس «Set Interface» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(499,
        "setOf()",
        "این درس به موضوع «setOf()» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["setOf(): نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "setOf(): خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val unique = setOf(1, 2, 2, 3)\n    println(unique)\n    println(unique.size)\n}\n// Kotlin lesson 499: setOf()",
        "خروجی نمونه:\n[1, 2, 3]\n3\nنکته: نتیجهٔ درس «setOf()» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

    add(500,
        "mutableSetOf()",
        "این درس به موضوع «mutableSetOf()» در بخش مجموعه‌ها: لیست‌ها و ست‌ها می‌پردازد. سلسله‌مراتب Collection، Iterable، Collection و MutableCollection، مجموعه‌های فقط‌خواندنی و تغییرپذیر، List، listOf، mutableListOf، ArrayList، مفهوم LinkedList، Set، setOf و mutableSetOf را می‌آموزید.",
        ["mutableSetOf(): نوع مجموعه و قابلیت تغییر آن را بر اساس نیاز انتخاب کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "mutableSetOf(): خواندنی بودن مجموعه به رابط آن بستگی دارد نه صرفاً نوع پنهان؛ عناصر Set یکتا هستند. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک List و Set بسازید، به آن اضافه کنید و تفاوت ترتیب و یکتایی را ببینید."],
        "fun main() {\n    val unique = setOf(1, 2, 2, 3)\n    println(unique)\n    println(unique.size)\n}\n// Kotlin lesson 500: mutableSetOf()",
        "خروجی نمونه:\n[1, 2, 3]\n3\nنکته: نتیجهٔ درس «mutableSetOf()» را با خروجی بالا مقایسه کنید.",
        "در مرزهای API تا حد امکان نوع فقط‌خواندنی List یا Set را برگردانید و تغییرپذیری را داخلی نگه دارید.",
        "kotlin");

})();
