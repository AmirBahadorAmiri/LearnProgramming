COURSE_LESSONS.push(...
[
    {
        "id": "java-if-else",
        "num": "14",
        "title": "Java If...Else",
        "group": "Control Flow",
        "summary": "دستورهای شرطی جریان اجرای برنامه را بر اساس درستی یا نادرستی یک عبارت boolean تغییر می‌دهند. در این درس if، else، else if، شرط سه‌شرطی، if تودرتو و ترکیب شرط‌ها با عملگرهای منطقی را یاد می‌گیرید.",
        "points": [
            "If: دستور if یک بلوک کد را فقط وقتی اجرا می‌کند که شرط داخل پرانتز true باشد؛ مانند if (score >= 50) { System.out.println(\"قبول\"); }.",
            "Else: اگر شرط if نادرست باشد، بلوک else اجرا می‌شود. else باید بلافاصله بعد از if یا زنجیرهٔ else if بیاید و شرط نمی‌گیرد.",
            "Else If: برای بررسی چند حالت به‌ترتیب از else if استفاده می‌شود؛ اولین شرط درست اجرا می‌شود و بقیه بررسی نمی‌شوند. ترتیب شرط‌ها مهم است، مثلاً بازه‌های عددی را از خاص به عام یا با AND دقیق بنویسید.",
            "Short Hand If...Else: عملگر سه‌شرطی ?: جای if/else کوتاه را می‌گیرد: String result = score >= 50 ? \"قبول\" : \"مردود\";. این شکل برای عبارت‌های ساده مناسب است و نباید خوانایی را قربانی کند.",
            "Nested If: می‌توان داخل یک if یا else، if دیگری نوشت؛ برای خوانایی بیشتر می‌توان از else if یا بلوک‌های جداگانه استفاده کرد و از تودرتویی بیش از حد پرهیز کرد.",
            "Logical Operators: با && هر دو شرط باید درست باشند، با || دست‌کم یک شرط و با ! شرط معکوس می‌شود. ارزیابی کوتاه‌مدار باعث می‌شود بخش دوم در صورت عدم نیاز اجرا نشود؛ مثلاً name != null && name.isEmpty() ایمن است.",
            "Real-Life Examples: در سیستم نمره‌دهی، تعیین سطح دانشجو، محاسبهٔ تخفیف، بررسی سن برای ورود و انتخاب پیام مناسب بر اساس وضعیت کاربر از if/else استفاده می‌شود.",
            "قواعد مهم: شرط باید boolean باشد (عدد به‌جای شرط پذیرفته نمی‌شود)، آکولادها برای بلوک چنددستوری الزامی‌اند و بهتر است حتی برای یک دستور هم نوشته شوند تا خطاهای بعدی کاهش یابد."
        ],
        "table": {
            "headers": [
                "زیرموضوع",
                "نحو",
                "کاربرد"
            ],
            "rows": [
                [
                    "If",
                    "if (condition) { ... }",
                    "اجرای شرطی یک بلوک"
                ],
                [
                    "Else",
                    "if (...) { ... } else { ... }",
                    "حالت جایگزین"
                ],
                [
                    "Else If",
                    "if (...) {} else if (...) {} else {}",
                    "چند حالت به‌ترتیب"
                ],
                [
                    "Short Hand If...Else",
                    "condition ? value1 : value2",
                    "انتخاب یک مقدار"
                ],
                [
                    "Nested If",
                    "if (a) { if (b) { ... } }",
                    "شرط داخل شرط"
                ],
                [
                    "Logical Operators",
                    "&& || !",
                    "ترکیب و نفی شرط‌ها"
                ],
                [
                    "Real-Life Examples",
                    "نمره، تخفیف، دسترسی",
                    "تصمیم‌گیری کاربردی"
                ]
            ]
        },
        "code": {
            "caption": "if، else، else if و شرط سه‌شرطی",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        int score = 78;\n\n        // If / Else\n        if (score >= 50) {\n            System.out.println(\"نتیجه: قبول\");\n        } else {\n            System.out.println(\"نتیجه: مردود\");\n        }\n\n        // Else If\n        char grade;\n        if (score >= 90) {\n            grade = 'A';\n        } else if (score >= 80) {\n            grade = 'B';\n        } else if (score >= 70) {\n            grade = 'C';\n        } else if (score >= 60) {\n            grade = 'D';\n        } else {\n            grade = 'F';\n        }\n        System.out.println(\"نمرهٔ حرفی: \" + grade);\n\n        // Short Hand If...Else\n        String status = score >= 50 ? \"قبول\" : \"مردود\";\n        int bonus = score >= 85 ? 10 : 0;\n        System.out.println(\"وضعیت: \" + status + \" | امتیاز اضافه: \" + bonus);\n    }\n}"
        },
        "extra": {
            "caption": "if تودرتو، عملگرهای منطقی و مثال واقعی تخفیف",
            "lang": "java",
            "source": "public class Main {\n    static double calculateDiscount(int age, boolean member, double total) {\n        if (total < 100000) {\n            return 0;\n        }\n\n        if (member) {\n            if (age >= 60) {\n                return total * 0.25;\n            } else {\n                return total * 0.15;\n            }\n        } else if (age >= 60) {\n            return total * 0.10;\n        } else {\n            return total * 0.05;\n        }\n    }\n\n    public static void main(String[] args) {\n        double total = 500000;\n        double discount = calculateDiscount(65, true, total);\n\n        System.out.println(\"مبلغ خرید: \" + total);\n        System.out.println(\"تخفیف: \" + discount);\n        System.out.println(\"مبلغ نهایی: \" + (total - discount));\n\n        String username = null;\n        boolean empty = username != null && username.isBlank();\n        System.out.println(\"نام خالی است؟ \" + empty);\n\n        int hour = 22;\n        String greeting;\n        if (hour < 12) {\n            greeting = \"صبح بخیر\";\n        } else if (hour < 18) {\n            greeting = \"عصر بخیر\";\n        } else {\n            greeting = \"شب بخیر\";\n        }\n        System.out.println(greeting);\n    }\n}"
        },
        "tip": "برای انتخاب بین دو مقدار ساده از ?: استفاده کنید، اما منطق‌های چندمرحله‌ای را با if/else if و نام‌گذاری روشن بنویسید؛ شرط‌ها را طوری مرتب کنید که حالت‌های خاص‌تر اول بررسی شوند."
    },
    {
        "id": "java-switch",
        "num": "15",
        "title": "Java Switch",
        "group": "Control Flow",
        "summary": "دستور switch یک متغیر یا عبارت را با چند مقدار ثابت مقایسه می‌کند و متناسب با آن یک شاخه را اجرا می‌کند. این درس نحو کلاسیک با break و شکل جدید switch expression با -> و yield را نشان می‌دهد.",
        "points": [
            "Switch: مقدار switch می‌تواند byte، short، char، int، String، enum یا نوع‌های پوششی متناظر باشد؛ long، float و double پشتیبانی نمی‌شوند.",
            "Switch: در نحو کلاسیک هر case با : شروع می‌شود. اگر break نباشد، اجرا به case بعدی سرریز می‌کند (Fall-through)؛ این رفتار گاهی عمدی است، اما معمولاً منبع خطاست.",
            "Switch: شاخهٔ default زمانی اجرا می‌شود که هیچ case مطابقت نداشته باشد؛ قرار دادن آن در انتها رایج است ولی می‌تواند در جای دیگری هم باشد.",
            "Switch: چند مقدار را می‌توان در یک case گروه کرد (case 1: case 2:) یا در شکل جدید با کاما نوشت: case 1, 2 -> ...",
            "Switch Expression: از Java 14 به بعد می‌توان از switch به‌عنوان عبارت مقداردار استفاده کرد؛ شاخه‌های -> نتیجه تولید می‌کنند، fall-through ندارند و switch باید کامل (Covering all cases) باشد.",
            "Switch Expression: برای بلوک چندخطی در شاخهٔ -> از yield مقدار; استفاده می‌شود. در switch expression معمولاً default لازم است مگر اینکه همهٔ حالت‌های enum پوشش داده شوند.",
            "Switch: برای enum و String خوانایی خوبی دارد؛ اما برای بازه‌های عددی بزرگ یا شرط‌های پیچیده if/else بهتر است.",
            "Switch: کامپایلر مقادیر case را ثابت (Compile-time constant) می‌خواهد؛ متغیر معمولی یا عبارت غیرثابت مجاز نیست."
        ],
        "table": {
            "headers": [
                "شکل",
                "نحو",
                "نکته"
            ],
            "rows": [
                [
                    "کلاسیک",
                    "case 1: ... break;",
                    "نیاز به break برای جلوگیری از fall-through"
                ],
                [
                    "گروهی",
                    "case 1, 2 -> ...",
                    "چند مقدار در یک شاخه"
                ],
                [
                    "default",
                    "default: ...",
                    "حالت بدون تطابق"
                ],
                [
                    "Switch Expression",
                    "int x = switch (day) { ... };",
                    "تولید مقدار"
                ],
                [
                    "yield",
                    "case 2 -> { yield 10; }",
                    "بازگشت مقدار از بلوک"
                ],
                [
                    "String",
                    "switch (name) { case \"Ali\": ... }",
                    "مقایسهٔ محتوای رشته"
                ],
                [
                    "Enum",
                    "switch (level) { case HIGH -> ... }",
                    "نام enum بدون کلاس"
                ],
                [
                    "fall-through",
                    "حذف break",
                    "اجرای caseهای بعدی"
                ]
            ]
        },
        "code": {
            "caption": "switch کلاسیک و switch expression",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        int day = 4;\n\n        // switch کلاسیک\n        switch (day) {\n            case 1:\n                System.out.println(\"شنبه\");\n                break;\n            case 2:\n                System.out.println(\"یکشنبه\");\n                break;\n            case 3:\n                System.out.println(\"دوشنبه\");\n                break;\n            case 4:\n                System.out.println(\"سه‌شنبه\");\n                break;\n            case 5:\n                System.out.println(\"چهارشنبه\");\n                break;\n            default:\n                System.out.println(\"روز دیگر\");\n        }\n\n        // switch expression با ->\n        String dayName = switch (day) {\n            case 1, 2, 3, 4, 5 -> \"روز کاری\";\n            case 6, 7 -> \"آخر هفته\";\n            default -> \"نامعتبر\";\n        };\n        System.out.println(\"نوع روز: \" + dayName);\n\n        // String در switch\n        String color = \"green\";\n        switch (color) {\n            case \"red\":\n                System.out.println(\"توقف\");\n                break;\n            case \"green\":\n                System.out.println(\"عبور\");\n                break;\n            case \"yellow\":\n                System.out.println(\"احتیاط\");\n                break;\n            default:\n                System.out.println(\"ناشناخته\");\n        }\n    }\n}"
        },
        "extra": {
            "caption": "switch expression، yield و enum",
            "lang": "java",
            "source": "public class Main {\n    enum Priority { LOW, MEDIUM, HIGH, URGENT }\n\n    static String responseTime(Priority priority) {\n        return switch (priority) {\n            case URGENT -> \"فوری: کمتر از 1 ساعت\";\n            case HIGH -> \"بالا: کمتر از 4 ساعت\";\n            case MEDIUM -> {\n                int hours = 24;\n                yield \"متوسط: \" + hours + \" ساعت\";\n            }\n            case LOW -> \"پایین: 3 روز\";\n        };\n    }\n\n    public static void main(String[] args) {\n        for (Priority priority : Priority.values()) {\n            System.out.println(priority + \" -> \" + responseTime(priority));\n        }\n\n        int month = 4;\n        int days = switch (month) {\n            case 1, 3, 5, 7, 8, 10, 12 -> 31;\n            case 4, 6, 9, 11 -> 30;\n            case 2 -> 28;\n            default -> throw new IllegalArgumentException(\"ماه نامعتبر: \" + month);\n        };\n        System.out.println(\"ماه \" + month + \" دارد \" + days + \" روز\");\n\n        int score = 87;\n        String grade = switch (score / 10) {\n            case 10, 9 -> \"A\";\n            case 8 -> \"B\";\n            case 7 -> \"C\";\n            case 6 -> \"D\";\n            default -> \"F\";\n        };\n        System.out.println(\"نمره: \" + grade);\n    }\n}"
        },
        "tip": "در کد جدید switch expression را ترجیح دهید چون fall-through و خطاهای فراموش‌شدن break را حذف می‌کند؛ برای منطق‌های بازه‌ای پیچیده همچنان if/else خواناتر است."
    },
    {
        "id": "java-while-loop",
        "num": "16",
        "title": "Java While Loop",
        "group": "Control Flow",
        "summary": "حلقه‌های while و do/while تا وقتی شرط برقرار است دستورها را تکرار می‌کنند. تفاوت اصلی آن‌ها این است که while ممکن است اصلاً اجرا نشود، اما do/while حداقل یک‌بار اجرا می‌شود.",
        "points": [
            "While Loop: ساختار while (condition) { ... } شرط را قبل از هر تکرار بررسی می‌کند؛ اگر شرط از ابتدا false باشد، بدنه اصلاً اجرا نمی‌شود.",
            "While Loop: باید داخل حلقه مقداری که شرط را تغییر می‌دهد به‌روزرسانی شود؛ فراموش کردن آن حلقهٔ بی‌پایان می‌سازد. شرط را طوری بنویسید که در نهایت false شود.",
            "Do/While Loop: ساختار do { ... } while (condition); بدنه را یک‌بار اجرا و سپس شرط را بررسی می‌کند؛ این الگو برای منوها، دریافت ورودی تا زمان معتبر بودن و پردازش‌های «حداقل یک‌بار» مناسب است.",
            "Do/While Loop: انتهای do/while نقطه‌ویرگول دارد؛ اگر آن را فراموش کنید خطای کامپایل می‌گیرید. شرط نیز باید boolean باشد.",
            "Real-Life Examples: در بازی‌ها تا وقتی جان بازیکن بیشتر از صفر است حلقه ادامه دارد؛ در سیستم پرداخت تا وقتی مبلغ باقی‌مانده صفر نشده یا کاربر انصراف نداده حلقه تکرار می‌شود؛ در اعتبارسنجی فرم تا وقتی ورودی معتبر نشده دوباره درخواست می‌شود.",
            "در حلقه‌های وابسته به داده‌های واقعی، بزرگ‌ترین عدد، مجموع اعداد خوانده‌شده یا شمارش تلاش‌ها را می‌توان با متغیر انباشتگر (Accumulator) نگه داشت.",
            "برای جلوگیری از حلقهٔ بی‌پایان در کد واقعی، حداکثر تعداد تلاش یا شرط توقف امن (مثل attempts < 5) اضافه کنید.",
            "while برای شرایط نامعلوم در تعداد تکرار بهتر است؛ اگر تعداد تکرار مشخص است برای این کار از حلقهٔ for استفاده کنید."
        ],
        "table": {
            "headers": [
                "نوع",
                "بررسی شرط",
                "حداقل اجرا",
                "مناسب برای"
            ],
            "rows": [
                [
                    "while",
                    "قبل از هر تکرار",
                    "صفر بار",
                    "شرط نامعلوم و وابسته به داده"
                ],
                [
                    "do/while",
                    "بعد از هر تکرار",
                    "یک بار",
                    "منو، اعتبارسنجی، پردازش حداقلی"
                ],
                [
                    "به‌روزرسانی",
                    "تغییر متغیر شرط",
                    "—",
                    "جلوگیری از حلقهٔ بی‌پایان"
                ],
                [
                    "break",
                    "خروج فوری",
                    "—",
                    "توقف زودهنگام"
                ],
                [
                    "continue",
                    "پرش به بررسی بعدی",
                    "—",
                    "رد کردن یک تکرار"
                ]
            ]
        },
        "code": {
            "caption": "حلقه‌های while و do/while",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        // While Loop\n        int count = 1;\n        while (count <= 5) {\n            System.out.println(\"شمارش: \" + count);\n            count++;\n        }\n\n        // شرط از ابتدا نادرست است\n        int skipped = 10;\n        while (skipped < 5) {\n            System.out.println(\"این خط اجرا نمی‌شود\");\n            skipped++;\n        }\n\n        // Do/While Loop: حداقل یک بار\n        int number = 10;\n        do {\n            System.out.println(\"do/while اجرا شد: \" + number);\n            number++;\n        } while (number < 5);\n\n        System.out.println(\"مقدار نهایی number: \" + number);\n    }\n}"
        },
        "extra": {
            "caption": "مثال واقعی: جمع اعداد و اعتبارسنجی با سقف تلاش",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        // جمع اعداد 1 تا 10\n        int i = 1;\n        int sum = 0;\n        while (i <= 10) {\n            sum += i;\n            i++;\n        }\n        System.out.println(\"جمع 1 تا 10: \" + sum);\n\n        // بزرگ‌ترین رقم یک عدد\n        int value = 58392;\n        int largestDigit = 0;\n        int temp = Math.abs(value);\n        while (temp > 0) {\n            int digit = temp % 10;\n            if (digit > largestDigit) {\n                largestDigit = digit;\n            }\n            temp /= 10;\n        }\n        System.out.println(\"بزرگ‌ترین رقم \" + value + \": \" + largestDigit);\n\n        // اعتبارسنجی شبیه‌سازی‌شده با do/while و سقف تلاش\n        String[] attempts = {\"\", \"123\", \"java2026\"};\n        int tries = 0;\n        String password;\n        do {\n            password = attempts[tries];\n            tries++;\n            System.out.println(\"تلاش \" + tries + \": \" + (password.isEmpty() ? \"(خالی)\" : password));\n        } while (!isValid(password) && tries < 5);\n        System.out.println(\"نتیجه: \" + (isValid(password) ? \"معتبر\" : \"نامعتبر\"));\n    }\n\n    static boolean isValid(String password) {\n        return password.length() >= 8;\n    }\n}"
        },
        "tip": "قبل از نوشتن while مطمئن شوید متغیر شرط در مسیر حلقه تغییر می‌کند؛ در do/while نقطه‌ویرگول پایانی را فراموش نکنید و برای حلقه‌های وابسته به ورودی شرط توقف امن بگذارید."
    },
    {
        "id": "java-for-loop",
        "num": "17",
        "title": "Java For Loop",
        "group": "Control Flow",
        "summary": "حلقهٔ for وقتی تعداد تکرار مشخص است ساختار جمع‌وجوری دارد: مقداردهی، شرط ادامه و به‌روزرسانی در یک خط. در این درس حلقهٔ کلاسیک، حلقه‌های تودرتو و حلقهٔ for-each برای پیمایش آرایه‌ها و مجموعه‌ها را می‌آموزید.",
        "points": [
            "For Loop: ساختار for (initialization; condition; update) { ... } ابتدا متغیر شمارنده را مقداردهی می‌کند، سپس شرط را بررسی و در پایان هر تکرار update را اجرا می‌کند.",
            "For Loop: شمارنده را معمولاً با int i = 0 تعریف می‌کنیم؛ متغیر تعریف‌شده در بخش مقداردهی فقط در محدودهٔ همان حلقه قابل دسترسی است.",
            "For Loop: بخش‌های for اختیاری‌اند، اما حذف شرط می‌تواند حلقهٔ بی‌پایان بسازد؛ می‌توان چند متغیر را با کاما مقداردهی کرد، اما باید همگی از یک نوع باشند.",
            "Nested Loops: حلقهٔ تودرتو حلقهٔ داخلی را برای هر تکرار حلقهٔ بیرونی اجرا می‌کند؛ برای چاپ جدول ضرب، الگوهای ستاره‌ای و پیمایش آرایه‌های دوبعدی استفاده می‌شود. پیچیدگی زمانی آن O(n*m) است.",
            "For-Each Loop: ساختار for (type item : collection) { ... } برای پیمایش آرایه، List، Set و هر چیزی که Iterable باشد مناسب است؛ مقدار متغیر فقط‌خواندنی است و برای تغییر عناصر باید از حلقهٔ اندیس‌دار استفاده کرد.",
            "For-Each Loop: نمی‌توان در میانهٔ for-each اندیس را دستکاری کرد یا به عنصر بعدی پرید؛ حذف عضو از مجموعه در حین پیمایش نیز ConcurrentModificationException می‌دهد مگر از Iterator استفاده شود.",
            "Real-Life Examples: در فاکتور فروشگاه، پیمایش لیست کالاها و محاسبهٔ جمع خرید؛ در سیستم نمره‌دهی، محاسبهٔ میانگین نمرات؛ در جدول زمان‌بندی، چاپ برنامهٔ هفتگی با حلقهٔ تودرتو.",
            "کارایی: در حلقه‌ها از محاسبهٔ تکراری طول مجموعه در شرط پرهیز کنید یا آن را در متغیر نگه دارید؛ در حلقه‌های بزرگ استفاده از for-each برای خوانایی بهتر است."
        ],
        "table": {
            "headers": [
                "نوع",
                "نحو",
                "کاربرد"
            ],
            "rows": [
                [
                    "For Loop",
                    "for (int i = 0; i < n; i++)",
                    "تکرار با شمارنده"
                ],
                [
                    "For Loop معکوس",
                    "for (int i = n - 1; i >= 0; i--)",
                    "پیمایش از انتها"
                ],
                [
                    "Nested Loops",
                    "for (...) { for (...) { ... } }",
                    "جدول و آرایهٔ دوبعدی"
                ],
                [
                    "For-Each Loop",
                    "for (String s : list)",
                    "پیمایش مجموعه"
                ],
                [
                    "حلقه با گام",
                    "i += 2",
                    "پرش دوتایی"
                ],
                [
                    "چند متغیر",
                    "for (int i = 0, j = 10; i < j; i++, j--)",
                    "شمارش هم‌زمان"
                ]
            ]
        },
        "code": {
            "caption": "for کلاسیک، معکوس و پیمایش آرایه",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        // For Loop\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(\"تکرار \" + i);\n        }\n\n        // شمارش معکوس\n        for (int i = 5; i >= 1; i--) {\n            System.out.print(i + \" \");\n        }\n        System.out.println();\n\n        // گام 2\n        for (int i = 0; i <= 10; i += 2) {\n            System.out.print(i + \" \");\n        }\n        System.out.println();\n\n        // حلقهٔ تودرتو: جدول ضرب\n        for (int row = 1; row <= 3; row++) {\n            for (int col = 1; col <= 4; col++) {\n                System.out.print((row * col) + \"\\t\");\n            }\n            System.out.println();\n        }\n    }\n}"
        },
        "extra": {
            "caption": "for-each، حلقهٔ تودرتو و مثال واقعی فاکتور",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        String[] fruits = {\"سیب\", \"پرتقال\", \"موز\", \"انگور\"};\n\n        // For-Each Loop\n        for (String fruit : fruits) {\n            System.out.println(\"میوه: \" + fruit);\n        }\n\n        int[] prices = {12000, 8000, 15000, 20000};\n        int total = 0;\n        for (int price : prices) {\n            total += price;\n        }\n        System.out.println(\"جمع قیمت‌ها: \" + total);\n\n        // Nested loops: مثلث ستاره‌ای\n        for (int i = 1; i <= 4; i++) {\n            for (int j = 1; j <= i; j++) {\n                System.out.print(\"* \");\n            }\n            System.out.println();\n        }\n\n        // Real-Life: فاکتور با اندیس\n        for (int i = 0; i < fruits.length; i++) {\n            System.out.println((i + 1) + \". \" + fruits[i] + \" = \" + prices[i]);\n        }\n\n        // حلقه با برچسب‌های چندگانه\n        for (int i = 0, j = 10; i < j; i++, j--) {\n            System.out.println(\"i=\" + i + \", j=\" + j);\n        }\n    }\n}"
        },
        "tip": "وقتی تعداد تکرار یا نیاز به اندیس دارید for کلاسیک و وقتی فقط مقادیر مجموعه را می‌خوانید for-each را انتخاب کنید؛ در حلقه‌های تودرتو از تغییر متغیر حلقهٔ بیرونی داخل حلقهٔ داخلی پرهیز کنید."
    },
    {
        "id": "java-break-continue",
        "num": "18",
        "title": "Java Break/Continue",
        "group": "Control Flow",
        "summary": "دستور break اجرای حلقه یا switch را کامل متوقف می‌کند و continue فقط تکرار جاری را رد کرده و به تکرار بعدی می‌رود. در حلقه‌های تودرتو می‌توان با برچسب (Label) مشخص کرد کدام حلقه تحت تأثیر قرار گیرد.",
        "points": [
            "break اجرای نزدیک‌ترین حلقهٔ for یا switch را فوراً خاتمه می‌دهد و کنترل به اولین دستور بعد از آن بلوک منتقل می‌شود.",
            "continue اجرای دستورهای باقی‌ماندهٔ تکرار جاری حلقه را رد می‌کند و به مرحلهٔ به‌روزرسانی/بررسی شرط تکرار بعدی می‌رود؛ در while و do/while باید مطمئن شوید متغیر شرط قبل از continue به‌روزرسانی می‌شود.",
            "در حلقه‌های تودرتو، break و continue به‌طور پیش‌فرض فقط روی نزدیک‌ترین حلقه اثر می‌گذارند.",
            "برای خروج یا پرش از حلقهٔ بیرونی می‌توان از برچسب استفاده کرد: outer: for (...) { ... break outer; }. برچسب نامی است که قبل از حلقه با : نوشته می‌شود.",
            "continue برچسب‌دار تکرار جاری حلقهٔ برچسب‌خورده را رد می‌کند و حلقهٔ بیرونی را از نو ادامه می‌دهد.",
            "break در switch از سرریز fall-through جلوگیری می‌کند؛ در switch expression شکل -> نیازی به break ندارد.",
            "استفادهٔ زیاد از break/continue می‌تواند منطق حلقه را پیچیده کند؛ گاهی استخراج متد کمکی یا شرط ترکیبی خواناتر است.",
            "break و continue فقط داخل حلقه یا switch معتبرند؛ استفاده در بیرون آن‌ها خطای کامپایل می‌دهد."
        ],
        "table": {
            "headers": [
                "دستور",
                "اثر",
                "محدودیت"
            ],
            "rows": [
                [
                    "break",
                    "خروج از حلقه/سوئیچ",
                    "فقط نزدیک‌ترین بلوک"
                ],
                [
                    "continue",
                    "رد کردن تکرار جاری",
                    "در for به update می‌رود"
                ],
                [
                    "break label",
                    "خروج از حلقهٔ برچسب‌دار",
                    "برچسب قبل از حلقه"
                ],
                [
                    "continue label",
                    "رد تکرار حلقهٔ برچسب‌دار",
                    "برچسب قبل از حلقه"
                ],
                [
                    "break در switch",
                    "جلوگیری از fall-through",
                    "در switch expression لازم نیست"
                ],
                [
                    "خارج از حلقه",
                    "خطای کامپایل",
                    "break outside loop/switch"
                ]
            ]
        },
        "code": {
            "caption": "break و continue در حلقه‌ها",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"--- break ---\");\n        for (int i = 1; i <= 10; i++) {\n            if (i == 5) {\n                break;\n            }\n            System.out.println(\"عدد: \" + i);\n        }\n\n        System.out.println(\"--- continue ---\");\n        for (int i = 1; i <= 6; i++) {\n            if (i % 2 == 0) {\n                continue;\n            }\n            System.out.println(\"عدد فرد: \" + i);\n        }\n\n        System.out.println(\"--- جمع تا رسیدن به آستانه ---\");\n        int sum = 0;\n        int[] values = {10, 20, 30, 40, 50};\n        for (int value : values) {\n            if (value < 0) {\n                continue;\n            }\n            if (sum + value > 60) {\n                break;\n            }\n            sum += value;\n            System.out.println(\"اضافه شد \" + value + \" -> جمع \" + sum);\n        }\n        System.out.println(\"جمع نهایی: \" + sum);\n    }\n}"
        },
        "extra": {
            "caption": "برچسب‌ها (Labels) در حلقه‌های تودرتو",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        int[][] matrix = {\n            {1, 2, 3},\n            {4, 5, 6},\n            {7, 8, 9}\n        };\n        int target = 5;\n\n        boolean found = false;\n        outer:\n        for (int i = 0; i < matrix.length; i++) {\n            for (int j = 0; j < matrix[i].length; j++) {\n                if (matrix[i][j] == target) {\n                    System.out.println(target + \" پیدا شد در (\" + i + \", \" + j + \")\");\n                    found = true;\n                    break outer;\n                }\n            }\n        }\n        System.out.println(\"found: \" + found);\n\n        System.out.println(\"--- continue برچسب‌دار ---\");\n        rows:\n        for (int i = 1; i <= 3; i++) {\n            for (int j = 1; j <= 3; j++) {\n                if (j == 2) {\n                    continue rows;\n                }\n                System.out.println(\"i=\" + i + \", j=\" + j);\n            }\n        }\n\n        System.out.println(\"--- continue در while ---\");\n        int n = 0;\n        while (n < 5) {\n            n++;\n            if (n == 3) {\n                continue;\n            }\n            System.out.println(\"n=\" + n);\n        }\n    }\n}"
        },
        "tip": "در while قبل از continue مطمئن شوید شمارنده به‌روزرسانی شده است؛ برای خروج از چند حلقهٔ تودرتو یا برچسب بزنید یا منطق را به متد جداگانه منتقل کنید تا از برچسب‌های پراکنده پرهیز شود."
    }
]
);
