COURSE_LESSONS.push(...
[
    {
        "id": "java-problem-solving",
        "num": "50",
        "title": "Java Problem Solving",
        "group": "Problem Solving and Projects",
        "summary": "حل مسئله با جاوا یعنی شکستن یک مسئله به ورودی، خروجی، مراحل و حالت‌های مرزی، سپس نوشتن منطق و آزمودن آن با نمونه‌های مختلف. این درس رویکرد ساخت منطق (Build the Logic) و طراحی تست‌ها (Test Cases) را با مثال‌های عملی نشان می‌دهد.",
        "points": [
            "Build the Logic: قبل از کدنویسی الگوریتم را با گام‌های ساده بنویسید. برای هر حلقه مشخص کنید چند بار اجرا می‌شود و چه متغیری تغییر می‌کند؛ برای هر شرط، حالت true و false را بررسی کنید.",
            "Build the Logic: مسئلهٔ بزرگ را به توابع کوچک تقسیم کنید. مثلاً «اعتبارسنجی و محاسبهٔ میانگین نمرات» را به توابع خواندن، اعتبارسنجی نمره، محاسبهٔ میانگین و چاپ گزارش بشکنید.",
            "Build the Logic: مرزها را دقیق تعریف کنید: آیا ۰ ورودی مجاز است؟ آیا آرایه خالی است؟ آیا عدد منفی یا خیلی بزرگ ممکن است؟ خطاها را با IllegalArgumentException یا مقدار خروجی مشخص مدیریت کنید.",
            "Build the Logic: انتخاب ساختار داده مناسب بخشی از منطق است؛ برای شمارش از Map، برای عضویت از Set، برای دنبالهٔ مرتب از List یا آرایه و برای پیمایش بازگشتی از درخت استفاده کنید.",
            "Test Cases: هر تست شامل ورودی، خروجی مورد انتظار و دلیل اهمیت است. حداقل حالت عادی، مرز پایین، مرز بالا، ورودی نامعتبر و حالت خالی را پوشش دهید.",
            "Test Cases: تست‌ها را با یک تابع کمکی ساده اجرا کنید که انتظار و نتیجهٔ واقعی را مقایسه و موفق/ناموفق را چاپ کند؛ در پروژه‌های واقعی از JUnit 5 استفاده می‌شود.",
            "Test Cases: پس از هر تغییر کد، تست‌ها را دوباره اجرا کنید (Regression)؛ تستی که خطا پیدا می‌کند بهترین راهنما برای یافتن علت است و باید قبل از رفع خطا آن را بازتولید کنید.",
            "Test Cases: پیچیدگی زمانی و حافظه را در نظر بگیرید؛ برای ورودی‌های بزرگ از حلقه‌های تودرتو غیرضروری، محاسبهٔ مکرر و ساخت رشته در حلقه پرهیز کنید و راه‌حل ساده‌تر با O(n) را ترجیح دهید."
        ],
        "table": {
            "headers": [
                "گام",
                "پرسش کلیدی",
                "خروجی"
            ],
            "rows": [
                [
                    "فهم مسئله",
                    "ورودی و خروجی دقیقاً چیست؟",
                    "توصیف روشن مسئله"
                ],
                [
                    "مثال",
                    "برای چند ورودی چه خروجی انتظار داریم؟",
                    "جدول مثال"
                ],
                [
                    "حالت‌های مرزی",
                    "اگر ورودی خالی/منفی/بزرگ باشد؟",
                    "فهرست Edge Caseها"
                ],
                [
                    "طراحی الگوریتم",
                    "چه مراحلی و چه ساختار داده‌ای؟",
                    "شبه‌کد یا گام‌ها"
                ],
                [
                    "پیاده‌سازی",
                    "آیا متدها کوچک و خوانا هستند؟",
                    "کد جاوا"
                ],
                [
                    "تست",
                    "آیا همهٔ تست‌ها موفق‌اند؟",
                    "گزارش موفق/ناموفق"
                ]
            ]
        },
        "code": {
            "caption": "ساخت منطق: بررسی عدد اول با شکستن مسئله",
            "lang": "java",
            "source": "public class Main {\n    static boolean isPrime(int number) {\n        if (number < 2) {\n            return false;\n        }\n        if (number == 2) {\n            return true;\n        }\n        if (number % 2 == 0) {\n            return false;\n        }\n        for (int divisor = 3; divisor * divisor <= number; divisor += 2) {\n            if (number % divisor == 0) {\n                return false;\n            }\n        }\n        return true;\n    }\n\n    static String classify(int number) {\n        if (number < 2) {\n            return \"عدد اول نیست\";\n        }\n        return isPrime(number) ? \"عدد اول\" : \"عدد مرکب\";\n    }\n\n    public static void main(String[] args) {\n        int[] samples = {-7, 0, 1, 2, 9, 17, 97, 100};\n\n        for (int sample : samples) {\n            System.out.println(sample + \" -> \" + classify(sample));\n        }\n\n        int primes = 0;\n        for (int number = 2; number <= 100; number++) {\n            if (isPrime(number)) {\n                primes++;\n            }\n        }\n        System.out.println(\"تعداد اعداد اول تا 100: \" + primes);\n    }\n}"
        },
        "extra": {
            "caption": "طراحی تست‌ها با تابع مقایسه و حالت‌های مرزی",
            "lang": "java",
            "source": "public class Main {\n    static int passed = 0;\n    static int failed = 0;\n\n    static int countVowels(String text) {\n        if (text == null) {\n            return 0;\n        }\n        int count = 0;\n        String vowels = \"aeiouAEIOU\";\n        for (int i = 0; i < text.length(); i++) {\n            if (vowels.indexOf(text.charAt(i)) >= 0) {\n                count++;\n            }\n        }\n        return count;\n    }\n\n    static int findSecondLargest(int[] numbers) {\n        if (numbers == null || numbers.length < 2) {\n            throw new IllegalArgumentException(\"آرایه باید حداقل دو عضو داشته باشد\");\n        }\n        int largest = Integer.MIN_VALUE;\n        int second = Integer.MIN_VALUE;\n        for (int number : numbers) {\n            if (number > largest) {\n                second = largest;\n                largest = number;\n            } else if (number < largest && number > second) {\n                second = number;\n            }\n        }\n        if (second == Integer.MIN_VALUE) {\n            throw new IllegalArgumentException(\"مقدار دوم یکتا وجود ندارد\");\n        }\n        return second;\n    }\n\n    static void check(String name, Object expected, Object actual) {\n        boolean ok = expected.equals(actual);\n        if (ok) {\n            passed++;\n        } else {\n            failed++;\n        }\n        System.out.println((ok ? \"PASS\" : \"FAIL\") + \" | \" + name\n                + \" | انتظار: \" + expected + \" | واقعی: \" + actual);\n    }\n\n    public static void main(String[] args) {\n        // Test Cases برای شمارش مصوت‌ها\n        check(\"countVowels خالی\", 0, countVowels(\"\"));\n        check(\"countVowels null\", 0, countVowels(null));\n        check(\"countVowels ساده\", 3, countVowels(\"Java Programming\"));\n        check(\"countVowels بدون مصوت\", 0, countVowels(\"rhythm\"));\n\n        // Test Cases برای دومین عدد بزرگ\n        check(\"secondLargest عادی\", 8, findSecondLargest(new int[]{3, 8, 1, 5}));\n        check(\"secondLargest تکراری\", 5, findSecondLargest(new int[]{5, 5, 3}));\n        check(\"secondLargest منفی\", -2, findSecondLargest(new int[]{-5, -2, -9}));\n\n        try {\n            findSecondLargest(new int[]{7});\n        } catch (IllegalArgumentException error) {\n            check(\"secondLargest خطای یک عضو\", \"آرایه باید حداقل دو عضو داشته باشد\", error.getMessage());\n        }\n\n        System.out.println(\"نتیجه: \" + passed + \" موفق، \" + failed + \" ناموفق\");\n    }\n}"
        },
        "tip": "قبل از کدنویسی چند تست دستی بنویسید و بعد از پیاده‌سازی همان تست‌ها را اجرا کنید؛ تست‌های مرزی معمولاً بیشترین باگ را پیدا می‌کنند و تابع مقایسه‌ای ساده در همین حد برای تمرین کافی است."
    },
    {
        "id": "java-projects",
        "num": "51",
        "title": "Java Projects",
        "group": "Problem Solving and Projects",
        "summary": "پروژه‌های کوچک بهترین راه تثبیت مفاهیم جاوا هستند: کلاس و شیء، مجموعه‌ها، استثناها، متدها و ورودی. در این درس دو پروژهٔ کنسولی کامل می‌سازیم: مدیر وظایف (To-Do) و مدیریت حساب بانکی، و الگوی ساختار پروژه را مرور می‌کنیم.",
        "points": [
            "یک پروژهٔ خوب ساختار روشن دارد: کلاس‌های مدل (داده)، کلاس سرویس/مدیر (منطق) و کلاس Main (ورودی/خروجی و هماهنگی). هر کلاس یک مسئولیت اصلی دارد.",
            "پروژهٔ مدیر وظایف نشان می‌دهد چطور از enum برای وضعیت، از ArrayList برای نگهداری، از متدهای add/complete/remove و از toString برای نمایش استفاده کنید. می‌توان بعداً ذخیره‌سازی فایل یا منوی تعاملی با Scanner را به آن اضافه کرد.",
            "پروژهٔ حساب بانکی نشان می‌دهد چطور کپسوله‌سازی (فیلد private و متدهای deposit/withdraw)، اعتبارسنجی ورودی و پرتاب IllegalArgumentException را در یک مدل دامنه پیاده کنید.",
            "در پروژه‌های واقعی می‌توانید کد را در چند فایل با package قرار دهید؛ برای شروع یک فایل Main.java با چند کلاس غیرpublic کافی است و بعداً به ساختار package منتقل کنید.",
            "برای گسترش پروژه‌ها: افزودن تست، ذخیره/خواندن از فایل، منوی تعاملی، مرتب‌سازی و فیلتر، و در نهایت ساخت رابط گرافیکی یا API با Spring Boot گام‌های طبیعی بعدی هستند.",
            "الگوی نام‌گذاری: کلاس‌ها PascalCase (Task، TaskManager، BankAccount)، متدها camelCase (addTask، calculateBalance) و ثابت‌ها UPPER_SNAKE_CASE. پیام‌های خطا باید برای کاربر قابل فهم باشند.",
            "مهارت‌های انتقالی: مدیریت خطا، جداسازی ورودی از منطق، استفاده از Collection مناسب و نوشتن متدهای کوتاه در همهٔ پروژه‌های جاوا (وب، اندروید، سرور) تکرار می‌شوند."
        ],
        "table": {
            "headers": [
                "پروژه",
                "مفاهیم",
                "گسترش پیشنهادی"
            ],
            "rows": [
                [
                    "مدیر وظایف",
                    "enum، ArrayList، متدها، toString",
                    "ذخیره در فایل، منوی Scanner"
                ],
                [
                    "حساب بانکی",
                    "کپسوله‌سازی، استثنا، اعتبارسنجی",
                    "تراکنش‌ها، گزارش، چند حساب"
                ],
                [
                    "ساختار",
                    "مدل / سرویس / Main",
                    "انتقال به package و چند فایل"
                ],
                [
                    "تست",
                    "حالت‌های عادی و مرزی",
                    "JUnit یا تابع check ساده"
                ],
                [
                    "ذخیره‌سازی",
                    "Files و BufferedReader",
                    "پروژهٔ دائمی بین اجراها"
                ],
                [
                    "رابط کاربری",
                    "Scanner یا Swing/Spring",
                    "مرحلهٔ بعد از کنسول"
                ]
            ]
        },
        "code": {
            "caption": "پروژهٔ ۱: مدیر وظایف کنسولی",
            "lang": "java",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\nenum Status {\n    TODO(\"در انتظار\"),\n    DONE(\"انجام‌شده\");\n\n    private final String title;\n\n    Status(String title) {\n        this.title = title;\n    }\n\n    String getTitle() {\n        return title;\n    }\n}\n\nclass Task {\n    private final int id;\n    private String title;\n    private Status status;\n\n    Task(int id, String title) {\n        if (title == null || title.isBlank()) {\n            throw new IllegalArgumentException(\"عنوان وظیفه الزامی است\");\n        }\n        this.id = id;\n        this.title = title.strip();\n        this.status = Status.TODO;\n    }\n\n    int getId() {\n        return id;\n    }\n\n    String getTitle() {\n        return title;\n    }\n\n    Status getStatus() {\n        return status;\n    }\n\n    void markDone() {\n        this.status = Status.DONE;\n    }\n\n    @Override\n    public String toString() {\n        return \"#\" + id + \" [\" + status.getTitle() + \"] \" + title;\n    }\n}\n\nclass TaskManager {\n    private final List<Task> tasks = new ArrayList<>();\n    private int nextId = 1;\n\n    void add(String title) {\n        tasks.add(new Task(nextId++, title));\n    }\n\n    boolean complete(int id) {\n        for (Task task : tasks) {\n            if (task.getId() == id) {\n                task.markDone();\n                return true;\n            }\n        }\n        return false;\n    }\n\n    int pendingCount() {\n        int count = 0;\n        for (Task task : tasks) {\n            if (task.getStatus() == Status.TODO) {\n                count++;\n            }\n        }\n        return count;\n    }\n\n    void printAll() {\n        for (Task task : tasks) {\n            System.out.println(task);\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        TaskManager manager = new TaskManager();\n        manager.add(\"مطالعهٔ فصل اول جاوا\");\n        manager.add(\"تمرین حلقه‌ها\");\n        manager.add(\"نوشتن پروژهٔ کوچک\");\n\n        manager.complete(2);\n        System.out.println(\"--- وظایف ---\");\n        manager.printAll();\n        System.out.println(\"وظایف باقی‌مانده: \" + manager.pendingCount());\n\n        System.out.println(\"وظیفهٔ 99 وجود ندارد: \" + !manager.complete(99));\n\n        try {\n            manager.add(\"   \");\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}"
        },
        "extra": {
            "caption": "پروژهٔ ۲: حساب بانکی با تراکنش و استثنا",
            "lang": "java",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\nclass InsufficientBalanceException extends Exception {\n    InsufficientBalanceException(String message) {\n        super(message);\n    }\n}\n\nclass BankAccount {\n    private final String owner;\n    private double balance;\n    private final List<String> history = new ArrayList<>();\n\n    BankAccount(String owner, double initialBalance) {\n        if (owner == null || owner.isBlank()) {\n            throw new IllegalArgumentException(\"نام صاحب حساب الزامی است\");\n        }\n        if (initialBalance < 0) {\n            throw new IllegalArgumentException(\"موجودی اولیه منفی نیست\");\n        }\n        this.owner = owner.strip();\n        this.balance = initialBalance;\n        history.add(\"افتتاح حساب: \" + initialBalance);\n    }\n\n    void deposit(double amount) {\n        if (amount <= 0) {\n            throw new IllegalArgumentException(\"مبلغ واریز باید مثبت باشد\");\n        }\n        balance += amount;\n        history.add(\"واریز: \" + amount);\n    }\n\n    void withdraw(double amount) throws InsufficientBalanceException {\n        if (amount <= 0) {\n            throw new IllegalArgumentException(\"مبلغ برداشت باید مثبت باشد\");\n        }\n        if (amount > balance) {\n            throw new InsufficientBalanceException(\"موجودی کافی نیست. موجودی: \" + balance);\n        }\n        balance -= amount;\n        history.add(\"برداشت: \" + amount);\n    }\n\n    double getBalance() {\n        return balance;\n    }\n\n    void printStatement() {\n        System.out.println(\"=== صورتحساب \" + owner + \" ===\");\n        for (String entry : history) {\n            System.out.println(\"- \" + entry);\n        }\n        System.out.printf(\"موجودی نهایی: %,.0f%n\", balance);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        BankAccount account = new BankAccount(\"سارا احمدی\", 1_000_000);\n\n        account.deposit(500_000);\n        try {\n            account.withdraw(200_000);\n            account.withdraw(2_000_000);\n        } catch (InsufficientBalanceException error) {\n            System.out.println(\"خطای بانکی: \" + error.getMessage());\n        } finally {\n            account.printStatement();\n        }\n\n        try {\n            new BankAccount(\"\", 100);\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطای ایجاد حساب: \" + error.getMessage());\n        }\n    }\n}"
        },
        "tip": "برای شروع، پروژه را کوچک و کامل نگه دارید: یک قابلیت اصلی را از ورودی تا خروجی پیاده کنید، بعد مرحله‌به‌مرحله گسترش دهید. جداسازی مدل از منطق و ورودی باعث می‌شود تست و تغییر پروژه آسان‌تر شود."
    }
]
);
