(function () {
    const add = pythonGroup("44. Python Networking and Socket Programming");

    add(1291,
        "Introduction to Networking",
        "در این درس موضوع «Introduction to Networking» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Introduction to Networking: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Introduction to Networking: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1292,
        "Network Fundamentals",
        "در این درس موضوع «Network Fundamentals» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Network Fundamentals: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Network Fundamentals: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1293,
        "Client-Server Architecture",
        "در این درس موضوع «Client-Server Architecture» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Client-Server Architecture: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Client-Server Architecture: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1294,
        "IP Addresses",
        "در این درس موضوع «IP Addresses» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["IP Addresses: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "IP Addresses: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1295,
        "Ports",
        "در این درس موضوع «Ports» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Ports: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Ports: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1296,
        "DNS",
        "در این درس موضوع «DNS» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["DNS: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "DNS: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1297,
        "TCP",
        "در این درس موضوع «TCP» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TCP: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "TCP: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1298,
        "UDP",
        "در این درس موضوع «UDP» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["UDP: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "UDP: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nhost = socket.gethostname()\naddress = socket.gethostbyname(\"localhost\")\nprint(\"host:\", host)\nprint(\"loopback:\", address)\nprint(\"HTTP port:\", 80, \"HTTPS port:\", 443)",
        "خروجی نمونه:\nhost: my-pc\nloopback: 127.0.0.1\nHTTP port: 80 HTTPS port: 443",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1299,
        "Socket Programming",
        "در این درس موضوع «Socket Programming» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Socket Programming: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Socket Programming: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nserver = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nserver.bind((\"127.0.0.1\", 0))\nserver.listen(5)\nprint(\"listening on\", server.getsockname())\nserver.close()",
        "خروجی نمونه:\nlistening on ('127.0.0.1', 54321)",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1300,
        "socket Module",
        "در این درس موضوع «socket Module» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["socket Module: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "socket Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nserver = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nserver.bind((\"127.0.0.1\", 0))\nserver.listen(5)\nprint(\"listening on\", server.getsockname())\nserver.close()",
        "خروجی نمونه:\nlistening on ('127.0.0.1', 54321)",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1301,
        "Creating Sockets",
        "در این درس موضوع «Creating Sockets» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Creating Sockets: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Creating Sockets: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nserver = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nserver.bind((\"127.0.0.1\", 0))\nserver.listen(5)\nprint(\"listening on\", server.getsockname())\nserver.close()",
        "خروجی نمونه:\nlistening on ('127.0.0.1', 54321)",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1302,
        "Socket Binding",
        "در این درس موضوع «Socket Binding» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Socket Binding: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Socket Binding: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nserver = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nserver.bind((\"127.0.0.1\", 0))\nserver.listen(5)\nprint(\"listening on\", server.getsockname())\nserver.close()",
        "خروجی نمونه:\nlistening on ('127.0.0.1', 54321)",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1303,
        "Listening for Connections",
        "در این درس موضوع «Listening for Connections» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Listening for Connections: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Listening for Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nserver = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nserver.bind((\"127.0.0.1\", 0))\nserver.listen(5)\nprint(\"listening on\", server.getsockname())\nserver.close()",
        "خروجی نمونه:\nlistening on ('127.0.0.1', 54321)",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1304,
        "Accepting Connections",
        "در این درس موضوع «Accepting Connections» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Accepting Connections: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Accepting Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.socket() as server:\n    server.bind((\"127.0.0.1\", 0))\n    server.listen()\n    address = server.getsockname()\n    print(address[0], address[1] > 0)",
        "خروجی نمونه:\n127.0.0.1 True",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1305,
        "Socket Clients",
        "در این درس موضوع «Socket Clients» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Socket Clients: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Socket Clients: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.create_connection((\"example.com\", 80), timeout=5) as client:\n    client.sendall(b\"GET / HTTP/1.0\\r\\nHost: example.com\\r\\n\\r\\n\")\n    data = client.recv(1024)\nprint(data[:15])",
        "خروجی نمونه:\nb'HTTP/1.0 200 OK'",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1306,
        "Sending Data",
        "در این درس موضوع «Sending Data» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Sending Data: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Sending Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.create_connection((\"example.com\", 80), timeout=5) as client:\n    client.sendall(b\"GET / HTTP/1.0\\r\\nHost: example.com\\r\\n\\r\\n\")\n    data = client.recv(1024)\nprint(data[:15])",
        "خروجی نمونه:\nb'HTTP/1.0 200 OK'",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1307,
        "Receiving Data",
        "در این درس موضوع «Receiving Data» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Receiving Data: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Receiving Data: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.create_connection((\"example.com\", 80), timeout=5) as client:\n    client.sendall(b\"GET / HTTP/1.0\\r\\nHost: example.com\\r\\n\\r\\n\")\n    data = client.recv(1024)\nprint(data[:15])",
        "خروجی نمونه:\nb'HTTP/1.0 200 OK'",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1308,
        "Socket Timeouts",
        "در این درس موضوع «Socket Timeouts» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Socket Timeouts: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Socket Timeouts: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.socket() as client:\n    client.settimeout(0.5)\n    try:\n        client.connect((\"127.0.0.1\", 1))\n    except (socket.timeout, ConnectionRefusedError, OSError) as exc:\n        print(type(exc).__name__)",
        "خروجی نمونه:\nConnectionRefusedError",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1309,
        "Closing Connections",
        "در این درس موضوع «Closing Connections» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Closing Connections: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Closing Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.create_connection((\"example.com\", 80), timeout=5) as client:\n    client.sendall(b\"GET / HTTP/1.0\\r\\nHost: example.com\\r\\n\\r\\n\")\n    data = client.recv(1024)\nprint(data[:15])",
        "خروجی نمونه:\nb'HTTP/1.0 200 OK'",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1310,
        "TCP Servers",
        "در این درس موضوع «TCP Servers» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TCP Servers: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "TCP Servers: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nserver = socket.socket(socket.AF_INET, socket.SOCK_STREAM)\nserver.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)\nserver.bind((\"127.0.0.1\", 0))\nserver.listen(5)\nprint(\"listening on\", server.getsockname())\nserver.close()",
        "خروجی نمونه:\nlistening on ('127.0.0.1', 54321)",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1311,
        "TCP Clients",
        "در این درس موضوع «TCP Clients» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TCP Clients: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "TCP Clients: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.create_connection((\"example.com\", 80), timeout=5) as client:\n    client.sendall(b\"GET / HTTP/1.0\\r\\nHost: example.com\\r\\n\\r\\n\")\n    data = client.recv(1024)\nprint(data[:15])",
        "خروجی نمونه:\nb'HTTP/1.0 200 OK'",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1312,
        "UDP Communication",
        "در این درس موضوع «UDP Communication» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["UDP Communication: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "UDP Communication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nreceiver = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\nreceiver.bind((\"127.0.0.1\", 0))\naddress = receiver.getsockname()\n\nsender = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\nsender.sendto(b\"hello udp\", address)\ndata, source = receiver.recvfrom(1024)\nprint(data, source[0])\nsender.close()\nreceiver.close()",
        "خروجی نمونه:\nb'hello udp' 127.0.0.1",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1313,
        "Non-Blocking Sockets",
        "در این درس موضوع «Non-Blocking Sockets» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Non-Blocking Sockets: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Non-Blocking Sockets: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.socket() as client:\n    client.settimeout(0.5)\n    try:\n        client.connect((\"127.0.0.1\", 1))\n    except (socket.timeout, ConnectionRefusedError, OSError) as exc:\n        print(type(exc).__name__)",
        "خروجی نمونه:\nConnectionRefusedError",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1314,
        "Socket Error Handling",
        "در این درس موضوع «Socket Error Handling» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Socket Error Handling: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Socket Error Handling: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.socket() as client:\n    client.settimeout(0.5)\n    try:\n        client.connect((\"127.0.0.1\", 1))\n    except (socket.timeout, ConnectionRefusedError, OSError) as exc:\n        print(type(exc).__name__)",
        "خروجی نمونه:\nConnectionRefusedError",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1315,
        "ssl Module",
        "در این درس موضوع «ssl Module» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["ssl Module: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "ssl Module: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import ssl\n\ncontext = ssl.create_default_context()\nprint(context.verify_mode)\nprint(context.check_hostname)\nprint(ssl.OPENSSL_VERSION.split()[0])",
        "خروجی نمونه:\n<VerifyMode.CERT_REQUIRED: 2>\nTrue\nOpenSSL",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1316,
        "TLS Connections",
        "در این درس موضوع «TLS Connections» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["TLS Connections: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "TLS Connections: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import ssl\n\ncontext = ssl.create_default_context()\nprint(context.verify_mode)\nprint(context.check_hostname)\nprint(ssl.OPENSSL_VERSION.split()[0])",
        "خروجی نمونه:\n<VerifyMode.CERT_REQUIRED: 2>\nTrue\nOpenSSL",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1317,
        "Secure Socket Communication",
        "در این درس موضوع «Secure Socket Communication» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Secure Socket Communication: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Secure Socket Communication: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import ssl\n\ncontext = ssl.create_default_context()\nprint(context.verify_mode)\nprint(context.check_hostname)\nprint(ssl.OPENSSL_VERSION.split()[0])",
        "خروجی نمونه:\n<VerifyMode.CERT_REQUIRED: 2>\nTrue\nOpenSSL",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1318,
        "Network Address Resolution",
        "در این درس موضوع «Network Address Resolution» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Network Address Resolution: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Network Address Resolution: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\nprint(socket.getaddrinfo(\"localhost\", 80, type=socket.SOCK_STREAM)[0][4])",
        "خروجی نمونه:\n('127.0.0.1', 80)",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1319,
        "Network Programming Patterns",
        "در این درس موضوع «Network Programming Patterns» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Network Programming Patterns: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Network Programming Patterns: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.create_connection((\"example.com\", 443), timeout=5) as sock:\n    print(sock.getpeername()[1] == 443)\nprint(\"Always validate input, set timeouts and use TLS for sensitive data.\")",
        "خروجی نمونه:\nTrue\nAlways validate input, set timeouts and use TLS for sensitive data.",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

    add(1320,
        "Socket Security Best Practices",
        "در این درس موضوع «Socket Security Best Practices» را در بخش «سوکت‌ها، TCP/UDP و TLS» یاد می‌گیرید؛ نکته‌های کلیدی، یک مثال اجرایی و کاربرد عملی آن را بررسی می‌کنید.",
        ["Socket Security Best Practices: جایگاه و کاربرد این موضوع را در «سوکت‌ها، TCP/UDP و TLS» تشخیص دهید.", "Socket Security Best Practices: نحو، قراردادها و نکات کلیدی آن را با مثال اجرایی بررسی کنید.", "خروجی مثال را با مقدار مورد انتظار مقایسه کنید و یک ورودی مرزی دیگر را آزمایش نمایید.", "کاربرد عملی: سوکت‌ها، TCP/UDP و TLS را در یک سناریوی کوچک و خوانا به‌کار بگیرید."],
        "import socket\n\nwith socket.create_connection((\"example.com\", 443), timeout=5) as sock:\n    print(sock.getpeername()[1] == 443)\nprint(\"Always validate input, set timeouts and use TLS for sensitive data.\")",
        "خروجی نمونه:\nTrue\nAlways validate input, set timeouts and use TLS for sensitive data.",
        "ورودی شبکه را اعتبارسنجی کنید، تایم‌اوت بگذارید و ارتباط حساس را با TLS محافظت نمایید.",
        "python");

})();
