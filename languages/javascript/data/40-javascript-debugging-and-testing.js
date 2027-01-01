(function () {
    const add = jsGroup("40. JavaScript Debugging and Testing");

    add(1381,
        "Introduction to Debugging",
        "این درس به موضوع «Introduction to Debugging» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Introduction to Debugging: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Debugging: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function buggySum(arr) {\n  let total = 0;\n  for (const n of arr) total += n;\n  return total;\n}\nconsole.log(buggySum([1, 2, 3]));\nconsole.log('Debug by reproducing the bug with a minimal input');\n// JavaScript lesson 1381: Introduction to Debugging",
        "خروجی نمونه:\n6\nDebug by reproducing the bug with a minimal input\nنکته: خروجی مثال درس «Introduction to Debugging» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1382,
        "Browser Developer Tools",
        "این درس به موضوع «Browser Developer Tools» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Browser Developer Tools: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Browser Developer Tools: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "# Open DevTools in Chrome or Firefox\nF12\n# Shortcuts\nCtrl+Shift+I\nCtrl+Shift+J\n# JavaScript lesson 1382: Browser Developer Tools",
        "خروجی نمونه:\nElements, Console, Sources and Network tabs are available\nنکته: تب Sources برای breakpoint و تب Console برای اجرای سریع دستورها استفاده می‌شود.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "bash");

    add(1383,
        "Console Debugging",
        "این درس به موضوع «Console Debugging» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Console Debugging: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Console Debugging: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const users = [{ id: 1, name: 'Sara' }, { id: 2, name: 'Ali' }];\nconsole.table(users);\nconsole.log('Filtered:', users.filter(u => u.id > 1));\n// JavaScript lesson 1383: Console Debugging",
        "خروجی نمونه:\nA table with id and name columns\nFiltered: [ { id: 2, name: 'Ali' } ]\nنکته: خروجی مثال درس «Console Debugging» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1384,
        "console.debug()",
        "این درس به موضوع «console.debug()» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["console.debug(): روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.debug(): یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const value = { debug: true };\nconsole.debug('Debug value:', value);\n// JavaScript lesson 1384: console.debug()",
        "خروجی نمونه:\nDebug value: { debug: true }\nنکته: خروجی مثال درس «console.debug()» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1385,
        "Breakpoints",
        "این درس به موضوع «Breakpoints» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Breakpoints: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Breakpoints: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "let total = 0;\nfunction add(value) {\n  total += value; // set a breakpoint on this line\n}\nadd(5);\nconsole.log(total);\n// JavaScript lesson 1385: Breakpoints",
        "خروجی نمونه:\n5\nنکته: در تب Sources با کلیک روی شماره خط، breakpoint قرار دهید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1386,
        "Conditional Breakpoints",
        "این درس به موضوع «Conditional Breakpoints» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Conditional Breakpoints: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Conditional Breakpoints: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "let total = 0;\nfunction add(value) {\n  total += value; // set a breakpoint on this line\n}\nadd(5);\nconsole.log(total);\n// JavaScript lesson 1386: Conditional Breakpoints",
        "خروجی نمونه:\n5\nنکته: در تب Sources با کلیک روی شماره خط، breakpoint قرار دهید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1387,
        "Logpoints",
        "این درس به موضوع «Logpoints» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Logpoints: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Logpoints: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function calculate(a, b) {\n  return a * b;\n}\nconsole.log(calculate(4, 5));\n// JavaScript lesson 1387: Logpoints",
        "خروجی نمونه:\n20\nنکته: Logpoint بدون توقف اجرا، پیام را در کنسول چاپ می‌کند.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1388,
        "Step Into",
        "این درس به موضوع «Step Into» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Step Into: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Step Into: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function outer() {\n  return inner();\n}\nfunction inner() {\n  return 42;\n}\nconsole.log(outer());\n// JavaScript lesson 1388: Step Into",
        "خروجی نمونه:\n42\nنکته: Step Into وارد بدنه تابع فراخوانی‌شده می‌شود.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1389,
        "Step Over",
        "این درس به موضوع «Step Over» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Step Over: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Step Over: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function helper() { return 10; }\nconst value = helper();\nconsole.log(value);\n// JavaScript lesson 1389: Step Over",
        "خروجی نمونه:\n10\nنکته: Step Over خط فعلی را بدون ورود به تابع اجرا می‌کند.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1390,
        "Step Out",
        "این درس به موضوع «Step Out» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Step Out: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Step Out: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function calculate(x) {\n  const result = x * 2;\n  return result;\n}\nconsole.log(calculate(5));\n// JavaScript lesson 1390: Step Out",
        "خروجی نمونه:\n10\nنکته: Step Out بقیه تابع فعلی را اجرا و به فراخواننده برمی‌گردد.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1391,
        "Call Stack Inspection",
        "این درس به موضوع «Call Stack Inspection» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Call Stack Inspection: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Call Stack Inspection: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function c() { console.log(new Error().stack.includes('b')); }\nfunction b() { c(); }\nfunction a() { b(); }\na();\n// JavaScript lesson 1391: Call Stack Inspection",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Call Stack Inspection» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1392,
        "Scope Inspection",
        "این درس به موضوع «Scope Inspection» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Scope Inspection: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Scope Inspection: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const globalValue = 'global';\nfunction outer() {\n  const localValue = 'local';\n  debugger;\n  console.log(globalValue, localValue);\n}\nouter();\n// JavaScript lesson 1392: Scope Inspection",
        "خروجی نمونه:\nglobal local\nنکته: در Substitute با debugger می‌توانید متغیرهای Scope فعلی را ببینید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1393,
        "Watch Expressions",
        "این درس به موضوع «Watch Expressions» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Watch Expressions: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Watch Expressions: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "let count = 0;\nconst items = ['a', 'b'];\ncount++;\nconsole.log('Watched count:', count);\nconsole.log('Watched length:', items.length);\n// JavaScript lesson 1393: Watch Expressions",
        "خروجی نمونه:\nWatched count: 1\nWatched length: 2\nنکته: خروجی مثال درس «Watch Expressions» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1394,
        "Network Debugging",
        "این درس به موضوع «Network Debugging» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Network Debugging: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Network Debugging: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const request = { url: '/api/users', method: 'GET' };\nconsole.log('Request:', request.method, request.url);\nfetch('/api/users')\n  .then(response => console.log('Status:', response.status))\n  .catch(error => console.log('Network error:', error.message));\n// JavaScript lesson 1394: Network Debugging",
        "خروجی نمونه:\nRequest: GET /api/users\nStatus: 200\nنکته: خروجی مثال درس «Network Debugging» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1395,
        "Async Debugging",
        "این درس به موضوع «Async Debugging» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Async Debugging: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Debugging: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "async function debugAsync() {\n  console.log('1: start');\n  await Promise.resolve();\n  console.log('2: after await');\n}\ndebugAsync();\nconsole.log('3: sync end');\n// JavaScript lesson 1395: Async Debugging",
        "خروجی نمونه:\n1: start\n3: sync end\n2: after await\nنکته: خروجی مثال درس «Async Debugging» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1396,
        "Source Maps",
        "این درس به موضوع «Source Maps» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Source Maps: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Source Maps: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// bundled.js.map maps generated line numbers to sources\nconst sourceMap = { version: 3, sources: ['src/app.js'], mappings: '' };\nconsole.log('Sources:', sourceMap.sources);\n// JavaScript lesson 1396: Source Maps",
        "خروجی نمونه:\nSources: [ 'src/app.js' ]\nنکته: خروجی مثال درس «Source Maps» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1397,
        "Error Monitoring",
        "این درس به موضوع «Error Monitoring» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Error Monitoring: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Monitoring: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "window.addEventListener('error', event => {\n  console.log('Captured:', event.message);\n});\nsetTimeout(() => { throw new Error('Test monitoring'); }, 0);\n// JavaScript lesson 1397: Error Monitoring",
        "خروجی نمونه:\nCaptured: Uncaught Error: Test monitoring\nنکته: خروجی مثال درس «Error Monitoring» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1398,
        "Unit Testing",
        "این درس به موضوع «Unit Testing» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Unit Testing: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Unit Testing: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function add(a, b) { return a + b; }\nfunction assertEqual(actual, expected) {\n  if (actual !== expected) throw new Error('Expected ' + expected + ' got ' + actual);\n}\nassertEqual(add(2, 3), 5);\nconsole.log('Unit test passed');\n// JavaScript lesson 1398: Unit Testing",
        "خروجی نمونه:\nUnit test passed\nنکته: خروجی مثال درس «Unit Testing» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1399,
        "Integration Testing",
        "این درس به موضوع «Integration Testing» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Integration Testing: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Integration Testing: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function createUserService() {\n  const users = [];\n  return {\n    add(name) { users.push({ name }); return users.length; },\n    count() { return users.length; }\n  };\n}\nconst service = createUserService();\nservice.add('Sara');\nservice.add('Ali');\nconsole.log('Users:', service.count());\n// JavaScript lesson 1399: Integration Testing",
        "خروجی نمونه:\nUsers: 2\nنکته: خروجی مثال درس «Integration Testing» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1400,
        "End-to-End Testing",
        "این درس به موضوع «End-to-End Testing» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["End-to-End Testing: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "End-to-End Testing: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// Example Playwright-style flow\nconsole.log('1. Open /login');\nconsole.log('2. Fill email and password');\nconsole.log('3. Click submit');\nconsole.log('4. Expect dashboard heading');\n// JavaScript lesson 1400: End-to-End Testing",
        "خروجی نمونه:\n1. Open /login\n2. Fill email and password\n3. Click submit\n4. Expect dashboard heading\nنکته: خروجی مثال درس «End-to-End Testing» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1401,
        "Test-Driven Development",
        "این درس به موضوع «Test-Driven Development» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Test-Driven Development: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Test-Driven Development: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function assertAdd() {\n  const result = add(2, 2);\n  if (result !== 4) throw new Error('add failed');\n}\nfunction add(a, b) { return a + b; }\nassertAdd();\nconsole.log('TDD cycle complete');\n// JavaScript lesson 1401: Test-Driven Development",
        "خروجی نمونه:\nTDD cycle complete\nنکته: ابتدا تست شکست‌خورده بنویسید، سپس کد را برای عبور تست تکمیل کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1402,
        "Assertions",
        "این درس به موضوع «Assertions» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Assertions: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Assertions: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const value = 42;\nconsole.assert(value === 42, 'value must be 42');\nconsole.assert(value > 100, 'value must be greater than 100');\n// JavaScript lesson 1402: Assertions",
        "خروجی نمونه:\nOnly the failed assertion is printed: value must be greater than 100\nنکته: خروجی مثال درس «Assertions» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1403,
        "Test Fixtures",
        "این درس به موضوع «Test Fixtures» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Test Fixtures: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Test Fixtures: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function makeUser(overrides = {}) {\n  return { id: 1, name: 'Sara', role: 'user', ...overrides };\n}\nconst admin = makeUser({ role: 'admin' });\nconsole.log(admin);\n// JavaScript lesson 1403: Test Fixtures",
        "خروجی نمونه:\n{ id: 1, name: 'Sara', role: 'admin' }\nنکته: خروجی مثال درس «Test Fixtures» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1404,
        "Mocking",
        "این درس به موضوع «Mocking» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Mocking: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Mocking: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const api = { fetchUser: () => ({ id: 1, name: 'Mock' }) };\nconsole.log(api.fetchUser());\nconst mock = { fetchUser: () => ({ id: 2, name: 'Fake' }) };\nconsole.log(mock.fetchUser());\n// JavaScript lesson 1404: Mocking",
        "خروجی نمونه:\n{ id: 1, name: 'Mock' }\n{ id: 2, name: 'Fake' }\nنکته: خروجی مثال درس «Mocking» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1405,
        "Stubbing",
        "این درس به موضوع «Stubbing» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Stubbing: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Stubbing: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const random = { value: () => 0.5 };\nconst stub = { value: () => 1 };\nconsole.log(random.value(), stub.value());\n// JavaScript lesson 1405: Stubbing",
        "خروجی نمونه:\n0.5 1\nنکته: خروجی مثال درس «Stubbing» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1406,
        "Spying",
        "این درس به موضوع «Spying» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Spying: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Spying: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "const spy = { calls: [] };\nfunction track(fn) {\n  return (...args) => {\n    spy.calls.push(args);\n    return fn(...args);\n  };\n}\nconst sum = track((a, b) => a + b);\nconsole.log(sum(2, 3), spy.calls);\n// JavaScript lesson 1406: Spying",
        "خروجی نمونه:\n5 [ [ 2, 3 ] ]\nنکته: خروجی مثال درس «Spying» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1407,
        "Code Coverage",
        "این درس به موضوع «Code Coverage» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Code Coverage: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Code Coverage: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "function grade(score) {\n  if (score >= 90) return 'A';\n  if (score >= 60) return 'B';\n  return 'F';\n}\nconsole.log(grade(95), grade(70));\n// grade(30) branch not covered\n// JavaScript lesson 1407: Code Coverage",
        "خروجی نمونه:\nA B\nنکته: خروجی مثال درس «Code Coverage» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1408,
        "Jest",
        "این درس به موضوع «Jest» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Jest: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Jest: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// app.test.js\nfunction add(a, b) { return a + b; }\nconsole.log(add(2, 3));\n// In Jest: test('adds', () => { expect(add(2, 3)).toBe(5); })\n// JavaScript lesson 1408: Jest",
        "خروجی نمونه:\n5\nنکته: خروجی مثال درس «Jest» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1409,
        "Vitest",
        "این درس به موضوع «Vitest» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Vitest: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Vitest: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// app.test.js\nfunction double(n) { return n * 2; }\nconsole.log(double(21));\n// In Vitest: import { expect, test } from 'vitest';\n// JavaScript lesson 1409: Vitest",
        "خروجی نمونه:\n42\nنکته: خروجی مثال درس «Vitest» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1410,
        "Mocha",
        "این درس به موضوع «Mocha» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Mocha: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Mocha: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// test/sum.test.js\nfunction sum(a, b) { return a + b; }\nconsole.log(sum(1, 2));\n// describe('sum', () => { it('adds', () => { assert.equal(sum(1, 2), 3); }); });\n// JavaScript lesson 1410: Mocha",
        "خروجی نمونه:\n3\nنکته: خروجی مثال درس «Mocha» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1411,
        "Jasmine",
        "این درس به موضوع «Jasmine» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Jasmine: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Jasmine: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// spec.js\nfunction multiply(a, b) { return a * b; }\nconsole.log(multiply(3, 4));\n// describe('multiply', () => { it('works', () => { expect(multiply(3, 4)).toBe(12); }); });\n// JavaScript lesson 1411: Jasmine",
        "خروجی نمونه:\n12\nنکته: خروجی مثال درس «Jasmine» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1412,
        "Playwright",
        "این درس به موضوع «Playwright» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Playwright: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Playwright: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// e2e.spec.js\nconsole.log('goto /');\nconsole.log('fill #email');\nconsole.log('click #submit');\n// await expect(page.locator('h1')).toHaveText('Dashboard');\n// JavaScript lesson 1412: Playwright",
        "خروجی نمونه:\ngoto /\nfill #email\nclick #submit\nنکته: خروجی مثال درس «Playwright» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1413,
        "Cypress",
        "این درس به موضوع «Cypress» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Cypress: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cypress: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// e2e.cy.js\nconsole.log('cy.visit(\\'/\\')');\nconsole.log('cy.get(\\'#email\\').type(\\'sara@example.com\\')');\nconsole.log('cy.get(\\'#submit\\').click()');\n// JavaScript lesson 1413: Cypress",
        "خروجی نمونه:\ncy.visit('/')\ncy.get('#email').type('sara@example.com')\ncy.get('#submit').click()\nنکته: خروجی مثال درس «Cypress» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1414,
        "Testing Library",
        "این درس به موضوع «Testing Library» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Testing Library: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Testing Library: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// button.test.js\nconsole.log('render(<button>Save</button>)');\nconsole.log('screen.getByRole(\\'button\\', { name: /save/i })');\n// JavaScript lesson 1414: Testing Library",
        "خروجی نمونه:\nrender(<button>Save</button>)\nscreen.getByRole('button', { name: /save/i })\nنکته: خروجی مثال درس «Testing Library» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

    add(1415,
        "Browser Automation Testing",
        "این درس به موضوع «Browser Automation Testing» در بخش اشکال‌زدایی و تست می‌پردازد. DevTools، breakpointها، ابزار console، تست واحد/یکپارچه/انتها‌به‌انتها، mock و ابزارهای تست را معرفی می‌کنید.",
        ["Browser Automation Testing: روش اشکال‌زدایی یا تست موردنظر را روی یک کد کوچک اعمال کنید. در قالب مثال درس جاری تمرین می‌شود.", "Browser Automation Testing: یک باگ را بازتولید کنید و تستی بنویسید که قبل از رفع شکست بخورد. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک تابع را با assert یا فریم‌ورک موجود تست کنید."],
        "// Selenium or Puppeteer example\nconst script = ['launch browser', 'open /login', 'fill form', 'click submit', 'assert URL'];\nscript.forEach((step, i) => console.log(i + 1, step));\n// JavaScript lesson 1415: Browser Automation Testing",
        "خروجی نمونه:\n1 launch browser\n2 open /login\n3 fill form\n4 click submit\n5 assert URL\nنکته: خروجی مثال درس «Browser Automation Testing» را با مفهوم آن مقایسه کنید.",
        "برای هر باگ ابتدا تست بازتولید بنویسید؛ تست‌ها باید سریع، مستقل و معنادار باشند.",
        "javascript");

})();
