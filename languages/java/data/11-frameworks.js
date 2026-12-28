COURSE_LESSONS.push(...
[
    {
        "id": "spring-boot-tutorial",
        "num": "87",
        "title": "Spring Boot Tutorial",
        "group": "Frameworks",
        "summary": "فریم‌ورک‌ها زیرساخت آمادهٔ ساخت برنامه‌های جاوا را فراهم می‌کنند؛ Spring Boot محبوب‌ترین فریم‌ورک برای ساخت APIهای REST و سرویس‌های وب است. در این درس یک برنامهٔ Spring Boot با Spring Initializr می‌سازید، کنترلر REST می‌نویسید، آن را اجرا می‌کنید و با curl تست می‌کنید.",
        "points": [
            "Spring Boot Tutorial: Spring Boot بر پایهٔ Spring ساخته شده و با «پیکربندی بر اساس قرارداد» (Convention over Configuration)، Starterها، Auto-Configuration و سرور تعبیه‌شده (Tomcat) راه‌اندازی برنامه‌های مستقل را ساده می‌کند.",
            "Spring Boot Tutorial: برای شروع از Spring Initializr (start.spring.io) یا IDE استفاده کنید؛ گزینه‌های Maven، زبان Java، نسخهٔ Java (مثلاً 21)، Group و Artifact و وابستگی Spring Web را انتخاب کنید. ساختار پروژه شامل src/main/java برای کد، src/main/resources/application.properties برای تنظیمات و pom.xml است.",
            "Spring Boot Tutorial: وابستگی اصلی وب در Spring Boot 4 (مانند 4.2.1.RELEASE) به‌صورت spring-boot-starter-webmvc است (در نسخه‌های 3.x با نام spring-boot-starter-web شناخته می‌شد) و شامل Spring MVC، Jackson برای JSON و Tomcat تعبیه‌شده است. Plugin به نام spring-boot-maven-plugin بستهٔ اجرایی (Fat Jar) می‌سازد.",
            "Spring Boot Tutorial: کلاس اصلی با @SpringBootApplication علامت‌گذاری می‌شود و SpringApplication.run(Application.class, args) برنامه را راه‌اندازی می‌کند. @SpringBootApplication شامل @Configuration، @EnableAutoConfiguration و @ComponentScan است و اجزای package و زیرpackageهای همان کلاس را اسکن می‌کند.",
            "Spring Boot Tutorial: @RestController برای ساخت APIهای JSON/متن به کار می‌رود؛ @GetMapping، @PostMapping، @PutMapping و @DeleteMapping مسیرها را تعریف می‌کنند. @RequestParam پارامتر پرس‌وجو (مثل /hello?name=Ali) و @PathVariable بخشی از مسیر (مثل /users/{id}) را می‌خواند.",
            "Spring Boot Tutorial: اگر متد کنترلر یک شیء (POJO/record) برگرداند، Jackson آن را به JSON تبدیل می‌کند. @RequestBody بدنهٔ JSON درخواست POST/PUT را به شیء تبدیل می‌کند و @ResponseStatus کد وضعیت HTTP را تعیین می‌کند.",
            "Spring Boot Tutorial: اجرا با ./mvnw spring-boot:run (در ویندوز mvnw.cmd spring-boot:run) یا mvn spring-boot:run؛ ساخت بسته با ./mvnw package و اجرا با java -jar target/demo-0.0.1-SNAPSHOT.jar. پورت پیش‌فرض 8080 است و با server.port=9090 در application.properties تغییر می‌کند.",
            "Spring Boot Tutorial: تست API با مرورگر یا curl: curl \"http://localhost:8080/hello?name=Ali\" و curl http://localhost:8080/api/users/5. Spring Boot 4 برای تست، starter اختصاصی spring-boot-starter-webmvc-test (به‌جای spring-boot-starter-test قدیمی) را پیشنهاد می‌دهد؛ مدیریت خطا با @RestControllerAdvice و اعتبارسنجی با spring-boot-starter-validation انجام می‌شود.",
            "Spring Boot Tutorial: نکات امنیتی و عملی: اطلاعات حساس (رمز دیتابیس، API Key) را در application.properties داخل مخزن قرار ندهید و از متغیرهای محیطی استفاده کنید؛ CORS، احراز هویت و HTTPS را برای محیط واقعی تنظیم کنید و وابستگی‌ها را به‌روز نگه دارید."
        ],
        "table": {
            "headers": [
                "جزء",
                "نقش",
                "نمونه"
            ],
            "rows": [
                [
                    "Spring Initializr",
                    "ساخت اسکلت پروژه",
                    "start.spring.io"
                ],
                [
                    "spring-boot-starter-parent",
                    "مدیریت نسخهٔ وابستگی‌ها",
                    "نسخهٔ 4.2.1.RELEASE"
                ],
                [
                    "spring-boot-starter-webmvc",
                    "REST، Spring MVC، Jackson، Tomcat",
                    "وابستگی اصلی وب"
                ],
                [
                    "@SpringBootApplication",
                    "راه‌اندازی و اسکن اجزا",
                    "کلاس DemoApplication"
                ],
                [
                    "@RestController",
                    "تعریف API",
                    "return \"سلام\""
                ],
                [
                    "@GetMapping / @RequestParam",
                    "مسیر و پارامتر پرس‌وجو",
                    "/hello?name=Ali"
                ],
                [
                    "@PathVariable",
                    "پارامتر مسیر",
                    "/api/greet/{name}"
                ],
                [
                    "@RequestBody / record",
                    "دریافت و برگرداندن JSON",
                    "POST /api/users"
                ],
                [
                    "application.properties",
                    "تنظیمات برنامه",
                    "server.port=9090"
                ],
                [
                    "mvnw / spring-boot-maven-plugin",
                    "اجرا و ساخت Jar",
                    "./mvnw spring-boot:run"
                ]
            ]
        },
        "code": {
            "caption": "کلاس اصلی Spring Boot با یک کنترلر REST",
            "lang": "java",
            "source": "package com.example.demo;\n\nimport org.springframework.boot.SpringApplication;\nimport org.springframework.boot.autoconfigure.SpringBootApplication;\nimport org.springframework.web.bind.annotation.GetMapping;\nimport org.springframework.web.bind.annotation.PathVariable;\nimport org.springframework.web.bind.annotation.PostMapping;\nimport org.springframework.web.bind.annotation.RequestBody;\nimport org.springframework.web.bind.annotation.RequestParam;\nimport org.springframework.web.bind.annotation.RestController;\n\nimport java.util.ArrayList;\nimport java.util.List;\nimport java.util.concurrent.atomic.AtomicLong;\n\n@SpringBootApplication\n@RestController\npublic class DemoApplication {\n    private final List<User> users = new ArrayList<>();\n    private final AtomicLong nextId = new AtomicLong(1);\n\n    public static void main(String[] args) {\n        SpringApplication.run(DemoApplication.class, args);\n    }\n\n    @GetMapping(\"/\")\n    public String home() {\n        return \"سلام Spring Boot!\";\n    }\n\n    @GetMapping(\"/hello\")\n    public String hello(@RequestParam(defaultValue = \"دنیا\") String name) {\n        return \"سلام \" + name + \"!\";\n    }\n\n    @GetMapping(\"/api/greet/{name}\")\n    public String greet(@PathVariable String name) {\n        return \"خوش آمدی \" + name + \"!\";\n    }\n\n    @PostMapping(\"/api/users\")\n    public User addUser(@RequestBody User user) {\n        User saved = new User(nextId.getAndIncrement(), user.name());\n        users.add(saved);\n        return saved;\n    }\n\n    @GetMapping(\"/api/users\")\n    public List<User> getUsers() {\n        return users;\n    }\n\n    record User(long id, String name) {\n    }\n}"
        },
        "extra": {
            "caption": "فایل pom.xml تولیدشده با Spring Initializr (Spring Boot 4.2.1.RELEASE)",
            "lang": "xml",
            "source": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<project xmlns=\"http://maven.apache.org/POM/4.0.0\"\n         xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n         xsi:schemaLocation=\"http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd\">\n    <modelVersion>4.0.0</modelVersion>\n\n    <parent>\n        <groupId>org.springframework.boot</groupId>\n        <artifactId>spring-boot-starter-parent</artifactId>\n        <version>4.2.1.RELEASE</version>\n        <relativePath/>\n    </parent>\n\n    <groupId>com.example</groupId>\n    <artifactId>demo</artifactId>\n    <version>0.0.1-SNAPSHOT</version>\n    <name>demo</name>\n    <description>Spring Boot sample project</description>\n\n    <properties>\n        <java.version>21</java.version>\n    </properties>\n\n    <dependencies>\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-webmvc</artifactId>\n        </dependency>\n\n        <dependency>\n            <groupId>org.springframework.boot</groupId>\n            <artifactId>spring-boot-starter-webmvc-test</artifactId>\n            <scope>test</scope>\n        </dependency>\n    </dependencies>\n\n    <build>\n        <plugins>\n            <plugin>\n                <groupId>org.springframework.boot</groupId>\n                <artifactId>spring-boot-maven-plugin</artifactId>\n            </plugin>\n        </plugins>\n    </build>\n</project>"
        },
        "tip": "برای شروع یک پروژهٔ جدید از Spring Initializr استفاده کنید تا pom.xml و Maven Wrapper درست تولید شوند؛ در Spring Boot 4 وابستگی وب را با نام spring-boot-starter-webmvc اضافه کنید و APIها را با curl یا Postman تست کنید. در این محیط Maven نصب نیست، بنابراین این درس به‌صورت متن و XML بررسی شده و اجرای واقعی Spring Boot نیاز به شبکه و Maven دارد."
    }
]
);
