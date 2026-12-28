COURSE_LESSONS.push(...
[
    {
        "id": "java-user-input",
        "num": "43",
        "title": "Java User Input",
        "group": "Input, Dates and Errors",
        "summary": "برای خواندن ورودی کاربر در برنامه‌های کنسولی از کلاس Scanner (در بستهٔ java.util) یا BufferedReader استفاده می‌شود. Scanner خواندن نوع‌های مختلف را ساده می‌کند و BufferedReader خط‌به‌خط و سریع‌تر است.",
        "points": [
            "Scanner با new Scanner(System.in) ساخته می‌شود و متدهای nextLine برای خط کامل، next برای یک کلمه، nextInt برای عدد صحیح، nextDouble برای اعشار و nextBoolean برای مقدار بولی دارد.",
            "nextInt و nextDouble فقط توکن عددی را می‌خوانند و کاراکتر خط جدید را باقی می‌گذارند؛ اگر بعد از آن nextLine صدا بزنید، خط خالی برمی‌گردد. یک nextLine() اضافه یا خواندن همهٔ ورودی با nextLine و تبدیل دستی به عدد این مشکل را حل می‌کند.",
            "ورودی نامعتبر (مثلاً «abc» برای nextInt) باعث InputMismatchException می‌شود؛ روش امن‌تر خواندن خط با nextLine و تبدیل با Integer.parseInt/Double.parseDouble داخل try/catch یا hasNextInt است.",
            "hasNext و hasNextInt بررسی می‌کنند آیا ورودی دیگری هست و برای پایان تمیز حلقهٔ خواندن مناسب‌اند؛ در حلقه‌های تعاملی همیشه شرط پایان (EOF یا مقدار خروج) را در نظر بگیرید.",
            "Scanner بعد از پایان کار باید بسته شود تا منبع ورودی آزاد شود؛ اما بستن Scanner روی System.in در برنامهٔ بزرگ می‌تواند System.in را هم ببندد، پس معمولاً یک بار در انتهای main این کار را انجام می‌دهید یا از try-with-resources استفاده می‌کنید.",
            "Scanner خواندن از فایل و رشته را هم پشتیبانی می‌کند (new Scanner(new File(...)) یا new Scanner(\"متن\") )؛ برای ورودی حجیم یا حساس به کارایی BufferedReader سریع‌تر است.",
            "BufferedReader با new BufferedReader(new InputStreamReader(System.in)) خط‌به‌خط می‌خواند و readLine() در پایان ورودی null برمی‌گرداند؛ باید IOException را مدیریت کنید.",
            "ورودی کاربر دادهٔ غیرقابل اعتماد است: اعتبارسنجی دامنه، طول و قالب را انجام دهید، از تزریق در SQL/فرمان‌ها جلوگیری کنید و در صورت خطا پیام روشن بدهید."
        ],
        "table": {
            "headers": [
                "متد",
                "خروجی",
                "نکته"
            ],
            "rows": [
                [
                    "nextLine()",
                    "یک خط کامل",
                    "خط جدید را مصرف می‌کند"
                ],
                [
                    "next()",
                    "یک توکن بدون فاصله",
                    "کاراکترهای باقی‌مانده خط را نگه می‌دارد"
                ],
                [
                    "nextInt()",
                    "int",
                    "در ورودی نامعتبر InputMismatchException"
                ],
                [
                    "nextDouble()",
                    "double",
                    "اعشار با نقطه یا بسته به Locale"
                ],
                [
                    "hasNextLine()",
                    "boolean",
                    "بررسی وجود خط بعدی"
                ],
                [
                    "hasNextInt()",
                    "boolean",
                    "بررسی عدد صحیح بودن توکن بعدی"
                ],
                [
                    "BufferedReader.readLine()",
                    "String یا null",
                    "سریع‌تر، نیاز به IOException"
                ],
                [
                    "Close",
                    "scanner.close()",
                    "آزادسازی منبع ورودی"
                ]
            ]
        },
        "code": {
            "caption": "خواندن نام، سن و قد با Scanner",
            "lang": "java",
            "source": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(System.in);\n\n        System.out.print(\"نام خود را وارد کنید: \");\n        String name = scanner.nextLine();\n\n        System.out.print(\"سن: \");\n        int age = scanner.nextInt();\n\n        System.out.print(\"قد (متر): \");\n        double height = scanner.nextDouble();\n        scanner.nextLine(); // مصرف باقی‌ماندهٔ خط\n\n        System.out.print(\"شهر: \");\n        String city = scanner.nextLine();\n\n        System.out.println(\"--- اطلاعات شما ---\");\n        System.out.println(\"نام: \" + name);\n        System.out.println(\"سن: \" + age);\n        System.out.println(\"قد: \" + height);\n        System.out.println(\"شهر: \" + city);\n\n        if (age >= 18) {\n            System.out.println(\"شما بزرگسال هستید.\");\n        } else {\n            System.out.println(\"شما زیر ۱۸ سال هستید.\");\n        }\n\n        scanner.close();\n    }\n}"
        },
        "extra": {
            "caption": "خواندن امن با nextLine، تبدیل عدد و BufferedReader",
            "lang": "java",
            "source": "import java.io.BufferedReader;\nimport java.io.IOException;\nimport java.io.InputStreamReader;\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        // روش 1: Scanner خط‌به‌خط با اعتبارسنجی\n        Scanner scanner = new Scanner(System.in);\n        int age = readInt(scanner, \"سن خود را وارد کنید: \");\n        System.out.println(\"سن ثبت‌شده: \" + age);\n\n        double price = readDouble(scanner, \"قیمت را وارد کنید: \");\n        System.out.printf(\"قیمت با 9%% مالیات: %.2f%n\", price * 1.09);\n\n        // روش 2: BufferedReader\n        BufferedReader reader = new BufferedReader(new InputStreamReader(System.in));\n        System.out.print(\"نام کاربری را بنویسید: \");\n        String username = reader.readLine();\n        if (username == null) {\n            username = \"مهمان\";\n        }\n        System.out.println(\"خوش آمدی \" + username.strip() + \"!\");\n    }\n\n    static int readInt(Scanner scanner, String prompt) {\n        while (true) {\n            System.out.print(prompt);\n            if (!scanner.hasNextLine()) {\n                return 0;\n            }\n            String line = scanner.nextLine().strip();\n            try {\n                return Integer.parseInt(line);\n            } catch (NumberFormatException error) {\n                System.out.println(\"عدد نامعتبر است، دوباره تلاش کنید.\");\n            }\n        }\n    }\n\n    static double readDouble(Scanner scanner, String prompt) {\n        while (true) {\n            System.out.print(prompt);\n            if (!scanner.hasNextLine()) {\n                return 0;\n            }\n            String line = scanner.nextLine().strip().replace(',', '.');\n            try {\n                return Double.parseDouble(line);\n            } catch (NumberFormatException error) {\n                System.out.println(\"عدد اعشاری نامعتبر است.\");\n            }\n        }\n    }\n}"
        },
        "tip": "برای فرم‌های خطی، ورودی را با nextLine بخوانید و خودتان تبدیل و اعتبارسنجی کنید؛ پس از nextInt/nextDouble حتماً خط جدید باقی‌مانده را مصرف کنید و بستن Scanner روی System.in را فقط یک بار و در پایان برنامه انجام دهید."
    },
    {
        "id": "java-date",
        "num": "44",
        "title": "Java Date",
        "group": "Input, Dates and Errors",
        "summary": "جاوا از Java 8 به بعد API مدرن تاریخ و زمان را در بستهٔ java.time ارائه می‌دهد: LocalDate برای تاریخ، LocalTime برای ساعت، LocalDateTime برای هر دو و ZonedDateTime برای منطقهٔ زمانی. این نوع‌ها تغییرناپذیر و ایمن‌تر از Date و Calendar قدیمی هستند.",
        "points": [
            "LocalDate تاریخ بدون زمان و منطقهٔ زمانی (سال، ماه، روز) را نگه می‌دارد؛ LocalDate.now() تاریخ امروز و LocalDate.of(2026, 12, 27) تاریخ مشخص را می‌سازد. LocalDate.parse(\"2026-12-27\") رشتهٔ ISO را می‌خواند.",
            "LocalTime ساعت بدون تاریخ (ساعت، دقیقه، ثانیه، نانوثانیه) را نگه می‌دارد؛ LocalTime.now() یا LocalTime.of(14, 30) نمونه‌های آن هستند.",
            "LocalDateTime ترکیب تاریخ و ساعت بدون منطقهٔ زمانی است؛ ZonedDateTime منطقة زمانی (مثل Asia/Tehran) را نگه می‌دارد و Instant یک لحظهٔ مطلق روی خط زمان (UTC) است.",
            "انواع java.time تغییرناپذیر (Immutable) هستند؛ متدهای plusDays، minusMonths، withYear و ... شیء جدید برمی‌گردانند و شیء اصلی تغییر نمی‌کند.",
            "مقایسه و اختلاف: isBefore، isAfter، isEqual برای مقایسه و Period.between برای اختلاف تاریخ (سال/ماه/روز) و Duration.between برای اختلاف زمان (ساعت/دقیقه/ثانیه) یا ChronoUnit.DAYS.between استفاده می‌شود.",
            "قالب‌بندی با DateTimeFormatter انجام می‌شود: DateTimeFormatter.ofPattern(\"yyyy/MM/dd HH:mm\") و سپس date.format(formatter)؛ برای خواندن رشته از LocalDate.parse(text, formatter) استفاده کنید.",
            "کلاس‌های قدیمی java.util.Date و java.util.Calendar و SimpleDateFormat هنوز در کد قدیمی وجود دارند؛ ماه در Calendar از صفر شروع می‌شود، Date قابل تغییر است و SimpleDateFormat thread-safe نیست. در کد جدید از java.time استفاده کنید.",
            "کاربردها: محاسبهٔ سن، تاریخ سررسید، اعتبار توکن، زمان‌بندی گزارش و مقایسهٔ تاریخ‌ها. برای تبدیل با کد قدیمی از Date.toInstant() و Date.from(instant) استفاده می‌شود."
        ],
        "table": {
            "headers": [
                "کلاس",
                "کاربرد",
                "نمونه"
            ],
            "rows": [
                [
                    "LocalDate",
                    "تاریخ بدون زمان",
                    "LocalDate.now()"
                ],
                [
                    "LocalTime",
                    "ساعت بدون تاریخ",
                    "LocalTime.of(9, 30)"
                ],
                [
                    "LocalDateTime",
                    "تاریخ و ساعت",
                    "LocalDateTime.now()"
                ],
                [
                    "ZonedDateTime",
                    "تاریخ و ساعت با منطقه",
                    "ZonedDateTime.now(ZoneId.of(\"Asia/Tehran\"))"
                ],
                [
                    "Instant",
                    "لحظهٔ UTC",
                    "Instant.now()"
                ],
                [
                    "Period",
                    "اختلاف تاریخ",
                    "Period.between(birth, today)"
                ],
                [
                    "Duration",
                    "اختلاف زمان",
                    "Duration.between(start, end)"
                ],
                [
                    "DateTimeFormatter",
                    "قالب‌بندی و تجزیه",
                    "DateTimeFormatter.ofPattern(\"yyyy/MM/dd\")"
                ],
                [
                    "ChronoUnit",
                    "واحد اختلاف",
                    "ChronoUnit.DAYS.between(a, b)"
                ]
            ]
        },
        "code": {
            "caption": "تاریخ، ساعت، قالب‌بندی و محاسبهٔ سن",
            "lang": "java",
            "source": "import java.time.LocalDate;\nimport java.time.LocalDateTime;\nimport java.time.LocalTime;\nimport java.time.Period;\nimport java.time.format.DateTimeFormatter;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate today = LocalDate.now();\n        LocalTime time = LocalTime.now();\n        LocalDateTime now = LocalDateTime.now();\n\n        LocalDate birthday = LocalDate.of(2000, 3, 21);\n        LocalDate nextWeek = today.plusWeeks(1);\n        LocalDate parsed = LocalDate.parse(\"2026-12-27\");\n\n        DateTimeFormatter dateFormat = DateTimeFormatter.ofPattern(\"yyyy/MM/dd\");\n        DateTimeFormatter dateTimeFormat = DateTimeFormatter.ofPattern(\"yyyy/MM/dd HH:mm:ss\");\n\n        System.out.println(\"امروز: \" + today.format(dateFormat));\n        System.out.println(\"ساعت: \" + time.withNano(0));\n        System.out.println(\"اکنون: \" + now.format(dateTimeFormat));\n        System.out.println(\"هفتهٔ بعد: \" + nextWeek.format(dateFormat));\n        System.out.println(\"تاریخ تجزیه‌شده: \" + parsed);\n\n        Period age = Period.between(birthday, today);\n        System.out.println(\"سن: \" + age.getYears() + \" سال، \"\n                + age.getMonths() + \" ماه، \" + age.getDays() + \" روز\");\n\n        System.out.println(\"birthday قبل از امروز است؟ \" + birthday.isBefore(today));\n        System.out.println(\"امروز leap است؟ \" + today.isLeapYear());\n        System.out.println(\"آخر ماه جاری: \" + today.withDayOfMonth(today.lengthOfMonth()));\n    }\n}"
        },
        "extra": {
            "caption": "منطقهٔ زمانی، Instant، Duration و API قدیمی Date",
            "lang": "java",
            "source": "import java.time.Duration;\nimport java.time.Instant;\nimport java.time.LocalDate;\nimport java.time.ZoneId;\nimport java.time.ZoneOffset;\nimport java.time.ZonedDateTime;\nimport java.time.format.DateTimeFormatter;\nimport java.time.temporal.ChronoUnit;\nimport java.util.Date;\n\npublic class Main {\n    public static void main(String[] args) {\n        ZoneId tehranZone = ZoneId.of(\"Asia/Tehran\");\n        ZonedDateTime tehran = ZonedDateTime.now(tehranZone);\n        ZonedDateTime utc = tehran.withZoneSameInstant(ZoneOffset.UTC);\n\n        System.out.println(\"تهران: \" + tehran.format(DateTimeFormatter.ofPattern(\"yyyy/MM/dd HH:mm\")));\n        System.out.println(\"UTC: \" + utc.format(DateTimeFormatter.ofPattern(\"yyyy/MM/dd HH:mm\")));\n\n        Instant start = Instant.now();\n        long sum = 0;\n        for (int i = 1; i <= 1_000_000; i++) {\n            sum += i;\n        }\n        Instant end = Instant.now();\n        Duration elapsed = Duration.between(start, end);\n        System.out.println(\"جمع: \" + sum);\n        System.out.println(\"زمان اجرا: \" + elapsed.toMillis() + \" میلی‌ثانیه\");\n\n        LocalDate firstDay = LocalDate.of(2026, 1, 1);\n        LocalDate lastDay = LocalDate.of(2026, 12, 27);\n        long days = ChronoUnit.DAYS.between(firstDay, lastDay);\n        System.out.println(\"فاصله: \" + days + \" روز\");\n\n        Date legacy = new Date();\n        Instant legacyInstant = legacy.toInstant();\n        localDateTimeView(legacyInstant);\n    }\n\n    static void localDateTimeView(Instant instant) {\n        ZonedDateTime local = instant.atZone(ZoneId.of(\"Asia/Tehran\"));\n        System.out.println(\"از Date قدیمی: \" + local.format(DateTimeFormatter.ofPattern(\"yyyy-MM-dd HH:mm\")));\n    }\n}"
        },
        "tip": "در کد جدید همیشه از java.time استفاده کنید و نوع‌ها را تغییرناپذیر به خاطر بسپارید؛ برای ذخیرهٔ زمان دقیق سرور از Instant و برای نمایش به کاربر از ZonedDateTime با منطقهٔ زمانی مناسب استفاده کنید."
    },
    {
        "id": "java-errors",
        "summary": "خطاها در جاوا سه دسته‌اند: خطاهای زمان کامپایل (نحو و نوع)، خطاهای زمان اجرا (استثناها و Errorها) و خطاهای منطقی. این درس نمای کلی خطاها و شیوهٔ درست واکنش به آن‌ها را نشان می‌دهد.",
        "points": [
            "خطای زمان کامپایل: خطای نحو، نوع نامعتبر، دسترسی یا import اشتباه که کامپایلر با شماره خط گزارش می‌دهد؛ برنامه تا رفع آن اجرا نمی‌شود.",
            "خطای زمان اجرا: هنگام کار برنامه رخ می‌دهد (مثل تقسیم بر صفر یا دسترسی به null) و اگر مدیریت نشود، برنامه با stack trace متوقف می‌شود.",
            "سلسله‌مراتب Throwable: Error برای خطاهای جدی JVM (مثل OutOfMemoryError) و Exception برای شرایط قابل مدیریت؛ Exceptionها به checked (باید catch/throws شوند) و unchecked (RuntimeException) تقسیم می‌شوند.",
            "مدیریت درست: استثنا را نبلعید، پیام و علت را حفظ کنید، برای ورودی نامعتبر IllegalArgumentException را زودتر پرتاب کنید و خطا را در سطح مناسب ترجمه کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Compile-time Error",
                    "نحو، نوع، دسترسی",
                    "پیش از اجرا توسط javac"
                ],
                [
                    "Runtime Exception",
                    "NullPointerException، ArithmeticException",
                    "زیرکلاس RuntimeException"
                ],
                [
                    "Checked Exception",
                    "IOException، SQLException",
                    "باید catch یا throws شود"
                ],
                [
                    "Error",
                    "OutOfMemoryError، StackOverflowError",
                    "معمولاً غیرقابل بازیابی"
                ],
                [
                    "منطق برنامه",
                    "خروجی نادرست بدون پیام خطا",
                    "با تست و بررسی مرزها پیدا می‌شود"
                ]
            ]
        },
        "code": {
            "caption": "مدیریت خطای زمان اجرا با try/catch/finally",
            "source": "public class Main {\n    static int divide(int a, int b) {\n        if (b == 0) {\n            throw new IllegalArgumentException(\"مقسوم‌علیه نمی‌تواند صفر باشد\");\n        }\n        return a / b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"شروع برنامه\");\n        try {\n            System.out.println(\"18 / 3 = \" + divide(18, 3));\n            System.out.println(\"18 / 0 = \" + divide(18, 0));\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطای ورودی: \" + error.getMessage());\n        } finally {\n            System.out.println(\"فاز finally همیشه اجرا می‌شود\");\n        }\n        System.out.println(\"برنامه ادامه پیدا کرد\");\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "نمونهٔ خطای null و دسترسی به اندیس نامعتبر",
            "source": "public class Main {\n    public static void main(String[] args) {\n        try {\n            int[] numbers = new int[3];\n            numbers[5] = 10;\n        } catch (ArrayIndexOutOfBoundsException error) {\n            System.out.println(\"اندیس نامعتبر: \" + error.getMessage());\n        }\n\n        try {\n            String text = null;\n            System.out.println(text.length());\n        } catch (NullPointerException error) {\n            System.out.println(\"دسترسی به شیء null رخ داد\");\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای خطاهای قابل پیش‌بینی مثل ورودی نامعتبر از استثنا استفاده کنید؛ خطاهای برنامه‌نویسی را با تست و assert زودتر آشکار کنید.",
        "num": "45",
        "title": "Java Errors",
        "group": "Input, Dates and Errors"
    },
    {
        "id": "java-debugging",
        "summary": "اشکال‌زدایی (Debugging) یعنی پیدا کردن علت ریشه‌ای رفتار نادرست. ابزارهای اصلی عبارت‌اند از خواندن stack trace، چاپ مقادیر، breakpoint و اجرای گام‌به‌گام در IDE.",
        "points": [
            "خواندن stack trace: از پایین به بالا یا از پیام استثنا شروع کنید؛ نوع استثنا، پیام، نام کلاس و شماره خط دقیقاً محل خطا را نشان می‌دهند.",
            "Breakpoint و اجرای گام‌به‌گام: در IDE روی خط موردنظر breakpoint بگذارید و با Step Over، Step Into و Step Out اجرا را کنترل کنید.",
            "Watch و Evaluate: مقدار متغیرها و عبارت‌ها را حین اجرا ببینید و با شرط روی breakpoint فقط وقتی مقدار خاصی رخ داد متوقف شوید.",
            "چاپ و لاگ‌گیری: وقتی debugger در دسترس نیست، مقادیر ورودی و میانی را با System.out یا Logger چاپ کنید؛ بعد از رفع مشکل چاپ‌های اضافی را حذف کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Stack Trace",
                    "نوع خطا، پیام، خط وقوع",
                    "از خط اول یا آخرین فراخوانی خودتان شروع کنید"
                ],
                [
                    "Breakpoint",
                    "توقف در خط مشخص",
                    "در IDE با کلیک روی حاشیهٔ خط"
                ],
                [
                    "Conditional Breakpoint",
                    "توقف فقط با شرط",
                    "مثلاً i == 10"
                ],
                [
                    "Watch / Evaluate",
                    "دیدن مقدار متغیر",
                    "برای بررسی حلقه و شرط‌ها"
                ],
                [
                    "Logging",
                    "ثبت رخدادها",
                    "برای برنامه‌های واقعی بهتر از println"
                ]
            ]
        },
        "code": {
            "caption": "ردیابی خطا با stack trace و مدیریت آن",
            "source": "public class Main {\n    static double average(int[] numbers) {\n        int sum = 0;\n        for (int number : numbers) {\n            sum += number;\n        }\n        return (double) sum / numbers.length;\n    }\n\n    public static void main(String[] args) {\n        int[][] cases = {{10, 20, 30}, {}};\n        for (int[] numbers : cases) {\n            try {\n                System.out.println(\"میانگین: \" + average(numbers));\n            } catch (ArithmeticException error) {\n                System.out.println(\"نوع خطا: \" + error.getClass().getSimpleName());\n                System.out.println(\"پیام: \" + error.getMessage());\n                StackTraceElement place = error.getStackTrace()[0];\n                System.out.println(\"محل: \" + place);\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "چاپ مقادیر میانی و بررسی شرط‌ها",
            "source": "public class Main {\n    static int factorial(int n) {\n        if (n < 0) {\n            throw new IllegalArgumentException(\"n باید نامنفی باشد\");\n        }\n        int result = 1;\n        for (int i = 2; i <= n; i++) {\n            if (i <= 4) {\n                System.out.println(\"debug: i=\" + i + \", result=\" + result);\n            }\n            result *= i;\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println(\"5! = \" + factorial(5));\n            System.out.println(factorial(-1));\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"ورودی نامعتبر: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "قبل از تغییر کد، خطا را با کوچک‌ترین ورودی بازتولید کنید؛ پس از اصلاح، همان سناریو و یک سناریوی مرزی دیگر را دوباره آزمایش کنید.",
        "num": "46",
        "title": "Java Debugging",
        "group": "Input, Dates and Errors"
    },
    {
        "id": "java-exceptions",
        "summary": "استثناها مکانیزم گزارش و مدیریت خطاهای زمان اجرا در جاوا هستند. این درس ساختار try/catch/finally، تفاوت checked و unchecked، پرتاب استثنا با throw/throws و ساخت استثنای سفارشی را آموزش می‌دهد.",
        "points": [
            "Checked در برابر unchecked: استثناهای checked (مثل IOException) باید catch یا در امضای متد با throws اعلام شوند؛ uncheckedها (زیرکلاس RuntimeException) نیازی به اعلام ندارند.",
            "ساختار try/catch/finally: کد try اجرا می‌شود، در صورت پرتاب استثنای منطبق catch اجرا می‌شود و finally در هر حالت (حتی return یا پرتاب دوباره) اجرا می‌شود.",
            "throw و throws: با throw یک نمونهٔ استثنا پرتاب کنید؛ با throws در امضای متد اعلام کنید که متد ممکن است آن را پرتاب کند و مسئولیت به فراخواننده منتقل می‌شود.",
            "استثنای سفارشی: با extends Exception (checked) یا RuntimeException (unchecked) کلاس خطای دامنه بسازید و پیام و cause را به سازندهٔ والد بدهید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "try/catch/finally",
                    "try { } catch (IOException e) { } finally { }",
                    "finally همیشه اجرا می‌شود"
                ],
                [
                    "throw",
                    "throw new IllegalArgumentException();",
                    "پرتاب استثنا در نقطهٔ خطا"
                ],
                [
                    "throws",
                    "void read() throws IOException",
                    "اعلام در امضای متد"
                ],
                [
                    "Checked",
                    "IOException، SQLException",
                    "باید مدیریت یا اعلام شود"
                ],
                [
                    "Unchecked",
                    "NullPointerException، IllegalArgumentException",
                    "معمولاً خطای برنامه‌نویس"
                ],
                [
                    "Custom Exception",
                    "class MyException extends Exception",
                    "مدیریت خطاهای دامنه"
                ]
            ]
        },
        "code": {
            "caption": "استثنای سفارشی برای برداشت از حساب",
            "source": "class InsufficientFundsException extends Exception {\n    private final double amount;\n\n    InsufficientFundsException(double amount) {\n        super(\"موجودی کافی نیست؛ کمبود: \" + amount);\n        this.amount = amount;\n    }\n\n    double getAmount() {\n        return amount;\n    }\n}\n\npublic class Main {\n    static double balance = 100_000;\n\n    static void withdraw(double amount) throws InsufficientFundsException {\n        if (amount > balance) {\n            throw new InsufficientFundsException(amount - balance);\n        }\n        balance -= amount;\n    }\n\n    public static void main(String[] args) {\n        try {\n            withdraw(40_000);\n            System.out.println(\"موجودی: \" + balance);\n            withdraw(90_000);\n        } catch (InsufficientFundsException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        } finally {\n            System.out.println(\"موجودی نهایی: \" + balance);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "throw/throws و استثنای checked",
            "source": "import java.io.IOException;\n\npublic class Main {\n    static void validateAge(int age) throws IOException {\n        if (age < 0 || age > 150) {\n            throw new IOException(\"سن نامعتبر: \" + age);\n        }\n        System.out.println(\"سن معتبر: \" + age);\n    }\n\n    public static void main(String[] args) {\n        int[] ages = {25, -3};\n        for (int age : ages) {\n            try {\n                validateAge(age);\n            } catch (IOException error) {\n                System.out.println(\"گرفته شد: \" + error.getMessage());\n            } finally {\n                System.out.println(\"بررسی سن \" + age + \" تمام شد\");\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای هر try کوچک‌ترین محدودهٔ ممکن را انتخاب کنید و در catch نوع استثنای واقعی را بگیرید؛ catch(Exception) فقط در مرزهای برنامه یا سرویس مناسب است.",
        "num": "47",
        "title": "Java Exceptions",
        "group": "Input, Dates and Errors"
    },
    {
        "id": "java-multiple-exceptions",
        "summary": "از جاوا ۷ می‌توان چند نوع استثنا را در یک بلوک catch با عملگر | مدیریت کرد. این ویژگی کد تکراری را کم می‌کند و زمانی مفید است که واکنش یکسانی برای چند خطا دارید.",
        "points": [
            "نحو multi-catch: catch (NumberFormatException | ArrayIndexOutOfBoundsException e) { ... }؛ هر نوع باید مستقل و بدون رابطهٔ ارث‌بری باشد.",
            "متغیر e در multi-catch به‌صورت ضمنی final است و نمی‌توان آن را تغییر داد؛ نوع آن common supertype مانند Exception است.",
            "ترتیب catchها: در catchهای جداگانه همیشه خاص را قبل از عام بنویسید؛ نوشتن catch(Exception) قبل از catch(IOException) خطای کامپایل می‌دهد.",
            "انتخاب سبک: اگر واکنش به هر خطا متفاوت است از catchهای جدا استفاده کنید و اگر رفتار مشترک دارند multi-catch کوتاه‌تر و خواناتر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "نحو",
                    "catch (A | B e)",
                    "چند نوع در یک بلوک"
                ],
                [
                    "متغیر e",
                    "ضمنی final",
                    "قابل تغییر نیست"
                ],
                [
                    "ترتیب",
                    "خاص قبل از عام",
                    "جلوگیری از کد غیرقابل دسترسی"
                ],
                [
                    "کاربرد",
                    "پردازش ورودی نامعتبر",
                    "واکنش یکسان به چند خطا"
                ]
            ]
        },
        "code": {
            "caption": "multi-catch برای تبدیل و اندیس آرایه",
            "source": "public class Main {\n    static int parseElement(String text, int index) {\n        int[] data = {Integer.parseInt(text)};\n        return data[index];\n    }\n\n    public static void main(String[] args) {\n        String[] inputs = {\"42\", \"abc\", \"7\"};\n        int[] indexes = {0, 0, 3};\n        for (int i = 0; i < inputs.length; i++) {\n            try {\n                int value = parseElement(inputs[i], indexes[i]);\n                System.out.println(\"نتیجه: \" + value);\n            } catch (NumberFormatException | ArrayIndexOutOfBoundsException error) {\n                System.out.println(\"خطای داده: \" + error.getClass().getSimpleName()\n                        + \" -> \" + error.getMessage());\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "catchهای جدا و ترتیب خاص به عام",
            "source": "public class Main {\n    static int read(String text) {\n        return Integer.parseInt(text.trim());\n    }\n\n    public static void main(String[] args) {\n        String[] values = {\"15\", \"  \", \"xyz\"};\n        for (String value : values) {\n            try {\n                System.out.println(\"عدد: \" + read(value));\n            } catch (NumberFormatException error) {\n                System.out.println(\"عدد نامعتبر: [\" + value + \"]\");\n            } catch (RuntimeException error) {\n                System.out.println(\"خطای دیگر: \" + error.getMessage());\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "catchهای جدا را از خاص به عام مرتب کنید؛ برای خطاهایی که یکسان مدیریت می‌شوند multi-catch بنویسید تا تکرار کم شود.",
        "num": "48",
        "title": "Java Multiple Exceptions",
        "group": "Input, Dates and Errors"
    },
    {
        "id": "java-try-with-resources",
        "summary": "try-with-resources منابعی را که AutoCloseable هستند (فایل‌ها، خواننده‌ها، Scanner و جریان‌ها) به‌صورت خودکار می‌بندد؛ حتی وقتی استثنایی رخ دهد. این درس نحو، ترتیب بسته‌شدن و نکات آن را توضیح می‌دهد.",
        "points": [
            "شرط استفاده: منبع باید AutoCloseable یا Closeable باشد؛ کلاس‌های BufferedReader، FileReader، Scanner و Streamها این شرط را دارند.",
            "نحو: منبع را داخل پرانتز try تعریف کنید: try (BufferedReader reader = ...) { ... } و برای چند منبع آن‌ها را با ; جدا کنید.",
            "ترتیب بستن: منابع به ترتیب معکوس ساخت بسته می‌شوند؛ اگر بستن منبع استثنا بدهد به‌صورت suppressed exception به استثنای اصلی اضافه می‌شود.",
            "مزیت بر finally: کد کوتاه‌تر و امن‌تر است و فراموش کردن close یا خطای close در finally را حذف می‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "AutoCloseable",
                    "متد close()",
                    "برای هر منبعی که باید آزاد شود"
                ],
                [
                    "چند منبع",
                    "try (A a = ...; B b = ...)",
                    "بسته‌شدن معکوس"
                ],
                [
                    "Suppressed",
                    "addSuppressed",
                    "خطای close خطای اصلی را پنهان نمی‌کند"
                ],
                [
                    "مزیت",
                    "بدون finally دستی",
                    "کد خواناتر و امن‌تر"
                ]
            ]
        },
        "code": {
            "caption": "خواندن خطوط با منبع خودبسته‌شو",
            "source": "import java.io.BufferedReader;\nimport java.io.IOException;\nimport java.io.StringReader;\n\npublic class Main {\n    public static void main(String[] args) {\n        String content = \"خط اول\\nخط دوم\\nخط سوم\";\n        try (BufferedReader reader = new BufferedReader(new StringReader(content))) {\n            String line;\n            int number = 1;\n            while ((line = reader.readLine()) != null) {\n                System.out.println(number++ + \": \" + line);\n            }\n        } catch (IOException error) {\n            System.out.println(\"خطای خواندن: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "بسته‌شدن منبع در صورت وقوع استثنا",
            "source": "public class Main {\n    static class Resource implements AutoCloseable {\n        private final String name;\n\n        Resource(String name) {\n            this.name = name;\n            System.out.println(\"باز شد: \" + name);\n        }\n\n        @Override\n        public void close() {\n            System.out.println(\"بسته شد: \" + name);\n        }\n    }\n\n    public static void main(String[] args) {\n        try (Resource first = new Resource(\"اول\");\n             Resource second = new Resource(\"دوم\")) {\n            System.out.println(\"داخل try\");\n            throw new IllegalStateException(\"خطای عمدی\");\n        } catch (IllegalStateException error) {\n            System.out.println(\"گرفته شد: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "هر منبعی مانند فایل، Scanner یا Connection را در try-with-resources قرار دهید تا بستن آن تضمین شود؛ از finally برای بستن دستی فقط در کدهای قدیمی استفاده کنید.",
        "num": "49",
        "title": "Java try-with-resources",
        "group": "Input, Dates and Errors"
    }
]
);
