(function () {
    const add = jsGroup("32. JavaScript AJAX and HTTP Requests");

    add(1141,
        "Introduction to AJAX",
        "این درس به موضوع «Introduction to AJAX» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Introduction to AJAX: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to AJAX: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/time');\nxhr.onload = () => console.log(xhr.responseText);\nxhr.send();\n// JavaScript lesson 1141: Introduction to AJAX",
        "خروجی نمونه:\n{\"time\":\"12:00\"}\nنکته: خروجی مثال درس «Introduction to AJAX» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1142,
        "Asynchronous JavaScript and XML",
        "این درس به موضوع «Asynchronous JavaScript and XML» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Asynchronous JavaScript and XML: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Asynchronous JavaScript and XML: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/time');\nxhr.onload = () => console.log(xhr.responseText);\nxhr.send();\n// JavaScript lesson 1142: Asynchronous JavaScript and XML",
        "خروجی نمونه:\n{\"time\":\"12:00\"}\nنکته: خروجی مثال درس «Asynchronous JavaScript and XML» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1143,
        "XMLHttpRequest Object",
        "این درس به موضوع «XMLHttpRequest Object» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["XMLHttpRequest Object: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "XMLHttpRequest Object: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/users');\nxhr.setRequestHeader('Accept', 'application/json');\nxhr.onreadystatechange = () => {\n  if (xhr.readyState === 4 && xhr.status === 200) console.log(xhr.responseText);\n};\nxhr.send();\n// JavaScript lesson 1143: XMLHttpRequest Object",
        "خروجی نمونه:\n[{\"id\":1,\"name\":\"Sara\"}]\nنکته: خروجی مثال درس «XMLHttpRequest Object» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1144,
        "XMLHttpRequest Properties",
        "این درس به موضوع «XMLHttpRequest Properties» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["XMLHttpRequest Properties: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "XMLHttpRequest Properties: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/users');\nxhr.setRequestHeader('Accept', 'application/json');\nxhr.onreadystatechange = () => {\n  if (xhr.readyState === 4 && xhr.status === 200) console.log(xhr.responseText);\n};\nxhr.send();\n// JavaScript lesson 1144: XMLHttpRequest Properties",
        "خروجی نمونه:\n[{\"id\":1,\"name\":\"Sara\"}]\nنکته: خروجی مثال درس «XMLHttpRequest Properties» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1145,
        "XMLHttpRequest Methods",
        "این درس به موضوع «XMLHttpRequest Methods» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["XMLHttpRequest Methods: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "XMLHttpRequest Methods: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/users');\nxhr.setRequestHeader('Accept', 'application/json');\nxhr.onreadystatechange = () => {\n  if (xhr.readyState === 4 && xhr.status === 200) console.log(xhr.responseText);\n};\nxhr.send();\n// JavaScript lesson 1145: XMLHttpRequest Methods",
        "خروجی نمونه:\n[{\"id\":1,\"name\":\"Sara\"}]\nنکته: خروجی مثال درس «XMLHttpRequest Methods» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1146,
        "XMLHttpRequest Events",
        "این درس به موضوع «XMLHttpRequest Events» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["XMLHttpRequest Events: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "XMLHttpRequest Events: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const xhr = new XMLHttpRequest();\nxhr.open('GET', '/api/users');\nxhr.setRequestHeader('Accept', 'application/json');\nxhr.onreadystatechange = () => {\n  if (xhr.readyState === 4 && xhr.status === 200) console.log(xhr.responseText);\n};\nxhr.send();\n// JavaScript lesson 1146: XMLHttpRequest Events",
        "خروجی نمونه:\n[{\"id\":1,\"name\":\"Sara\"}]\nنکته: خروجی مثال درس «XMLHttpRequest Events» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1147,
        "HTTP Fundamentals",
        "این درس به موضوع «HTTP Fundamentals» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["HTTP Fundamentals: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Fundamentals: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const request = { method: 'GET', url: '/api/products', headers: { Accept: 'application/json' } };\nconsole.log(request.method, request.url);\n// JavaScript lesson 1147: HTTP Fundamentals",
        "خروجی نمونه:\nGET /api/products\nنکته: خروجی مثال درس «HTTP Fundamentals» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1148,
        "HTTP Request Methods",
        "این درس به موضوع «HTTP Request Methods» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["HTTP Request Methods: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Request Methods: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];\nmethods.forEach(method => console.log(method + ' request'));\n// JavaScript lesson 1148: HTTP Request Methods",
        "خروجی نمونه:\nGET request\nPOST request\nPUT request\nPATCH request\nDELETE request\nنکته: خروجی مثال درس «HTTP Request Methods» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1149,
        "GET Requests",
        "این درس به موضوع «GET Requests» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["GET Requests: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "GET Requests: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "async function getUsers() {\n  const response = await fetch('/api/users');\n  const users = await response.json();\n  console.log(users);\n}\n// JavaScript lesson 1149: GET Requests",
        "خروجی نمونه:\nUsers are loaded with GET\nنکته: خروجی مثال درس «GET Requests» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1150,
        "POST Requests",
        "این درس به موضوع «POST Requests» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["POST Requests: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "POST Requests: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "async function createUser(user) {\n  const response = await fetch('/api/users', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify(user)\n  });\n  console.log(response.status);\n}\n// JavaScript lesson 1150: POST Requests",
        "خروجی نمونه:\n201\nنکته: خروجی مثال درس «POST Requests» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1151,
        "PUT Requests",
        "این درس به موضوع «PUT Requests» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["PUT Requests: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "PUT Requests: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "await fetch('/api/users/1', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Ali' }) });\nconsole.log('Full replacement sent');\n// JavaScript lesson 1151: PUT Requests",
        "خروجی نمونه:\nFull replacement sent\nنکته: خروجی مثال درس «PUT Requests» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1152,
        "PATCH Requests",
        "این درس به موضوع «PATCH Requests» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["PATCH Requests: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "PATCH Requests: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "await fetch('/api/users/1', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ active: false }) });\nconsole.log('Partial update sent');\n// JavaScript lesson 1152: PATCH Requests",
        "خروجی نمونه:\nPartial update sent\nنکته: خروجی مثال درس «PATCH Requests» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1153,
        "DELETE Requests",
        "این درس به موضوع «DELETE Requests» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["DELETE Requests: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "DELETE Requests: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/users/1', { method: 'DELETE' });\nconsole.log(response.status);\n// JavaScript lesson 1153: DELETE Requests",
        "خروجی نمونه:\n204\nنکته: خروجی مثال درس «DELETE Requests» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1154,
        "HTTP Status Codes",
        "این درس به موضوع «HTTP Status Codes» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["HTTP Status Codes: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Status Codes: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const statuses = { 200: 'OK', 201: 'Created', 400: 'Bad Request', 401: 'Unauthorized', 404: 'Not Found', 500: 'Server Error' };\nconsole.log(statuses[404]);\n// JavaScript lesson 1154: HTTP Status Codes",
        "خروجی نمونه:\nNot Found\nنکته: خروجی مثال درس «HTTP Status Codes» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1155,
        "HTTP Headers",
        "این درس به موضوع «HTTP Headers» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["HTTP Headers: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Headers: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const headers = new Headers();\nheaders.set('Authorization', 'Bearer token');\nheaders.append('Accept', 'application/json');\nconsole.log(headers.get('Accept'));\nconst response = await fetch('/api', { headers });\nconsole.log(response.headers.get('content-type'));\n// JavaScript lesson 1155: HTTP Headers",
        "خروجی نمونه:\napplication/json\napplication/json\nنکته: خروجی مثال درس «HTTP Headers» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1156,
        "Request Headers",
        "این درس به موضوع «Request Headers» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Request Headers: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Request Headers: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const headers = new Headers();\nheaders.set('Authorization', 'Bearer token');\nheaders.append('Accept', 'application/json');\nconsole.log(headers.get('Accept'));\nconst response = await fetch('/api', { headers });\nconsole.log(response.headers.get('content-type'));\n// JavaScript lesson 1156: Request Headers",
        "خروجی نمونه:\napplication/json\napplication/json\nنکته: خروجی مثال درس «Request Headers» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1157,
        "Response Headers",
        "این درس به موضوع «Response Headers» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response Headers: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response Headers: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const headers = new Headers();\nheaders.set('Authorization', 'Bearer token');\nheaders.append('Accept', 'application/json');\nconsole.log(headers.get('Accept'));\nconst response = await fetch('/api', { headers });\nconsole.log(response.headers.get('content-type'));\n// JavaScript lesson 1157: Response Headers",
        "خروجی نمونه:\napplication/json\napplication/json\nنکته: خروجی مثال درس «Response Headers» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1158,
        "Request Body",
        "این درس به موضوع «Request Body» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Request Body: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Request Body: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const body = JSON.stringify({ name: 'Sara' });\nconst response = await fetch('/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });\nconst data = await response.json();\nconsole.log(data);\n// JavaScript lesson 1158: Request Body",
        "خروجی نمونه:\n{ id: 1, name: 'Sara' }\nنکته: خروجی مثال درس «Request Body» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1159,
        "Response Body",
        "این درس به موضوع «Response Body» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response Body: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response Body: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const body = JSON.stringify({ name: 'Sara' });\nconst response = await fetch('/api/users', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body });\nconst data = await response.json();\nconsole.log(data);\n// JavaScript lesson 1159: Response Body",
        "خروجی نمونه:\n{ id: 1, name: 'Sara' }\nنکته: خروجی مثال درس «Response Body» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1160,
        "Fetch API Fundamentals",
        "این درس به موضوع «Fetch API Fundamentals» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Fetch API Fundamentals: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fetch API Fundamentals: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('https://api.example.com/users');\nconsole.log(response.status, response.ok);\nconst data = await response.json();\nconsole.log(data);\n// JavaScript lesson 1160: Fetch API Fundamentals",
        "خروجی نمونه:\n200 true\nUsers array\nنکته: خروجی مثال درس «Fetch API Fundamentals» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1161,
        "fetch()",
        "این درس به موضوع «fetch()» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["fetch(): درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "fetch(): وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('https://api.example.com/users');\nconsole.log(response.status, response.ok);\nconst data = await response.json();\nconsole.log(data);\n// JavaScript lesson 1161: fetch()",
        "خروجی نمونه:\n200 true\nUsers array\nنکته: خروجی مثال درس «fetch()» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1162,
        "Request Object",
        "این درس به موضوع «Request Object» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Request Object: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Request Object: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const request = new Request('https://api.example.com/users', { method: 'GET', headers: { Accept: 'application/json' } });\nconsole.log(request.method, request.url);\n// JavaScript lesson 1162: Request Object",
        "خروجی نمونه:\nGET https://api.example.com/users\nنکته: خروجی مثال درس «Request Object» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1163,
        "Response Object",
        "این درس به موضوع «Response Object» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response Object: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response Object: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/data');\nconsole.log(response instanceof Response);\nconsole.log(response.status, response.ok);\n// JavaScript lesson 1163: Response Object",
        "خروجی نمونه:\ntrue\n200 true\nنکته: خروجی مثال درس «Response Object» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1164,
        "Response.json()",
        "این درس به موضوع «Response.json()» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response.json(): درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response.json(): وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/user');\nconst data = await response.json();\nconsole.log(data.name);\n// JavaScript lesson 1164: Response.json()",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «Response.json()» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1165,
        "Response.text()",
        "این درس به موضوع «Response.text()» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response.text(): درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response.text(): وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/readme');\nconst text = await response.text();\nconsole.log(text);\n// JavaScript lesson 1165: Response.text()",
        "خروجی نمونه:\nHello text response\nنکته: خروجی مثال درس «Response.text()» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1166,
        "Response.blob()",
        "این درس به موضوع «Response.blob()» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response.blob(): درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response.blob(): وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/images/photo.png');\nconst blob = await response.blob();\nconsole.log(blob.type, blob.size);\n// JavaScript lesson 1166: Response.blob()",
        "خروجی نمونه:\nimage/png 20480\nنکته: خروجی مثال درس «Response.blob()» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1167,
        "Response.arrayBuffer()",
        "این درس به موضوع «Response.arrayBuffer()» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response.arrayBuffer(): درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response.arrayBuffer(): وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/audio.bin');\nconst buffer = await response.arrayBuffer();\nconsole.log(buffer.byteLength);\n// JavaScript lesson 1167: Response.arrayBuffer()",
        "خروجی نمونه:\n1024\nنکته: خروجی مثال درس «Response.arrayBuffer()» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1168,
        "Response.formData()",
        "این درس به موضوع «Response.formData()» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Response.formData(): درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Response.formData(): وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/form');\nconst formData = await response.formData();\nconsole.log(formData.get('name'));\n// JavaScript lesson 1168: Response.formData()",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «Response.formData()» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1169,
        "Fetch Error Handling",
        "این درس به موضوع «Fetch Error Handling» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Fetch Error Handling: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fetch Error Handling: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "async function load() {\n  try {\n    const response = await fetch('/api/data');\n    if (!response.ok) throw new Error('HTTP ' + response.status);\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error('Request failed:', error.message);\n  }\n}\n// JavaScript lesson 1169: Fetch Error Handling",
        "خروجی نمونه:\nRequest failed: HTTP 500\nنکته: خروجی مثال درس «Fetch Error Handling» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1170,
        "Fetch Request Options",
        "این درس به موضوع «Fetch Request Options» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Fetch Request Options: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fetch Request Options: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/items', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ name: 'Book' }),\n  cache: 'no-store',\n  credentials: 'same-origin'\n});\nconsole.log(response.status);\n// JavaScript lesson 1170: Fetch Request Options",
        "خروجی نمونه:\n201\nنکته: خروجی مثال درس «Fetch Request Options» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1171,
        "Fetch Headers",
        "این درس به موضوع «Fetch Headers» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Fetch Headers: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fetch Headers: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/data', { headers: { 'X-Request-Id': '123', Authorization: 'Bearer abc' } });\nconsole.log(response.headers.get('content-type'));\n// JavaScript lesson 1171: Fetch Headers",
        "خروجی نمونه:\napplication/json\nنکته: خروجی مثال درس «Fetch Headers» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1172,
        "Fetch Credentials",
        "این درس به موضوع «Fetch Credentials» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Fetch Credentials: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Fetch Credentials: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/api/profile', { credentials: 'include' });\nconsole.log(response.status);\n// JavaScript lesson 1172: Fetch Credentials",
        "خروجی نمونه:\n200\nنکته: خروجی مثال درس «Fetch Credentials» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1173,
        "CORS",
        "این درس به موضوع «CORS» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["CORS: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "CORS: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('https://api.example.com/data', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  credentials: 'include'\n});\nconsole.log(response.headers.get('access-control-allow-origin'));\n// JavaScript lesson 1173: CORS",
        "خروجی نمونه:\nhttps://yourapp.com\nنکته: CORS را سرور با هدرهای Access-Control-Allow-* کنترل می‌کند.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1174,
        "Preflight Requests",
        "این درس به موضوع «Preflight Requests» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Preflight Requests: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Preflight Requests: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('https://api.example.com/data', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  credentials: 'include'\n});\nconsole.log(response.headers.get('access-control-allow-origin'));\n// JavaScript lesson 1174: Preflight Requests",
        "خروجی نمونه:\nhttps://yourapp.com\nنکته: CORS را سرور با هدرهای Access-Control-Allow-* کنترل می‌کند.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1175,
        "Same-Origin Policy",
        "این درس به موضوع «Same-Origin Policy» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Same-Origin Policy: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Same-Origin Policy: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('https://api.example.com/data', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  credentials: 'include'\n});\nconsole.log(response.headers.get('access-control-allow-origin'));\n// JavaScript lesson 1175: Same-Origin Policy",
        "خروجی نمونه:\nhttps://yourapp.com\nنکته: CORS را سرور با هدرهای Access-Control-Allow-* کنترل می‌کند.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1176,
        "Cross-Origin Requests",
        "این درس به موضوع «Cross-Origin Requests» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Cross-Origin Requests: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Cross-Origin Requests: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('https://api.example.com/data', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  credentials: 'include'\n});\nconsole.log(response.headers.get('access-control-allow-origin'));\n// JavaScript lesson 1176: Cross-Origin Requests",
        "خروجی نمونه:\nhttps://yourapp.com\nنکته: CORS را سرور با هدرهای Access-Control-Allow-* کنترل می‌کند.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1177,
        "Request Cancellation",
        "این درس به موضوع «Request Cancellation» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Request Cancellation: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Request Cancellation: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const controller = new AbortController();\nconst id = setTimeout(() => controller.abort(), 100);\ntry {\n  await fetch('/api/slow', { signal: controller.signal });\n} catch (error) {\n  console.log(error.name);\n} finally {\n  clearTimeout(id);\n}\n// JavaScript lesson 1177: Request Cancellation",
        "خروجی نمونه:\nAbortError\nنکته: خروجی مثال درس «Request Cancellation» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1178,
        "AbortController with Fetch",
        "این درس به موضوع «AbortController with Fetch» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["AbortController with Fetch: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "AbortController with Fetch: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const controller = new AbortController();\nconst id = setTimeout(() => controller.abort(), 100);\ntry {\n  await fetch('/api/slow', { signal: controller.signal });\n} catch (error) {\n  console.log(error.name);\n} finally {\n  clearTimeout(id);\n}\n// JavaScript lesson 1178: AbortController with Fetch",
        "خروجی نمونه:\nAbortError\nنکته: خروجی مثال درس «AbortController with Fetch» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1179,
        "Uploading Files",
        "این درس به موضوع «Uploading Files» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Uploading Files: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Uploading Files: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const formData = new FormData();\nformData.append('file', fileInput.files[0]);\nconst response = await fetch('/api/upload', { method: 'POST', body: formData });\nconsole.log(response.status);\n// JavaScript lesson 1179: Uploading Files",
        "خروجی نمونه:\n201\nنکته: خروجی مثال درس «Uploading Files» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1180,
        "Downloading Files",
        "این درس به موضوع «Downloading Files» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Downloading Files: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Downloading Files: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const response = await fetch('/files/report.pdf');\nconst blob = await response.blob();\nconst url = URL.createObjectURL(blob);\nconst link = document.createElement('a');\nlink.href = url;\nlink.download = 'report.pdf';\nlink.click();\nURL.revokeObjectURL(url);\n// JavaScript lesson 1180: Downloading Files",
        "خروجی نمونه:\nFile download starts\nنکته: خروجی مثال درس «Downloading Files» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1181,
        "REST API Integration",
        "این درس به موضوع «REST API Integration» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["REST API Integration: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "REST API Integration: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "class ApiClient {\n  constructor(baseUrl) { this.baseUrl = baseUrl; }\n  async get(path) {\n    const response = await fetch(this.baseUrl + path);\n    if (!response.ok) throw new Error('HTTP ' + response.status);\n    return response.json();\n  }\n}\nconst api = new ApiClient('/api');\nconsole.log(typeof api.get);\n// JavaScript lesson 1181: REST API Integration",
        "خروجی نمونه:\nfunction\nنکته: خروجی مثال درس «REST API Integration» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1182,
        "API Authentication",
        "این درس به موضوع «API Authentication» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["API Authentication: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "API Authentication: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const token = 'demo-token';\nconst response = await fetch('/api/profile', {\n  headers: { Authorization: 'Bearer ' + token },\n  cache: 'no-cache'\n});\nconsole.log(response.ok);\n// JavaScript lesson 1182: API Authentication",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «API Authentication» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1183,
        "API Tokens",
        "این درس به موضوع «API Tokens» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["API Tokens: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "API Tokens: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const token = 'demo-token';\nconst response = await fetch('/api/profile', {\n  headers: { Authorization: 'Bearer ' + token },\n  cache: 'no-cache'\n});\nconsole.log(response.ok);\n// JavaScript lesson 1183: API Tokens",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «API Tokens» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1184,
        "Rate Limiting",
        "این درس به موضوع «Rate Limiting» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Rate Limiting: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Rate Limiting: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const delay = ms => new Promise(r => setTimeout(r, ms));\nasync function requestWithRetry(url) {\n  const response = await fetch(url);\n  if (response.status === 429) {\n    console.log('Rate limited; retry later');\n  }\n  return response;\n}\n// JavaScript lesson 1184: Rate Limiting",
        "خروجی نمونه:\nRate limited; retry later\nنکته: خروجی مثال درس «Rate Limiting» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1185,
        "Retry Strategies",
        "این درس به موضوع «Retry Strategies» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Retry Strategies: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Retry Strategies: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "async function retry(fn, attempts = 3) {\n  for (let i = 1; i <= attempts; i++) {\n    try { return await fn(); }\n    catch (error) {\n      if (i === attempts) throw error;\n      console.log('Retry', i);\n    }\n  }\n}\nawait retry(async () => { throw new Error('temporary'); }, 2).catch(e => console.log(e.message));\n// JavaScript lesson 1185: Retry Strategies",
        "خروجی نمونه:\nRetry 1\ntemporary\nنکته: خروجی مثال درس «Retry Strategies» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1186,
        "Request Interceptors Concepts",
        "این درس به موضوع «Request Interceptors Concepts» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Request Interceptors Concepts: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Request Interceptors Concepts: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const client = {\n  interceptors: [],\n  async request(url) {\n    const options = this.interceptors.reduce((opts, fn) => fn(opts), { url, headers: {} });\n    console.log(options);\n  }\n};\nclient.interceptors.push(opts => ({ ...opts, headers: { ...opts.headers, 'X-Trace': '1' } }));\nawait client.request('/api');\n// JavaScript lesson 1186: Request Interceptors Concepts",
        "خروجی نمونه:\n{ url: '/api', headers: { 'X-Trace': '1' } }\nنکته: خروجی مثال درس «Request Interceptors Concepts» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1187,
        "HTTP Caching",
        "این درس به موضوع «HTTP Caching» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["HTTP Caching: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "HTTP Caching: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "const token = 'demo-token';\nconst response = await fetch('/api/profile', {\n  headers: { Authorization: 'Bearer ' + token },\n  cache: 'no-cache'\n});\nconsole.log(response.ok);\n// JavaScript lesson 1187: HTTP Caching",
        "خروجی نمونه:\ntrue\nنکته: خروجی مثال درس «HTTP Caching» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

    add(1188,
        "Network Error Handling",
        "این درس به موضوع «Network Error Handling» در بخش AJAX و درخواست HTTP می‌پردازد. XMLHttpRequest، Fetch API، متدهای HTTP، هدرها، CORS، لغو درخواست، بارگذاری فایل و الگوهای خطا را یاد می‌گیرید.",
        ["Network Error Handling: درخواست HTTP موردنظر را با fetch و مدیریت خطا پیاده کنید. در قالب مثال درس جاری تمرین می‌شود.", "Network Error Handling: وضعیت response.ok را بررسی کنید و CORS و کش را در نظر بگیرید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک درخواست GET و POST با هدر JSON بنویسید و پاسخ را بخوانید."],
        "async function load() {\n  try {\n    const response = await fetch('/api/data');\n    if (!response.ok) throw new Error('HTTP ' + response.status);\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error('Request failed:', error.message);\n  }\n}\n// JavaScript lesson 1188: Network Error Handling",
        "خروجی نمونه:\nRequest failed: HTTP 500\nنکته: خروجی مثال درس «Network Error Handling» را با مفهوم آن مقایسه کنید.",
        "برای timeout و لغو از AbortController و برای تلاش مجدد از backoff محدود استفاده کنید.",
        "javascript");

})();
