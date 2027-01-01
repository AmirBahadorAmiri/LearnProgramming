(function () {
    const add = kotlinGroup("48. Kotlin Backend and Server-Side Development");

    add(1006,
        "Introduction to Kotlin Backend Development",
        "این درس به موضوع «Introduction to Kotlin Backend Development» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Introduction to Kotlin Backend Development: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Introduction to Kotlin Backend Development: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "fun main() {\n    println(\"Kotlin روی JVM با Ktor یا Spring اجرا می‌شود\")\n}\n// Kotlin lesson 1006: Introduction to Kotlin Backend Development",
        "خروجی نمونه:\nKotlin روی JVM با Ktor یا Spring اجرا می‌شود\nنکته: خروجی نمونهٔ درس «Introduction to Kotlin Backend Development» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1007,
        "Server-Side Kotlin",
        "این درس به موضوع «Server-Side Kotlin» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Server-Side Kotlin: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Server-Side Kotlin: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "fun route(path: String): String = when (path) {\n    \"/health\" -> \"OK\"\n    \"/users\" -> \"فهرست کاربران\"\n    else -> \"404\"\n}\n\nfun main() {\n    println(route(\"/health\"))\n}\n// Kotlin lesson 1007: Server-Side Kotlin",
        "خروجی نمونه:\nOK\nنکته: خروجی نمونهٔ درس «Server-Side Kotlin» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1008,
        "Ktor Framework",
        "این درس به موضوع «Ktor Framework» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Ktor Framework: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Framework: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "// Ktor یک چارچوب ناهمگام برای کلاینت و سرور Kotlin است.\nfun main() {\n    println(\"Ktor از coroutineها استفاده می‌کند\")\n}\n// Kotlin lesson 1008: Ktor Framework",
        "خروجی نمونه:\nKtor از coroutineها استفاده می‌کند\nنکته: خروجی نمونهٔ درس «Ktor Framework» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1009,
        "Ktor Server",
        "این درس به موضوع «Ktor Server» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Ktor Server: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Server: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "import io.ktor.server.engine.embeddedServer\nimport io.ktor.server.netty.Netty\nimport io.ktor.server.response.respondText\nimport io.ktor.server.routing.get\nimport io.ktor.server.routing.routing\n\nfun main() {\n    embeddedServer(Netty, port = 8080) {\n        routing {\n            get(\"/\") { call.respondText(\"سلام سرور\") }\n        }\n    }.start(wait = false)\n    println(\"سرور Ktor آماده است\")\n}\n// Kotlin lesson 1009: Ktor Server",
        "خروجی نمونه:\nسرور Ktor آماده است\nنکته: برای اجرا وابستگی ktor-server-netty لازم است.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1010,
        "Ktor Routing",
        "این درس به موضوع «Ktor Routing» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Ktor Routing: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Routing: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "data class Request(val method: String, val path: String)\n\nfun handle(request: Request): String = when (request.path) {\n    \"/\" -> \"خانه\"\n    \"/users\" -> \"کاربران\"\n    else -> \"پیدا نشد\"\n}\n\nfun main() {\n    println(handle(Request(\"GET\", \"/users\")))\n}\n// Kotlin lesson 1010: Ktor Routing",
        "خروجی نمونه:\nکاربران\nنکته: خروجی نمونهٔ درس «Ktor Routing» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1011,
        "Ktor Plugins",
        "این درس به موضوع «Ktor Plugins» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Ktor Plugins: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Plugins: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "fun main() {\n    val plugins = listOf(\"ContentNegotiation\", \"CORS\", \"CallLogging\")\n    println(\"افزونه‌های فعال: ${plugins.joinToString(\", \")}\")\n}\n// Kotlin lesson 1011: Ktor Plugins",
        "خروجی نمونه:\nافزونه‌های فعال: ContentNegotiation, CORS, CallLogging\nنکته: خروجی نمونهٔ درس «Ktor Plugins» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1012,
        "Ktor Authentication",
        "این درس به موضوع «Ktor Authentication» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Ktor Authentication: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Authentication: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "fun authenticate(token: String?): Boolean = token == \"secret-token\"\n\nfun main() {\n    println(authenticate(\"secret-token\"))\n    println(authenticate(null))\n}\n// Kotlin lesson 1012: Ktor Authentication",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی نمونهٔ درس «Ktor Authentication» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1013,
        "Ktor Serialization",
        "این درس به موضوع «Ktor Serialization» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Ktor Serialization: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Serialization: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "import kotlinx.serialization.Serializable\nimport kotlinx.serialization.encodeToString\nimport kotlinx.serialization.json.Json\n\n@Serializable\ndata class ErrorResponse(val message: String)\n\nfun main() {\n    println(Json.encodeToString(ErrorResponse(\"ورودی نامعتبر\")))\n}\n// Kotlin lesson 1013: Ktor Serialization",
        "خروجی نمونه:\n{\"message\":\"ورودی نامعتبر\"}\nنکته: برای اجرا وابستگی kotlinx-serialization-json لازم است.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1014,
        "Ktor Client-Server Communication",
        "این درس به موضوع «Ktor Client-Server Communication» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Ktor Client-Server Communication: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Ktor Client-Server Communication: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "data class ApiResponse(val status: Int, val body: String)\n\nfun main() {\n    val response = ApiResponse(200, \"سلام\")\n    println(\"کد پاسخ: ${response.status}\")\n    println(\"بدنه: ${response.body}\")\n}\n// Kotlin lesson 1014: Ktor Client-Server Communication",
        "خروجی نمونه:\nکد پاسخ: 200\nبدنه: سلام\nنکته: خروجی نمونهٔ درس «Ktor Client-Server Communication» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1015,
        "Spring Boot with Kotlin",
        "این درس به موضوع «Spring Boot with Kotlin» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Spring Boot with Kotlin: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Spring Boot with Kotlin: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "import org.springframework.boot.autoconfigure.SpringBootApplication\n\n@SpringBootApplication\nclass Application\n\nfun main() {\n    println(\"برنامهٔ Spring Boot با Kotlin آماده است\")\n}\n// Kotlin lesson 1015: Spring Boot with Kotlin",
        "خروجی نمونه:\nبرنامهٔ Spring Boot با Kotlin آماده است\nنکته: برای اجرا وابستگی spring-boot-starter-web لازم است.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1016,
        "Spring Dependency Injection",
        "این درس به موضوع «Spring Dependency Injection» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Spring Dependency Injection: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Spring Dependency Injection: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "interface GreetingService { fun greet(): String }\nclass DefaultGreetingService : GreetingService {\n    override fun greet() = \"سلام\"\n}\n\nclass GreetingController(private val service: GreetingService) {\n    fun handle() = service.greet()\n}\n\nfun main() {\n    println(GreetingController(DefaultGreetingService()).handle())\n}\n// Kotlin lesson 1016: Spring Dependency Injection",
        "خروجی نمونه:\nسلام\nنکته: در Spring، @Service و @Autowired یا تزریق سازنده‌ای این وابستگی‌ها را مدیریت می‌کنند.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1017,
        "Spring Data",
        "این درس به موضوع «Spring Data» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Spring Data: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Spring Data: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "data class User(val id: Long, val name: String)\n\ninterface UserRepository {\n    fun findById(id: Long): User?\n}\n\nclass InMemoryUserRepository : UserRepository {\n    private val users = listOf(User(1, \"سارا\"))\n    override fun findById(id: Long) = users.firstOrNull { it.id == id }\n}\n\nfun main() {\n    println(InMemoryUserRepository().findById(1))\n}\n// Kotlin lesson 1017: Spring Data",
        "خروجی نمونه:\nUser(id=1, name=سارا)\nنکته: خروجی نمونهٔ درس «Spring Data» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1018,
        "Spring Web",
        "این درس به موضوع «Spring Web» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Spring Web: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Spring Web: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "data class UserDto(val name: String)\n\nfun response(user: UserDto): String = \"\"\"{\"name\":\"${user.name}\"}\"\"\"\n\nfun main() {\n    println(response(UserDto(\"علی\")))\n}\n// Kotlin lesson 1018: Spring Web",
        "خروجی نمونه:\n{\"name\":\"علی\"}\nنکته: خروجی نمونهٔ درس «Spring Web» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1019,
        "REST API Development",
        "این درس به موضوع «REST API Development» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["REST API Development: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "REST API Development: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "fun statusFor(path: String, method: String): Int = when {\n    path == \"/users\" && method == \"GET\" -> 200\n    path == \"/users\" && method == \"POST\" -> 201\n    else -> 404\n}\n\nfun main() {\n    println(statusFor(\"/users\", \"POST\"))\n}\n// Kotlin lesson 1019: REST API Development",
        "خروجی نمونه:\n201\nنکته: خروجی نمونهٔ درس «REST API Development» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1020,
        "Database Integration",
        "این درس به موضوع «Database Integration» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Database Integration: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Database Integration: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "data class Product(val id: Int, val name: String)\n\nfun findByPrefix(products: List<Product>, prefix: String): List<Product> =\n    products.filter { it.name.startsWith(prefix) }\n\nfun main() {\n    val products = listOf(Product(1, \"کتاب\"), Product(2, \"کاغذ\"))\n    println(findByPrefix(products, \"کا\"))\n}\n// Kotlin lesson 1020: Database Integration",
        "خروجی نمونه:\n[Product(id=2, name=کاغذ)]\nنکته: خروجی نمونهٔ درس «Database Integration» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1021,
        "JDBC with Kotlin",
        "این درس به موضوع «JDBC with Kotlin» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["JDBC with Kotlin: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "JDBC with Kotlin: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "// import java.sql.DriverManager\n// val connection = DriverManager.getConnection(url, user, password)\n// connection.use {\n//     val statement = it.prepareStatement(\"SELECT name FROM users WHERE id = ?\")\n//     statement.setInt(1, 1)\n//     val result = statement.executeQuery()\n// }\nfun main() {\n    println(\"JDBC با try-with-resources و PreparedStatement امن است\")\n}\n// Kotlin lesson 1021: JDBC with Kotlin",
        "خروجی نمونه:\nJDBC با try-with-resources و PreparedStatement امن است\nنکته: خروجی نمونهٔ درس «JDBC with Kotlin» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1022,
        "Exposed ORM",
        "این درس به موضوع «Exposed ORM» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Exposed ORM: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Exposed ORM: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "// import org.jetbrains.exposed.sql.Table\n// object Users : Table(\"users\") {\n//     val id = integer(\"id\").autoIncrement()\n//     val name = varchar(\"name\", 50)\n//     override val primaryKey = PrimaryKey(id)\n// }\nfun main() {\n    println(\"Exposed جدول‌ها را با Kotlin DSL توصیف می‌کند\")\n}\n// Kotlin lesson 1022: Exposed ORM",
        "خروجی نمونه:\nExposed جدول‌ها را با Kotlin DSL توصیف می‌کند\nنکته: برای اجرا وابستگی exposed-core و exposed-jdbc لازم است.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1023,
        "SQLDelight",
        "این درس به موضوع «SQLDelight» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["SQLDelight: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "SQLDelight: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "// import app.cash.sqldelight.db.SqlDriver\n// val driver = AndroidSqliteDriver(AppDatabase.Schema, context, \"app.db\")\n// val database = AppDatabase(driver)\nfun main() {\n    println(\"SQLDelight کوئری SQL را در زمان ساخت به Kotlin تولید می‌کند\")\n}\n// Kotlin lesson 1023: SQLDelight",
        "خروجی نمونه:\nSQLDelight کوئری SQL را در زمان ساخت به Kotlin تولید می‌کند\nنکته: برای اجرا پلاگین SQLDelight و driver مناسب لازم است.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1024,
        "Authentication and Authorization",
        "این درس به موضوع «Authentication and Authorization» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Authentication and Authorization: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Authentication and Authorization: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "data class User(val name: String, val roles: Set<String>)\n\nfun canDelete(user: User): Boolean = \"admin\" in user.roles\n\nfun main() {\n    val user = User(\"سارا\", setOf(\"editor\"))\n    println(canDelete(user))\n}\n// Kotlin lesson 1024: Authentication and Authorization",
        "خروجی نمونه:\nfalse\nنکته: خروجی نمونهٔ درس «Authentication and Authorization» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

    add(1025,
        "Server-Side Testing",
        "این درس به موضوع «Server-Side Testing» در بخش بک‌اند و توسعه سمت سرور می‌پردازد. توسعه سمت سرور با Kotlin، Ktor و routing و plugin و authentication و serialization و communication، Spring Boot و DI و Data و Web، طراحی REST API، یکپارچگی پایگاه داده با JDBC، Exposed و SQLDelight، احراز هویت و تست سرور را یاد می‌گیرید.",
        ["Server-Side Testing: قرارداد API، لایه سرویس و لایه داده را جدا طراحی کنید. مفهوم را با یک مثال کوچک تمرین کنید.", "Server-Side Testing: ورودی درخواست را اعتبارسنجی کنید، خطاها را به پاسخ مناسب تبدیل نمایید و اعتبارنامه‌ها را در کد قرار ندهید. خروجی و حالت‌های مرزی را بررسی نمایید.", "تمرین کاربردی: یک endpoint ساده با Ktor یا Spring بسازید، ورودی را اعتبارسنجی و پاسخ JSON برگردانید."],
        "import kotlin.test.assertEquals\n\nfun handler(path: String): Int = if (path == \"/health\") 200 else 404\n\nfun main() {\n    assertEquals(200, handler(\"/health\"))\n    println(\"تست مسیر سرور موفق بود\")\n}\n// Kotlin lesson 1025: Server-Side Testing",
        "خروجی نمونه:\nتست مسیر سرور موفق بود\nنکته: خروجی نمونهٔ درس «Server-Side Testing» را با کد مقایسه کنید.",
        "برای سرویس‌های واقعی از مدیریت پیکربندی، migration، تست یکپارچگی و احراز هویت امن استفاده کنید.",
        "kotlin");

})();
