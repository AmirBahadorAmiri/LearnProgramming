(function () {
    const add = kotlinGroup("51. Kotlin Algorithms and Data Structures");

    add(1061,
        "Introduction to Algorithms",
        "این درس به موضوع «Introduction to Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Introduction to Algorithms: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Algorithms: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun findMax(values: List<Int>): Int? = if (values.isEmpty()) null else values.max()\n\nfun main() {\n    println(findMax(listOf(4, 9, 2)))\n    println(findMax(emptyList()))\n}\n// Kotlin lesson 1061: Introduction to Algorithms",
        "خروجی نمونه:\n9\nnull\nنکته: خروجی نمونهٔ درس «Introduction to Algorithms» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1062,
        "Algorithm Complexity",
        "این درس به موضوع «Algorithm Complexity» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Algorithm Complexity: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Algorithm Complexity: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun main() {\n    val n = 100\n    println(\"خطی: ${n}\")\n    println(\"درجه دو: ${n * n}\")\n}\n// Kotlin lesson 1062: Algorithm Complexity",
        "خروجی نمونه:\nخطی: 100\nدرجه دو: 10000\nنکته: پیچیدگی رشد تعداد عملیات را بر حسب اندازهٔ ورودی بیان می‌کند.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1063,
        "Big O Notation",
        "این درس به موضوع «Big O Notation» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Big O Notation: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Big O Notation: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun main() {\n    val cases = listOf(\"O(1)\", \"O(log n)\", \"O(n)\", \"O(n log n)\", \"O(n^2)\")\n    println(cases.joinToString(\" < \"))\n}\n// Kotlin lesson 1063: Big O Notation",
        "خروجی نمونه:\nO(1) < O(log n) < O(n) < O(n log n) < O(n^2)\nنکته: خروجی نمونهٔ درس «Big O Notation» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1064,
        "Time Complexity",
        "این درس به موضوع «Time Complexity» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Time Complexity: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Time Complexity: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun hasPairSum(values: List<Int>, target: Int): Boolean {\n    val seen = HashSet<Int>()\n    for (value in values) {\n        if (target - value in seen) return true\n        seen.add(value)\n    }\n    return false\n}\n\nfun main() {\n    println(hasPairSum(listOf(2, 7, 11, 15), 9))\n}\n// Kotlin lesson 1064: Time Complexity",
        "خروجی نمونه:\ntrue\nنکته: این راه‌حل زمان O(n) و حافظه O(n) دارد.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1065,
        "Space Complexity",
        "این درس به موضوع «Space Complexity» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Space Complexity: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Space Complexity: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun reverseInPlace(values: IntArray): IntArray {\n    var left = 0\n    var right = values.lastIndex\n    while (left < right) {\n        val temp = values[left]\n        values[left] = values[right]\n        values[right] = temp\n        left++\n        right--\n    }\n    return values\n}\n\nfun main() {\n    println(reverseInPlace(intArrayOf(1, 2, 3, 4)).contentToString())\n}\n// Kotlin lesson 1065: Space Complexity",
        "خروجی نمونه:\n[4, 3, 2, 1]\nنکته: الگوریتم درجا با حافظهٔ اضافهٔ O(1) کار می‌کند.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1066,
        "Arrays and Algorithms",
        "این درس به موضوع «Arrays and Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Arrays and Algorithms: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Arrays and Algorithms: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun secondLargest(values: IntArray): Int? {\n    if (values.size < 2) return null\n    var first = Int.MIN_VALUE\n    var second = Int.MIN_VALUE\n    for (value in values) {\n        if (value > first) {\n            second = first\n            first = value\n        } else if (value > second && value != first) {\n            second = value\n        }\n    }\n    return second\n}\n\nfun main() {\n    println(secondLargest(intArrayOf(4, 9, 9, 2)))\n}\n// Kotlin lesson 1066: Arrays and Algorithms",
        "خروجی نمونه:\n4\nنکته: خروجی نمونهٔ درس «Arrays and Algorithms» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1067,
        "Strings and Algorithms",
        "این درس به موضوع «Strings and Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Strings and Algorithms: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Strings and Algorithms: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun isPalindrome(text: String): Boolean {\n    val clean = text.lowercase().filter { it.isLetterOrDigit() }\n    return clean == clean.reversed()\n}\n\nfun main() {\n    println(isPalindrome(\"سلام\"))\n    println(isPalindrome(\"level\"))\n}\n// Kotlin lesson 1067: Strings and Algorithms",
        "خروجی نمونه:\nfalse\ntrue\nنکته: خروجی نمونهٔ درس «Strings and Algorithms» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1068,
        "Lists and Algorithms",
        "این درس به موضوع «Lists and Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Lists and Algorithms: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Lists and Algorithms: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun removeDuplicates(values: List<Int>): List<Int> {\n    val seen = HashSet<Int>()\n    val result = mutableListOf<Int>()\n    for (value in values) {\n        if (seen.add(value)) result.add(value)\n    }\n    return result\n}\n\nfun main() {\n    println(removeDuplicates(listOf(1, 2, 2, 3, 1)))\n}\n// Kotlin lesson 1068: Lists and Algorithms",
        "خروجی نمونه:\n[1, 2, 3]\nنکته: خروجی نمونهٔ درس «Lists and Algorithms» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1069,
        "Linked Lists",
        "این درس به موضوع «Linked Lists» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Linked Lists: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Linked Lists: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "class Node(val value: Int, var next: Node? = null)\n\nfun main() {\n    val head = Node(1, Node(2, Node(3)))\n    var current: Node? = head\n    val values = mutableListOf<Int>()\n    while (current != null) {\n        values.add(current.value)\n        current = current.next\n    }\n    println(values)\n}\n// Kotlin lesson 1069: Linked Lists",
        "خروجی نمونه:\n[1, 2, 3]\nنکته: خروجی نمونهٔ درس «Linked Lists» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1070,
        "Stacks",
        "این درس به موضوع «Stacks» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Stacks: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Stacks: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "class Stack<T> {\n    private val items = mutableListOf<T>()\n    fun push(value: T) { items.add(value) }\n    fun pop(): T? = if (items.isEmpty()) null else items.removeAt(items.lastIndex)\n    fun peek(): T? = items.lastOrNull()\n    fun isEmpty() = items.isEmpty()\n}\n\nfun main() {\n    val stack = Stack<Int>()\n    stack.push(1)\n    stack.push(2)\n    println(stack.pop())\n    println(stack.peek())\n}\n// Kotlin lesson 1070: Stacks",
        "خروجی نمونه:\n2\n1\nنکته: خروجی نمونهٔ درس «Stacks» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1071,
        "Queues",
        "این درس به موضوع «Queues» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Queues: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Queues: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "class Queue<T> {\n    private val items = ArrayDeque<T>()\n    fun enqueue(value: T) { items.addLast(value) }\n    fun dequeue(): T? = items.removeFirstOrNull()\n    fun size() = items.size\n}\n\nfun main() {\n    val queue = Queue<String>()\n    queue.enqueue(\"الف\")\n    queue.enqueue(\"ب\")\n    println(queue.dequeue())\n    println(queue.size())\n}\n// Kotlin lesson 1071: Queues",
        "خروجی نمونه:\nالف\n1\nنکته: خروجی نمونهٔ درس «Queues» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1072,
        "Hash Tables",
        "این درس به موضوع «Hash Tables» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Hash Tables: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Hash Tables: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun main() {\n    val table = HashMap<String, Int>()\n    table[\"الف\"] = 1\n    table[\"ب\"] = 2\n    println(table[\"الف\"])\n    println(table.containsKey(\"ج\"))\n}\n// Kotlin lesson 1072: Hash Tables",
        "خروجی نمونه:\n1\nfalse\nنکته: در HashMap میانگین جست‌وجو و درج O(1) است.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1073,
        "Sets and Maps",
        "این درس به موضوع «Sets and Maps» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Sets and Maps: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Sets and Maps: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun main() {\n    val set = setOf(1, 2, 2, 3)\n    val map = mapOf(\"الف\" to 1, \"ب\" to 2)\n    println(set)\n    println(map.keys)\n}\n// Kotlin lesson 1073: Sets and Maps",
        "خروجی نمونه:\n[1, 2, 3]\n[الف, ب]\nنکته: خروجی نمونهٔ درس «Sets and Maps» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1074,
        "Trees",
        "این درس به موضوع «Trees» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Trees: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Trees: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "data class TreeNode(val label: String, val children: List<TreeNode> = emptyList())\n\nfun countNodes(node: TreeNode): Int = 1 + node.children.sumOf { countNodes(it) }\n\nfun main() {\n    val tree = TreeNode(\"ریشه\", listOf(TreeNode(\"الف\"), TreeNode(\"ب\", listOf(TreeNode(\"ج\")))))\n    println(countNodes(tree))\n}\n// Kotlin lesson 1074: Trees",
        "خروجی نمونه:\n4\nنکته: خروجی نمونهٔ درس «Trees» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1075,
        "Binary Trees",
        "این درس به موضوع «Binary Trees» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Binary Trees: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Binary Trees: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "class Node(val value: Int, val left: Node? = null, val right: Node? = null)\n\nfun height(node: Node?): Int {\n    if (node == null) return 0\n    return 1 + maxOf(height(node.left), height(node.right))\n}\n\nfun main() {\n    val root = Node(1, Node(2), Node(3, Node(4), null))\n    println(height(root))\n}\n// Kotlin lesson 1075: Binary Trees",
        "خروجی نمونه:\n3\nنکته: خروجی نمونهٔ درس «Binary Trees» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1076,
        "Binary Search Trees",
        "این درس به موضوع «Binary Search Trees» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Binary Search Trees: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Binary Search Trees: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "class TreeNode(var value: Int, var left: TreeNode? = null, var right: TreeNode? = null)\n\nfun insert(node: TreeNode?, value: Int): TreeNode {\n    if (node == null) return TreeNode(value)\n    if (value < node.value) node.left = insert(node.left, value)\n    else if (value > node.value) node.right = insert(node.right, value)\n    return node\n}\n\nfun main() {\n    var root: TreeNode? = null\n    for (value in listOf(5, 3, 7)) root = insert(root, value)\n    println(\"${root?.value} ${root?.left?.value} ${root?.right?.value}\")\n}\n// Kotlin lesson 1076: Binary Search Trees",
        "خروجی نمونه:\n5 3 7\nنکته: خروجی نمونهٔ درس «Binary Search Trees» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1077,
        "Heaps",
        "این درس به موضوع «Heaps» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Heaps: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Heaps: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "import java.util.PriorityQueue\n\nfun main() {\n    val heap = PriorityQueue<Int>()\n    heap.add(5)\n    heap.add(1)\n    heap.add(3)\n    println(heap.poll())\n    println(heap.poll())\n}\n// Kotlin lesson 1077: Heaps",
        "خروجی نمونه:\n1\n3\nنکته: خروجی نمونهٔ درس «Heaps» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1078,
        "Graphs",
        "این درس به موضوع «Graphs» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Graphs: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Graphs: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun main() {\n    val graph = mapOf(\n        \"A\" to listOf(\"B\", \"C\"),\n        \"B\" to listOf(\"D\"),\n        \"C\" to emptyList<String>(),\n        \"D\" to emptyList<String>()\n    )\n    println(\"رأس‌ها: ${graph.keys}\")\n    println(\"درجهٔ A: ${graph[\"A\"]?.size}\")\n}\n// Kotlin lesson 1078: Graphs",
        "خروجی نمونه:\nرأس‌ها: [A, B, C, D]\nدرجهٔ A: 2\nنکته: خروجی نمونهٔ درس «Graphs» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1079,
        "Graph Traversal",
        "این درس به موضوع «Graph Traversal» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Graph Traversal: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Graph Traversal: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun traverse(graph: Map<String, List<String>>, start: String): List<String> {\n    val visited = mutableSetOf(start)\n    val queue = ArrayDeque(listOf(start))\n    val order = mutableListOf<String>()\n    while (queue.isNotEmpty()) {\n        val node = queue.removeFirst()\n        order.add(node)\n        for (next in graph[node].orEmpty()) {\n            if (visited.add(next)) queue.addLast(next)\n        }\n    }\n    return order\n}\n\nfun main() {\n    val graph = mapOf(\"A\" to listOf(\"B\", \"C\"), \"B\" to listOf(\"D\"), \"C\" to emptyList(), \"D\" to emptyList())\n    println(traverse(graph, \"A\"))\n}\n// Kotlin lesson 1079: Graph Traversal",
        "خروجی نمونه:\n[A, B, C, D]\nنکته: خروجی نمونهٔ درس «Graph Traversal» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1080,
        "Breadth-First Search",
        "این درس به موضوع «Breadth-First Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Breadth-First Search: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Breadth-First Search: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun bfsDistance(graph: Map<String, List<String>>, start: String, target: String): Int? {\n    val queue = ArrayDeque(listOf(start to 0))\n    val visited = mutableSetOf(start)\n    while (queue.isNotEmpty()) {\n        val (node, distance) = queue.removeFirst()\n        if (node == target) return distance\n        for (next in graph[node].orEmpty()) {\n            if (visited.add(next)) queue.addLast(next to distance + 1)\n        }\n    }\n    return null\n}\n\nfun main() {\n    val graph = mapOf(\"A\" to listOf(\"B\", \"C\"), \"B\" to listOf(\"D\"), \"C\" to emptyList(), \"D\" to emptyList())\n    println(bfsDistance(graph, \"A\", \"D\"))\n}\n// Kotlin lesson 1080: Breadth-First Search",
        "خروجی نمونه:\n2\nنکته: خروجی نمونهٔ درس «Breadth-First Search» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1081,
        "Depth-First Search",
        "این درس به موضوع «Depth-First Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Depth-First Search: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Depth-First Search: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun dfs(graph: Map<String, List<String>>, node: String, visited: MutableSet<String> = mutableSetOf()): List<String> {\n    if (!visited.add(node)) return emptyList()\n    val result = mutableListOf(node)\n    for (next in graph[node].orEmpty()) result.addAll(dfs(graph, next, visited))\n    return result\n}\n\nfun main() {\n    val graph = mapOf(\"A\" to listOf(\"B\", \"C\"), \"B\" to listOf(\"D\"), \"C\" to emptyList(), \"D\" to emptyList())\n    println(dfs(graph, \"A\"))\n}\n// Kotlin lesson 1081: Depth-First Search",
        "خروجی نمونه:\n[A, B, D, C]\nنکته: خروجی نمونهٔ درس «Depth-First Search» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1082,
        "Linear Search",
        "این درس به موضوع «Linear Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Linear Search: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Linear Search: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun linearSearch(values: List<Int>, target: Int): Int? {\n    for (index in values.indices) {\n        if (values[index] == target) return index\n    }\n    return null\n}\n\nfun main() {\n    println(linearSearch(listOf(4, 2, 9, 1), 9))\n    println(linearSearch(listOf(4, 2, 9, 1), 7))\n}\n// Kotlin lesson 1082: Linear Search",
        "خروجی نمونه:\n2\nnull\nنکته: خروجی نمونهٔ درس «Linear Search» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1083,
        "Binary Search",
        "این درس به موضوع «Binary Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Binary Search: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Binary Search: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun binarySearch(values: List<Int>, target: Int): Int? {\n    var low = 0\n    var high = values.lastIndex\n    while (low <= high) {\n        val mid = (low + high) / 2\n        when {\n            values[mid] == target -> return mid\n            values[mid] < target -> low = mid + 1\n            else -> high = mid - 1\n        }\n    }\n    return null\n}\n\nfun main() {\n    println(binarySearch(listOf(1, 3, 5, 7, 9), 7))\n}\n// Kotlin lesson 1083: Binary Search",
        "خروجی نمونه:\n3\nنکته: خروجی نمونهٔ درس «Binary Search» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1084,
        "Bubble Sort",
        "این درس به موضوع «Bubble Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Bubble Sort: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Bubble Sort: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun bubbleSort(values: IntArray): IntArray {\n    for (i in 0 until values.size - 1) {\n        for (j in 0 until values.size - 1 - i) {\n            if (values[j] > values[j + 1]) {\n                val temp = values[j]\n                values[j] = values[j + 1]\n                values[j + 1] = temp\n            }\n        }\n    }\n    return values\n}\n\nfun main() {\n    println(bubbleSort(intArrayOf(5, 2, 4, 1)).contentToString())\n}\n// Kotlin lesson 1084: Bubble Sort",
        "خروجی نمونه:\n[1, 2, 4, 5]\nنکته: خروجی نمونهٔ درس «Bubble Sort» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1085,
        "Selection Sort",
        "این درس به موضوع «Selection Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Selection Sort: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Selection Sort: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun selectionSort(values: IntArray): IntArray {\n    for (i in values.indices) {\n        var minIndex = i\n        for (j in i + 1 until values.size) {\n            if (values[j] < values[minIndex]) minIndex = j\n        }\n        val temp = values[i]\n        values[i] = values[minIndex]\n        values[minIndex] = temp\n    }\n    return values\n}\n\nfun main() {\n    println(selectionSort(intArrayOf(3, 1, 2)).contentToString())\n}\n// Kotlin lesson 1085: Selection Sort",
        "خروجی نمونه:\n[1, 2, 3]\nنکته: خروجی نمونهٔ درس «Selection Sort» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1086,
        "Insertion Sort",
        "این درس به موضوع «Insertion Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Insertion Sort: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Insertion Sort: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun insertionSort(values: IntArray): IntArray {\n    for (i in 1 until values.size) {\n        val key = values[i]\n        var j = i - 1\n        while (j >= 0 && values[j] > key) {\n            values[j + 1] = values[j]\n            j--\n        }\n        values[j + 1] = key\n    }\n    return values\n}\n\nfun main() {\n    println(insertionSort(intArrayOf(4, 2, 5, 1)).contentToString())\n}\n// Kotlin lesson 1086: Insertion Sort",
        "خروجی نمونه:\n[1, 2, 4, 5]\nنکته: خروجی نمونهٔ درس «Insertion Sort» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1087,
        "Merge Sort",
        "این درس به موضوع «Merge Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Merge Sort: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Merge Sort: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun mergeSort(values: List<Int>): List<Int> {\n    if (values.size <= 1) return values\n    val mid = values.size / 2\n    val left = mergeSort(values.subList(0, mid))\n    val right = mergeSort(values.subList(mid, values.size))\n    val merged = mutableListOf<Int>()\n    var i = 0\n    var j = 0\n    while (i < left.size && j < right.size) {\n        if (left[i] <= right[j]) merged.add(left[i++]) else merged.add(right[j++])\n    }\n    while (i < left.size) merged.add(left[i++])\n    while (j < right.size) merged.add(right[j++])\n    return merged\n}\n\nfun main() {\n    println(mergeSort(listOf(5, 1, 4, 2, 3)))\n}\n// Kotlin lesson 1087: Merge Sort",
        "خروجی نمونه:\n[1, 2, 3, 4, 5]\nنکته: خروجی نمونهٔ درس «Merge Sort» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1088,
        "Quick Sort",
        "این درس به موضوع «Quick Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Quick Sort: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Quick Sort: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun quickSort(values: IntArray, low: Int = 0, high: Int = values.lastIndex) {\n    if (low >= high) return\n    val pivot = values[high]\n    var i = low\n    for (j in low until high) {\n        if (values[j] <= pivot) {\n            val temp = values[i]; values[i] = values[j]; values[j] = temp\n            i++\n        }\n    }\n    val temp = values[i]; values[i] = values[high]; values[high] = temp\n    quickSort(values, low, i - 1)\n    quickSort(values, i + 1, high)\n}\n\nfun main() {\n    val values = intArrayOf(9, 3, 7, 1)\n    quickSort(values)\n    println(values.contentToString())\n}\n// Kotlin lesson 1088: Quick Sort",
        "خروجی نمونه:\n[1, 3, 7, 9]\nنکته: خروجی نمونهٔ درس «Quick Sort» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1089,
        "Recursion Algorithms",
        "این درس به موضوع «Recursion Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Recursion Algorithms: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Recursion Algorithms: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun factorial(n: Int): Int = if (n <= 1) 1 else n * factorial(n - 1)\n\nfun main() {\n    println(factorial(5))\n    println(factorial(0))\n}\n// Kotlin lesson 1089: Recursion Algorithms",
        "خروجی نمونه:\n120\n1\nنکته: خروجی نمونهٔ درس «Recursion Algorithms» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

    add(1090,
        "Dynamic Programming",
        "این درس به موضوع «Dynamic Programming» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی الگوریتم و Big O، تحلیل زمان و فضا، الگوریتم‌های آرایه و رشته و لیست، لیست پیوندی، پشته، صف، جدول هش، مجموعه و نگاشت، درخت و BST و heap، گراف و BFS و DFS، جست‌وجو و مرتب‌سازی، بازگشت و برنامه‌ریزی پویا را تمرین می‌کنید.",
        ["Dynamic Programming: ورودی و خروجی و حالت پایه الگوریتم را قبل از پیاده‌سازی مشخص کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Dynamic Programming: بهترین، میانگین و بدترین حالت و حافظه مصرفی را در نظر بگیرید و از بازگشت بی‌پایان جلوگیری کنید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک الگوریتم جست‌وجو یا مرتب‌سازی را روی چند ورودی مرزی تست و پیچیدگی آن را تحلیل کنید."],
        "fun waysToClimb(steps: Int): Int {\n    val dp = IntArray(steps + 1)\n    dp[0] = 1\n    for (i in 1..steps) {\n        dp[i] = dp[i - 1] + if (i >= 2) dp[i - 2] else 0\n    }\n    return dp[steps]\n}\n\nfun main() {\n    println(waysToClimb(5))\n}\n// Kotlin lesson 1090: Dynamic Programming",
        "خروجی نمونه:\n8\nنکته: خروجی نمونهٔ درس «Dynamic Programming» را با کد مقایسه کنید.",
        "ابتدا راه‌حل درست و خوانا بنویسید، سپس با اندازه‌گیری و تحلیل Big O گلوگاه را بهبود دهید.",
        "kotlin");

})();
