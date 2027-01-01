(function () {
    const add = jsGroup("49. JavaScript Algorithms and Data Structures");

    add(1658,
        "Introduction to Algorithms",
        "این درس به موضوع «Introduction to Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Introduction to Algorithms: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Algorithms: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const steps = ['Understand input', 'Design steps', 'Implement', 'Test edge cases'];\nsteps.forEach(s => console.log(s));\n// JavaScript lesson 1658: Introduction to Algorithms",
        "خروجی نمونه:\nUnderstand input\nDesign steps\nImplement\nTest edge cases\nنکته: خروجی مثال درس «Introduction to Algorithms» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1659,
        "Algorithm Complexity",
        "این درس به موضوع «Algorithm Complexity» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Algorithm Complexity: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Algorithm Complexity: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const growth = { constant: 1, logarithmic: Math.log2(1024), linear: 1024, quadratic: 1024 * 1024 };\nconsole.log('O(1):', growth.constant);\nconsole.log('O(log n) for n=1024:', growth.logarithmic);\nconsole.log('O(n) for n=1024:', growth.linear);\nconsole.log('O(n^2) for n=1024:', growth.quadratic);\n// JavaScript lesson 1659: Algorithm Complexity",
        "خروجی نمونه:\nO(1): 1\nO(log n) for n=1024: 10\nO(n) for n=1024: 1024\nO(n^2) for n=1024: 1048576\nنکته: خروجی مثال درس «Algorithm Complexity» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1660,
        "Big O Notation",
        "این درس به موضوع «Big O Notation» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Big O Notation: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Big O Notation: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const growth = { constant: 1, logarithmic: Math.log2(1024), linear: 1024, quadratic: 1024 * 1024 };\nconsole.log('O(1):', growth.constant);\nconsole.log('O(log n) for n=1024:', growth.logarithmic);\nconsole.log('O(n) for n=1024:', growth.linear);\nconsole.log('O(n^2) for n=1024:', growth.quadratic);\n// JavaScript lesson 1660: Big O Notation",
        "خروجی نمونه:\nO(1): 1\nO(log n) for n=1024: 10\nO(n) for n=1024: 1024\nO(n^2) for n=1024: 1048576\nنکته: خروجی مثال درس «Big O Notation» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1661,
        "Time Complexity",
        "این درس به موضوع «Time Complexity» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Time Complexity: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Time Complexity: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const growth = { constant: 1, logarithmic: Math.log2(1024), linear: 1024, quadratic: 1024 * 1024 };\nconsole.log('O(1):', growth.constant);\nconsole.log('O(log n) for n=1024:', growth.logarithmic);\nconsole.log('O(n) for n=1024:', growth.linear);\nconsole.log('O(n^2) for n=1024:', growth.quadratic);\n// JavaScript lesson 1661: Time Complexity",
        "خروجی نمونه:\nO(1): 1\nO(log n) for n=1024: 10\nO(n) for n=1024: 1024\nO(n^2) for n=1024: 1048576\nنکته: خروجی مثال درس «Time Complexity» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1662,
        "Space Complexity",
        "این درس به موضوع «Space Complexity» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Space Complexity: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Space Complexity: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const growth = { constant: 1, logarithmic: Math.log2(1024), linear: 1024, quadratic: 1024 * 1024 };\nconsole.log('O(1):', growth.constant);\nconsole.log('O(log n) for n=1024:', growth.logarithmic);\nconsole.log('O(n) for n=1024:', growth.linear);\nconsole.log('O(n^2) for n=1024:', growth.quadratic);\n// JavaScript lesson 1662: Space Complexity",
        "خروجی نمونه:\nO(1): 1\nO(log n) for n=1024: 10\nO(n) for n=1024: 1024\nO(n^2) for n=1024: 1048576\nنکته: خروجی مثال درس «Space Complexity» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1663,
        "Arrays and Algorithms",
        "این درس به موضوع «Arrays and Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Arrays and Algorithms: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Arrays and Algorithms: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function reverseArray(arr) {\n  return [...arr].reverse();\n}\nconsole.log(reverseArray([1, 2, 3]));\n// JavaScript lesson 1663: Arrays and Algorithms",
        "خروجی نمونه:\n[ 3, 2, 1 ]\nنکته: خروجی مثال درس «Arrays and Algorithms» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1664,
        "Strings and Algorithms",
        "این درس به موضوع «Strings and Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Strings and Algorithms: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Strings and Algorithms: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function isPalindrome(text) {\n  const clean = text.toLowerCase().replace(/[^a-z0-9]/g, '');\n  return clean === [...clean].reverse().join('');\n}\nconsole.log(isPalindrome('Level'));\n// JavaScript lesson 1664: Strings and Algorithms",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Strings and Algorithms» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1665,
        "Objects and Hash Tables",
        "این درس به موضوع «Objects and Hash Tables» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Objects and Hash Tables: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Objects and Hash Tables: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const table = { apple: 3, banana: 5 };\nconsole.log(table.apple, table.banana);\n// JavaScript lesson 1665: Objects and Hash Tables",
        "خروجی نمونه:\n3 5\nنکته: خروجی مثال درس «Objects and Hash Tables» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1666,
        "Linked Lists",
        "این درس به موضوع «Linked Lists» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Linked Lists: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Linked Lists: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "class Node {\n  constructor(value) { this.value = value; this.next = null; }\n}\nclass LinkedList {\n  constructor() { this.head = null; this.size = 0; }\n  add(value) {\n    const node = new Node(value);\n    if (!this.head) this.head = node;\n    else {\n      let current = this.head;\n      while (current.next) current = current.next;\n      current.next = node;\n    }\n    this.size++;\n  }\n  toArray() {\n    const out = [];\n    for (let cur = this.head; cur; cur = cur.next) out.push(cur.value);\n    return out;\n  }\n}\nconst list = new LinkedList();\nlist.add('a'); list.add('b');\nconsole.log(list.toArray(), list.size);\n// JavaScript lesson 1666: Linked Lists",
        "خروجی نمونه:\n[ 'a', 'b' ] 2\nنکته: خروجی مثال درس «Linked Lists» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1667,
        "Stacks",
        "این درس به موضوع «Stacks» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Stacks: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Stacks: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const stack = [];\nstack.push(1); stack.push(2);\nconsole.log(stack.pop(), stack);\n// JavaScript lesson 1667: Stacks",
        "خروجی نمونه:\n2 [ 1 ]\nنکته: خروجی مثال درس «Stacks» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1668,
        "Queues",
        "این درس به موضوع «Queues» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Queues: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Queues: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const queue = [];\nqueue.push('a'); queue.push('b');\nconsole.log(queue.shift(), queue);\n// JavaScript lesson 1668: Queues",
        "خروجی نمونه:\na [ 'b' ]\nنکته: خروجی مثال درس «Queues» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1669,
        "Hash Maps",
        "این درس به موضوع «Hash Maps» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Hash Maps: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Hash Maps: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const map = new Map([['a', 1]]);\nmap.set('b', 2);\nconsole.log(map.get('a'), map.has('b'), map.size);\n// JavaScript lesson 1669: Hash Maps",
        "خروجی نمونه:\n1 true 2\nنکته: خروجی مثال درس «Hash Maps» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1670,
        "Sets",
        "این درس به موضوع «Sets» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Sets: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Sets: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const set = new Set([1, 2, 2, 3]);\nconsole.log([...set]);\n// JavaScript lesson 1670: Sets",
        "خروجی نمونه:\n[ 1, 2, 3 ]\nنکته: خروجی مثال درس «Sets» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1671,
        "Trees",
        "این درس به موضوع «Trees» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Trees: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Trees: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const tree = { value: 1, children: [{ value: 2, children: [] }, { value: 3, children: [] }] };\nfunction countNodes(node) {\n  return 1 + node.children.reduce((sum, child) => sum + countNodes(child), 0);\n}\nconsole.log(countNodes(tree));\n// JavaScript lesson 1671: Trees",
        "خروجی نمونه:\n3\nنکته: خروجی مثال درس «Trees» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1672,
        "Binary Trees",
        "این درس به موضوع «Binary Trees» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Binary Trees: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Binary Trees: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function maxDepth(node) {\n  if (!node) return 0;\n  return 1 + Math.max(maxDepth(node.left), maxDepth(node.right));\n}\nconst root = { value: 1, left: { value: 2 }, right: { value: 3 } };\nconsole.log(maxDepth(root));\n// JavaScript lesson 1672: Binary Trees",
        "خروجی نمونه:\n2\nنکته: خروجی مثال درس «Binary Trees» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1673,
        "Binary Search Trees",
        "این درس به موضوع «Binary Search Trees» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Binary Search Trees: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Binary Search Trees: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "class BST {\n  constructor() { this.root = null; }\n  insert(value) {\n    const node = { value, left: null, right: null };\n    if (!this.root) { this.root = node; return; }\n    let cur = this.root;\n    while (true) {\n      if (value < cur.value) {\n        if (!cur.left) { cur.left = node; return; }\n        cur = cur.left;\n      } else {\n        if (!cur.right) { cur.right = node; return; }\n        cur = cur.right;\n      }\n    }\n  }\n  search(value) {\n    let cur = this.root;\n    while (cur) {\n      if (cur.value === value) return true;\n      cur = value < cur.value ? cur.left : cur.right;\n    }\n    return false;\n  }\n}\nconst bst = new BST();\n[5, 3, 7].forEach(v => bst.insert(v));\nconsole.log(bst.search(3), bst.search(9));\n// JavaScript lesson 1673: Binary Search Trees",
        "خروجی نمونه:\ntrue false\nنکته: خروجی مثال درس «Binary Search Trees» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1674,
        "Heaps",
        "این درس به موضوع «Heaps» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Heaps: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Heaps: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "class MinHeap {\n  constructor() { this.items = []; }\n  push(value) {\n    this.items.push(value);\n    this.items.sort((a, b) => a - b);\n  }\n  pop() { return this.items.shift(); }\n}\nconst heap = new MinHeap();\n[5, 2, 8].forEach(v => heap.push(v));\nconsole.log(heap.pop(), heap.pop());\n// JavaScript lesson 1674: Heaps",
        "خروجی نمونه:\n2 5\nنکته: خروجی مثال درس «Heaps» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1675,
        "Graphs",
        "این درس به موضوع «Graphs» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Graphs: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Graphs: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const graph = {\n  A: ['B', 'C'],\n  B: ['D'],\n  C: ['D'],\n  D: []\n};\nconsole.log('Nodes:', Object.keys(graph).length);\n// JavaScript lesson 1675: Graphs",
        "خروجی نمونه:\nNodes: 4\nنکته: خروجی مثال درس «Graphs» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1676,
        "Graph Traversal",
        "این درس به موضوع «Graph Traversal» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Graph Traversal: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Graph Traversal: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "const graph = { A: ['B', 'C'], B: ['D'], C: [], D: [] };\nfunction traverse(start) {\n  const seen = new Set();\n  const stack = [start];\n  const order = [];\n  while (stack.length) {\n    const node = stack.pop();\n    if (seen.has(node)) continue;\n    seen.add(node);\n    order.push(node);\n    stack.push(...(graph[node] || []));\n  }\n  return order;\n}\nconsole.log(traverse('A'));\n// JavaScript lesson 1676: Graph Traversal",
        "خروجی نمونه:\n[ 'A', 'C', 'B', 'D' ]\nنکته: خروجی مثال درس «Graph Traversal» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1677,
        "Breadth-First Search",
        "این درس به موضوع «Breadth-First Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Breadth-First Search: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Breadth-First Search: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function bfs(graph, start) {\n  const queue = [start];\n  const visited = new Set([start]);\n  const order = [];\n  while (queue.length) {\n    const node = queue.shift();\n    order.push(node);\n    for (const next of graph[node] || []) {\n      if (!visited.has(next)) { visited.add(next); queue.push(next); }\n    }\n  }\n  return order;\n}\nconsole.log(bfs({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A'));\n// JavaScript lesson 1677: Breadth-First Search",
        "خروجی نمونه:\n[ 'A', 'B', 'C', 'D' ]\nنکته: خروجی مثال درس «Breadth-First Search» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1678,
        "Depth-First Search",
        "این درس به موضوع «Depth-First Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Depth-First Search: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Depth-First Search: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function dfs(graph, node, visited = new Set()) {\n  if (visited.has(node)) return [];\n  visited.add(node);\n  return [node, ...(graph[node] || []).flatMap(next => dfs(graph, next, visited))];\n}\nconsole.log(dfs({ A: ['B', 'C'], B: [], C: [] }, 'A'));\n// JavaScript lesson 1678: Depth-First Search",
        "خروجی نمونه:\n[ 'A', 'B', 'C' ]\nنکته: خروجی مثال درس «Depth-First Search» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1679,
        "Linear Search",
        "این درس به موضوع «Linear Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Linear Search: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Linear Search: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function linearSearch(arr, target) {\n  for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;\n  return -1;\n}\nconsole.log(linearSearch([5, 2, 9], 9));\n// JavaScript lesson 1679: Linear Search",
        "خروجی نمونه:\n2\nنکته: خروجی مثال درس «Linear Search» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1680,
        "Binary Search",
        "این درس به موضوع «Binary Search» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Binary Search: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Binary Search: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function binarySearch(arr, target) {\n  let low = 0, high = arr.length - 1;\n  while (low <= high) {\n    const mid = Math.floor((low + high) / 2);\n    if (arr[mid] === target) return mid;\n    if (arr[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}\nconsole.log(binarySearch([1, 3, 5, 7, 9], 7));\n// JavaScript lesson 1680: Binary Search",
        "خروجی نمونه:\n3\nنکته: خروجی مثال درس «Binary Search» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1681,
        "Bubble Sort",
        "این درس به موضوع «Bubble Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Bubble Sort: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Bubble Sort: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function bubbleSort(arr) {\n  const a = [...arr];\n  for (let i = 0; i < a.length; i++) {\n    for (let j = 0; j < a.length - i - 1; j++) {\n      if (a[j] > a[j + 1]) [a[j], a[j + 1]] = [a[j + 1], a[j]];\n    }\n  }\n  return a;\n}\nconsole.log(bubbleSort([5, 1, 4, 2, 8]));\n// JavaScript lesson 1681: Bubble Sort",
        "خروجی نمونه:\n[ 1, 2, 4, 5, 8 ]\nنکته: خروجی مثال درس «Bubble Sort» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1682,
        "Selection Sort",
        "این درس به موضوع «Selection Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Selection Sort: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Selection Sort: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function selectionSort(arr) {\n  const a = [...arr];\n  for (let i = 0; i < a.length; i++) {\n    let min = i;\n    for (let j = i + 1; j < a.length; j++) if (a[j] < a[min]) min = j;\n    [a[i], a[min]] = [a[min], a[i]];\n  }\n  return a;\n}\nconsole.log(selectionSort([64, 25, 12, 22]));\n// JavaScript lesson 1682: Selection Sort",
        "خروجی نمونه:\n[ 12, 22, 25, 64 ]\nنکته: خروجی مثال درس «Selection Sort» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1683,
        "Insertion Sort",
        "این درس به موضوع «Insertion Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Insertion Sort: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Insertion Sort: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function insertionSort(arr) {\n  const a = [...arr];\n  for (let i = 1; i < a.length; i++) {\n    const key = a[i];\n    let j = i - 1;\n    while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\n    a[j + 1] = key;\n  }\n  return a;\n}\nconsole.log(insertionSort([12, 11, 13, 5, 6]));\n// JavaScript lesson 1683: Insertion Sort",
        "خروجی نمونه:\n[ 5, 6, 11, 12, 13 ]\nنکته: خروجی مثال درس «Insertion Sort» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1684,
        "Merge Sort",
        "این درس به موضوع «Merge Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Merge Sort: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Merge Sort: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function mergeSort(arr) {\n  if (arr.length <= 1) return arr;\n  const mid = arr.length >> 1;\n  const left = mergeSort(arr.slice(0, mid));\n  const right = mergeSort(arr.slice(mid));\n  const out = [];\n  while (left.length && right.length) out.push(left[0] <= right[0] ? left.shift() : right.shift());\n  return [...out, ...left, ...right];\n}\nconsole.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));\n// JavaScript lesson 1684: Merge Sort",
        "خروجی نمونه:\n[ 3, 9, 10, 27, 38, 43, 82 ]\nنکته: خروجی مثال درس «Merge Sort» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1685,
        "Quick Sort",
        "این درس به موضوع «Quick Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Quick Sort: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Quick Sort: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function quickSort(arr) {\n  if (arr.length <= 1) return arr;\n  const [pivot, ...rest] = arr;\n  return [...quickSort(rest.filter(n => n < pivot)), pivot, ...quickSort(rest.filter(n => n >= pivot))];\n}\nconsole.log(quickSort([8, 3, 1, 7, 5]));\n// JavaScript lesson 1685: Quick Sort",
        "خروجی نمونه:\n[ 1, 3, 5, 7, 8 ]\nنکته: خروجی مثال درس «Quick Sort» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1686,
        "Heap Sort",
        "این درس به موضوع «Heap Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Heap Sort: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Heap Sort: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function heapSort(arr) {\n  const a = [...arr];\n  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) heapify(a, a.length, i);\n  for (let end = a.length - 1; end > 0; end--) {\n    [a[0], a[end]] = [a[end], a[0]];\n    heapify(a, end, 0);\n  }\n  return a;\n}\nfunction heapify(a, size, root) {\n  let largest = root;\n  const left = 2 * root + 1, right = 2 * root + 2;\n  if (left < size && a[left] > a[largest]) largest = left;\n  if (right < size && a[right] > a[largest]) largest = right;\n  if (largest !== root) {\n    [a[root], a[largest]] = [a[largest], a[root]];\n    heapify(a, size, largest);\n  }\n}\nconsole.log(heapSort([4, 10, 3, 5, 1]));\n// JavaScript lesson 1686: Heap Sort",
        "خروجی نمونه:\n[ 1, 3, 4, 5, 10 ]\nنکته: خروجی مثال درس «Heap Sort» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1687,
        "Counting Sort",
        "این درس به موضوع «Counting Sort» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Counting Sort: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Counting Sort: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function countingSort(arr) {\n  const max = Math.max(...arr);\n  const counts = new Array(max + 1).fill(0);\n  arr.forEach(n => counts[n]++);\n  const out = [];\n  counts.forEach((count, value) => {\n    for (let i = 0; i < count; i++) out.push(value);\n  });\n  return out;\n}\nconsole.log(countingSort([4, 2, 2, 8, 3]));\n// JavaScript lesson 1687: Counting Sort",
        "خروجی نمونه:\n[ 2, 2, 3, 4, 8 ]\nنکته: خروجی مثال درس «Counting Sort» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1688,
        "Recursion Algorithms",
        "این درس به موضوع «Recursion Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Recursion Algorithms: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Recursion Algorithms: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function fibonacci(n) {\n  return n <= 1 ? n : fibonacci(n - 1) + fibonacci(n - 2);\n}\nconsole.log(fibonacci(10));\n// JavaScript lesson 1688: Recursion Algorithms",
        "خروجی نمونه:\n55\nنکته: خروجی مثال درس «Recursion Algorithms» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1689,
        "Dynamic Programming",
        "این درس به موضوع «Dynamic Programming» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Dynamic Programming: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Dynamic Programming: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function fib(n, memo = new Map()) {\n  if (n <= 1) return n;\n  if (memo.has(n)) return memo.get(n);\n  const value = fib(n - 1, memo) + fib(n - 2, memo);\n  memo.set(n, value);\n  return value;\n}\nconsole.log(fib(50));\n// JavaScript lesson 1689: Dynamic Programming",
        "خروجی نمونه:\n12586269025\nنکته: خروجی مثال درس «Dynamic Programming» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1690,
        "Greedy Algorithms",
        "این درس به موضوع «Greedy Algorithms» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Greedy Algorithms: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Greedy Algorithms: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function minCoins(amount, coins) {\n  const sorted = [...coins].sort((a, b) => b - a);\n  const used = [];\n  for (const coin of sorted) {\n    while (amount >= coin) { used.push(coin); amount -= coin; }\n  }\n  return used;\n}\nconsole.log(minCoins(27, [1, 5, 10, 25]));\n// JavaScript lesson 1690: Greedy Algorithms",
        "خروجی نمونه:\n[ 25, 1, 1 ]\nنکته: خروجی مثال درس «Greedy Algorithms» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1691,
        "Backtracking",
        "این درس به موضوع «Backtracking» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Backtracking: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Backtracking: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function permutations(arr) {\n  const result = [];\n  function backtrack(path, remaining) {\n    if (!remaining.length) { result.push([...path]); return; }\n    remaining.forEach((item, i) => {\n      path.push(item);\n      backtrack(path, [...remaining.slice(0, i), ...remaining.slice(i + 1)]);\n      path.pop();\n    });\n  }\n  backtrack([], arr);\n  return result;\n}\nconsole.log(permutations([1, 2, 3]).length);\n// JavaScript lesson 1691: Backtracking",
        "خروجی نمونه:\n6\nنکته: خروجی مثال درس «Backtracking» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1692,
        "Two-Pointer Technique",
        "این درس به موضوع «Two-Pointer Technique» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Two-Pointer Technique: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Two-Pointer Technique: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function twoSumSorted(arr, target) {\n  let left = 0, right = arr.length - 1;\n  while (left < right) {\n    const sum = arr[left] + arr[right];\n    if (sum === target) return [left, right];\n    if (sum < target) left++; else right--;\n  }\n  return [];\n}\nconsole.log(twoSumSorted([1, 2, 4, 7, 11], 9));\n// JavaScript lesson 1692: Two-Pointer Technique",
        "خروجی نمونه:\n[ 1, 3 ]\nنکته: خروجی مثال درس «Two-Pointer Technique» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1693,
        "Sliding Window Technique",
        "این درس به موضوع «Sliding Window Technique» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Sliding Window Technique: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Sliding Window Technique: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function maxSubarraySum(arr, k) {\n  let sum = 0;\n  for (let i = 0; i < k; i++) sum += arr[i];\n  let best = sum;\n  for (let i = k; i < arr.length; i++) {\n    sum += arr[i] - arr[i - k];\n    best = Math.max(best, sum);\n  }\n  return best;\n}\nconsole.log(maxSubarraySum([2, 1, 5, 1, 3, 2], 3));\n// JavaScript lesson 1693: Sliding Window Technique",
        "خروجی نمونه:\n9\nنکته: خروجی مثال درس «Sliding Window Technique» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1694,
        "Hashing Techniques",
        "این درس به موضوع «Hashing Techniques» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Hashing Techniques: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Hashing Techniques: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const diff = target - nums[i];\n    if (seen.has(diff)) return [seen.get(diff), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}\nconsole.log(twoSum([2, 7, 11, 15], 9));\n// JavaScript lesson 1694: Hashing Techniques",
        "خروجی نمونه:\n[ 0, 1 ]\nنکته: خروجی مثال درس «Hashing Techniques» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

    add(1695,
        "Algorithm Problem Solving",
        "این درس به موضوع «Algorithm Problem Solving» در بخش الگوریتم‌ها و ساختار داده می‌پردازد. پیچیدگی زمانی و مکانی، Big O، ساختارهای داده و الگوریتم‌های جستجو/مرتب‌سازی/بازگشتی/پویا را پیاده می‌کنید.",
        ["Algorithm Problem Solving: الگوریتم یا ساختار داده موردنظر را با ورودی کوچک پیاده و تست کنید. در قالب مثال درس جاری تمرین می‌شود.", "Algorithm Problem Solving: مرزهای empty/one-element و پیچیدگی الگوریتم را تحلیل کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: پیاده‌سازی را با چند ورودی و حالت لبه آزمایش کنید."],
        "function solveProblem(input) {\n  if (!Array.isArray(input)) throw new TypeError('array required');\n  return input.filter(n => n % 2 === 0).reduce((sum, n) => sum + n, 0);\n}\nconsole.log(solveProblem([1, 2, 3, 4]));\n// JavaScript lesson 1695: Algorithm Problem Solving",
        "خروجی نمونه:\n6\nنکته: خروجی مثال درس «Algorithm Problem Solving» را با مفهوم آن مقایسه کنید.",
        "ابتدا درستی را تضمین کنید، سپس با تحلیل Big O گلوگاه را بهبود دهید.",
        "javascript");

})();
