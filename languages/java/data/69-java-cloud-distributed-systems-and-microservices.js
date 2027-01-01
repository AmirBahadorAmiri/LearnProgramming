(function () {
    const add = javaGroup("69. Java Cloud, Distributed Systems and Microservices");

    add(2276,
        "Distributed Systems Fundamentals",
        "در این درس «Distributed Systems Fundamentals» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Distributed Systems Fundamentals: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Distributed Systems Fundamentals: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2276: Distributed Systems Fundamentals",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2277,
        "Client-Server Systems",
        "در این درس «Client-Server Systems» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Client-Server Systems: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Client-Server Systems: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2277: Client-Server Systems",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2278,
        "Distributed Communication",
        "در این درس «Distributed Communication» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Distributed Communication: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Distributed Communication: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2278: Distributed Communication",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2279,
        "Remote Procedure Calls",
        "در این درس «Remote Procedure Calls» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Remote Procedure Calls: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Remote Procedure Calls: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass StatusController {\n    @GetMapping(\"/status\")\n    String status() { return \"UP\"; }\n}\n# Java lesson 2279: Remote Procedure Calls",
        "خروجی نمونه:\nUP\nتوضیح: نمونه سرویس ابری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2280,
        "gRPC",
        "در این درس «gRPC» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["gRPC: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "gRPC: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "syntax = \"proto3\";\nservice UserService {\n  rpc GetUser (UserRequest) returns (UserReply);\n}\nmessage UserRequest { int64 id = 1; }\nmessage UserReply { string name = 1; }\n# Java lesson 2280: gRPC",
        "خروجی نمونه:\nسرویس gRPC و پیام‌های Protobuf تعریف شدند.\nتوضیح: تعریف سرویس gRPC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2281,
        "Protocol Buffers",
        "در این درس «Protocol Buffers» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Protocol Buffers: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Protocol Buffers: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "syntax = \"proto3\";\nservice UserService {\n  rpc GetUser (UserRequest) returns (UserReply);\n}\nmessage UserRequest { int64 id = 1; }\nmessage UserReply { string name = 1; }\n# Java lesson 2281: Protocol Buffers",
        "خروجی نمونه:\nسرویس gRPC و پیام‌های Protobuf تعریف شدند.\nتوضیح: تعریف سرویس gRPC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2282,
        "REST APIs",
        "در این درس «REST APIs» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["REST APIs: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "REST APIs: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2282: REST APIs",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2283,
        "Microservices",
        "در این درس «Microservices» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Microservices: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Microservices: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2283: Microservices",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2284,
        "Service Discovery",
        "در این درس «Service Discovery» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Service Discovery: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Service Discovery: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2284: Service Discovery",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2285,
        "API Gateways",
        "در این درس «API Gateways» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["API Gateways: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "API Gateways: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2285: API Gateways",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2286,
        "Load Balancing",
        "در این درس «Load Balancing» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Load Balancing: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Load Balancing: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2286: Load Balancing",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2287,
        "Distributed Configuration",
        "در این درس «Distributed Configuration» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Distributed Configuration: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Distributed Configuration: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2287: Distributed Configuration",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2288,
        "Distributed Transactions",
        "در این درس «Distributed Transactions» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Distributed Transactions: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Distributed Transactions: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2288: Distributed Transactions",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2289,
        "Event-Driven Architecture",
        "در این درس «Event-Driven Architecture» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Event-Driven Architecture: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Event-Driven Architecture: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass FunctionController {\n    @PostMapping(\"/events\")\n    public Map<String, Object> handle(@RequestBody Map<String, Object> event) {\n        return Map.of(\"status\", \"processed\", \"tracingId\", \"abc-123\");\n    }\n}\n# Java lesson 2289: Event-Driven Architecture",
        "خروجی نمونه:\nرویداد پردازش شد و traceId ثبت شد.\nتوضیح: برنامه Cloud-Native و مشاهده‌پذیری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2290,
        "Message Brokers",
        "در این درس «Message Brokers» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Message Brokers: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Message Brokers: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass StatusController {\n    @GetMapping(\"/status\")\n    String status() { return \"UP\"; }\n}\n# Java lesson 2290: Message Brokers",
        "خروجی نمونه:\nUP\nتوضیح: نمونه سرویس ابری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2291,
        "Apache Kafka",
        "در این درس «Apache Kafka» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Apache Kafka: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Apache Kafka: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Properties props = new Properties();\nprops.put(\"bootstrap.servers\", \"localhost:9092\");\nprops.put(\"key.serializer\", \"org.apache.kafka.common.serialization.StringSerializer\");\nprops.put(\"value.serializer\", \"org.apache.kafka.common.serialization.StringSerializer\");\ntry (Producer<String, String> producer = new KafkaProducer<>(props)) {\n    producer.send(new ProducerRecord<>(\"orders\", \"order-1\"));\n}\n# Java lesson 2291: Apache Kafka",
        "خروجی نمونه:\nپیام order-1 به موضوع orders ارسال شد.\nتوضیح: تولید پیام Kafka با Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2292,
        "RabbitMQ",
        "در این درس «RabbitMQ» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["RabbitMQ: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "RabbitMQ: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "ConnectionFactory factory = new ConnectionFactory();\nfactory.setHost(\"localhost\");\ntry (Connection connection = factory.newConnection();\n     Channel channel = connection.createChannel()) {\n    channel.queueDeclare(\"orders\", false, false, false, null);\n    channel.basicPublish(\"\", \"orders\", null, \"سلام RabbitMQ\".getBytes());\n}\n# Java lesson 2292: RabbitMQ",
        "خروجی نمونه:\nپیام به صف orders ارسال شد.\nتوضیح: ارسال پیام با RabbitMQ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2293,
        "Redis Integration",
        "در این درس «Redis Integration» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Redis Integration: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Redis Integration: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "// Redis با Lettuce\nRedisClient client = RedisClient.create(\"redis://localhost:6379\");\nStatefulRedisConnection<String, String> connection = client.connect();\nconnection.sync().set(\"user:1\", \"Ali\");\nString value = connection.sync().get(\"user:1\");\n# Java lesson 2293: Redis Integration",
        "خروجی نمونه:\nAli\nتوضیح: ذخیره و خواندن کش در Redis.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2294,
        "Caching",
        "در این درس «Caching» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Caching: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Caching: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "// Redis با Lettuce\nRedisClient client = RedisClient.create(\"redis://localhost:6379\");\nStatefulRedisConnection<String, String> connection = client.connect();\nconnection.sync().set(\"user:1\", \"Ali\");\nString value = connection.sync().get(\"user:1\");\n# Java lesson 2294: Caching",
        "خروجی نمونه:\nAli\nتوضیح: ذخیره و خواندن کش در Redis.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2295,
        "Distributed Caching",
        "در این درس «Distributed Caching» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Distributed Caching: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Distributed Caching: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "// Redis با Lettuce\nRedisClient client = RedisClient.create(\"redis://localhost:6379\");\nStatefulRedisConnection<String, String> connection = client.connect();\nconnection.sync().set(\"user:1\", \"Ali\");\nString value = connection.sync().get(\"user:1\");\n# Java lesson 2295: Distributed Caching",
        "خروجی نمونه:\nAli\nتوضیح: ذخیره و خواندن کش در Redis.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2296,
        "Containerization",
        "در این درس «Containerization» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Containerization: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Containerization: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "docker build -t demo-java .\ndocker run --rm -p 8080:8080 demo-java\ncurl http://localhost:8080/hello\n# Java lesson 2296: Containerization",
        "خروجی نمونه:\n{\"message\":\"سلام از کانتینر\"}\nتوضیح: ساخت و اجرای ایمیج Docker.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(2297,
        "Docker for Java",
        "در این درس «Docker for Java» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Docker for Java: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Docker for Java: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "docker build -t demo-java .\ndocker run --rm -p 8080:8080 demo-java\ncurl http://localhost:8080/hello\n# Java lesson 2297: Docker for Java",
        "خروجی نمونه:\n{\"message\":\"سلام از کانتینر\"}\nتوضیح: ساخت و اجرای ایمیج Docker.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(2298,
        "Kubernetes for Java",
        "در این درس «Kubernetes for Java» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Kubernetes for Java: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Kubernetes for Java: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: demo\nspec:\n  replicas: 2\n  selector:\n    matchLabels: { app: demo }\n  template:\n    metadata:\n      labels: { app: demo }\n    spec:\n      containers:\n        - name: demo\n          image: demo-java:1.0\n          ports:\n            - containerPort: 8080\n# Java lesson 2298: Kubernetes for Java",
        "خروجی نمونه:\nDeployment دو replica با موفقیت ایجاد شد.\nتوضیح: استقرار Java روی Kubernetes.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2299,
        "Cloud-Native Java",
        "در این درس «Cloud-Native Java» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Cloud-Native Java: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Cloud-Native Java: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass FunctionController {\n    @PostMapping(\"/events\")\n    public Map<String, Object> handle(@RequestBody Map<String, Object> event) {\n        return Map.of(\"status\", \"processed\", \"tracingId\", \"abc-123\");\n    }\n}\n# Java lesson 2299: Cloud-Native Java",
        "خروجی نمونه:\nرویداد پردازش شد و traceId ثبت شد.\nتوضیح: برنامه Cloud-Native و مشاهده‌پذیری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2300,
        "Serverless Java",
        "در این درس «Serverless Java» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Serverless Java: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Serverless Java: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass FunctionController {\n    @PostMapping(\"/events\")\n    public Map<String, Object> handle(@RequestBody Map<String, Object> event) {\n        return Map.of(\"status\", \"processed\", \"tracingId\", \"abc-123\");\n    }\n}\n# Java lesson 2300: Serverless Java",
        "خروجی نمونه:\nرویداد پردازش شد و traceId ثبت شد.\nتوضیح: برنامه Cloud-Native و مشاهده‌پذیری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2301,
        "Observability",
        "در این درس «Observability» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Observability: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Observability: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass FunctionController {\n    @PostMapping(\"/events\")\n    public Map<String, Object> handle(@RequestBody Map<String, Object> event) {\n        return Map.of(\"status\", \"processed\", \"tracingId\", \"abc-123\");\n    }\n}\n# Java lesson 2301: Observability",
        "خروجی نمونه:\nرویداد پردازش شد و traceId ثبت شد.\nتوضیح: برنامه Cloud-Native و مشاهده‌پذیری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2302,
        "Distributed Tracing",
        "در این درس «Distributed Tracing» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Distributed Tracing: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Distributed Tracing: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2302: Distributed Tracing",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2303,
        "Resilience Patterns",
        "در این درس «Resilience Patterns» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Resilience Patterns: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Resilience Patterns: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Retryable(maxAttempts = 3, backoff = @Backoff(delay = 200))\npublic String callRemote() {\n    return restClient.get().uri(\"/inventory\").retrieve().body(String.class);\n}\n\n@CircuitBreaker(name = \"inventory\", fallbackMethod = \"fallback\")\npublic String fallback(Throwable error) { return \"موجودی نامعلوم\"; }\n# Java lesson 2303: Resilience Patterns",
        "خروجی نمونه:\nپس از خطا، پاسخ جایگزین برگشت.\nتوضیح: الگوهای Resilience با Retry و Circuit Breaker.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2304,
        "Circuit Breaker",
        "در این درس «Circuit Breaker» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Circuit Breaker: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Circuit Breaker: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Retryable(maxAttempts = 3, backoff = @Backoff(delay = 200))\npublic String callRemote() {\n    return restClient.get().uri(\"/inventory\").retrieve().body(String.class);\n}\n\n@CircuitBreaker(name = \"inventory\", fallbackMethod = \"fallback\")\npublic String fallback(Throwable error) { return \"موجودی نامعلوم\"; }\n# Java lesson 2304: Circuit Breaker",
        "خروجی نمونه:\nپس از خطا، پاسخ جایگزین برگشت.\nتوضیح: الگوهای Resilience با Retry و Circuit Breaker.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2305,
        "Retry Pattern",
        "در این درس «Retry Pattern» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Retry Pattern: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Retry Pattern: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Retryable(maxAttempts = 3, backoff = @Backoff(delay = 200))\npublic String callRemote() {\n    return restClient.get().uri(\"/inventory\").retrieve().body(String.class);\n}\n\n@CircuitBreaker(name = \"inventory\", fallbackMethod = \"fallback\")\npublic String fallback(Throwable error) { return \"موجودی نامعلوم\"; }\n# Java lesson 2305: Retry Pattern",
        "خروجی نمونه:\nپس از خطا، پاسخ جایگزین برگشت.\nتوضیح: الگوهای Resilience با Retry و Circuit Breaker.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2306,
        "Timeout Pattern",
        "در این درس «Timeout Pattern» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Timeout Pattern: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Timeout Pattern: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@Retryable(maxAttempts = 3, backoff = @Backoff(delay = 200))\npublic String callRemote() {\n    return restClient.get().uri(\"/inventory\").retrieve().body(String.class);\n}\n\n@CircuitBreaker(name = \"inventory\", fallbackMethod = \"fallback\")\npublic String fallback(Throwable error) { return \"موجودی نامعلوم\"; }\n# Java lesson 2306: Timeout Pattern",
        "خروجی نمونه:\nپس از خطا، پاسخ جایگزین برگشت.\nتوضیح: الگوهای Resilience با Retry و Circuit Breaker.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2307,
        "Cloud and Distributed Systems Best Practices",
        "در این درس «Cloud and Distributed Systems Best Practices» را بررسی می‌کنیم. در ادامه Cloud، سیستم‌های توزیع‌شده و Microservice را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Cloud and Distributed Systems Best Practices: شناخت مفاهیم بنیادی Cloud، سیستم‌های توزیع‌شده و Microservice و تفاوت آن با مفاهیم نزدیک.", "Cloud and Distributed Systems Best Practices: الگوهای درست استفاده از Cloud، سیستم‌های توزیع‌شده و Microservice و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Cloud، سیستم‌های توزیع‌شده و Microservice با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\n@RequestMapping(\"/api/orders\")\npublic class OrderController {\n    @GetMapping(\"/{id}\")\n    public Order get(@PathVariable Long id) {\n        return new Order(id, \"ارسال شد\");\n    }\n}\n# Java lesson 2307: Cloud and Distributed Systems Best Practices",
        "خروجی نمونه:\nGET /api/orders/1 → {\"id\":1,\"status\":\"ارسال شد\"}\nتوضیح: سرویس REST در معماری توزیع‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Cloud، سیستم‌های توزیع‌شده و Microservice را با ورودی‌های مختلف بسنجید.",
        "text");

})();
