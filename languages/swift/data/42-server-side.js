(function () {
    const add = swiftGroup("42. Swift Server-Side Development");

    add(1493,
        "Server-Side Swift",
        "Server-Side Swift: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Server-Side Swift: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Server-Side Swift: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Server-Side Swift\nlet stack = [\"SwiftNIO\", \"Vapor\", \"Hummingbird\"]\\nprint(\"Server stack:\", stack.joined(separator: \", \"))",
        "Server stack: SwiftNIO, Vapor, Hummingbird",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Server-Side Swift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1494,
        "Swift on Linux",
        "Swift on Linux: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Swift on Linux: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Swift on Linux: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift on Linux\nlet stack = [\"SwiftNIO\", \"Vapor\", \"Hummingbird\"]\\nprint(\"Server stack:\", stack.joined(separator: \", \"))",
        "Server stack: SwiftNIO, Vapor, Hummingbird",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Swift on Linux» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1495,
        "Swift Web Development",
        "Swift Web Development: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Swift Web Development: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Swift Web Development: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Web Development\nlet stack = [\"SwiftNIO\", \"Vapor\", \"Hummingbird\"]\\nprint(\"Server stack:\", stack.joined(separator: \", \"))",
        "Server stack: SwiftNIO, Vapor, Hummingbird",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Swift Web Development» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1496,
        "HTTP Fundamentals",
        "HTTP Fundamentals: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["HTTP Fundamentals: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "HTTP Fundamentals: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTP Fundamentals\nlet request = (method: \"GET\", path: \"/health\")\\nlet response = (status: 200, body: \"ok\")\\nprint(request.method, request.path, response.status, response.body)",
        "GET /health 200 ok",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «HTTP Fundamentals» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1497,
        "HTTP Requests",
        "HTTP Requests: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["HTTP Requests: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "HTTP Requests: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTP Requests\nlet request = (method: \"GET\", path: \"/health\")\\nlet response = (status: 200, body: \"ok\")\\nprint(request.method, request.path, response.status, response.body)",
        "GET /health 200 ok",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «HTTP Requests» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1498,
        "HTTP Responses",
        "HTTP Responses: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["HTTP Responses: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "HTTP Responses: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTP Responses\nlet request = (method: \"GET\", path: \"/health\")\\nlet response = (status: 200, body: \"ok\")\\nprint(request.method, request.path, response.status, response.body)",
        "GET /health 200 ok",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «HTTP Responses» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1499,
        "HTTP Methods",
        "HTTP Methods: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["HTTP Methods: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "HTTP Methods: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTP Methods\nlet request = (method: \"GET\", path: \"/health\")\\nlet response = (status: 200, body: \"ok\")\\nprint(request.method, request.path, response.status, response.body)",
        "GET /health 200 ok",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «HTTP Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1500,
        "HTTP Headers",
        "HTTP Headers: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["HTTP Headers: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "HTTP Headers: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTP Headers\nlet request = (method: \"GET\", path: \"/health\")\\nlet response = (status: 200, body: \"ok\")\\nprint(request.method, request.path, response.status, response.body)",
        "GET /health 200 ok",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «HTTP Headers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1501,
        "HTTP Status Codes",
        "HTTP Status Codes: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["HTTP Status Codes: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "HTTP Status Codes: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// HTTP Status Codes\nlet request = (method: \"GET\", path: \"/health\")\\nlet response = (status: 200, body: \"ok\")\\nprint(request.method, request.path, response.status, response.body)",
        "GET /health 200 ok",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «HTTP Status Codes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1502,
        "URL Handling",
        "URL Handling: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["URL Handling: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "URL Handling: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// URL Handling\nimport Foundation\\nlet url = URL(string: \"https://example.com/items?page=2\")!\\nprint(url.host ?? \"\", url.path, url.query ?? \"\")",
        "example.com /items page=2",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «URL Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1503,
        "JSON Encoding",
        "JSON Encoding: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["JSON Encoding: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "JSON Encoding: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JSON Encoding\nimport Foundation\\nstruct User: Codable { let name: String }\\nlet data = try JSONEncoder().encode(User(name: \"Ali\"))\\nlet decoded = try JSONDecoder().decode(User.self, from: data)\\nprint(decoded.name)",
        "Ali",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «JSON Encoding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1504,
        "JSON Decoding",
        "JSON Decoding: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["JSON Decoding: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "JSON Decoding: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// JSON Decoding\nimport Foundation\\nstruct User: Codable { let name: String }\\nlet data = try JSONEncoder().encode(User(name: \"Ali\"))\\nlet decoded = try JSONDecoder().decode(User.self, from: data)\\nprint(decoded.name)",
        "Ali",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «JSON Decoding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1505,
        "Codable",
        "Codable: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Codable: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Codable: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Codable\nimport Foundation\\nstruct User: Codable { let name: String }\\nlet data = try JSONEncoder().encode(User(name: \"Ali\"))\\nlet decoded = try JSONDecoder().decode(User.self, from: data)\\nprint(decoded.name)",
        "Ali",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Codable» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1506,
        "URLSession",
        "URLSession: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["URLSession: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "URLSession: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// URLSession\nimport Foundation\\nlet request = URLRequest(url: URL(string: \"https://example.com\")!)\\nprint(request.httpMethod ?? \"GET\", request.url?.host ?? \"\")",
        "GET example.com",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «URLSession» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1507,
        "Network Requests",
        "Network Requests: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Network Requests: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Network Requests: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Network Requests\nimport Foundation\\nlet request = URLRequest(url: URL(string: \"https://example.com\")!)\\nprint(request.httpMethod ?? \"GET\", request.url?.host ?? \"\")",
        "GET example.com",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Network Requests» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1508,
        "Asynchronous Networking",
        "Asynchronous Networking: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Asynchronous Networking: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Asynchronous Networking: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Asynchronous Networking\nimport Foundation\\nlet request = URLRequest(url: URL(string: \"https://example.com\")!)\\nprint(request.httpMethod ?? \"GET\", request.url?.host ?? \"\")",
        "GET example.com",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Asynchronous Networking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1509,
        "WebSocket",
        "WebSocket: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["WebSocket: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "WebSocket: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// WebSocket\nlet protocols = [\"ws\", \"http\", \"https\"]\\nprint(protocols.map { $0.hasPrefix(\"http\") ? \"HTTP\" : \"WebSocket\" })",
        "[\"WebSocket\", \"HTTP\", \"HTTP\"]",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «WebSocket» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1510,
        "TCP Networking",
        "TCP Networking: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["TCP Networking: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "TCP Networking: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TCP Networking\nlet protocols = [\"ws\", \"http\", \"https\"]\\nprint(protocols.map { $0.hasPrefix(\"http\") ? \"HTTP\" : \"WebSocket\" })",
        "[\"WebSocket\", \"HTTP\", \"HTTP\"]",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «TCP Networking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1511,
        "TLS and HTTPS",
        "TLS and HTTPS: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["TLS and HTTPS: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "TLS and HTTPS: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TLS and HTTPS\nlet protocols = [\"ws\", \"http\", \"https\"]\\nprint(protocols.map { $0.hasPrefix(\"http\") ? \"HTTP\" : \"WebSocket\" })",
        "[\"WebSocket\", \"HTTP\", \"HTTP\"]",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «TLS and HTTPS» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1512,
        "SwiftNIO",
        "SwiftNIO: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["SwiftNIO: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "SwiftNIO: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SwiftNIO\nlet nio = \"SwiftNIO provides event-loop networking\"\\nprint(nio.contains(\"event-loop\"))",
        "true",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «SwiftNIO» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1513,
        "Vapor",
        "Vapor: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Vapor: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Vapor: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Vapor\nlet routes = [\"GET /\", \"POST /items\"]\\nprint(routes.count, routes[1])",
        "2 POST /items",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Vapor» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1514,
        "Hummingbird",
        "Hummingbird: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Hummingbird: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Hummingbird: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Hummingbird\nlet client = \"AsyncHTTPClient makes async HTTP requests\"\\nprint(client.split(separator: \" \").count)",
        "5",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Hummingbird» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1515,
        "AsyncHTTPClient",
        "AsyncHTTPClient: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["AsyncHTTPClient: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "AsyncHTTPClient: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// AsyncHTTPClient\nlet client = \"AsyncHTTPClient makes async HTTP requests\"\\nprint(client.split(separator: \" \").count)",
        "5",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «AsyncHTTPClient» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1516,
        "Server Routing",
        "Server Routing: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Server Routing: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Server Routing: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Server Routing\nlet routes = [\"/users\": \"list\"]\\nprint(routes[\"/users\"] ?? \"\")",
        "list",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Server Routing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1517,
        "Middleware",
        "Middleware: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Middleware: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Middleware: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Middleware\nfunc authenticate(_ request: String) -> String {\\n    request == \"token\" ? \"user\" : \"guest\"\\n}\\nprint(authenticate(\"token\"))",
        "user",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Middleware» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1518,
        "Request Validation",
        "Request Validation: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Request Validation: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Request Validation: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Request Validation\nfunc valid(_ name: String) -> Bool { !name.isEmpty && name.count <= 20 }\\nprint(valid(\"Ali\"), valid(\"\"))",
        "true false",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Request Validation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1519,
        "Authentication",
        "Authentication: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Authentication: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Authentication: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Authentication\nenum Role { case admin, guest }\\nfunc canDelete(_ role: Role) -> Bool { role == .admin }\\nprint(canDelete(.admin), canDelete(.guest))",
        "true false",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Authentication» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1520,
        "Authorization",
        "Authorization: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Authorization: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Authorization: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Authorization\nenum Role { case admin, guest }\\nfunc canDelete(_ role: Role) -> Bool { role == .admin }\\nprint(canDelete(.admin), canDelete(.guest))",
        "true false",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Authorization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1521,
        "Session Management",
        "Session Management: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Session Management: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Session Management: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Session Management\nvar sessions = [\"sid-1\": \"Ali\"]\\nsessions[\"sid-2\"] = \"Sara\"\\nprint(sessions.count, sessions[\"sid-1\"] ?? \"\")",
        "2 Ali",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Session Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1522,
        "REST API Development",
        "REST API Development: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["REST API Development: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "REST API Development: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// REST API Development\nlet response = (status: 201, body: \"{\\\"id\\\":1}\")\\nprint(response.status, response.body)",
        "201 {\"id\":1}",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «REST API Development» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1523,
        "GraphQL",
        "GraphQL: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["GraphQL: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "GraphQL: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// GraphQL\nlet query = \"{ user(id: 1) { name } }\"\\nprint(query.contains(\"user\"))",
        "true",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «GraphQL» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1524,
        "Database Connectivity",
        "Database Connectivity: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Database Connectivity: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Database Connectivity: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Database Connectivity\nlet engines = [\"PostgreSQL\", \"MySQL\", \"SQLite\"]\\nprint(engines.joined(separator: \", \"))",
        "PostgreSQL, MySQL, SQLite",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Database Connectivity» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1525,
        "SQL Databases",
        "SQL Databases: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["SQL Databases: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "SQL Databases: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SQL Databases\nlet engines = [\"PostgreSQL\", \"MySQL\", \"SQLite\"]\\nprint(engines.joined(separator: \", \"))",
        "PostgreSQL, MySQL, SQLite",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «SQL Databases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1526,
        "PostgreSQL",
        "PostgreSQL: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["PostgreSQL: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "PostgreSQL: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// PostgreSQL\nlet engines = [\"PostgreSQL\", \"MySQL\", \"SQLite\"]\\nprint(engines.joined(separator: \", \"))",
        "PostgreSQL, MySQL, SQLite",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «PostgreSQL» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1527,
        "MySQL",
        "MySQL: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["MySQL: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "MySQL: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// MySQL\nlet engines = [\"PostgreSQL\", \"MySQL\", \"SQLite\"]\\nprint(engines.joined(separator: \", \"))",
        "PostgreSQL, MySQL, SQLite",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «MySQL» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1528,
        "SQLite",
        "SQLite: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["SQLite: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "SQLite: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// SQLite\nlet engines = [\"PostgreSQL\", \"MySQL\", \"SQLite\"]\\nprint(engines.joined(separator: \", \"))",
        "PostgreSQL, MySQL, SQLite",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «SQLite» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1529,
        "Fluent ORM",
        "Fluent ORM: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Fluent ORM: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Fluent ORM: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Fluent ORM\nlet migration = \"CreateUsers\"\\nprint(\"Migration:\", migration)",
        "Migration: CreateUsers",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Fluent ORM» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1530,
        "Database Migrations",
        "Database Migrations: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Database Migrations: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Database Migrations: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Database Migrations\nlet migration = \"CreateUsers\"\\nprint(\"Migration:\", migration)",
        "Migration: CreateUsers",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Database Migrations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1531,
        "Connection Pools",
        "Connection Pools: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Connection Pools: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Connection Pools: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Connection Pools\nlet poolSize = 5\\nprint(\"Pool size:\", poolSize)",
        "Pool size: 5",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Connection Pools» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1532,
        "Server-Side Testing",
        "Server-Side Testing: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Server-Side Testing: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Server-Side Testing: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Server-Side Testing\nlet endpoint = \"/health\"\\nprint(endpoint == \"/health\" ? \"200 OK\" : \"404 Not Found\")",
        "200 OK",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Server-Side Testing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1533,
        "Server Deployment",
        "Server Deployment: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Server Deployment: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Server Deployment: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Server Deployment\nlet image = \"swift:6.0\"\\nprint(\"Docker image:\", image)",
        "Docker image: swift:6.0",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Server Deployment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1534,
        "Docker for Swift",
        "Docker for Swift: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Docker for Swift: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Docker for Swift: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Docker for Swift\nlet image = \"swift:6.0\"\\nprint(\"Docker image:\", image)",
        "Docker image: swift:6.0",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Docker for Swift» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1535,
        "Server-Side Best Practices",
        "Server-Side Best Practices: Swift روی Linux و سرور با SwiftNIO، Vapor، Hummingbird، AsyncHTTPClient و پایگاه‌داده‌ها API و سرویس وب می‌سازد.",
        ["Server-Side Best Practices: HTTP با درخواست/پاسخ، متدها، هدرها و کدهای وضعیت کار می‌کند و Codable و URLSession تبادل JSON و شبکه را ساده می‌کنند.", "Server-Side Best Practices: فریمورک‌های سرور routing، middleware، اعتبارسنجی، احراز هویت، نشست، اتصال پایگاه‌داده و migration را مدیریت می‌کنند.", "این درس بخشی از «42. Swift Server-Side Development» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Server-Side Best Practices\nlet practices = [\"validate input\", \"log requests\", \"return correct status\"]\\nprint(practices.count)",
        "3",
        "مسیرهای API را با اعتبارسنجی ورودی و کد وضعیت درست طراحی کن و برای استقرار از کانتینر و تنظیمات محیطی استفاده کن. (تمرین «Server-Side Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
