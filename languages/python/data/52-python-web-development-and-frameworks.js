(function () {
    const add = pythonGroup("52. Python Web Development and Frameworks");

    add(1531,
        "Introduction to Web Development",
        "در این درس موضوع «Introduction to Web Development» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Web Development: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Introduction to Web Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import urlparse\n\nrequest = {\"method\": \"GET\", \"path\": \"/products\", \"query\": \"page=2\"}\nparsed = urlparse(request[\"path\"] + \"?\" + request[\"query\"])\nprint(\"client -> server:\", request[\"method\"], parsed.path)\nprint(\"server -> client:\", {\"status\": 200, \"content_type\": \"text/html\"})",
        "خروجی نمونه:\nclient -> server: GET /products\nserver -> client: {'status': 200, 'content_type': 'text/html'}",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1532,
        "Frontend and Backend",
        "در این درس موضوع «Frontend and Backend» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Frontend and Backend: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Frontend and Backend: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import urlparse\n\nrequest = {\"method\": \"GET\", \"path\": \"/products\", \"query\": \"page=2\"}\nparsed = urlparse(request[\"path\"] + \"?\" + request[\"query\"])\nprint(\"client -> server:\", request[\"method\"], parsed.path)\nprint(\"server -> client:\", {\"status\": 200, \"content_type\": \"text/html\"})",
        "خروجی نمونه:\nclient -> server: GET /products\nserver -> client: {'status': 200, 'content_type': 'text/html'}",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1533,
        "Client-Server Architecture",
        "در این درس موضوع «Client-Server Architecture» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Client-Server Architecture: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Client-Server Architecture: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import urlparse\n\nrequest = {\"method\": \"GET\", \"path\": \"/products\", \"query\": \"page=2\"}\nparsed = urlparse(request[\"path\"] + \"?\" + request[\"query\"])\nprint(\"client -> server:\", request[\"method\"], parsed.path)\nprint(\"server -> client:\", {\"status\": 200, \"content_type\": \"text/html\"})",
        "خروجی نمونه:\nclient -> server: GET /products\nserver -> client: {'status': 200, 'content_type': 'text/html'}",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1534,
        "Web Application Architecture",
        "در این درس موضوع «Web Application Architecture» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Web Application Architecture: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Web Application Architecture: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import urlparse\n\nrequest = {\"method\": \"GET\", \"path\": \"/products\", \"query\": \"page=2\"}\nparsed = urlparse(request[\"path\"] + \"?\" + request[\"query\"])\nprint(\"client -> server:\", request[\"method\"], parsed.path)\nprint(\"server -> client:\", {\"status\": 200, \"content_type\": \"text/html\"})",
        "خروجی نمونه:\nclient -> server: GET /products\nserver -> client: {'status': 200, 'content_type': 'text/html'}",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1535,
        "WSGI",
        "در این درس موضوع «WSGI» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["WSGI: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "WSGI: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def app(environ, start_response):\n    start_response(\"200 OK\", [(\"Content-Type\", \"text/plain\")])\n    return [b\"Hello WSGI\"]\nprint(\"WSGI applications are synchronous callables.\")",
        "خروجی نمونه:\nWSGI applications are synchronous callables.",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1536,
        "ASGI",
        "در این درس موضوع «ASGI» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["ASGI: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "ASGI: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "async def app(scope, receive, send):\n    if scope[\"type\"] == \"http\":\n        await send({\"type\": \"http.response.start\", \"status\": 200, \"headers\": []})\n        await send({\"type\": \"http.response.body\", \"body\": b\"Hello ASGI\"})\nprint(\"ASGI applications are async callables.\")",
        "خروجی نمونه:\nASGI applications are async callables.",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1537,
        "Web Servers",
        "در این درس موضوع «Web Servers» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Web Servers: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Web Servers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# Development server\nflask --app app run --debug\n# Production example\ngunicorn app:app --workers 4",
        "خروجی نمونه:\nServer started on port 8000",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "bash");

    add(1538,
        "Request-Response Cycle",
        "در این درس موضوع «Request-Response Cycle» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Request-Response Cycle: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Request-Response Cycle: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import urlparse\n\nrequest = {\"method\": \"GET\", \"path\": \"/products\", \"query\": \"page=2\"}\nparsed = urlparse(request[\"path\"] + \"?\" + request[\"query\"])\nprint(\"client -> server:\", request[\"method\"], parsed.path)\nprint(\"server -> client:\", {\"status\": 200, \"content_type\": \"text/html\"})",
        "خروجی نمونه:\nclient -> server: GET /products\nserver -> client: {'status': 200, 'content_type': 'text/html'}",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1539,
        "Routing",
        "در این درس موضوع «Routing» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Routing: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Routing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1540,
        "URL Parameters",
        "در این درس موضوع «URL Parameters» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["URL Parameters: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "URL Parameters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1541,
        "Query Parameters",
        "در این درس موضوع «Query Parameters» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Query Parameters: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Query Parameters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1542,
        "Request Handling",
        "در این درس موضوع «Request Handling» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Request Handling: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Request Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1543,
        "Response Handling",
        "در این درس موضوع «Response Handling» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Response Handling: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Response Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1544,
        "Templates",
        "در این درس موضوع «Templates» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Templates: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Templates: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# templates/profile.html\n# <h1>Hello {{ name }}</h1>\nname = \"Sara\"\nhtml = f\"<h1>Hello {name}</h1>\"\nprint(html)",
        "خروجی نمونه:\n<h1>Hello Sara</h1>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1545,
        "Template Rendering",
        "در این درس موضوع «Template Rendering» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Template Rendering: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Template Rendering: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# templates/profile.html\n# <h1>Hello {{ name }}</h1>\nname = \"Sara\"\nhtml = f\"<h1>Hello {name}</h1>\"\nprint(html)",
        "خروجی نمونه:\n<h1>Hello Sara</h1>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1546,
        "Static Files",
        "در این درس موضوع «Static Files» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Static Files: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Static Files: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# Flask serves files from the static/ directory automatically.\n# Django uses STATIC_URL and {% static 'app/style.css' %}.\nprint(\"static/style.css -> /static/style.css\")",
        "خروجی نمونه:\nstatic/style.css -> /static/style.css",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1547,
        "Forms",
        "در این درس موضوع «Forms» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Forms: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Forms: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.post(\"/contact\")\ndef contact():\n    name = (request.form.get(\"name\") or \"\").strip()\n    if not name:\n        return {\"error\": \"name is required\"}, 400\n    return {\"message\": f\"Thanks, {name}\"}\nprint(\"Form validation ready\")",
        "خروجی نمونه:\nForm validation ready",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1548,
        "Form Validation",
        "در این درس موضوع «Form Validation» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Form Validation: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Form Validation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.post(\"/contact\")\ndef contact():\n    name = (request.form.get(\"name\") or \"\").strip()\n    if not name:\n        return {\"error\": \"name is required\"}, 400\n    return {\"message\": f\"Thanks, {name}\"}\nprint(\"Form validation ready\")",
        "خروجی نمونه:\nForm validation ready",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1549,
        "Sessions",
        "در این درس موضوع «Sessions» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sessions: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Sessions: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, session\n\napp = Flask(__name__)\napp.secret_key = \"change-me\"\n\n@app.get(\"/login\")\ndef login():\n    session[\"user\"] = \"Sara\"\n    return \"logged in\"\nprint(\"Session middleware configured\")",
        "خروجی نمونه:\nSession middleware configured",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1550,
        "Cookies",
        "در این درس موضوع «Cookies» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Cookies: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Cookies: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\napp.secret_key = \"change-me\"\n\n@app.get(\"/theme\")\ndef theme():\n    return {\"theme\": request.cookies.get(\"theme\", \"light\")}\nprint(\"Cookie reading route ready\")",
        "خروجی نمونه:\nCookie reading route ready",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1551,
        "Flask Introduction",
        "در این درس موضوع «Flask Introduction» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flask Introduction: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Flask Introduction: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1552,
        "Flask Application Structure",
        "در این درس موضوع «Flask Application Structure» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flask Application Structure: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Flask Application Structure: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1553,
        "Flask Routing",
        "در این درس موضوع «Flask Routing» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flask Routing: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Flask Routing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Flask, request\n\napp = Flask(__name__)\n\n@app.get(\"/users/<int:user_id>\")\ndef user(user_id):\n    page = request.args.get(\"page\", \"1\")\n    return {\"user_id\": user_id, \"page\": page}\n\nprint(\"Flask route: /users/<int:user_id>\")",
        "خروجی نمونه:\nFlask route: /users/<int:user_id>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1554,
        "Flask Templates",
        "در این درس موضوع «Flask Templates» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flask Templates: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Flask Templates: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# templates/profile.html\n# <h1>Hello {{ name }}</h1>\nname = \"Sara\"\nhtml = f\"<h1>Hello {name}</h1>\"\nprint(html)",
        "خروجی نمونه:\n<h1>Hello Sara</h1>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1555,
        "Flask Blueprints",
        "در این درس موضوع «Flask Blueprints» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Flask Blueprints: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Flask Blueprints: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from flask import Blueprint, Flask\n\nusers = Blueprint(\"users\", __name__, url_prefix=\"/users\")\n\n@users.get(\"/\")\ndef list_users():\n    return {\"users\": [\"Sara\", \"Ali\"]}\n\napp = Flask(__name__)\napp.register_blueprint(users)\nprint(\"Blueprint registered at /users\")",
        "خروجی نمونه:\nBlueprint registered at /users",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1556,
        "Django Introduction",
        "در این درس موضوع «Django Introduction» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django Introduction: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Django Introduction: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# Django project layout:\n# project/\n#   manage.py\n#   project/settings.py\n#   blog/models.py\n#   blog/views.py\nprint(\"django-admin startproject project .\")\nprint(\"python manage.py startapp blog\")\nprint(\"python manage.py runserver\")",
        "خروجی نمونه:\ndjango-admin startproject project .\npython manage.py startapp blog\npython manage.py runserver",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1557,
        "Django Project Structure",
        "در این درس موضوع «Django Project Structure» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django Project Structure: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Django Project Structure: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# Django project layout:\n# project/\n#   manage.py\n#   project/settings.py\n#   blog/models.py\n#   blog/views.py\nprint(\"django-admin startproject project .\")\nprint(\"python manage.py startapp blog\")\nprint(\"python manage.py runserver\")",
        "خروجی نمونه:\ndjango-admin startproject project .\npython manage.py startapp blog\npython manage.py runserver",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1558,
        "Django Applications",
        "در این درس موضوع «Django Applications» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django Applications: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Django Applications: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# Django project layout:\n# project/\n#   manage.py\n#   project/settings.py\n#   blog/models.py\n#   blog/views.py\nprint(\"django-admin startproject project .\")\nprint(\"python manage.py startapp blog\")\nprint(\"python manage.py runserver\")",
        "خروجی نمونه:\ndjango-admin startproject project .\npython manage.py startapp blog\npython manage.py runserver",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1559,
        "Django Models and Views",
        "در این درس موضوع «Django Models and Views» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django Models and Views: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Django Models and Views: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# Django project layout:\n# project/\n#   manage.py\n#   project/settings.py\n#   blog/models.py\n#   blog/views.py\nprint(\"django-admin startproject project .\")\nprint(\"python manage.py startapp blog\")\nprint(\"python manage.py runserver\")",
        "خروجی نمونه:\ndjango-admin startproject project .\npython manage.py startapp blog\npython manage.py runserver",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

    add(1560,
        "Django Templates",
        "در این درس موضوع «Django Templates» را در بخش «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Django Templates: جایگاه و کاربرد این موضوع را در «Flask، Django، WSGI/ASGI و چرخهٔ درخواست» تشخیص دهید.", "Django Templates: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: Flask، Django، WSGI/ASGI و چرخهٔ درخواست را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "# templates/profile.html\n# <h1>Hello {{ name }}</h1>\nname = \"Sara\"\nhtml = f\"<h1>Hello {name}</h1>\"\nprint(html)",
        "خروجی نمونه:\n<h1>Hello Sara</h1>",
        "منطق برنامه را از لایهٔ نمایش جدا کنید و ورودی‌ها، نشست‌ها و قالب‌ها را امن مدیریت نمایید.",
        "python");

})();
