(function () {
    const add = pythonGroup("45. Python HTTP and API Development");

    add(1321,
        "Introduction to HTTP",
        "در این درس موضوع «Introduction to HTTP» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to HTTP: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Introduction to HTTP: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1322,
        "HTTP Fundamentals",
        "در این درس موضوع «HTTP Fundamentals» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTTP Fundamentals: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "HTTP Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1323,
        "HTTP Request Methods",
        "در این درس موضوع «HTTP Request Methods» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTTP Request Methods: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "HTTP Request Methods: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1324,
        "GET Requests",
        "در این درس موضوع «GET Requests» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["GET Requests: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "GET Requests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1325,
        "POST Requests",
        "در این درس موضوع «POST Requests» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["POST Requests: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "POST Requests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1326,
        "PUT Requests",
        "در این درس موضوع «PUT Requests» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PUT Requests: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "PUT Requests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1327,
        "PATCH Requests",
        "در این درس موضوع «PATCH Requests» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["PATCH Requests: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "PATCH Requests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1328,
        "DELETE Requests",
        "در این درس موضوع «DELETE Requests» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["DELETE Requests: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "DELETE Requests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1329,
        "HTTP Status Codes",
        "در این درس موضوع «HTTP Status Codes» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTTP Status Codes: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "HTTP Status Codes: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1330,
        "HTTP Headers",
        "در این درس موضوع «HTTP Headers» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTTP Headers: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "HTTP Headers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import urllib.request\n\nrequest = urllib.request.Request(\"https://httpbin.org/get\", headers={\"User-Agent\": \"PythonLesson/1.0\"})\nwith urllib.request.urlopen(request, timeout=5) as response:\n    print(response.status)\n    print(response.headers.get(\"Content-Type\"))",
        "خروجی نمونه:\n200\napplication/json",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1331,
        "Request Headers",
        "در این درس موضوع «Request Headers» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Request Headers: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Request Headers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "request_headers = {\"Accept\": \"application/json\", \"Authorization\": \"Bearer token\"}\nresponse_headers = {\"Content-Type\": \"application/json\"}\nbody = '{\"message\": \"hello\"}'\nprint(request_headers[\"Accept\"], response_headers[\"Content-Type\"], body)",
        "خروجی نمونه:\napplication/json application/json {\"message\": \"hello\"}",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1332,
        "Response Headers",
        "در این درس موضوع «Response Headers» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Response Headers: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Response Headers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "request_headers = {\"Accept\": \"application/json\", \"Authorization\": \"Bearer token\"}\nresponse_headers = {\"Content-Type\": \"application/json\"}\nbody = '{\"message\": \"hello\"}'\nprint(request_headers[\"Accept\"], response_headers[\"Content-Type\"], body)",
        "خروجی نمونه:\napplication/json application/json {\"message\": \"hello\"}",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1333,
        "HTTP Body",
        "در این درس موضوع «HTTP Body» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTTP Body: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "HTTP Body: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "request_headers = {\"Accept\": \"application/json\", \"Authorization\": \"Bearer token\"}\nresponse_headers = {\"Content-Type\": \"application/json\"}\nbody = '{\"message\": \"hello\"}'\nprint(request_headers[\"Accept\"], response_headers[\"Content-Type\"], body)",
        "خروجی نمونه:\napplication/json application/json {\"message\": \"hello\"}",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1334,
        "URL Parsing",
        "در این درس موضوع «URL Parsing» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["URL Parsing: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "URL Parsing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import parse_qs, urlencode, urlparse\n\nurl = \"https://example.com/search?q=python&page=2\"\nparts = urlparse(url)\nprint(parts.scheme, parts.netloc, parts.path)\nprint(parse_qs(parts.query))\nprint(urlencode({\"q\": \"python\", \"page\": 3}))",
        "خروجی نمونه:\nhttps example.com /search\n{'q': ['python'], 'page': ['2']}\nq=python&page=3",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1335,
        "urllib Module",
        "در این درس موضوع «urllib Module» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["urllib Module: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "urllib Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import parse_qs, urlencode, urlparse\n\nurl = \"https://example.com/search?q=python&page=2\"\nparts = urlparse(url)\nprint(parts.scheme, parts.netloc, parts.path)\nprint(parse_qs(parts.query))\nprint(urlencode({\"q\": \"python\", \"page\": 3}))",
        "خروجی نمونه:\nhttps example.com /search\n{'q': ['python'], 'page': ['2']}\nq=python&page=3",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1336,
        "urllib.request",
        "در این درس موضوع «urllib.request» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["urllib.request: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "urllib.request: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.request import urlopen\n\nwith urlopen(\"https://example.com\", timeout=5) as response:\n    status = response.status\nprint(\"status:\", status)",
        "خروجی نمونه:\nstatus: 200",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1337,
        "urllib.parse",
        "در این درس موضوع «urllib.parse» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["urllib.parse: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "urllib.parse: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from urllib.parse import parse_qs, urlencode, urlparse\n\nurl = \"https://example.com/search?q=python&page=2\"\nparts = urlparse(url)\nprint(parts.scheme, parts.netloc, parts.path)\nprint(parse_qs(parts.query))\nprint(urlencode({\"q\": \"python\", \"page\": 3}))",
        "خروجی نمونه:\nhttps example.com /search\n{'q': ['python'], 'page': ['2']}\nq=python&page=3",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1338,
        "http.client",
        "در این درس موضوع «http.client» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["http.client: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "http.client: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import http.client\n\nconnection = http.client.HTTPSConnection(\"example.com\", timeout=5)\nconnection.request(\"GET\", \"/\")\nresponse = connection.getresponse()\nprint(response.status)\nconnection.close()",
        "خروجی نمونه:\n200",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1339,
        "http.server",
        "در این درس موضوع «http.server» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["http.server: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "http.server: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m http.server 8000\n# Open http://localhost:8000 in a browser",
        "خروجی نمونه:\nServing HTTP on 0.0.0.0 port 8000 ...",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "bash");

    add(1340,
        "HTTP Client Development",
        "در این درس موضوع «HTTP Client Development» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["HTTP Client Development: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "HTTP Client Development: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import requests\n\nresponse = requests.get(\"https://httpbin.org/get\", timeout=5)\nprint(response.status_code)\nprint(response.json()[\"url\"])",
        "خروجی نمونه:\n200\nhttps://httpbin.org/get",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1341,
        "Requests Library",
        "در این درس موضوع «Requests Library» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Requests Library: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Requests Library: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import requests\n\nresponse = requests.get(\"https://httpbin.org/get\", timeout=5)\nprint(response.status_code)\nprint(response.json()[\"url\"])",
        "خروجی نمونه:\n200\nhttps://httpbin.org/get",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1342,
        "Sending HTTP Requests",
        "در این درس موضوع «Sending HTTP Requests» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sending HTTP Requests: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Sending HTTP Requests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import requests\n\nresponse = requests.get(\"https://httpbin.org/get\", timeout=5)\nprint(response.status_code)\nprint(response.json()[\"url\"])",
        "خروجی نمونه:\n200\nhttps://httpbin.org/get",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1343,
        "Query Parameters",
        "در این درس موضوع «Query Parameters» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Query Parameters: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Query Parameters: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import requests\n\nresponse = requests.get(\"https://httpbin.org/get\", params={\"q\": \"python\", \"page\": 2}, timeout=5)\nprint(response.url)",
        "خروجی نمونه:\nhttps://httpbin.org/get?q=python&page=2",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1344,
        "Form Data",
        "در این درس موضوع «Form Data» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Form Data: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Form Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import requests\n\nresponse = requests.post(\"https://httpbin.org/post\", data={\"name\": \"Sara\"}, timeout=5)\nprint(response.json()[\"form\"])",
        "خروجی نمونه:\n{'name': 'Sara'}",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1345,
        "JSON Requests",
        "در این درس موضوع «JSON Requests» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["JSON Requests: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "JSON Requests: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import requests\n\nresponse = requests.post(\"https://httpbin.org/post\", json={\"name\": \"Sara\", \"score\": 18}, timeout=5)\nprint(response.json()[\"json\"])",
        "خروجی نمونه:\n{'name': 'Sara', 'score': 18}",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1346,
        "Response Handling",
        "در این درس موضوع «Response Handling» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Response Handling: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "Response Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import requests\n\nresponse = requests.get(\"https://example.com\", timeout=5)\nresponse.raise_for_status()\nprint(response.status_code, len(response.text) > 0)\nprint(response.headers[\"Content-Type\"])",
        "خروجی نمونه:\n200 True\ntext/html; charset=UTF-8",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1347,
        "API Authentication",
        "در این درس موضوع «API Authentication» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Authentication: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "API Authentication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport requests\n\ntoken = os.environ.get(\"API_TOKEN\", \"demo-token\")\nheaders = {\"Authorization\": f\"Bearer {token}\"}\nresponse = requests.get(\"https://httpbin.org/bearer\", headers=headers, timeout=5)\nprint(response.status_code)",
        "خروجی نمونه:\n200",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1348,
        "API Tokens",
        "در این درس موضوع «API Tokens» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Tokens: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "API Tokens: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\nimport requests\n\ntoken = os.environ.get(\"API_TOKEN\", \"demo-token\")\nheaders = {\"Authorization\": f\"Bearer {token}\"}\nresponse = requests.get(\"https://httpbin.org/bearer\", headers=headers, timeout=5)\nprint(response.status_code)",
        "خروجی نمونه:\n200",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1349,
        "API Rate Limiting",
        "در این درس موضوع «API Rate Limiting» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Rate Limiting: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "API Rate Limiting: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import time\nimport requests\n\ndef get_with_retry(url, retries=3):\n    for attempt in range(retries):\n        response = requests.get(url, timeout=5)\n        if response.status_code == 429:\n            time.sleep(2 ** attempt)\n            continue\n        response.raise_for_status()\n        return response\n    raise RuntimeError(\"rate limit exceeded\")\n\nprint(get_with_retry(\"https://example.com\").status_code)",
        "خروجی نمونه:\n200",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

    add(1350,
        "API Error Handling",
        "در این درس موضوع «API Error Handling» را در بخش «HTTP، کلاینت‌ها و مصرف API» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Error Handling: جایگاه و کاربرد این موضوع را در «HTTP، کلاینت‌ها و مصرف API» تشخیص دهید.", "API Error Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: HTTP، کلاینت‌ها و مصرف API را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import time\nimport requests\n\ndef get_with_retry(url, retries=3):\n    for attempt in range(retries):\n        response = requests.get(url, timeout=5)\n        if response.status_code == 429:\n            time.sleep(2 ** attempt)\n            continue\n        response.raise_for_status()\n        return response\n    raise RuntimeError(\"rate limit exceeded\")\n\nprint(get_with_retry(\"https://example.com\").status_code)",
        "خروجی نمونه:\n200",
        "کد وضعیت HTTP را بررسی کنید، تایم‌اوت و تلاش مجدد کنترل‌شده داشته باشید و توکن‌ها را در کد ذخیره نکنید.",
        "python");

})();
