(function () {
    const add = jsGroup("31. JavaScript Web APIs");

    add(1089,
        "Introduction to Web APIs",
        "این درس به موضوع «Introduction to Web APIs» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Introduction to Web APIs: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Web APIs: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "console.log('Browser provides web APIs on top of JavaScript:');\nconsole.log(typeof fetch, typeof localStorage, typeof setTimeout);\n// JavaScript lesson 1089: Introduction to Web APIs",
        "خروجی نمونه:\nfunction object function\nنکته: خروجی مثال درس «Introduction to Web APIs» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1090,
        "Web API Architecture",
        "این درس به موضوع «Web API Architecture» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web API Architecture: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web API Architecture: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "console.log('Browser provides web APIs on top of JavaScript:');\nconsole.log(typeof fetch, typeof localStorage, typeof setTimeout);\n// JavaScript lesson 1090: Web API Architecture",
        "خروجی نمونه:\nfunction object function\nنکته: خروجی مثال درس «Web API Architecture» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1091,
        "Fetch API",
        "این درس به موضوع «Fetch API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Fetch API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fetch API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "async function getData() {\n  const response = await fetch('https://api.example.com/users');\n  if (!response.ok) throw new Error('HTTP ' + response.status);\n  const users = await response.json();\n  console.log(users);\n}\n// JavaScript lesson 1091: Fetch API",
        "خروجی نمونه:\nThe fetched JSON array is printed\nنکته: خروجی مثال درس «Fetch API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1092,
        "XMLHttpRequest",
        "این درس به موضوع «XMLHttpRequest» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["XMLHttpRequest: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "XMLHttpRequest: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', 'https://api.example.com/data');\nxhr.onload = () => console.log(xhr.status, JSON.parse(xhr.responseText));\nxhr.send();\n// JavaScript lesson 1092: XMLHttpRequest",
        "خروجی نمونه:\n200 { ok: true }\nنکته: خروجی مثال درس «XMLHttpRequest» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1093,
        "URL API",
        "این درس به موضوع «URL API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["URL API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "URL API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const url = new URL('https://example.com/products/42?color=red');\nconsole.log(url.pathname, url.searchParams.get('color'));\n// JavaScript lesson 1093: URL API",
        "خروجی نمونه:\n/products/42 red\nنکته: خروجی مثال درس «URL API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1094,
        "URLSearchParams API",
        "این درس به موضوع «URLSearchParams API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["URLSearchParams API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "URLSearchParams API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const params = new URLSearchParams('name=Sara&age=22');\nparams.append('city', 'Tehran');\nconsole.log(params.toString());\n// JavaScript lesson 1094: URLSearchParams API",
        "خروجی نمونه:\nname=Sara&age=22&city=Tehran\nنکته: خروجی مثال درس «URLSearchParams API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1095,
        "Web Storage API",
        "این درس به موضوع «Web Storage API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web Storage API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Storage API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "localStorage.setItem('name', 'Sara');\nconsole.log(localStorage.getItem('name'));\nlocalStorage.removeItem('name');\n// JavaScript lesson 1095: Web Storage API",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «Web Storage API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1096,
        "localStorage",
        "این درس به موضوع «localStorage» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["localStorage: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "localStorage: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "localStorage.setItem('name', 'Sara');\nconsole.log(localStorage.getItem('name'));\nlocalStorage.removeItem('name');\n// JavaScript lesson 1096: localStorage",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «localStorage» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1097,
        "sessionStorage",
        "این درس به موضوع «sessionStorage» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["sessionStorage: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "sessionStorage: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "sessionStorage.setItem('step', '1');\nconsole.log(sessionStorage.getItem('step'));\nsessionStorage.clear();\n// JavaScript lesson 1097: sessionStorage",
        "خروجی نمونه:\n1\nنکته: خروجی مثال درس «sessionStorage» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1098,
        "Storage Events",
        "این درس به موضوع «Storage Events» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Storage Events: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Storage Events: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "window.addEventListener('storage', event => {\n  console.log(event.key, event.oldValue, event.newValue);\n});\n// JavaScript lesson 1098: Storage Events",
        "خروجی نمونه:\ntheme light dark\nنکته: خروجی مثال درس «Storage Events» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1099,
        "IndexedDB",
        "این درس به موضوع «IndexedDB» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["IndexedDB: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "IndexedDB: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const request = indexedDB.open('demo', 1);\nrequest.onsuccess = () => console.log('IndexedDB ready');\nrequest.onerror = () => console.log('IndexedDB error');\n// JavaScript lesson 1099: IndexedDB",
        "خروجی نمونه:\nIndexedDB ready\nنکته: خروجی مثال درس «IndexedDB» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1100,
        "IndexedDB Databases",
        "این درس به موضوع «IndexedDB Databases» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["IndexedDB Databases: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "IndexedDB Databases: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const request = indexedDB.open('app-db', 1);\nrequest.onupgradeneeded = () => request.result.createObjectStore('users', { keyPath: 'id' });\nrequest.onsuccess = () => console.log('Database opened');\n// JavaScript lesson 1100: IndexedDB Databases",
        "خروجی نمونه:\nDatabase opened\nنکته: خروجی مثال درس «IndexedDB Databases» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1101,
        "IndexedDB Object Stores",
        "این درس به موضوع «IndexedDB Object Stores» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["IndexedDB Object Stores: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "IndexedDB Object Stores: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const request = indexedDB.open('app-db', 1);\nrequest.onupgradeneeded = () => {\n  const db = request.result;\n  if (!db.objectStoreNames.contains('users')) db.createObjectStore('users', { keyPath: 'id' });\n};\n// JavaScript lesson 1101: IndexedDB Object Stores",
        "خروجی نمونه:\nObject store users created\nنکته: خروجی مثال درس «IndexedDB Object Stores» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1102,
        "IndexedDB Transactions",
        "این درس به موضوع «IndexedDB Transactions» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["IndexedDB Transactions: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "IndexedDB Transactions: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const request = indexedDB.open('app-db', 1);\nrequest.onsuccess = () => {\n  const db = request.result;\n  const tx = db.transaction('users', 'readwrite');\n  tx.objectStore('users').put({ id: 1, name: 'Sara' });\n  tx.oncomplete = () => console.log('Transaction completed');\n};\n// JavaScript lesson 1102: IndexedDB Transactions",
        "خروجی نمونه:\nTransaction completed\nنکته: خروجی مثال درس «IndexedDB Transactions» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1103,
        "IndexedDB Indexes",
        "این درس به موضوع «IndexedDB Indexes» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["IndexedDB Indexes: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "IndexedDB Indexes: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const request = indexedDB.open('app-db', 1);\nrequest.onupgradeneeded = () => {\n  const store = request.result.createObjectStore('users', { keyPath: 'id' });\n  store.createIndex('email', 'email', { unique: true });\n};\n// JavaScript lesson 1103: IndexedDB Indexes",
        "خروجی نمونه:\nIndex email created\nنکته: خروجی مثال درس «IndexedDB Indexes» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1104,
        "Cache API",
        "این درس به موضوع «Cache API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Cache API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cache API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "async function cachePage() {\n  const cache = await caches.open('pages-v1');\n  await cache.add('/index.html');\n  const cached = await cache.match('/index.html');\n  console.log(Boolean(cached));\n}\nawait cachePage();\n// JavaScript lesson 1104: Cache API",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Cache API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1105,
        "Cache Storage",
        "این درس به موضوع «Cache Storage» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Cache Storage: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cache Storage: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "async function cachePage() {\n  const cache = await caches.open('pages-v1');\n  await cache.add('/index.html');\n  const cached = await cache.match('/index.html');\n  console.log(Boolean(cached));\n}\nawait cachePage();\n// JavaScript lesson 1105: Cache Storage",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Cache Storage» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1106,
        "Web Workers",
        "این درس به موضوع «Web Workers» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web Workers: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Workers: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const worker = new Worker('worker.js');\nworker.postMessage({ numbers: [1, 2, 3] });\nworker.onmessage = event => console.log('Sum from worker:', event.data);\nconsole.log('Main thread remains responsive');\n// JavaScript lesson 1106: Web Workers",
        "خروجی نمونه:\nSum from worker: 6\nMain thread remains responsive\nنکته: خروجی مثال درس «Web Workers» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1107,
        "Dedicated Workers",
        "این درس به موضوع «Dedicated Workers» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Dedicated Workers: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Dedicated Workers: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "// main.js: const worker = new Worker('worker.js');\nconst worker = new Worker('worker.js');\nworker.postMessage(5);\nconsole.log('Message sent to worker');\n// JavaScript lesson 1107: Dedicated Workers",
        "خروجی نمونه:\nMessage sent to worker\nنکته: خروجی مثال درس «Dedicated Workers» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1108,
        "Shared Workers",
        "این درس به موضوع «Shared Workers» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Shared Workers: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Shared Workers: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const worker = new SharedWorker('shared-worker.js');\nworker.port.start();\nworker.port.postMessage({ type: 'ping' });\n// JavaScript lesson 1108: Shared Workers",
        "خروجی نمونه:\nShared worker receives the message\nنکته: خروجی مثال درس «Shared Workers» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1109,
        "Service Workers",
        "این درس به موضوع «Service Workers» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Service Workers: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Service Workers: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "navigator.serviceWorker.register('/sw.js').then(registration => {\n  console.log('Service worker registered:', registration.scope);\n});\n// JavaScript lesson 1109: Service Workers",
        "خروجی نمونه:\nService worker registered: https://example.com/\nنکته: خروجی مثال درس «Service Workers» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1110,
        "Worker Communication",
        "این درس به موضوع «Worker Communication» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Worker Communication: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Worker Communication: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "// worker.js: self.onmessage = e => postMessage('echo: ' + e.data);\nconst worker = new Worker('worker.js');\nworker.onmessage = event => console.log(event.data);\nworker.postMessage('hello');\n// JavaScript lesson 1110: Worker Communication",
        "خروجی نمونه:\necho: hello\nنکته: خروجی مثال درس «Worker Communication» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1111,
        "MessageChannel API",
        "این درس به موضوع «MessageChannel API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["MessageChannel API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "MessageChannel API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const channel = new MessageChannel();\nchannel.port1.onmessage = event => console.log('Received:', event.data);\nchannel.port2.postMessage('hello');\n// JavaScript lesson 1111: MessageChannel API",
        "خروجی نمونه:\nReceived: hello\nنکته: خروجی مثال درس «MessageChannel API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1112,
        "BroadcastChannel API",
        "این درس به موضوع «BroadcastChannel API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["BroadcastChannel API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "BroadcastChannel API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const channel = new BroadcastChannel('updates');\nchannel.onmessage = event => console.log(event.data);\nchannel.postMessage({ type: 'refresh' });\n// JavaScript lesson 1112: BroadcastChannel API",
        "خروجی نمونه:\n{ type: 'refresh' }\nنکته: خروجی مثال درس «BroadcastChannel API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1113,
        "WebSockets",
        "این درس به موضوع «WebSockets» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["WebSockets: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "WebSockets: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const socket = new WebSocket('wss://example.com/chat');\nsocket.addEventListener('open', () => socket.send('hello'));\nsocket.addEventListener('message', event => console.log(event.data));\n// JavaScript lesson 1113: WebSockets",
        "خروجی نمونه:\nReceived message from server\nنکته: خروجی مثال درس «WebSockets» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1114,
        "Server-Sent Events",
        "این درس به موضوع «Server-Sent Events» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Server-Sent Events: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Server-Sent Events: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const source = new EventSource('/events');\nsource.onmessage = event => console.log(event.data);\n// JavaScript lesson 1114: Server-Sent Events",
        "خروجی نمونه:\nevent data printed\nنکته: خروجی مثال درس «Server-Sent Events» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1115,
        "Geolocation API",
        "این درس به موضوع «Geolocation API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Geolocation API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Geolocation API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "navigator.geolocation.getCurrentPosition(\n  position => console.log(position.coords.latitude, position.coords.longitude),\n  error => console.log(error.message)\n);\n// JavaScript lesson 1115: Geolocation API",
        "خروجی نمونه:\n35.6892 51.3890\nنکته: خروجی مثال درس «Geolocation API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1116,
        "Notifications API",
        "این درس به موضوع «Notifications API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Notifications API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Notifications API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "if (typeof Notification !== 'undefined') {\n  const permission = await Notification.requestPermission();\n  if (permission === 'granted') new Notification('Hello!');\n}\n// JavaScript lesson 1116: Notifications API",
        "خروجی نمونه:\nNotification shown after permission\nنکته: خروجی مثال درس «Notifications API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1117,
        "Clipboard API",
        "این درس به موضوع «Clipboard API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Clipboard API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Clipboard API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "await navigator.clipboard.writeText('Copied text');\nconsole.log('Text copied');\n// JavaScript lesson 1117: Clipboard API",
        "خروجی نمونه:\nText copied\nنکته: خروجی مثال درس «Clipboard API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1118,
        "Drag and Drop API",
        "این درس به موضوع «Drag and Drop API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Drag and Drop API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Drag and Drop API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const item = document.querySelector('#item');\nitem.draggable = true;\nitem.addEventListener('dragstart', event => {\n  event.dataTransfer.setData('text/plain', item.id);\n});\n// JavaScript lesson 1118: Drag and Drop API",
        "خروجی نمونه:\nDrag started with item id\nنکته: خروجی مثال درس «Drag and Drop API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1119,
        "File API",
        "این درس به موضوع «File API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["File API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "File API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const input = document.querySelector('#file');\ninput.addEventListener('change', () => {\n  const file = input.files[0];\n  console.log(file.name, file.type, file.size);\n});\n// JavaScript lesson 1119: File API",
        "خروجی نمونه:\nnotes.txt text/plain 128\nنکته: خروجی مثال درس «File API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1120,
        "FileReader API",
        "این درس به موضوع «FileReader API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["FileReader API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "FileReader API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const reader = new FileReader();\nreader.onload = () => console.log(reader.result);\nreader.readAsText(new Blob(['Hello FileReader']));\n// JavaScript lesson 1120: FileReader API",
        "خروجی نمونه:\nHello FileReader\nنکته: خروجی مثال درس «FileReader API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1121,
        "Blob API",
        "این درس به موضوع «Blob API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Blob API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Blob API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const blob = new Blob(['Hello ', 'Blob'], { type: 'text/plain' });\nconsole.log(blob.size, blob.type);\nconst text = await blob.text();\nconsole.log(text);\n// JavaScript lesson 1121: Blob API",
        "خروجی نمونه:\n11 text/plain\nHello Blob\nنکته: خروجی مثال درس «Blob API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1122,
        "File System Access API",
        "این درس به موضوع «File System Access API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["File System Access API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "File System Access API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const [handle] = await window.showOpenFilePicker();\nconst file = await handle.getFile();\nconsole.log(file.name);\n// JavaScript lesson 1122: File System Access API",
        "خروجی نمونه:\nselected file name printed\nنکته: خروجی مثال درس «File System Access API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1123,
        "History API",
        "این درس به موضوع «History API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["History API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "History API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "history.pushState({ page: 2 }, '', '/page-2');\nconsole.log(location.pathname);\n// JavaScript lesson 1123: History API",
        "خروجی نمونه:\n/page-2\nنکته: خروجی مثال درس «History API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1124,
        "Fullscreen API",
        "این درس به موضوع «Fullscreen API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Fullscreen API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fullscreen API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const element = document.querySelector('#video');\nawait element.requestFullscreen();\nconsole.log(document.fullscreenElement === element);\n// JavaScript lesson 1124: Fullscreen API",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Fullscreen API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1125,
        "Page Visibility API",
        "این درس به موضوع «Page Visibility API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Page Visibility API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Page Visibility API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "document.addEventListener('visibilitychange', () => {\n  console.log(document.visibilityState);\n});\n// JavaScript lesson 1125: Page Visibility API",
        "خروجی نمونه:\nvisible\nنکته: خروجی مثال درس «Page Visibility API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1126,
        "Intersection Observer",
        "این درس به موضوع «Intersection Observer» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Intersection Observer: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Intersection Observer: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const observer = new IntersectionObserver(entries => {\n  entries.forEach(entry => console.log(entry.isIntersecting));\n});\nobserver.observe(document.querySelector('.card'));\n// JavaScript lesson 1126: Intersection Observer",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Intersection Observer» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1127,
        "Mutation Observer",
        "این درس به موضوع «Mutation Observer» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Mutation Observer: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Mutation Observer: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const target = document.querySelector('#box');\nconst observer = new MutationObserver(records => console.log(records.length));\nobserver.observe(target, { childList: true });\ntarget.textContent = 'Changed';\n// JavaScript lesson 1127: Mutation Observer",
        "خروجی نمونه:\n1\nنکته: خروجی مثال درس «Mutation Observer» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1128,
        "Resize Observer",
        "این درس به موضوع «Resize Observer» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Resize Observer: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Resize Observer: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const observer = new ResizeObserver(entries => {\n  console.log(entries[0].contentRect.width);\n});\nobserver.observe(document.querySelector('#box'));\n// JavaScript lesson 1128: Resize Observer",
        "خروجی نمونه:\n320\nنکته: خروجی مثال درس «Resize Observer» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1129,
        "Performance API",
        "این درس به موضوع «Performance API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Performance API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Performance API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const start = performance.now();\nconsole.log('Now:', Math.round(start), 'ms');\nconst entries = performance.getEntriesByType('resource');\nconsole.log('Resources:', entries.length);\n// JavaScript lesson 1129: Performance API",
        "خروجی نمونه:\nNow: 123 ms\nResources: 2\nنکته: خروجی مثال درس «Performance API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1130,
        "Web Animations API",
        "این درس به موضوع «Web Animations API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web Animations API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Animations API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const box = document.querySelector('#box');\nbox.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(100px)' }], {\n  duration: 500,\n  easing: 'ease-in-out'\n});\n// JavaScript lesson 1130: Web Animations API",
        "خروجی نمونه:\nBox animates to the right\nنکته: خروجی مثال درس «Web Animations API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1131,
        "Web Audio API",
        "این درس به موضوع «Web Audio API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web Audio API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Audio API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const context = new AudioContext();\nconst oscillator = context.createOscillator();\noscillator.connect(context.destination);\noscillator.start();\noscillator.stop(context.currentTime + 0.2);\n// JavaScript lesson 1131: Web Audio API",
        "خروجی نمونه:\nA short tone plays\nنکته: خروجی مثال درس «Web Audio API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1132,
        "MediaDevices API",
        "این درس به موضوع «MediaDevices API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["MediaDevices API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "MediaDevices API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: true });\nconsole.log(stream.getTracks().length);\nstream.getTracks().forEach(track => track.stop());\n// JavaScript lesson 1132: MediaDevices API",
        "خروجی نمونه:\n2\nنکته: خروجی مثال درس «MediaDevices API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1133,
        "Media Capture API",
        "این درس به موضوع «Media Capture API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Media Capture API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Media Capture API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const stream = await navigator.mediaDevices.getUserMedia({ video: true });\ndocument.querySelector('video').srcObject = stream;\n// JavaScript lesson 1133: Media Capture API",
        "خروجی نمونه:\nCamera preview is shown\nنکته: خروجی مثال درس «Media Capture API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1134,
        "Screen Orientation API",
        "این درس به موضوع «Screen Orientation API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Screen Orientation API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Screen Orientation API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "console.log(screen.orientation.type);\nawait screen.orientation.lock('landscape');\n// JavaScript lesson 1134: Screen Orientation API",
        "خروجی نمونه:\nportrait-primary\nنکته: خروجی مثال درس «Screen Orientation API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1135,
        "Vibration API",
        "این درس به موضوع «Vibration API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Vibration API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Vibration API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "navigator.vibrate?.([200, 100, 200]);\nconsole.log('Vibration pattern requested');\n// JavaScript lesson 1135: Vibration API",
        "خروجی نمونه:\nVibration pattern requested\nنکته: خروجی مثال درس «Vibration API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1136,
        "Broadcast and Messaging APIs",
        "این درس به موضوع «Broadcast and Messaging APIs» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Broadcast and Messaging APIs: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Broadcast and Messaging APIs: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const channel = new BroadcastChannel('news');\nchannel.postMessage({ headline: 'Hello' });\nchannel.onmessage = event => console.log(event.data);\n// JavaScript lesson 1136: Broadcast and Messaging APIs",
        "خروجی نمونه:\n{ headline: 'Hello' }\nنکته: خروجی مثال درس «Broadcast and Messaging APIs» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1137,
        "Permissions API",
        "این درس به موضوع «Permissions API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Permissions API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Permissions API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const status = await navigator.permissions.query({ name: 'geolocation' });\nconsole.log(status.state);\nstatus.onchange = () => console.log('Permission changed');\n// JavaScript lesson 1137: Permissions API",
        "خروجی نمونه:\nprompt\nنکته: خروجی مثال درس «Permissions API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1138,
        "Web Crypto API",
        "این درس به موضوع «Web Crypto API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web Crypto API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Crypto API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const bytes = crypto.getRandomValues(new Uint8Array(16));\nconsole.log(bytes.length, bytes instanceof Uint8Array);\n// JavaScript lesson 1138: Web Crypto API",
        "خروجی نمونه:\n16 true\nنکته: خروجی مثال درس «Web Crypto API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1139,
        "Web Authentication API",
        "این درس به موضوع «Web Authentication API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web Authentication API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Authentication API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "const available = typeof navigator.credentials !== 'undefined';\nconsole.log('WebAuthn available:', available);\n// JavaScript lesson 1139: Web Authentication API",
        "خروجی نمونه:\nWebAuthn available: true\nنکته: خروجی مثال درس «Web Authentication API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

    add(1140,
        "Web Share API",
        "این درس به موضوع «Web Share API» در بخش Web APIs می‌پردازد. APIهای مرورگر شامل Storage، IndexedDB، Cache، Workers، WebSocket، Geolocation، Observerها و Web Crypto را می‌شناسید.",
        ["Web Share API: API موردنظر را در محیط امن (https یا localhost) با بررسی دسترسی پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web Share API: دسترسی‌ها را با permission و feature detection مدیریت کنید و خطاها را catch کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک نمونه کوچک برای ذخیره داده یا مشاهده DOM بنویسید."],
        "await navigator.share({ title: 'Learn JS', url: 'https://example.com' });\n// JavaScript lesson 1140: Web Share API",
        "خروجی نمونه:\nShare dialog opens\nنکته: خروجی مثال درس «Web Share API» را با مفهوم آن مقایسه کنید.",
        "APIهای حساس به permission یا secure context نیاز دارند؛ همیشه حالت خطا و لغو کاربر را پیش‌بینی کنید.",
        "javascript");

})();
