(function () {
    const add = pythonGroup("63. Python Security");

    add(1861,
        "Python Security Fundamentals",
        "در این درس موضوع «Python Security Fundamentals» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Security Fundamentals: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Python Security Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def is_valid_username(value):\n    return isinstance(value, str) and value.isalnum() and 3 <= len(value) <= 20\n\nprint(is_valid_username(\"sara_12\"))\nprint(is_valid_username(\"sara\"))\nprint(\"Never trust input and apply least privilege.\")",
        "خروجی نمونه:\nFalse\nTrue\nNever trust input and apply least privilege.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1862,
        "Secure Coding Practices",
        "در این درس موضوع «Secure Coding Practices» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Secure Coding Practices: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Secure Coding Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "def is_valid_username(value):\n    return isinstance(value, str) and value.isalnum() and 3 <= len(value) <= 20\n\nprint(is_valid_username(\"sara_12\"))\nprint(is_valid_username(\"sara\"))\nprint(\"Never trust input and apply least privilege.\")",
        "خروجی نمونه:\nFalse\nTrue\nNever trust input and apply least privilege.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1863,
        "Input Validation",
        "در این درس موضوع «Input Validation» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Input Validation: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Input Validation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import re\n\ndef parse_age(raw):\n    if not re.fullmatch(r\"\\d{1,3}\", raw):\n        raise ValueError(\"age must be digits\")\n    age = int(raw)\n    if not 1 <= age <= 120:\n        raise ValueError(\"age out of range\")\n    return age\n\nprint(parse_age(\"25\"))\ntry:\n    parse_age(\"25; DROP TABLE users\")\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n25\nage must be digits",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1864,
        "Input Sanitization",
        "در این درس موضوع «Input Sanitization» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Input Sanitization: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Input Sanitization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import re\n\ndef parse_age(raw):\n    if not re.fullmatch(r\"\\d{1,3}\", raw):\n        raise ValueError(\"age must be digits\")\n    age = int(raw)\n    if not 1 <= age <= 120:\n        raise ValueError(\"age out of range\")\n    return age\n\nprint(parse_age(\"25\"))\ntry:\n    parse_age(\"25; DROP TABLE users\")\nexcept ValueError as exc:\n    print(exc)",
        "خروجی نمونه:\n25\nage must be digits",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1865,
        "Output Encoding",
        "در این درس موضوع «Output Encoding» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Output Encoding: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Output Encoding: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import html\n\nuser_input = \"<script>alert('xss')</script>\"\nencoded = html.escape(user_input)\nprint(encoded)",
        "خروجی نمونه:\n&lt;script&gt;alert(&#x27;xss&#x27;)&lt;/script&gt;",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1866,
        "SQL Injection",
        "در این درس موضوع «SQL Injection» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SQL Injection: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "SQL Injection: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Sara\",))\n    untrusted = \"Sara' OR '1'='1\"\n    rows = connection.execute(\"SELECT * FROM users WHERE name = ?\", (untrusted,)).fetchall()\n    print(rows)",
        "خروجی نمونه:\n[]",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1867,
        "Parameterized SQL Queries",
        "در این درس موضوع «Parameterized SQL Queries» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Parameterized SQL Queries: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Parameterized SQL Queries: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import sqlite3\n\nwith sqlite3.connect(\":memory:\") as connection:\n    connection.execute(\"CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)\")\n    connection.execute(\"INSERT INTO users (name) VALUES (?)\", (\"Sara\",))\n    untrusted = \"Sara' OR '1'='1\"\n    rows = connection.execute(\"SELECT * FROM users WHERE name = ?\", (untrusted,)).fetchall()\n    print(rows)",
        "خروجی نمونه:\n[]",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1868,
        "Cross-Site Scripting",
        "در این درس موضوع «Cross-Site Scripting» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Cross-Site Scripting: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Cross-Site Scripting: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import html\n\ncomment = \"<img src=x onerror=alert(1)>\"\nsafe = html.escape(comment, quote=True)\nprint(f\"<p>{safe}</p>\")",
        "خروجی نمونه:\n<p>&lt;img src=x onerror=alert(1)&gt;</p>",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1869,
        "Cross-Site Request Forgery",
        "در این درس موضوع «Cross-Site Request Forgery» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Cross-Site Request Forgery: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Cross-Site Request Forgery: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import secrets\n\ntoken = secrets.token_urlsafe(24)\nsubmitted = token\nprint(len(token) >= 32, secrets.compare_digest(token, submitted))\nprint(\"Embed the token in forms and verify it before changing state.\")",
        "خروجی نمونه:\nTrue True\nEmbed the token in forms and verify it before changing state.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1870,
        "Command Injection",
        "در این درس موضوع «Command Injection» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Command Injection: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Command Injection: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import subprocess\nimport sys\n\nfilename = \"report.txt; rm -rf /\"\nresult = subprocess.run([sys.executable, \"-c\", \"import sys; print(sys.argv[1])\", filename], capture_output=True, text=True)\nprint(result.stdout.strip())\nprint(\"Never pass untrusted data through shell=True.\")",
        "خروجی نمونه:\nreport.txt; rm -rf /\nNever pass untrusted data through shell=True.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1871,
        "Path Traversal",
        "در این درس موضوع «Path Traversal» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Path Traversal: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Path Traversal: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "from pathlib import Path\n\nbase = Path(\"/srv/files\").resolve()\nrequested = (base / \"../../etc/passwd\").resolve()\nprint(requested.is_relative_to(base))\nsafe = (base / \"notes.txt\").resolve()\nprint(safe.is_relative_to(base))",
        "خروجی نمونه:\nFalse\nTrue",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1872,
        "Insecure Deserialization",
        "در این درس موضوع «Insecure Deserialization» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Insecure Deserialization: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Insecure Deserialization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = json.loads('{\"user\": \"Sara\", \"role\": \"reader\"}')\nprint(data)\nprint(\"Use JSON for external data; never unpickle untrusted input.\")",
        "خروجی نمونه:\n{'user': 'Sara', 'role': 'reader'}\nUse JSON for external data; never unpickle untrusted input.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1873,
        "Pickle Security Risks",
        "در این درس موضوع «Pickle Security Risks» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Pickle Security Risks: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Pickle Security Risks: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import json\n\ndata = json.loads('{\"user\": \"Sara\", \"role\": \"reader\"}')\nprint(data)\nprint(\"Use JSON for external data; never unpickle untrusted input.\")",
        "خروجی نمونه:\n{'user': 'Sara', 'role': 'reader'}\nUse JSON for external data; never unpickle untrusted input.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1874,
        "Secure File Handling",
        "در این درس موضوع «Secure File Handling» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Secure File Handling: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Secure File Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import tempfile\nfrom pathlib import Path\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = Path(folder) / \"private.txt\"\n    path.write_text(\"secret\", encoding=\"utf-8\")\n    print(path.exists())\n    path.unlink()\nprint(\"Use tempfiles, validate paths and restrict permissions.\")",
        "خروجی نمونه:\nTrue\nUse tempfiles, validate paths and restrict permissions.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1875,
        "Password Hashing",
        "در این درس موضوع «Password Hashing» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Password Hashing: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Password Hashing: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import hashlib\nimport os\n\npassword = b\"correct horse battery staple\"\nsalt = os.urandom(16)\ndigest = hashlib.pbkdf2_hmac(\"sha256\", password, salt, 600_000)\nprint(len(digest) == 32)\nprint(\"Store salt and cost with the hash, never the plain password.\")",
        "خروجی نمونه:\nTrue\nStore salt and cost with the hash, never the plain password.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1876,
        "Password Storage",
        "در این درس موضوع «Password Storage» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Password Storage: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Password Storage: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import hashlib\nimport os\n\npassword = b\"correct horse battery staple\"\nsalt = os.urandom(16)\ndigest = hashlib.pbkdf2_hmac(\"sha256\", password, salt, 600_000)\nprint(len(digest) == 32)\nprint(\"Store salt and cost with the hash, never the plain password.\")",
        "خروجی نمونه:\nTrue\nStore salt and cost with the hash, never the plain password.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1877,
        "hashlib",
        "در این درس موضوع «hashlib» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["hashlib: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "hashlib: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import hashlib\nimport os\n\npassword = b\"correct horse battery staple\"\nsalt = os.urandom(16)\ndigest = hashlib.pbkdf2_hmac(\"sha256\", password, salt, 600_000)\nprint(len(digest) == 32)\nprint(\"Store salt and cost with the hash, never the plain password.\")",
        "خروجی نمونه:\nTrue\nStore salt and cost with the hash, never the plain password.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1878,
        "hmac",
        "در این درس موضوع «hmac» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["hmac: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "hmac: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import hashlib\nimport hmac\n\nkey = b\"secret-key\"\nmessage = b\"important message\"\nsignature = hmac.new(key, message, hashlib.sha256).hexdigest()\nexpected = hmac.new(key, message, hashlib.sha256).hexdigest()\nprint(hmac.compare_digest(signature, expected))",
        "خروجی نمونه:\nTrue",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1879,
        "secrets Module",
        "در این درس موضوع «secrets Module» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["secrets Module: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "secrets Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import secrets\n\ntoken = secrets.token_hex(16)\npassword = secrets.token_urlsafe(24)\nprint(len(token), len(password) >= 24)\nprint(secrets.randbelow(10) < 10)",
        "خروجی نمونه:\n32 True\nTrue",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1880,
        "Cryptographically Secure Randomness",
        "در این درس موضوع «Cryptographically Secure Randomness» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Cryptographically Secure Randomness: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Cryptographically Secure Randomness: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import secrets\n\ntoken = secrets.token_hex(16)\npassword = secrets.token_urlsafe(24)\nprint(len(token), len(password) >= 24)\nprint(secrets.randbelow(10) < 10)",
        "خروجی نمونه:\n32 True\nTrue",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1881,
        "TLS and HTTPS",
        "در این درس موضوع «TLS and HTTPS» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TLS and HTTPS: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "TLS and HTTPS: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import ssl\n\ncontext = ssl.create_default_context()\nprint(context.check_hostname)\nprint(context.verify_mode == ssl.CERT_REQUIRED)\nprint(\"Never disable certificate verification in production.\")",
        "خروجی نمونه:\nTrue\nTrue\nNever disable certificate verification in production.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1882,
        "SSL Module",
        "در این درس موضوع «SSL Module» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["SSL Module: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "SSL Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import ssl\n\ncontext = ssl.create_default_context()\nprint(context.check_hostname)\nprint(context.verify_mode == ssl.CERT_REQUIRED)\nprint(\"Never disable certificate verification in production.\")",
        "خروجی نمونه:\nTrue\nTrue\nNever disable certificate verification in production.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1883,
        "Certificate Validation",
        "در این درس موضوع «Certificate Validation» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Certificate Validation: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Certificate Validation: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import ssl\n\ncontext = ssl.create_default_context()\nprint(context.check_hostname)\nprint(context.verify_mode == ssl.CERT_REQUIRED)\nprint(\"Never disable certificate verification in production.\")",
        "خروجی نمونه:\nTrue\nTrue\nNever disable certificate verification in production.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1884,
        "API Key Management",
        "در این درس موضوع «API Key Management» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["API Key Management: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "API Key Management: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\n\napi_key = os.environ.get(\"SERVICE_API_KEY\")\nif not api_key:\n    print(\"API key missing\")\nelse:\n    print(\"API key loaded with length\", len(api_key))\nprint(\"Keep secrets in environment variables or a secret manager.\")",
        "خروجی نمونه:\nAPI key missing\nKeep secrets in environment variables or a secret manager.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1885,
        "Environment-Based Secrets",
        "در این درس موضوع «Environment-Based Secrets» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Environment-Based Secrets: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Environment-Based Secrets: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import os\n\napi_key = os.environ.get(\"SERVICE_API_KEY\")\nif not api_key:\n    print(\"API key missing\")\nelse:\n    print(\"API key loaded with length\", len(api_key))\nprint(\"Keep secrets in environment variables or a secret manager.\")",
        "خروجی نمونه:\nAPI key missing\nKeep secrets in environment variables or a secret manager.",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1886,
        "Dependency Security",
        "در این درس موضوع «Dependency Security» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Dependency Security: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Dependency Security: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install pip-audit\\npip-audit -r requirements.txt\\n# Or: safety check -r requirements.txt",
        "خروجی نمونه:\nNo known vulnerabilities found",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "bash");

    add(1887,
        "Vulnerability Scanning",
        "در این درس موضوع «Vulnerability Scanning» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Vulnerability Scanning: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Vulnerability Scanning: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "python -m pip install pip-audit\\npip-audit -r requirements.txt\\n# Or: safety check -r requirements.txt",
        "خروجی نمونه:\nNo known vulnerabilities found",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "bash");

    add(1888,
        "Secure Authentication",
        "در این درس موضوع «Secure Authentication» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Secure Authentication: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Secure Authentication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "users = {\"sara\": {\"role\": \"admin\", \"active\": True}}\n\ndef authorize(username, action):\n    user = users.get(username)\n    if not user or not user[\"active\"]:\n        return False\n    return user[\"role\"] == \"admin\" or action == \"read\"\n\nprint(authorize(\"sara\", \"delete\"))\nprint(authorize(\"ali\", \"read\"))",
        "خروجی نمونه:\nTrue\nFalse",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1889,
        "Authorization",
        "در این درس موضوع «Authorization» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Authorization: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Authorization: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "users = {\"sara\": {\"role\": \"admin\", \"active\": True}}\n\ndef authorize(username, action):\n    user = users.get(username)\n    if not user or not user[\"active\"]:\n        return False\n    return user[\"role\"] == \"admin\" or action == \"read\"\n\nprint(authorize(\"sara\", \"delete\"))\nprint(authorize(\"ali\", \"read\"))",
        "خروجی نمونه:\nTrue\nFalse",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

    add(1890,
        "Python Security Best Practices",
        "در این درس موضوع «Python Security Best Practices» را در بخش «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Python Security Best Practices: جایگاه و کاربرد این موضوع را در «امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها» تشخیص دهید.", "Python Security Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: امنیت ورودی، رمزنگاری، TLS و وابستگی‌ها را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "checklist = [\n    \"validate input\",\n    \"parameterize queries\",\n    \"hash passwords with a salt\",\n    \"keep secrets out of code\",\n    \"verify TLS certificates\",\n    \"pin and scan dependencies\",\n]\nprint(\"\\n\".join(\"- \" + item for item in checklist))",
        "خروجی نمونه:\n- validate input\n- parameterize queries\n- hash passwords with a salt\n- keep secrets out of code\n- verify TLS certificates\n- pin and scan dependencies",
        "هیچ ورودی نامعتمد را بدون اعتبارسنجی و کدگذاری خروجی استفاده نکنید و رمزها را امن هش نمایید.",
        "python");

})();
