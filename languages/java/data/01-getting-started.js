COURSE_LESSONS.push(...
[
    {
        "id": "java-home",
        "summary": "به دورهٔ جاوا خوش آمدید. این دوره ۱۲۶ درس را در ۱۲ گروه از مبانی زبان تا شیءگرایی، فایل‌ها، ساختار داده، مفاهیم پیشرفته و Spring Boot پوشش می‌دهد و هر درس با مثال‌های اجرایی همراه است.",
        "points": [
            "هدف دوره: یادگیری گام‌به‌گام جاوا از نوشتن اولین برنامه تا ساخت API با Spring Boot و حل تمرین‌های پرتکرار.",
            "نقشهٔ راه: ۶ درس مقدماتی، ۷ درس متغیر و نوع داده، ۵ درس کنترل جریان، ۶ درس آرایه و متد، ۱۸ درس شیءگرایی، ۷ درس ورودی/تاریخ/خطا، ۲ درس حل مسئله و پروژه، ۱۱ درس فایل و جریان‌ها، ۱۶ درس ساختار داده، ۸ درس پیشرفته، ۱ درس Spring Boot و ۳۹ درس How To's.",
            "پیش‌نیازها: نصب JDK نسخهٔ ۱۷ یا بالاتر (در این محیط JDK 27) و یک ویرایشگر مانند IntelliJ IDEA یا VS Code؛ همهٔ نمونه‌کدها با javac قابل کامپایل‌اند.",
            "روش مطالعه: هر درس را بخوانید، کد را خودتان اجرا کنید، خروجی را با کد مقایسه کنید و سپس تمرین‌های مرزی مانند ورودی خالی، صفر و مقدار تکراری را آزمایش کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Getting Started",
                    "درس‌های ۱ تا ۶",
                    "آشنایی با جاوا، نصب، نحو، خروجی و کامنت"
                ],
                [
                    "Variables and Data Types",
                    "درس‌های ۷ تا ۱۳",
                    "متغیر، نوع داده، تبدیل نوع، عملگر، رشته، ریاضی و بولی"
                ],
                [
                    "Control Flow",
                    "درس‌های ۱۴ تا ۱۸",
                    "شرط‌ها، switch و حلقه‌ها"
                ],
                [
                    "Arrays and Methods",
                    "درس‌های ۱۹ تا ۲۴",
                    "آرایه، متد، پارامتر، overloading، دامنه و بازگشت"
                ],
                [
                    "Object-Oriented Programming",
                    "درس‌های ۲۵ تا ۴۲",
                    "کلاس، شیء، ارث‌بری، چندریختی، انتزاع و enum"
                ],
                [
                    "Input, Dates and Errors",
                    "درس‌های ۴۳ تا ۴۹",
                    "Scanner، تاریخ، خطا، debugging و استثناها"
                ],
                [
                    "Problem Solving and Projects",
                    "درس‌های ۵۰ تا ۵۱",
                    "منطق و تست، دو پروژهٔ کنسولی"
                ],
                [
                    "File Handling and I/O Streams",
                    "درس‌های ۵۲ تا ۶۲",
                    "فایل با Files و جریان‌های بایتی/کاراکتری"
                ],
                [
                    "Data Structures",
                    "درس‌های ۶۳ تا ۷۸",
                    "List، Set، Map، Iterator و الگوریتم‌ها"
                ],
                [
                    "Advanced Java",
                    "درس‌های ۷۹ تا ۸۶",
                    "Wrapper، Generics، Annotation، Regex، Thread، Lambda، Optional و Sorting"
                ],
                [
                    "Frameworks",
                    "درس ۸۷",
                    "Spring Boot و ساخت API"
                ],
                [
                    "Java How To's",
                    "درس‌های ۸۸ تا ۱۲۶",
                    "۳۹ الگوریتم و کار پرتکرار با مثال کامل"
                ]
            ]
        },
        "code": {
            "caption": "اولین برنامهٔ جاوا: Hello World",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"سلام دنیا!\");\n        System.out.println(\"Welcome to the Java course.\");\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "چاپ اطلاعات جاوا و محیط اجرا",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n        System.out.println(\"2 + 3 = \" + (2 + 3));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای یادگیری جاوا کد را فقط نخوانید؛ هر مثال را اجرا کنید و با تغییر ورودی یا شرط‌ها رفتار آن را ببینید.",
        "num": "1",
        "title": "Java HOME",
        "group": "Getting Started"
    },
    {
        "id": "java-introduction",
        "num": "2",
        "title": "Java Introduction",
        "group": "Getting Started",
        "summary": "جاوا یک زبان برنامه‌نویسی عمومی، شی‌گرا و چندسکویی است که در سال ۱۹۹۵ توسط Sun Microsystems معرفی شد و امروزه توسط Oracle توسعه می‌یابد. برنامهٔ جاوا ابتدا به Bytecode کامپایل و سپس روی JVM اجرا می‌شود؛ همین ویژگی آن را برای وب، اندروید، سرورها و سیستم‌های سازمانی محبوب کرده است.",
        "points": [
            "جاوا زبانی شی‌گرا، ایستا-نوع (Statically Typed) و کامپایل‌شونده است؛ یعنی نوع متغیرها پیش از اجرا بررسی می‌شود و خطاهای نوعی در زمان کامپایل مشخص می‌شوند.",
            "فرایند اجرا دو مرحله دارد: javac فایل منبع .java را به Bytecode در فایل .class تبدیل می‌کند و JVM آن را اجرا می‌کند.",
            "شعار «یک‌بار بنویس، همه‌جا اجرا کن» به این معناست که Bytecode روی هر پلتفرمی که JVM دارد اجرا می‌شود؛ خود JVM برای هر سیستم‌عامل جداگانه پیاده‌سازی شده است.",
            "JDK شامل JRE و ابزارهای توسعه مانند javac است؛ JRE شامل JVM و کتابخانه‌های اجرایی است و JVM ماشین مجازی اجرای Bytecode است.",
            "هر برنامهٔ قابل‌اجرا باید یک متد main با امضای public static void main(String[] args) داشته باشد؛ این متد نقطهٔ شروع اجرای برنامه است.",
            "جاوا مدیریت حافظهٔ خودکار دارد؛ Garbage Collector اشیای بدون ارجاع را آزاد می‌کند و برنامه‌نویس نیازی به آزادسازی دستی حافظه ندارد.",
            "کاربردهای رایج جاوا: برنامه‌های سروری و سازمانی، Spring Boot، اپلیکیشن‌های اندروید، ابزارهای Big Data مثل Hadoop و Kafka، سیستم‌های بانکی و بازی‌سازی.",
            "نام فایل باید با نام کلاس public مطابقت داشته باشد؛ برای کلاس public class Main نام فایل باید Main.java باشد."
        ],
        "table": {
            "headers": [
                "اصطلاح",
                "توضیح",
                "نقش"
            ],
            "rows": [
                [
                    "JDK",
                    "Java Development Kit",
                    "کامپایلر javac، JVM و کتابخانه‌های توسعه"
                ],
                [
                    "JRE",
                    "Java Runtime Environment",
                    "اجرای برنامه‌های کامپایل‌شده"
                ],
                [
                    "JVM",
                    "Java Virtual Machine",
                    "اجرای Bytecode روی سیستم‌عامل"
                ],
                [
                    ".java",
                    "فایل منبع",
                    "کد جاوا که برنامه‌نویس می‌نویسد"
                ],
                [
                    ".class",
                    "فایل Bytecode",
                    "خروجی کامپایلر javac"
                ],
                [
                    "main",
                    "نقطهٔ ورود",
                    "متد شروع اجرای برنامه"
                ]
            ]
        },
        "code": {
            "caption": "اولین برنامهٔ جاوا و چاپ متن در خروجی",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"سلام جاوا!\");\n        System.out.println(\"Java runs on the JVM.\");\n        System.out.println(\"2 + 3 = \" + (2 + 3));\n    }\n}"
        },
        "extra": {
            "caption": "نمایش اطلاعات محیط اجرا و متغیرها",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        String language = \"Java\";\n        int version = 27;\n        boolean platformIndependent = true;\n\n        System.out.println(\"زبان: \" + language);\n        System.out.println(\"نسخهٔ JDK: \" + version);\n        System.out.println(\"مستقل از سکو؟ \" + platformIndependent);\n        System.out.println(\"نسخهٔ JVM: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"سیستم‌عامل: \" + System.getProperty(\"os.name\"));\n    }\n}"
        },
        "tip": "برای شروع کافی است JDK را نصب کنید و یک فایل Main.java بسازید؛ Java نصب‌شده در این محیط نسخهٔ 27 است، اما بیشتر مفاهیم این دوره روی Java 17 و بالاتر هم کار می‌کنند."
    },
    {
        "id": "java-get-started",
        "num": "3",
        "title": "Java Get Started",
        "group": "Getting Started",
        "summary": "برای نوشتن و اجرای برنامهٔ جاوا به JDK نیاز دارید. پس از نصب، با دستورهای java و javac نسخه را بررسی می‌کنید، فایل Main.java را می‌سازید، کامپایل می‌کنید و برنامه را اجرا می‌کنید.",
        "points": [
            "JDK را از سایت رسمی Oracle یا توزیع‌های آزاد مانند OpenJDK/Temurin نصب کنید و متغیر PATH را طوری تنظیم کنید که java و javac در ترمینال در دسترس باشند.",
            "نسخهٔ نصب‌شده را با java -version و javac -version بررسی کنید؛ هر دو باید نسخهٔ یکسانی نشان دهند.",
            "فایل کد را با پسوند .java و هم‌نام با کلاس public ذخیره کنید؛ مثلاً public class Main در فایل Main.java.",
            "کامپایل با javac Main.java انجام می‌شود و فایل Main.class را تولید می‌کند.",
            "اجرا با java Main انجام می‌شود؛ نام کلاس را بدون پسوند .class بنویسید.",
            "اگر کلاس داخل package باشد، باید ساختار پوشه‌ها را رعایت کرد و برنامه را با نام کامل کلاس اجرا کرد؛ در این دوره برای سادگی از package استفاده نمی‌کنیم.",
            "IDEهایی مانند IntelliJ IDEA، Eclipse و VS Code کار کامپایل و اجرا را ساده می‌کنند، اما دانستن دستورهای ترمینال ضروری است.",
            "برای اجرای مستقیم فایل منبع در نسخه‌های جدید می‌توان از java Main.java استفاده کرد، اما روش استاندارد آموزشی همچنان javac و java است."
        ],
        "table": {
            "headers": [
                "دستور",
                "کار",
                "نمونه"
            ],
            "rows": [
                [
                    "java -version",
                    "نمایش نسخهٔ JVM",
                    "java -version"
                ],
                [
                    "javac -version",
                    "نمایش نسخهٔ کامپایلر",
                    "javac -version"
                ],
                [
                    "javac Main.java",
                    "کامپایل فایل منبع",
                    "تولید Main.class"
                ],
                [
                    "java Main",
                    "اجرای کلاس",
                    "java Main"
                ],
                [
                    "java Main arg1",
                    "اجرا با آرگومان",
                    "args[0] برابر arg1"
                ],
                [
                    "java Main.java",
                    "اجرای مستقیم فایل منبع",
                    "در JDK 11+"
                ]
            ]
        },
        "code": {
            "caption": "فایل Main.java برای کامپایل و اجرا",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"برنامه با موفقیت اجرا شد.\");\n        System.out.println(\"نام کلاس: Main\");\n    }\n}"
        },
        "extra": {
            "caption": "خواندن آرگومان‌های خط فرمان",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"تعداد آرگومان‌ها: \" + args.length);\n        for (int i = 0; i < args.length; i++) {\n            System.out.println(\"آرگومان \" + i + \": \" + args[i]);\n        }\n\n        if (args.length == 0) {\n            System.out.println(\"آرگومانی داده نشده است.\");\n        }\n    }\n}"
        },
        "tip": "اگر خطای «class not found» گرفتید، از پوشه‌ای که فایل .class در آن است اجرا کنید یا نام کامل کلاس را همراه package بنویسید."
    },
    {
        "id": "java-syntax",
        "num": "4",
        "title": "Java Syntax",
        "group": "Getting Started",
        "summary": "نحو جاوا بر ساختار کلاس، متد و دستورها استوار است. در این درس قاعده‌های نوشتن کلاس و متد main، نقطه‌ویرگول پایان دستور، بلوک‌های آکولادی، حساسیت به حروف بزرگ و کوچک و تفاوت دستور با عبارت را یاد می‌گیرید.",
        "points": [
            "Syntax: هر برنامهٔ جاوا در کلاس تعریف می‌شود؛ نام کلاس public باید با نام فایل یکسان باشد و بدنهٔ کلاس داخل آکولاد {} قرار می‌گیرد.",
            "Syntax: جاوا به حروف بزرگ و کوچک حساس است؛ Main با main و System با system متفاوت‌اند. کلمات کلیدی مانند public، class، static و void با حروف کوچک نوشته می‌شوند.",
            "Syntax: متد main امضای ثابت public static void main(String[] args) دارد؛ تغییر کوچک در این امضا باعث می‌شود JVM نقطهٔ شروع را پیدا نکند.",
            "Syntax: فاصله‌ها و خطوط خالی برای خوانایی‌اند و بر اجرا اثر ندارند؛ می‌توان چند دستور را با فاصله در یک خط نوشت، اما خوانایی کاهش می‌یابد.",
            "Statements: دستور (Statement) یک عمل کامل است و با نقطه‌ویرگول ; پایان می‌یابد؛ مانند اعلان متغیر، انتساب، فراخوانی متد یا return.",
            "Statements: عبارت (Expression) مقداری تولید می‌کند؛ مثل 2 + 3 یا name.toUpperCase(). ترکیب عبارت داخل دستور قرار می‌گیرد.",
            "Statements: بلوک { } چند دستور را در یک محدودهٔ اجرایی گروه‌بندی می‌کند و در کلاس، متد، if، for و try استفاده می‌شود.",
            "Statements: هر دستور باید در جای مجاز خود باشد؛ نوشتن دستور اجرایی مستقیم درون بدنهٔ کلاس (خارج از متد) خطای کامپایل می‌دهد."
        ],
        "table": {
            "headers": [
                "جزء",
                "نقش",
                "نمونه"
            ],
            "rows": [
                [
                    "public class Main",
                    "اعلان کلاس اصلی",
                    "نام فایل Main.java"
                ],
                [
                    "public static void main",
                    "نقطهٔ شروع اجرا",
                    "String[] args"
                ],
                [
                    "{ }",
                    "بلوک دستورها",
                    "بدنهٔ کلاس یا متد"
                ],
                [
                    ";",
                    "پایان دستور",
                    "int x = 5;"
                ],
                [
                    "// یا /* */",
                    "کامنت",
                    "توضیح برای انسان"
                ],
                [
                    "عبارت",
                    "تولید مقدار",
                    "x + y، setName(\"Ali\")"
                ]
            ]
        },
        "code": {
            "caption": "ساختار کلاس، متد و چند دستور ساده",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        int a = 10;\n        int b = 5;\n        int sum = a + b;\n\n        System.out.println(\"a = \" + a);\n        System.out.println(\"b = \" + b);\n        System.out.println(\"sum = \" + sum);\n\n        if (sum > 10) {\n            System.out.println(\"sum بزرگ‌تر از 10 است.\");\n        }\n    }\n}"
        },
        "extra": {
            "caption": "دستورها، عبارت‌ها و بلوک‌های تودرتو",
            "lang": "java",
            "source": "public class Main {\n    static int square(int n) {\n        return n * n;\n    }\n\n    public static void main(String[] args) {\n        int x = 4;                  // دستور اعلان و مقداردهی\n        int result = square(x) + 1; // عبارت داخل دستور\n\n        System.out.println(\"x = \" + x);\n        System.out.println(\"square(x) + 1 = \" + result);\n\n        {\n            int local = 99;\n            System.out.println(\"داخل بلوک: \" + local);\n        }\n\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(\"تکرار \" + i);\n        }\n    }\n}"
        },
        "tip": "برای خوانایی، هر دستور را در یک خط بنویسید و آکولادها را هم‌تراز کنید؛ خطای Missing semicolon یا class error معمولاً از همین جزئیات ساده می‌آید."
    },
    {
        "id": "java-output",
        "num": "5",
        "title": "Java Output",
        "group": "Getting Started",
        "summary": "در جاوا با System.out.println و System.out.print متن و مقدار چاپ می‌شود و با printf یا String.format می‌توان قالب‌بندی دقیق‌تری انجام داد. در این درس چاپ متن، چاپ اعداد و ترکیب آن‌ها را تمرین می‌کنید.",
        "points": [
            "Print Text: برای چاپ متن از System.out.println(\"متن\") استفاده می‌شود؛ println پس از چاپ خط جدید اضافه می‌کند.",
            "Print Text: تفاوت print و println این است که print خط جدید نمی‌افزاید؛ برای شکستن خط می‌توان از println خالی یا System.lineSeparator() استفاده کرد.",
            "Print Text: متن‌ها داخل علامت نقل‌قول دوتایی \" قرار می‌گیرند و می‌توان با عملگر + چند متن را به هم چسباند.",
            "Print Text: printf یا System.out.format برای قالب‌بندی استفاده می‌شود؛ مشخصه‌هایی مثل %s برای رشته، %d برای عدد صحیح و %.2f برای دو رقم اعشار.",
            "Print Numbers: اگر عدد را داخل نقل‌قول بگذارید رشته است و محاسبه نمی‌شود؛ مثلاً \"2 + 3\" متن است اما 2 + 3 مقدار 5 دارد.",
            "Print Numbers: در ترکیب متن و عدد با +، اگر یکی از طرفین رشته باشد نتیجه رشته است؛ عبارت عددی را داخل پرانتز بگذارید تا اول محاسبه شود.",
            "Print Numbers: System.out.println(10 / 3) خروجی 3 می‌دهد چون تقسیم صحیح است؛ برای نتیجهٔ اعشاری از 10.0 / 3 استفاده کنید.",
            "Print Numbers: Text Block با سه علامت نقل‌قول سه‌گانه برای متن چندخطی مناسب است و در Java 15+ در دسترس است."
        ],
        "table": {
            "headers": [
                "دستور",
                "رفتار",
                "نمونه"
            ],
            "rows": [
                [
                    "System.out.print",
                    "چاپ بدون خط جدید",
                    "System.out.print(\"Hi \")"
                ],
                [
                    "System.out.println",
                    "چاپ با خط جدید",
                    "System.out.println(\"Hello\")"
                ],
                [
                    "System.out.printf",
                    "چاپ قالب‌بندی‌شده",
                    "System.out.printf(\"%.2f\", 3.14159)"
                ],
                [
                    "String.format",
                    "ساخت رشتهٔ قالب‌بندی‌شده",
                    "String.format(\"%05d\", 42)"
                ],
                [
                    "\"متن\" + عدد",
                    "تبدیل عدد به رشته و الحاق",
                    "\"Age: \" + 20"
                ],
                [
                    "(2 + 3)",
                    "محاسبه پیش از الحاق",
                    "\"Sum: \" + (2 + 3)"
                ]
            ]
        },
        "code": {
            "caption": "چاپ متن، عدد و ترکیب آن‌ها",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"سلام دنیا!\");\n        System.out.print(\"این \");\n        System.out.print(\"در یک خط \");\n        System.out.println(\"چاپ می‌شود.\");\n\n        System.out.println(42);\n        System.out.println(3.14);\n        System.out.println(2 + 3);\n        System.out.println(\"2 + 3 = \" + (2 + 3));\n        System.out.println(10 / 3);\n        System.out.println(10.0 / 3);\n\n        System.out.printf(\"نام: %s | سن: %d | معدل: %.2f%n\", \"سارا\", 20, 18.756);\n        String formatted = String.format(\"کد: %04d\", 7);\n        System.out.println(formatted);\n    }\n}"
        },
        "extra": {
            "caption": "قالب‌بندی پیشرفته و متن چندخطی",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        String textBlock = \"\"\"\n                خط اول\n                خط دوم\n                خط سوم\"\"\";\n        System.out.println(textBlock);\n\n        System.out.printf(\"چپ‌چین: [%-10s]%n\", \"Java\");\n        System.out.printf(\"راست‌چین: [%10s]%n\", \"Java\");\n        System.out.printf(\"عدد اعشاری: [%08.2f]%n\", 12.5);\n        System.out.printf(\"هگز: %x | باینری: %s%n\", 255, Integer.toBinaryString(10));\n        System.out.printf(\"درصد: %.1f%%%n\", 87.5);\n\n        int price = 1250000;\n        System.out.println(String.format(\"قیمت: %,d تومان\", price));\n    }\n}"
        },
        "tip": "برای خروجی کاربرپسند از printf و String.format استفاده کنید و مراقب باشید در println(\"Total: \" + 2 + 3) نتیجه \"Total: 23\" است، نه 5."
    },
    {
        "id": "java-comments",
        "num": "6",
        "title": "Java Comments",
        "group": "Getting Started",
        "summary": "کامنت‌ها توضیح‌های انسان‌خوان برای توضیح منطق، مستندسازی API و غیرفعال کردن موقت کد هستند. جاوا سه شکل کامنت تک‌خطی، چندخطی و Javadoc دارد.",
        "points": [
            "کامنت تک‌خطی با // شروع می‌شود و تا پایان خط ادامه دارد؛ برای توضیح کوتاه یک خط مناسب است.",
            "کامنت چندخطی با /* شروع و با */ پایان می‌یابد و می‌تواند چند خط را بپوشاند؛ کامنت‌های چندخطی تودرتو پشتیبانی نمی‌شوند.",
            "کامنت Javadoc با /** شروع می‌شود و با ابزار javadoc به مستندات HTML تبدیل می‌شود؛ برای کلاس‌ها، متدها و فیلدهای public کاربرد دارد.",
            "تگ‌های رایج Javadoc شامل @param برای پارامترها، @return برای مقدار بازگشتی، @throws برای استثناها و @author/@since برای اطلاعات نسخه است.",
            "کامنت برای توضیح «چرا»ی تصمیم‌ها مفید است؛ کد خوب باید خودش «چه کاری» انجام می‌دهد را روشن نشان دهد و کامنت صرفاً تکرار کد بی‌ارزش است.",
            "می‌توان با کامنت کردن موقتاً بخشی از کد را غیرفعال کرد، اما کد مرده را بهتر است حذف کرد تا کد اصلی تمیز بماند.",
            "کامنت‌ها در زمان کامپایل نادیده گرفته می‌شوند و بر عملکرد برنامه اثر ندارند؛ فقط اندازهٔ فایل منبع را کمی تغییر می‌دهند.",
            "در متن‌های چندخطی (Text Block) می‌توان از // و /* */ به‌عنوان متن معمولی استفاده کرد؛ آن‌ها داخل رشته تفسیر نمی‌شوند."
        ],
        "table": {
            "headers": [
                "نوع",
                "نحو",
                "کاربرد"
            ],
            "rows": [
                [
                    "تک‌خطی",
                    "// توضیح",
                    "توضیح کوتاه یا غیرفعال‌سازی یک خط"
                ],
                [
                    "چندخطی",
                    "/* توضیح */",
                    "توضیح چندخطی یا غیرفعال‌سازی بلوک"
                ],
                [
                    "Javadoc",
                    "/** @param ... */",
                    "تولید مستندات HTML با javadoc"
                ],
                [
                    "تگ @param",
                    "@param name توضیح",
                    "توضیح پارامتر متد"
                ],
                [
                    "تگ @return",
                    "@return توضیح",
                    "توضیح مقدار بازگشتی"
                ],
                [
                    "تگ @throws",
                    "@throws Exception توضیح",
                    "توضیح استثنای پرتاب‌شده"
                ]
            ]
        },
        "code": {
            "caption": "سه نوع کامنت و مستندسازی یک متد",
            "lang": "java",
            "source": "/**\n * برنامهٔ نمونه برای نمایش انواع کامنت در جاوا.\n */\npublic class Main {\n    /**\n     * جمع دو عدد صحیح را محاسبه می‌کند.\n     *\n     * @param a عدد اول\n     * @param b عدد دوم\n     * @return حاصل جمع a و b\n     */\n    static int add(int a, int b) {\n        // محاسبهٔ جمع و بازگرداندن نتیجه\n        return a + b;\n    }\n\n    public static void main(String[] args) {\n        // فراخوانی متد و چاپ نتیجه\n        int result = add(4, 5);\n\n        /*\n         * این یک کامنت چندخطی است.\n         * می‌تواند چندین خط توضیح داشته باشد.\n         */\n        System.out.println(\"4 + 5 = \" + result);\n    }\n}"
        },
        "extra": {
            "caption": "کامنت برای توضیح تصمیم‌ها و غیرفعال‌سازی موقت",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        double price = 100.0;\n        int percent = 20;\n\n        // از ضرب در (100 - percent) / 100.0 استفاده می‌کنیم تا تقسیم صحیح رخ ندهد.\n        double finalPrice = price * (100 - percent) / 100.0;\n\n        // System.out.println(\"قیمت اصلی: \" + price);\n        System.out.println(\"قیمت با تخفیف: \" + finalPrice);\n\n        String note = \"این // کامنت نیست و متن رشته است\";\n        System.out.println(note);\n\n        /*\n        int removed = 1;\n        System.out.println(removed);\n        */\n    }\n}"
        },
        "tip": "برای مستندسازی API از Javadoc استفاده کنید و برای توضیح کد روزمره کامنت کوتاه بنویسید؛ کامنت‌های طولانی که کد را تکرار می‌کنند به‌سرعت قدیمی می‌شوند."
    }
]
);
