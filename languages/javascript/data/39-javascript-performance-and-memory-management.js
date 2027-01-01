(function () {
    const add = jsGroup("39. JavaScript Performance and Memory Management");

    add(1351,
        "JavaScript Performance Fundamentals",
        "این درس به موضوع «JavaScript Performance Fundamentals» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["JavaScript Performance Fundamentals: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Performance Fundamentals: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const start = performance.now();\nlet sum = 0;\nfor (let i = 0; i < 100000; i++) sum += i;\nconsole.log('Sum:', sum);\nconsole.log('Duration ms:', (performance.now() - start).toFixed(2));\n// JavaScript lesson 1351: JavaScript Performance Fundamentals",
        "خروجی نمونه:\nSum: 4999950000\nDuration ms: 1.23\nنکته: خروجی مثال درس «JavaScript Performance Fundamentals» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1352,
        "JavaScript Execution Performance",
        "این درس به موضوع «JavaScript Execution Performance» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["JavaScript Execution Performance: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Execution Performance: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const start = performance.now();\nlet sum = 0;\nfor (let i = 0; i < 100000; i++) sum += i;\nconsole.log('Sum:', sum);\nconsole.log('Duration ms:', (performance.now() - start).toFixed(2));\n// JavaScript lesson 1352: JavaScript Execution Performance",
        "خروجی نمونه:\nSum: 4999950000\nDuration ms: 1.23\nنکته: خروجی مثال درس «JavaScript Execution Performance» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1353,
        "Memory Allocation",
        "این درس به موضوع «Memory Allocation» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Memory Allocation: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Memory Allocation: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const objects = [];\nfor (let i = 0; i < 3; i++) objects.push({ id: i, data: 'item' });\nconsole.log(objects.length);\nconsole.log(objects[2]);\n// JavaScript lesson 1353: Memory Allocation",
        "خروجی نمونه:\n3\n{ id: 2, data: 'item' }\nنکته: خروجی مثال درس «Memory Allocation» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1354,
        "Stack Memory",
        "این درس به موضوع «Stack Memory» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Stack Memory: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Stack Memory: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "function add(a, b) { return a + b; }\nconsole.log(add(2, 3));\nconsole.log('Primitive values and call frames live on the stack');\n// JavaScript lesson 1354: Stack Memory",
        "خروجی نمونه:\n5\nPrimitive values and call frames live on the stack\nنکته: خروجی مثال درس «Stack Memory» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1355,
        "Heap Memory",
        "این درس به موضوع «Heap Memory» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Heap Memory: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Heap Memory: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const user = { name: 'Sara', tags: ['js'] };\nconsole.log(user);\nconsole.log('Objects and arrays are stored on the heap');\n// JavaScript lesson 1355: Heap Memory",
        "خروجی نمونه:\n{ name: 'Sara', tags: [ 'js' ] }\nObjects and arrays are stored on the heap\nنکته: خروجی مثال درس «Heap Memory» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1356,
        "Garbage Collection",
        "این درس به موضوع «Garbage Collection» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Garbage Collection: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Garbage Collection: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "let user = { name: 'Sara' };\nconst ref = user;\nuser = null;\nconsole.log(ref.name);\nconsole.log('Object stays alive while a reference exists');\n// JavaScript lesson 1356: Garbage Collection",
        "خروجی نمونه:\nSara\nObject stays alive while a reference exists\nنکته: خروجی مثال درس «Garbage Collection» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1357,
        "Mark-and-Sweep Algorithm",
        "این درس به موضوع «Mark-and-Sweep Algorithm» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Mark-and-Sweep Algorithm: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Mark-and-Sweep Algorithm: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "let user = { name: 'Sara' };\nconst ref = user;\nuser = null;\nconsole.log(ref.name);\nconsole.log('Object stays alive while a reference exists');\n// JavaScript lesson 1357: Mark-and-Sweep Algorithm",
        "خروجی نمونه:\nSara\nObject stays alive while a reference exists\nنکته: خروجی مثال درس «Mark-and-Sweep Algorithm» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1358,
        "Memory Leaks",
        "این درس به موضوع «Memory Leaks» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Memory Leaks: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Memory Leaks: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const leaked = [];\nfunction attach() {\n  const large = new Array(1000).fill('data');\n  leaked.push(large); // never removed\n}\nattach();\nconsole.log('Retained arrays:', leaked.length);\n// JavaScript lesson 1358: Memory Leaks",
        "خروجی نمونه:\nRetained arrays: 1\nنکته: نگه داشتن آرایه‌های بزرگ در دامنه سراسری باعث افزایش مصرف حافظه می‌شود.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1359,
        "Common Memory Leak Causes",
        "این درس به موضوع «Common Memory Leak Causes» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Common Memory Leak Causes: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Common Memory Leak Causes: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const leaked = [];\nfunction attach() {\n  const large = new Array(1000).fill('data');\n  leaked.push(large); // never removed\n}\nattach();\nconsole.log('Retained arrays:', leaked.length);\n// JavaScript lesson 1359: Common Memory Leak Causes",
        "خروجی نمونه:\nRetained arrays: 1\nنکته: نگه داشتن آرایه‌های بزرگ در دامنه سراسری باعث افزایش مصرف حافظه می‌شود.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1360,
        "Detached DOM Nodes",
        "این درس به موضوع «Detached DOM Nodes» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Detached DOM Nodes: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Detached DOM Nodes: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const item = document.createElement('div');\ndocument.querySelector('#container')?.appendChild(item);\nconst ref = item;\nitem.remove();\nconsole.log(ref.isConnected);\nref.textContent = '';\nconsole.log('Detached node is garbage when no reference remains');\n// JavaScript lesson 1360: Detached DOM Nodes",
        "خروجی نمونه:\nfalse\nDetached node is garbage when no reference remains\nنکته: خروجی مثال درس «Detached DOM Nodes» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1361,
        "Closures and Memory",
        "این درس به موضوع «Closures and Memory» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Closures and Memory: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Closures and Memory: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "function createCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst counter = createCounter();\nconsole.log(counter(), counter());\n// The closure keeps its captured variable alive\n// JavaScript lesson 1361: Closures and Memory",
        "خروجی نمونه:\n1 2\nنکته: خروجی مثال درس «Closures and Memory» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1362,
        "Event Listener Memory Leaks",
        "این درس به موضوع «Event Listener Memory Leaks» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Event Listener Memory Leaks: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Listener Memory Leaks: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const leaked = [];\nfunction attach() {\n  const large = new Array(1000).fill('data');\n  leaked.push(large); // never removed\n}\nattach();\nconsole.log('Retained arrays:', leaked.length);\n// JavaScript lesson 1362: Event Listener Memory Leaks",
        "خروجی نمونه:\nRetained arrays: 1\nنکته: نگه داشتن آرایه‌های بزرگ در دامنه سراسری باعث افزایش مصرف حافظه می‌شود.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1363,
        "WeakMap and Memory Management",
        "این درس به موضوع «WeakMap and Memory Management» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["WeakMap and Memory Management: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "WeakMap and Memory Management: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const cache = new WeakMap();\nlet user = { id: 1 };\ncache.set(user, 'profile data');\nconsole.log(cache.get(user));\nuser = null;\nconsole.log('WeakMap entry can be collected with its key');\n// JavaScript lesson 1363: WeakMap and Memory Management",
        "خروجی نمونه:\nprofile data\nWeakMap entry can be collected with its key\nنکته: خروجی مثال درس «WeakMap and Memory Management» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1364,
        "WeakSet and Memory Management",
        "این درس به موضوع «WeakSet and Memory Management» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["WeakSet and Memory Management: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "WeakSet and Memory Management: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const seen = new WeakSet();\nlet node = {};\nseen.add(node);\nconsole.log(seen.has(node));\nnode = null;\nconsole.log('WeakSet does not prevent garbage collection');\n// JavaScript lesson 1364: WeakSet and Memory Management",
        "خروجی نمونه:\ntrue\nWeakSet does not prevent garbage collection\nنکته: خروجی مثال درس «WeakSet and Memory Management» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1365,
        "Performance Profiling",
        "این درس به موضوع «Performance Profiling» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Performance Profiling: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Performance Profiling: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const marks = [];\nmarks.push({ name: 'render', ms: 12 });\nmarks.push({ name: 'fetch', ms: 45 });\nconsole.log(marks.map(m => m.name + ': ' + m.ms + 'ms'));\n// JavaScript lesson 1365: Performance Profiling",
        "خروجی نمونه:\n[ 'render: 12ms', 'fetch: 45ms' ]\nنکته: خروجی مثال درس «Performance Profiling» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1366,
        "Browser Performance Tools",
        "این درس به موضوع «Browser Performance Tools» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Browser Performance Tools: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Browser Performance Tools: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const marks = [];\nmarks.push({ name: 'render', ms: 12 });\nmarks.push({ name: 'fetch', ms: 45 });\nconsole.log(marks.map(m => m.name + ': ' + m.ms + 'ms'));\n// JavaScript lesson 1366: Browser Performance Tools",
        "خروجی نمونه:\n[ 'render: 12ms', 'fetch: 45ms' ]\nنکته: خروجی مثال درس «Browser Performance Tools» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1367,
        "Performance API",
        "این درس به موضوع «Performance API» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Performance API: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Performance API: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const start = performance.now();\nfor (let i = 0; i < 10000; i++) {}\nconsole.log('Elapsed:', (performance.now() - start) >= 0);\nconsole.log('Time origin:', Math.round(performance.timeOrigin) > 0);\n// JavaScript lesson 1367: Performance API",
        "خروجی نمونه:\nElapsed: true\nTime origin: true\nنکته: خروجی مثال درس «Performance API» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1368,
        "User Timing API",
        "این درس به موضوع «User Timing API» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["User Timing API: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "User Timing API: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "performance.mark('start');\nfor (let i = 0; i < 1000; i++) {}\nperformance.mark('end');\nperformance.measure('synthetic-loop', 'start', 'end');\nconst entry = performance.getEntriesByName('synthetic-loop')[0];\nconsole.log(entry.name, entry.entryType);\n// JavaScript lesson 1368: User Timing API",
        "خروجی نمونه:\nsynthetic-loop measure\nنکته: خروجی مثال درس «User Timing API» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1369,
        "Long Tasks API",
        "این درس به موضوع «Long Tasks API» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Long Tasks API: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Long Tasks API: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const supported = typeof PerformanceObserver !== 'undefined' && PerformanceObserver.supportedEntryTypes?.includes('longtask');\nconsole.log('Long Tasks API supported:', Boolean(supported));\n// Long task entries report main-thread work over 50ms\n// JavaScript lesson 1369: Long Tasks API",
        "خروجی نمونه:\nLong Tasks API supported: true\nنکته: خروجی مثال درس «Long Tasks API» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1370,
        "Code Optimization",
        "این درس به موضوع «Code Optimization» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Code Optimization: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Optimization: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "// Bad: repeated property lookup and function calls in a hot loop\nconst items = [1, 2, 3];\nconst result = items.map(n => n * 2);\nconsole.log(result);\n// JavaScript lesson 1370: Code Optimization",
        "خروجی نمونه:\n[ 2, 4, 6 ]\nنکته: خروجی مثال درس «Code Optimization» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1371,
        "Lazy Loading",
        "این درس به موضوع «Lazy Loading» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Lazy Loading: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Lazy Loading: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const images = document.querySelectorAll('img[data-src]');\nimages.forEach(img => {\n  img.loading = 'lazy';\n  console.log('Lazy image:', img.dataset.src);\n});\n// JavaScript lesson 1371: Lazy Loading",
        "خروجی نمونه:\nLazy image: hero.jpg\nنکته: خروجی مثال درس «Lazy Loading» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1372,
        "Code Splitting",
        "این درس به موضوع «Code Splitting» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Code Splitting: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Splitting: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "async function loadFeature() {\n  const { format } = await import('./formatter.js');\n  console.log(format('split chunk loaded'));\n}\nconsole.log(typeof loadFeature);\n// JavaScript lesson 1372: Code Splitting",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Code Splitting» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1373,
        "Tree Shaking",
        "این درس به موضوع «Tree Shaking» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Tree Shaking: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Tree Shaking: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "// ES modules allow bundlers to remove unused exports\nexport const used = x => x * 2;\nexport const unused = x => x + 1;\nconsole.log(used(21));\n// JavaScript lesson 1373: Tree Shaking",
        "خروجی نمونه:\n42\nنکته: خروجی مثال درس «Tree Shaking» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1374,
        "Minification",
        "این درس به موضوع «Minification» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Minification: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Minification: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "// Minified form removes whitespace and shortens identifiers\nconst a=10,b=20;console.log(a+b);\n// JavaScript lesson 1374: Minification",
        "خروجی نمونه:\n30\nنکته: خروجی مثال درس «Minification» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1375,
        "Debouncing and Throttling",
        "این درس به موضوع «Debouncing and Throttling» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Debouncing and Throttling: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Debouncing and Throttling: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\nconst search = debounce(q => console.log('Search:', q), 100);\nsearch('js');\nsearch('javascript');\n// JavaScript lesson 1375: Debouncing and Throttling",
        "خروجی نمونه:\nSearch: javascript\nنکته: خروجی مثال درس «Debouncing and Throttling» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1376,
        "Efficient DOM Manipulation",
        "این درس به موضوع «Efficient DOM Manipulation» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Efficient DOM Manipulation: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Efficient DOM Manipulation: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const list = document.querySelector('#list');\nconst fragment = document.createDocumentFragment();\n['A', 'B', 'C'].forEach(text => {\n  const li = document.createElement('li');\n  li.textContent = text;\n  fragment.appendChild(li);\n});\nlist.appendChild(fragment);\nconsole.log('Added 3 items in one reflow');\n// JavaScript lesson 1376: Efficient DOM Manipulation",
        "خروجی نمونه:\nAdded 3 items in one reflow\nنکته: خروجی مثال درس «Efficient DOM Manipulation» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1377,
        "Efficient Event Handling",
        "این درس به موضوع «Efficient Event Handling» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Efficient Event Handling: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Efficient Event Handling: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const list = document.querySelector('#list');\nlist.addEventListener('click', event => {\n  const item = event.target.closest('li');\n  if (item) console.log('Clicked:', item.textContent);\n});\n// JavaScript lesson 1377: Efficient Event Handling",
        "خروجی نمونه:\nClicked: Item 1\nنکته: یک شنونده روی والد مشترک به‌جای شنونده جدا برای هر فرزند.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1378,
        "Web Workers for Performance",
        "این درس به موضوع «Web Workers for Performance» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Web Workers for Performance: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Workers for Performance: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "const worker = new Worker('worker.js');\nworker.postMessage({ numbers: [1, 2, 3] });\nworker.onmessage = event => console.log('Result:', event.data);\nconsole.log('Main thread stays responsive');\n// JavaScript lesson 1378: Web Workers for Performance",
        "خروجی نمونه:\nResult: 6\nMain thread stays responsive\nنکته: خروجی مثال درس «Web Workers for Performance» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1379,
        "Rendering Performance",
        "این درس به موضوع «Rendering Performance» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["Rendering Performance: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Rendering Performance: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "let scheduled = false;\nfunction onScroll() {\n  if (scheduled) return;\n  scheduled = true;\n  requestAnimationFrame(() => {\n    console.log('Update layout in next frame');\n    scheduled = false;\n  });\n}\nwindow.addEventListener('scroll', onScroll, { passive: true });\n// JavaScript lesson 1379: Rendering Performance",
        "خروجی نمونه:\nUpdate layout in next frame\nنکته: خروجی مثال درس «Rendering Performance» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

    add(1380,
        "JavaScript Benchmarking",
        "این درس به موضوع «JavaScript Benchmarking» در بخش کارایی و حافظه می‌پردازد. مدل حافظه، زباله‌روب، نشت حافظه، پروفایلینگ، Performance API، بهینه‌سازی DOM و بارگذاری را بررسی می‌کنید.",
        ["JavaScript Benchmarking: تکنیک بهینه‌سازی یا اندازه‌گیری موردنظر را روی یک مثال قابل مشاهده اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Benchmarking: اندازه‌گیری قبل از بهینه‌سازی و پرهیز از بهینه‌سازی زودهنگام اهمیت دارد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: زمان اجرای یک حلقه را با performance.now اندازه‌گیری کنید."],
        "function bench(fn, iterations = 1000) {\n  const start = performance.now();\n  for (let i = 0; i < iterations; i++) fn(i);\n  return (performance.now() - start) / iterations;\n}\nconst avg = bench(i => i * 2);\nconsole.log('Average ms per call:', avg < 1);\n// JavaScript lesson 1380: JavaScript Benchmarking",
        "خروجی نمونه:\nAverage ms per call: true\nنکته: خروجی مثال درس «JavaScript Benchmarking» را با مفهوم آن مقایسه کنید.",
        "ابتدا با ابزار پروفایل گلوگاه را پیدا کنید؛ سپس فقط همان بخش را بهینه کنید.",
        "javascript");

})();
