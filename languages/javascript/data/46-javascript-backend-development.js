(function () {
    const add = jsGroup("46. JavaScript Backend Development");

    add(1580,
        "Backend Development Fundamentals",
        "این درس به موضوع «Backend Development Fundamentals» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Backend Development Fundamentals: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Backend Development Fundamentals: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const backend = {\n  language: 'JavaScript',\n  runtime: 'Node.js',\n  framework: 'Express',\n  database: 'PostgreSQL or MongoDB'\n};\nconsole.log(backend);\n// JavaScript lesson 1580: Backend Development Fundamentals",
        "خروجی نمونه:\n{ language: 'JavaScript', runtime: 'Node.js', framework: 'Express', database: 'PostgreSQL or MongoDB' }\nنکته: خروجی مثال درس «Backend Development Fundamentals» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1581,
        "Client-Server Architecture",
        "این درس به موضوع «Client-Server Architecture» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Client-Server Architecture: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Client-Server Architecture: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const exchange = { request: 'GET /api/users', response: { status: 200, body: [{ id: 1 }] } };\nconsole.log(exchange.request);\nconsole.log(exchange.response.status, exchange.response.body.length);\n// JavaScript lesson 1581: Client-Server Architecture",
        "خروجی نمونه:\nGET /api/users\n200 1\nنکته: خروجی مثال درس «Client-Server Architecture» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1582,
        "REST API Architecture",
        "این درس به موضوع «REST API Architecture» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["REST API Architecture: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "REST API Architecture: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const routes = [\n  { method: 'GET', path: '/api/users' },\n  { method: 'POST', path: '/api/users' },\n  { method: 'PUT', path: '/api/users/:id' },\n  { method: 'DELETE', path: '/api/users/:id' }\n];\nroutes.forEach(r => console.log(r.method, r.path));\n// JavaScript lesson 1582: REST API Architecture",
        "خروجی نمونه:\nGET /api/users\nPOST /api/users\nPUT /api/users/:id\nDELETE /api/users/:id\nنکته: خروجی مثال درس «REST API Architecture» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1583,
        "Express.js Introduction",
        "این درس به موضوع «Express.js Introduction» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Express.js Introduction: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Express.js Introduction: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const express = require('express');\nconst app = express();\napp.get('/', (req, res) => res.send('Hello Express'));\nconsole.log(typeof app.listen);\n// JavaScript lesson 1583: Express.js Introduction",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Express.js Introduction» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1584,
        "Express Application Setup",
        "این درس به موضوع «Express Application Setup» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Express Application Setup: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Express Application Setup: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const express = require('express');\nconst app = express();\napp.use(express.json());\napp.get('/health', (req, res) => res.json({ status: 'ok' }));\napp.listen(3000, () => console.log('Express on port 3000'));\n// JavaScript lesson 1584: Express Application Setup",
        "خروجی نمونه:\nExpress on port 3000\nنکته: خروجی مثال درس «Express Application Setup» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1585,
        "Express Routing",
        "این درس به موضوع «Express Routing» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Express Routing: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Express Routing: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const express = require('express');\nconst app = express();\napp.get('/books', (req, res) => res.json([{ id: 1, title: 'JS' }]));\napp.post('/books', (req, res) => res.status(201).json(req.body));\nconsole.log('Routes registered');\n// JavaScript lesson 1585: Express Routing",
        "خروجی نمونه:\nRoutes registered\nنکته: خروجی مثال درس «Express Routing» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1586,
        "Route Parameters",
        "این درس به موضوع «Route Parameters» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Route Parameters: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Route Parameters: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const express = require('express');\nconst app = express();\napp.get('/users/:id', (req, res) => {\n  const id = Number(req.params.id);\n  res.json({ id });\n});\nconsole.log('Route /users/:id ready');\n// JavaScript lesson 1586: Route Parameters",
        "خروجی نمونه:\nRoute /users/:id ready\nنکته: خروجی مثال درس «Route Parameters» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1587,
        "Query Parameters",
        "این درس به موضوع «Query Parameters» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Query Parameters: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Query Parameters: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const express = require('express');\nconst app = express();\napp.get('/search', (req, res) => {\n  const { q = '', page = '1' } = req.query;\n  res.json({ q, page: Number(page) });\n});\nconsole.log({ q: 'js', page: 2 });\n// JavaScript lesson 1587: Query Parameters",
        "خروجی نمونه:\n{ q: 'js', page: 2 }\nنکته: خروجی مثال درس «Query Parameters» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1588,
        "Middleware",
        "این درس به موضوع «Middleware» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Middleware: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Middleware: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function auth(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  next();\n}\nconsole.log(typeof auth);\n// JavaScript lesson 1588: Middleware",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Middleware» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1589,
        "Custom Middleware",
        "این درس به موضوع «Custom Middleware» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Custom Middleware: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Custom Middleware: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function auth(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  next();\n}\nconsole.log(typeof auth);\n// JavaScript lesson 1589: Custom Middleware",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Custom Middleware» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1590,
        "Request Handling",
        "این درس به موضوع «Request Handling» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Request Handling: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Request Handling: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const request = { method: 'POST', body: { name: 'Sara' }, headers: { 'content-type': 'application/json' } };\nconst { name } = request.body;\nconsole.log(request.method, name);\n// JavaScript lesson 1590: Request Handling",
        "خروجی نمونه:\nPOST Sara\nنکته: خروجی مثال درس «Request Handling» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1591,
        "Response Handling",
        "این درس به موضوع «Response Handling» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Response Handling: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response Handling: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function sendJson(res, status, data) {\n  return res.status(status).json(data);\n}\n// Express response flow\nconsole.log('200 OK -> { \"ok\": true }');\nconsole.log('404 Not Found -> { \"error\": \"Not found\" }');\n// JavaScript lesson 1591: Response Handling",
        "خروجی نمونه:\n200 OK -> { \"ok\": true }\n404 Not Found -> { \"error\": \"Not found\" }\nنکته: خروجی مثال درس «Response Handling» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1592,
        "Error Middleware",
        "این درس به موضوع «Error Middleware» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Error Middleware: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Error Middleware: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function auth(req, res, next) {\n  if (!req.headers.authorization) return res.status(401).json({ error: 'Unauthorized' });\n  next();\n}\nconsole.log(typeof auth);\n// JavaScript lesson 1592: Error Middleware",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «Error Middleware» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1593,
        "Authentication",
        "این درس به موضوع «Authentication» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Authentication: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Authentication: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function authenticate(email, password) {\n  return email === 'sara@example.com' && password === 'secret' ? { id: 1, email } : null;\n}\nconsole.log(authenticate('sara@example.com', 'secret'));\nconsole.log(authenticate('sara@example.com', 'wrong'));\n// JavaScript lesson 1593: Authentication",
        "خروجی نمونه:\n{ id: 1, email: 'sara@example.com' }\nnull\nنکته: خروجی مثال درس «Authentication» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1594,
        "Authorization",
        "این درس به موضوع «Authorization» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Authorization: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Authorization: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function requireRole(role) {\n  return user => user.roles.includes(role);\n}\nconst canEdit = requireRole('editor');\nconsole.log(canEdit({ roles: ['editor', 'user'] }));\nconsole.log(canEdit({ roles: ['user'] }));\n// JavaScript lesson 1594: Authorization",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی مثال درس «Authorization» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1595,
        "Session Management",
        "این درس به موضوع «Session Management» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Session Management: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Session Management: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const sessions = new Map();\nfunction createSession(userId) {\n  const id = 'sess_' + Math.random().toString(36).slice(2);\n  sessions.set(id, { userId, createdAt: Date.now() });\n  return id;\n}\nconst sid = createSession(1);\nconsole.log(sessions.get(sid).userId);\n// JavaScript lesson 1595: Session Management",
        "خروجی نمونه:\n1\nنکته: خروجی مثال درس «Session Management» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1596,
        "JWT Authentication",
        "این درس به موضوع «JWT Authentication» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["JWT Authentication: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "JWT Authentication: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function authenticate(email, password) {\n  return email === 'sara@example.com' && password === 'secret' ? { id: 1, email } : null;\n}\nconsole.log(authenticate('sara@example.com', 'secret'));\nconsole.log(authenticate('sara@example.com', 'wrong'));\n// JavaScript lesson 1596: JWT Authentication",
        "خروجی نمونه:\n{ id: 1, email: 'sara@example.com' }\nnull\nنکته: خروجی مثال درس «JWT Authentication» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1597,
        "Password Hashing",
        "این درس به موضوع «Password Hashing» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Password Hashing: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Password Hashing: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const crypto = require('node:crypto');\nconst salt = crypto.randomBytes(16).toString('hex');\nconst hash = crypto.scryptSync('password123', salt, 64).toString('hex');\nconsole.log(hash.length);\nconsole.log(crypto.scryptSync('password123', salt, 64).toString('hex') === hash);\n// JavaScript lesson 1597: Password Hashing",
        "خروجی نمونه:\n128\ntrue\nنکته: خروجی مثال درس «Password Hashing» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1598,
        "Database Integration",
        "این درس به موضوع «Database Integration» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Database Integration: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Database Integration: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const db = {\n  users: [{ id: 1, name: 'Sara' }],\n  async findUser(id) { return this.users.find(u => u.id === id) || null; }\n};\nconsole.log(await db.findUser(1));\n// JavaScript lesson 1598: Database Integration",
        "خروجی نمونه:\n{ id: 1, name: 'Sara' }\nنکته: خروجی مثال درس «Database Integration» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1599,
        "SQL Database Integration",
        "این درس به موضوع «SQL Database Integration» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["SQL Database Integration: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "SQL Database Integration: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const db = {\n  users: [{ id: 1, name: 'Sara' }],\n  async findUser(id) { return this.users.find(u => u.id === id) || null; }\n};\nconsole.log(await db.findUser(1));\n// JavaScript lesson 1599: SQL Database Integration",
        "خروجی نمونه:\n{ id: 1, name: 'Sara' }\nنکته: خروجی مثال درس «SQL Database Integration» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1600,
        "NoSQL Database Integration",
        "این درس به موضوع «NoSQL Database Integration» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["NoSQL Database Integration: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "NoSQL Database Integration: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const db = {\n  users: [{ id: 1, name: 'Sara' }],\n  async findUser(id) { return this.users.find(u => u.id === id) || null; }\n};\nconsole.log(await db.findUser(1));\n// JavaScript lesson 1600: NoSQL Database Integration",
        "خروجی نمونه:\n{ id: 1, name: 'Sara' }\nنکته: خروجی مثال درس «NoSQL Database Integration» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1601,
        "MongoDB with JavaScript",
        "این درس به موضوع «MongoDB with JavaScript» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["MongoDB with JavaScript: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "MongoDB with JavaScript: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const documents = [{ _id: 1, name: 'Sara' }];\nconst inserted = { _id: 2, name: 'Ali' };\ndocuments.push(inserted);\nconsole.log('Inserted:', inserted._id, 'Total:', documents.length);\n// JavaScript lesson 1601: MongoDB with JavaScript",
        "خروجی نمونه:\nInserted: 2 Total: 2\nنکته: خروجی مثال درس «MongoDB with JavaScript» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1602,
        "Mongoose",
        "این درس به موضوع «Mongoose» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Mongoose: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Mongoose: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const mongoose = require('mongoose');\nconst userSchema = {\n  name: { type: String, required: true },\n  email: { type: String, unique: true }\n};\nconsole.log(Object.keys(userSchema));\n// JavaScript lesson 1602: Mongoose",
        "خروجی نمونه:\n[ 'name', 'email' ]\nنکته: خروجی مثال درس «Mongoose» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1603,
        "Database CRUD Operations",
        "این درس به موضوع «Database CRUD Operations» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Database CRUD Operations: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Database CRUD Operations: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const store = new Map();\nfunction create(id, data) { store.set(id, data); return store.get(id); }\nfunction read(id) { return store.get(id); }\nfunction update(id, patch) { store.set(id, { ...read(id), ...patch }); return store.get(id); }\nfunction remove(id) { return store.delete(id); }\nconsole.log(create(1, { name: 'Sara' }));\nconsole.log(read(1));\nconsole.log(update(1, { name: 'Ali' }));\nconsole.log(remove(1), store.size);\n// JavaScript lesson 1603: Database CRUD Operations",
        "خروجی نمونه:\n{ name: 'Sara' }\n{ name: 'Sara' }\n{ name: 'Ali' }\ntrue 0\nنکته: خروجی مثال درس «Database CRUD Operations» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1604,
        "Input Validation",
        "این درس به موضوع «Input Validation» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Input Validation: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Input Validation: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "function validateUser(user) {\n  if (!user || typeof user.email !== 'string' || !user.email.includes('@')) {\n    return { valid: false, error: 'Invalid email' };\n  }\n  return { valid: true };\n}\nconsole.log(validateUser({ email: 'sara@example.com' }));\nconsole.log(validateUser({ email: 'bad' }));\n// JavaScript lesson 1604: Input Validation",
        "خروجی نمونه:\n{ valid: true }\n{ valid: false, error: 'Invalid email' }\nنکته: خروجی مثال درس «Input Validation» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1605,
        "API Error Handling",
        "این درس به موضوع «API Error Handling» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["API Error Handling: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "API Error Handling: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "class ApiError extends Error {\n  constructor(status, message) {\n    super(message);\n    this.status = status;\n  }\n}\nfunction sendError(res, error) {\n  const status = error.status || 500;\n  res.status(status).json({ error: error.message });\n}\nconsole.log(typeof sendError, typeof new ApiError(404, 'Not found').status);\n// JavaScript lesson 1605: API Error Handling",
        "خروجی نمونه:\nfunction number\nنکته: خروجی مثال درس «API Error Handling» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1606,
        "API Rate Limiting",
        "این درس به موضوع «API Rate Limiting» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["API Rate Limiting: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "API Rate Limiting: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const hits = new Map();\nfunction rateLimit(ip, limit = 3, windowMs = 60000) {\n  const now = Date.now();\n  const entry = hits.get(ip) || { count: 0, reset: now + windowMs };\n  if (now > entry.reset) { entry.count = 0; entry.reset = now + windowMs; }\n  entry.count++;\n  hits.set(ip, entry);\n  return entry.count <= limit;\n}\nconsole.log(rateLimit('127.0.0.1'), rateLimit('127.0.0.1'), rateLimit('127.0.0.1'), rateLimit('127.0.0.1'));\n// JavaScript lesson 1606: API Rate Limiting",
        "خروجی نمونه:\ntrue true true false\nنکته: خروجی مثال درس «API Rate Limiting» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1607,
        "WebSocket Backend",
        "این درس به موضوع «WebSocket Backend» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["WebSocket Backend: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "WebSocket Backend: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "// Structured like ws library usage\nconst clients = new Set();\nfunction onConnection(ws) {\n  clients.add(ws);\n  ws.send(JSON.stringify({ type: 'welcome' }));\n  console.log('Connected clients:', clients.size);\n}\nconsole.log(typeof onConnection);\n// JavaScript lesson 1607: WebSocket Backend",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «WebSocket Backend» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1608,
        "Real-Time Applications",
        "این درس به موضوع «Real-Time Applications» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Real-Time Applications: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Real-Time Applications: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const listeners = [];\nfunction subscribe(fn) { listeners.push(fn); }\nfunction publish(message) { listeners.forEach(fn => fn(message)); }\nsubscribe(msg => console.log('Client A got:', msg));\npublish({ text: 'Hello real-time' });\n// JavaScript lesson 1608: Real-Time Applications",
        "خروجی نمونه:\nClient A got: { text: 'Hello real-time' }\nنکته: خروجی مثال درس «Real-Time Applications» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1609,
        "Backend Testing",
        "این درس به موضوع «Backend Testing» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Backend Testing: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Backend Testing: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "const endpoints = ['GET /api/users', 'POST /api/users'];\nconst results = endpoints.map(route => ({ route, status: 200 }));\nconsole.log(results);\nconsole.log(results.every(r => r.status === 200));\n// JavaScript lesson 1609: Backend Testing",
        "خروجی نمونه:\n[ { route: 'GET /api/users', status: 200 }, { route: 'POST /api/users', status: 200 } ]\ntrue\nنکته: خروجی مثال درس «Backend Testing» را با مفهوم آن مقایسه کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "javascript");

    add(1610,
        "Backend Deployment",
        "این درس به موضوع «Backend Deployment» در بخش توسعه بک‌اند می‌پردازد. معماری کلاینت-سرور، REST، Express، مسیرها، middleware، احراز هویت، پایگاه داده و استقرار را بررسی می‌کنید.",
        ["Backend Deployment: مفهوم بک‌اند موردنظر را در یک مسیر یا سرویس Express نمونه پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Backend Deployment: اعتبارسنجی ورودی، مدیریت خطا و امنیت مسیرها را فراموش نکنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک endpoint ساده با اعتبارسنجی ورودی و پاسخ JSON بسازید."],
        "# Build and run the backend\nnpm ci --omit=dev\nNODE_ENV=production node src/server.js\n# Or deploy with a platform CLI\n# JavaScript lesson 1610: Backend Deployment",
        "خروجی نمونه:\nServer listening on port 3000\nنکته: متغیرهای محیطی و HTTPS را در محیط تولید تنظیم کنید.",
        "منطق کسب‌وکار را از لایه HTTP جدا کنید و رمز عبور و توکن را امن نگه دارید.",
        "bash");

})();
