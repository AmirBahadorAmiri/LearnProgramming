(function () {
    const add = pythonGroup("67. Advanced Algorithms and Problem Solving");

    add(1981,
        "Heap Sort",
        "در این درس موضوع «Heap Sort» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Heap Sort: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Heap Sort: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import heapq\n\ndef heap_sort(items):\n    heap = items[:]\n    heapq.heapify(heap)\n    return [heapq.heappop(heap) for _ in range(len(heap))]\n\nprint(heap_sort([5, 2, 9, 1]))",
        "خروجی نمونه:\n[1, 2, 5, 9]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1982,
        "Counting Sort",
        "در این درس موضوع «Counting Sort» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Counting Sort: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Counting Sort: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def counting_sort(items):\n    if not items:\n        return []\n    counts = [0] * (max(items) + 1)\n    for item in items:\n        counts[item] += 1\n    result = []\n    for value, count in enumerate(counts):\n        result.extend([value] * count)\n    return result\n\nprint(counting_sort([4, 2, 2, 8, 3]))",
        "خروجی نمونه:\n[2, 2, 3, 4, 8]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1983,
        "Radix Sort",
        "در این درس موضوع «Radix Sort» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Radix Sort: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Radix Sort: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def radix_sort(items):\n    numbers = items[:]\n    if not numbers:\n        return numbers\n    place = 1\n    while max(numbers) // place > 0:\n        buckets = [[] for _ in range(10)]\n        for number in numbers:\n            buckets[(number // place) % 10].append(number)\n        numbers = [number for bucket in buckets for number in bucket]\n        place *= 10\n    return numbers\n\nprint(radix_sort([170, 45, 75, 90, 802, 24]))",
        "خروجی نمونه:\n[24, 45, 75, 90, 170, 802]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1984,
        "Recursion Algorithms",
        "در این درس موضوع «Recursion Algorithms» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Recursion Algorithms: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Recursion Algorithms: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def factorial(n):\n    return 1 if n <= 1 else n * factorial(n - 1)\n\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(factorial(5), fib(8))",
        "خروجی نمونه:\n120 21",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1985,
        "Backtracking",
        "در این درس موضوع «Backtracking» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Backtracking: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Backtracking: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def permutations(items):\n    result = []\n    def backtrack(path, remaining):\n        if not remaining:\n            result.append(path[:])\n            return\n        for index, item in enumerate(remaining):\n            path.append(item)\n            backtrack(path, remaining[:index] + remaining[index + 1:])\n            path.pop()\n    backtrack([], list(items))\n    return result\n\nprint(permutations([1, 2, 3]))",
        "خروجی نمونه:\n[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1986,
        "Dynamic Programming",
        "در این درس موضوع «Dynamic Programming» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dynamic Programming: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Dynamic Programming: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def climb(n):\n    a, b = 1, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return b\n\ndef knapsack(weights, values, capacity):\n    dp = [0] * (capacity + 1)\n    for weight, value in zip(weights, values):\n        for cap in range(capacity, weight - 1, -1):\n            dp[cap] = max(dp[cap], dp[cap - weight] + value)\n    return dp[capacity]\n\nprint([climb(n) for n in range(1, 6)])\nprint(knapsack([1, 3, 4], [15, 20, 30], 4))",
        "خروجی نمونه:\n[1, 2, 3, 5, 8]\n35",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1987,
        "Greedy Algorithms",
        "در این درس موضوع «Greedy Algorithms» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Greedy Algorithms: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Greedy Algorithms: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def coin_change(amount, coins=(25, 10, 5, 1)):\n    result = []\n    for coin in coins:\n        count, amount = divmod(amount, coin)\n        result.extend([coin] * count)\n    return result\n\nprint(coin_change(41))",
        "خروجی نمونه:\n[25, 10, 5, 1]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1988,
        "Divide and Conquer",
        "در این درس موضوع «Divide and Conquer» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Divide and Conquer: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Divide and Conquer: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def merge_sort(items):\n    if len(items) <= 1:\n        return items\n    middle = len(items) // 2\n    left, right = merge_sort(items[:middle]), merge_sort(items[middle:])\n    result = []\n    while left and right:\n        result.append(left.pop(0) if left[0] <= right[0] else right.pop(0))\n    return result + left + right\n\nprint(merge_sort([3, 1, 4, 2]))",
        "خروجی نمونه:\n[1, 2, 3, 4]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1989,
        "Two-Pointer Technique",
        "در این درس موضوع «Two-Pointer Technique» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Two-Pointer Technique: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Two-Pointer Technique: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def pair_sum(numbers, target):\n    left, right = 0, len(numbers) - 1\n    while left < right:\n        total = numbers[left] + numbers[right]\n        if total == target:\n            return numbers[left], numbers[right]\n        if total < target:\n            left += 1\n        else:\n            right -= 1\n    return None\n\nprint(pair_sum([1, 2, 4, 7, 11], 9))",
        "خروجی نمونه:\n(2, 7)",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1990,
        "Sliding Window Technique",
        "در این درس موضوع «Sliding Window Technique» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sliding Window Technique: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Sliding Window Technique: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def longest_unique(text):\n    seen = {}\n    start = 0\n    best = 0\n    for index, char in enumerate(text):\n        if char in seen and seen[char] >= start:\n            start = seen[char] + 1\n        seen[char] = index\n        best = max(best, index - start + 1)\n    return best\n\nprint(longest_unique(\"abcabcbb\"))\nprint(longest_unique(\"pwwkew\"))",
        "خروجی نمونه:\n3\n3",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1991,
        "Hashing Techniques",
        "در این درس موضوع «Hashing Techniques» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Hashing Techniques: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Hashing Techniques: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def two_sum(numbers, target):\n    seen = {}\n    for index, value in enumerate(numbers):\n        if target - value in seen:\n            return seen[target - value], index\n        seen[value] = index\n    return None\n\nprint(two_sum([2, 7, 11, 15], 9))",
        "خروجی نمونه:\n(0, 1)",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1992,
        "Prefix Sums",
        "در این درس موضوع «Prefix Sums» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Prefix Sums: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Prefix Sums: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def prefix_sums(numbers):\n    result = [0]\n    for number in numbers:\n        result.append(result[-1] + number)\n    return result\n\nprefix = prefix_sums([2, 4, 6])\nprint(prefix)\nprint(prefix[3] - prefix[1])",
        "خروجی نمونه:\n[0, 2, 6, 12]\n8",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1993,
        "Searching in Trees",
        "در این درس موضوع «Searching in Trees» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Searching in Trees: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Searching in Trees: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value, self.left, self.right = value, left, right\n\ndef contains(node, target):\n    if node is None:\n        return False\n    if node.value == target:\n        return True\n    return contains(node.left, target) or contains(node.right, target)\n\nroot = Node(8, Node(3), Node(10))\nprint(contains(root, 3), contains(root, 7))",
        "خروجی نمونه:\nTrue False",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1994,
        "Tree Traversal",
        "در این درس موضوع «Tree Traversal» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Tree Traversal: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Tree Traversal: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "class Node:\n    def __init__(self, value, left=None, right=None):\n        self.value, self.left, self.right = value, left, right\n\ndef inorder(node):\n    return [] if node is None else inorder(node.left) + [node.value] + inorder(node.right)\n\nroot = Node(2, Node(1), Node(3))\nprint(inorder(root))",
        "خروجی نمونه:\n[1, 2, 3]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1995,
        "Graph Traversal",
        "در این درس موضوع «Graph Traversal» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Graph Traversal: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Graph Traversal: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "graph = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [], \"D\": []}\ndef dfs(start):\n    stack, seen, order = [start], set(), []\n    while stack:\n        node = stack.pop()\n        if node in seen:\n            continue\n        seen.add(node)\n        order.append(node)\n        stack.extend(reversed(graph[node]))\n    return order\n\nprint(dfs(\"A\"))",
        "خروجی نمونه:\n['A', 'B', 'D', 'C']",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1996,
        "Dijkstra's Algorithm",
        "در این درس موضوع «Dijkstra's Algorithm» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dijkstra's Algorithm: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Dijkstra's Algorithm: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import heapq\n\ndef dijkstra(graph, start):\n    distances = {start: 0}\n    heap = [(0, start)]\n    while heap:\n        distance, node = heapq.heappop(heap)\n        if distance > distances.get(node, float(\"inf\")):\n            continue\n        for neighbor, weight in graph[node]:\n            candidate = distance + weight\n            if candidate < distances.get(neighbor, float(\"inf\")):\n                distances[neighbor] = candidate\n                heapq.heappush(heap, (candidate, neighbor))\n    return distances\n\ngraph = {\"A\": [(\"B\", 1), (\"C\", 4)], \"B\": [(\"C\", 2)], \"C\": []}\nprint(dijkstra(graph, \"A\"))",
        "خروجی نمونه:\n{'A': 0, 'B': 1, 'C': 3}",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1997,
        "Bellman-Ford Algorithm",
        "در این درس موضوع «Bellman-Ford Algorithm» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Bellman-Ford Algorithm: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Bellman-Ford Algorithm: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def bellman_ford(edges, vertices, start):\n    distances = {vertex: float(\"inf\") for vertex in vertices}\n    distances[start] = 0\n    for _ in range(len(vertices) - 1):\n        for source, target, weight in edges:\n            if distances[source] + weight < distances[target]:\n                distances[target] = distances[source] + weight\n    return distances\n\nedges = [(\"A\", \"B\", 4), (\"A\", \"C\", 2), (\"C\", \"B\", -1), (\"B\", \"D\", 2), (\"C\", \"D\", 4)]\nprint(bellman_ford(edges, \"ABCD\", \"A\"))",
        "خروجی نمونه:\n{'A': 0, 'B': 1, 'C': 2, 'D': 3}",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1998,
        "Floyd-Warshall Algorithm",
        "در این درس موضوع «Floyd-Warshall Algorithm» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Floyd-Warshall Algorithm: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Floyd-Warshall Algorithm: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "INF = float(\"inf\")\ndist = [\n    [0, 3, INF, 7],\n    [8, 0, 2, INF],\n    [5, INF, 0, 1],\n    [2, INF, INF, 0],\n]\nfor k in range(4):\n    for i in range(4):\n        for j in range(4):\n            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])\nprint(dist[0][3])",
        "خروجی نمونه:\n6",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(1999,
        "Topological Sorting",
        "در این درس موضوع «Topological Sorting» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Topological Sorting: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Topological Sorting: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from collections import deque\n\ngraph = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\"], \"D\": []}\nindegree = {node: 0 for node in graph}\nfor node in graph:\n    for neighbor in graph[node]:\n        indegree[neighbor] += 1\nqueue = deque([node for node in graph if indegree[node] == 0])\norder = []\nwhile queue:\n    node = queue.popleft()\n    order.append(node)\n    for neighbor in graph[node]:\n        indegree[neighbor] -= 1\n        if indegree[neighbor] == 0:\n            queue.append(neighbor)\nprint(order)",
        "خروجی نمونه:\n['A', 'B', 'C', 'D']",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2000,
        "Minimum Spanning Trees",
        "در این درس موضوع «Minimum Spanning Trees» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Minimum Spanning Trees: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Minimum Spanning Trees: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def find(parent, node):\n    while parent[node] != node:\n        parent[node] = parent[parent[node]]\n        node = parent[node]\n    return node\n\nedges = [(1, \"A\", \"B\"), (2, \"B\", \"C\"), (3, \"A\", \"C\")]\nparent = {vertex: vertex for vertex in \"ABC\"}\ntotal = 0\nfor weight, a, b in sorted(edges):\n    root_a, root_b = find(parent, a), find(parent, b)\n    if root_a != root_b:\n        parent[root_a] = root_b\n        total += weight\nprint(total)",
        "خروجی نمونه:\n3",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2001,
        "Kruskal's Algorithm",
        "در این درس موضوع «Kruskal's Algorithm» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Kruskal's Algorithm: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Kruskal's Algorithm: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def find(parent, node):\n    while parent[node] != node:\n        parent[node] = parent[parent[node]]\n        node = parent[node]\n    return node\n\nedges = [(1, \"A\", \"B\"), (2, \"B\", \"C\"), (3, \"A\", \"C\")]\nparent = {vertex: vertex for vertex in \"ABC\"}\ntotal = 0\nfor weight, a, b in sorted(edges):\n    root_a, root_b = find(parent, a), find(parent, b)\n    if root_a != root_b:\n        parent[root_a] = root_b\n        total += weight\nprint(total)",
        "خروجی نمونه:\n3",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2002,
        "Prim's Algorithm",
        "در این درس موضوع «Prim's Algorithm» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Prim's Algorithm: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Prim's Algorithm: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import heapq\n\ngraph = {\"A\": [(\"B\", 1), (\"C\", 4)], \"B\": [(\"A\", 1), (\"C\", 2)], \"C\": [(\"A\", 4), (\"B\", 2)]}\nvisited = {\"A\"}\nheap = [(weight, neighbor) for neighbor, weight in graph[\"A\"]]\ntotal = 0\nwhile heap:\n    weight, node = heapq.heappop(heap)\n    if node in visited:\n        continue\n    visited.add(node)\n    total += weight\n    for neighbor, w in graph[node]:\n        if neighbor not in visited:\n            heapq.heappush(heap, (w, neighbor))\nprint(total, len(visited))",
        "خروجی نمونه:\n3 3",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2003,
        "Shortest Path Problems",
        "در این درس موضوع «Shortest Path Problems» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Shortest Path Problems: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Shortest Path Problems: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from collections import deque\n\ndef shortest_path(graph, start, target):\n    queue = deque([(start, [start])])\n    seen = {start}\n    while queue:\n        node, path = queue.popleft()\n        if node == target:\n            return path\n        for neighbor in graph[node]:\n            if neighbor not in seen:\n                seen.add(neighbor)\n                queue.append((neighbor, path + [neighbor]))\n    return None\n\ngraph = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\"], \"D\": []}\nprint(shortest_path(graph, \"A\", \"D\"))",
        "خروجی نمونه:\n['A', 'B', 'D']",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2004,
        "String Matching Algorithms",
        "در این درس موضوع «String Matching Algorithms» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["String Matching Algorithms: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "String Matching Algorithms: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def search(text, pattern):\n    positions = []\n    for index in range(len(text) - len(pattern) + 1):\n        if text[index:index + len(pattern)] == pattern:\n            positions.append(index)\n    return positions\n\nprint(search(\"abracadabra\", \"abra\"))",
        "خروجی نمونه:\n[0, 7]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2005,
        "Knuth-Morris-Pratt Algorithm",
        "در این درس موضوع «Knuth-Morris-Pratt Algorithm» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Knuth-Morris-Pratt Algorithm: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Knuth-Morris-Pratt Algorithm: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def prefix_table(pattern):\n    table = [0] * len(pattern)\n    j = 0\n    for i in range(1, len(pattern)):\n        while j > 0 and pattern[i] != pattern[j]:\n            j = table[j - 1]\n        if pattern[i] == pattern[j]:\n            j += 1\n        table[i] = j\n    return table\n\nprint(prefix_table(\"ABABAC\"))",
        "خروجی نمونه:\n[0, 0, 1, 2, 3, 0]",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2006,
        "Complexity Analysis",
        "در این درس موضوع «Complexity Analysis» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Complexity Analysis: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Complexity Analysis: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "steps = [\n    \"understand constraints and examples\",\n    \"choose a data structure\",\n    \"write a simple correct solution\",\n    \"test edge cases\",\n    \"improve time and space complexity\",\n]\nprint(len(steps), \"problem-solving steps\")",
        "خروجی نمونه:\n5 problem-solving steps",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2007,
        "Algorithm Design Techniques",
        "در این درس موضوع «Algorithm Design Techniques» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Algorithm Design Techniques: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Algorithm Design Techniques: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "steps = [\n    \"understand constraints and examples\",\n    \"choose a data structure\",\n    \"write a simple correct solution\",\n    \"test edge cases\",\n    \"improve time and space complexity\",\n]\nprint(len(steps), \"problem-solving steps\")",
        "خروجی نمونه:\n5 problem-solving steps",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2008,
        "Competitive Programming",
        "در این درس موضوع «Competitive Programming» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Competitive Programming: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Competitive Programming: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    numbers = list(map(int, data))\n    print(sum(numbers))\n\nif __name__ == \"__main__\":\n    main()",
        "خروجی نمونه:\nFor input: 1 2 3 4 -> 10",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2009,
        "Problem Decomposition",
        "در این درس موضوع «Problem Decomposition» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Problem Decomposition: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Problem Decomposition: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def parse(text):\n    return [int(part) for part in text.split()]\n\ndef solve(numbers):\n    return max(numbers) - min(numbers)\n\ndef main():\n    numbers = parse(\"4 1 9 3\")\n    print(solve(numbers))\n\nmain()",
        "خروجی نمونه:\n8",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

    add(2010,
        "Problem-Solving Strategies",
        "در این درس موضوع «Problem-Solving Strategies» را در بخش «الگوریتم‌های پیشرفته و حل مسئله» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Problem-Solving Strategies: جایگاه و کاربرد این موضوع را در «الگوریتم‌های پیشرفته و حل مسئله» تشخیص دهید.", "Problem-Solving Strategies: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: الگوریتم‌های پیشرفته و حل مسئله را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "steps = [\n    \"understand constraints and examples\",\n    \"choose a data structure\",\n    \"write a simple correct solution\",\n    \"test edge cases\",\n    \"improve time and space complexity\",\n]\nprint(len(steps), \"problem-solving steps\")",
        "خروجی نمونه:\n5 problem-solving steps",
        "درستی الگوریتم را با تست‌های کوچک بررسی کنید و پیچیدگی زمانی/فضایی آن را تحلیل نمایید.",
        "python");

})();
