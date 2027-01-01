(function () {
    const add = javaGroup("64. Java Web Development");

    add(2095,
        "Java Web Development",
        "در این درس «Java Web Development» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Web Development: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Java Web Development: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "GET /api/users/1 HTTP/1.1\nHost: example.com\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"id\":1,\"name\":\"Ali\"}\n# Java lesson 2095: Java Web Development",
        "خروجی نمونه:\nدرخواست GET و پاسخ 200 JSON\nتوضیح: ساختار پیام HTTP در برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2096,
        "Client-Server Architecture",
        "در این درس «Client-Server Architecture» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Client-Server Architecture: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Client-Server Architecture: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "GET /api/users/1 HTTP/1.1\nHost: example.com\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"id\":1,\"name\":\"Ali\"}\n# Java lesson 2096: Client-Server Architecture",
        "خروجی نمونه:\nدرخواست GET و پاسخ 200 JSON\nتوضیح: ساختار پیام HTTP در برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2097,
        "HTTP Fundamentals",
        "در این درس «HTTP Fundamentals» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["HTTP Fundamentals: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "HTTP Fundamentals: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "GET /api/users/1 HTTP/1.1\nHost: example.com\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"id\":1,\"name\":\"Ali\"}\n# Java lesson 2097: HTTP Fundamentals",
        "خروجی نمونه:\nدرخواست GET و پاسخ 200 JSON\nتوضیح: ساختار پیام HTTP در برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2098,
        "HTTP Request and Response",
        "در این درس «HTTP Request and Response» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["HTTP Request and Response: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "HTTP Request and Response: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2098: HTTP Request and Response",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2099,
        "Web Servers",
        "در این درس «Web Servers» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Web Servers: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Web Servers: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "mvn package\n# app.war را در Tomcat یا WildFly کپی کنید\ncurl http://localhost:8080/app/hello\n# Java lesson 2099: Web Servers",
        "خروجی نمونه:\nسلام از Servlet\nتوضیح: بسته‌بندی و استقرار برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(2100,
        "Application Servers",
        "در این درس «Application Servers» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Application Servers: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Application Servers: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "mvn package\n# app.war را در Tomcat یا WildFly کپی کنید\ncurl http://localhost:8080/app/hello\n# Java lesson 2100: Application Servers",
        "خروجی نمونه:\nسلام از Servlet\nتوضیح: بسته‌بندی و استقرار برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(2101,
        "Servlet API",
        "در این درس «Servlet API» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Servlet API: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Servlet API: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2101: Servlet API",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2102,
        "Jakarta Servlet",
        "در این درس «Jakarta Servlet» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Jakarta Servlet: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Jakarta Servlet: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2102: Jakarta Servlet",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2103,
        "Servlet Lifecycle",
        "در این درس «Servlet Lifecycle» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Servlet Lifecycle: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Servlet Lifecycle: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2103: Servlet Lifecycle",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2104,
        "HttpServlet",
        "در این درس «HttpServlet» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["HttpServlet: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "HttpServlet: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2104: HttpServlet",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2105,
        "doGet()",
        "در این درس «doGet()» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["doGet(): مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "doGet(): نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2105: doGet()",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2106,
        "doPost()",
        "در این درس «doPost()» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["doPost(): مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "doPost(): نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2106: doPost()",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2107,
        "ServletConfig",
        "در این درس «ServletConfig» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ServletConfig: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "ServletConfig: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2107: ServletConfig",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2108,
        "ServletContext",
        "در این درس «ServletContext» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ServletContext: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "ServletContext: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2108: ServletContext",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2109,
        "Request Parameters",
        "در این درس «Request Parameters» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Request Parameters: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Request Parameters: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2109: Request Parameters",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2110,
        "Request Attributes",
        "در این درس «Request Attributes» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Request Attributes: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Request Attributes: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2110: Request Attributes",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2111,
        "Response Headers",
        "در این درس «Response Headers» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Response Headers: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Response Headers: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2111: Response Headers",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2112,
        "HTTP Sessions",
        "در این درس «HTTP Sessions» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["HTTP Sessions: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "HTTP Sessions: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2112: HTTP Sessions",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2113,
        "Cookies",
        "در این درس «Cookies» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Cookies: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Cookies: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2113: Cookies",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2114,
        "Session Management",
        "در این درس «Session Management» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Session Management: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Session Management: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2114: Session Management",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2115,
        "Filters",
        "در این درس «Filters» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Filters: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Filters: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2115: Filters",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2116,
        "Listeners",
        "در این درس «Listeners» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Listeners: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Listeners: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2116: Listeners",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2117,
        "Request Dispatching",
        "در این درس «Request Dispatching» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Request Dispatching: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Request Dispatching: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2117: Request Dispatching",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2118,
        "Forwarding",
        "در این درس «Forwarding» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Forwarding: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Forwarding: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2118: Forwarding",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2119,
        "Including Resources",
        "در این درس «Including Resources» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Including Resources: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Including Resources: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@WebServlet(\"/hello\")\npublic class HelloServlet extends HttpServlet {\n    @Override\n    protected void doGet(HttpServletRequest req, HttpServletResponse resp) throws IOException {\n        resp.setContentType(\"text/plain;charset=UTF-8\");\n        resp.getWriter().println(\"سلام از Servlet\");\n    }\n}\n# Java lesson 2119: Including Resources",
        "خروجی نمونه:\nپاسخ HTTP: سلام از Servlet\nتوضیح: پیاده‌سازی Servlet و مدیریت درخواست/پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2120,
        "JSP",
        "در این درس «JSP» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JSP: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "JSP: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<h1>سلام <%= request.getAttribute(\"user\") %></h1>\n# Java lesson 2120: JSP",
        "خروجی نمونه:\n<h1>سلام Ali</h1>\nتوضیح: صفحه JSP ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2121,
        "JavaServer Pages",
        "در این درس «JavaServer Pages» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JavaServer Pages: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "JavaServer Pages: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<h1>سلام <%= request.getAttribute(\"user\") %></h1>\n# Java lesson 2121: JavaServer Pages",
        "خروجی نمونه:\n<h1>سلام Ali</h1>\nتوضیح: صفحه JSP ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2122,
        "JSP Directives",
        "در این درس «JSP Directives» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JSP Directives: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "JSP Directives: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<%@ page contentType=\"text/html;charset=UTF-8\" %>\n<%@ taglib prefix=\"c\" uri=\"jakarta.tags.core\" %>\n# Java lesson 2122: JSP Directives",
        "خروجی نمونه:\nدستورهای JSP تعریف شدند.\nتوضیح: دستور page و taglib در JSP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2123,
        "JSP Expressions",
        "در این درس «JSP Expressions» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JSP Expressions: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "JSP Expressions: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<h1>سلام <%= request.getAttribute(\"user\") %></h1>\n# Java lesson 2123: JSP Expressions",
        "خروجی نمونه:\n<h1>سلام Ali</h1>\nتوضیح: صفحه JSP ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2124,
        "JSP Scriptlets",
        "در این درس «JSP Scriptlets» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JSP Scriptlets: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "JSP Scriptlets: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<%\n    String name = request.getParameter(\"name\");\n    out.println(\"سلام \" + name);\n%>\n# Java lesson 2124: JSP Scriptlets",
        "خروجی نمونه:\nسلام Ali\nتوضیح: اسکریپتلت JSP برای منطق ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2125,
        "JSP Expression Language",
        "در این درس «JSP Expression Language» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JSP Expression Language: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "JSP Expression Language: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<c:forEach var=\"item\" items=\"${items}\">\n    <li>${item}</li>\n</c:forEach>\n# Java lesson 2125: JSP Expression Language",
        "خروجی نمونه:\nلیست آیتم‌ها با JSTL رندر شد.\nتوضیح: حلقه EL/JSTL در صفحه JSP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2126,
        "JSTL",
        "در این درس «JSTL» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JSTL: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "JSTL: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "<c:forEach var=\"item\" items=\"${items}\">\n    <li>${item}</li>\n</c:forEach>\n# Java lesson 2126: JSTL",
        "خروجی نمونه:\nلیست آیتم‌ها با JSTL رندر شد.\nتوضیح: حلقه EL/JSTL در صفحه JSP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2127,
        "Web Application Structure",
        "در این درس «Web Application Structure» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Web Application Structure: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Web Application Structure: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "mvn package\n# app.war را در Tomcat یا WildFly کپی کنید\ncurl http://localhost:8080/app/hello\n# Java lesson 2127: Web Application Structure",
        "خروجی نمونه:\nسلام از Servlet\nتوضیح: بسته‌بندی و استقرار برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(2128,
        "WAR Deployment",
        "در این درس «WAR Deployment» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["WAR Deployment: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "WAR Deployment: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "mvn package\n# app.war را در Tomcat یا WildFly کپی کنید\ncurl http://localhost:8080/app/hello\n# Java lesson 2128: WAR Deployment",
        "خروجی نمونه:\nسلام از Servlet\nتوضیح: بسته‌بندی و استقرار برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(2129,
        "Web Security",
        "در این درس «Web Security» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Web Security: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Web Security: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        String user = \"ali\";\n        String escaped = user.replace(\"<\", \"&lt;\").replace(\">\", \"&gt;\");\n        System.out.println(escaped);\n    }\n}\n// Java lesson 2129: Web Security",
        "خروجی نمونه:\nali\nتوضیح: جلوگیری از XSS با escape خروجی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2130,
        "Java Web Best Practices",
        "در این درس «Java Web Best Practices» را بررسی می‌کنیم. در این بخش توسعه وب با Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Web Best Practices: مفاهیم اصلی توسعه وب با Java و قواعد پایه آن در Java.", "Java Web Best Practices: نکات عملی توسعه وب با Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین توسعه وب با Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "GET /api/users/1 HTTP/1.1\nHost: example.com\nAccept: application/json\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"id\":1,\"name\":\"Ali\"}\n# Java lesson 2130: Java Web Best Practices",
        "خروجی نمونه:\nدرخواست GET و پاسخ 200 JSON\nتوضیح: ساختار پیام HTTP در برنامه وب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار توسعه وب با Java را با ورودی‌های مختلف بسنجید.",
        "text");

})();
