COURSE_LESSONS.push(...
[
    {
        "id": "add-two-numbers",
        "summary": "جمع دو عدد در جاوا با عملگر + انجام می‌شود؛ برای ورودی کاربر از Scanner و برای خروجی اعشاری از printf استفاده کنید و مراقب جمع رشته با عدد باشید.",
        "points": [
            "ورودی: با scanner.nextInt() یا nextDouble() دو عدد بخوانید و نوع متغیرها را هم‌نوع انتخاب کنید.",
            "اعشار: برای نمایش با تعداد رقم مشخص از System.out.printf(\"%.2f%n\", result) استفاده کنید.",
            "دام: اگر یکی از عملوندها String باشد + عمل الحاق انجام می‌دهد نه جمع عددی؛ ابتدا تبدیل نوع را انجام دهید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "int + int",
                    "جمع صحیح",
                    "نتیجه int است"
                ],
                [
                    "double + double",
                    "جمع اعشاری",
                    "printf برای قالب‌بندی"
                ],
                [
                    "Integer.parseInt",
                    "تبدیل رشته به عدد",
                    "برای ورودی متنی"
                ]
            ]
        },
        "code": {
            "caption": "جمع دو عدد صحیح و اعشاری",
            "source": "public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    public static void main(String[] args) {\n        int first = 12;\n        int second = 8;\n        System.out.println(\"جمع: \" + add(first, second));\n\n        double price = 19.5;\n        double tax = 2.25;\n        System.out.printf(\"مبلغ نهایی: %.2f%n\", price + tax);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "خواندن دو عدد از ورودی با Scanner",
            "source": "import java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner scanner = new Scanner(\"15 27\");\n        int a = scanner.nextInt();\n        int b = scanner.nextInt();\n        int sum = a + b;\n        System.out.println(a + \" + \" + b + \" = \" + sum);\n        scanner.close();\n    }\n}",
            "lang": "java"
        },
        "tip": "نوع متغیرها را قبل از جمع مشخص کنید و برای ورودی کاربر ورودی نامعتبر را با try/catch مدیریت کنید.",
        "num": "88",
        "title": "Add Two Numbers",
        "group": "Java How To's"
    },
    {
        "id": "swap-two-variables",
        "summary": "جابه‌جایی دو متغیر با یک متغیر موقت انجام می‌شود: int temp = a; a = b; b = temp. در متدها انتقال مقدار است، پس برای تغییر بیرونی از آرایه، شیء یا مقدار برگشتی استفاده کنید.",
        "points": [
            "روش استاندارد: مقدار a را در temp نگه دارید، a را برابر b و b را برابر temp قرار دهید.",
            "روش بدون متغیر موقت: با جمع/تفریق یا XOR نیز می‌شود اما برای خوانایی و جلوگیری از سرریز، روش temp بهتر است.",
            "در متد: چون جاوا pass-by-value است، متد swap(int a, int b) مقادیر بیرونی را عوض نمی‌کند؛ از int[] یا کلاس حامل استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "متغیر موقت",
                    "int temp = a; a = b; b = temp;",
                    "خوانا و امن"
                ],
                [
                    "آرایه",
                    "swap(int[] pair)",
                    "تغییر عناصر بیرونی"
                ],
                [
                    "XOR",
                    "a ^= b; b ^= a; a ^= b;",
                    "بدون متغیر موقت"
                ]
            ]
        },
        "code": {
            "caption": "جابه‌جایی دو متغیر با متغیر موقت",
            "source": "public class Main {\n    public static void main(String[] args) {\n        int a = 10;\n        int b = 25;\n        System.out.println(\"قبل: a=\" + a + \", b=\" + b);\n        int temp = a;\n        a = b;\n        b = temp;\n        System.out.println(\"بعد: a=\" + a + \", b=\" + b);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "جابه‌جایی عناصر آرایه در متد",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static void swap(int[] pair) {\n        int temp = pair[0];\n        pair[0] = pair[1];\n        pair[1] = temp;\n    }\n\n    public static void main(String[] args) {\n        int[] pair = {3, 9};\n        System.out.println(\"قبل: \" + Arrays.toString(pair));\n        swap(pair);\n        System.out.println(\"بعد: \" + Arrays.toString(pair));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای جابه‌جایی در متد از آرایه یا شیء استفاده کنید یا دو مقدار را برگردانید؛ تغییر پارامترهای اولیه در فراخواننده دیده نمی‌شود.",
        "num": "89",
        "title": "Swap Two Variables",
        "group": "Java How To's"
    },
    {
        "id": "even-or-odd-number",
        "summary": "زوج یا فرد بودن عدد با باقی‌ماندهٔ تقسیم بر ۲ مشخص می‌شود: number % 2 == 0 یعنی زوج و در غیر این صورت فرد. این شرط برای اعداد منفی نیز درست کار می‌کند.",
        "points": [
            "شرط اصلی: if (number % 2 == 0) زوج است؛ باقی‌ماندهٔ منفی (مثلاً -3 % 2 == -1) با 0 برابر نیست پس فرد تشخیص داده می‌شود.",
            "ورودی: عدد را با Scanner بخوانید و در صورت نیاز با Math.abs مقدار مطلق بگیرید.",
            "خروجی: می‌توان با عملگر شرطی (ternary) نتیجه را در یک خط برگرداند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "number % 2 == 0",
                    "زوج",
                    "باقی‌مانده صفر"
                ],
                [
                    "ternary",
                    "شرط کوتاه",
                    "number % 2 == 0 ? \"زوج\" : \"فرد\""
                ],
                [
                    "منفی",
                    "همان شرط",
                    "-4 زوج و -7 فرد است"
                ]
            ]
        },
        "code": {
            "caption": "تشخیص زوج یا فرد با باقی‌مانده",
            "source": "public class Main {\n    static String evenOrOdd(int number) {\n        return number % 2 == 0 ? \"زوج\" : \"فرد\";\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {7, -4, 0, -9, 12};\n        for (int number : numbers) {\n            System.out.println(number + \" -> \" + evenOrOdd(number));\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "شمارش اعداد زوج در بازه",
            "source": "public class Main {\n    public static void main(String[] args) {\n        int count = 0;\n        int sum = 0;\n        for (int number = 1; number <= 10; number++) {\n            if (number % 2 == 0) {\n                count++;\n                sum += number;\n            }\n        }\n        System.out.println(\"تعداد زوج: \" + count + \" | جمع: \" + sum);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای اعداد منفی نگران علامت باقی‌مانده نباشید؛ شرط number % 2 == 0 همیشه زوج بودن را درست تشخیص می‌دهد.",
        "num": "90",
        "title": "Even or Odd Number",
        "group": "Java How To's"
    },
    {
        "id": "reverse-a-number",
        "summary": "برای معکوس کردن رقم‌های یک عدد، در هر تکرار رقم آخر را با n % 10 بردارید، به reversed * 10 اضافه کنید و n را بر 10 تقسیم کنید. علامت عدد را جدا نگه دارید تا اعداد منفی هم درست برگردند.",
        "points": [
            "الگوریتم: در حلقه while (n > 0) مقدار reversed = reversed * 10 + n % 10 و سپس n /= 10.",
            "علامت: برای عدد منفی، علامت را جدا کنید و بعد از معکوس کردن برگردانید یا از Math.abs استفاده کنید.",
            "دام: reversed را long بگیرید یا برای اعداد بزرگ مراقب سرریز Int باشید؛ صفرهای انتهایی (120 → 21) به‌طور طبیعی حذف می‌شوند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "n % 10",
                    "رقم آخر",
                    "استخراج رقم"
                ],
                [
                    "reversed * 10 + digit",
                    "ساخت عدد معکوس",
                    "انتقال رقم‌ها"
                ],
                [
                    "n /= 10",
                    "حذف رقم آخر",
                    "شرط پایان n > 0"
                ]
            ]
        },
        "code": {
            "caption": "معکوس کردن عدد مثبت و منفی",
            "source": "public class Main {\n    static int reverseNumber(int number) {\n        int sign = number < 0 ? -1 : 1;\n        int n = Math.abs(number);\n        int reversed = 0;\n        while (n > 0) {\n            reversed = reversed * 10 + n % 10;\n            n /= 10;\n        }\n        return reversed * sign;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"12345 -> \" + reverseNumber(12345));\n        System.out.println(\"-120 -> \" + reverseNumber(-120));\n        System.out.println(\"0 -> \" + reverseNumber(0));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "معکوس کردن با رشته",
            "source": "public class Main {\n    static int reverseWithString(int number) {\n        String text = String.valueOf(Math.abs(number));\n        String reversed = new StringBuilder(text).reverse().toString();\n        int result = Integer.parseInt(reversed);\n        return number < 0 ? -result : result;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {456, -789, 1000};\n        for (int number : numbers) {\n            System.out.println(number + \" -> \" + reverseWithString(number));\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "روش عددی بدون ساخت شیء سریع‌تر است و صفرهای انتهایی را حذف می‌کند؛ روش رشته‌ای کوتاه‌تر است اما به تبدیل و parse نیاز دارد.",
        "num": "91",
        "title": "Reverse a Number",
        "group": "Java How To's"
    },
    {
        "id": "positive-or-negative",
        "summary": "برای تشخیص مثبت، منفی یا صفر بودن عدد از شرط‌های n > 0، n < 0 و حالت else استفاده کنید. صفر نه مثبت است نه منفی.",
        "points": [
            "سه حالت: if (n > 0) مثبت، else if (n < 0) منفی و else صفر است.",
            "خروجی: با متد جداگانه یا عملگر شرطی می‌توان نتیجه را برگرداند و در حلقه روی چند عدد آزمایش کرد.",
            "اعشار: همین مقایسه‌ها برای double و float هم کار می‌کنند؛ برای NaN همهٔ شرط‌ها false است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "n > 0",
                    "مثبت",
                    "بزرگ‌تر از صفر"
                ],
                [
                    "n < 0",
                    "منفی",
                    "کوچک‌تر از صفر"
                ],
                [
                    "else",
                    "صفر",
                    "نه مثبت نه منفی"
                ]
            ]
        },
        "code": {
            "caption": "تشخیص مثبت، منفی یا صفر",
            "source": "public class Main {\n    static String sign(int number) {\n        if (number > 0) {\n            return \"مثبت\";\n        } else if (number < 0) {\n            return \"منفی\";\n        } else {\n            return \"صفر\";\n        }\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {15, -8, 0, -1, 3};\n        for (int number : numbers) {\n            System.out.println(number + \" -> \" + sign(number));\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "بررسی علامت عدد اعشاری با Double.compare",
            "source": "public class Main {\n    static String sign(double value) {\n        if (Double.compare(value, 0.0) == 0) {\n            return \"صفر\";\n        }\n        return value > 0 ? \"مثبت\" : \"منفی\";\n    }\n\n    public static void main(String[] args) {\n        double[] values = {2.5, -0.1, 0.0, 100.0};\n        for (double value : values) {\n            System.out.println(value + \": \" + sign(value));\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "حالت صفر را جدا در نظر بگیرید و برای اعداد اعشاری از مقایسهٔ مستقیم == با دقت کافی پرهیز کنید یا از Double.compare استفاده کنید.",
        "num": "92",
        "title": "Positive or Negative",
        "group": "Java How To's"
    },
    {
        "id": "square-root",
        "summary": "برای محاسبهٔ ریشهٔ دوم از Math.sqrt(number) استفاده کنید؛ برای عدد منفی ریشهٔ حقیقی وجود ندارد و باید پیش از محاسبه بررسی یا استثنا پرتاب کنید. Math.cbrt ریشهٔ سوم است.",
        "points": [
            "متدها: Math.sqrt(double) ریشهٔ دوم و Math.cbrt(double) ریشهٔ سوم را برمی‌گردانند و NaN برای ورودی نامعتبر برمی‌گردانند.",
            "اعتبارسنجی: پیش از محاسبه اگر number < 0 بود IllegalArgumentException پرتاب کنید تا خطای منطقی زودتر آشکار شود.",
            "خروجی: با printf و %.2f یا %.1f نمایش دهید؛ Math.pow(x, 0.5) نیز معادل ریشهٔ دوم است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Math.sqrt",
                    "ریشهٔ دوم",
                    "خروجی double"
                ],
                [
                    "Math.cbrt",
                    "ریشهٔ سوم",
                    "ورودی منفی مجاز"
                ],
                [
                    "NaN",
                    "ورودی نامعتبر",
                    "Math.sqrt(-1) == Double.NaN"
                ]
            ]
        },
        "code": {
            "caption": "محاسبهٔ ریشهٔ دوم با اعتبارسنجی",
            "source": "public class Main {\n    static double squareRoot(double number) {\n        if (number < 0) {\n            throw new IllegalArgumentException(\"ریشهٔ دوم عدد منفی حقیقی نیست\");\n        }\n        return Math.sqrt(number);\n    }\n\n    public static void main(String[] args) {\n        System.out.printf(\"sqrt(81) = %.1f%n\", squareRoot(81));\n        System.out.printf(\"sqrt(2) = %.4f%n\", squareRoot(2));\n        try {\n            squareRoot(-4);\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "ریشهٔ سوم و توان کسری",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.printf(\"cbrt(27) = %.1f%n\", Math.cbrt(27));\n        System.out.printf(\"cbrt(-8) = %.1f%n\", Math.cbrt(-8));\n        double value = 16;\n        System.out.println(\"pow(16, 0.5) = \" + Math.pow(value, 0.5));\n        System.out.println(\"sqrt(-1) = \" + Math.sqrt(-1));\n    }\n}",
            "lang": "java"
        },
        "tip": "همیشه ورودی منفی را برای ریشهٔ دوم بررسی کنید؛ Math.sqrt منفی را به NaN تبدیل می‌کند اما بهتر است خطا را صریح مدیریت کنید.",
        "num": "93",
        "title": "Square Root",
        "group": "Java How To's"
    },
    {
        "id": "area-of-rectangle",
        "summary": "مساحت مستطیل برابر طول × عرض (width * height) است. ابعاد را قبل از محاسبه مثبت اعتبارسنجی کنید و برای خروجی اعشاری از double استفاده کنید.",
        "points": [
            "فرمول: area = width * height؛ محیط برابر 2 * (width + height) است.",
            "اعتبارسنجی: عرض و ارتفاع باید بزرگ‌تر از صفر باشند؛ در غیر این صورت IllegalArgumentException پرتاب کنید.",
            "نوع داده: برای ابعاد اعشاری double و برای خروجی از %.2f استفاده کنید؛ ضرب int در int نتیجهٔ صحیح می‌دهد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "مساحت",
                    "width * height",
                    "واحد مربع"
                ],
                [
                    "محیط",
                    "2 * (width + height)",
                    "واحد طول"
                ],
                [
                    "اعتبارسنجی",
                    "width > 0 && height > 0",
                    "ورودی نامعتبر رد می‌شود"
                ]
            ]
        },
        "code": {
            "caption": "محاسبهٔ مساحت و محیط مستطیل",
            "source": "public class Main {\n    static double rectangleArea(double width, double height) {\n        if (width <= 0 || height <= 0) {\n            throw new IllegalArgumentException(\"ابعاد باید مثبت باشند\");\n        }\n        return width * height;\n    }\n\n    static double rectanglePerimeter(double width, double height) {\n        if (width <= 0 || height <= 0) {\n            throw new IllegalArgumentException(\"ابعاد باید مثبت باشند\");\n        }\n        return 2 * (width + height);\n    }\n\n    public static void main(String[] args) {\n        double width = 4.5;\n        double height = 5;\n        System.out.printf(\"مساحت: %.2f%n\", rectangleArea(width, height));\n        System.out.printf(\"محیط: %.2f%n\", rectanglePerimeter(width, height));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "محاسبهٔ مساحت با ورودی نامعتبر",
            "source": "public class Main {\n    static double area(double width, double height) {\n        if (width <= 0 || height <= 0) {\n            throw new IllegalArgumentException(\"بعدها باید مثبت باشند\");\n        }\n        return width * height;\n    }\n\n    public static void main(String[] args) {\n        double[][] rectangles = {{3, 4}, {5.5, 2}, {-1, 4}};\n        for (double[] rectangle : rectangles) {\n            try {\n                System.out.printf(\"مساحت: %.2f%n\", area(rectangle[0], rectangle[1]));\n            } catch (IllegalArgumentException error) {\n                System.out.println(\"خطای ورودی: \" + error.getMessage());\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "قبل از ضرب ابعاد را اعتبارسنجی کنید تا مساحت منفی یا صفر به‌اشتباه گزارش نشود.",
        "num": "94",
        "title": "Area of Rectangle",
        "group": "Java How To's"
    },
    {
        "id": "celsius-to-fahrenheit",
        "summary": "تبدیل سلسیوس به فارنهایت با فرمول F = C × 9 / 5 + 32 انجام می‌شود. برای جلوگیری از تقسیم صحیح، عدد را double بگیرید یا 9.0 / 5 به کار ببرید.",
        "points": [
            "فرمول: fahrenheit = celsius * 9.0 / 5.0 + 32؛ اولویت عملگرها ضرب و تقسیم را قبل از جمع انجام می‌دهد.",
            "برعکس: فارنهایت به سلسیوس برابر (f - 32) * 5.0 / 9.0 است.",
            "خروجی: با %.1f یا %.2f نمایش دهید و مراقب تقسیم صحیح 9/5 == 1 در حالت int باشید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "سلسیوس به فارنهایت",
                    "C * 9.0 / 5 + 32",
                    "0°C = 32°F"
                ],
                [
                    "فارنهایت به سلسیوس",
                    "(F - 32) * 5 / 9",
                    "212°F = 100°C"
                ],
                [
                    "دام",
                    "9 / 5 در int برابر 1",
                    "از 9.0 استفاده کنید"
                ]
            ]
        },
        "code": {
            "caption": "تبدیل دمای سلسیوس و فارنهایت",
            "source": "public class Main {\n    static double celsiusToFahrenheit(double celsius) {\n        return celsius * 9.0 / 5.0 + 32;\n    }\n\n    static double fahrenheitToCelsius(double fahrenheit) {\n        return (fahrenheit - 32) * 5.0 / 9.0;\n    }\n\n    public static void main(String[] args) {\n        System.out.printf(\"0°C = %.1f°F%n\", celsiusToFahrenheit(0));\n        System.out.printf(\"25°C = %.1f°F%n\", celsiusToFahrenheit(25));\n        System.out.printf(\"100°C = %.1f°F%n\", celsiusToFahrenheit(100));\n        System.out.printf(\"212°F = %.1f°C%n\", fahrenheitToCelsius(212));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "جدول تبدیل دما",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"C -> F\");\n        for (int celsius = -10; celsius <= 40; celsius += 10) {\n            double fahrenheit = celsius * 9.0 / 5.0 + 32;\n            System.out.printf(\"%4d -> %6.1f%n\", celsius, fahrenheit);\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "همیشه از 9.0 / 5.0 استفاده کنید تا تقسیم صحیح رخ ندهد و خروجی را با تعداد رقم اعشار مناسب قالب‌بندی کنید.",
        "num": "95",
        "title": "Celsius to Fahrenheit",
        "group": "Java How To's"
    },
    {
        "id": "sum-of-digits",
        "summary": "برای محاسبهٔ مجموع ارقام یک عدد، در حلقه رقم آخر را با n % 10 به جمع اضافه و عدد را با n /= 10 کوتاه کنید تا صفر شود. برای عدد منفی از Math.abs استفاده کنید.",
        "points": [
            "الگوریتم: sum += n % 10 و n /= 10 تا وقتی n > 0؛ برای عدد 0 مقدار مجموع 0 است.",
            "منفی: ابتدا n = Math.abs(number) تا علامت بر نتیجه اثر نگذارد؛ مراقب Math.abs(Integer.MIN_VALUE) باشید.",
            "جایگزین: تبدیل به String و پیمایش کاراکترها با Character.getNumericValue نیز ساده است اما روش عددی سبک‌تر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "n % 10",
                    "رقم آخر",
                    "اضافه به sum"
                ],
                [
                    "n /= 10",
                    "حذف رقم آخر",
                    "تا صفر شدن"
                ],
                [
                    "Math.abs",
                    "نرمال‌سازی منفی",
                    "جمع ارقام 9875 = 29"
                ]
            ]
        },
        "code": {
            "caption": "محاسبهٔ مجموع ارقام عدد",
            "source": "public class Main {\n    static int sumDigits(int number) {\n        int n = Math.abs(number);\n        int sum = 0;\n        while (n > 0) {\n            sum += n % 10;\n            n /= 10;\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {9875, 0, -123, 10};\n        for (int number : numbers) {\n            System.out.println(\"sumDigits(\" + number + \") = \" + sumDigits(number));\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "مجموع ارقام با رشته",
            "source": "public class Main {\n    static int digitSum(String text) {\n        int sum = 0;\n        for (char c : text.toCharArray()) {\n            if (Character.isDigit(c)) {\n                sum += c - '0';\n            }\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(digitSum(\"Order 2026\")); // 10\n        System.out.println(\"عدد 507 -> \" + digitSum(String.valueOf(507)));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای عدد منفی ابتدا قدر مطلق بگیرید و حالت عدد صفر را جدا بررسی کنید؛ حلقه while (n > 0) برای صفر اجرا نمی‌شود و نتیجه صفر درست است.",
        "num": "96",
        "title": "Sum of Digits",
        "group": "Java How To's"
    },
    {
        "id": "check-armstrong-number",
        "summary": "عدد آرمسترانگ برابر مجموع ارقام خود است که هر کدام به توان تعداد ارقام می‌رسند؛ مثال 153 = 1³ + 5³ + 3³. تعداد ارقام را با طول رشته یا شمارش حلقه به دست آورید.",
        "points": [
            "الگوریتم: تعداد ارقام را بشمارید، سپس هر رقم را به توان تعداد ارقام برسانید و جمع کنید و با عدد اصلی مقایسه کنید.",
            "اعداد تک‌رقمی: همهٔ اعداد 0 تا 9 آرمسترانگ هستند؛ 0 نیز با تعریف سازگار است.",
            "کارایی: توان را با Math.pow حساب کنید یا در حلقه ضرب کنید؛ از int استفاده کنید مگر عدد خیلی بزرگ باشد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "تعریف",
                    "جمع digit^count",
                    "153 = 1³ + 5³ + 3³"
                ],
                [
                    "تعداد ارقام",
                    "String.valueOf(n).length()",
                    "یا شمارش حلقه"
                ],
                [
                    "مقایسه",
                    "sum == n",
                    "boolean"
                ]
            ]
        },
        "code": {
            "caption": "بررسی عدد آرمسترانگ",
            "source": "public class Main {\n    static boolean isArmstrong(int number) {\n        int n = Math.abs(number);\n        int digits = String.valueOf(n).length();\n        int sum = 0;\n        int temp = n;\n        while (temp > 0) {\n            int digit = temp % 10;\n            sum += (int) Math.pow(digit, digits);\n            temp /= 10;\n        }\n        return sum == n;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {153, 370, 123, 1634, 7};\n        for (int number : numbers) {\n            System.out.println(number + \" -> \" + isArmstrong(number));\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "بررسی آرمسترانگ با شمارش حلقه",
            "source": "public class Main {\n    static boolean isArmstrong(int number) {\n        int digits = 0;\n        for (int temp = number; temp > 0; temp /= 10) {\n            digits++;\n        }\n        int sum = 0;\n        for (int temp = number; temp > 0; temp /= 10) {\n            int digit = temp % 10;\n            int power = 1;\n            for (int i = 0; i < digits; i++) {\n                power *= digit;\n            }\n            sum += power;\n        }\n        return sum == number;\n    }\n\n    public static void main(String[] args) {\n        for (int n = 1; n <= 500; n++) {\n            if (isArmstrong(n)) {\n                System.out.print(n + \" \");\n            }\n        }\n        System.out.println();\n    }\n}",
            "lang": "java"
        },
        "tip": "حالت صفر و اعداد تک‌رقمی را در نظر بگیرید و توان را با محاسبهٔ تعداد ارقام عدد تعیین کنید نه با مقدار ثابت.",
        "num": "97",
        "title": "Check Armstrong Number",
        "group": "Java How To's"
    },
    {
        "id": "random-number",
        "summary": "تولید عدد تصادفی در جاوا با new Random() یا ThreadLocalRandom انجام می‌شود. متد nextInt(bound) عدد صحیح در بازهٔ [0, bound) می‌دهد؛ برای بازهٔ [min, max] از nextInt(max - min + 1) + min استفاده کنید.",
        "points": [
            "بازهٔ نیم‌باز: random.nextInt(100) مقادیر 0 تا 99 را می‌دهد؛ برای 1 تا 100 باید nextInt(100) + 1 بنویسید.",
            "بازهٔ دلخواه: random.nextInt(max - min + 1) + min؛ هر دو سر بازه شامل می‌شوند.",
            "امنیت: Random برای کارهای معمولی کافی است اما برای توکن و رمزنگاری از SecureRandom استفاده کنید؛ برای پرتکرار ThreadLocalRandom سریع‌تر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "nextInt(bound)",
                    "[0, bound)",
                    "عدد منفی bound خطا می‌دهد"
                ],
                [
                    "بازهٔ دلخواه",
                    "nextInt(max-min+1)+min",
                    "شامل دو سر"
                ],
                [
                    "SecureRandom",
                    "امنیت",
                    "توکن و رمز"
                ],
                [
                    "ThreadLocalRandom",
                    "سریع",
                    "بدون ساخت شیء Random"
                ]
            ]
        },
        "code": {
            "caption": "تولید عدد تصادفی در بازهٔ دلخواه",
            "source": "import java.util.Random;\n\npublic class Main {\n    static int randomInRange(int min, int max, Random random) {\n        return random.nextInt(max - min + 1) + min;\n    }\n\n    public static void main(String[] args) {\n        Random random = new Random(42);\n        System.out.println(\"1..6: \" + randomInRange(1, 6, random));\n        System.out.println(\"10..20: \" + randomInRange(10, 20, random));\n        System.out.println(\"0..99: \" + random.nextInt(100));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "انتخاب تصادفی از آرایه و SecureRandom",
            "source": "import java.security.SecureRandom;\nimport java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] names = {\"سارا\", \"علی\", \"مریم\", \"رضا\"};\n        Random random = new Random();\n        String chosen = names[random.nextInt(names.length)];\n        System.out.println(\"انتخاب‌شده: \" + chosen);\n\n        SecureRandom secure = new SecureRandom();\n        byte[] bytes = new byte[8];\n        secure.nextBytes(bytes);\n        System.out.println(\"طول توکن امن: \" + bytes.length + \" بایت\");\n    }\n}",
            "lang": "java"
        },
        "tip": "برای بازهٔ بستهٔ [min, max] حتماً یک به اختلاف اضافه کنید؛ برای تست‌های تکرارپذیر Random را با seed بسازید.",
        "num": "98",
        "title": "Random Number",
        "group": "Java How To's"
    },
    {
        "id": "count-words",
        "summary": "شمارش کلمات یک رشته با trim کردن، بررسی خالی بودن و شکستن روی فاصله‌های چندگانه با split(\"\\\\s+\") انجام می‌شود. می‌توان با شمارش تغییر وضعیت فاصله/غیرفاصله نیز بدون ساخت آرایه این کار را کرد.",
        "points": [
            "روش ساده: اگر رشته null یا isBlank بود صفر برگردانید؛ در غیر این صورت text.strip().split(\"\\\\s+\").length.",
            "روش کم‌حافظه: با یک پرچم inWord روی کاراکترها حرکت کنید و هر بار از فاصله به غیرفاصله تعداد را زیاد کنید.",
            "نکته: split روی رشتهٔ خالی یک آرایه با یک عضو خالی می‌دهد، پس بررسی خالی بودن قبل از split ضروری است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "trim / strip",
                    "حذف فاصله‌های دو سر",
                    "بررسی خالی بودن"
                ],
                [
                    "split(\"\\\\s+\")",
                    "شکستن کلمات",
                    "فاصله، تب و خط جدید"
                ],
                [
                    "isBlank",
                    "رشتهٔ فقط فاصله",
                    "باید صفر برگردد"
                ]
            ]
        },
        "code": {
            "caption": "شمارش کلمات با split",
            "source": "public class Main {\n    static int countWords(String text) {\n        if (text == null || text.isBlank()) {\n            return 0;\n        }\n        return text.strip().split(\"\\\\s+\").length;\n    }\n\n    public static void main(String[] args) {\n        String[] samples = {\n            \"Java is a powerful language\",\n            \"   \",\n            \"یک دو سه\",\n            \"\"\n        };\n        for (String sample : samples) {\n            System.out.println(\"[\" + sample + \"] -> \" + countWords(sample));\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "شمارش کلمات بدون split",
            "source": "public class Main {\n    static int countWords(String text) {\n        if (text == null) {\n            return 0;\n        }\n        int count = 0;\n        boolean inWord = false;\n        for (char c : text.toCharArray()) {\n            if (Character.isWhitespace(c)) {\n                inWord = false;\n            } else if (!inWord) {\n                inWord = true;\n                count++;\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countWords(\"  hello   world  \"));\n        System.out.println(countWords(\"سلام دنیا\"));\n        System.out.println(countWords(\"   \"));\n    }\n}",
            "lang": "java"
        },
        "tip": "رشتهٔ خالی و رشتهٔ فقط فاصله باید صفر برگردانند؛ روش بدون split حافظهٔ کمتری مصرف می‌کند و برای متن‌های بزرگ مناسب‌تر است.",
        "num": "99",
        "title": "Count Words",
        "group": "Java How To's"
    },
    {
        "id": "count-vowels-in-a-string",
        "summary": "برای شمارش مصوت‌ها روی کاراکترهای رشته حلقه بزنید و اگر کاراکتر در مجموعهٔ مصوت‌های aeiouAEIOU بود شمارنده را زیاد کنید. برای فارسی می‌توان مجموعهٔ مصوت‌ها را گسترش داد.",
        "points": [
            "روش ساده: رشتهٔ vowels = \"aeiouAEIOU\" بسازید و با vowels.indexOf(c) >= 0 بررسی کنید.",
            "حساسیت به حروف: با lowercase کردن رشته نیازی به تکرار حروف بزرگ نیست؛ برای فارسی حروف «ا، و، ی» را در نظر بگیرید.",
            "جایگزین: Stream با filter و count نیز کوتاه است اما حلقه برای مبتدیان خواناتر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "مجموعهٔ مصوت",
                    "aeiouAEIOU",
                    "با indexOf بررسی کنید"
                ],
                [
                    "حلقه",
                    "for (char c : text.toCharArray())",
                    "O(n)"
                ],
                [
                    "فارسی",
                    "ا، و، ی",
                    "بسته به تعریف مصوت"
                ]
            ]
        },
        "code": {
            "caption": "شمارش مصوت‌های انگلیسی",
            "source": "public class Main {\n    static int countVowels(String text) {\n        String vowels = \"aeiouAEIOU\";\n        int count = 0;\n        for (char c : text.toCharArray()) {\n            if (vowels.indexOf(c) >= 0) {\n                count++;\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        String sentence = \"Java is a powerful language\";\n        System.out.println(sentence);\n        System.out.println(\"مصوت‌ها: \" + countVowels(sentence));\n        System.out.println(\"حروف بزرگ: \" + countVowels(\"AEIOU\"));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "شمارش مصوت با Stream",
            "source": "public class Main {\n    static long countVowels(String text) {\n        String vowels = \"aeiouAEIOU\";\n        return text.chars()\n                .filter(c -> vowels.indexOf(c) >= 0)\n                .count();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countVowels(\"Education\"));\n        System.out.println(countVowels(\"Java\"));\n        System.out.println(countVowels(\"\"));\n    }\n}",
            "lang": "java"
        },
        "tip": "مصوت‌ها را به‌صورت مجموعه یا رشتهٔ ثابت تعریف کنید و برای پشتیبانی از حروف بزرگ و کوچک هر دو حالت را در نظر بگیرید.",
        "num": "100",
        "title": "Count Vowels in a String",
        "group": "Java How To's"
    },
    {
        "id": "remove-vowels",
        "summary": "حذف مصوت‌ها با ساختن یک StringBuilder و افزودن فقط کاراکترهایی که مصوت نیستند انجام می‌شود. این روش O(n) است و از replaceAllهای پی‌درپی بهتر عمل می‌کند.",
        "points": [
            "روش اصلی: برای هر کاراکتر اگر در مجموعهٔ مصوت‌ها نبود آن را به StringBuilder اضافه کنید.",
            "جایگزین RegEx: text.replaceAll(\"[aeiouAEIOU]\", \"\") کوتاه است اما برای هر فراخوانی الگو را دوباره می‌سازد.",
            "نکته: StringBuilder را با new StringBuilder() بسازید و در پایان toString() بگیرید؛ String تغییرناپذیر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "StringBuilder",
                    "ساخت نتیجه",
                    "O(n)"
                ],
                [
                    "indexOf",
                    "بررسی مصوت",
                    "aeiouAEIOU"
                ],
                [
                    "replaceAll",
                    "روش کوتاه",
                    "الگوی [aeiouAEIOU]"
                ]
            ]
        },
        "code": {
            "caption": "حذف مصوت‌ها با StringBuilder",
            "source": "public class Main {\n    static String removeVowels(String text) {\n        String vowels = \"aeiouAEIOU\";\n        StringBuilder result = new StringBuilder();\n        for (char c : text.toCharArray()) {\n            if (vowels.indexOf(c) < 0) {\n                result.append(c);\n            }\n        }\n        return result.toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(removeVowels(\"Java is a powerful language\"));\n        System.out.println(removeVowels(\"Education\"));\n        System.out.println(\"[\" + removeVowels(\"AEIOU\") + \"]\");\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "حذف مصوت‌ها با RegEx",
            "source": "public class Main {\n    public static void main(String[] args) {\n        String text = \"Hello World from Java\";\n        String withoutVowels = text.replaceAll(\"[aeiouAEIOU]\", \"\");\n        System.out.println(\"قبل: \" + text);\n        System.out.println(\"بعد: \" + withoutVowels);\n        System.out.println(\"تعداد حذف‌شده: \" + (text.length() - withoutVowels.length()));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای متن‌های بزرگ StringBuilder کم‌هزینه‌تر از الحاق رشته در حلقه است و اگر فقط یک بار حذف لازم است replaceAll کوتاه‌تر است.",
        "num": "101",
        "title": "Remove Vowels",
        "group": "Java How To's"
    },
    {
        "id": "count-digits-in-a-string",
        "summary": "شمارش ارقام یک رشته با بررسی هر کاراکتر توسط Character.isDigit انجام می‌شود. اگر فقط ارقام انگلیسی (0 تا 9) مدنظر است شرط c >= '0' && c <= '9' را به کار ببرید.",
        "points": [
            "روش استاندارد: برای هر کاراکتر اگر Character.isDigit(c) بود شمارنده را افزایش دهید.",
            "ارقام انگلیسی: Character.isDigit ارقام یونیکد فارسی/عربی را هم شامل می‌شود؛ برای محدود کردن به 0..9 از بازهٔ کاراکتری استفاده کنید.",
            "جایگزین: Regex با replaceAll(\"\\\\D\", \"\") و گرفتن length یا Stream با filter و count."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Character.isDigit",
                    "تشخیص رقم یونیکد",
                    "شامل ارقام فارسی"
                ],
                [
                    "'0' <= c <= '9'",
                    "فقط ارقام انگلیسی",
                    "بازهٔ ASCII"
                ],
                [
                    "Regex",
                    "حذف غیرارقام",
                    "replaceAll(\"\\\\D\", \"\")"
                ]
            ]
        },
        "code": {
            "caption": "شمارش ارقام با isDigit",
            "source": "public class Main {\n    static int countDigits(String text) {\n        int count = 0;\n        for (char c : text.toCharArray()) {\n            if (Character.isDigit(c)) {\n                count++;\n            }\n        }\n        return count;\n    }\n\n    public static void main(String[] args) {\n        String text = \"Order 2026 has 4 items\";\n        System.out.println(text);\n        System.out.println(\"تعداد ارقام: \" + countDigits(text));\n        System.out.println(\"فقط انگلیسی: \" + countAsciiDigits(\"سفارش ۲۰۲۶ و 2026\"));\n    }\n\n    static int countAsciiDigits(String text) {\n        int count = 0;\n        for (char c : text.toCharArray()) {\n            if (c >= '0' && c <= '9') {\n                count++;\n            }\n        }\n        return count;\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "شمارش ارقام با Stream",
            "source": "public class Main {\n    static long countDigits(String text) {\n        return text.chars().filter(Character::isDigit).count();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(countDigits(\"A1B2C3\"));\n        System.out.println(countDigits(\"123-456-7890\"));\n        System.out.println(countDigits(\"بدون رقم\"));\n    }\n}",
            "lang": "java"
        },
        "tip": "اگر فقط ارقام انگلیسی مدنظر است از شرط c >= '0' && c <= '9' استفاده کنید وگرنه Character.isDigit ارقام یونیکد را هم می‌شمارد.",
        "num": "102",
        "title": "Count Digits in a String",
        "group": "Java How To's"
    },
    {
        "id": "reverse-a-string",
        "summary": "ساده‌ترین راه معکوس کردن رشته new StringBuilder(text).reverse().toString() است. راه دیگر حلقه از انتها به ابتدا یا دو اشاره‌گر است؛ String در جاوا تغییرناپذیر است.",
        "points": [
            "روش StringBuilder: new StringBuilder(text).reverse().toString() کوتاه و سریع است.",
            "روش حلقه: از انتهای رشته تا ابتدا کاراکترها را به StringBuilder یا char[] اضافه کنید.",
            "نکته: String تغییرناپذیر است، پس متد reverse روی StringBuilder یا char[] کار می‌کند نه روی String."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "StringBuilder.reverse",
                    "کوتاه‌ترین راه",
                    "O(n)"
                ],
                [
                    "حلقه از انتها",
                    "بدون کتابخانه",
                    "for (int i = length - 1; i >= 0; i--)"
                ],
                [
                    "Palindrome",
                    "کاربرد",
                    "مقایسه با معکوس"
                ]
            ]
        },
        "code": {
            "caption": "معکوس کردن رشته با StringBuilder",
            "source": "public class Main {\n    static String reverseString(String text) {\n        return new StringBuilder(text).reverse().toString();\n    }\n\n    public static void main(String[] args) {\n        System.out.println(reverseString(\"Java\"));\n        System.out.println(reverseString(\"سلام\"));\n        System.out.println(reverseString(\"\"));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "معکوس کردن رشته با حلقه",
            "source": "public class Main {\n    static String reverse(String text) {\n        StringBuilder result = new StringBuilder(text.length());\n        for (int i = text.length() - 1; i >= 0; i--) {\n            result.append(text.charAt(i));\n        }\n        return result.toString();\n    }\n\n    public static void main(String[] args) {\n        String[] words = {\"Programming\", \"12345\", \"a\"};\n        for (String word : words) {\n            System.out.println(word + \" -> \" + reverse(word));\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "از StringBuilder برای معکوس کردن استفاده کنید نه الحاق در حلقه روی String؛ برای رشتهٔ خالی و تک‌کاراکتری هم نتیجه درست است.",
        "num": "103",
        "title": "Reverse a String",
        "group": "Java How To's"
    },
    {
        "id": "palindrome-check",
        "summary": "تشخیص پالیندروم یعنی رشته در هر دو جهت یکسان خوانده شود. پس از حذف فاصله و علائم و یکسان‌سازی بزرگی و کوچکی حروف، رشته را با معکوس آن مقایسه کنید یا دو اشاره‌گر را از دو سر به وسط حرکت دهید.",
        "points": [
            "روش ساده: رشته را با replaceAll(\"[^A-Za-z0-9]\", \"\") پاک‌سازی و lowercase کنید و با reverse مقایسه کنید.",
            "روش دو اشاره‌گر: یکی از ابتدا و یکی از انتها حرکت می‌کند و کاراکترهای غیرحرفی/عددی را رد می‌کند؛ نیاز به ساخت رشتهٔ جدید ندارد.",
            "نکته: برای فارسی باید علائم و فاصله حذف شوند؛ مقایسهٔ مستقیم به حساسیت حروف و نیم‌فاصله وابسته است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "پاک‌سازی",
                    "حذف غیرحرف/عدد",
                    "replaceAll(\"[^A-Za-z0-9]\", \"\")"
                ],
                [
                    "lowercase",
                    "یکسان‌سازی حروف",
                    "toLowerCase()"
                ],
                [
                    "مقایسه",
                    "cleaned.equals(reverse)",
                    "یا دو اشاره‌گر"
                ]
            ]
        },
        "code": {
            "caption": "بررسی پالیندروم با پاک‌سازی و reverse",
            "source": "public class Main {\n    static boolean isPalindrome(String text) {\n        String cleaned = text.replaceAll(\"[^A-Za-z0-9]\", \"\").toLowerCase();\n        String reversed = new StringBuilder(cleaned).reverse().toString();\n        return cleaned.equals(reversed);\n    }\n\n    public static void main(String[] args) {\n        String[] samples = {\"Level\", \"A man, a plan, a canal: Panama\", \"Java\"};\n        for (String sample : samples) {\n            System.out.println(sample + \" -> \" + isPalindrome(sample));\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "بررسی پالیندروم با دو اشاره‌گر",
            "source": "public class Main {\n    static boolean isPalindrome(String text) {\n        int left = 0;\n        int right = text.length() - 1;\n        while (left < right) {\n            while (left < right && !Character.isLetterOrDigit(text.charAt(left))) {\n                left++;\n            }\n            while (left < right && !Character.isLetterOrDigit(text.charAt(right))) {\n                right--;\n            }\n            if (Character.toLowerCase(text.charAt(left)) != Character.toLowerCase(text.charAt(right))) {\n                return false;\n            }\n            left++;\n            right--;\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isPalindrome(\"Racecar\"));\n        System.out.println(isPalindrome(\"Never odd or even\"));\n        System.out.println(isPalindrome(\"Hello\"));\n    }\n}",
            "lang": "java"
        },
        "tip": "قبل از مقایسه فاصله‌ها و علائم و حساسیت حروف را مشخص کنید؛ روش دو اشاره‌گر بدون ساخت رشتهٔ جدید کار می‌کند و حافظهٔ کمتری مصرف می‌کند.",
        "num": "104",
        "title": "Palindrome Check",
        "group": "Java How To's"
    },
    {
        "id": "check-anagram",
        "summary": "دو رشته آناگرام‌اند اگر با مرتب‌سازی حروف یا شمارش فراوانی، دقیقاً کاراکترهای یکسانی داشته باشند. آن‌ها باید پس از حذف فاصله‌ها و lowercase هم طول و هم فراوانی برابر داشته باشند.",
        "points": [
            "روش مرتب‌سازی: آرایه‌های char را مرتب کنید و با Arrays.equals مقایسه کنید؛ ساده و کوتاه است.",
            "روش شمارش: با آرایهٔ ۲۶تایی یا Map<Character,Integer> فراوانی را بشمارید و مقایسه کنید؛ O(n) و برای الفبای بزرگ مناسب است.",
            "اعتبارسنجی: اگر طول دو رشته پس از پاک‌سازی متفاوت باشد فوراً false برگردانید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "مرتب‌سازی",
                    "Arrays.sort + equals",
                    "O(n log n)"
                ],
                [
                    "شمارش",
                    "Map یا آرایهٔ شمارش",
                    "O(n)"
                ],
                [
                    "نرمال‌سازی",
                    "حذف فاصله و lowercase",
                    "فقط حروف/اعداد"
                ]
            ]
        },
        "code": {
            "caption": "بررسی آناگرام با مرتب‌سازی",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static boolean isAnagram(String first, String second) {\n        char[] a = first.replaceAll(\"\\\\s+\", \"\").toLowerCase().toCharArray();\n        char[] b = second.replaceAll(\"\\\\s+\", \"\").toLowerCase().toCharArray();\n        if (a.length != b.length) {\n            return false;\n        }\n        Arrays.sort(a);\n        Arrays.sort(b);\n        return Arrays.equals(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"listen/silent: \" + isAnagram(\"listen\", \"silent\"));\n        System.out.println(\"java/python: \" + isAnagram(\"java\", \"python\"));\n        System.out.println(\"Dormitory / dirty room: \" + isAnagram(\"Dormitory\", \"dirty room\"));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "بررسی آناگرام با شمارش فراوانی",
            "source": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    static boolean isAnagram(String first, String second) {\n        String a = first.replaceAll(\"[^A-Za-z]\", \"\").toLowerCase();\n        String b = second.replaceAll(\"[^A-Za-z]\", \"\").toLowerCase();\n        if (a.length() != b.length()) {\n            return false;\n        }\n        Map<Character, Integer> counts = new HashMap<>();\n        for (char c : a.toCharArray()) {\n            counts.merge(c, 1, Integer::sum);\n        }\n        for (char c : b.toCharArray()) {\n            int remaining = counts.getOrDefault(c, 0);\n            if (remaining == 0) {\n                return false;\n            }\n            counts.put(c, remaining - 1);\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(isAnagram(\"Debit card\", \"Bad credit\"));\n        System.out.println(isAnagram(\"hello\", \"world\"));\n    }\n}",
            "lang": "java"
        },
        "tip": "قبل از مقایسه طول دو رشتهٔ نرمال‌شده را کنترل کنید و مشخص کنید فاصله‌ها و حروف بزرگ/کوچک در مقایسه نادیده گرفته شوند یا نه.",
        "num": "105",
        "title": "Check Anagram",
        "group": "Java How To's"
    },
    {
        "id": "convert-string-to-array",
        "summary": "تبدیل رشته به آرایه با toCharArray برای کاراکترها، split برای جدا کردن بر اساس فاصله یا جداکننده و getBytes برای بایت‌ها انجام می‌شود. String.join نیز آرایه را دوباره به رشته متصل می‌کند.",
        "points": [
            "کاراکترها: text.toCharArray() یک char[] برمی‌گرداند؛ برای دسترسی اندیسی به کاراکترها مناسب است.",
            "کلمات/جداکننده: text.split(\"\\\\s+\") بر اساس فاصله و text.split(\",\") بر اساس کاما؛ برای جداکنندهٔ خاص از Pattern.quote استفاده کنید.",
            "اتصال دوباره: String.join(\",\", array) یا String.join(\" \", words) آرایه را به رشته تبدیل می‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "toCharArray",
                    "آرایهٔ کاراکتر",
                    "char[]"
                ],
                [
                    "split(\"\\\\s+\")",
                    "آرایهٔ کلمات",
                    "حذف فاصله‌های اضافه"
                ],
                [
                    "split(\",\")",
                    "CSV ساده",
                    "برای کاما"
                ],
                [
                    "String.join",
                    "اتصال آرایه",
                    "جداکننده مشخص"
                ]
            ]
        },
        "code": {
            "caption": "تبدیل رشته به آرایه و برگشت",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java is fun\";\n        String[] words = text.split(\"\\\\s+\");\n        char[] letters = \"Java\".toCharArray();\n        System.out.println(\"کلمات: \" + Arrays.toString(words));\n        System.out.println(\"کاراکترها: \" + Arrays.toString(letters));\n        System.out.println(\"اتصال: \" + String.join(\"-\", words));\n\n        String csv = \"علی,سارا,مریم\";\n        String[] names = csv.split(\",\");\n        System.out.println(\"تعداد نام‌ها: \" + names.length);\n        for (String name : names) {\n            System.out.println(\"نام: \" + name);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "تبدیل رشته به آرایهٔ بایت و Stream",
            "source": "import java.nio.charset.StandardCharsets;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        byte[] bytes = \"سلام\".getBytes(StandardCharsets.UTF_8);\n        System.out.println(\"بایت‌ها: \" + Arrays.toString(bytes));\n        System.out.println(\"طول بایت: \" + bytes.length);\n        System.out.println(\"طول کاراکتر: \" + \"سلام\".length());\n\n        String[] parts = \"a,b,,c\".split(\",\");\n        System.out.println(\"split: \" + Arrays.toString(parts));\n        String[] clean = \"a,b,,c\".split(\",\");\n        System.out.println(\"غیرخالی‌ها: \" + Arrays.toString(Arrays.stream(clean)\n                .filter(s -> !s.isEmpty()).toArray(String[]::new)));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای رشته‌های دارای جداکنندهٔ خاص (مثل . یا |) از Pattern.quote استفاده کنید و برای متن یونیکد هنگام تبدیل به بایت charset را UTF-8 بدهید.",
        "num": "106",
        "title": "Convert String to Array",
        "group": "Java How To's"
    },
    {
        "id": "remove-whitespace",
        "summary": "حذف فاصله‌ها با replaceAll(\"\\\\s+\", \"\") همهٔ فاصله‌ها، تب و خطوط جدید را حذف می‌کند. اگر فقط فاصلهٔ معمولی مدنظر است از replace(\" \", \"\") یا حلقه با Character.isWhitespace استفاده کنید.",
        "points": [
            "حذف همهٔ فاصله‌ها: text.replaceAll(\"\\\\s+\", \"\") با Regex تمام کاراکترهای فضای خالی را پاک می‌کند.",
            "فقط فاصلهٔ معمولی: text.replace(\" \", \"\") یا replaceAll(\" +\", \"\") بدون حذف تب و خط جدید.",
            "حذف فاصله‌های دو سر: trim() یا strip() فقط ابتدا و انتها را پاک می‌کند و برای رشته‌های دارای یونیکد strip بهتر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "replaceAll(\"\\\\s+\", \"\")",
                    "حذف همه",
                    "فاصله، تب، خط جدید"
                ],
                [
                    "replace(\" \", \"\")",
                    "فقط فاصله معمولی",
                    "سریع‌تر"
                ],
                [
                    "strip / trim",
                    "حذف دو سر",
                    "حفظ فاصله‌های میانی"
                ]
            ]
        },
        "code": {
            "caption": "حذف فاصله‌ها با replaceAll",
            "source": "public class Main {\n    static String removeWhitespace(String text) {\n        return text.replaceAll(\"\\\\s+\", \"\");\n    }\n\n    public static void main(String[] args) {\n        String text = \"  Java   Programming  \";\n        System.out.println(\"قبل: [\" + text + \"]\");\n        System.out.println(\"بعد: [\" + removeWhitespace(text) + \"]\");\n        System.out.println(\"دو سر: [\" + text.strip() + \"]\");\n        System.out.println(\"فقط فاصله: [\" + text.replace(\" \", \"\") + \"]\");\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "حذف فاصله با حلقه و Character.isWhitespace",
            "source": "public class Main {\n    static String removeWhitespace(String text) {\n        StringBuilder result = new StringBuilder();\n        for (char c : text.toCharArray()) {\n            if (!Character.isWhitespace(c)) {\n                result.append(c);\n            }\n        }\n        return result.toString();\n    }\n\n    public static void main(String[] args) {\n        String text = \"خط اول\\nخط دوم\\tبا تب\";\n        System.out.println(\"حاصل: [\" + removeWhitespace(text) + \"]\");\n        System.out.println(\"طول قبل: \" + text.length() + \" | بعد: \" + removeWhitespace(text).length());\n    }\n}",
            "lang": "java"
        },
        "tip": "مشخص کنید حذف فاصله‌های میانی لازم است یا فقط حذف فاصله‌های دو سر؛ strip برای دو سر و replaceAll برای همهٔ فاصله‌ها مناسب است.",
        "num": "107",
        "title": "Remove Whitespace",
        "group": "Java How To's"
    },
    {
        "id": "count-character-frequency",
        "summary": "شمارش فراوانی کاراکترها با یک Map<Character, Integer> انجام می‌شود. برای هر کاراکتر از merge(c, 1, Integer::sum) یا getOrDefault(c, 0) + 1 استفاده کنید و LinkedHashMap ترتیب ظهور را حفظ می‌کند.",
        "points": [
            "روش اصلی: برای هر کاراکتر freq.merge(c, 1, Integer::sum) تعداد را یک واحد زیاد می‌کند.",
            "ترتیب: LinkedHashMap ترتیب اولین ظهور کاراکترها را حفظ می‌کند؛ HashMap ترتیب مشخصی ندارد و TreeMap بر اساس کاراکتر مرتب است.",
            "فیلتر: اگر فاصله‌ها نباید شمرده شوند Character.isWhitespace(c) را بررسی کنید؛ برای حساس نبودن به بزرگی/کوچکی به lowercase تبدیل کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Map<Character,Integer>",
                    "نگهداری شمارش",
                    "کلید کاراکتر، مقدار تعداد"
                ],
                [
                    "merge",
                    "افزایش شمارش",
                    "freq.merge(c, 1, Integer::sum)"
                ],
                [
                    "LinkedHashMap",
                    "حفظ ترتیب ظهور",
                    "خروجی قابل پیش‌بینی"
                ]
            ]
        },
        "code": {
            "caption": "شمارش فراوانی کاراکترها با LinkedHashMap",
            "source": "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    static Map<Character, Integer> characterFrequency(String text) {\n        Map<Character, Integer> frequency = new LinkedHashMap<>();\n        for (char c : text.toCharArray()) {\n            if (!Character.isWhitespace(c)) {\n                frequency.merge(c, 1, Integer::sum);\n            }\n        }\n        return frequency;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(characterFrequency(\"hello\"));\n        System.out.println(characterFrequency(\"برنامه‌نویسی\"));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "شمارش با getOrDefault و TreeMap مرتب",
            "source": "import java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"banana\";\n        Map<Character, Integer> counts = new TreeMap<>();\n        for (char c : text.toCharArray()) {\n            counts.put(c, counts.getOrDefault(c, 0) + 1);\n        }\n        System.out.println(\"مرتب بر اساس کاراکتر: \" + counts);\n        for (Map.Entry<Character, Integer> entry : counts.entrySet()) {\n            System.out.println(entry.getKey() + \" -> \" + entry.getValue());\n        }\n        int max = java.util.Collections.max(counts.values());\n        System.out.println(\"بیشترین تکرار: \" + max);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای شمارش از merge استفاده کنید چون هم کوتاه‌تر است و هم تکرار کد را کم می‌کند؛ نوع Map را بر اساس نیاز به ترتیب انتخاب کنید.",
        "num": "108",
        "title": "Count Character Frequency",
        "group": "Java How To's"
    },
    {
        "id": "sum-of-array-elements",
        "summary": "جمع عناصر آرایه با حلقهٔ for-each یا Arrays.stream(numbers).sum() انجام می‌شود. برای اعداد بزرگ باید long یا BigInteger را در نظر گرفت تا سرریز رخ ندهد.",
        "points": [
            "حلقه: sum = 0 و برای هر element amount را جمع کنید؛ برای آرایهٔ خالی نتیجه صفر است.",
            "Stream: Arrays.stream(numbers).sum() برای int/long/double؛ برای تبدیل به long از asLongStream یا mapToLong استفاده کنید.",
            "سرریز: مجموع intهای بزرگ می‌تواند از Integer.MAX_VALUE بگذرد؛ در این حالت از long یا BigInteger استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "for-each",
                    "جمع خطی",
                    "O(n)"
                ],
                [
                    "Arrays.stream().sum()",
                    "جمع تابعی",
                    "int/long/double"
                ],
                [
                    "long / BigInteger",
                    "جلوگیری از سرریز",
                    "برای اعداد بزرگ"
                ]
            ]
        },
        "code": {
            "caption": "جمع عناصر آرایه با حلقه و Stream",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static int sumArray(int[] numbers) {\n        int sum = 0;\n        for (int number : numbers) {\n            sum += number;\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {12, 7, 30, 5, 18};\n        System.out.println(\"جمع حلقه: \" + sumArray(numbers));\n        System.out.println(\"جمع Stream: \" + Arrays.stream(numbers).sum());\n        System.out.println(\"میانگین: \" + Arrays.stream(numbers).average().orElse(0));\n        System.out.println(\"جمع آرایهٔ خالی: \" + sumArray(new int[]{}));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "جمع با long برای جلوگیری از سرریز",
            "source": "import java.math.BigInteger;\nimport java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {Integer.MAX_VALUE, Integer.MAX_VALUE, 10};\n        long safeSum = 0;\n        for (int number : numbers) {\n            safeSum += number;\n        }\n        System.out.println(\"long: \" + safeSum);\n        System.out.println(\"int سرریز می‌کند: \" + Arrays.stream(numbers).sum());\n\n        BigInteger bigSum = BigInteger.ZERO;\n        for (int number : numbers) {\n            bigSum = bigSum.add(BigInteger.valueOf(number));\n        }\n        System.out.println(\"BigInteger: \" + bigSum);\n    }\n}",
            "lang": "java"
        },
        "tip": "حالت آرایهٔ خالی را در نظر بگیرید و اگر احتمال سرریز وجود دارد از همان ابتدا جمع‌کننده را long یا BigInteger بگیرید.",
        "num": "109",
        "title": "Sum of Array Elements",
        "group": "Java How To's"
    },
    {
        "id": "find-array-average",
        "summary": "میانگین آرایه برابر مجموع عناصر تقسیم بر طول آرایه است. برای اعشار باید یکی از عملوندها را double کنید: (double) sum / numbers.length و آرایهٔ خالی را قبل از تقسیم بررسی کنید.",
        "points": [
            "فرمول: average = (double) sum / numbers.length؛ بدون cast، تقسیم صحیح بخش اعشار را از بین می‌برد.",
            "آرایهٔ خالی: طول صفر باعث تقسیم بر صفر یا NaN می‌شود؛ یا IllegalArgumentException پرتاب کنید یا Optional.empty برگردانید.",
            "Stream: Arrays.stream(numbers).average() یک OptionalDouble برمی‌گرداند و آرایهٔ خالی را با orElse مدیریت می‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "cast به double",
                    "(double) sum / length",
                    "جلوگیری از تقسیم صحیح"
                ],
                [
                    "آرایهٔ خالی",
                    "طول صفر",
                    "بررسی قبل از تقسیم"
                ],
                [
                    "average()",
                    "OptionalDouble",
                    "روش Stream"
                ]
            ]
        },
        "code": {
            "caption": "محاسبهٔ میانگین آرایه",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static double arrayAverage(int[] numbers) {\n        if (numbers == null || numbers.length == 0) {\n            throw new IllegalArgumentException(\"آرایه خالی است\");\n        }\n        int sum = 0;\n        for (int number : numbers) {\n            sum += number;\n        }\n        return (double) sum / numbers.length;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {12, 7, 30, 5, 18};\n        System.out.printf(\"میانگین: %.2f%n\", arrayAverage(numbers));\n        System.out.println(\"Stream: \" + Arrays.stream(numbers).average().orElse(0.0));\n        try {\n            arrayAverage(new int[]{});\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "میانگین اعداد اعشاری با OptionalDouble",
            "source": "import java.util.Arrays;\nimport java.util.OptionalDouble;\n\npublic class Main {\n    static OptionalDouble average(double[] numbers) {\n        return Arrays.stream(numbers).average();\n    }\n\n    public static void main(String[] args) {\n        double[] scores = {18.5, 19.0, 17.25};\n        average(scores).ifPresent(value -> System.out.printf(\"میانگین: %.3f%n\", value));\n        System.out.println(\"خالی: \" + average(new double[]{}).isPresent());\n        System.out.println(\"جایگزین: \" + average(new double[]{}).orElse(0.0));\n    }\n}",
            "lang": "java"
        },
        "tip": "قبل از تقسیم بررسی کنید آرایه خالی نباشد و همیشه یکی از دو طرف تقسیم را double کنید تا اعشار حفظ شود.",
        "num": "110",
        "title": "Find Array Average",
        "group": "Java How To's"
    },
    {
        "id": "sort-an-array",
        "summary": "Arrays.sort(numbers) آرایه را درجا به‌صورت صعودی مرتب می‌کند. برای حفظ آرایهٔ اصلی یک کپی بگیرید یا با Arrays.stream(numbers).sorted().toArray() نسخهٔ مرتب جدید بسازید.",
        "points": [
            "مرتب‌سازی درجا: Arrays.sort(numbers) برای انواع اولیه و Arrays.sort(objects, comparator) برای اشیاء استفاده می‌شود.",
            "حفظ ترتیب اصلی: Arrays.copyOf(numbers, numbers.length) کپی بگیرید و کپی را مرتب کنید یا از Stream.sorted().toArray() استفاده کنید.",
            "پیچیدگی: مرتب‌سازی اولیه‌ها O(n log n) است؛ برای آرایه‌های بزرگ می‌توان از Arrays.parallelSort استفاده کرد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Arrays.sort",
                    "مرتب‌سازی درجا",
                    "صعودی"
                ],
                [
                    "Arrays.copyOf",
                    "کپی قبل از مرتب‌سازی",
                    "حفظ آرایه اصلی"
                ],
                [
                    "Stream.sorted",
                    "نسخهٔ جدید",
                    "بدون تغییر آرایه"
                ],
                [
                    "parallelSort",
                    "مرتب‌سازی موازی",
                    "آرایه‌های بزرگ"
                ]
            ]
        },
        "code": {
            "caption": "مرتب‌سازی صعودی و نزولی آرایه",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static int[] sortArray(int[] numbers) {\n        int[] sorted = Arrays.copyOf(numbers, numbers.length);\n        Arrays.sort(sorted);\n        return sorted;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {42, 7, 19, 3, 25};\n        int[] sorted = sortArray(numbers);\n        System.out.println(\"اصلی: \" + Arrays.toString(numbers));\n        System.out.println(\"صعودی: \" + Arrays.toString(sorted));\n\n        Integer[] descending = {42, 7, 19, 3, 25};\n        Arrays.sort(descending, java.util.Comparator.reverseOrder());\n        System.out.println(\"نزولی: \" + Arrays.toString(descending));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "مرتب‌سازی با Stream بدون تغییر آرایه",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {5, 1, 9, 3, 7};\n        int[] sorted = Arrays.stream(numbers).sorted().toArray();\n        System.out.println(\"اصلی: \" + Arrays.toString(numbers));\n        System.out.println(\"مرتب: \" + Arrays.toString(sorted));\n\n        String[] languages = {\"Java\", \"Go\", \"Python\", \"C++\"};\n        Arrays.sort(languages);\n        System.out.println(\"زبان‌ها: \" + Arrays.toString(languages));\n    }\n}",
            "lang": "java"
        },
        "tip": "اگر آرایهٔ اصلی بعداً لازم است حتماً قبل از Arrays.sort کپی بگیرید؛ برای انواع اولیه نمی‌توان Comparator نزولی مستقیم داد و باید Integer[] یا Stream استفاده کرد.",
        "num": "111",
        "title": "Sort an Array",
        "group": "Java How To's"
    },
    {
        "id": "find-smallest-element",
        "summary": "برای یافتن کوچک‌ترین عنصر، مقدار اولیه را numbers[0] قرار دهید و با حلقه هر عضو را مقایسه کنید. آرایهٔ خالی را جدا مدیریت کنید و Math.min کد را خوانا می‌کند.",
        "points": [
            "روش حلقه: smallest = numbers[0] و سپس برای هر عضو smallest = Math.min(smallest, number).",
            "آرایهٔ خالی: دسترسی به numbers[0] خطای ArrayIndexOutOfBounds می‌دهد؛ قبل از شروع طول را بررسی کنید.",
            "آرایهٔ اشیاء: با Comparator یا Collections.min کار کنید؛ Stream نیز min() را با Comparator ارائه می‌دهد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "numbers[0]",
                    "مقدار اولیه",
                    "آرایه نباید خالی باشد"
                ],
                [
                    "Math.min",
                    "مقایسه و انتخاب",
                    "خوانا"
                ],
                [
                    "Stream.min",
                    "روش تابعی",
                    "OptionalInt"
                ]
            ]
        },
        "code": {
            "caption": "یافتن کوچک‌ترین عنصر آرایه",
            "source": "public class Main {\n    static int findSmallest(int[] numbers) {\n        if (numbers == null || numbers.length == 0) {\n            throw new IllegalArgumentException(\"آرایه خالی است\");\n        }\n        int smallest = numbers[0];\n        for (int number : numbers) {\n            smallest = Math.min(smallest, number);\n        }\n        return smallest;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {42, 7, -3, 25, 0};\n        System.out.println(\"کوچک‌ترین: \" + findSmallest(numbers));\n        try {\n            findSmallest(new int[]{});\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "یافتن کمینه با Stream و آرایهٔ اشیاء",
            "source": "import java.util.Arrays;\nimport java.util.Comparator;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {42, 7, -3, 25, 0};\n        int min = Arrays.stream(numbers).min().orElseThrow();\n        System.out.println(\"کمینه: \" + min);\n\n        String[] names = {\"مریم\", \"علی\", \"سارا\"};\n        String shortest = Arrays.stream(names)\n                .min(Comparator.comparingInt(String::length))\n                .orElse(\"ندارد\");\n        System.out.println(\"کوتاه‌ترین نام: \" + shortest);\n    }\n}",
            "lang": "java"
        },
        "tip": "مقدار اولیه را از خود آرایه بگیرید نه از Integer.MAX_VALUE تا برای همهٔ اعداد از جمله مقادیر حدی درست کار کند و آرایهٔ خالی را مدیریت کنید.",
        "num": "112",
        "title": "Find Smallest Element",
        "group": "Java How To's"
    },
    {
        "id": "find-largest-element",
        "summary": "برای یافتن بزرگ‌ترین عنصر مانند کمینه با numbers[0] شروع کنید و در هر تکرار Math.max به کار ببرید. برای مقایسهٔ اشیا از Comparator استفاده کنید.",
        "points": [
            "روش حلقه: largest = numbers[0] و سپس largest = Math.max(largest, number) برای هر عضو.",
            "آرایهٔ خالی: قبل از numbers[0] بررسی کنید و IllegalArgumentException یا Optional برگردانید.",
            "اشیا: Comparator.comparing(...) یا Comparable را به کار ببرید؛ Arrays.stream(...).max(comparator) نیز گزینهٔ خوبی است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "numbers[0]",
                    "مقدار اولیه",
                    "بررسی آرایه خالی"
                ],
                [
                    "Math.max",
                    "انتخاب بزرگ‌تر",
                    "O(n)"
                ],
                [
                    "Comparator",
                    "مقایسهٔ اشیا",
                    "Stream.max"
                ]
            ]
        },
        "code": {
            "caption": "یافتن بزرگ‌ترین عنصر آرایه",
            "source": "public class Main {\n    static int findLargest(int[] numbers) {\n        if (numbers == null || numbers.length == 0) {\n            throw new IllegalArgumentException(\"آرایه خالی است\");\n        }\n        int largest = numbers[0];\n        for (int number : numbers) {\n            largest = Math.max(largest, number);\n        }\n        return largest;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {42, 7, -3, 25, 90};\n        System.out.println(\"بزرگ‌ترین: \" + findLargest(numbers));\n        int[] negatives = {-10, -5, -20};\n        System.out.println(\"بزرگ‌ترین منفی: \" + findLargest(negatives));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "یافتن بزرگ‌ترین با Stream",
            "source": "import java.util.Arrays;\nimport java.util.Comparator;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {42, 7, -3, 25, 90};\n        System.out.println(\"بیشینه: \" + Arrays.stream(numbers).max().orElseThrow());\n\n        String[] words = {\"جاوا\", \"برنامه‌نویسی\", \"کد\"};\n        String longest = Arrays.stream(words)\n                .max(Comparator.comparingInt(String::length))\n                .orElse(\"ندارد\");\n        System.out.println(\"بلندترین: \" + longest);\n    }\n}",
            "lang": "java"
        },
        "tip": "مقدار اولیه را از خود آرایه انتخاب کنید و برای اشیاء Comparator مناسب بدهید تا مقایسه بر اساس معیار درست انجام شود.",
        "num": "113",
        "title": "Find Largest Element",
        "group": "Java How To's"
    },
    {
        "id": "second-largest",
        "summary": "برای یافتن دومین عدد بزرگ (با احتساب تکرارها به‌عنوان مقدار یکسان) دو متغیر largest و second نگه دارید: اگر n > largest بود second = largest و largest = n، و اگر n < largest && n > second بود second = n. آرایهٔ کوچک‌تر از ۲ و مقادیر تکراری را مدیریت کنید.",
        "points": [
            "الگوریتم یک‌پاس: largest و second را با Integer.MIN_VALUE شروع کنید و در هر مقایسه به‌روزرسانی کنید.",
            "تکراری‌ها: شرط number < largest باعث می‌شود مقدار برابر با بزرگ‌ترین، دومین بزرگ‌ترین نشود؛ اگر تکرارها ملاک‌اند باید شرط را تغییر دهید.",
            "اعتبارسنجی: اگر آرایه کمتر از ۲ عضو داشته باشد یا مقدار دومی وجود نداشت IllegalArgumentException پرتاب کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "largest / second",
                    "دو متغیر",
                    "یک پاس O(n)"
                ],
                [
                    "number > largest",
                    "بزرگ‌تر جدید",
                    "second = largest"
                ],
                [
                    "number < largest && number > second",
                    "دومین جدید",
                    "مقادیر تکراری نادیده گرفته می‌شوند"
                ],
                [
                    "آرایه کوتاه",
                    "طول < 2",
                    "خطای ورودی"
                ]
            ]
        },
        "code": {
            "caption": "یافتن دومین عدد بزرگ در یک پاس",
            "source": "public class Main {\n    static int secondLargest(int[] numbers) {\n        if (numbers == null || numbers.length < 2) {\n            throw new IllegalArgumentException(\"آرایه باید حداقل دو عضو داشته باشد\");\n        }\n        int largest = Integer.MIN_VALUE;\n        int second = Integer.MIN_VALUE;\n        for (int number : numbers) {\n            if (number > largest) {\n                second = largest;\n                largest = number;\n            } else if (number < largest && number > second) {\n                second = number;\n            }\n        }\n        if (second == Integer.MIN_VALUE) {\n            throw new IllegalArgumentException(\"مقدار دومی وجود ندارد\");\n        }\n        return second;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(secondLargest(new int[]{12, 45, 7, 45, 30, 99}));\n        System.out.println(secondLargest(new int[]{10, 20, 30, 20}));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "دومین بزرگ‌ترین با مرتب‌سازی",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static int secondLargestSorted(int[] numbers) {\n        if (numbers == null || numbers.length < 2) {\n            throw new IllegalArgumentException(\"آرایه باید حداقل دو عضو داشته باشد\");\n        }\n        int[] sorted = Arrays.stream(numbers).sorted().toArray();\n        for (int i = sorted.length - 2; i >= 0; i--) {\n            if (sorted[i] != sorted[sorted.length - 1]) {\n                return sorted[i];\n            }\n        }\n        throw new IllegalArgumentException(\"مقدار دومی وجود ندارد\");\n    }\n\n    public static void main(String[] args) {\n        System.out.println(secondLargestSorted(new int[]{10, 20, 30, 20}));\n        try {\n            System.out.println(secondLargestSorted(new int[]{7, 7}));\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "مشخص کنید تکرار مقدار بزرگ‌ترین آیا دومین بزرگ محسوب می‌شود یا نه؛ الگوریتم یک‌پاس برای آرایه‌های بزرگ بهینه‌تر از مرتب‌سازی است.",
        "num": "114",
        "title": "Second Largest",
        "group": "Java How To's"
    },
    {
        "id": "array-min-and-max",
        "summary": "کمینه و بیشینهٔ آرایه را می‌توان در یک پاس هم‌زمان به دست آورد و در قالب آرایهٔ int[]{min, max} یا یک record برگرداند. یک پاس O(n) از دو مرتب‌سازی یا دو حلقه جدا بهتر است.",
        "points": [
            "روش یک‌پاس: min و max را با numbers[0] شروع کنید و در یک حلقه هر دو را به‌روزرسانی کنید.",
            "بازگشت دو مقدار: در جاوا نمی‌توان چند مقدار را مستقیم برگرداند؛ از int[]، record یا کلاس کوچک استفاده کنید.",
            "آرایهٔ خالی: قبل از دسترسی به numbers[0] خطا بدهید یا Optional برگردانید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "یک پاس",
                    "min و max هم‌زمان",
                    "O(n)"
                ],
                [
                    "int[]{min, max}",
                    "بازگشت دو مقدار",
                    "سبک"
                ],
                [
                    "record MinMax",
                    "خوانایی بیشتر",
                    "Java 16+"
                ]
            ]
        },
        "code": {
            "caption": "محاسبهٔ هم‌زمان کمینه و بیشینه",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static int[] arrayMinMax(int[] numbers) {\n        if (numbers == null || numbers.length == 0) {\n            throw new IllegalArgumentException(\"آرایه خالی است\");\n        }\n        int min = numbers[0];\n        int max = numbers[0];\n        for (int number : numbers) {\n            if (number < min) min = number;\n            if (number > max) max = number;\n        }\n        return new int[]{min, max};\n    }\n\n    public static void main(String[] args) {\n        int[] result = arrayMinMax(new int[]{42, 7, -3, 25, 90});\n        System.out.println(\"[min, max] = \" + Arrays.toString(result));\n        System.out.println(\"کمینه: \" + result[0] + \" | بیشینه: \" + result[1]);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "بازگرداندن MinMax با record",
            "source": "public class Main {\n    record MinMax(int min, int max) {}\n\n    static MinMax findMinMax(int[] numbers) {\n        if (numbers == null || numbers.length == 0) {\n            throw new IllegalArgumentException(\"آرایه خالی است\");\n        }\n        int min = numbers[0];\n        int max = numbers[0];\n        for (int number : numbers) {\n            min = Math.min(min, number);\n            max = Math.max(max, number);\n        }\n        return new MinMax(min, max);\n    }\n\n    public static void main(String[] args) {\n        MinMax result = findMinMax(new int[]{15, 3, 27, 8, 3});\n        System.out.println(\"کمینه: \" + result.min() + \" | بیشینه: \" + result.max());\n    }\n}",
            "lang": "java"
        },
        "tip": "برای خوانایی بیشتر از record استفاده کنید و در هر صورت آرایهٔ خالی را قبل از خواندن اولین عنصر بررسی کنید.",
        "num": "115",
        "title": "Array Min and Max",
        "group": "Java How To's"
    },
    {
        "id": "merge-two-arrays",
        "summary": "ادغام دو آرایه با ساخت آرایه‌ای به طول مجموع و کپی بخش‌ها با System.arraycopy یا IntStream.concat انجام می‌شود. طول آرایهٔ جدید باید دقیقاً مجموع طول دو آرایه باشد.",
        "points": [
            "روش اصلی: int[] merged = new int[a.length + b.length]؛ سپس System.arraycopy برای هر دو بخش.",
            "روش Stream: IntStream.concat(Arrays.stream(a), Arrays.stream(b)).toArray() کوتاه است اما برای انواع اولیه محدودتر است.",
            "نکته: می‌توان ادغام مرتب انجام داد اگر دو آرایه از قبل مرتب باشند؛ برای ادغام ساده کافی است پشت سر هم قرار گیرند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "System.arraycopy",
                    "کپی سریع",
                    "پارامترها: مبدأ، offset، مقصد، offset، طول"
                ],
                [
                    "IntStream.concat",
                    "روش تابعی",
                    "آرایهٔ جدید"
                ],
                [
                    "طول",
                    "a.length + b.length",
                    "جلوگیری از خطای اندیس"
                ]
            ]
        },
        "code": {
            "caption": "ادغام دو آرایه با System.arraycopy",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static int[] mergeArrays(int[] first, int[] second) {\n        int[] merged = new int[first.length + second.length];\n        System.arraycopy(first, 0, merged, 0, first.length);\n        System.arraycopy(second, 0, merged, first.length, second.length);\n        return merged;\n    }\n\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int[] b = {4, 5, 6, 7};\n        int[] merged = mergeArrays(a, b);\n        System.out.println(Arrays.toString(merged));\n        System.out.println(\"طول: \" + merged.length);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "ادغام با IntStream و ادغام مرتب",
            "source": "import java.util.Arrays;\nimport java.util.stream.IntStream;\n\npublic class Main {\n    static int[] mergeSorted(int[] a, int[] b) {\n        int[] result = new int[a.length + b.length];\n        int i = 0, j = 0, k = 0;\n        while (i < a.length && j < b.length) {\n            result[k++] = a[i] <= b[j] ? a[i++] : b[j++];\n        }\n        while (i < a.length) result[k++] = a[i++];\n        while (j < b.length) result[k++] = b[j++];\n        return result;\n    }\n\n    public static void main(String[] args) {\n        int[] concat = IntStream.concat(\n                IntStream.of(1, 3, 5), IntStream.of(2, 4, 6)).toArray();\n        System.out.println(\"concat: \" + Arrays.toString(concat));\n        System.out.println(\"مرتب: \" + Arrays.toString(mergeSorted(\n                new int[]{1, 4, 7}, new int[]{2, 3, 8, 9})));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای آرایه‌های ساده System.arraycopy سریع و مطمئن است؛ اگر دو آرایه مرتب‌اند الگوریتم دو اشاره‌گر نتیجهٔ مرتب را در O(n+m) می‌دهد.",
        "num": "116",
        "title": "Merge Two Arrays",
        "group": "Java How To's"
    },
    {
        "id": "remove-duplicates",
        "summary": "حذف تکراری‌های آرایه با LinkedHashSet انجام می‌شود تا ترتیب اولین ظهور حفظ شود؛ سپس مجموعه را به آرایه یا List تبدیل کنید. Stream.distinct() نیز همین کار را انجام می‌دهد.",
        "points": [
            "روش اصلی: عناصر را در LinkedHashSet بریزید و از آن آرایه بسازید؛ HashSet ترتیب را حفظ نمی‌کند.",
            "روش Stream: Arrays.stream(numbers).distinct().toArray() کوتاه است و ترتیب را حفظ می‌کند.",
            "نکته: اگر آرایه از قبل مرتب باشد می‌توان بدون Set و با مقایسهٔ عنصر قبلی تکراری‌ها را حذف کرد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "LinkedHashSet",
                    "یکتایی + ترتیب",
                    "O(n) میانگین"
                ],
                [
                    "distinct()",
                    "روش Stream",
                    "حفظ ترتیب"
                ],
                [
                    "HashSet",
                    "بدون ترتیب",
                    "برای حذف ساده کافی است"
                ]
            ]
        },
        "code": {
            "caption": "حذف تکراری‌ها با LinkedHashSet",
            "source": "import java.util.Arrays;\nimport java.util.LinkedHashSet;\nimport java.util.Set;\n\npublic class Main {\n    static int[] removeDuplicates(int[] numbers) {\n        Set<Integer> unique = new LinkedHashSet<>();\n        for (int number : numbers) {\n            unique.add(number);\n        }\n        int[] result = new int[unique.size()];\n        int index = 0;\n        for (int number : unique) {\n            result[index++] = number;\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {3, 1, 4, 1, 5, 4, 3};\n        int[] unique = removeDuplicates(numbers);\n        System.out.println(\"اصلی: \" + Arrays.toString(numbers));\n        System.out.println(\"یکتا: \" + Arrays.toString(unique));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "حذف تکراری‌ها با Stream",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {5, 2, 5, 1, 2, 3};\n        int[] unique = Arrays.stream(numbers).distinct().toArray();\n        System.out.println(\"یکتا: \" + Arrays.toString(unique));\n\n        int[] sortedUnique = Arrays.stream(numbers).sorted().distinct().toArray();\n        System.out.println(\"مرتب و یکتا: \" + Arrays.toString(sortedUnique));\n    }\n}",
            "lang": "java"
        },
        "tip": "اگر ترتیب عناصر مهم است LinkedHashSet یا distinct() را انتخاب کنید؛ HashSet فقط وقتی کافی است که ترتیب خروجی اهمیتی نداشته باشد.",
        "num": "117",
        "title": "Remove Duplicates",
        "group": "Java How To's"
    },
    {
        "id": "find-duplicates",
        "summary": "پیدا کردن عناصر تکراری با یک Set به نام seen انجام می‌شود: اگر seen.add(n) مقدار false برگرداند یعنی n قبلاً دیده شده و تکراری است. آن را در Set دیگری نگه دارید تا هر تکراری یک‌بار گزارش شود.",
        "points": [
            "روش اصلی: Set<Integer> seen و Set<Integer> duplicates؛ اگر !seen.add(n) بود duplicates.add(n).",
            "خروجی: LinkedHashSet یا List ترتیب ظهور اولین تکرار را حفظ می‌کند؛ اگر تعداد تکرار هر عنصر مهم است از Map استفاده کنید.",
            "کارایی: O(n) میانگین؛ روش مرتب‌سازی و مقایسهٔ همسایه‌ها O(n log n) است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "seen.add(n)",
                    "false یعنی تکراری",
                    "Set یکتایی را تضمین می‌کند"
                ],
                [
                    "duplicates",
                    "جلوگیری از گزارش چندباره",
                    "Set یا List"
                ],
                [
                    "HashMap",
                    "شمارش تعداد تکرار",
                    "merge"
                ]
            ]
        },
        "code": {
            "caption": "یافتن عناصر تکراری با Set",
            "source": "import java.util.ArrayList;\nimport java.util.LinkedHashSet;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n    static List<Integer> findDuplicates(int[] numbers) {\n        Set<Integer> seen = new LinkedHashSet<>();\n        Set<Integer> duplicates = new LinkedHashSet<>();\n        for (int number : numbers) {\n            if (!seen.add(number)) {\n                duplicates.add(number);\n            }\n        }\n        return new ArrayList<>(duplicates);\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {3, 1, 4, 1, 5, 3, 1};\n        System.out.println(\"تکراری‌ها: \" + findDuplicates(numbers));\n        System.out.println(\"بدون تکرار: \" + findDuplicates(new int[]{1, 2, 3}));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "شمارش تعداد تکرار هر عنصر با Map",
            "source": "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {3, 1, 4, 1, 5, 3, 1};\n        Map<Integer, Integer> counts = new LinkedHashMap<>();\n        for (int number : numbers) {\n            counts.merge(number, 1, Integer::sum);\n        }\n        System.out.println(\"همه: \" + counts);\n        counts.forEach((number, count) -> {\n            if (count > 1) {\n                System.out.println(number + \" -> \" + count + \" بار\");\n            }\n        });\n    }\n}",
            "lang": "java"
        },
        "tip": "Set دوم را برای جلوگیری از گزارش تکراری‌های چندباره به کار ببرید و اگر تعداد تکرار هر مقدار لازم است Map را انتخاب کنید.",
        "num": "118",
        "title": "Find Duplicates",
        "group": "Java How To's"
    },
    {
        "id": "shuffle-an-array",
        "summary": "برای جابه‌جایی تصادفی آرایه، الگوریتم Fisher-Yates را از انتها به ابتدا پیاده کنید: برای i از length-1 تا 1، j = random.nextInt(i + 1) و عناصر i و j را جابه‌جا کنید. روی کپی کار کنید تا آرایهٔ اصلی حفظ شود.",
        "points": [
            "الگوریتم: هر جایگشت با احتمال یکسان تولید می‌شود؛ حلقه از انتها به 1 و انتخاب j در [0, i].",
            "حفظ آرایهٔ اصلی: ابتدا Arrays.copyOf(numbers, numbers.length) بگیرید و کپی را به هم بریزید.",
            "جایگزین: برای List از Collections.shuffle(list, random) استفاده کنید؛ برای آرایهٔ اولیه نمی‌توان Collections.shuffle را مستقیم به کار برد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Fisher-Yates",
                    "جابه‌جایی یکنواخت",
                    "O(n)"
                ],
                [
                    "nextInt(i + 1)",
                    "انتخاب اندیس",
                    "بازهٔ [0, i]"
                ],
                [
                    "کپی",
                    "حفظ ترتیب اصلی",
                    "Arrays.copyOf"
                ],
                [
                    "Collections.shuffle",
                    "برای List",
                    "با Random برای تکرارپذیری"
                ]
            ]
        },
        "code": {
            "caption": "به‌هم‌ریختن آرایه با Fisher-Yates",
            "source": "import java.util.Arrays;\nimport java.util.Random;\n\npublic class Main {\n    static int[] shuffleArray(int[] numbers, Random random) {\n        int[] copy = Arrays.copyOf(numbers, numbers.length);\n        for (int i = copy.length - 1; i > 0; i--) {\n            int j = random.nextInt(i + 1);\n            int temp = copy[i];\n            copy[i] = copy[j];\n            copy[j] = temp;\n        }\n        return copy;\n    }\n\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3, 4, 5, 6};\n        System.out.println(\"اصلی: \" + Arrays.toString(numbers));\n        System.out.println(\"تصادفی: \" + Arrays.toString(shuffleArray(numbers, new Random(7))));\n        System.out.println(\"تصادفی ۲: \" + Arrays.toString(shuffleArray(numbers, new Random(7))));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "به‌هم‌ریختن List با Collections.shuffle",
            "source": "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\nimport java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> cards = new ArrayList<>(List.of(\"A\", \"2\", \"3\", \"4\", \"5\"));\n        Collections.shuffle(cards, new Random(42));\n        System.out.println(\"بر زده: \" + cards);\n\n        Collections.shuffle(cards, new Random(42));\n        System.out.println(\"تکرار با همان seed: \" + cards);\n    }\n}",
            "lang": "java"
        },
        "tip": "روی کپی آرایه کار کنید تا دادهٔ اصلی تغییر نکند و برای تست‌های تکرارپذیر Random را با seed مشخص بسازید.",
        "num": "119",
        "title": "Shuffle an Array",
        "group": "Java How To's"
    },
    {
        "id": "factorial-of-a-number",
        "summary": "فاکتوریل n حاصل‌ضرب اعداد 1 تا n است و 0! برابر 1 تعریف می‌شود. نتیجه را در long نگه دارید؛ 20! در long جا می‌شود اما برای n بزرگ‌تر BigInteger لازم است و ورودی منفی باید خطا بدهد.",
        "points": [
            "روش حلقه: result = 1 و برای i از 2 تا n مقدار result *= i؛ حلقه برای 0 و 1 اجرا نمی‌شود و نتیجه 1 می‌ماند.",
            "محدوده: 20! بزرگ‌ترین فاکتوریل قابل نگهداری در long است (2,432,902,008,176,640,000)؛ برای بیشتر از آن BigInteger استفاده کنید.",
            "اعتبارسنجی: n < 0 نامعتبر است؛ نسخهٔ بازگشتی factorial(n) = n * factorial(n-1) برای nهای بزرگ می‌تواند StackOverflowError بدهد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "0! = 1",
                    "قرارداد",
                    "حلقه نتیجه 1"
                ],
                [
                    "long",
                    "تا 20!",
                    "بیشتر از آن سرریز"
                ],
                [
                    "BigInteger",
                    "اعداد بزرگ",
                    "ضرب با multiply"
                ],
                [
                    "n < 0",
                    "نامعتبر",
                    "IllegalArgumentException"
                ]
            ]
        },
        "code": {
            "caption": "محاسبهٔ فاکتوریل با حلقه و بررسی محدوده",
            "source": "public class Main {\n    static long factorial(int n) {\n        if (n < 0) {\n            throw new IllegalArgumentException(\"عدد منفی فاکتوریل ندارد\");\n        }\n        if (n > 20) {\n            throw new IllegalArgumentException(\"برای n بزرگ‌تر از 20 از BigInteger استفاده کنید\");\n        }\n        long result = 1;\n        for (int i = 2; i <= n; i++) {\n            result *= i;\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"5! = \" + factorial(5));\n        System.out.println(\"0! = \" + factorial(0));\n        System.out.println(\"20! = \" + factorial(20));\n        try {\n            factorial(-3);\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "فاکتوریل با BigInteger و نسخهٔ بازگشتی",
            "source": "import java.math.BigInteger;\n\npublic class Main {\n    static BigInteger factorialBig(int n) {\n        if (n < 0) {\n            throw new IllegalArgumentException(\"n باید نامنفی باشد\");\n        }\n        BigInteger result = BigInteger.ONE;\n        for (int i = 2; i <= n; i++) {\n            result = result.multiply(BigInteger.valueOf(i));\n        }\n        return result;\n    }\n\n    static long factorialRecursive(int n) {\n        if (n < 0) throw new IllegalArgumentException(\"n منفی است\");\n        return n <= 1 ? 1 : n * factorialRecursive(n - 1);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"30! = \" + factorialBig(30));\n        System.out.println(\"6! = \" + factorialRecursive(6));\n    }\n}",
            "lang": "java"
        },
        "tip": "فاکتوریل 0 و 1 را برابر 1 برگردانید و برای ورودی منفی خطای واضح بدهید؛ برای اعداد بزرگ از BigInteger استفاده کنید.",
        "num": "120",
        "title": "Factorial of a Number",
        "group": "Java How To's"
    },
    {
        "id": "fibonacci-sequence",
        "summary": "دنبالهٔ فیبوناچی با دو مقدار a = 0 و b = 1 آغاز می‌شود و هر جمله مجموع دو جملهٔ قبل است. نسخهٔ تکراری O(n) و بهینه است؛ نسخهٔ بازگشتی ساده برای nهای بزرگ کند می‌شود.",
        "points": [
            "روش تکراری: در هر گام a را چاپ و (a, b) را به (b, a + b) تبدیل کنید؛ تعداد جمله‌ها را با count کنترل کنید.",
            "حافظه: نیازی به ذخیرهٔ همهٔ جمله‌ها نیست مگر خروجی آرایه بخواهید؛ با دو متغیر O(1) حافظه کافی است.",
            "محدوده: برای جمله‌های خیلی بزرگ long سرریز می‌کند؛ از BigInteger استفاده کنید یا محدودیت ورودی بگذارید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "a = 0, b = 1",
                    "مقادیر اولیه",
                    "0, 1, 1, 2, 3, 5, ..."
                ],
                [
                    "(a, b) = (b, a + b)",
                    "انتقال",
                    "O(n)"
                ],
                [
                    "بازگشتی",
                    "ساده اما کند",
                    "O(2^n) بدون memo"
                ],
                [
                    "BigInteger",
                    "جمله‌های بزرگ",
                    "برای n خیلی زیاد"
                ]
            ]
        },
        "code": {
            "caption": "تولید دنبالهٔ فیبوناچی به‌صورت تکراری",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static long[] fibonacci(int count) {\n        if (count < 0) {\n            throw new IllegalArgumentException(\"تعداد اعضا منفی نیست\");\n        }\n        long[] result = new long[count];\n        long a = 0;\n        long b = 1;\n        for (int i = 0; i < count; i++) {\n            result[i] = a;\n            long next = a + b;\n            a = b;\n            b = next;\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(fibonacci(10)));\n        System.out.println(\"تعداد 0: \" + fibonacci(0).length);\n        System.out.println(\"تعداد 1: \" + Arrays.toString(fibonacci(1)));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "فیبوناچی تا سقف مقدار و با BigInteger",
            "source": "import java.math.BigInteger;\nimport java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static List<BigInteger> fibonacciBig(int count) {\n        List<BigInteger> result = new ArrayList<>();\n        BigInteger a = BigInteger.ZERO;\n        BigInteger b = BigInteger.ONE;\n        for (int i = 0; i < count; i++) {\n            result.add(a);\n            BigInteger next = a.add(b);\n            a = b;\n            b = next;\n        }\n        return result;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(fibonacciBig(15));\n        System.out.println(\"جملهٔ ۱۰۰: \" + fibonacciBig(101).get(100));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای تعداد زیاد جمله‌ها روش تکراری را به کار ببرید نه بازگشتی ساده و اگر جمله‌ها از محدودهٔ long فراتر می‌روند از BigInteger استفاده کنید.",
        "num": "121",
        "title": "Fibonacci Sequence",
        "group": "Java How To's"
    },
    {
        "id": "find-gcd",
        "summary": "بزرگ‌ترین مقسوم‌علیه مشترک دو عدد با الگوریتم اقلیدس محاسبه می‌شود: تا وقتی b != 0 باقی‌ماندهٔ a % b را حساب و (a, b) را با (b, a % b) جایگزین کنید؛ خروجی a است. با Math.abs مقادیر منفی را نرمال کنید.",
        "points": [
            "الگوریتم اقلیدس: gcd(a, 0) = a و gcd(a, b) = gcd(b, a % b)؛ پیچیدگی O(log min(a,b)).",
            "اعداد منفی: قبل از شروع a = Math.abs(a) و b = Math.abs(b)؛ gcd(0, 0) = 0 است.",
            "جایگزین: کلاس BigInteger متد gcd دارد؛ برای چند عدد gcd را به‌صورت زنجیره‌ای به کار ببرید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "a % b",
                    "باقی‌مانده",
                    "گام اصلی اقلیدس"
                ],
                [
                    "while (b != 0)",
                    "شرط پایان",
                    "خروجی a"
                ],
                [
                    "Math.abs",
                    "نرمال‌سازی منفی",
                    "gcd(-24, 36) = 12"
                ]
            ]
        },
        "code": {
            "caption": "محاسبهٔ GCD با الگوریتم اقلیدس",
            "source": "public class Main {\n    static int gcd(int a, int b) {\n        a = Math.abs(a);\n        b = Math.abs(b);\n        while (b != 0) {\n            int temp = b;\n            b = a % b;\n            a = temp;\n        }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"gcd(48, 18) = \" + gcd(48, 18));\n        System.out.println(\"gcd(-24, 36) = \" + gcd(-24, 36));\n        System.out.println(\"gcd(0, 15) = \" + gcd(0, 15));\n        System.out.println(\"gcd(7, 13) = \" + gcd(7, 13));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "GCD و LCM با هم و BigInteger",
            "source": "import java.math.BigInteger;\n\npublic class Main {\n    static int gcd(int a, int b) {\n        a = Math.abs(a);\n        b = Math.abs(b);\n        while (b != 0) {\n            int temp = b;\n            b = a % b;\n            a = temp;\n        }\n        return a;\n    }\n\n    static int lcm(int a, int b) {\n        return Math.abs(a / gcd(a, b) * b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"gcd: \" + gcd(12, 18) + \" | lcm: \" + lcm(12, 18));\n        BigInteger bigGcd = BigInteger.valueOf(48).gcd(BigInteger.valueOf(180));\n        System.out.println(\"BigInteger gcd: \" + bigGcd);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای اعداد منفی ورودی را با Math.abs نرمال کنید و در محاسبهٔ LCM ابتدا تقسیم بر GCD انجام دهید تا از سرریز جلوگیری شود.",
        "num": "122",
        "title": "Find GCD",
        "group": "Java How To's"
    },
    {
        "id": "check-prime-number",
        "summary": "عدد اول فقط بر 1 و خودش بخش‌پذیر است. اعداد کمتر از 2 اول نیستند؛ 2 اول است، زوج‌های بزرگ‌تر نه و برای بقیه مقسوم‌علیه‌ها را تا i * i <= n بررسی کنید که پیچیدگی O(√n) دارد.",
        "points": [
            "شرایط پایه: عدد < 2 اول نیست؛ 2 اول است؛ هر عدد زوج بزرگ‌تر از 2 اول نیست.",
            "حلقه: از 3 با گام 2 تا i * i <= n بررسی کنید اگر n % i == 0 بود مرکب است.",
            "کارایی: بررسی i * i <= n از i <= Math.sqrt(n) نیز امن‌تر است چون از سرریز یا خطای اعشار جلوگیری می‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "n < 2",
                    "غیر اول",
                    "0 و 1 اول نیستند"
                ],
                [
                    "n == 2",
                    "اول",
                    "تنها زوج اول"
                ],
                [
                    "i * i <= n",
                    "شرط حلقه",
                    "O(√n)"
                ],
                [
                    "گام 2",
                    "فقط فردها",
                    "پس از بررسی زوج بودن"
                ]
            ]
        },
        "code": {
            "caption": "بررسی اول بودن عدد",
            "source": "public class Main {\n    static boolean isPrime(int number) {\n        if (number < 2) {\n            return false;\n        }\n        if (number == 2) {\n            return true;\n        }\n        if (number % 2 == 0) {\n            return false;\n        }\n        for (int divisor = 3; divisor * divisor <= number; divisor += 2) {\n            if (number % divisor == 0) {\n                return false;\n            }\n        }\n        return true;\n    }\n\n    public static void main(String[] args) {\n        int[] candidates = {-5, 0, 1, 2, 17, 18, 29, 97};\n        for (int candidate : candidates) {\n            System.out.println(candidate + \" -> \" + isPrime(candidate));\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "غربال اراتوستن برای اعداد اول تا سقف",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    static boolean[] sieve(int limit) {\n        boolean[] prime = new boolean[limit + 1];\n        Arrays.fill(prime, true);\n        if (limit >= 0) prime[0] = false;\n        if (limit >= 1) prime[1] = false;\n        for (int p = 2; p * p <= limit; p++) {\n            if (prime[p]) {\n                for (int multiple = p * p; multiple <= limit; multiple += p) {\n                    prime[multiple] = false;\n                }\n            }\n        }\n        return prime;\n    }\n\n    public static void main(String[] args) {\n        boolean[] prime = sieve(30);\n        for (int n = 0; n < prime.length; n++) {\n            if (prime[n]) System.out.print(n + \" \");\n        }\n        System.out.println();\n    }\n}",
            "lang": "java"
        },
        "tip": "برای بررسی یک عدد روش O(√n) کافی است و برای پیدا کردن همهٔ اعداد اول تا یک سقف از غربال اراتوستن استفاده کنید.",
        "num": "123",
        "title": "Check Prime Number",
        "group": "Java How To's"
    },
    {
        "id": "arraylist-loop",
        "summary": "پیمایش ArrayList چهار روش اصلی دارد: for-each برای خواندن، حلقهٔ اندیسی برای دسترسی به اندیس، Iterator برای حذف امن حین پیمایش و forEach با Lambda برای خوانایی. انتخاب روش به نیاز شما بستگی دارد.",
        "points": [
            "for-each: ساده‌ترین روش برای خواندن همهٔ عناصر است اما اندیس نمی‌دهد و امکان حذف حین پیمایش ندارد.",
            "حلقهٔ اندیسی: وقتی به اندیس نیاز دارید یا می‌خواهید عنصر را تغییر دهید مناسب است اما هنگام حذف مراقب جابه‌جایی اندیس‌ها باشید.",
            "Iterator و removeIf: برای حذف امن حین پیمایش؛ حذف مستقیم در for-each باعث ConcurrentModificationException می‌شود.",
            "forEach: با Lambda یا Method Reference کوتاه است؛ برای عملیات ساده و بدون نیاز به break مناسب است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "for-each",
                    "خواندن",
                    "بدون اندیس"
                ],
                [
                    "حلقهٔ اندیسی",
                    "دسترسی به اندیس",
                    "مراقب حذف"
                ],
                [
                    "Iterator",
                    "حذف امن",
                    "iterator.remove()"
                ],
                [
                    "forEach / removeIf",
                    "سبک تابعی",
                    "Lambda"
                ]
            ]
        },
        "code": {
            "caption": "چهار روش پیمایش ArrayList",
            "source": "import java.util.ArrayList;\nimport java.util.Iterator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> languages = new ArrayList<>(List.of(\"Java\", \"Python\", \"Go\", \"Rust\"));\n\n        System.out.println(\"--- for-each ---\");\n        for (String language : languages) {\n            System.out.println(language);\n        }\n\n        System.out.println(\"--- اندیسی ---\");\n        for (int i = 0; i < languages.size(); i++) {\n            System.out.println(i + \": \" + languages.get(i));\n        }\n\n        System.out.println(\"--- forEach ---\");\n        languages.forEach(language -> System.out.println(\"زبان: \" + language));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "حذف امن با Iterator و removeIf",
            "source": "import java.util.ArrayList;\nimport java.util.Iterator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> tasks = new ArrayList<>(List.of(\"خواندن\", \"خرید\", \"ورزش\", \"خرید\"));\n        Iterator<String> iterator = tasks.iterator();\n        while (iterator.hasNext()) {\n            if (iterator.next().equals(\"خرید\")) {\n                iterator.remove();\n            }\n        }\n        System.out.println(\"بعد از Iterator: \" + tasks);\n\n        tasks.removeIf(task -> task.length() > 5);\n        System.out.println(\"بعد از removeIf: \" + tasks);\n\n        List<Integer> numbers = new ArrayList<>(List.of(1, 2, 3, 4, 5));\n        numbers.forEach(number -> System.out.print(number * number + \" \"));\n        System.out.println();\n    }\n}",
            "lang": "java"
        },
        "tip": "برای حذف حین پیمایش هرگز از for-each استفاده نکنید؛ Iterator یا removeIf امن است و برای خواندن ساده for-each خواناترین گزینه است.",
        "num": "124",
        "title": "ArrayList Loop",
        "group": "Java How To's"
    },
    {
        "id": "hashmap-loop",
        "summary": "پیمایش HashMap سه نمای اصلی دارد: entrySet برای کلید و مقدار، keySet برای کلیدها و values برای مقادیر. map.forEach((k, v) -> ...) کوتاه‌ترین روش است و ترتیب Map فقط در LinkedHashMap و TreeMap تضمین می‌شود.",
        "points": [
            "entrySet: وقتی کلید و مقدار هر دو را نیاز دارید بهترین گزینه است و از جست‌وجوی دوباره در Map جلوگیری می‌کند.",
            "keySet + get: برای کلیدها مناسب است اما برای هر مقدار یک جست‌وجوی اضافه انجام می‌شود؛ values فقط مقادیر را می‌دهد.",
            "forEach: از Lambda برای پیمایش استفاده می‌کند و کوتاه است اما اجازهٔ break یا continue ندارد؛ برای حذف حین پیمایش از iterator.remove یا removeIf استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "entrySet()",
                    "کلید + مقدار",
                    "بهترین برای پیمایش کامل"
                ],
                [
                    "keySet() / values()",
                    "فقط کلید یا مقدار",
                    "نمای زنده"
                ],
                [
                    "forEach",
                    "کوتاه با Lambda",
                    "بدون break"
                ],
                [
                    "LinkedHashMap / TreeMap",
                    "ترتیب تضمین‌شده",
                    "HashMap بدون ترتیب"
                ]
            ]
        },
        "code": {
            "caption": "پیمایش HashMap با entrySet و forEach",
            "source": "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> ages = new LinkedHashMap<>();\n        ages.put(\"سارا\", 24);\n        ages.put(\"علی\", 30);\n        ages.put(\"مریم\", 21);\n\n        for (Map.Entry<String, Integer> entry : ages.entrySet()) {\n            System.out.println(entry.getKey() + \" -> \" + entry.getValue());\n        }\n        for (String key : ages.keySet()) {\n            System.out.println(key + \" = \" + ages.get(key));\n        }\n        ages.forEach((name, age) -> System.out.println(name + \": \" + age));\n        System.out.println(\"مقادیر: \" + ages.values());\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "حذف و به‌روزرسانی امن حین پیمایش Map",
            "source": "import java.util.HashMap;\nimport java.util.Iterator;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> scores = new HashMap<>();\n        scores.put(\"ریاضی\", 18);\n        scores.put(\"فیزیک\", 12);\n        scores.put(\"شیمی\", 9);\n        scores.put(\"ادبیات\", 16);\n\n        Iterator<Map.Entry<String, Integer>> iterator = scores.entrySet().iterator();\n        while (iterator.hasNext()) {\n            Map.Entry<String, Integer> entry = iterator.next();\n            if (entry.getValue() < 10) {\n                iterator.remove();\n            }\n        }\n        System.out.println(\"پس از حذف مردودی‌ها: \" + scores);\n        scores.replaceAll((lesson, score) -> score + 1);\n        System.out.println(\"یک نمره اضافه: \" + scores);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای پیمایش کامل Map از entrySet یا forEach استفاده کنید و برای حذف حین پیمایش iterator را به کار ببرید؛ ترتیب دلخواه را از LinkedHashMap یا TreeMap بخواهید.",
        "num": "125",
        "title": "HashMap Loop",
        "group": "Java How To's"
    },
    {
        "id": "loop-through-an-enum",
        "summary": "هر enum در جاوا به‌طور خودکار متد values() را دارد که آرایه‌ای از همهٔ ثابت‌ها به ترتیب تعریف برمی‌گرداند. می‌توان name()، ordinal()، فیلدها و متدهای enum را خواند و با switch رفتار را مشخص کرد.",
        "points": [
            "پیمایش: for (Priority p : Priority.values()) همهٔ ثابت‌ها را به ترتیب تعریف مرور می‌کند.",
            "متدها: name() نام ثابت، ordinal() اندیس آن و متدهای سفارشی مثل getLabel() اطلاعات اضافه را برمی‌گردانند.",
            "کاربردها: switch روی enum خوانا و امن است؛ EnumMap و EnumSet برای نگهداری داده‌های وابسته به enum بهینه‌اند و valueOf برای تبدیل نام به ثابت استفاده می‌شود."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "values()",
                    "همهٔ ثابت‌ها",
                    "آرایه به ترتیب تعریف"
                ],
                [
                    "name() / ordinal()",
                    "نام و اندیس",
                    "ordinal وابسته به ترتیب تعریف است"
                ],
                [
                    "valueOf(String)",
                    "نام به ثابت",
                    "IllegalArgumentException در نام نامعتبر"
                ],
                [
                    "EnumMap / EnumSet",
                    "مجموعه‌های بهینه",
                    "برای کلید/عضو enum"
                ]
            ]
        },
        "code": {
            "caption": "پیمایش enum با values و متدهای سفارشی",
            "source": "public class Main {\n    enum Priority {\n        LOW(\"پایین\"),\n        MEDIUM(\"متوسط\"),\n        HIGH(\"بالا\"),\n        URGENT(\"فوری\");\n\n        private final String label;\n\n        Priority(String label) {\n            this.label = label;\n        }\n\n        String getLabel() {\n            return label;\n        }\n    }\n\n    public static void main(String[] args) {\n        for (Priority priority : Priority.values()) {\n            System.out.println(priority.ordinal() + \": \" + priority.name()\n                    + \" (\" + priority.getLabel() + \")\");\n        }\n        System.out.println(\"تعداد: \" + Priority.values().length);\n        System.out.println(\"valueOf: \" + Priority.valueOf(\"HIGH\"));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "استفاده از enum در switch و EnumMap",
            "source": "import java.util.EnumMap;\nimport java.util.Map;\n\npublic class Main {\n    enum Status {\n        TODO, IN_PROGRESS, DONE\n    }\n\n    static String label(Status status) {\n        return switch (status) {\n            case TODO -> \"انجام نشده\";\n            case IN_PROGRESS -> \"در حال انجام\";\n            case DONE -> \"انجام شده\";\n        };\n    }\n\n    public static void main(String[] args) {\n        for (Status status : Status.values()) {\n            System.out.println(status + \" -> \" + label(status));\n        }\n        Map<Status, Integer> counts = new EnumMap<>(Status.class);\n        for (Status status : Status.values()) {\n            counts.put(status, status.ordinal() * 10);\n        }\n        System.out.println(counts);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای پیمایش enum از values() استفاده کنید و برای تبدیل رشته به ثابت valueOf را در try/catch قرار دهید؛ EnumMap برای نگاشت کلید enum سریع‌تر و کم‌حافظه‌تر از HashMap است.",
        "num": "126",
        "title": "Loop Through an Enum",
        "group": "Java How To's"
    }
]
);
