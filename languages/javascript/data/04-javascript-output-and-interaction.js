(function () {
    const add = jsGroup("04. JavaScript Output and Interaction");

    add(61,
        "JavaScript Output",
        "این درس به موضوع «JavaScript Output» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["JavaScript Output: نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Output: فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.log('Output with console.log');\nconsole.table([{ a: 1 }, { a: 2 }]);\n// JavaScript lesson 61: JavaScript Output",
        "خروجی نمونه:\nOutput with console.log\nA table with two rows\nنکته: خروجی مثال درس «JavaScript Output» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(62,
        "console.log()",
        "این درس به موضوع «console.log()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.log(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.log(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.log('Hello log');\nconsole.log('Multiple', 'arguments', 123);\nconsole.log({ name: 'JS', active: true });\n// JavaScript lesson 62: console.log()",
        "خروجی نمونه:\nHello log\nMultiple arguments 123\n{ name: 'JS', active: true }\nنکته: خروجی مثال درس «console.log()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(63,
        "console.info()",
        "این درس به موضوع «console.info()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.info(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.info(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.info('Information message');\nconsole.info('Server ready on port', 3000);\n// JavaScript lesson 63: console.info()",
        "خروجی نمونه:\nInformation message\nServer ready on port 3000\nنکته: خروجی مثال درس «console.info()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(64,
        "console.warn()",
        "این درس به موضوع «console.warn()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.warn(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.warn(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.warn('This is a warning');\nconsole.warn('Deprecated API used');\n// JavaScript lesson 64: console.warn()",
        "خروجی نمونه:\nThis is a warning\nDeprecated API used\nنکته: خروجی مثال درس «console.warn()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(65,
        "console.error()",
        "این درس به موضوع «console.error()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.error(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.error(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.error('Something went wrong');\nconsole.error('Status code:', 500);\n// JavaScript lesson 65: console.error()",
        "خروجی نمونه:\nSomething went wrong\nStatus code: 500\nنکته: خروجی مثال درس «console.error()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(66,
        "console.table()",
        "این درس به موضوع «console.table()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.table(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.table(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const users = [\n  { id: 1, name: 'Sara' },\n  { id: 2, name: 'Reza' }\n];\nconsole.table(users);\n// JavaScript lesson 66: console.table()",
        "خروجی نمونه:\nA table with id and name columns for two users\nنکته: خروجی مثال درس «console.table()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(67,
        "console.dir()",
        "این درس به موضوع «console.dir()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.dir(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.dir(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const element = { tag: 'div', className: 'card' };\nconsole.dir(element);\n// JavaScript lesson 67: console.dir()",
        "خروجی نمونه:\n{ tag: 'div', className: 'card' }\nنکته: خروجی مثال درس «console.dir()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(68,
        "console.group()",
        "این درس به موضوع «console.group()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.group(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.group(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.group('User details');\nconsole.log('Name: Sara');\nconsole.log('Role: Developer');\nconsole.groupEnd();\nconsole.log('Outside group');\n// JavaScript lesson 68: console.group()",
        "خروجی نمونه:\nUser details\n  Name: Sara\n  Role: Developer\nOutside group\nنکته: خروجی مثال درس «console.group()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(69,
        "console.time()",
        "این درس به موضوع «console.time()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.time(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.time(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.time('loop');\nlet sum = 0;\nfor (let i = 0; i < 100000; i++) sum += i;\nconsole.timeEnd('loop');\nconsole.log('Sum:', sum);\n// JavaScript lesson 69: console.time()",
        "خروجی نمونه:\nloop: 4.2ms (زمان دقیق به سیستم وابسته است)\nSum: 4999950000\nنکته: خروجی مثال درس «console.time()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(70,
        "console.count()",
        "این درس به موضوع «console.count()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.count(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.count(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const items = ['a', 'b', 'a', 'a'];\nitems.forEach(item => console.count(item));\nconsole.log('Done');\n// JavaScript lesson 70: console.count()",
        "خروجی نمونه:\na: 1\nb: 1\na: 2\na: 3\nDone\nنکته: خروجی مثال درس «console.count()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(71,
        "console.assert()",
        "این درس به موضوع «console.assert()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["console.assert(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "console.assert(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const count = 3;\nconsole.assert(count === 3, 'count must be 3');\nconsole.assert(count === 5, 'count is not 5');\n// JavaScript lesson 71: console.assert()",
        "خروجی نمونه:\nOnly the failed assertion is printed: count is not 5\nنکته: خروجی مثال درس «console.assert()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(72,
        "window.alert()",
        "این درس به موضوع «window.alert()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["window.alert(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "window.alert(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "window.alert('Welcome to our website!');\n// JavaScript lesson 72: window.alert()",
        "خروجی نمونه:\nAn alert dialog with the message is displayed\nنکته: خروجی مثال درس «window.alert()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(73,
        "window.confirm()",
        "این درس به موضوع «window.confirm()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["window.confirm(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "window.confirm(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const answer = window.confirm('Do you want to continue?');\nconsole.log('User confirmed:', answer);\n// JavaScript lesson 73: window.confirm()",
        "خروجی نمونه:\nA confirm dialog is shown\nUser confirmed: true\nنکته: خروجی مثال درس «window.confirm()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(74,
        "window.prompt()",
        "این درس به موضوع «window.prompt()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["window.prompt(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "window.prompt(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const name = window.prompt('What is your name?');\nconsole.log('Hello, ' + (name || 'guest'));\n// JavaScript lesson 74: window.prompt()",
        "خروجی نمونه:\nA prompt dialog is shown\nHello, Sara\nنکته: خروجی مثال درس «window.prompt()» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(75,
        "document.write()",
        "این درس به موضوع «document.write()» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["document.write(): نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "document.write(): فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "<h1>Document Write</h1>\n<script>\n  document.write('<p>Written by JavaScript</p>');\n</script>\n<!-- JavaScript lesson 75: document.write() -->",
        "خروجی نمونه:\nWritten by JavaScript\nنکته: document.write برای تولید محتوای اولیه استفاده می‌شود و بعد از بارگذاری صفحه توصیه نمی‌شود.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "html");

    add(76,
        "innerHTML",
        "این درس به موضوع «innerHTML» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["innerHTML: نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "innerHTML: فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const box = document.querySelector('#box');\nif (box) box.innerHTML = '<strong>Bold content</strong>';\n// JavaScript lesson 76: innerHTML",
        "خروجی نمونه:\nThe box contains bold text\nنکته: innerHTML برای محتوای HTML مطمئن است؛ برای ورودی کاربر از textContent استفاده کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(77,
        "textContent",
        "این درس به موضوع «textContent» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["textContent: نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "textContent: فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const box = document.querySelector('#box');\nif (box) box.textContent = 'Plain text is safe for user input';\n// JavaScript lesson 77: textContent",
        "خروجی نمونه:\nThe box displays plain text\nنکته: خروجی مثال درس «textContent» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(78,
        "innerText",
        "این درس به موضوع «innerText» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["innerText: نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "innerText: فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "const box = document.querySelector('#box');\nif (box) box.innerText = 'Visible text with layout awareness';\n// JavaScript lesson 78: innerText",
        "خروجی نمونه:\nThe rendered text is placed inside the element\nنکته: خروجی مثال درس «innerText» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(79,
        "Output in Browser Console",
        "این درس به موضوع «Output in Browser Console» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["Output in Browser Console: نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Output in Browser Console: فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.log('Open DevTools -> Console to see this output');\nconsole.log({ browser: navigator.userAgent, timestamp: Date.now() });\n// JavaScript lesson 79: Output in Browser Console",
        "خروجی نمونه:\nBrowser output is visible in DevTools Console\nنکته: خروجی مثال درس «Output in Browser Console» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

    add(80,
        "Output in Node.js Console",
        "این درس به موضوع «Output in Node.js Console» در بخش خروجی و تعامل می‌پردازد. روش‌های نمایش خروجی با console، پنجره‌های alert/confirm/prompt و تغییر محتوای صفحه را یاد می‌گیرید.",
        ["Output in Node.js Console: نوع خروجی یا تعامل موردنظر را در کنسول یا DOM امتحان کنید. در قالب مثال درس جاری تمرین می‌شود.", "Output in Node.js Console: فرق نمایش متن به کاربر و چاپ برای توسعه‌دهنده را تشخیص دهید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک پیام را یک‌بار با console و یک‌بار در صفحه نمایش دهید."],
        "console.log(process.version);\nconsole.log('Node.js console writes to stdout');\nconsole.error('Errors are written to stderr');\n// JavaScript lesson 80: Output in Node.js Console",
        "خروجی نمونه:\nv26.15.0\nNode.js console writes to stdout\nErrors are written to stderr\nنکته: خروجی مثال درس «Output in Node.js Console» را با مفهوم آن مقایسه کنید.",
        "برای اشکال‌زدایی از console استفاده کنید و برای کاربر از رابط DOM استفاده کنید.",
        "javascript");

})();
