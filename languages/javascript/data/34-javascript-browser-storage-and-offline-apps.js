(function () {
    const add = jsGroup("34. JavaScript Browser Storage and Offline Apps");

    add(1221,
        "Browser Data Storage",
        "این درس به موضوع «Browser Data Storage» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Browser Data Storage: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Browser Data Storage: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const storageOptions = ['localStorage', 'sessionStorage', 'IndexedDB', 'Cache API'];\nstorageOptions.forEach(item => console.log(item));\n// JavaScript lesson 1221: Browser Data Storage",
        "خروجی نمونه:\nlocalStorage\nsessionStorage\nIndexedDB\nCache API\nنکته: خروجی مثال درس «Browser Data Storage» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1222,
        "Cookies",
        "این درس به موضوع «Cookies» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Cookies: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cookies: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "document.cookie = 'theme=dark; path=/; SameSite=Lax';\nconsole.log(document.cookie);\n// JavaScript lesson 1222: Cookies",
        "خروجی نمونه:\ntheme=dark\nنکته: خروجی مثال درس «Cookies» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1223,
        "Cookie Properties",
        "این درس به موضوع «Cookie Properties» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Cookie Properties: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cookie Properties: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "document.cookie = 'theme=dark; path=/; SameSite=Lax';\nconsole.log(document.cookie);\n// JavaScript lesson 1223: Cookie Properties",
        "خروجی نمونه:\ntheme=dark\nنکته: خروجی مثال درس «Cookie Properties» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1224,
        "Cookie Expiration",
        "این درس به موضوع «Cookie Expiration» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Cookie Expiration: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cookie Expiration: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toUTCString();\ndocument.cookie = 'session=abc; expires=' + expires + '; path=/';\n// JavaScript lesson 1224: Cookie Expiration",
        "خروجی نمونه:\nCookie expires in 7 days\nنکته: خروجی مثال درس «Cookie Expiration» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1225,
        "Secure Cookies",
        "این درس به موضوع «Secure Cookies» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Secure Cookies: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Secure Cookies: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "document.cookie = 'theme=dark; path=/; SameSite=Lax';\nconsole.log(document.cookie);\n// JavaScript lesson 1225: Secure Cookies",
        "خروجی نمونه:\ntheme=dark\nنکته: خروجی مثال درس «Secure Cookies» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1226,
        "HttpOnly Cookies",
        "این درس به موضوع «HttpOnly Cookies» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["HttpOnly Cookies: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "HttpOnly Cookies: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "document.cookie = 'theme=dark; path=/; SameSite=Lax';\nconsole.log(document.cookie);\n// JavaScript lesson 1226: HttpOnly Cookies",
        "خروجی نمونه:\ntheme=dark\nنکته: خروجی مثال درس «HttpOnly Cookies» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1227,
        "SameSite Cookies",
        "این درس به موضوع «SameSite Cookies» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["SameSite Cookies: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "SameSite Cookies: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "document.cookie = 'theme=dark; path=/; SameSite=Lax';\nconsole.log(document.cookie);\n// JavaScript lesson 1227: SameSite Cookies",
        "خروجی نمونه:\ntheme=dark\nنکته: خروجی مثال درس «SameSite Cookies» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1228,
        "localStorage",
        "این درس به موضوع «localStorage» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["localStorage: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "localStorage: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "localStorage.setItem('user', JSON.stringify({ name: 'Sara' }));\nconst user = JSON.parse(localStorage.getItem('user'));\nconsole.log(user.name);\nlocalStorage.removeItem('user');\n// JavaScript lesson 1228: localStorage",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «localStorage» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1229,
        "sessionStorage",
        "این درس به موضوع «sessionStorage» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["sessionStorage: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "sessionStorage: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "sessionStorage.setItem('tab', 'profile');\nconsole.log(sessionStorage.getItem('tab'));\n// JavaScript lesson 1229: sessionStorage",
        "خروجی نمونه:\nprofile\nنکته: خروجی مثال درس «sessionStorage» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1230,
        "Storage Limits",
        "این درس به موضوع «Storage Limits» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Storage Limits: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Storage Limits: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const data = 'x'.repeat(1024 * 1024);\ntry {\n  localStorage.setItem('big', data);\n  console.log('Stored 1MB');\n} catch (error) {\n  console.log('Storage quota exceeded:', error.name);\n}\n// JavaScript lesson 1230: Storage Limits",
        "خروجی نمونه:\nStored 1MB\nنکته: خروجی مثال درس «Storage Limits» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1231,
        "Storage Events",
        "این درس به موضوع «Storage Events» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Storage Events: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Storage Events: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "window.addEventListener('storage', event => {\n  console.log('Changed key:', event.key, 'new value:', event.newValue);\n});\n// JavaScript lesson 1231: Storage Events",
        "خروجی نمونه:\nChanged key: theme new value: dark\nنکته: خروجی مثال درس «Storage Events» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1232,
        "IndexedDB",
        "این درس به موضوع «IndexedDB» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["IndexedDB: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "IndexedDB: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const request = indexedDB.open('app', 1);\nrequest.onupgradeneeded = () => request.result.createObjectStore('items', { keyPath: 'id' });\nrequest.onsuccess = () => console.log('Database ready');\n// JavaScript lesson 1232: IndexedDB",
        "خروجی نمونه:\nDatabase ready\nنکته: خروجی مثال درس «IndexedDB» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1233,
        "IndexedDB Data Management",
        "این درس به موضوع «IndexedDB Data Management» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["IndexedDB Data Management: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "IndexedDB Data Management: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const request = indexedDB.open('notes-db', 1);\nrequest.onsuccess = () => {\n  const db = request.result;\n  const tx = db.transaction('notes', 'readwrite');\n  tx.objectStore('notes').put({ id: 1, text: 'Learn IndexedDB' });\n};\n// JavaScript lesson 1233: IndexedDB Data Management",
        "خروجی نمونه:\nA note is saved in IndexedDB\nنکته: خروجی مثال درس «IndexedDB Data Management» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1234,
        "Cache Storage",
        "این درس به موضوع «Cache Storage» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Cache Storage: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cache Storage: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const cache = await caches.open('static-v1');\nawait cache.addAll(['/', '/styles.css', '/app.js']);\nconsole.log((await cache.keys()).length);\n// JavaScript lesson 1234: Cache Storage",
        "خروجی نمونه:\n3\nنکته: خروجی مثال درس «Cache Storage» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1235,
        "Cache API Strategies",
        "این درس به موضوع «Cache API Strategies» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Cache API Strategies: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cache API Strategies: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "async function cacheFirst(request) {\n  const cache = await caches.open('assets-v1');\n  const cached = await cache.match(request);\n  if (cached) return cached;\n  const response = await fetch(request);\n  cache.put(request, response.clone());\n  return response;\n}\nconsole.log(typeof cacheFirst);\n// JavaScript lesson 1235: Cache API Strategies",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Cache API Strategies» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1236,
        "Offline Web Applications",
        "این درس به موضوع «Offline Web Applications» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Offline Web Applications: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Offline Web Applications: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "window.addEventListener('offline', () => console.log('Offline mode'));\nconsole.log('Cache API available:', 'caches' in window);\n// JavaScript lesson 1236: Offline Web Applications",
        "خروجی نمونه:\nCache API available: true\nنکته: خروجی مثال درس «Offline Web Applications» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1237,
        "Service Worker Lifecycle",
        "این درس به موضوع «Service Worker Lifecycle» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Service Worker Lifecycle: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Service Worker Lifecycle: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "self.addEventListener('install', event => {\n  console.log('install');\n  self.skipWaiting();\n});\nself.addEventListener('activate', event => {\n  console.log('activate');\n  event.waitUntil(clients.claim());\n});\n// JavaScript lesson 1237: Service Worker Lifecycle",
        "خروجی نمونه:\ninstall\nactivate\nنکته: خروجی مثال درس «Service Worker Lifecycle» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1238,
        "Service Worker Registration",
        "این درس به موضوع «Service Worker Registration» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Service Worker Registration: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Service Worker Registration: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "if ('serviceWorker' in navigator) {\n  const registration = await navigator.serviceWorker.register('/sw.js');\n  console.log('Registered:', registration.scope);\n}\n// JavaScript lesson 1238: Service Worker Registration",
        "خروجی نمونه:\nRegistered: https://example.com/\nنکته: خروجی مثال درس «Service Worker Registration» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1239,
        "Service Worker Installation",
        "این درس به موضوع «Service Worker Installation» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Service Worker Installation: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Service Worker Installation: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "self.addEventListener('install', event => {\n  event.waitUntil(\n    caches.open('shell-v1').then(cache => cache.addAll(['/', '/index.html']))\n  );\n});\n// JavaScript lesson 1239: Service Worker Installation",
        "خروجی نمونه:\nShell assets are cached during install\nنکته: خروجی مثال درس «Service Worker Installation» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1240,
        "Service Worker Activation",
        "این درس به موضوع «Service Worker Activation» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Service Worker Activation: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Service Worker Activation: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "self.addEventListener('activate', event => {\n  event.waitUntil(\n    caches.keys().then(keys => Promise.all(keys.filter(k => k !== 'v2').map(k => caches.delete(k))))\n  );\n});\n// JavaScript lesson 1240: Service Worker Activation",
        "خروجی نمونه:\nOld caches are removed on activation\nنکته: خروجی مثال درس «Service Worker Activation» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1241,
        "Fetch Event Handling",
        "این درس به موضوع «Fetch Event Handling» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Fetch Event Handling: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fetch Event Handling: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "self.addEventListener('fetch', event => {\n  event.respondWith(\n    caches.match(event.request).then(cached => cached || fetch(event.request))\n  );\n});\n// JavaScript lesson 1241: Fetch Event Handling",
        "خروجی نمونه:\nCached response is served or network is used\nنکته: خروجی مثال درس «Fetch Event Handling» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1242,
        "Offline Caching",
        "این درس به موضوع «Offline Caching» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Offline Caching: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Offline Caching: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const cache = await caches.open('offline-v1');\nawait cache.put('/offline.html', new Response('<h1>Offline</h1>', { headers: { 'Content-Type': 'text/html' } }));\nconsole.log('Offline page cached');\n// JavaScript lesson 1242: Offline Caching",
        "خروجی نمونه:\nOffline page cached\nنکته: خروجی مثال درس «Offline Caching» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1243,
        "Progressive Web Apps",
        "این درس به موضوع «Progressive Web Apps» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Progressive Web Apps: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Progressive Web Apps: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const pwaChecklist = ['HTTPS', 'Web App Manifest', 'Service Worker', 'Responsive UI'];\npwaChecklist.forEach(item => console.log('✓ ' + item));\n// JavaScript lesson 1243: Progressive Web Apps",
        "خروجی نمونه:\n✓ HTTPS\n✓ Web App Manifest\n✓ Service Worker\n✓ Responsive UI\nنکته: خروجی مثال درس «Progressive Web Apps» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1244,
        "PWA Fundamentals",
        "این درس به موضوع «PWA Fundamentals» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["PWA Fundamentals: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "PWA Fundamentals: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const pwaChecklist = ['HTTPS', 'Web App Manifest', 'Service Worker', 'Responsive UI'];\npwaChecklist.forEach(item => console.log('✓ ' + item));\n// JavaScript lesson 1244: PWA Fundamentals",
        "خروجی نمونه:\n✓ HTTPS\n✓ Web App Manifest\n✓ Service Worker\n✓ Responsive UI\nنکته: خروجی مثال درس «PWA Fundamentals» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1245,
        "Web App Manifest",
        "این درس به موضوع «Web App Manifest» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Web App Manifest: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Web App Manifest: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const manifest = {\n  name: 'My JS App',\n  short_name: 'JS App',\n  start_url: '/',\n  display: 'standalone',\n  icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }]\n};\nconsole.log(JSON.stringify(manifest));\n// JavaScript lesson 1245: Web App Manifest",
        "خروجی نمونه:\n{\"name\":\"My JS App\",\"short_name\":\"JS App\",\"start_url\":\"/\",\"display\":\"standalone\",\"icons\":[{\"src\":\"/icon-192.png\",\"sizes\":\"192x192\",\"type\":\"image/png\"}]}\nنکته: خروجی مثال درس «Web App Manifest» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1246,
        "PWA Installation",
        "این درس به موضوع «PWA Installation» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["PWA Installation: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "PWA Installation: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "let deferredPrompt;\nwindow.addEventListener('beforeinstallprompt', event => {\n  event.preventDefault();\n  deferredPrompt = event;\n});\nasync function install() {\n  if (deferredPrompt) {\n    await deferredPrompt.prompt();\n    console.log(await deferredPrompt.userChoice);\n  }\n}\n// JavaScript lesson 1246: PWA Installation",
        "خروجی نمونه:\nInstall prompt is shown on user action\nنکته: خروجی مثال درس «PWA Installation» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1247,
        "Background Sync",
        "این درس به موضوع «Background Sync» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Background Sync: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Background Sync: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "self.addEventListener('sync', event => {\n  if (event.tag === 'sync-notes') {\n    event.waitUntil(syncNotes());\n  }\n});\nasync function syncNotes() { console.log('Notes synced'); }\n// JavaScript lesson 1247: Background Sync",
        "خروجی نمونه:\nNotes synced\nنکته: خروجی مثال درس «Background Sync» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1248,
        "Push Notifications",
        "این درس به موضوع «Push Notifications» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Push Notifications: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Push Notifications: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "const permission = await Notification.requestPermission();\nif (permission === 'granted') {\n  const registration = await navigator.serviceWorker.ready;\n  await registration.showNotification('New message', { body: 'Hello!' });\n}\n// JavaScript lesson 1248: Push Notifications",
        "خروجی نمونه:\nNotification shown\nنکته: خروجی مثال درس «Push Notifications» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1249,
        "Offline Data Synchronization",
        "این درس به موضوع «Offline Data Synchronization» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["Offline Data Synchronization: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Offline Data Synchronization: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "async function saveNote(note) {\n  const pending = JSON.parse(localStorage.getItem('pending') || '[]');\n  pending.push(note);\n  localStorage.setItem('pending', JSON.stringify(pending));\n  if (navigator.onLine) {\n    console.log('Syncing', pending.length, 'notes');\n    localStorage.removeItem('pending');\n  }\n}\nawait saveNote({ id: 1, text: 'Offline note' });\n// JavaScript lesson 1249: Offline Data Synchronization",
        "خروجی نمونه:\nSyncing 1 notes\nنکته: خروجی مثال درس «Offline Data Synchronization» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

    add(1250,
        "PWA Security",
        "این درس به موضوع «PWA Security» در بخش ذخیره‌سازی مرورگر و آفلاین می‌پردازد. Cookie، Web Storage، IndexedDB، Cache API، Service Worker، PWA و همگام‌سازی آفلاین را بررسی می‌کنید.",
        ["PWA Security: روش ذخیره‌سازی یا قابلیت آفلاین موردنظر را در مرورگر پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "PWA Security: محدودیت حجم، همگام‌سازی و امنیت داده را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک داده را در localStorage ذخیره و پس از بازخوانی صفحه بازیابی کنید."],
        "console.log('HTTPS:', location.protocol === 'https:');\nconsole.log('Service worker controlled:', Boolean(navigator.serviceWorker?.controller));\nconsole.log('Never cache sensitive API responses');\n// JavaScript lesson 1250: PWA Security",
        "خروجی نمونه:\nHTTPS: true\nService worker controlled: true\nNever cache sensitive API responses\nنکته: خروجی مثال درس «PWA Security» را با مفهوم آن مقایسه کنید.",
        "داده حساس را در storage مرورگر ذخیره نکنید و برای PWA نسخه‌گذاری کش را جدی بگیرید.",
        "javascript");

})();
