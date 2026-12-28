COURSE_LESSONS.push(...
[
    {
        "id": "java-arrays",
        "num": "19",
        "title": "Java Arrays",
        "group": "Arrays and Methods",
        "summary": "آرایه مجموعه‌ای با اندازهٔ ثابت از عناصر هم‌نوع است که با اندیس از صفر دسترسی پیدا می‌کنند. در این درس ساخت آرایه، پیمایش با حلقه، مثال‌های واقعی و آرایه‌های چندبعدی را یاد می‌گیرید.",
        "points": [
            "Arrays: آرایه با نوع عنصر و براکت ساخته می‌شود: int[] numbers = new int[5]; یا int[] numbers = {10, 20, 30};. طول آرایه پس از ساخت تغییر نمی‌کند و با length به دست می‌آید.",
            "Arrays: اندیس‌ها از 0 تا length - 1 هستند؛ دسترسی به اندیس بیرون از این بازه ArrayIndexOutOfBoundsException می‌دهد. آرایهٔ ساخته‌شده با new و بدون مقدار، مقدار پیش‌فرض نوع را دارد (0 برای int و null برای مرجع‌ها).",
            "Arrays: کلاس کمکی java.util.Arrays متدهای toString برای چاپ، sort برای مرتب‌سازی، equals برای مقایسه، copyOf برای کپی و fill برای پر کردن دارد؛ چاپ مستقیم آرایه با println آدرس حافظه را نشان می‌دهد نه عناصر را.",
            "Loop Through an Array: با حلقهٔ for اندیس‌دار به عناصر دسترسی یا آن‌ها را تغییر می‌دهیم؛ با for-each مقادیر را فقط می‌خوانیم. برای پیمایش معکوس از length - 1 تا صفر استفاده کنید.",
            "Loop Through an Array: حلقه باید تا i < array.length ادامه یابد، نه i <= array.length، چون اندیس length وجود ندارد.",
            "Real-Life Examples: ذخیرهٔ نمرات دانشجویان و محاسبهٔ میانگین، لیست قیمت سبد خرید، ذخیرهٔ نام کاربران، ذخیرهٔ دماهای روزانه و محاسبهٔ بیشینه/کمینه از کاربردهای رایج آرایه‌اند.",
            "Multidimensional Arrays: آرایهٔ دوبعدی جدولی از سطرها و ستون‌هاست: int[][] matrix = new int[3][4];. ماتریس نامنظم (Jagged) هم مجاز است؛ مثلاً int[][] rows = new int[3][]; و سپس هر سطر طول متفاوتی بگیرد.",
            "Multidimensional Arrays: پیمایش ماتریس با حلقهٔ تودرتو انجام می‌شود؛ `matrix.length` تعداد سطرها و `matrix[i].length` تعداد ستون‌های سطر i است. آرایه‌ها اشیای مرجع‌اند و کپی سطحی باعث اشتراک درونی می‌شود."
        ],
        "table": {
            "headers": [
                "زیرموضوع",
                "نکته",
                "نمونه"
            ],
            "rows": [
                [
                    "Arrays",
                    "ساخت و مقداردهی",
                    "int[] a = {1, 2, 3};"
                ],
                [
                    "Arrays",
                    "طول آرایه",
                    "a.length"
                ],
                [
                    "Loop Through an Array",
                    "حلقهٔ اندیس‌دار",
                    "for (int i = 0; i < a.length; i++)"
                ],
                [
                    "Loop Through an Array",
                    "حلقهٔ for-each",
                    "for (int x : a)"
                ],
                [
                    "Real-Life Examples",
                    "میانگین نمرات",
                    "sum / (double) scores.length"
                ],
                [
                    "Multidimensional Arrays",
                    "آرایهٔ دوبعدی",
                    "int[][] m = {{1, 2}, {3, 4}};"
                ],
                [
                    "Multidimensional Arrays",
                    "طول سطر",
                    "m[i].length"
                ],
                [
                    "کمکی",
                    "مرتب‌سازی و چاپ",
                    "Arrays.sort(a); Arrays.toString(a)"
                ]
            ]
        },
        "code": {
            "caption": "ساخت آرایه، پیمایش و محاسبات ساده",
            "lang": "java",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] scores = {18, 14, 20, 12, 16};\n\n        System.out.println(\"طول آرایه: \" + scores.length);\n        System.out.println(\"اولین نمره: \" + scores[0]);\n        System.out.println(\"آخرین نمره: \" + scores[scores.length - 1]);\n        System.out.println(\"همهٔ نمرات: \" + Arrays.toString(scores));\n\n        // Loop Through an Array\n        int sum = 0;\n        int max = scores[0];\n        for (int i = 0; i < scores.length; i++) {\n            sum += scores[i];\n            if (scores[i] > max) {\n                max = scores[i];\n            }\n        }\n        double average = (double) sum / scores.length;\n        System.out.println(\"جمع: \" + sum);\n        System.out.println(\"میانگین: \" + average);\n        System.out.println(\"بیشینه: \" + max);\n\n        // تغییر عنصر\n        scores[1] = 17;\n        System.out.println(\"پس از اصلاح: \" + Arrays.toString(scores));\n\n        // for-each\n        for (int score : scores) {\n            System.out.print(score + \" \");\n        }\n        System.out.println();\n    }\n}"
        },
        "extra": {
            "caption": "آرایه‌های دوبعدی، مرتب‌سازی و مثال واقعی",
            "lang": "java",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Multidimensional Arrays\n        int[][] matrix = {\n            {1, 2, 3},\n            {4, 5, 6},\n            {7, 8, 9}\n        };\n\n        int diagonalSum = 0;\n        for (int i = 0; i < matrix.length; i++) {\n            for (int j = 0; j < matrix[i].length; j++) {\n                System.out.print(matrix[i][j] + \" \");\n                if (i == j) {\n                    diagonalSum += matrix[i][j];\n                }\n            }\n            System.out.println();\n        }\n        System.out.println(\"جمع قطر اصلی: \" + diagonalSum);\n\n        // آرایهٔ نامنظم (Jagged)\n        int[][] jagged = new int[3][];\n        jagged[0] = new int[]{1};\n        jagged[1] = new int[]{2, 3};\n        jagged[2] = new int[]{4, 5, 6};\n        for (int[] row : jagged) {\n            System.out.println(\"سطر با طول \" + row.length + \": \" + Arrays.toString(row));\n        }\n\n        // Real-Life: مرتب‌سازی قیمت‌ها\n        int[] prices = {45000, 12000, 80000, 25000};\n        Arrays.sort(prices);\n        System.out.println(\"قیمت‌های مرتب: \" + Arrays.toString(prices));\n        System.out.println(\"ارزان‌ترین: \" + prices[0]);\n        System.out.println(\"گران‌ترین: \" + prices[prices.length - 1]);\n\n        // کپی آرایه\n        int[] copy = Arrays.copyOf(prices, prices.length);\n        copy[0] = 999;\n        System.out.println(\"اصل: \" + Arrays.toString(prices));\n        System.out.println(\"کپی: \" + Arrays.toString(copy));\n    }\n}"
        },
        "tip": "اندازهٔ آرایه ثابت است؛ اگر به ساختار پویا نیاز دارید از ArrayList استفاده کنید. هنگام پیمایش همیشه شرط را i < length بنویسید و مراقب کپی سطحی آرایه‌های دوبعدی باشید."
    },
    {
        "id": "java-methods",
        "num": "20",
        "title": "Java Methods",
        "group": "Arrays and Methods",
        "summary": "متدها بلوک‌های نام‌دار کد هستند که برای انجام یک کار مشخص تعریف می‌شوند و با فراخوانی اجرا می‌شوند. متد خوب یک مسئولیت روشن دارد، ورودی می‌گیرد، در صورت نیاز مقدار برمی‌گرداند و از تکرار کد جلوگیری می‌کند.",
        "points": [
            "تعریف متد شامل سطح دسترسی (مثل public یا private)، static یا غیرstatic بودن، نوع بازگشتی (void یا یک نوع)، نام متد، لیست پارامترها و بدنهٔ {} است.",
            "متد static به کلاس تعلق دارد و بدون ساختن شیء با ClassName.method() یا داخل همان کلاس با method() صدا زده می‌شود؛ متد غیرstatic به نمونه وابسته است و پس از new فراخوانی می‌شود.",
            "متد void مقداری برنمی‌گرداند و با return; بدون مقدار تمام می‌شود؛ متد غیرvoid باید در همهٔ مسیرها مقدار سازگار با نوع بازگشتی برگرداند.",
            "پارامترها متغیرهای محلی متد هستند و آرگومان‌ها مقادیری هستند که هنگام فراخوانی ارسال می‌شوند؛ تعداد و نوع آرگومان‌ها باید با تعریف متد بخواند.",
            "جاوا انتقال پارامتر را به‌صورت مقدار (Pass-by-Value) انجام می‌دهد؛ برای انواع اولیه کپی مقدار و برای اشیا کپی ارجاع منتقل می‌شود، بنابراین تغییر فیلدهای شیء در متد دیده می‌شود اما تغییر خود ارجاع نه.",
            "متدها می‌توانند متدهای دیگر را صدا بزنند و فراخوانی تودرتو داشته باشند؛ برای خوانایی، متدهای کوچک و تک‌مسئولیتی بنویسید.",
            "نام متد باید با فعل شروع شود و camelCase باشد: calculateTotal، isValidEmail، printReport. نام‌گذاری معنادار نیاز به کامنت توضیحی را کم می‌کند.",
            "متدها در جاوا همیشه داخل یک کلاس تعریف می‌شوند (برخلاف برخی زبان‌ها متد آزاد وجود ندارد) و می‌توانند public، private، protected یا package-private باشند."
        ],
        "table": {
            "headers": [
                "بخش",
                "نحو",
                "نمونه"
            ],
            "rows": [
                [
                    "سطح دسترسی",
                    "public/private/protected",
                    "public"
                ],
                [
                    "static",
                    "تعلق به کلاس",
                    "static int add(...)"
                ],
                [
                    "نوع بازگشتی",
                    "void یا نوع مقدار",
                    "double"
                ],
                [
                    "نام متد",
                    "camelCase و فعل",
                    "calculateAverage"
                ],
                [
                    "پارامترها",
                    "نوع نام",
                    "(int a, int b)"
                ],
                [
                    "بدنه",
                    "بلوک دستورها",
                    "{ return a + b; }"
                ],
                [
                    "فراخوانی",
                    "نام و آرگومان",
                    "calculateAverage(scores)"
                ],
                [
                    "return",
                    "بازگشت مقدار",
                    "return result;"
                ]
            ]
        },
        "code": {
            "caption": "تعریف و فراخوانی متدهای static",
            "lang": "java",
            "source": "public class Main {\n    static void greet(String name) {\n        System.out.println(\"سلام \" + name + \"!\");\n    }\n\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    static double average(int[] numbers) {\n        int sum = 0;\n        for (int number : numbers) {\n            sum += number;\n        }\n        return (double) sum / numbers.length;\n    }\n\n    static boolean isEven(int number) {\n        return number % 2 == 0;\n    }\n\n    public static void main(String[] args) {\n        greet(\"سارا\");\n        greet(\"علی\");\n\n        int result = add(12, 8);\n        System.out.println(\"12 + 8 = \" + result);\n\n        int[] scores = {18, 15, 20, 12};\n        System.out.println(\"میانگین: \" + average(scores));\n\n        System.out.println(\"10 زوج است؟ \" + isEven(10));\n        System.out.println(\"7 زوج است؟ \" + isEven(7));\n    }\n}"
        },
        "extra": {
            "caption": "متدهای نمونه (Instance) و انتقال مقدار",
            "lang": "java",
            "source": "public class Main {\n    private String prefix;\n\n    Main(String prefix) {\n        this.prefix = prefix;\n    }\n\n    String formatName(String name) {\n        return prefix + \" \" + name.trim();\n    }\n\n    static void changePrimitive(int value) {\n        value = 100;\n    }\n\n    static void changeArray(int[] values) {\n        values[0] = 99;\n    }\n\n    public static void main(String[] args) {\n        Main formatter = new Main(\"Dr.\");\n        System.out.println(formatter.formatName(\"  Ali  \"));\n\n        int number = 5;\n        changePrimitive(number);\n        System.out.println(\"بعد از تغییر اولیه: \" + number);\n\n        int[] data = {1, 2, 3};\n        changeArray(data);\n        System.out.println(\"بعد از تغییر آرایه: \" + data[0]);\n\n        String text = \"Java\";\n        String upper = text.toUpperCase();\n        System.out.println(\"متن اصلی: \" + text);\n        System.out.println(\"متن بزرگ: \" + upper);\n    }\n}"
        },
        "tip": "متد را طوری بنویسید که با خواندن نام و پارامترهایش هدفش روشن باشد؛ متدهای طولانی را به متدهای کوچک‌تر بشکنید و از تغییر پارامترهای ورودی داخل متد پرهیز کنید."
    },
    {
        "id": "java-method-parameters",
        "num": "21",
        "title": "Java Method Parameters",
        "group": "Arrays and Methods",
        "summary": "پارامترها به متد اجازه می‌دهند داده بگیرد و مقدار بازگشتی نتیجه را به فراخواننده برگرداند. در این درس نحوهٔ تعریف پارامترها، تفاوت پارامتر و آرگومان، ورودی‌های متعدد، varargs و بازگرداندن مقادیر را می‌آموزید.",
        "points": [
            "Parameters: پارامترها متغیرهای محلی در امضای متد هستند و با نوع و نام تعریف می‌شوند: static int multiply(int a, int b). آرگومان مقدار واقعی است که هنگام فراخوانی پاس داده می‌شود.",
            "Parameters: تعداد و ترتیب پارامترها مهم است؛ متد می‌تواند صفر، یک یا چند پارامتر داشته باشد و انواع متفاوتی بگیرد. نام پارامترها فقط داخل متد قابل استفاده است.",
            "Parameters: جاوا Pass-by-Value است؛ تغییر مقدار پارامتر اولیه روی متغیر فراخوان اثر ندارد، اما اگر پارامتر ارجاع به شیء یا آرایه باشد، تغییر محتوای آن دیده می‌شود. نمی‌توان خود ارجاع را با انتساب مجدد در فراخوان تغییر داد.",
            "Parameters: varargs با سه‌نقطه تعریف می‌شود: static int sum(int... numbers) و متد می‌تواند صفر یا چند آرگومان هم‌نوع بگیرد. varargs باید آخرین پارامتر باشد و در متد به‌صورت آرایه دیده می‌شود.",
            "Parameters: پارامترهای نامعتبر را در ابتدای متد اعتبارسنجی کنید و در صورت نیاز IllegalArgumentException پرتاب کنید؛ متد نباید به داده‌های خارج از قرارداد خود اعتماد کند.",
            "Return Values: نوع بازگشتی در امضای متد مشخص می‌شود؛ void یعنی بدون خروجی، و برای بقیه باید مقدار return شود. return مقدار را برمی‌گرداند و اجرای متد را فوراً خاتمه می‌دهد.",
            "Return Values: نوع مقدار return باید با نوع اعلام‌شده سازگار باشد؛ می‌توان یک آرایه، شیء یا رکورد برگرداند. اگر متد غیرvoid در مسیری بدون return تمام شود خطای کامپایل می‌دهید.",
            "Return Values: متد می‌تواند چند خروجی منطقی را در آرایه، List، Map یا record بسته‌بندی کند؛ برای مقادیر مرتبط، رکورد خواناتر از آرایه است."
        ],
        "table": {
            "headers": [
                "زیرموضوع",
                "نحو",
                "نکته"
            ],
            "rows": [
                [
                    "Parameters",
                    "(int a, String name)",
                    "نوع و ترتیب مهم است"
                ],
                [
                    "Parameters",
                    "static void print(String text)",
                    "بدون مقدار بازگشتی"
                ],
                [
                    "Parameters",
                    "int... numbers",
                    "varargs، آخرین پارامتر"
                ],
                [
                    "Parameters",
                    "اعتبارسنجی ورودی",
                    "IllegalArgumentException"
                ],
                [
                    "Return Values",
                    "return value;",
                    "خاتمهٔ متد و بازگشت مقدار"
                ],
                [
                    "Return Values",
                    "void",
                    "بدون return مقدار"
                ],
                [
                    "Return Values",
                    "record Result(double avg, int max)",
                    "بازگشت چند مقدار مرتبط"
                ],
                [
                    "Pass-by-value",
                    "تغییر پارامتر اولیه",
                    "روی فراخوان اثر ندارد"
                ]
            ]
        },
        "code": {
            "caption": "پارامترها، varargs و مقدار بازگشتی",
            "lang": "java",
            "source": "public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    static double rectangleArea(double width, double height) {\n        if (width <= 0 || height <= 0) {\n            throw new IllegalArgumentException(\"ابعاد باید مثبت باشند\");\n        }\n        return width * height;\n    }\n\n    static int sum(int... numbers) {\n        int total = 0;\n        for (int number : numbers) {\n            total += number;\n        }\n        return total;\n    }\n\n    static void printUser(String name, int age) {\n        System.out.println(name + \" - \" + age + \" سال\");\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"جمع: \" + add(7, 5));\n        System.out.println(\"مساحت: \" + rectangleArea(4, 2.5));\n        System.out.println(\"جمع اعداد: \" + sum(1, 2, 3, 4, 5));\n        System.out.println(\"بدون آرگومان: \" + sum());\n        printUser(\"مریم\", 24);\n    }\n}"
        },
        "extra": {
            "caption": "چند مقدار بازگشتی با record و اعتبارسنجی پارامتر",
            "lang": "java",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    record Stats(int min, int max, double average) {}\n\n    static Stats calculateStats(int[] values) {\n        if (values == null || values.length == 0) {\n            throw new IllegalArgumentException(\"آرایه نباید خالی باشد\");\n        }\n\n        int min = values[0];\n        int max = values[0];\n        int sum = 0;\n        for (int value : values) {\n            min = Math.min(min, value);\n            max = Math.max(max, value);\n            sum += value;\n        }\n        return new Stats(min, max, (double) sum / values.length);\n    }\n\n    static int[] merge(int[] first, int[] second) {\n        int[] result = new int[first.length + second.length];\n        System.arraycopy(first, 0, result, 0, first.length);\n        System.arraycopy(second, 0, result, first.length, second.length);\n        return result;\n    }\n\n    public static void main(String[] args) {\n        int[] scores = {16, 20, 11, 18};\n        Stats stats = calculateStats(scores);\n        System.out.println(\"کمینه: \" + stats.min());\n        System.out.println(\"بیشینه: \" + stats.max());\n        System.out.printf(\"میانگین: %.2f%n\", stats.average());\n\n        int[] merged = merge(new int[]{1, 2}, new int[]{3, 4, 5});\n        System.out.println(Arrays.toString(merged));\n\n        try {\n            calculateStats(new int[]{});\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطای ورودی: \" + error.getMessage());\n        }\n    }\n}"
        },
        "tip": "در ابتدای متد پارامترهای حیاتی را اعتبارسنجی کنید و برای چند مقدار خروجی مرتبط از record استفاده کنید؛ به یاد داشته باشید تغییر مقدار یک پارامتر اولیه روی متغیر فراخوان اثر ندارد."
    },
    {
        "id": "java-method-overloading",
        "num": "22",
        "title": "Java Method Overloading",
        "group": "Arrays and Methods",
        "summary": "بیش‌بارگذاری متد (Method Overloading) یعنی چند متد با نام یکسان و لیست پارامتر متفاوت در یک کلاس. کامپایلر بر اساس تعداد، نوع و ترتیب آرگومان‌ها متد مناسب را انتخاب می‌کند.",
        "points": [
            "شرط اصلی Overloading تفاوت در امضای پارامترهاست: تعداد پارامتر، نوع پارامترها یا ترتیب آن‌ها. صرفاً تفاوت نوع بازگشتی برای Overload کافی نیست و خطای کامپایل می‌دهد.",
            "کامپایلر در زمان کامپایل متد مناسب را با تطبیق دقیق آرگومان‌ها انتخاب می‌کند؛ اگر تطبیق دقیق نبود، تبدیل‌های گسترده (Widening) و boxing/unboxing در نظر گرفته می‌شوند.",
            "Overload در عمل برای راحتی استفاده‌کننده است: مثلاً println روی انواع مختلف، سازنده‌های متعدد یک کلاس یا متد محاسبهٔ مساحت برای مربع، مستطیل و دایره.",
            "وجود Overload با تعداد پارامترهای متفاوت می‌تواند با varargs ترکیب شود، اما ترکیب متد دقیق و varargs گاهی انتخاب را گیج‌کننده می‌کند؛ متد دقیق‌تر اولویت دارد.",
            "اگر دو متد با یک نام و پارامترهای قابل‌تبدیل متقابل باشند، ممکن است فراخوانی مبهم (Ambiguous) شود و کامپایلر خطا دهد.",
            "Overload با Override تفاوت دارد: Overload در همان کلاس یا ارث‌بری با امضای متفاوت است و بر اساس زمان کامپایل انتخاب می‌شود؛ Override بازنویسی متد پدر با همان امضا در کلاس فرزند است.",
            "برای خوانایی، Overloadها باید کار معنایی یکسانی انجام دهند؛ اگر دو متد با نام یکسان کارهای کاملاً متفاوت می‌کنند، نام‌گذاری جداگانه بهتر است.",
            "سازنده‌ها نیز می‌توانند Overload شوند و با this(...) از یک سازنده به سازندهٔ دیگر همان کلاس ارجاع داد."
        ],
        "table": {
            "headers": [
                "متد",
                "پارامترها",
                "تفاوت"
            ],
            "rows": [
                [
                    "add(int, int)",
                    "دو عدد صحیح",
                    "تعداد/نوع متفاوت"
                ],
                [
                    "add(double, double)",
                    "دو عدد اعشاری",
                    "نوع متفاوت"
                ],
                [
                    "add(int, int, int)",
                    "سه عدد صحیح",
                    "تعداد متفاوت"
                ],
                [
                    "add(String, String)",
                    "دو رشته",
                    "نوع و رفتار الحاق"
                ],
                [
                    "max(int, int)",
                    "دو int",
                    "نمونهٔ ساده"
                ],
                [
                    "max(double, double)",
                    "دو double",
                    "نسخهٔ اعشاری"
                ],
                [
                    "سازنده",
                    "Main() و Main(String)",
                    "سازندهٔ Overload"
                ],
                [
                    "نامعتبر",
                    "فقط تفاوت return type",
                    "خطای کامپایل"
                ]
            ]
        },
        "code": {
            "caption": "Overload متدهای جمع و بیشینه",
            "lang": "java",
            "source": "public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    static int add(int a, int b, int c) {\n        return a + b + c;\n    }\n\n    static double add(double a, double b) {\n        return a + b;\n    }\n\n    static String add(String a, String b) {\n        return a + b;\n    }\n\n    static int max(int a, int b) {\n        return Math.max(a, b);\n    }\n\n    static double max(double a, double b) {\n        return Math.max(a, b);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(2, 3));\n        System.out.println(add(2, 3, 4));\n        System.out.println(add(2.5, 3.5));\n        System.out.println(add(\"Java\", \" 21\"));\n        System.out.println(max(10, 20));\n        System.out.println(max(10.5, 9.75));\n    }\n}"
        },
        "extra": {
            "caption": "سازنده‌های Overload شده و محاسبهٔ مساحت",
            "lang": "java",
            "source": "public class Main {\n    private String name;\n    private int age;\n\n    Main() {\n        this(\"نامشخص\", 0);\n    }\n\n    Main(String name) {\n        this(name, 0);\n    }\n\n    Main(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    static double area(double side) {\n        return side * side;\n    }\n\n    static double area(double width, double height) {\n        return width * height;\n    }\n\n    static double area(double radius, boolean circle) {\n        return circle ? Math.PI * radius * radius : 0;\n    }\n\n    void printInfo() {\n        System.out.println(name + \" | \" + age);\n    }\n\n    public static void main(String[] args) {\n        Main first = new Main();\n        Main second = new Main(\"سارا\");\n        Main third = new Main(\"علی\", 30);\n\n        first.printInfo();\n        second.printInfo();\n        third.printInfo();\n\n        System.out.println(\"مربع: \" + area(4));\n        System.out.println(\"مستطیل: \" + area(4, 5));\n        System.out.printf(\"دایره: %.2f%n\", area(3, true));\n    }\n}"
        },
        "tip": "Overload را وقتی به کار ببرید که همهٔ نسخه‌ها یک مفهوم را با ورودی‌های متفاوت ارائه می‌دهند؛ صرفاً تغییر نوع بازگشتی متد را Overload نمی‌کند و خطای کامپایل می‌دهد."
    },
    {
        "id": "java-scope",
        "num": "23",
        "title": "Java Scope",
        "group": "Arrays and Methods",
        "summary": "محدودهٔ متغیر (Scope) مشخص می‌کند متغیر از کجا قابل دسترسی است و چه زمانی از بین می‌رود. جاوا محدودهٔ بلوکی، متدی، نمونه‌ای و کلاسی دارد و رعایت آن از خطاهای نام‌گذاری و دسترسی جلوگیری می‌کند.",
        "points": [
            "Block Scope: متغیری که داخل {} تعریف شود فقط تا پایان همان بلوک قابل دسترسی است؛ متغیرهای حلقهٔ for و پارامترهای catch نیز محدودهٔ بلوکی دارند.",
            "Method Scope: پارامترها و متغیرهای محلی متد فقط داخل همان متد زنده‌اند و پس از بازگشت متد از بین می‌روند. هر فراخوانی نسخهٔ جداگانه‌ای از متغیرهای محلی دارد.",
            "Class Scope: فیلدهای static به کلاس تعلق دارند و در سراسر کلاس و با ClassName.field قابل دسترسی‌اند؛ فیلدهای نمونه (Instance) به ازای هر شیء جداگانه ساخته می‌شوند.",
            "Fields در کلاس می‌توانند با متغیرهای محلی هم‌نام باشند؛ در این صورت نام محلی اولویت دارد و برای دسترسی به فیلد از this.field یا ClassName.field استفاده می‌شود.",
            "متغیر محلی باید پیش از استفاده مقداردهی شود، اما فیلدهای کلاس مقدار پیش‌فرض دارند (0 برای عددی، false برای boolean، null برای مرجع).",
            "در جاوا نمی‌توان متغیر محلی هم‌نام را در بلوک داخلی مجدداً تعریف کرد اگر بلوک بیرونی هنوز در محدوده باشد؛ این کار خطای کامپایل می‌دهد.",
            "برای کمینه‌کردن Scope، متغیر را نزدیک‌ترین محل استفاده و با محدودهٔ محدود تعریف کنید؛ متغیرهای قابل‌تغییر سراسری باعث پیچیدگی و خطاهای جانبی می‌شوند.",
            "محدودهٔ دسترسی (Access Modifier) با Scope متفاوت است: private/public تعیین می‌کنند چه کسی می‌تواند عضو را ببیند، اما Scope بلوکی تعیین می‌کند کد در چه ناحیه‌ای متغیر را می‌بیند."
        ],
        "table": {
            "headers": [
                "نوع Scope",
                "محل تعریف",
                "مدت زندگی/دسترسی"
            ],
            "rows": [
                [
                    "Block",
                    "داخل {}",
                    "تا پایان بلوک"
                ],
                [
                    "Method",
                    "پارامتر و متغیر محلی",
                    "تا پایان اجرای متد"
                ],
                [
                    "Instance field",
                    "داخل کلاس بدون static",
                    "به ازای هر شیء"
                ],
                [
                    "Static field",
                    "داخل کلاس با static",
                    "در سراسر برنامه برای کلاس"
                ],
                [
                    "Loop variable",
                    "for (int i = 0; ...)",
                    "فقط داخل همان حلقه"
                ],
                [
                    "Shadowing",
                    "this.name در برابر name محلی",
                    "محلی اولویت دارد"
                ],
                [
                    "Default field",
                    "int field;",
                    "مقدار پیش‌فرض 0"
                ],
                [
                    "Local uninitialized",
                    "int local;",
                    "استفاده پیش از مقداردهی خطاست"
                ]
            ]
        },
        "code": {
            "caption": "محدودهٔ بلوکی، متدی و فیلد کلاس",
            "lang": "java",
            "source": "public class Main {\n    static int counter = 0;\n    String message = \"پیام کلاس\";\n\n    static void increase() {\n        counter++;\n    }\n\n    void show(String message) {\n        System.out.println(\"پارامتر محلی: \" + message);\n        System.out.println(\"فیلد کلاس: \" + this.message);\n    }\n\n    public static void main(String[] args) {\n        int mainVariable = 10;\n        System.out.println(\"متغیر main: \" + mainVariable);\n\n        if (true) {\n            int blockVariable = 20;\n            System.out.println(\"داخل بلوک: \" + blockVariable);\n        }\n\n        for (int i = 1; i <= 3; i++) {\n            int loopLocal = i * 2;\n            System.out.println(\"i=\" + i + \", loopLocal=\" + loopLocal);\n        }\n\n        increase();\n        increase();\n        System.out.println(\"شمارنده: \" + Main.counter);\n\n        Main object = new Main();\n        object.show(\"مقدار ورودی\");\n    }\n}"
        },
        "extra": {
            "caption": "محدودهٔ متغیر در متدهای بازگشتی و پنهان‌سازی",
            "lang": "java",
            "source": "public class Main {\n    private static int value = 100;\n\n    static void localExample() {\n        int value = 5;\n        System.out.println(\"محلی: \" + value);\n        System.out.println(\"static کلاس: \" + Main.value);\n    }\n\n    static int sumTo(int n) {\n        if (n <= 0) {\n            return 0;\n        }\n        int current = n;\n        return current + sumTo(n - 1);\n    }\n\n    public static void main(String[] args) {\n        localExample();\n        System.out.println(\"جمع 1 تا 5: \" + sumTo(5));\n\n        for (int round = 1; round <= 3; round++) {\n            int square = round * round;\n            {\n                int extra = square + 1;\n                System.out.println(\"round=\" + round + \", square=\" + square + \", extra=\" + extra);\n            }\n        }\n\n        Main.value = 250;\n        System.out.println(\"مقدار جدید static: \" + Main.value);\n    }\n}"
        },
        "tip": "Scope متغیرها را تا حد امکان کوچک نگه دارید و از متغیرهای static قابل‌تغییر برای وضعیت مشترک زیاد استفاده نکنید؛ برای دسترسی به فیلد هم‌نام از this استفاده کنید."
    },
    {
        "id": "java-recursion",
        "num": "24",
        "title": "Java Recursion",
        "group": "Arrays and Methods",
        "summary": "بازگشت (Recursion) یعنی متدی خودش را فراخوانی کند تا مسئله به زیرمسئله‌های کوچک‌تر تقسیم شود. هر تابع بازگشتی به شرط پایه (Base Case) و گام بازگشتی نیاز دارد وگرنه به StackOverflowError می‌رسد.",
        "points": [
            "Base Case شرطی است که در آن متد بدون فراخوانی خودش مقدار مشخصی برمی‌گرداند و زنجیرهٔ بازگشت را متوقف می‌کند؛ نبود آن یا دیر رسیدن به آن باعث StackOverflowError می‌شود.",
            "Recursive Case متد را با ورودی کوچک‌تر یا نزدیک‌تر به شرط پایه دوباره صدا می‌زند؛ باید تضمین شود که در هر فراخوانی به سمت Base Case پیش می‌رویم.",
            "هر فراخوانی بازگشتی یک قاب (Frame) روی پشتهٔ فراخوانی می‌گذارد؛ عمق زیاد حافظه مصرف می‌کند و برای مسائل بزرگ ممکن است پشته سرریز کند.",
            "مثال‌های کلاسیک: فاکتوریل n! = n × (n-1)!، دنبالهٔ فیبوناچی، جمع ارقام عدد، توان، جست‌وجوی دودویی، پیمایش درخت و برج هانوی.",
            "فاکتوریل بازگشتی ساده است اما برای n بزرگ خیلی سریع بزرگ می‌شود و int/long سرریز می‌کند؛ برای n بزرگ از BigInteger یا نسخهٔ حلقه‌ای استفاده کنید.",
            "فیبوناچی بازگشتی ساده به‌دلیل محاسبهٔ مکرر زیرمسئله‌ها پیچیدگی نمایی دارد؛ با Memoization (ذخیرهٔ نتایج) یا حلقه به O(n) کاهش پیدا می‌کند.",
            "Recursion و Iteration قابل تبدیل به هم هستند؛ اگر عمق بازگشت زیاد یا کارایی مهم است، نسخهٔ حلقه‌ای می‌تواند ساده‌تر و سریع‌تر باشد. بازگشت برای ساختارهای درختی و تقسیم‌وغلب طبیعی‌تر است.",
            "در متد بازگشتی، خروجی فراخوانی قبلی باید در محاسبهٔ نتیجهٔ فعلی استفاده شود: `return n * factorial(n - 1);` نه فقط صدا زدن بدون استفاده."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نقش",
                "نمونه"
            ],
            "rows": [
                [
                    "Base Case",
                    "توقف بازگشت",
                    "if (n == 0) return 1;"
                ],
                [
                    "Recursive Case",
                    "فراخوانی با ورودی کوچک‌تر",
                    "return n * factorial(n - 1);"
                ],
                [
                    "پشتهٔ فراخوانی",
                    "ذخیرهٔ قاب‌ها",
                    "LIFO"
                ],
                [
                    "فاکتوریل",
                    "n!",
                    "5! = 120"
                ],
                [
                    "فیبوناچی",
                    "دو فراخوانی بازگشتی",
                    "fib(n-1) + fib(n-2)"
                ],
                [
                    "StackOverflowError",
                    "عمق بیش از حد",
                    "بدون Base Case یا n بسیار بزرگ"
                ],
                [
                    "Memoization",
                    "ذخیرهٔ نتایج",
                    "Map فیبوناچی"
                ],
                [
                    "تبدیل به حلقه",
                    "جلوگیری از پشته",
                    "while / for"
                ]
            ]
        },
        "code": {
            "caption": "فاکتوریل، فیبوناچی و جمع ارقام به‌صورت بازگشتی",
            "lang": "java",
            "source": "public class Main {\n    static long factorial(int n) {\n        if (n < 0) {\n            throw new IllegalArgumentException(\"n باید نامنفی باشد\");\n        }\n        if (n == 0 || n == 1) {\n            return 1;\n        }\n        return n * factorial(n - 1);\n    }\n\n    static int fibonacci(int n) {\n        if (n <= 1) {\n            return n;\n        }\n        return fibonacci(n - 1) + fibonacci(n - 2);\n    }\n\n    static int digitSum(int n) {\n        if (n == 0) {\n            return 0;\n        }\n        return (n % 10) + digitSum(n / 10);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"5! = \" + factorial(5));\n        System.out.println(\"0! = \" + factorial(0));\n\n        System.out.print(\"فیبوناچی: \");\n        for (int i = 0; i <= 8; i++) {\n            System.out.print(fibonacci(i) + \" \");\n        }\n        System.out.println();\n\n        System.out.println(\"جمع ارقام 58392: \" + digitSum(58392));\n\n        try {\n            factorial(-3);\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}"
        },
        "extra": {
            "caption": "فیبوناچی با Memoization، توان و پیمایش بازگشتی",
            "lang": "java",
            "source": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    static Map<Integer, Long> cache = new HashMap<>();\n\n    static long fibonacciFast(int n) {\n        if (n <= 1) {\n            return n;\n        }\n        if (cache.containsKey(n)) {\n            return cache.get(n);\n        }\n        long value = fibonacciFast(n - 1) + fibonacciFast(n - 2);\n        cache.put(n, value);\n        return value;\n    }\n\n    static long power(int base, int exponent) {\n        if (exponent == 0) {\n            return 1;\n        }\n        return base * power(base, exponent - 1);\n    }\n\n    static void printReverse(String text, int index) {\n        if (index < 0) {\n            return;\n        }\n        System.out.print(text.charAt(index));\n        printReverse(text, index - 1);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"fib(50) = \" + fibonacciFast(50));\n\n        System.out.println(\"2^10 = \" + power(2, 10));\n\n        System.out.print(\"معکوس Java: \");\n        printReverse(\"Java\", \"Java\".length() - 1);\n        System.out.println();\n\n        // نمایش StackOverflowError به‌صورت کنترل‌شده\n        try {\n            infinite(0);\n        } catch (StackOverflowError error) {\n            System.out.println(\"عمق بازگشت بیش از ظرفیت پشته شد.\");\n        }\n    }\n\n    static void infinite(int depth) {\n        infinite(depth + 1);\n    }\n}"
        },
        "tip": "قبل از نوشتن متد بازگشتی Base Case و کوچک‌شدن ورودی را تضمین کنید؛ برای مسائل با محاسبهٔ تکراری Memoization یا حلقه را در نظر بگیرید و عمق بازگشت را محدود نگه دارید."
    }
]
);
