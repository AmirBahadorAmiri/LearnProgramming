(function () {
    const add = jsGroup("26. JavaScript Asynchronous Programming");

    add(840,
        "Introduction to Asynchronous JavaScript",
        "این درس به موضوع «Introduction to Asynchronous JavaScript» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Introduction to Asynchronous JavaScript: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Asynchronous JavaScript: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "console.log('start');\nsetTimeout(() => console.log('async timeout'), 0);\nconsole.log('end');\n// JavaScript lesson 840: Introduction to Asynchronous JavaScript",
        "خروجی نمونه:\nstart\nend\nasync timeout\nنکته: خروجی مثال درس «Introduction to Asynchronous JavaScript» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(841,
        "Synchronous vs Asynchronous Code",
        "این درس به موضوع «Synchronous vs Asynchronous Code» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Synchronous vs Asynchronous Code: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Synchronous vs Asynchronous Code: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "console.log('start');\nsetTimeout(() => console.log('async timeout'), 0);\nconsole.log('end');\n// JavaScript lesson 841: Synchronous vs Asynchronous Code",
        "خروجی نمونه:\nstart\nend\nasync timeout\nنکته: خروجی مثال درس «Synchronous vs Asynchronous Code» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(842,
        "Blocking vs Non-Blocking Operations",
        "این درس به موضوع «Blocking vs Non-Blocking Operations» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Blocking vs Non-Blocking Operations: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Blocking vs Non-Blocking Operations: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const start = Date.now();\nwhile (Date.now() - start < 50) { /* blocking work */ }\nconsole.log('Blocking loop finished');\nsetTimeout(() => console.log('Non-blocking callback'), 0);\n// JavaScript lesson 842: Blocking vs Non-Blocking Operations",
        "خروجی نمونه:\nBlocking loop finished\nNon-blocking callback\nنکته: خروجی مثال درس «Blocking vs Non-Blocking Operations» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(843,
        "JavaScript Event Loop",
        "این درس به موضوع «JavaScript Event Loop» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["JavaScript Event Loop: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Event Loop: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "console.log('1');\nsetTimeout(() => console.log('4'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('2');\n// JavaScript lesson 843: JavaScript Event Loop",
        "خروجی نمونه:\n1\n2\n3\n4\nنکته: خروجی مثال درس «JavaScript Event Loop» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(844,
        "Call Stack",
        "این درس به موضوع «Call Stack» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Call Stack: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Call Stack: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "function a() { b(); }\nfunction b() { console.log('in b'); }\na();\nconsole.log('stack empty');\n// JavaScript lesson 844: Call Stack",
        "خروجی نمونه:\nin b\nstack empty\nنکته: خروجی مثال درس «Call Stack» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(845,
        "Task Queue",
        "این درس به موضوع «Task Queue» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Task Queue: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Task Queue: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "setTimeout(() => console.log('macro task'), 0);\nqueueMicrotask(() => console.log('micro task'));\nconsole.log('sync');\n// JavaScript lesson 845: Task Queue",
        "خروجی نمونه:\nsync\nmicro task\nmacro task\nنکته: خروجی مثال درس «Task Queue» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(846,
        "Microtask Queue",
        "این درس به موضوع «Microtask Queue» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Microtask Queue: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Microtask Queue: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "setTimeout(() => console.log('macro task'), 0);\nqueueMicrotask(() => console.log('micro task'));\nconsole.log('sync');\n// JavaScript lesson 846: Microtask Queue",
        "خروجی نمونه:\nsync\nmicro task\nmacro task\nنکته: خروجی مثال درس «Microtask Queue» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(847,
        "Macrotasks",
        "این درس به موضوع «Macrotasks» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Macrotasks: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Macrotasks: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "setTimeout(() => console.log('macro task'), 0);\nqueueMicrotask(() => console.log('micro task'));\nconsole.log('sync');\n// JavaScript lesson 847: Macrotasks",
        "خروجی نمونه:\nsync\nmicro task\nmacro task\nنکته: خروجی مثال درس «Macrotasks» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(848,
        "Microtasks",
        "این درس به موضوع «Microtasks» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Microtasks: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Microtasks: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "Promise.resolve().then(() => console.log('promise microtask'));\nqueueMicrotask(() => console.log('queueMicrotask'));\nconsole.log('sync');\n// JavaScript lesson 848: Microtasks",
        "خروجی نمونه:\nsync\npromise microtask\nqueueMicrotask\nنکته: خروجی مثال درس «Microtasks» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(849,
        "Event Loop Execution Cycle",
        "این درس به موضوع «Event Loop Execution Cycle» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Event Loop Execution Cycle: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Loop Execution Cycle: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "console.log('1');\nsetTimeout(() => console.log('4'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('2');\n// JavaScript lesson 849: Event Loop Execution Cycle",
        "خروجی نمونه:\n1\n2\n3\n4\nنکته: خروجی مثال درس «Event Loop Execution Cycle» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(850,
        "setTimeout()",
        "این درس به موضوع «setTimeout()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["setTimeout(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "setTimeout(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const timer = setTimeout((name) => {\n  console.log('Hello ' + name);\n}, 100, 'Sara');\nconsole.log('Timer id:', typeof timer);\n// JavaScript lesson 850: setTimeout()",
        "خروجی نمونه:\nTimer id: object\nHello Sara\nنکته: خروجی مثال درس «setTimeout()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(851,
        "setInterval()",
        "این درس به موضوع «setInterval()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["setInterval(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "setInterval(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "let count = 0;\nconst id = setInterval(() => {\n  count++;\n  console.log('tick', count);\n  if (count === 3) clearInterval(id);\n}, 100);\n// JavaScript lesson 851: setInterval()",
        "خروجی نمونه:\ntick 1\ntick 2\ntick 3\nنکته: خروجی مثال درس «setInterval()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(852,
        "clearTimeout()",
        "این درس به موضوع «clearTimeout()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["clearTimeout(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "clearTimeout(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const id = setTimeout(() => console.log('never runs'), 1000);\nclearTimeout(id);\nconsole.log('timeout cleared');\n// JavaScript lesson 852: clearTimeout()",
        "خروجی نمونه:\ntimeout cleared\nنکته: خروجی مثال درس «clearTimeout()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(853,
        "clearInterval()",
        "این درس به موضوع «clearInterval()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["clearInterval(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "clearInterval(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "let count = 0;\nconst id = setInterval(() => console.log(++count), 100);\nclearInterval(id);\nconsole.log('interval cleared');\n// JavaScript lesson 853: clearInterval()",
        "خروجی نمونه:\ninterval cleared\nنکته: خروجی مثال درس «clearInterval()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(854,
        "setImmediate() in Node.js",
        "این درس به موضوع «setImmediate() in Node.js» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["setImmediate() in Node.js: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "setImmediate() in Node.js: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "setImmediate(() => console.log('setImmediate callback'));\nPromise.resolve().then(() => console.log('microtask'));\nconsole.log('sync');\n// JavaScript lesson 854: setImmediate() in Node.js",
        "خروجی نمونه:\nsync\nmicrotask\nsetImmediate callback\nنکته: خروجی مثال درس «setImmediate() in Node.js» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(855,
        "requestAnimationFrame()",
        "این درس به موضوع «requestAnimationFrame()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["requestAnimationFrame(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "requestAnimationFrame(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "function frame(time) {\n  console.log('frame at', Math.round(time));\n  if (time < 50) requestAnimationFrame(frame);\n}\nrequestAnimationFrame(frame);\n// JavaScript lesson 855: requestAnimationFrame()",
        "خروجی نمونه:\nframe at 16\nframe at 33\nframe at 50\nنکته: خروجی مثال درس «requestAnimationFrame()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(856,
        "Callback Functions",
        "این درس به موضوع «Callback Functions» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Callback Functions: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Callback Functions: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "function loadData(callback) {\n  setTimeout(() => callback(null, { id: 1 }), 50);\n}\nloadData((error, data) => {\n  if (error) console.error(error);\n  else console.log('Loaded:', data.id);\n});\n// JavaScript lesson 856: Callback Functions",
        "خروجی نمونه:\nLoaded: 1\nنکته: خروجی مثال درس «Callback Functions» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(857,
        "Callback-Based Programming",
        "این درس به موضوع «Callback-Based Programming» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Callback-Based Programming: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Callback-Based Programming: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "function loadData(callback) {\n  setTimeout(() => callback(null, { id: 1 }), 50);\n}\nloadData((error, data) => {\n  if (error) console.error(error);\n  else console.log('Loaded:', data.id);\n});\n// JavaScript lesson 857: Callback-Based Programming",
        "خروجی نمونه:\nLoaded: 1\nنکته: خروجی مثال درس «Callback-Based Programming» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(858,
        "Callback Hell",
        "این درس به موضوع «Callback Hell» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Callback Hell: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Callback Hell: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "function step(name, cb) { setTimeout(() => cb(null, name + ' done'), 10); }\nstep('one', (err, a) => {\n  step('two', (err2, b) => {\n    console.log(a);\n    console.log(b);\n  });\n});\n// JavaScript lesson 858: Callback Hell",
        "خروجی نمونه:\none done\ntwo done\nنکته: برای جلوگیری از تودرتویی callbackها از Promise و async/await استفاده کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(859,
        "Error-First Callbacks",
        "این درس به موضوع «Error-First Callbacks» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Error-First Callbacks: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error-First Callbacks: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "function readData(callback) {\n  const error = null;\n  const data = { ok: true };\n  callback(error, data);\n}\nreadData((error, data) => {\n  if (error) return console.error(error);\n  console.log('Data:', data);\n});\n// JavaScript lesson 859: Error-First Callbacks",
        "خروجی نمونه:\nData: { ok: true }\nنکته: خروجی مثال درس «Error-First Callbacks» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(860,
        "Promises",
        "این درس به موضوع «Promises» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promises: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promises: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const promise = new Promise((resolve, reject) => {\n  const success = true;\n  if (success) resolve('resolved value');\n  else reject(new Error('failed'));\n});\nconsole.log(promise instanceof Promise);\npromise.then(value => console.log(value));\n// JavaScript lesson 860: Promises",
        "خروجی نمونه:\ntrue\nresolved value\nنکته: خروجی مثال درس «Promises» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(861,
        "Promise States",
        "این درس به موضوع «Promise States» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise States: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise States: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const promise = new Promise((resolve, reject) => {\n  const success = true;\n  if (success) resolve('resolved value');\n  else reject(new Error('failed'));\n});\nconsole.log(promise instanceof Promise);\npromise.then(value => console.log(value));\n// JavaScript lesson 861: Promise States",
        "خروجی نمونه:\ntrue\nresolved value\nنکته: خروجی مثال درس «Promise States» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(862,
        "Promise Creation",
        "این درس به موضوع «Promise Creation» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise Creation: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise Creation: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const promise = new Promise((resolve, reject) => {\n  const success = true;\n  if (success) resolve('resolved value');\n  else reject(new Error('failed'));\n});\nconsole.log(promise instanceof Promise);\npromise.then(value => console.log(value));\n// JavaScript lesson 862: Promise Creation",
        "خروجی نمونه:\ntrue\nresolved value\nنکته: خروجی مثال درس «Promise Creation» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(863,
        "Promise Constructor",
        "این درس به موضوع «Promise Constructor» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise Constructor: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise Constructor: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const promise = new Promise((resolve, reject) => {\n  const success = true;\n  if (success) resolve('resolved value');\n  else reject(new Error('failed'));\n});\nconsole.log(promise instanceof Promise);\npromise.then(value => console.log(value));\n// JavaScript lesson 863: Promise Constructor",
        "خروجی نمونه:\ntrue\nresolved value\nنکته: خروجی مثال درس «Promise Constructor» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(864,
        "resolve()",
        "این درس به موضوع «resolve()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["resolve(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "resolve(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const p = Promise.resolve('done');\np.then(v => console.log(v));\n// JavaScript lesson 864: resolve()",
        "خروجی نمونه:\ndone\nنکته: خروجی مثال درس «resolve()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(865,
        "reject()",
        "این درس به موضوع «reject()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["reject(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "reject(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const p = Promise.reject(new Error('rejected'));\np.catch(e => console.log(e.message));\n// JavaScript lesson 865: reject()",
        "خروجی نمونه:\nrejected\nنکته: خروجی مثال درس «reject()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(866,
        "then()",
        "این درس به موضوع «then()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["then(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "then(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "Promise.resolve(10).then(value => console.log(value * 2));\n// JavaScript lesson 866: then()",
        "خروجی نمونه:\n20\nنکته: خروجی مثال درس «then()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(867,
        "catch()",
        "این درس به موضوع «catch()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["catch(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "catch(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "Promise.reject(new Error('failure')).catch(error => console.log(error.message));\n// JavaScript lesson 867: catch()",
        "خروجی نمونه:\nfailure\nنکته: خروجی مثال درس «catch()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(868,
        "finally()",
        "این درس به موضوع «finally()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["finally(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "finally(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "Promise.resolve('ok')\n  .then(value => console.log(value))\n  .finally(() => console.log('cleanup'));\n// JavaScript lesson 868: finally()",
        "خروجی نمونه:\nok\ncleanup\nنکته: خروجی مثال درس «finally()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(869,
        "Promise Chaining",
        "این درس به موضوع «Promise Chaining» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise Chaining: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise Chaining: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "Promise.resolve(2)\n  .then(n => n + 3)\n  .then(n => n * 10)\n  .then(n => console.log(n));\n// JavaScript lesson 869: Promise Chaining",
        "خروجی نمونه:\n50\nنکته: خروجی مثال درس «Promise Chaining» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(870,
        "Promise Resolution Procedure",
        "این درس به موضوع «Promise Resolution Procedure» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise Resolution Procedure: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise Resolution Procedure: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const thenable = { then(resolve) { resolve('thenable resolved'); } };\nPromise.resolve(thenable).then(value => console.log(value));\n// JavaScript lesson 870: Promise Resolution Procedure",
        "خروجی نمونه:\nthenable resolved\nنکته: خروجی مثال درس «Promise Resolution Procedure» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(871,
        "Promise.all()",
        "این درس به موضوع «Promise.all()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise.all(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise.all(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const results = await Promise.all([Promise.resolve(1), Promise.resolve(2)]);\nconsole.log(results);\n// JavaScript lesson 871: Promise.all()",
        "خروجی نمونه:\n[ 1, 2 ]\nنکته: خروجی مثال درس «Promise.all()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(872,
        "Promise.allSettled()",
        "این درس به موضوع «Promise.allSettled()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise.allSettled(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise.allSettled(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const results = await Promise.all([Promise.resolve(1), Promise.resolve(2)]);\nconsole.log(results);\n// JavaScript lesson 872: Promise.allSettled()",
        "خروجی نمونه:\n[ 1, 2 ]\nنکته: خروجی مثال درس «Promise.allSettled()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(873,
        "Promise.race()",
        "این درس به موضوع «Promise.race()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise.race(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise.race(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const result = await Promise.race([\n  new Promise(r => setTimeout(() => r('fast'), 10)),\n  new Promise(r => setTimeout(() => r('slow'), 50))\n]);\nconsole.log(result);\n// JavaScript lesson 873: Promise.race()",
        "خروجی نمونه:\nfast\nنکته: خروجی مثال درس «Promise.race()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(874,
        "Promise.any()",
        "این درس به موضوع «Promise.any()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise.any(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise.any(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const result = await Promise.any([\n  Promise.reject(new Error('fail')),\n  Promise.resolve('success')\n]);\nconsole.log(result);\n// JavaScript lesson 874: Promise.any()",
        "خروجی نمونه:\nsuccess\nنکته: خروجی مثال درس «Promise.any()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(875,
        "Promise.withResolvers()",
        "این درس به موضوع «Promise.withResolvers()» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise.withResolvers(): الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise.withResolvers(): تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const { promise, resolve } = Promise.withResolvers();\nresolve('done');\nconsole.log(await promise);\n// JavaScript lesson 875: Promise.withResolvers()",
        "خروجی نمونه:\ndone\nنکته: خروجی مثال درس «Promise.withResolvers()» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(876,
        "Async Functions",
        "این درس به موضوع «Async Functions» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Async Functions: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Functions: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "async function getUser() {\n  const user = await Promise.resolve({ name: 'Sara' });\n  return user.name;\n}\nconsole.log(await getUser());\n// JavaScript lesson 876: Async Functions",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «Async Functions» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(877,
        "await Keyword",
        "این درس به موضوع «await Keyword» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["await Keyword: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "await Keyword: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "async function getUser() {\n  const user = await Promise.resolve({ name: 'Sara' });\n  return user.name;\n}\nconsole.log(await getUser());\n// JavaScript lesson 877: await Keyword",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «await Keyword» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(878,
        "Async and Await Error Handling",
        "این درس به موضوع «Async and Await Error Handling» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Async and Await Error Handling: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async and Await Error Handling: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "async function load() {\n  try {\n    await Promise.reject(new Error('network error'));\n  } catch (error) {\n    console.log('Handled: ' + error.message);\n  }\n}\nawait load();\n// JavaScript lesson 878: Async and Await Error Handling",
        "خروجی نمونه:\nHandled: network error\nنکته: خروجی مثال درس «Async and Await Error Handling» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(879,
        "Sequential Async Operations",
        "این درس به موضوع «Sequential Async Operations» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Sequential Async Operations: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Sequential Async Operations: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const delay = ms => new Promise(r => setTimeout(r, ms));\nawait delay(10);\nconsole.log('step 1');\nawait delay(10);\nconsole.log('step 2');\n// JavaScript lesson 879: Sequential Async Operations",
        "خروجی نمونه:\nstep 1\nstep 2\nنکته: خروجی مثال درس «Sequential Async Operations» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(880,
        "Parallel Async Operations",
        "این درس به موضوع «Parallel Async Operations» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Parallel Async Operations: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Parallel Async Operations: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const delay = ms => new Promise(r => setTimeout(r, ms));\nconst start = Date.now();\nawait Promise.all([delay(20), delay(20)]);\nconsole.log('both parallel tasks finished');\n// JavaScript lesson 880: Parallel Async Operations",
        "خروجی نمونه:\nboth parallel tasks finished\nنکته: خروجی مثال درس «Parallel Async Operations» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(881,
        "Promise Composition",
        "این درس به موضوع «Promise Composition» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise Composition: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise Composition: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const tasks = [1, 2, 3].map(async n => n * 2);\nconst results = await Promise.all(tasks);\nconsole.log(results);\n// JavaScript lesson 881: Promise Composition",
        "خروجی نمونه:\n[ 2, 4, 6 ]\nنکته: خروجی مثال درس «Promise Composition» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(882,
        "Promise Concurrency",
        "این درس به موضوع «Promise Concurrency» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Promise Concurrency: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Promise Concurrency: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const tasks = [1, 2, 3].map(async n => n * 2);\nconst results = await Promise.all(tasks);\nconsole.log(results);\n// JavaScript lesson 882: Promise Concurrency",
        "خروجی نمونه:\n[ 2, 4, 6 ]\nنکته: خروجی مثال درس «Promise Concurrency» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(883,
        "AbortController",
        "این درس به موضوع «AbortController» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["AbortController: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "AbortController: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const controller = new AbortController();\nconst { signal } = controller;\nsignal.addEventListener('abort', () => console.log('aborted', signal.aborted));\ncontroller.abort();\n// JavaScript lesson 883: AbortController",
        "خروجی نمونه:\naborted true\nنکته: خروجی مثال درس «AbortController» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(884,
        "AbortSignal",
        "این درس به موضوع «AbortSignal» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["AbortSignal: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "AbortSignal: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const controller = new AbortController();\nconst { signal } = controller;\nsignal.addEventListener('abort', () => console.log('aborted', signal.aborted));\ncontroller.abort();\n// JavaScript lesson 884: AbortSignal",
        "خروجی نمونه:\naborted true\nنکته: خروجی مثال درس «AbortSignal» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(885,
        "Cancellation Patterns",
        "این درس به موضوع «Cancellation Patterns» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Cancellation Patterns: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cancellation Patterns: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const controller = new AbortController();\nconst { signal } = controller;\nsignal.addEventListener('abort', () => console.log('aborted', signal.aborted));\ncontroller.abort();\n// JavaScript lesson 885: Cancellation Patterns",
        "خروجی نمونه:\naborted true\nنکته: خروجی مثال درس «Cancellation Patterns» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(886,
        "Async Iteration",
        "این درس به موضوع «Async Iteration» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Async Iteration: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Iteration: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "async function* sequence() {\n  for (const value of [1, 2, 3]) {\n    await Promise.resolve();\n    yield value;\n  }\n}\nfor await (const value of sequence()) console.log(value);\n// JavaScript lesson 886: Async Iteration",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی مثال درس «Async Iteration» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(887,
        "Async Generators",
        "این درس به موضوع «Async Generators» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Async Generators: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Generators: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "async function* sequence() {\n  for (const value of [1, 2, 3]) {\n    await Promise.resolve();\n    yield value;\n  }\n}\nfor await (const value of sequence()) console.log(value);\n// JavaScript lesson 887: Async Generators",
        "خروجی نمونه:\n1\n2\n3\nنکته: خروجی مثال درس «Async Generators» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(888,
        "Top-Level await",
        "این درس به موضوع «Top-Level await» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Top-Level await: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Top-Level await: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "const data = await Promise.resolve({ loaded: true });\nconsole.log(data.loaded);\n// JavaScript lesson 888: Top-Level await",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Top-Level await» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(889,
        "Common Async Mistakes",
        "این درس به موضوع «Common Async Mistakes» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Common Async Mistakes: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Common Async Mistakes: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "async function good() {\n  try {\n    const value = await Promise.resolve(42);\n    console.log(value);\n  } catch (error) {\n    console.error(error);\n  }\n}\nawait good();\n// JavaScript lesson 889: Common Async Mistakes",
        "خروجی نمونه:\n42\nنکته: خروجی مثال درس «Common Async Mistakes» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(890,
        "Async Debugging",
        "این درس به موضوع «Async Debugging» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Async Debugging: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Debugging: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "async function debugFlow() {\n  console.log('1: start');\n  const value = await Promise.resolve('2: awaited');\n  console.log(value);\n  console.log('3: end');\n}\nawait debugFlow();\n// JavaScript lesson 890: Async Debugging",
        "خروجی نمونه:\n1: start\n2: awaited\n3: end\nنکته: خروجی مثال درس «Async Debugging» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

    add(891,
        "Event Loop Performance",
        "این درس به موضوع «Event Loop Performance» در بخش برنامه‌نویسی ناهمگام می‌پردازد. رویداد loop، تک‌وظیفه‌ها، زمان‌بندی، Promiseها، async/await، همزمانی و لغو عملیات را می‌آموزید.",
        ["Event Loop Performance: الگوی ناهمگام موردنظر را با Promise یا async/await پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Event Loop Performance: تفاوت microtask و macrotask و مدیریت خطا در promiseها را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک عملیات زمان‌بندی‌شده را با setTimeout و Promise شبیه‌سازی کنید."],
        "console.log('1');\nsetTimeout(() => console.log('4'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('2');\n// JavaScript lesson 891: Event Loop Performance",
        "خروجی نمونه:\n1\n2\n3\n4\nنکته: خروجی مثال درس «Event Loop Performance» را با مفهوم آن مقایسه کنید.",
        "همیشه خطاهای async را catch کنید و برای عملیات موازی از Promise.all و برای لغو از AbortController استفاده کنید.",
        "javascript");

})();
