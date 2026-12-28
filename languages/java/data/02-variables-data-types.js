COURSE_LESSONS.push(...
[
    {
        "id": "java-variables",
        "num": "7",
        "title": "Java Variables",
        "group": "Variables and Data Types",
        "summary": "متغیرها ظرف‌های نام‌دار برای نگهداری مقادیر در حافظه هستند. در جاوا نوع متغیر مشخص می‌شود و در این درس اعلان، مقداردهی، چاپ، چند متغیر، قواعد نام‌گذاری، ثابت‌ها و مثال‌های واقعی را می‌آموزید.",
        "points": [
            "Variables: متغیر با تعیین نوع و نام ساخته می‌شود؛ مانند int age = 25; یا String name = \"Ali\";. انواع اولیه شامل int، double، boolean، char و انواع مرجع شامل String و آرایه‌ها هستند.",
            "Variables: پس از اعلان می‌توان مقدار را تغییر داد؛ انتساب با = انجام می‌شود و متغیر محلی باید پیش از استفاده مقداردهی شده باشد وگرنه خطای کامپایل می‌دهید.",
            "Print Variables: برای چاپ متغیرها از System.out.println(name) یا الحاق \"متن \" + name استفاده می‌شود؛ در printf نیز %s، %d و %f مطابق نوع متغیر به کار می‌روند.",
            "Multiple Variables: می‌توان چند متغیر از یک نوع را در یک دستور تعریف کرد؛ مانند int x = 1, y = 2, z = 3;. تعریف x = y = z = 5 هم از راست به چپ مقداردهی می‌کند.",
            "Identifiers: نام متغیر (شناسه) باید با حرف، _ یا $ شروع شود، فاصله نداشته باشد، به حروف بزرگ و کوچک حساس است و نباید کلمهٔ کلیدی جاوا مثل class یا int باشد.",
            "Identifiers: قرارداد نام‌گذاری جاوا camelCase برای متغیر و متد، PascalCase برای کلاس و UPPER_SNAKE_CASE برای ثابت است؛ نام‌ها باید معنادار باشند، مثل totalPrice یا studentCount.",
            "Constants (Final): با final متغیر پس از مقداردهی اولیه قابل تغییر نیست؛ برای ثابت‌های مشترک از static final استفاده می‌شود، مثل static final double PI = 3.14159;. نام ثابت معمولاً با حروف بزرگ نوشته می‌شود.",
            "Real-Life Examples: در برنامهٔ واقعی می‌توان اطلاعات یک محصول را در متغیرهایی مانند نام، قیمت، تعداد و موجودی نگه داشت و در محاسبهٔ فاکتور از آن‌ها استفاده کرد؛ انتخاب نوع مناسب از سرریز و خطای دقت جلوگیری می‌کند."
        ],
        "table": {
            "headers": [
                "زیرموضوع",
                "نکته",
                "نمونه"
            ],
            "rows": [
                [
                    "Variables",
                    "اعلان و مقداردهی",
                    "int score = 20;"
                ],
                [
                    "Print Variables",
                    "چاپ مقدار متغیر",
                    "System.out.println(score);"
                ],
                [
                    "Multiple Variables",
                    "چند متغیر یک‌نوع",
                    "int a = 1, b = 2, c = 3;"
                ],
                [
                    "Identifiers",
                    "نام معتبر",
                    "totalPrice، _count، $rate"
                ],
                [
                    "Constants (Final)",
                    "مقدار تغییرناپذیر",
                    "final double VAT = 0.09;"
                ],
                [
                    "Real-Life Examples",
                    "مدل‌سازی محصول",
                    "String name = \"Laptop\"; int stock = 5;"
                ]
            ]
        },
        "code": {
            "caption": "اعلان، چاپ، چند متغیر و ثابت",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        // Variables\n        int age = 25;\n        double height = 178.5;\n        char grade = 'A';\n        boolean active = true;\n        String name = \"Ali\";\n\n        System.out.println(\"Name: \" + name);\n        System.out.println(\"Age: \" + age);\n        System.out.println(\"Height: \" + height);\n        System.out.println(\"Grade: \" + grade);\n        System.out.println(\"Active: \" + active);\n\n        // Multiple Variables\n        int x = 1, y = 2, z = 3;\n        System.out.println(\"x, y, z = \" + x + \", \" + y + \", \" + z);\n\n        // Constants (Final)\n        final double VAT = 0.09;\n        double price = 200000;\n        double finalPrice = price * (1 + VAT);\n        System.out.println(\"Final price: \" + finalPrice);\n    }\n}"
        },
        "extra": {
            "caption": "مثال واقعی: فاکتور فروشگاه",
            "lang": "java",
            "source": "public class Main {\n    static final double TAX_RATE = 0.09;\n\n    public static void main(String[] args) {\n        String productName = \"کیبورد مکانیکی\";\n        int quantity = 3;\n        double unitPrice = 1450000;\n        boolean inStock = true;\n\n        double subtotal = quantity * unitPrice;\n        double tax = subtotal * TAX_RATE;\n        double total = subtotal + tax;\n\n        System.out.println(\"محصول: \" + productName);\n        System.out.println(\"موجود: \" + inStock);\n        System.out.println(\"تعداد: \" + quantity);\n        System.out.printf(\"جمع جزء: %,.0f تومان%n\", subtotal);\n        System.out.printf(\"مالیات: %,.0f تومان%n\", tax);\n        System.out.printf(\"مبلغ نهایی: %,.0f تومان%n\", total);\n\n        inStock = false;\n        System.out.println(\"پس از فروش، موجودی: \" + inStock);\n    }\n}"
        },
        "tip": "نام متغیرها را معنادار انتخاب کنید و برای مقادیر ثابت مثل نرخ مالیات از final استفاده کنید؛ اگر مقدار ممکن است تغییر کند از final استفاده نکنید."
    },
    {
        "id": "java-data-types",
        "num": "8",
        "title": "Java Data Types",
        "group": "Variables and Data Types",
        "summary": "جاوا انواع دادهٔ اولیه (Primitive) و غیراولیه (Reference) دارد. شناخت اندازه، دامنه و رفتار هر نوع برای جلوگیری از سرریز، خطای دقت و رفتار غیرمنتظرهٔ ارجاع‌ها ضروری است؛ در این درس انواع اصلی، اعداد، بولی، کاراکتر، `var` و انواع غیراولیه را بررسی می‌کنیم.",
        "points": [
            "Data Types: جاوا ایستا-نوع است؛ هر متغیر باید نوع مشخصی داشته باشد. هشت نوع اولیه عبارت‌اند از byte، short، int، long، float، double، char و boolean که مقدارشان مستقیماً در حافظه نگهداری می‌شود.",
            "Numbers: byte (۱ بایت، ‎-128 تا 127)، short (۲ بایت)، int (۴ بایت، پرکاربردترین)، long (۸ بایت، با پسوند L)، float (۴ بایت، با پسوند f) و double (۸ بایت، پیش‌فرض اعداد اعشاری) انواع عددی هستند.",
            "Numbers: سرریز (Overflow) در جاوا خطا نمی‌دهد و مقدار دور می‌زند؛ مثلاً int max = Integer.MAX_VALUE; max + 1 برابر Integer.MIN_VALUE می‌شود. برای اعداد بزرگ از long یا BigInteger استفاده کنید.",
            "Booleans: نوع boolean فقط دو مقدار true و false دارد و در شرط‌ها، حلقه‌ها و پرچم‌ها استفاده می‌شود؛ با int یا 0/1 جایگزین نمی‌شود.",
            "Characters: نوع char یک کاراکتر یونیکد ۱۶ بیتی داخل علامت نقل‌قول تک است؛ مانند char letter = 'A';. کاراکترها در واقع کد عددی دارند و می‌توان از کدهای یونیکد یا escape مثل '\\n' استفاده کرد.",
            "Real-Life Example: برای نگهداری اطلاعات واقعی مانند نام (String)، سن (int)، قیمت (double) و فعال‌بودن حساب (boolean) نوع مناسب را انتخاب می‌کنید؛ انتخاب double برای پول می‌تواند خطای گرد کردن بدهد و BigDecimal دقیق‌تر است.",
            "Non-primitive Types: انواع مرجع شامل String، آرایه‌ها، کلاس‌ها، رابط‌ها و رکوردها هستند؛ مقدارشان ارجاع به شیء در Heap است، می‌توانند null باشند و متد دارند. مقایسهٔ محتوای آن‌ها با equals انجام می‌شود نه ==.",
            "The var Keyword: از Java 10 به بعد می‌توان به‌جای نوع صریح از var برای متغیرهای محلی استفاده کرد؛ نوع در زمان کامپایل از مقدار اولیه استنتاج می‌شود. var باید همان‌جا مقداردهی شود و نمی‌تواند null خالی، فیلد کلاس یا پارامتر متد باشد."
        ],
        "table": {
            "headers": [
                "نوع",
                "اندازه/نوع",
                "محدوده یا توضیح",
                "نمونه"
            ],
            "rows": [
                [
                    "byte",
                    "۱ بایت",
                    "-128 تا 127",
                    "byte b = 100;"
                ],
                [
                    "short",
                    "۲ بایت",
                    "-32,768 تا 32,767",
                    "short s = 20000;"
                ],
                [
                    "int",
                    "۴ بایت",
                    "حدود ۲٫۱ میلیارد",
                    "int count = 250;"
                ],
                [
                    "long",
                    "۸ بایت",
                    "عدد صحیح بزرگ با L",
                    "long distance = 9_000_000_000L;"
                ],
                [
                    "float",
                    "۴ بایت",
                    "اعشاری با دقت کمتر، پسوند f",
                    "float rate = 3.14f;"
                ],
                [
                    "double",
                    "۸ بایت",
                    "اعشاری با دقت بیشتر",
                    "double price = 19.99;"
                ],
                [
                    "char",
                    "۲ بایت",
                    "یک کاراکتر یونیکد",
                    "char grade = 'A';"
                ],
                [
                    "boolean",
                    "true/false",
                    "منطقی",
                    "boolean active = true;"
                ],
                [
                    "String",
                    "غیراولیه",
                    "دنبالهٔ کاراکترها",
                    "String name = \"Sara\";"
                ],
                [
                    "var",
                    "استنتاج نوع",
                    "فقط متغیر محلی با مقدار اولیه",
                    "var city = \"Tehran\";"
                ]
            ]
        },
        "code": {
            "caption": "انواع اولیه، کاراکتر، بولی و رشته",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        byte small = 100;\n        short medium = 20000;\n        int count = 2_500_000;\n        long distance = 9_000_000_000L;\n        float ratio = 3.14f;\n        double price = 199.95;\n        char grade = 'A';\n        boolean active = true;\n        String name = \"Sara\";\n\n        System.out.println(\"byte: \" + small);\n        System.out.println(\"short: \" + medium);\n        System.out.println(\"int: \" + count);\n        System.out.println(\"long: \" + distance);\n        System.out.println(\"float: \" + ratio);\n        System.out.println(\"double: \" + price);\n        System.out.println(\"char: \" + grade + \" -> کد \" + (int) grade);\n        System.out.println(\"boolean: \" + active);\n        System.out.println(\"String: \" + name);\n\n        int overflow = Integer.MAX_VALUE + 1;\n        System.out.println(\"سرریز int: \" + overflow);\n    }\n}"
        },
        "extra": {
            "caption": "انواع غیراولیه، null و استنتاج نوع با var",
            "lang": "java",
            "source": "import java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Non-primitive Types\n        String city = \"Tehran\";\n        String unknown = null;\n        int[] scores = {18, 15, 20};\n        ArrayList<String> names = new ArrayList<>();\n        names.add(\"Ali\");\n        names.add(\"Mina\");\n\n        System.out.println(\"شهر: \" + city);\n        System.out.println(\"null: \" + unknown);\n        System.out.println(\"آرایه: \" + scores.length + \" عضو\");\n        System.out.println(\"لیست: \" + names);\n\n        // The var Keyword\n        var year = 2026;\n        var temperature = 36.7;\n        var message = \"نوع از مقدار استنتاج شد\";\n        var items = new ArrayList<String>();\n\n        System.out.println(year + \" | \" + temperature + \" | \" + message);\n        System.out.println(\"کلاس نوع items: \" + items.getClass().getSimpleName());\n\n        // مقایسهٔ رشته‌ها\n        String first = new String(\"Java\");\n        String second = \"Java\";\n        System.out.println(\"== مقایسهٔ ارجاع: \" + (first == second));\n        System.out.println(\"equals مقایسهٔ مقدار: \" + first.equals(second));\n    }\n}"
        },
        "tip": "برای اعداد صحیح معمولی int و برای اعشار double را انتخاب کنید؛ فقط وقتی دامنه یا حافظه اهمیت دارد سراغ byte/short/float بروید و برای پول از BigDecimal استفاده کنید."
    },
    {
        "id": "java-type-casting",
        "num": "9",
        "title": "Java Type Casting",
        "group": "Variables and Data Types",
        "summary": "تبدیل نوع (Type Casting) مقدار یک نوع را به نوع دیگر تبدیل می‌کند. تبدیل گسترده (Widening) خودکار و بی‌خطر است، اما تبدیل محدودکننده (Narrowing) باید صریح باشد و می‌تواند اطلاعات را از دست بدهد.",
        "points": [
            "تبدیل گسترده (Widening / Automatic) وقتی رخ می‌دهد که نوع مقصد بزرگ‌تر یا دقیق‌تر باشد؛ ترتیب ارتقا: byte → short → int → long → float → double و char → int.",
            "در تبدیل گسترده نیازی به نوشتن نوع نیست: int number = 100; long big = number; double value = big; همه معتبرند و مقدار حفظ می‌شود.",
            "تبدیل محدودکننده (Narrowing / Explicit) برعکس است و با نوشتن نوع در پرانتز انجام می‌شود: double d = 9.78; int i = (int) d; بخش اعشاری حذف می‌شود و i برابر 9 می‌شود (گرد نمی‌شود).",
            "در تبدیل از long به int یا int به byte ممکن است سرریز رخ دهد و مقدار باقی‌مانده بی‌معنا شود؛ مثلاً (byte) 200 برابر -56 می‌شود.",
            "برای گرد کردن به نزدیک‌ترین عدد صحیح از Math.round استفاده کنید: int rounded = (int) Math.round(9.78); نتیجه 10 است.",
            "تبدیل بین عدد و کاراکتر: char letter = (char) 65; خروجی A می‌دهد؛ برعکس آن int code = letter; مقدار 65 را می‌دهد.",
            "تبدیل رشته به عدد از Integer.parseInt، Double.parseDouble و Long.parseLong استفاده می‌کند و برای عدد به رشته String.valueOf یا Integer.toString به کار می‌رود؛ ورودی نامعتبر NumberFormatException می‌دهد.",
            "به‌جای تبدیل دستی risky، از متدهای کمکی یا بررسی دامنه استفاده کنید؛ مثلاً اگر مقدار double در محدودهٔ int نیست، تبدیل مستقیم نتیجهٔ نادرست می‌دهد."
        ],
        "table": {
            "headers": [
                "تبدیل",
                "نوع",
                "نحوه نوشتن",
                "نتیجه/ریسک"
            ],
            "rows": [
                [
                    "int → long",
                    "گسترده، خودکار",
                    "long x = 10;",
                    "بدون از دست رفتن داده"
                ],
                [
                    "int → double",
                    "گسترده، خودکار",
                    "double x = 10;",
                    "10.0"
                ],
                [
                    "double → int",
                    "محدودکننده، صریح",
                    "(int) 9.78",
                    "9، حذف اعشار"
                ],
                [
                    "int → byte",
                    "محدودکننده، صریح",
                    "(byte) 200",
                    "-56، سرریز"
                ],
                [
                    "int → char",
                    "محدودکننده، صریح",
                    "(char) 65",
                    "'A'"
                ],
                [
                    "char → int",
                    "گسترده، خودکار",
                    "int c = 'A';",
                    "65"
                ],
                [
                    "String → int",
                    "متد کتابخانه",
                    "Integer.parseInt(\"42\")",
                    "42 یا NumberFormatException"
                ],
                [
                    "int → String",
                    "متد کتابخانه",
                    "String.valueOf(42)",
                    "\"42\""
                ]
            ]
        },
        "code": {
            "caption": "تبدیل گسترده و محدودکننده",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        // Widening: خودکار\n        int number = 100;\n        long big = number;\n        float decimal = big;\n        double result = decimal;\n\n        System.out.println(\"int: \" + number);\n        System.out.println(\"long: \" + big);\n        System.out.println(\"float: \" + decimal);\n        System.out.println(\"double: \" + result);\n\n        // Narrowing: صریح\n        double pi = 3.14159;\n        int truncated = (int) pi;\n        System.out.println(\"double به int: \" + truncated);\n\n        int rounded = (int) Math.round(pi);\n        System.out.println(\"گرد شده: \" + rounded);\n\n        int code = 65;\n        char letter = (char) code;\n        System.out.println(\"کد 65: \" + letter);\n        System.out.println(\"کد 'Z': \" + (int) 'Z');\n\n        byte overflow = (byte) 200;\n        System.out.println(\"byte سرریز شده: \" + overflow);\n    }\n}"
        },
        "extra": {
            "caption": "تبدیل رشته و عدد، بررسی امن ورودی",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        String ageText = \"25\";\n        String priceText = \"19.75\";\n\n        int age = Integer.parseInt(ageText);\n        double price = Double.parseDouble(priceText);\n        long bigNumber = Long.parseLong(\"9000000000\");\n\n        System.out.println(\"سن: \" + (age + 1));\n        System.out.println(\"قیمت: \" + (price * 2));\n        System.out.println(\"عدد بزرگ: \" + bigNumber);\n\n        String fromNumber = String.valueOf(age);\n        String fromInt = Integer.toString(1234);\n        System.out.println(\"رشته‌ها: \" + fromNumber + \" | \" + fromInt);\n\n        String invalid = \"abc\";\n        try {\n            int value = Integer.parseInt(invalid);\n            System.out.println(value);\n        } catch (NumberFormatException error) {\n            System.out.println(\"ورودی عددی نامعتبر: \" + invalid);\n        }\n\n        double wide = 1e20;\n        long unsafe = (long) wide;\n        System.out.println(\"تبدیل خارج از محدوده: \" + unsafe);\n    }\n}"
        },
        "tip": "هر جا از double به int تبدیل می‌کنید به حذف اعشار و سرریز فکر کنید؛ اگر ورودی از کاربر یا فایل می‌آید، parse را داخل try/catch و همراه اعتبارسنجی انجام دهید."
    },
    {
        "id": "java-operators",
        "num": "10",
        "title": "Java Operators",
        "group": "Variables and Data Types",
        "summary": "عملگرها برای محاسبه، مقایسه، انتساب و ترکیب شرط‌ها به کار می‌روند. در این درس عملگرهای اصلی، دسته‌بندی آن‌ها و قواعد تقدم (Precedence) را با مثال‌های عملی بررسی می‌کنیم.",
        "points": [
            "Operators: عملگرها بر اساس نقش دسته‌بندی می‌شوند: محاسباتی، انتساب، مقایسه‌ای، منطقی، بیتی، افزایش/کاهش و سه‌شرطی. عملگرها روی عملوندها عمل می‌کنند و ممکن است نتیجهٔ نوع متفاوتی بدهند.",
            "Arithmetic: جمع +، تفریق -، ضرب *، تقسیم / و باقی‌مانده % عملگرهای محاسباتی‌اند. تقسیم دو عدد صحیح بخش اعشار را حذف می‌کند و تقسیم بر صفر برای اعداد صحیح ArithmeticException می‌دهد.",
            "Arithmetic: ++ و -- مقدار متغیر را یک واحد افزایش/کاهش می‌دهند؛ شکل پیش‌وندی (++x) اول تغییر می‌دهد و شکل پس‌وندی (x++) اول مقدار فعلی را برمی‌گرداند.",
            "Assignment: عملگر انتساب = مقدار سمت راست را در متغیر سمت چپ می‌گذارد. عملگرهای مرکب +=، -=، *=، /=، %= و &= محاسبه و انتساب را کوتاه می‌کنند؛ مثل total += 5 معادل total = total + 5 است.",
            "Comparison: عملگرهای ==، !=، >، <، >= و <= مقدار boolean برمی‌گردانند. برای مقایسهٔ محتوای رشته‌ها و اشیا از equals نه == استفاده کنید، چون == ارجاع‌ها را مقایسه می‌کند.",
            "Logical: && (و منطقی)، || (یا منطقی) و ! (نفی) روی boolean کار می‌کنند. && و || ارزیابی کوتاه‌مدار (Short-circuit) دارند؛ اگر نتیجه از عملوند اول مشخص شود، عملوند دوم ارزیابی نمی‌شود.",
            "Logical: عملگرهای بیتی &، |، ^ و ~ روی بیت‌های اعداد صحیح کار می‌کنند و برای پرچم‌ها یا عملیات سطح پایین کاربرد دارند؛ روی boolean نیز & و | هر دو طرف را ارزیابی می‌کنند.",
            "Precedence: ترتیب تقدم از بالا به پایین: پس‌وندها (() [] .)، یکانی (! ~ ++ --)، ضرب و تقسیم و باقی‌مانده، جمع و تفریق، شیفت، مقایسه، ==/!=، &، ^، |، &&، ||، ?: و در آخر انتساب. برای رفع ابهام از پرانتز استفاده کنید."
        ],
        "table": {
            "headers": [
                "دسته",
                "عملگرها",
                "نمونه",
                "نتیجه"
            ],
            "rows": [
                [
                    "Arithmetic",
                    "+ - * / %",
                    "10 % 3",
                    "1"
                ],
                [
                    "Assignment",
                    "= += -= *= /= %=",
                    "x += 2",
                    "x = x + 2"
                ],
                [
                    "Comparison",
                    "== != > < >= <=",
                    "5 > 3",
                    "true"
                ],
                [
                    "Logical",
                    "&& || !",
                    "age > 18 && active",
                    "true/false"
                ],
                [
                    "Increment",
                    "++ --",
                    "x++ / ++x",
                    "افزایش یک واحد"
                ],
                [
                    "Ternary",
                    "? :",
                    "x > 0 ? \"مثبت\" : \"غیرمثبت\"",
                    "یکی از دو مقدار"
                ],
                [
                    "Bitwise",
                    "& | ^ ~ << >> >>>",
                    "5 & 3",
                    "1"
                ],
                [
                    "Precedence",
                    "() بالاترین",
                    "(2 + 3) * 4",
                    "20"
                ]
            ]
        },
        "code": {
            "caption": "عملگرهای محاسباتی، انتساب و مقایسه",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        int a = 10;\n        int b = 3;\n\n        System.out.println(\"جمع: \" + (a + b));\n        System.out.println(\"تفریق: \" + (a - b));\n        System.out.println(\"ضرب: \" + (a * b));\n        System.out.println(\"تقسیم صحیح: \" + (a / b));\n        System.out.println(\"تقسیم اعشاری: \" + ((double) a / b));\n        System.out.println(\"باقی‌مانده: \" + (a % b));\n\n        int total = 15;\n        total += 5;\n        total -= 3;\n        total *= 2;\n        total /= 4;\n        System.out.println(\"بعد از عملگرهای مرکب: \" + total);\n\n        int x = 5;\n        System.out.println(\"x++: \" + x++ + \" | x: \" + x);\n        System.out.println(\"++x: \" + (++x) + \" | x: \" + x);\n\n        System.out.println(\"a == b: \" + (a == b));\n        System.out.println(\"a != b: \" + (a != b));\n        System.out.println(\"a > b: \" + (a > b));\n    }\n}"
        },
        "extra": {
            "caption": "عملگرهای منطقی، تقدم و ارزیابی کوتاه‌مدار",
            "lang": "java",
            "source": "public class Main {\n    static boolean check(String label, boolean value) {\n        System.out.println(\"ارزیابی \" + label);\n        return value;\n    }\n\n    public static void main(String[] args) {\n        int age = 20;\n        boolean hasCard = true;\n\n        System.out.println(\"ورود مجاز: \" + (age >= 18 && hasCard));\n        System.out.println(\"تخفیف: \" + (age < 12 || age > 65));\n\n        System.out.println(\"--- short-circuit ---\");\n        boolean result = check(\"اول\", false) && check(\"دوم\", true);\n        System.out.println(\"نتیجه: \" + result);\n\n        boolean either = check(\"اول\", true) || check(\"دوم\", false);\n        System.out.println(\"نتیجه: \" + either);\n\n        System.out.println(\"--- precedence ---\");\n        System.out.println(\"2 + 3 * 4 = \" + (2 + 3 * 4));\n        System.out.println(\"(2 + 3) * 4 = \" + ((2 + 3) * 4));\n        System.out.println(\"10 - 4 - 3 = \" + (10 - 4 - 3));\n        System.out.println(\"!false && true = \" + (!false && true));\n\n        int number = 7;\n        String parity = (number % 2 == 0) ? \"زوج\" : \"فرد\";\n        System.out.println(number + \" \" + parity + \" است.\");\n    }\n}"
        },
        "tip": "برای جلوگیری از اشتباه تقدم، عبارت‌های شرطی و محاسباتی را با پرانتز روشن کنید و در پیاده‌سازی روش‌های عمومی، رشته‌ها را با equals مقایسه کنید."
    },
    {
        "id": "java-strings",
        "num": "11",
        "title": "Java Strings",
        "group": "Variables and Data Types",
        "summary": "رشته‌ها در جاوا اشیای تغییرناپذیر (Immutable) از نوع String هستند. در این درس ساخت رشته، الحاق، ترکیب عدد و رشته، کاراکترهای ویژه و StringBuilder را برای ساخت متن‌های پویا و کارآمد یاد می‌گیرید.",
        "points": [
            "Strings: رشته دنباله‌ای از کاراکترهاست و با علامت نقل‌قول دوتایی ساخته می‌شود؛ String در واقع یک کلاس است و متدهایی مانند length، charAt، substring، toUpperCase و contains دارد.",
            "Strings: رشته‌ها تغییرناپذیرند؛ هر عملیات مثل toUpperCase یا concat یک رشتهٔ جدید برمی‌گرداند و رشتهٔ اصلی تغییر نمی‌کند. به همین دلیل مقایسهٔ محتوا با equals و مقایسهٔ ارجاع با == تفاوت دارد.",
            "Concatenation: عملگر + رشته‌ها را به هم متصل می‌کند؛ مانند \"Java\" + \" \" + \"Programming\". متد concat نیز همین کار را انجام می‌دهد. الحاق در حلقه‌ها می‌تواند رشته‌های موقت زیادی بسازد.",
            "Numbers and Strings: اگر یکی از عملوندهای + رشته باشد، عدد به رشته تبدیل می‌شود؛ پس \"Total: \" + 2 + 3 خروجی Total: 23 می‌دهد، اما \"Total: \" + (2 + 3) خروجی Total: 5. برای تبدیل رشته به عدد از Integer.parseInt یا Double.parseDouble استفاده کنید.",
            "Special Characters: کاراکترهای ویژه با بک‌اسلش نوشته می‌شوند: \\n خط جدید، \\t تب، \\\" نقل‌قول دوتایی داخل رشته، \\\\ بک‌اسلش و \\uXXXX کاراکتر یونیکد. Text Block با سه نقل‌قول دوتایی برای متن چندخطی مناسب است.",
            "StringBuilder: برای ساخت و تغییر متن در حلقه‌ها یا حجم زیاد از StringBuilder استفاده کنید؛ append، insert، delete، replace و reverse دارد و با toString به String تبدیل می‌شود.",
            "StringBuilder در مقابل StringBuffer: StringBuilder سریع‌تر و غیرهمگام (Non-thread-safe) است و StringBuffer همگام‌سازی‌شده است. برای رشته‌های کوتاه و ثابت همان String ساده کافی است.",
            "متدهای پرکاربرد String: length()، isEmpty()، isBlank()، strip()، split()، join()، format()، replace()، equalsIgnoreCase() و contains(). برای مقایسهٔ امن از equals و در صورت نیاز به بی‌توجهی به بزرگی/کوچکی از equalsIgnoreCase استفاده کنید."
        ],
        "table": {
            "headers": [
                "زیرموضوع",
                "نکته",
                "نمونه"
            ],
            "rows": [
                [
                    "Strings",
                    "ساخت و متدها",
                    "String s = \"Java\"; s.length();"
                ],
                [
                    "Concatenation",
                    "اتصال رشته‌ها",
                    "\"Java\" + \" 21\""
                ],
                [
                    "Numbers and Strings",
                    "تبدیل و الحاق",
                    "\"Sum: \" + (2 + 3)"
                ],
                [
                    "Special Characters",
                    "کاراکترهای escape",
                    "\"Hello\\nWorld\""
                ],
                [
                    "StringBuilder",
                    "رشتهٔ قابل تغییر",
                    "new StringBuilder().append(\"Hi\")"
                ],
                [
                    "مقایسه",
                    "محتوا نه ارجاع",
                    "first.equals(second)"
                ],
                [
                    "تقسیم رشته",
                    "split با regex",
                    "\"a,b,c\".split(\",\")"
                ],
                [
                    "Text Block",
                    "متن چندخطی",
                    "\"\"\"خط اول\"\"\""
                ]
            ]
        },
        "code": {
            "caption": "ساخت رشته، الحاق، اعداد و کاراکترهای ویژه",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        String language = \"Java\";\n        String version = \"21\";\n        String fullName = language + \" \" + version;\n\n        System.out.println(\"نام کامل: \" + fullName);\n        System.out.println(\"طول: \" + fullName.length());\n        System.out.println(\"بزرگ: \" + fullName.toUpperCase());\n        System.out.println(\"بخش: \" + fullName.substring(0, 4));\n        System.out.println(\"شامل Java؟ \" + fullName.contains(\"Java\"));\n\n        // Numbers and Strings\n        System.out.println(\"Total: \" + 2 + 3);\n        System.out.println(\"Total: \" + (2 + 3));\n        String numberText = \"42\";\n        int number = Integer.parseInt(numberText);\n        System.out.println(\"عدد + 1: \" + (number + 1));\n\n        // Special Characters\n        System.out.println(\"خط اول\\nخط دوم\");\n        System.out.println(\"ستون اول\\tستون دوم\");\n        System.out.println(\"او گفت: \\\"سلام\\\"\");\n        System.out.println(\"مسیر: C:\\\\Users\\\\Ali\");\n\n        String textBlock = \"\"\"\n                این یک متن چندخطی است.\n                با حفظ ساختار خطوط.\n                \"\"\";\n        System.out.println(textBlock);\n    }\n}"
        },
        "extra": {
            "caption": "StringBuilder، split، join و مقایسهٔ رشته‌ها",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        StringBuilder builder = new StringBuilder();\n        String[] names = {\"علی\", \"مریم\", \"رضا\"};\n\n        for (String name : names) {\n            builder.append(name).append(\", \");\n        }\n        builder.delete(builder.length() - 2, builder.length());\n        builder.insert(0, \"اعضا: \");\n\n        String result = builder.toString();\n        System.out.println(result);\n        System.out.println(\"طول نتیجه: \" + result.length());\n\n        StringBuilder reversed = new StringBuilder(\"Java\");\n        reversed.reverse();\n        System.out.println(\"معکوس: \" + reversed);\n\n        String csv = \"سیب,پرتقال,موز,انگور\";\n        String[] fruits = csv.split(\",\");\n        System.out.println(\"تعداد میوه‌ها: \" + fruits.length);\n        for (String fruit : fruits) {\n            System.out.println(\"- \" + fruit.strip());\n        }\n        System.out.println(\"متصل‌شده: \" + String.join(\" | \", fruits));\n\n        String a = \"Java\";\n        String b = \"java\";\n        System.out.println(\"equals: \" + a.equals(b));\n        System.out.println(\"equalsIgnoreCase: \" + a.equalsIgnoreCase(b));\n        System.out.println(\"compareTo: \" + a.compareTo(b));\n        System.out.println(\"replace: \" + \"سلام دنیا\".replace(\"دنیا\", \"جاوا\"));\n    }\n}"
        },
        "tip": "در حلقه‌های پرتکرار از StringBuilder استفاده کنید و برای مقایسهٔ مقدار رشته‌ها همیشه equals را به کار ببرید؛ Text Block خوانایی متن‌های چندخطی را بسیار بهتر می‌کند."
    },
    {
        "id": "java-math",
        "num": "12",
        "title": "Java Math",
        "group": "Variables and Data Types",
        "summary": "کلاس Math مجموعه‌ای از متدهای ایستا برای محاسبات عددی دارد: قدر مطلق، بیشینه و کمینه، توان، ریشه، گرد کردن، مثلثات، لگاریتم و تولید عدد تصادفی. این متدها بدون ساختن شیء از کلاس Math استفاده می‌شوند.",
        "points": [
            "متدهای Math ایستا (static) هستند و با Math.methodName فراخوانی می‌شوند؛ ثابت‌های Math.PI و Math.E نیز در دسترس‌اند.",
            "Math.abs مقدار قدر مطلق، Math.max و Math.min بیشترین و کمترین مقدار دو عدد را برمی‌گردانند و روی انواع int، long، float و double سربارگذاری شده‌اند.",
            "Math.pow(base, exponent) توان و Math.sqrt عدد ریشهٔ دوم را محاسبه می‌کند؛ Math.cbrt ریشهٔ سوم و Math.hypot فاصلهٔ اقلیدسی است.",
            "گرد کردن: Math.round به نزدیک‌ترین عدد صحیح (برای double به long و برای float به int)، Math.ceil به سمت بالا و Math.floor به سمت پایین گرد می‌کند؛ Math.rint نزدیک‌ترین زوج را انتخاب می‌کند.",
            "Math.random() عدد اعشاری تصادفی در بازهٔ [0.0, 1.0) تولید می‌کند؛ برای بازهٔ صحیح [min, max] از min + (int) (Math.random() * ((max - min) + 1)) استفاده کنید یا از java.util.Random بهره ببرید.",
            "توابع مثلثاتی sin، cos، tan، asin، acos، atan و atan2 زاویه را بر حسب رادیان می‌گیرند؛ Math.toRadians و Math.toDegrees تبدیل واحد انجام می‌دهند.",
            "توابع نمایی و لگاریتمی: Math.exp، Math.log، Math.log10 و Math.log1p؛ برای اعداد خیلی بزرگ یا محاسبات مالی از BigDecimal و BigInteger استفاده کنید تا خطای دقت کاهش یابد.",
            "Math.floorDiv و Math.floorMod تقسیم و باقی‌مانده را با رفتار مناسب اعداد منفی محاسبه می‌کنند؛ مراقب تفاوت آن‌ها با / و % معمولی باشید."
        ],
        "table": {
            "headers": [
                "متد",
                "کار",
                "نمونه",
                "نتیجه"
            ],
            "rows": [
                [
                    "Math.abs(x)",
                    "قدر مطلق",
                    "Math.abs(-8)",
                    "8"
                ],
                [
                    "Math.max(a, b)",
                    "بزرگ‌تر",
                    "Math.max(4, 9)",
                    "9"
                ],
                [
                    "Math.min(a, b)",
                    "کوچک‌تر",
                    "Math.min(4, 9)",
                    "4"
                ],
                [
                    "Math.pow(a, b)",
                    "توان",
                    "Math.pow(2, 5)",
                    "32.0"
                ],
                [
                    "Math.sqrt(x)",
                    "ریشهٔ دوم",
                    "Math.sqrt(81)",
                    "9.0"
                ],
                [
                    "Math.round(x)",
                    "گرد کردن",
                    "Math.round(4.6)",
                    "5"
                ],
                [
                    "Math.ceil(x)",
                    "سقف",
                    "Math.ceil(4.1)",
                    "5.0"
                ],
                [
                    "Math.floor(x)",
                    "کف",
                    "Math.floor(4.9)",
                    "4.0"
                ],
                [
                    "Math.random()",
                    "تصادفی [0,1)",
                    "Math.random()",
                    "0.0 تا کمتر از 1.0"
                ],
                [
                    "Math.PI / Math.E",
                    "ثابت‌ها",
                    "Math.PI",
                    "3.14159..."
                ]
            ]
        },
        "code": {
            "caption": "محاسبات عددی، گرد کردن و تصادفی",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"PI = \" + Math.PI);\n        System.out.println(\"E = \" + Math.E);\n\n        System.out.println(\"abs(-12) = \" + Math.abs(-12));\n        System.out.println(\"max = \" + Math.max(15, 28));\n        System.out.println(\"min = \" + Math.min(15, 28));\n        System.out.println(\"pow = \" + Math.pow(2, 10));\n        System.out.println(\"sqrt = \" + Math.sqrt(144));\n        System.out.println(\"cbrt = \" + Math.cbrt(27));\n        System.out.println(\"hypot = \" + Math.hypot(3, 4));\n\n        double value = 4.6;\n        System.out.println(\"round = \" + Math.round(value));\n        System.out.println(\"ceil = \" + Math.ceil(4.1));\n        System.out.println(\"floor = \" + Math.floor(4.9));\n\n        double angle = Math.toRadians(30);\n        System.out.println(\"sin(30°) = \" + Math.sin(angle));\n        System.out.println(\"cos(60°) = \" + Math.cos(Math.toRadians(60)));\n\n        int randomNumber = (int) (Math.random() * 100) + 1;\n        System.out.println(\"عدد تصادفی 1 تا 100: \" + randomNumber);\n\n        System.out.println(\"floorDiv(-7, 2) = \" + Math.floorDiv(-7, 2));\n        System.out.println(\"floorMod(-7, 2) = \" + Math.floorMod(-7, 2));\n        System.out.println(\"-7 / 2 = \" + (-7 / 2));\n        System.out.println(\"-7 % 2 = \" + (-7 % 2));\n    }\n}"
        },
        "extra": {
            "caption": "کاربردهای عملی: مساحت، فاصله، درصد و Random",
            "lang": "java",
            "source": "import java.util.Random;\n\npublic class Main {\n    static double circleArea(double radius) {\n        return Math.PI * Math.pow(radius, 2);\n    }\n\n    static double distance(double x1, double y1, double x2, double y2) {\n        return Math.hypot(x2 - x1, y2 - y1);\n    }\n\n    public static void main(String[] args) {\n        System.out.printf(\"مساحت دایره شعاع 5: %.2f%n\", circleArea(5));\n        System.out.printf(\"فاصله: %.2f%n\", distance(0, 0, 3, 4));\n\n        double price = 850000;\n        double discount = 15;\n        double finalPrice = price * (1 - discount / 100);\n        System.out.printf(\"قیمت نهایی: %,.0f%n\", finalPrice);\n\n        // تولید عدد تصادفی با seed برای تکرارپذیری\n        Random random = new Random(42);\n        int dice = random.nextInt(6) + 1;\n        double chance = random.nextDouble();\n        System.out.println(\"تاس: \" + dice);\n        System.out.printf(\"عدد اعشاری تصادفی: %.4f%n\", chance);\n\n        // محاسبهٔ درصد تغییر\n        double oldValue = 200;\n        double newValue = 250;\n        double change = (newValue - oldValue) / oldValue * 100;\n        System.out.println(\"درصد تغییر: \" + change + \"%\");\n    }\n}"
        },
        "tip": "برای اعداد صحیح از Math.floorDiv/floorMod در محاسبات با منفی‌ها استفاده کنید و برای پول یا محاسبات دقیق اعشاری سراغ BigDecimal بروید؛ Math.random برای کارهای امنیتی مناسب نیست."
    },
    {
        "id": "java-booleans",
        "num": "13",
        "title": "Java Booleans",
        "group": "Variables and Data Types",
        "summary": "نوع boolean فقط دو مقدار true و false دارد و ستون فقرات تصمیم‌گیری در برنامه است. در این درس ساخت عبارت‌های بولی، ترکیب شرط‌ها و کاربردهای واقعی آن را می‌بینید.",
        "points": [
            "Booleans: متغیر boolean با true یا false مقداردهی می‌شود؛ مانند boolean isActive = true;. این نوع در شرط if، حلقه‌ها و متدهای بازگشتی Boolean استفاده می‌شود.",
            "Booleans: عملگرهای مقایسه‌ای مانند ==، !=، >، <، >= و <= نتیجهٔ boolean می‌دهند؛ عملگرهای &&، || و ! این نتیجه‌ها را ترکیب یا معکوس می‌کنند.",
            "Booleans: در جاوا عدد 0 یا 1 به‌طور خودکار boolean نیست؛ باید از عبارت مقایسه‌ای استفاده کنید. متدهایی مثل isEmpty()، contains() و equals() نیز boolean برمی‌گردانند.",
            "Booleans: پرانتز و تقدم عملگرها بر نتیجه اثر دارد؛ && بالاتر از || ارزیابی می‌شود و استفاده از پرانتز خوانایی و درستی شرط را تضمین می‌کند.",
            "Real-Life Example: در سیستم ورود، ترکیب شرایط «سن حداقل ۱۸ سال» و «حساب فعال» با && تصمیم ورود را می‌گیرد؛ در سیستم تخفیف، شرط «عضو باشگاه یا خرید بالای سقف» با || بررسی می‌شود.",
            "Real-Life Example: در کنترل دسترسی، پرچم‌های boolean مانند isAdmin، isBlocked و hasPermission وضعیت‌ها را نگه می‌دارند و با !isBlocked && (isAdmin || hasPermission) تصمیم نهایی ساخته می‌شود.",
            "Real-Life Example: در اعتبارسنجی فرم، booleanهایی مثل isValidEmail و isValidPassword با && ترکیب می‌شوند تا فرم فقط وقتی معتبر باشد که همهٔ شرایط برقرار باشند.",
            "Boolean در کلاس‌های پوششی: Boolean یک کلاس پوششی برای boolean است و می‌تواند null باشد؛ در مقایسه‌ها مراقب null باشید و در صورت نیاز از Boolean.TRUE.equals(value) استفاده کنید."
        ],
        "table": {
            "headers": [
                "زیرموضوع",
                "عبارت",
                "نتیجه"
            ],
            "rows": [
                [
                    "Booleans",
                    "boolean active = true;",
                    "true"
                ],
                [
                    "Real-Life Example",
                    "age >= 18 && active",
                    "بستگی به مقادیر"
                ],
                [
                    "نفی",
                    "!isBlocked",
                    "معکوس مقدار"
                ],
                [
                    "یا منطقی",
                    "isAdmin || hasPermission",
                    "یکی از دو شرط"
                ],
                [
                    "مقایسهٔ رشته",
                    "\"Java\".equals(lang)",
                    "true"
                ],
                [
                    "بازگشتی متد",
                    "list.isEmpty()",
                    "true/false"
                ],
                [
                    "بررسی null",
                    "Boolean.TRUE.equals(flag)",
                    "ایمن در برابر null"
                ],
                [
                    "کوتاه‌مدار",
                    "active && check()",
                    "check فقط در صورت نیاز اجرا می‌شود"
                ]
            ]
        },
        "code": {
            "caption": "ساخت و ترکیب مقادیر boolean",
            "lang": "java",
            "source": "public class Main {\n    public static void main(String[] args) {\n        boolean isJavaFun = true;\n        boolean isFishTasty = false;\n\n        System.out.println(\"Java fun? \" + isJavaFun);\n        System.out.println(\"Fish tasty? \" + isFishTasty);\n\n        int age = 20;\n        boolean adult = age >= 18;\n        System.out.println(\"adult: \" + adult);\n\n        boolean hasTicket = true;\n        boolean canEnter = adult && hasTicket;\n        System.out.println(\"canEnter: \" + canEnter);\n\n        System.out.println(\"نفی: \" + !isFishTasty);\n        System.out.println(\"یا: \" + (adult || hasTicket));\n        System.out.println(\"مقایسه: \" + (10 > 20));\n        System.out.println(\"برابری رشته: \" + \"java\".equals(\"Java\"));\n    }\n}"
        },
        "extra": {
            "caption": "مثال واقعی: اعتبارسنجی ورود و فرم",
            "lang": "java",
            "source": "public class Main {\n    static boolean canLogin(int age, boolean active, boolean blocked, boolean admin) {\n        return age >= 18 && active && !blocked;\n    }\n\n    static boolean validPassword(String password) {\n        boolean longEnough = password.length() >= 8;\n        boolean hasDigit = password.chars().anyMatch(Character::isDigit);\n        return longEnough && hasDigit;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"ورود کاربر 1: \" + canLogin(22, true, false, false));\n        System.out.println(\"ورود کاربر 2: \" + canLogin(16, true, false, false));\n        System.out.println(\"ورود کاربر 3: \" + canLogin(30, true, true, true));\n\n        String password = \"java2026\";\n        System.out.println(\"رمز معتبر؟ \" + validPassword(password));\n\n        String email = \"user@example.com\";\n        boolean validEmail = email.contains(\"@\") && email.contains(\".\");\n        System.out.println(\"ایمیل معتبر؟ \" + validEmail);\n\n        boolean isMember = true;\n        double cartTotal = 750000;\n        boolean getsDiscount = isMember || cartTotal > 1_000_000;\n        System.out.println(\"تخفیف؟ \" + getsDiscount);\n    }\n}"
        },
        "tip": "نام booleanها را با is/has/can شروع کنید تا خوانایی بیشتری داشته باشند و در شرایط پیچیده با پرانتز مشخص کنید کدام بخش‌ها با && یا || ترکیب می‌شوند."
    }
]
);
