(function () {
    const add = jsGroup("42. JavaScript Security");

    add(1445,
        "JavaScript Security Fundamentals",
        "این درس به موضوع «JavaScript Security Fundamentals» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["JavaScript Security Fundamentals: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "JavaScript Security Fundamentals: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const risk = {\n  input: 'Never trust user input',\n  output: 'Encode on output',\n  secrets: 'Never hardcode keys in client code'\n};\nconsole.log(risk.input);\nconsole.log(risk.output);\nconsole.log(risk.secrets);\n// JavaScript lesson 1445: JavaScript Security Fundamentals",
        "خروجی نمونه:\nNever trust user input\nEncode on output\nNever hardcode keys in client code\nنکته: خروجی مثال درس «JavaScript Security Fundamentals» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1446,
        "Client-Side Security",
        "این درس به موضوع «Client-Side Security» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Client-Side Security: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Client-Side Security: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const user = { isAdmin: false };\n// Never rely on client-side checks for authorization\nconsole.log('UI hides admin button:', !user.isAdmin);\nconsole.log('Server must verify permissions for every request');\n// JavaScript lesson 1446: Client-Side Security",
        "خروجی نمونه:\nUI hides admin button: true\nServer must verify permissions for every request\nنکته: خروجی مثال درس «Client-Side Security» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1447,
        "Server-Side Security",
        "این درس به موضوع «Server-Side Security» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Server-Side Security: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Server-Side Security: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "function sanitizeQuery(input) {\n  return input.replace(/[^a-zA-Z0-9_ ]/g, '');\n}\nconsole.log(sanitizeQuery('name; DROP TABLE users'));\n// JavaScript lesson 1447: Server-Side Security",
        "خروجی نمونه:\nname DROP TABLE users\nنکته: ورودی را اعتبارسنجی و از پارامترهای آماده استفاده کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1448,
        "Same-Origin Policy",
        "این درس به موضوع «Same-Origin Policy» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Same-Origin Policy: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Same-Origin Policy: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const pageOrigin = 'https://app.example.com';\nconst apiOrigin = 'https://api.example.com';\nconsole.log('Same origin:', pageOrigin === apiOrigin);\nconsole.log('Browser blocks reading cross-origin responses without CORS');\n// JavaScript lesson 1448: Same-Origin Policy",
        "خروجی نمونه:\nSame origin: false\nBrowser blocks reading cross-origin responses without CORS\nنکته: خروجی مثال درس «Same-Origin Policy» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1449,
        "Cross-Origin Resource Sharing",
        "این درس به موضوع «Cross-Origin Resource Sharing» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Cross-Origin Resource Sharing: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Cross-Origin Resource Sharing: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const responseHeaders = {\n  'Access-Control-Allow-Origin': 'https://app.example.com',\n  'Access-Control-Allow-Methods': 'GET, POST'\n};\nconsole.log(responseHeaders['Access-Control-Allow-Origin']);\n// JavaScript lesson 1449: Cross-Origin Resource Sharing",
        "خروجی نمونه:\nhttps://app.example.com\nنکته: CORS سیاست سرور برای اجازه دسترسی مبدأهای مشخص است.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1450,
        "Cross-Site Scripting",
        "این درس به موضوع «Cross-Site Scripting» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Cross-Site Scripting: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Cross-Site Scripting: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const userInput = '<img src=x onerror=alert(1)>';\nconst el = document.querySelector('#out');\nel.textContent = userInput;\nconsole.log(el.innerHTML);\n// JavaScript lesson 1450: Cross-Site Scripting",
        "خروجی نمونه:\n&lt;img src=x onerror=alert(1)&gt;\nنکته: textContent ورودی را به‌صورت متن امن نمایش می‌دهد.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1451,
        "Reflected XSS",
        "این درس به موضوع «Reflected XSS» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Reflected XSS: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Reflected XSS: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const params = new URLSearchParams(location.search);\nconst query = params.get('q') || '';\nconst output = document.querySelector('#search-result');\noutput.textContent = query;\nconsole.log('Reflected input rendered safely as text');\n// JavaScript lesson 1451: Reflected XSS",
        "خروجی نمونه:\nReflected input rendered safely as text\nنکته: خروجی مثال درس «Reflected XSS» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1452,
        "Stored XSS",
        "این درس به موضوع «Stored XSS» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Stored XSS: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Stored XSS: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const storedComment = '<script>alert(\"xss\")<\\/script>';\nconst commentEl = document.createElement('p');\ncommentEl.textContent = storedComment;\ndocument.body.appendChild(commentEl);\nconsole.log('Stored text rendered safely');\n// JavaScript lesson 1452: Stored XSS",
        "خروجی نمونه:\nStored text rendered safely\nنکته: خروجی مثال درس «Stored XSS» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1453,
        "DOM-Based XSS",
        "این درس به موضوع «DOM-Based XSS» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["DOM-Based XSS: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "DOM-Based XSS: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const hash = '#<img src=x onerror=alert(1)>';\nconst el = document.querySelector('#output');\nel.textContent = hash.slice(1);\nconsole.log('Hash content treated as text');\n// JavaScript lesson 1453: DOM-Based XSS",
        "خروجی نمونه:\nHash content treated as text\nنکته: خروجی مثال درس «DOM-Based XSS» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1454,
        "Cross-Site Request Forgery",
        "این درس به موضوع «Cross-Site Request Forgery» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Cross-Site Request Forgery: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Cross-Site Request Forgery: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "function sendStateChange(token) {\n  if (!token) throw new Error('Missing CSRF token');\n  return { ok: true };\n}\nconsole.log(sendStateChange('csrf-token-123'));\ntry { sendStateChange(''); } catch (e) { console.log(e.message); }\n// JavaScript lesson 1454: Cross-Site Request Forgery",
        "خروجی نمونه:\n{ ok: true }\nMissing CSRF token\nنکته: خروجی مثال درس «Cross-Site Request Forgery» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1455,
        "Content Security Policy",
        "این درس به موضوع «Content Security Policy» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Content Security Policy: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Content Security Policy: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "<meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'self'; script-src 'self'\">\n<!-- JavaScript lesson 1455: Content Security Policy -->",
        "خروجی نمونه:\nOnly scripts from the same origin are allowed\nنکته: CSP با محدود کردن منابع مجاز، خطر XSS را کاهش می‌دهد.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "html");

    add(1456,
        "Secure DOM Manipulation",
        "این درس به موضوع «Secure DOM Manipulation» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Secure DOM Manipulation: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Secure DOM Manipulation: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const link = document.createElement('a');\nlink.textContent = 'Open profile';\nlink.href = '/profile/1';\nlink.rel = 'noopener noreferrer';\ndocument.body.appendChild(link);\n// JavaScript lesson 1456: Secure DOM Manipulation",
        "خروجی نمونه:\nA safe link is created\nنکته: خروجی مثال درس «Secure DOM Manipulation» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1457,
        "HTML Sanitization",
        "این درس به موضوع «HTML Sanitization» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["HTML Sanitization: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "HTML Sanitization: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "function escapeHtml(text) {\n  const div = document.createElement('div');\n  div.textContent = text;\n  return div.innerHTML;\n}\nconsole.log(escapeHtml('<b>Hello</b>'));\n// JavaScript lesson 1457: HTML Sanitization",
        "خروجی نمونه:\n&lt;b&gt;Hello&lt;/b&gt;\nنکته: خروجی مثال درس «HTML Sanitization» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1458,
        "Avoiding Unsafe innerHTML",
        "این درس به موضوع «Avoiding Unsafe innerHTML» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Avoiding Unsafe innerHTML: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Avoiding Unsafe innerHTML: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const userName = '<b>Sara</b>';\nconst el = document.querySelector('#user');\nel.textContent = userName;\nconsole.log(el.innerHTML);\n// JavaScript lesson 1458: Avoiding Unsafe innerHTML",
        "خروجی نمونه:\n&lt;b&gt;Sara&lt;/b&gt;\nنکته: خروجی مثال درس «Avoiding Unsafe innerHTML» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1459,
        "eval() Security Risks",
        "این درس به موضوع «eval() Security Risks» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["eval() Security Risks: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "eval() Security Risks: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "// Dangerous: eval(userInput)\nfunction safeEvaluate(expression) {\n  const allowed = { '1+1': 2, '2*3': 6 };\n  return allowed[expression] ?? 'blocked';\n}\nconsole.log(safeEvaluate('2*3'));\nconsole.log(safeEvaluate('alert(1)'));\n// JavaScript lesson 1459: eval() Security Risks",
        "خروجی نمونه:\n6\nblocked\nنکته: خروجی مثال درس «eval() Security Risks» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1460,
        "Prototype Pollution",
        "این درس به موضوع «Prototype Pollution» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Prototype Pollution: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Prototype Pollution: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const payload = JSON.parse('{\"__proto__\":{\"polluted\":true}}');\nconst safe = Object.assign(Object.create(null), payload);\nconsole.log(({}).polluted);\nconsole.log(safe.polluted);\n// JavaScript lesson 1460: Prototype Pollution",
        "خروجی نمونه:\nundefined\ntrue\nنکته: برای ادغام داده نامعتبر از کلیدهای __proto__ و constructor محافظت کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1461,
        "Dependency Security",
        "این درس به موضوع «Dependency Security» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Dependency Security: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Dependency Security: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "# Check project dependencies for known vulnerabilities\nnpm audit\n# Apply safe automatic fixes\nnpm audit fix\n# JavaScript lesson 1461: Dependency Security",
        "خروجی نمونه:\n0 vulnerabilities found\nنکته: خروجی مثال درس «Dependency Security» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "bash");

    add(1462,
        "npm Audit",
        "این درس به موضوع «npm Audit» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["npm Audit: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "npm Audit: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "npm audit --audit-level=high\nnpm audit fix\n# JavaScript lesson 1462: npm Audit",
        "خروجی نمونه:\nfound 0 vulnerabilities\nنکته: در CI با شکست خوردن audit نسخه‌های آسیب‌پذیر را مسدود کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "bash");

    add(1463,
        "Secure API Requests",
        "این درس به موضوع «Secure API Requests» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Secure API Requests: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Secure API Requests: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const response = await fetch('https://api.example.com/profile', {\n  credentials: 'include',\n  headers: { 'X-CSRF-Token': 'token' }\n});\nif (!response.ok) throw new Error('Request failed');\nconsole.log(response.status);\n// JavaScript lesson 1463: Secure API Requests",
        "خروجی نمونه:\n200\nنکته: خروجی مثال درس «Secure API Requests» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1464,
        "Token Storage Security",
        "این درس به موضوع «Token Storage Security» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Token Storage Security: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Token Storage Security: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "// Prefer HttpOnly, Secure cookies for session tokens\nconst tokenPolicy = {\n  storage: 'HttpOnly cookie',\n  clientReadable: false,\n  transport: 'HTTPS only'\n};\nconsole.log(tokenPolicy);\n// JavaScript lesson 1464: Token Storage Security",
        "خروجی نمونه:\n{ storage: 'HttpOnly cookie', clientReadable: false, transport: 'HTTPS only' }\nنکته: خروجی مثال درس «Token Storage Security» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1465,
        "Cookie Security",
        "این درس به موضوع «Cookie Security» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Cookie Security: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Cookie Security: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "document.cookie = 'pref=dark; Secure; SameSite=Strict; path=/';\nconsole.log(document.cookie);\n// JavaScript lesson 1465: Cookie Security",
        "خروجی نمونه:\npref=dark\nنکته: خروجی مثال درس «Cookie Security» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1466,
        "Web Crypto API",
        "این درس به موضوع «Web Crypto API» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Web Crypto API: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Web Crypto API: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const bytes = crypto.getRandomValues(new Uint8Array(8));\nconsole.log(bytes instanceof Uint8Array, bytes.length);\n// JavaScript lesson 1466: Web Crypto API",
        "خروجی نمونه:\ntrue 8\nنکته: خروجی مثال درس «Web Crypto API» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1467,
        "Cryptographic Random Values",
        "این درس به موضوع «Cryptographic Random Values» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Cryptographic Random Values: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Cryptographic Random Values: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const array = new Uint32Array(1);\ncrypto.getRandomValues(array);\nconsole.log(array[0] >= 0 && array[0] <= 0xffffffff);\n// JavaScript lesson 1467: Cryptographic Random Values",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Cryptographic Random Values» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1468,
        "Secure Random Number Generation",
        "این درس به موضوع «Secure Random Number Generation» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Secure Random Number Generation: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Secure Random Number Generation: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const array = new Uint32Array(1);\ncrypto.getRandomValues(array);\nconsole.log(array[0] >= 0 && array[0] <= 0xffffffff);\n// JavaScript lesson 1468: Secure Random Number Generation",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «Secure Random Number Generation» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1469,
        "SubtleCrypto",
        "این درس به موضوع «SubtleCrypto» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["SubtleCrypto: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "SubtleCrypto: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const data = new TextEncoder().encode('hello');\nconst hash = await crypto.subtle.digest('SHA-256', data);\nconsole.log(hash.byteLength);\n// JavaScript lesson 1469: SubtleCrypto",
        "خروجی نمونه:\n32\nنکته: خروجی مثال درس «SubtleCrypto» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1470,
        "Hashing",
        "این درس به موضوع «Hashing» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Hashing: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Hashing: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "async function sha256(text) {\n  const data = new TextEncoder().encode(text);\n  const digest = await crypto.subtle.digest('SHA-256', data);\n  return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');\n}\nconsole.log((await sha256('hello')).length);\n// JavaScript lesson 1470: Hashing",
        "خروجی نمونه:\n64\nنکته: خروجی مثال درس «Hashing» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1471,
        "Digital Signatures",
        "این درس به موضوع «Digital Signatures» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Digital Signatures: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Digital Signatures: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const keyPair = await crypto.subtle.generateKey(\n  { name: 'ECDSA', namedCurve: 'P-256' },\n  true,\n  ['sign', 'verify']\n);\nconsole.log(keyPair.publicKey.type);\n// JavaScript lesson 1471: Digital Signatures",
        "خروجی نمونه:\npublic\nنکته: خروجی مثال درس «Digital Signatures» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1472,
        "Encryption and Decryption",
        "این درس به موضوع «Encryption and Decryption» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Encryption and Decryption: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Encryption and Decryption: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const key = await crypto.subtle.generateKey(\n  { name: 'AES-GCM', length: 256 },\n  true,\n  ['encrypt', 'decrypt']\n);\nconst iv = crypto.getRandomValues(new Uint8Array(12));\nconst encoded = new TextEncoder().encode('secret');\nconst cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);\nconst plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);\nconsole.log(new TextDecoder().decode(plain));\n// JavaScript lesson 1472: Encryption and Decryption",
        "خروجی نمونه:\nsecret\nنکته: خروجی مثال درس «Encryption and Decryption» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

    add(1473,
        "Secure Coding Practices",
        "این درس به موضوع «Secure Coding Practices» در بخش امنیت می‌پردازد. امنیت سمت کلاینت و سرور، XSS، CSRF، CSP، sanitization، دور زدن eval، امنیت وابستگی‌ها و رمزنگاری وب را بررسی می‌کنید.",
        ["Secure Coding Practices: ریسک امنیتی موردنظر را در یک مثال آسیب‌پذیر نشان دهید و نسخه امن آن را بنویسید. در قالب مثال درس جاری تمرین می‌شود.", "Secure Coding Practices: هر ورودی کاربر را نامعتبر و هر خروجی را encode کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک متن کاربر را به‌صورت امن با textContent نمایش دهید."],
        "const practices = [\n  'Validate input on server',\n  'Use parameterized queries',\n  'Escape output',\n  'Keep dependencies updated'\n];\npractices.forEach(p => console.log('✓ ' + p));\n// JavaScript lesson 1473: Secure Coding Practices",
        "خروجی نمونه:\n✓ Validate input on server\n✓ Use parameterized queries\n✓ Escape output\n✓ Keep dependencies updated\nنکته: خروجی مثال درس «Secure Coding Practices» را با مفهوم آن مقایسه کنید.",
        "هیچ‌گاه ورودی نامعتبر را در innerHTML/eval قرار ندهید؛ اسرار و توکن‌ها را در کد سمت کلاینت نگه ندارید.",
        "javascript");

})();
