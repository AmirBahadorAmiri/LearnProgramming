COURSE_LESSONS.push(...
[
    {
        "id": "java-oop",
        "num": "25",
        "title": "Java OOP",
        "group": "Object-Oriented Programming",
        "summary": "برنامه‌نویسی شی‌گرا (OOP) برنامه را از طریق تعامل اشیا سازمان‌دهی می‌کند. جاوا از چهار ستون کپسوله‌سازی، ارث‌بری، چندریختی و انتزاع پشتیبانی می‌کند و این درس نقشهٔ راه بخش OOP دوره است.",
        "points": [
            "شیء (Object) نمونه‌ای از یک کلاس است که وضعیت (فیلدها) و رفتار (متدها) دارد؛ کلاس نقشهٔ ساخت یا قالب شیء است.",
            "کپسوله‌سازی (Encapsulation) داده‌ها و متدهای دستکاری آن‌ها را در یک واحد جمع می‌کند و دسترسی مستقیم به وضعیت داخلی را با private محدود می‌سازد.",
            "ارث‌بری (Inheritance) به یک کلاس اجازه می‌دهد ویژگی‌ها و رفتارهای کلاس دیگر را بازاستفاده کند و رابطهٔ is-a را مدل کند؛ در جاوا با extends انجام می‌شود.",
            "چندریختی (Polymorphism) یعنی یک نوع یا متد می‌تواند در زمینه‌های مختلف رفتار متفاوت داشته باشد؛ Override متدها و ارجاع کلاس پدر به شیء فرزند نمونهٔ آن است.",
            "انتزاع (Abstraction) جزئیات پیاده‌سازی را پنهان و رابط سطح بالا را نشان می‌دهد؛ کلاس abstract و interface ابزارهای اصلی آن در جاوا هستند.",
            "در جاوا همهٔ کلاس‌ها (به‌جز Object) به‌طور غیرمستقیم از کلاس ریشهٔ Object ارث می‌برند؛ متدهایی مثل toString، equals و hashCode از آن به ارث می‌رسند.",
            "اصول طراحی خوب: هر کلاس یک مسئولیت اصلی داشته باشد، فیلدها تا حد امکان private باشند، رابط عمومی کوچک و معنادار باشد و از ورود مستقیم به داده‌های داخلی جلوگیری شود.",
            "رابطه‌های رایج بین کلاس‌ها: وابستگی (uses-a)، تجمیع/ترکیب (has-a) و ارث‌بری (is-a). برای has-a معمولاً ترکیب (Composition) را به ارث‌بری ترجیح می‌دهند."
        ],
        "table": {
            "headers": [
                "ستون OOP",
                "مفهوم",
                "ابزار جاوا"
            ],
            "rows": [
                [
                    "Encapsulation",
                    "پنهان‌سازی داده و کنترل دسترسی",
                    "private، getter/setter"
                ],
                [
                    "Inheritance",
                    "بازاستفاده از کلاس دیگر",
                    "extends"
                ],
                [
                    "Polymorphism",
                    "رفتار واحد با پیاده‌سازی‌های مختلف",
                    "Override، ارجاع پدر"
                ],
                [
                    "Abstraction",
                    "پنهان‌کردن جزئیات و نمایش قرارداد",
                    "abstract class، interface"
                ],
                [
                    "Class",
                    "قالب ساخت شیء",
                    "class"
                ],
                [
                    "Object",
                    "نمونهٔ واقعی کلاس",
                    "new"
                ],
                [
                    "Composition",
                    "رابطهٔ has-a",
                    "فیلد از نوع کلاس دیگر"
                ],
                [
                    "Object root",
                    "کلاس پایهٔ همهٔ کلاس‌ها",
                    "toString، equals، hashCode"
                ]
            ]
        },
        "code": {
            "caption": "مدل‌سازی سادهٔ شیءگرا با کلاس و شیء",
            "lang": "java",
            "source": "class Student {\n    String name;\n    int age;\n\n    void introduce() {\n        System.out.println(\"من \" + name + \" هستم و \" + age + \" سال دارم.\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student first = new Student();\n        first.name = \"سارا\";\n        first.age = 20;\n\n        Student second = new Student();\n        second.name = \"علی\";\n        second.age = 22;\n\n        first.introduce();\n        second.introduce();\n    }\n}"
        },
        "extra": {
            "caption": "کپسوله‌سازی و چندریختی در یک نگاه",
            "lang": "java",
            "source": "abstract class Shape {\n    abstract double area();\n\n    void describe() {\n        System.out.printf(\"%s با مساحت %.2f%n\", getClass().getSimpleName(), area());\n    }\n}\n\nclass Rectangle extends Shape {\n    private final double width;\n    private final double height;\n\n    Rectangle(double width, double height) {\n        this.width = width;\n        this.height = height;\n    }\n\n    @Override\n    double area() {\n        return width * height;\n    }\n}\n\nclass Circle extends Shape {\n    private final double radius;\n\n    Circle(double radius) {\n        this.radius = radius;\n    }\n\n    @Override\n    double area() {\n        return Math.PI * radius * radius;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape[] shapes = {new Rectangle(4, 5), new Circle(3)};\n        for (Shape shape : shapes) {\n            shape.describe();\n        }\n    }\n}"
        },
        "tip": "برای شروع طراحی، ابتدا مسئولیت هر کلاس و داده‌هایی که باید پنهان بمانند را مشخص کنید؛ به‌جای تکرار کد، از ارث‌بری یا ترکیب استفاده کنید و همیشه بپرسید رابطه is-a است یا has-a."
    },
    {
        "id": "java-classes-objects",
        "num": "26",
        "title": "Java Classes/Objects",
        "group": "Object-Oriented Programming",
        "summary": "کلاس قالب تعریف فیلدها و متدهاست و شیء نمونه‌ای است که با new از کلاس ساخته می‌شود. در این درس تعریف کلاس، ساخت اشیای متعدد، دسترسی به اعضا، ارجاع‌ها و چرخهٔ حیات شیء را یاد می‌گیرید.",
        "points": [
            "کلاس با کلمهٔ class و نام با حروف بزرگ (PascalCase) تعریف می‌شود؛ داخل آن فیلدها (وضعیت) و متدها (رفتار) قرار می‌گیرند.",
            "شیء با عملگر new ساخته می‌شود: Car myCar = new Car();. حافظهٔ شیء روی Heap تخصیص می‌یابد و متغیر فقط ارجاع به آن را نگه می‌دارد.",
            "اعضای public با نقطه دسترسی پیدا می‌کنند: myCar.brand یا myCar.start(). اعضای private فقط داخل همان کلاس قابل دسترسی‌اند.",
            "می‌توان از یک کلاس چند شیء مستقل ساخت؛ هر شیء فیلدهای نمونهٔ جداگانه دارد، اما متدها بین نمونه‌ها مشترک‌اند و روی دادهٔ همان نمونه کار می‌کنند.",
            "متغیرهای شیء ارجاع هستند؛ انتساب second = first باعث می‌شود هر دو به یک شیء اشاره کنند، نه کپی مستقل. برای کپی واقعی باید سازندهٔ کپی یا clone/record مناسب ساخت.",
            "اگر شیء دیگر ارجاعی نداشته باشد، Garbage Collector در زمان مناسب حافظه‌اش را آزاد می‌کند؛ جاوا دستور آزادسازی دستی ندارد.",
            "هر کلاس می‌تواند در فایل جداگانه یا همراه کلاس اصلی تعریف شود؛ فقط یک کلاس public در هر فایل مجاز است و نام فایل باید با آن یکی باشد.",
            "متد toString را می‌توان Override کرد تا چاپ شیء با System.out.println خوانا شود؛ پیاده‌سازی پیش‌فرض Object فقط نام کلاس و هش را چاپ می‌کند."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نحو",
                "توضیح"
            ],
            "rows": [
                [
                    "تعریف کلاس",
                    "class Car { ... }",
                    "قالب شیء"
                ],
                [
                    "ساخت شیء",
                    "Car c = new Car();",
                    "تخصیص روی Heap"
                ],
                [
                    "دسترسی به فیلد",
                    "c.brand",
                    "برای عضو public"
                ],
                [
                    "فراخوانی متد",
                    "c.start()",
                    "رفتار شیء"
                ],
                [
                    "چند شیء",
                    "new Car(); new Car();",
                    "فیلدهای مستقل"
                ],
                [
                    "ارجاع",
                    "Car b = a;",
                    "دو متغیر یک شیء"
                ],
                [
                    "null",
                    "Car c = null;",
                    "بدون شیء؛ دسترسی NPE می‌دهد"
                ],
                [
                    "toString",
                    "public String toString()",
                    "نمایش خوانای شیء"
                ]
            ]
        },
        "code": {
            "caption": "تعریف کلاس، ساخت اشیا و دسترسی به اعضا",
            "lang": "java",
            "source": "class Car {\n    String brand;\n    String color;\n    int speed;\n\n    void start() {\n        System.out.println(brand + \" روشن شد.\");\n    }\n\n    void accelerate(int amount) {\n        speed += amount;\n    }\n\n    @Override\n    public String toString() {\n        return brand + \" (\" + color + \", \" + speed + \" km/h)\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Car first = new Car();\n        first.brand = \"Toyota\";\n        first.color = \"سفید\";\n        first.speed = 0;\n\n        Car second = new Car();\n        second.brand = \"Honda\";\n        second.color = \"مشکی\";\n        second.speed = 20;\n\n        first.start();\n        first.accelerate(60);\n        second.start();\n        second.accelerate(40);\n\n        System.out.println(first);\n        System.out.println(second);\n        System.out.println(\"سرعت اول: \" + first.speed + \" | سرعت دوم: \" + second.speed);\n    }\n}"
        },
        "extra": {
            "caption": "ارجاع‌ها، null و چند شیء مستقل",
            "lang": "java",
            "source": "class Book {\n    String title;\n    int pages;\n\n    Book(String title, int pages) {\n        this.title = title;\n        this.pages = pages;\n    }\n\n    @Override\n    public String toString() {\n        return title + \" (\" + pages + \" صفحه)\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Book a = new Book(\"Java Basics\", 350);\n        Book b = new Book(\"OOP Guide\", 420);\n        Book alias = a;\n\n        alias.pages = 400;\n        System.out.println(\"a: \" + a);\n        System.out.println(\"b: \" + b);\n        System.out.println(\"a و alias یک شیء؟ \" + (a == alias));\n\n        Book nullBook = null;\n        try {\n            System.out.println(nullBook.title);\n        } catch (NullPointerException error) {\n            System.out.println(\"دسترسی به شیء null خطا می‌دهد.\");\n        }\n\n        nullBook = new Book(\"New Book\", 100);\n        System.out.println(\"پس از ساخت: \" + nullBook);\n    }\n}"
        },
        "tip": "برای خوانایی، فیلدها را در کلاس‌های واقعی private کنید و از طریق سازنده یا متدها مقدار بدهید؛ به یاد داشته باشید انتساب دو متغیر شیء کپی نمی‌سازد، فقط ارجاع را کپی می‌کند."
    },
    {
        "id": "java-class-attributes",
        "num": "27",
        "title": "Java Class Attributes",
        "group": "Object-Oriented Programming",
        "summary": "ویژگی‌های کلاس (Attributes/Fields) متغیرهایی هستند که وضعیت شیء یا کلاس را نگه می‌دارند. در این درس مقدار پیش‌فرض، final، static، سطح دسترسی و اصلاح مقدار فیلدها را یاد می‌گیرید.",
        "points": [
            "فیلد با نوع و نام داخل بدنهٔ کلاس تعریف می‌شود و برای هر شیء (اگر static نباشد) فضای جداگانه دارد؛ می‌توان آن را در سازنده یا مستقیماً مقداردهی کرد.",
            "فیلدهای مقداردهی‌نشده مقدار پیش‌فرض می‌گیرند: 0 برای انواع عددی، false برای boolean، '\\u0000' برای char و null برای انواع مرجع. متغیر محلی چنین پیش‌فرضی ندارد.",
            "برای تغییر فیلد می‌توان مستقیماً مقدار داد یا از متد setter استفاده کرد؛ در طراحی خوب معمولاً فیلد private و تغییر از طریق متد کنترل‌شده انجام می‌شود.",
            "final روی فیلد یعنی پس از مقداردهی اولیه (در تعریف یا سازنده) دیگر قابل تغییر نیست. final برای ثابت‌ها و فیلدهای تغییرناپذیر شیء استفاده می‌شود.",
            "static یعنی فیلد به کلاس تعلق دارد نه به یک شیء خاص؛ همهٔ اشیا یک نسخهٔ مشترک می‌بینند و با ClassName.field دسترسی می‌گیرند. static final ترکیب رایج ثابت‌های کلاسی است.",
            "فیلدهای نمونه (Instance) می‌توانند با هم‌نام خود در متد پنهان شوند؛ برای دسترسی به فیلد کلاس از this.field استفاده کنید.",
            "سطح دسترسی فیلد: private فقط داخل کلاس، package-private (بدون کلمه) در همان package، protected در package و زیرکلاس‌ها و public برای همه. برای داده‌ها معمولاً private بهترین انتخاب است.",
            "فیلدهای final از نظر مقداردهی: final static را می‌توان در تعریف یا بلوک static مقدار داد؛ final نمونه را باید در سازنده یا تعریف مقدار داد."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نمونه",
                "ویژگی"
            ],
            "rows": [
                [
                    "Instance field",
                    "String name;",
                    "جدا برای هر شیء"
                ],
                [
                    "Default value",
                    "int count;",
                    "0 تا مقداردهی نشود"
                ],
                [
                    "final",
                    "final double rate = 0.09;",
                    "تغییرناپذیر"
                ],
                [
                    "static",
                    "static int totalCreated;",
                    "مشترک بین اشیا"
                ],
                [
                    "static final",
                    "static final int MAX = 100;",
                    "ثابت کلاسی"
                ],
                [
                    "private",
                    "private int balance;",
                    "فقط داخل کلاس"
                ],
                [
                    "public",
                    "public String title;",
                    "دسترسی آزاد"
                ],
                [
                    "this",
                    "this.name = name;",
                    "رفع ابهام فیلد و پارامتر"
                ]
            ]
        },
        "code": {
            "caption": "فیلدهای نمونه، مقدار پیش‌فرض و تغییر مقدار",
            "lang": "java",
            "source": "class Product {\n    String name;\n    double price;\n    int stock;\n    boolean available;\n\n    void show() {\n        System.out.println(name + \" | قیمت: \" + price + \" | موجودی: \" + stock + \" | فعال: \" + available);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Product product = new Product();\n        product.show();\n\n        product.name = \"لپ‌تاپ\";\n        product.price = 45000000;\n        product.stock = 8;\n        product.available = true;\n        product.show();\n\n        product.price = 43000000;\n        product.stock--;\n        product.show();\n    }\n}"
        },
        "extra": {
            "caption": "فیلدهای static، final و private",
            "lang": "java",
            "source": "class Counter {\n    private int id;\n    private static int total = 0;\n    static final int MAX_ITEMS = 100;\n    final String createdAt;\n\n    Counter() {\n        total++;\n        this.id = total;\n        this.createdAt = \"2026\";\n    }\n\n    void show() {\n        System.out.println(\"id=\" + id + \", total=\" + total + \", max=\" + MAX_ITEMS + \", createdAt=\" + createdAt);\n    }\n\n    static int getTotal() {\n        return total;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Counter first = new Counter();\n        Counter second = new Counter();\n        Counter third = new Counter();\n\n        first.show();\n        second.show();\n        third.show();\n\n        System.out.println(\"تعداد کل: \" + Counter.getTotal());\n        System.out.println(\"ثابت کلاس: \" + Counter.MAX_ITEMS);\n        // Counter.MAX_ITEMS = 200; // خطای کامپایل: final است\n    }\n}"
        },
        "tip": "فیلدهای داده را private و ثابت‌ها را static final نگه دارید؛ فیلدهای final را در سازنده مقداردهی کنید و از فیلدهای static قابل‌تغییر برای وضعیت مشترک زیاد استفاده نکنید."
    },
    {
        "id": "java-class-methods",
        "num": "28",
        "title": "Java Class Methods",
        "group": "Object-Oriented Programming",
        "summary": "متدهای کلاس رفتار شیء یا کلاس را تعریف می‌کنند. متدهای نمونه به فیلدهای همان شیء دسترسی دارند، متدهای static به کلاس تعلق دارند و متدها می‌توانند public یا private باشند.",
        "points": [
            "متد نمونه (Instance Method) بدون static تعریف می‌شود و از طریق شیء صدا زده می‌شود؛ می‌تواند به فیلدها و متدهای نمونهٔ همان شیء و اعضای static دسترسی داشته باشد.",
            "متد static به کلاس تعلق دارد و فقط به اعضای static دسترسی مستقیم دارد؛ نمی‌تواند مستقیماً به فیلد یا متد نمونه بدون داشتن شیء دسترسی پیدا کند.",
            "متدهای public قرارداد بیرونی کلاس را می‌سازند و متدهای private جزئیات داخلی را پنهان می‌کنند؛ متدهای کمکی داخلی را private کنید تا API کلاس تمیز بماند.",
            "متدها می‌توانند پارامتر بگیرند، مقدار برگردانند یا void باشند و می‌توانند متدهای دیگر همان کلاس را صدا بزنند؛ فراخوانی متد نمونه از متد static بدون شیء مجاز نیست.",
            "متدهای getter و setter دسترسی کنترل‌شده به فیلدهای private می‌دهند؛ getter معمولاً getX یا isX برای boolean و setter با اعتبارسنجی است.",
            "متد toString برای نمایش خوانای شیء، equals برای مقایسهٔ منطقی محتوا و hashCode برای استفاده در HashSet/HashMap استفاده می‌شوند و باید با هم سازگار باشند.",
            "متدهای static ابزاری رایج‌اند: متدهای کارخانه‌ای (Factory) مثل valueOf، متدهای کمکی ریاضی و متدهای main؛ برای تغییر وضعیت نمونه مناسب نیستند.",
            "در جاوا متدها به‌صورت پیش‌فرض مجازی (Virtual) هستند و می‌توانند در کلاس فرزند Override شوند مگر اینکه متد final یا private/static باشد."
        ],
        "table": {
            "headers": [
                "نوع متد",
                "تعلق",
                "دسترسی به فیلد نمونه"
            ],
            "rows": [
                [
                    "Instance",
                    "به شیء",
                    "بله، مستقیم"
                ],
                [
                    "static",
                    "به کلاس",
                    "فقط با ساختن شیء"
                ],
                [
                    "public",
                    "قرارداد بیرونی",
                    "بستگی به نوع متد"
                ],
                [
                    "private",
                    "کمکی داخلی",
                    "در همان کلاس"
                ],
                [
                    "getter",
                    "خواندن فیلد private",
                    "بله"
                ],
                [
                    "setter",
                    "تغییر کنترل‌شده",
                    "بله"
                ],
                [
                    "toString",
                    "نمایش شیء",
                    "بله"
                ],
                [
                    "Factory static",
                    "ساخت شیء",
                    "با new در همان کلاس"
                ]
            ]
        },
        "code": {
            "caption": "متدهای نمونه، private و static",
            "lang": "java",
            "source": "class BankAccount {\n    private String owner;\n    private double balance;\n\n    BankAccount(String owner, double initial) {\n        this.owner = owner;\n        this.balance = initial;\n    }\n\n    public void deposit(double amount) {\n        if (amount <= 0) {\n            System.out.println(\"مبلغ واریز باید مثبت باشد.\");\n            return;\n        }\n        balance += amount;\n    }\n\n    public void withdraw(double amount) {\n        if (amount > balance) {\n            System.out.println(\"موجودی کافی نیست.\");\n            return;\n        }\n        balance -= amount;\n    }\n\n    public double getBalance() {\n        return balance;\n    }\n\n    private String maskedOwner() {\n        if (owner.length() <= 2) {\n            return owner;\n        }\n        return owner.charAt(0) + \"***\" + owner.charAt(owner.length() - 1);\n    }\n\n    public void printSummary() {\n        System.out.println(maskedOwner() + \" | موجودی: \" + balance);\n    }\n\n    static double calculateInterest(double balance, double rate) {\n        return balance * rate / 100;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        BankAccount account = new BankAccount(\"SaraAhmadi\", 500000);\n\n        account.deposit(150000);\n        account.withdraw(200000);\n        account.printSummary();\n\n        double interest = BankAccount.calculateInterest(account.getBalance(), 18);\n        System.out.println(\"سود ماهانه: \" + interest);\n    }\n}"
        },
        "extra": {
            "caption": "toString، equals و متد کارخانه‌ای static",
            "lang": "java",
            "source": "import java.util.Objects;\n\nclass Point {\n    private final int x;\n    private final int y;\n\n    private Point(int x, int y) {\n        this.x = x;\n        this.y = y;\n    }\n\n    static Point of(int x, int y) {\n        return new Point(x, y);\n    }\n\n    static Point origin() {\n        return new Point(0, 0);\n    }\n\n    double distanceTo(Point other) {\n        return Math.hypot(x - other.x, y - other.y);\n    }\n\n    @Override\n    public String toString() {\n        return \"(\" + x + \", \" + y + \")\";\n    }\n\n    @Override\n    public boolean equals(Object obj) {\n        if (this == obj) {\n            return true;\n        }\n        if (!(obj instanceof Point other)) {\n            return false;\n        }\n        return x == other.x && y == other.y;\n    }\n\n    @Override\n    public int hashCode() {\n        return Objects.hash(x, y);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Point a = Point.of(0, 0);\n        Point b = Point.of(3, 4);\n        Point c = Point.origin();\n\n        System.out.println(\"a: \" + a + \" | b: \" + b);\n        System.out.printf(\"فاصله: %.2f%n\", a.distanceTo(b));\n        System.out.println(\"a.equals(c): \" + a.equals(c));\n        System.out.println(\"c == a: \" + (c == a));\n    }\n}"
        },
        "tip": "متدهای عمومی را کوچک و هدفمند نگه دارید و جزئیات را private کنید؛ اگر equals را Override می‌کنید hashCode را هم سازگار با آن پیاده‌سازی کنید تا در مجموعه‌های هش درست کار کند."
    },
    {
        "id": "java-constructors",
        "num": "29",
        "title": "Java Constructors",
        "group": "Object-Oriented Programming",
        "summary": "سازنده (Constructor) متد ویژه‌ای است که هنگام ساخت شیء با new اجرا می‌شود و فیلدها را مقداردهی اولیه می‌کند. سازنده نام کلاس را دارد، نوع بازگشتی ندارد و می‌تواند Overload شود.",
        "points": [
            "سازنده نام دقیقاً برابر نام کلاس دارد و هیچ نوع بازگشتی (حتی void) ندارد؛ اگر نوع بازگشتی بنویسید دیگر سازنده نیست و متد معمولی محسوب می‌شود.",
            "اگر هیچ سازنده‌ای تعریف نکنید، کامپایلر یک سازندهٔ پیش‌فرض بدون پارامتر (default constructor) می‌سازد؛ به محض تعریف سازندهٔ دلخواه، سازندهٔ پیش‌فرض حذف می‌شود و باید در صورت نیاز صریحاً آن را بنویسید.",
            "سازندهٔ پارامتردار ورودی اولیه می‌گیرد و معمولاً با this.field = parameter; فیلد را مقداردهی می‌کند؛ می‌توان در سازنده اعتبارسنجی انجام داد و در صورت نامعتبر بودن IllegalArgumentException پرتاب کرد.",
            "Overload سازنده یعنی چند سازنده با لیست پارامتر متفاوت؛ با this(...) می‌توان از یک سازنده به سازندهٔ دیگر همان کلاس ارجاع داد و کد مقداردهی تکراری را حذف کرد. this(...) باید اولین دستور سازنده باشد.",
            "در سازنده در صورت لزوم می‌توان super(...) برای فراخوانی سازندهٔ کلاس پدر استفاده کرد؛ اگر ننویسید، کامپایلر super() بدون آرگومان را در ابتدا اضافه می‌کند.",
            "سازندهٔ کپی (Copy Constructor) سازنده‌ای است که یک شیء از همان کلاس می‌گیرد و فیلدها را کپی می‌کند؛ جاوا آن را به‌صورت خودکار نمی‌سازد و باید دستی تعریف شود.",
            "سازنده‌ها می‌توانند private باشند؛ مثلاً برای الگوهای Singleton یا Factory که ساخت شیء را از بیرون کلاس محدود می‌کنند.",
            "سازنده برای مقداردهی اولیه است نه انجام کارهای سنگین یا فراخوانی متدهای قابل Override؛ منطق پیچیده و I/O را به متد جداگانه منتقل کنید."
        ],
        "table": {
            "headers": [
                "نوع سازنده",
                "نحو",
                "نکته"
            ],
            "rows": [
                [
                    "Default",
                    "public ClassName() {}",
                    "اگر سازنده‌ای تعریف نشود خودکار ساخته می‌شود"
                ],
                [
                    "Parameterized",
                    "public ClassName(String name)",
                    "مقدار اولیه می‌گیرد"
                ],
                [
                    "Overloaded",
                    "چند سازنده با پارامتر متفاوت",
                    "فراخوانی با this(...)"
                ],
                [
                    "Copy",
                    "ClassName(ClassName other)",
                    "کپی دستی فیلدها"
                ],
                [
                    "private",
                    "private ClassName()",
                    "محدودسازی ساخت شیء"
                ],
                [
                    "this(...)",
                    "this(name, 0);",
                    "باید اولین دستور باشد"
                ],
                [
                    "super(...)",
                    "super(name);",
                    "فراخوانی سازندهٔ پدر"
                ],
                [
                    "اعتبارسنجی",
                    "throw new IllegalArgumentException",
                    "در ابتدای سازنده"
                ]
            ]
        },
        "code": {
            "caption": "سازندهٔ پیش‌فرض، پارامتردار و Overload",
            "lang": "java",
            "source": "class User {\n    String name;\n    int age;\n    String role;\n\n    User() {\n        this(\"مهمان\", 0, \"user\");\n    }\n\n    User(String name) {\n        this(name, 0, \"user\");\n    }\n\n    User(String name, int age, String role) {\n        this.name = name;\n        this.age = age;\n        this.role = role;\n    }\n\n    void print() {\n        System.out.println(name + \" | \" + age + \" | \" + role);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        User guest = new User();\n        User single = new User(\"سارا\");\n        User full = new User(\"علی\", 30, \"admin\");\n\n        guest.print();\n        single.print();\n        full.print();\n    }\n}"
        },
        "extra": {
            "caption": "اعتبارسنجی، سازندهٔ کپی و سازندهٔ private",
            "lang": "java",
            "source": "class Account {\n    private final String owner;\n    private double balance;\n\n    Account(String owner, double balance) {\n        if (owner == null || owner.isBlank()) {\n            throw new IllegalArgumentException(\"نام مالک الزامی است\");\n        }\n        if (balance < 0) {\n            throw new IllegalArgumentException(\"موجودی منفی مجاز نیست\");\n        }\n        this.owner = owner;\n        this.balance = balance;\n    }\n\n    Account(Account other) {\n        this(other.owner, other.balance);\n    }\n\n    void deposit(double amount) {\n        if (amount > 0) {\n            balance += amount;\n        }\n    }\n\n    double getBalance() {\n        return balance;\n    }\n\n    String getOwner() {\n        return owner;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Account first = new Account(\"Sara\", 100000);\n        Account copy = new Account(first);\n\n        copy.deposit(50000);\n        System.out.println(first.getOwner() + \": \" + first.getBalance());\n        System.out.println(copy.getOwner() + \": \" + copy.getBalance());\n\n        try {\n            new Account(\"\", 1000);\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطای سازنده: \" + error.getMessage());\n        }\n\n        try {\n            new Account(\"Ali\", -5);\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطای سازنده: \" + error.getMessage());\n        }\n    }\n}"
        },
        "tip": "در سازنده‌ها ورودی‌ها را اعتبارسنجی کنید و برای جلوگیری از تکرار از this(...) استفاده کنید؛ به یاد داشته باشید با تعریف هر سازندهٔ دلخواه، سازندهٔ پیش‌فرض بدون پارامتر دیگر ساخته نمی‌شود."
    },
    {
        "id": "java-this-keyword",
        "num": "30",
        "title": "Java this Keyword",
        "group": "Object-Oriented Programming",
        "summary": "کلمهٔ کلیدی this به شیء جاری اشاره می‌کند. از آن برای رفع ابهام نام فیلد و پارامتر، فراخوانی سازندهٔ دیگر، بازگرداندن خود شیء و دسترسی به اعضای نمونه استفاده می‌شود.",
        "points": [
            "this.field = field; رایج‌ترین کاربرد this است: وقتی نام پارامتر با فیلد کلاس یکی باشد، this فیلد نمونهٔ شیء جاری و نام بدون this پارامتر محلی را نشان می‌دهد.",
            "this.method() متد نمونهٔ دیگری را روی همان شیء صدا می‌زند و برای تفکیک از متد static یا متغیر محلی مفید است.",
            "this(...) در سازنده، سازندهٔ دیگر همان کلاس را صدا می‌زند و باید اولین دستور سازنده باشد؛ نمی‌توان هم‌زمان this(...) و super(...) را در یک سازنده صدا زد.",
            "return this; از متدهای نمونه برای الگوی Method Chaining استفاده می‌شود؛ مثلاً builder.setName(\"Ali\").setAge(20).",
            "می‌توان this را به‌عنوان آرگومان به متد دیگر پاس داد یا در کلاس داخلی برای ارجاع به نمونهٔ کلاس بیرونی از Outer.this استفاده کرد.",
            "در متد static نمی‌توان از this استفاده کرد، چون متد static به شیء خاصی وابسته نیست؛ کامپایلر خطای non-static variable this cannot be referenced می‌دهد.",
            "this به معنای super نیست: this شیء جاری کلاس فعلی است، اما super برای دسترسی به اعضای کلاس پدر به کار می‌رود.",
            "استفادهٔ بیش از حد از this در جاهایی که ابهامی وجود ندارد لازم نیست، اما در سازنده‌ها و setterها برای خوانایی و جلوگیری از خطا توصیه می‌شود."
        ],
        "table": {
            "headers": [
                "کاربرد",
                "نحو",
                "توضیح"
            ],
            "rows": [
                [
                    "رفع ابهام فیلد",
                    "this.name = name;",
                    "فیلد در برابر پارامتر"
                ],
                [
                    "فراخوانی متد",
                    "this.printInfo();",
                    "متد نمونهٔ همان شیء"
                ],
                [
                    "سازنده",
                    "this(name, 0);",
                    "اولین دستور سازنده"
                ],
                [
                    "بازگشت شیء",
                    "return this;",
                    "Method Chaining"
                ],
                [
                    "پاس دادن شیء",
                    "logger.log(this);",
                    "ارجاع به شیء جاری"
                ],
                [
                    "کلاس داخلی",
                    "Outer.this",
                    "نمونهٔ کلاس بیرونی"
                ],
                [
                    "static",
                    "this.name",
                    "خطای کامپایل"
                ],
                [
                    "super",
                    "super.name",
                    "عضو کلاس پدر"
                ]
            ]
        },
        "code": {
            "caption": "this برای فیلد، متد و سازنده",
            "lang": "java",
            "source": "class Person {\n    String name;\n    int age;\n\n    Person() {\n        this(\"نامشخص\", 0);\n    }\n\n    Person(String name) {\n        this(name, 0);\n    }\n\n    Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    void print() {\n        System.out.println(\"نام: \" + this.name + \" | سن: \" + this.age);\n    }\n\n    void greet() {\n        System.out.println(\"سلام، من \" + name + \" هستم.\");\n        this.print();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Person first = new Person();\n        Person second = new Person(\"سارا\");\n        Person third = new Person(\"علی\", 28);\n\n        first.print();\n        second.greet();\n        third.print();\n    }\n}"
        },
        "extra": {
            "caption": "Method Chaining، this به‌عنوان آرگومان و Outer.this",
            "lang": "java",
            "source": "class Student {\n    private String name;\n    private int age;\n\n    Student setName(String name) {\n        this.name = name;\n        return this;\n    }\n\n    Student setAge(int age) {\n        this.age = age;\n        return this;\n    }\n\n    void print(Student other) {\n        System.out.println(this.name + \" و \" + other.name + \" هم‌کلاسی هستند.\");\n    }\n\n    @Override\n    public String toString() {\n        return name + \" (\" + age + \")\";\n    }\n\n    class Card {\n        void show() {\n            System.out.println(\"کارت دانشجو: \" + Student.this.name + \"، \" + Student.this.age);\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student first = new Student().setName(\"مریم\").setAge(21);\n        Student second = new Student().setName(\"رضا\").setAge(22);\n\n        System.out.println(first);\n        first.print(second);\n\n        Student.Card card = first.new Card();\n        card.show();\n    }\n}"
        },
        "tip": "this را برای رفع ابهام نام‌ها و زنجیره‌سازی Builder استفاده کنید؛ در متدهای static از this استفاده نکنید و برای دسترسی به کلاس پدر سراغ super بروید."
    },
    {
        "id": "java-modifiers",
        "num": "31",
        "title": "Java Modifiers",
        "group": "Object-Oriented Programming",
        "summary": "اصلاح‌گرها (Modifiers) دسترسی، مالکیت و رفتار اعضای جاوا را کنترل می‌کنند. در این درس اصلاح‌گرهای دسترسی (private، default، protected، public) و اصلاح‌گرهای غیردسترسی (static، final، abstract و ...) را بررسی می‌کنیم.",
        "points": [
            "Access Modifiers: private فقط در همان کلاس قابل دسترسی است و بیشترین کپسوله‌سازی را می‌دهد؛ برای فیلدهای داده انتخاب پیش‌فرض است.",
            "Access Modifiers: بدون اصلاح‌گر (package-private / default) فقط در همان package قابل دسترسی است؛ برای کلاس‌های کمکی داخل یک package مناسب است.",
            "Access Modifiers: protected در همان package و در زیرکلاس‌ها (حتی در package دیگر) قابل دسترسی است؛ برای اعضایی که فرزندان باید ببینند یا Override کنند کاربرد دارد.",
            "Access Modifiers: public از همه‌جا قابل دسترسی است؛ برای قرارداد API و متدهای اصلی. برای اعضای public انتخاب سطح دسترسی باید آگاهانه باشد.",
            "Non-Access Modifiers: static عضو را به کلاس نسبت می‌دهد؛ final تغییرناپذیری متغیر/متد/کلاس را اعمال می‌کند؛ abstract برای کلاس یا متدی که پیاده‌سازی کامل ندارد استفاده می‌شود.",
            "Non-Access Modifiers: synchronized برای همگام‌سازی متد/بلوک در چندریسمانی، volatile برای دیده‌شدن تغییرات متغیر بین ریسمان‌ها، transient برای کنارگذاشتن فیلد در سریال‌سازی و native برای متد پیاده‌سازی‌شده به زبان دیگر.",
            "ترکیب‌ها: static final برای ثابت‌های کلاسی، public static final برای ثابت‌های API، private final برای فیلدهای تغییرناپذیر نمونه و abstract class برای پایهٔ سلسله‌مراتب.",
            "محدودیت‌ها: کلاس abstract قابل نمونه‌سازی نیست و متد abstract باید در فرزند concrete پیاده‌سازی شود؛ کلاس final قابل ارث‌بری نیست و متد final قابل Override نیست؛ abstract و final هم‌زمان برای یک چیز مجاز نیستند."
        ],
        "table": {
            "headers": [
                "اصلاح‌گر",
                "نوع",
                "دسترسی/رفتار"
            ],
            "rows": [
                [
                    "private",
                    "دسترسی",
                    "فقط همان کلاس"
                ],
                [
                    "default (بدون کلمه)",
                    "دسترسی",
                    "همان package"
                ],
                [
                    "protected",
                    "دسترسی",
                    "package + زیرکلاس‌ها"
                ],
                [
                    "public",
                    "دسترسی",
                    "همه‌جا"
                ],
                [
                    "static",
                    "غیردسترسی",
                    "تعلق به کلاس"
                ],
                [
                    "final",
                    "غیردسترسی",
                    "عدم تغییر/Override/ارث‌بری"
                ],
                [
                    "abstract",
                    "غیردسترسی",
                    "قرارداد بدون پیاده‌سازی کامل"
                ],
                [
                    "synchronized / volatile",
                    "غیردسترسی",
                    "هماهنگی چندریسمانی"
                ],
                [
                    "transient",
                    "غیردسترسی",
                    "حذف از سریال‌سازی"
                ]
            ]
        },
        "code": {
            "caption": "اصلاح‌گرهای دسترسی و غیردسترسی",
            "lang": "java",
            "source": "class Demo {\n    public String name = \"نمونه\";\n    private int secret = 42;\n    static int count = 0;\n    final String createdBy = \"system\";\n    static final int LIMIT = 10;\n\n    public void show() {\n        System.out.println(\"نام: \" + name);\n        System.out.println(\"مخفی: \" + secret);\n        System.out.println(\"ثابت: \" + createdBy + \" | حد: \" + LIMIT);\n    }\n\n    private void internalHelper() {\n        System.out.println(\"متد خصوصی داخلی\");\n    }\n\n    public void runHelper() {\n        internalHelper();\n    }\n\n    static void increaseCount() {\n        count++;\n    }\n}\n\nabstract class Animal {\n    abstract void sound();\n\n    void sleep() {\n        System.out.println(\"در حال خواب...\");\n    }\n}\n\nfinal class Dog extends Animal {\n    @Override\n    void sound() {\n        System.out.println(\"پارس\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Demo demo = new Demo();\n        demo.show();\n        demo.name = \"تغییر عمومی\";\n        demo.runHelper();\n\n        Demo.increaseCount();\n        Demo.increaseCount();\n        System.out.println(\"شمارنده: \" + Demo.count);\n\n        Dog dog = new Dog();\n        dog.sound();\n        dog.sleep();\n    }\n}"
        },
        "extra": {
            "caption": "protected با ارث‌بری و متد final",
            "lang": "java",
            "source": "class Vehicle {\n    protected String brand;\n    private int speed;\n\n    Vehicle(String brand) {\n        this.brand = brand;\n    }\n\n    protected void setSpeed(int speed) {\n        this.speed = Math.max(0, speed);\n    }\n\n    protected int getSpeed() {\n        return speed;\n    }\n\n    final void info() {\n        System.out.println(\"برند: \" + brand + \" | سرعت: \" + getSpeed());\n    }\n}\n\nclass ElectricCar extends Vehicle {\n    private int battery;\n\n    ElectricCar(String brand, int battery) {\n        super(brand);\n        this.battery = battery;\n    }\n\n    void charge() {\n        battery = Math.min(100, battery + 20);\n        System.out.println(\"شارژ باتری: \" + battery + \"% برای \" + brand);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        ElectricCar car = new ElectricCar(\"Kia\", 60);\n        car.setSpeed(120);\n        car.info();\n        car.charge();\n\n        // car.speed = 200; // private در Vehicle\n        // car.brand = \"X\"; // مجاز چون protected است\n        // class RacingCar extends ElectricCar {} // خطا: ElectricCar نهایی نیست اما info final است\n    }\n}"
        },
        "tip": "برای فیلدها از private و برای قرارداد عمومی از public استفاده کنید؛ final را برای تغییرناپذیری واقعی و abstract را وقتی قصد ایجاد پایهٔ مشترک با پیاده‌سازی ناقص دارید به کار ببرید."
    },
    {
        "id": "java-encapsulation",
        "num": "32",
        "title": "Java Encapsulation",
        "group": "Object-Oriented Programming",
        "summary": "کپسوله‌سازی یعنی پنهان‌کردن وضعیت داخلی شیء و دسترسی به آن فقط از طریق متدهای کنترل‌شده. این کار از تغییرات نامعتبر جلوگیری می‌کند، پیاده‌سازی داخلی را قابل تغییر می‌سازد و استفاده از کلاس را ساده نگه می‌دارد.",
        "points": [
            "کپسوله‌سازی با private کردن فیلدها و ارائهٔ متدهای public (getter/setter یا متدهای عملیاتی) انجام می‌شود؛ کاربر کلاس به جای دستکاری داده، از عملیات معنادار استفاده می‌کند.",
            "Setterها باید ورودی را اعتبارسنجی کنند؛ مثلاً نگذاشتن سن منفی، رد کردن موجودی ناکافی یا بررسی قالب ایمیل. این کار تضمین می‌کند شیء همیشه در وضعیت معتبر بماند.",
            "Getterها فقط خواندن می‌دهند، اما برای اشیای تغییرپذیر (Mutable) باید مراقب برگرداندن ارجاع مستقیم به فیلدهای داخلی بود؛ در صورت نیاز کپی برگردانید تا کپسوله‌سازی حفظ شود.",
            "کپسوله‌سازی جزئیات پیاده‌سازی را پنهان می‌کند؛ می‌توان بعداً ساختار دادهٔ داخلی را عوض کرد بدون شکستن کد کاربران کلاس، تا زمانی که قرارداد عمومی حفظ شود.",
            "فیلدهای final و کلاس‌های تغییرناپذیر (Immutable) پس از ساخت تغییر نمی‌کنند؛ مانند String و record. برای تغییر مقدار، شیء جدید ساخته می‌شود که در برنامه‌های چندریسمانی ایمن‌تر است.",
            "در کپسوله‌سازی خوب، متدهای public باید عملیات با معنا ارائه دهند: deposit/withdraw به‌جای setBalance. صرفاً ساختن setter برای همهٔ فیلدها کپسوله‌سازی واقعی نیست.",
            "مزایا: کنترل تغییرات نامعتبر، مخفی‌کردن جزئیات، امکان افزودن منطق (لاگ، اعتبارسنجی، رمزنگاری) و کاهش وابستگی بین بخش‌های برنامه.",
            "کلاس‌های داده‌ای ساده می‌توانند از record استفاده کنند؛ record فیلدهای private final و متدهای دسترسی خودکار می‌سازد و برای DTOهای تغییرناپذیر مناسب است."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "پیاده‌سازی",
                "مزیت"
            ],
            "rows": [
                [
                    "فیلد private",
                    "private double balance;",
                    "دسترسی مستقیم ممنوع"
                ],
                [
                    "Getter",
                    "public double getBalance()",
                    "خواندن کنترل‌شده"
                ],
                [
                    "Setter با اعتبارسنجی",
                    "setAge(int age) با بررسی",
                    "جلوگیری از وضعیت نامعتبر"
                ],
                [
                    "عملیات معنادار",
                    "deposit / withdraw",
                    "به‌جای setBalance"
                ],
                [
                    "کپی دفاعی",
                    "new ArrayList<>(items)",
                    "حفظ دادهٔ داخلی"
                ],
                [
                    "Immutable",
                    "final fields + بدون setter",
                    "ایمنی و سادگی"
                ],
                [
                    "record",
                    "record User(String name, int age)",
                    "DTO تغییرناپذیر"
                ],
                [
                    "جزئیات پنهان",
                    "private helper methods",
                    "تغییر آسان‌تر پیاده‌سازی"
                ]
            ]
        },
        "code": {
            "caption": "کپسوله‌سازی با فیلد private و متدهای کنترل‌شده",
            "lang": "java",
            "source": "class Person {\n    private String name;\n    private int age;\n    private double salary;\n\n    Person(String name, int age, double salary) {\n        setName(name);\n        setAge(age);\n        setSalary(salary);\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public void setName(String name) {\n        if (name == null || name.isBlank()) {\n            throw new IllegalArgumentException(\"نام نمی‌تواند خالی باشد\");\n        }\n        this.name = name.trim();\n    }\n\n    public int getAge() {\n        return age;\n    }\n\n    public void setAge(int age) {\n        if (age < 0 || age > 150) {\n            throw new IllegalArgumentException(\"سن نامعتبر: \" + age);\n        }\n        this.age = age;\n    }\n\n    public double getSalary() {\n        return salary;\n    }\n\n    public void setSalary(double salary) {\n        if (salary < 0) {\n            throw new IllegalArgumentException(\"حقوق منفی نیست\");\n        }\n        this.salary = salary;\n    }\n\n    void giveRaise(double percent) {\n        if (percent > 0 && percent <= 100) {\n            salary *= 1 + percent / 100.0;\n        }\n    }\n\n    @Override\n    public String toString() {\n        return name + \" | \" + age + \" | \" + salary;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Person person = new Person(\"  سارا  \", 28, 50000000);\n        System.out.println(person);\n\n        person.giveRaise(15);\n        System.out.println(\"پس از افزایش: \" + person);\n\n        try {\n            person.setAge(-5);\n        } catch (IllegalArgumentException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}"
        },
        "extra": {
            "caption": "کپی دفاعی، کلاس تغییرناپذیر و record",
            "lang": "java",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\nfinal class Team {\n    private final String name;\n    private final List<String> members;\n\n    Team(String name, List<String> members) {\n        this.name = name;\n        this.members = new ArrayList<>(members);\n    }\n\n    String getName() {\n        return name;\n    }\n\n    List<String> getMembers() {\n        return List.copyOf(members);\n    }\n\n    Team addMember(String member) {\n        List<String> copy = new ArrayList<>(members);\n        copy.add(member);\n        return new Team(name, copy);\n    }\n}\n\nrecord Product(String name, double price) {\n    Product {\n        if (price < 0) {\n            throw new IllegalArgumentException(\"قیمت منفی نیست\");\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> input = new ArrayList<>(List.of(\"علی\", \"سارا\"));\n        Team team = new Team(\"Java\", input);\n        input.add(\"هکر\");\n        System.out.println(\"اعضای تیم: \" + team.getMembers());\n\n        Team bigger = team.addMember(\"رضا\");\n        System.out.println(\"تیم قبلی: \" + team.getMembers());\n        System.out.println(\"تیم جدید: \" + bigger.getMembers());\n\n        Product product = new Product(\"کتاب\", 120000);\n        System.out.println(product.name() + \": \" + product.price());\n        System.out.println(\"تغییر محصول؟ \" + product.equals(new Product(\"کتاب\", 120000)));\n    }\n}"
        },
        "tip": "برای کپسوله‌سازی واقعی، عملیات معنادار ارائه دهید نه فقط getter/setter؛ ورودی‌ها را در سازنده و متدها اعتبارسنجی کنید و از اشیای تغییرناپذیر برای داده‌های حساس استفاده کنید."
    },
    {
        "id": "java-packages-api",
        "num": "33",
        "title": "Java Packages / API",
        "group": "Object-Oriented Programming",
        "summary": "بسته (Package) گروهی از کلاس‌ها و رابط‌های مرتبط است که از تداخل نام جلوگیری می‌کند و سطح دسترسی را سازمان‌دهی می‌کند. API جاوا مجموعهٔ کتابخانه‌های استانداردی است که با import در برنامه استفاده می‌شود.",
        "points": [
            "Package با دستور package در اولین خط فایل تعریف می‌شود و باید با ساختار پوشه‌ها مطابقت داشته باشد؛ مثلاً package com.example.app; در مسیر com/example/app قرار می‌گیرد.",
            "نام package معمولاً با دامنهٔ معکوس سازمان شروع می‌شود (com.example، ir.company) و با حروف کوچک نوشته می‌شود تا از نام کلاس‌ها متمایز باشد.",
            "برای استفاده از کلاس‌های packageهای دیگر از import استفاده می‌شود: import java.util.ArrayList; یا import java.util.*;. import java.lang.* به‌طور خودکار انجام می‌شود.",
            "دو کلاس با نام یکسان در دو package متفاوت می‌توانند وجود داشته باشند؛ در صورت نیاز به استفادهٔ هم‌زمان، یکی را با نام کامل (Fully Qualified Name) می‌نویسید: java.sql.Date و java.util.Date.",
            "API استاندارد جاوا شامل بسته‌هایی مانند java.lang، java.util، java.io، java.nio.file، java.time، java.util.function و java.util.stream است؛ مستندات آن‌ها در Javadoc رسمی JDK در دسترس است.",
            "دسترسی به کلاس‌های یک package از بیرون فقط با import یا نام کامل و رعایت access modifier (public) ممکن است؛ کلاس‌ها یا اعضای package-private از package دیگر دیده نمی‌شوند.",
            "import static امکان دسترسی مستقیم به اعضای static را می‌دهد: import static java.lang.Math.*; سپس sqrt(16) بدون Math.؛ استفادهٔ زیاد از آن می‌تواند خوانایی را کم کند.",
            "ساخت package برای پروژه‌های بزرگ: کلاس‌های مرتبط را در یک package قرار دهید، API عمومی را با public مشخص کنید و جزئیات پیاده‌سازی را package-private یا private نگه دارید. javac و java مسیر package را خودکار مدیریت می‌کنند."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نحو",
                "کاربرد"
            ],
            "rows": [
                [
                    "Package",
                    "package com.example.app;",
                    "اولین دستور فایل"
                ],
                [
                    "Import",
                    "import java.util.List;",
                    "استفاده از کلاس بیرونی"
                ],
                [
                    "Wildcard",
                    "import java.util.*;",
                    "همهٔ کلاس‌های یک package"
                ],
                [
                    "نام کامل",
                    "java.time.LocalDate.now()",
                    "رفع تداخل نام"
                ],
                [
                    "java.lang",
                    "خودکار import می‌شود",
                    "String، Math، System"
                ],
                [
                    "import static",
                    "import static java.lang.Math.*;",
                    "فراخوانی مستقیم static"
                ],
                [
                    "API",
                    "کتابخانه‌های استاندارد JDK",
                    "java.util، java.io، java.time"
                ],
                [
                    "سطح دسترسی",
                    "public / package-private",
                    "کنترل دسترسی بین packageها"
                ]
            ]
        },
        "code": {
            "caption": "استفاده از API استاندارد و import",
            "lang": "java",
            "source": "// package com.example.app; // در پروژهٔ واقعی با ساختار پوشه\nimport java.time.LocalDate;\nimport java.time.LocalDateTime;\nimport java.time.format.DateTimeFormatter;\nimport java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>();\n        names.add(\"مریم\");\n        names.add(\"علی\");\n        names.add(\"سارا\");\n        Collections.sort(names);\n        System.out.println(\"نام‌ها: \" + names);\n\n        LocalDate today = LocalDate.now();\n        System.out.println(\"امروز: \" + today);\n\n        LocalDateTime now = LocalDateTime.now();\n        DateTimeFormatter formatter = DateTimeFormatter.ofPattern(\"yyyy-MM-dd HH:mm\");\n        System.out.println(\"زمان: \" + now.format(formatter));\n\n        // نام کامل برای رفع ابهام\n        System.out.println(\"نسخهٔ جاوا: \" + System.getProperty(\"java.version\"));\n    }\n}"
        },
        "extra": {
            "caption": "import static و packageهای استاندارد پرکاربرد",
            "lang": "java",
            "source": "import static java.lang.Math.max;\nimport static java.lang.Math.sqrt;\n\nimport java.util.HashMap;\nimport java.util.Map;\nimport java.util.Optional;\nimport java.util.Set;\n\npublic class Main {\n    static final class Point {\n        final int x;\n        final int y;\n\n        Point(int x, int y) {\n            this.x = x;\n            this.y = y;\n        }\n\n        @Override\n        public String toString() {\n            return \"(\" + x + \", \" + y + \")\";\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"max = \" + max(10, 20));\n        System.out.println(\"sqrt = \" + sqrt(81));\n\n        Map<String, Integer> ages = new HashMap<>();\n        ages.put(\"علی\", 25);\n        ages.put(\"سارا\", 22);\n        System.out.println(\"سن‌ها: \" + ages);\n        System.out.println(\"سن سارا: \" + ages.get(\"سارا\"));\n\n        Set<String> keys = ages.keySet();\n        System.out.println(\"کلیدها: \" + keys);\n\n        Optional<String> maybeName = Optional.of(\"Java\");\n        System.out.println(\"نام: \" + maybeName.orElse(\"نامشخص\"));\n\n        Point point = new Point(3, 4);\n        System.out.println(\"نقطه: \" + point);\n    }\n}"
        },
        "tip": "نام package را با دامنهٔ معکوس و حروف کوچک انتخاب کنید و فقط کلاس‌های لازم را import کنید؛ در پروژه‌های بزرگ از wildcard import زیاد استفاده نکنید تا وابستگی‌ها شفاف بمانند."
    },
    {
        "id": "java-inheritance",
        "num": "34",
        "title": "Java Inheritance",
        "group": "Object-Oriented Programming",
        "summary": "ارث‌بری به یک کلاس (Subclass) اجازه می‌دهد اعضای کلاس دیگر (Superclass) را بازاستفاده کند و رابطهٔ «is-a» را مدل کند. در جاوا ارث‌بری کلاس‌ها با extends انجام می‌شود و هر کلاس فقط یک کلاس پدر مستقیم دارد.",
        "points": [
            "کلاس فرزند با class Dog extends Animal تعریف می‌شود و به فیلدها و متدهای غیرprivate کلاس پدر (public، protected و package-private در همان package) دسترسی دارد.",
            "ارث‌بری رابطهٔ is-a را نشان می‌دهد: Dog یک Animal است. اگر رابطهٔ has-a وجود دارد (ماشین موتور دارد) از ترکیب (Composition) استفاده کنید نه ارث‌بری.",
            "سازنده‌های کلاس پدر به ارث نمی‌رسند؛ در سازندهٔ فرزند باید super(...) صدا زده شود یا سازندهٔ بدون پارامتر پدر به‌طور خودکار اجرا می‌شود. super(...) باید اولین دستور باشد.",
            "متدهای کلاس پدر به ارث می‌رسند و می‌توان آن‌ها را Override کرد؛ فیلدهای private از طریق getter/setter یا متدهای protected قابل دسترسی‌اند.",
            "جاوا از وراثت چندگانهٔ کلاس‌ها پشتیبانی نمی‌کند تا ابهام الماس شکل و پیچیدگی کاهش یابد؛ اما یک کلاس می‌تواند چند interface را پیاده‌سازی کند.",
            "همهٔ کلاس‌ها از Object ارث می‌برند؛ متدهای toString، equals، hashCode و getClass از آن‌ها می‌آیند. متد getClass برای بررسی نوع واقعی شیء در زمان اجرا استفاده می‌شود.",
            "کلاس final قابل ارث‌بری نیست (مثل String) و متد final قابل Override نیست؛ private و static نیز قابلیت Override ندارند.",
            "سلسله‌مراتب عمیق ارث‌بری شکننده است؛ ترکیب را ترجیح دهید و ارث‌بری را برای روابط عمومی و پایدار is-a به کار ببرید تا وابستگی به پیاده‌سازی پدر کم شود."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نحو",
                "نکته"
            ],
            "rows": [
                [
                    "extends",
                    "class Dog extends Animal",
                    "یک پدر مستقیم"
                ],
                [
                    "Superclass",
                    "Animal",
                    "اعضای مشترک"
                ],
                [
                    "Subclass",
                    "Dog",
                    "اعضای اضافه و Override"
                ],
                [
                    "super(...)",
                    "super(name)",
                    "فراخوانی سازندهٔ پدر"
                ],
                [
                    "Override",
                    "@Override void sound()",
                    "بازنویسی رفتار"
                ],
                [
                    "protected",
                    "protected String name",
                    "دسترسی فرزند"
                ],
                [
                    "وراثت چندگانه",
                    "extends A, B",
                    "خطای کامپایل؛ از interface استفاده کنید"
                ],
                [
                    "final class",
                    "final class String",
                    "قابل ارث‌بری نیست"
                ]
            ]
        },
        "code": {
            "caption": "ارث‌بری، سازنده و Override",
            "lang": "java",
            "source": "class Animal {\n    protected String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n\n    void eat() {\n        System.out.println(name + \" غذا می‌خورد.\");\n    }\n\n    void sound() {\n        System.out.println(name + \" صدای نامشخصی می‌دهد.\");\n    }\n}\n\nclass Dog extends Animal {\n    private String breed;\n\n    Dog(String name, String breed) {\n        super(name);\n        this.breed = breed;\n    }\n\n    @Override\n    void sound() {\n        System.out.println(name + \" پارس می‌کند.\");\n    }\n\n    void info() {\n        System.out.println(\"نام: \" + name + \" | نژاد: \" + breed);\n    }\n}\n\nclass Cat extends Animal {\n    Cat(String name) {\n        super(name);\n    }\n\n    @Override\n    void sound() {\n        System.out.println(name + \" میو می‌کند.\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog(\"بلو\", \"جرمن شپرد\");\n        Cat cat = new Cat(\"مسی\");\n\n        dog.info();\n        dog.eat();\n        dog.sound();\n\n        cat.eat();\n        cat.sound();\n\n        System.out.println(\"Dog از Animal است؟ \" + (dog instanceof Animal));\n    }\n}"
        },
        "extra": {
            "caption": "سلسله‌مراتب، متد getClass و محافظت از فیلد private",
            "lang": "java",
            "source": "class Account {\n    private final String owner;\n    protected double balance;\n\n    Account(String owner, double balance) {\n        this.owner = owner;\n        this.balance = balance;\n    }\n\n    String getOwner() {\n        return owner;\n    }\n\n    void deposit(double amount) {\n        balance += amount;\n    }\n\n    void info() {\n        System.out.println(getClass().getSimpleName() + \" | \" + owner + \" | \" + balance);\n    }\n}\n\nclass SavingsAccount extends Account {\n    private final double interestRate;\n\n    SavingsAccount(String owner, double balance, double interestRate) {\n        super(owner, balance);\n        this.interestRate = interestRate;\n    }\n\n    void addInterest() {\n        double interest = balance * interestRate;\n        deposit(interest);\n        System.out.println(\"سود اضافه شد: \" + interest);\n    }\n}\n\nclass PremiumSavings extends SavingsAccount {\n    PremiumSavings(String owner, double balance) {\n        super(owner, balance, 0.20);\n    }\n\n    @Override\n    void info() {\n        System.out.println(\"حساب ویژه:\");\n        super.info();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        SavingsAccount savings = new SavingsAccount(\"سارا\", 1000000, 0.15);\n        savings.addInterest();\n        savings.info();\n\n        PremiumSavings premium = new PremiumSavings(\"علی\", 2000000);\n        premium.addInterest();\n        premium.info();\n\n        Account account = premium;\n        System.out.println(\"نوع واقعی: \" + account.getClass().getName());\n    }\n}"
        },
        "tip": "ارث‌بری را فقط وقتی به کار ببرید که رابطهٔ is-a واقعی و پایدار باشد؛ فیلدهای پدر را private کنید تا فرزندان از طریق رفتار کنترل‌شده به آن‌ها دسترسی داشته باشند و از سلسله‌مراتب‌های عمیق بپرهیزید."
    },
    {
        "id": "java-polymorphism",
        "num": "35",
        "title": "Java Polymorphism",
        "group": "Object-Oriented Programming",
        "summary": "چندریختی یعنی یک ارجاع یا متد می‌تواند در زمان‌های مختلف رفتار متفاوت داشته باشد. جاوا دو شکل اصلی دارد: چندریختی زمان کامپایل (Overloading) و چندریختی زمان اجرا (Overriding با Dynamic Dispatch).",
        "points": [
            "چندریختی زمان کامپایل با Overload متدها رخ می‌دهد؛ کامپایلر بر اساس نوع و تعداد آرگومان‌ها متد مناسب را انتخاب می‌کند.",
            "چندریختی زمان اجرا با Override و ارجاع کلاس پدر به شیء فرزند رخ می‌دهد: Animal animal = new Dog(); animal.sound() رفتار Dog را اجرا می‌کند. این مکانیزم Dynamic Method Dispatch نام دارد.",
            "ارجاع پدر فقط اعضای تعریف‌شده در نوع پدر را می‌بیند؛ برای فراخوانی متد اختصاصی فرزند باید به نوع فرزند Cast کرد یا polymorphic design با متد در کلاس پدر انجام داد.",
            "Downcasting (تبدیل ارجاع پدر به فرزند) باید با instanceof بررسی شود یا از الگوی `if (obj instanceof Dog dog)` استفاده کرد تا ClassCastException رخ ندهد.",
            "کلاس abstract و interface ابزار اصلی چندریختی‌اند: می‌توان آرایه یا لیستی از نوع پدر/interface ساخت و پیاده‌سازی‌های مختلف را در آن قرار داد و یکسان صدا زد.",
            "Override باید همان نام و امضا و نوع بازگشتی سازگار را داشته باشد؛ @Override به کامپایلر می‌گوید متد واقعاً در حال بازنویسی است و خطاهای تایپی را زودتر پیدا می‌کند.",
            "متدهای static، private و final قابل Override نیستند؛ متد static با ارجاع پدر/فرزند بر اساس نوع متغیر (نه نوع شیء) انتخاب می‌شود و به همین دلیل چندریختی پویا ندارد.",
            "مزیت چندریختی: افزودن نوع جدید بدون تغییر کد مصرف‌کننده، کاهش شرط‌های if/switch بر اساس نوع و کد بازتر (Open/Closed)."
        ],
        "table": {
            "headers": [
                "نوع چندریختی",
                "زمان تصمیم",
                "ابزار",
                "مثال"
            ],
            "rows": [
                [
                    "Compile-time",
                    "کامپایل",
                    "Overloading",
                    "add(int, int) / add(double, double)"
                ],
                [
                    "Runtime",
                    "اجرا",
                    "Overriding + Upcasting",
                    "Animal a = new Dog(); a.sound();"
                ],
                [
                    "Upcasting",
                    "خودکار",
                    "پدر = فرزند",
                    "Animal a = new Dog();"
                ],
                [
                    "Downcasting",
                    "صریح",
                    "با instanceof",
                    "if (a instanceof Dog d)"
                ],
                [
                    "Dynamic Dispatch",
                    "بر اساس شیء واقعی",
                    "متد نمونه",
                    "shape.area()"
                ],
                [
                    "static method",
                    "بر اساس نوع ارجاع",
                    "قابل Override نیست",
                    "Animal.info()"
                ],
                [
                    "abstract",
                    "اجرا",
                    "پیاده‌سازی در فرزند",
                    "Shape.area()"
                ],
                [
                    "interface",
                    "اجرا",
                    "پیاده‌سازی چندگانه",
                    "List / ArrayList"
                ]
            ]
        },
        "code": {
            "caption": "چندریختی زمان اجرا با ارجاع پدر",
            "lang": "java",
            "source": "class Animal {\n    String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n\n    void sound() {\n        System.out.println(name + \" صدای عمومی\");\n    }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name);\n    }\n\n    @Override\n    void sound() {\n        System.out.println(name + \" پارس می‌کند\");\n    }\n\n    void fetch() {\n        System.out.println(name + \" توپ را می‌آورد\");\n    }\n}\n\nclass Cat extends Animal {\n    Cat(String name) {\n        super(name);\n    }\n\n    @Override\n    void sound() {\n        System.out.println(name + \" میو می‌کند\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal[] animals = {\n            new Dog(\"بلو\"),\n            new Cat(\"مسی\"),\n            new Animal(\"موجود\")\n        };\n\n        for (Animal animal : animals) {\n            animal.sound();\n        }\n\n        Animal first = animals[0];\n        if (first instanceof Dog dog) {\n            dog.fetch();\n        }\n    }\n}"
        },
        "extra": {
            "caption": "Override در سلسله‌مراتب و محاسبهٔ حقوق چندریخت",
            "lang": "java",
            "source": "abstract class Employee {\n    protected String name;\n    protected double baseSalary;\n\n    Employee(String name, double baseSalary) {\n        this.name = name;\n        this.baseSalary = baseSalary;\n    }\n\n    abstract double calculateSalary();\n\n    void printPayslip() {\n        System.out.printf(\"%s | حقوق: %,.0f%n\", name, calculateSalary());\n    }\n}\n\nclass FullTimeEmployee extends Employee {\n    FullTimeEmployee(String name, double baseSalary) {\n        super(name, baseSalary);\n    }\n\n    @Override\n    double calculateSalary() {\n        return baseSalary;\n    }\n}\n\nclass ContractEmployee extends Employee {\n    private final int hours;\n    private final double hourlyRate;\n\n    ContractEmployee(String name, int hours, double hourlyRate) {\n        super(name, 0);\n        this.hours = hours;\n        this.hourlyRate = hourlyRate;\n    }\n\n    @Override\n    double calculateSalary() {\n        return hours * hourlyRate;\n    }\n}\n\nclass Manager extends FullTimeEmployee {\n    private final double bonus;\n\n    Manager(String name, double baseSalary, double bonus) {\n        super(name, baseSalary);\n        this.bonus = bonus;\n    }\n\n    @Override\n    double calculateSalary() {\n        return super.calculateSalary() + bonus;\n    }\n}\n\npublic class Main {\n    static void printAll(Employee[] employees) {\n        for (Employee employee : employees) {\n            employee.printPayslip();\n        }\n    }\n\n    public static void main(String[] args) {\n        Employee[] employees = {\n            new FullTimeEmployee(\"سارا\", 50_000_000),\n            new ContractEmployee(\"علی\", 120, 500_000),\n            new Manager(\"مریم\", 70_000_000, 15_000_000)\n        };\n        printAll(employees);\n    }\n}"
        },
        "tip": "به‌جای بررسی نوع با if/switch، رفتار متفاوت را در متدهای Override شده قرار دهید و با ارجاع پدر یا interface کار کنید؛ در Downcast همیشه instanceof را بررسی کنید."
    },
    {
        "id": "java-super-keyword",
        "num": "36",
        "title": "Java super Keyword",
        "group": "Object-Oriented Programming",
        "summary": "کلمهٔ کلیدی super به بخش پدر در سلسله‌مراتب ارث‌بری اشاره می‌کند. با super می‌توان سازندهٔ پدر، فیلدها و متدهای پدر را صدا زد، به‌ویژه وقتی فرزند آن‌ها را Override کرده یا نام‌ها هم‌نام هستند.",
        "points": [
            "super(...) سازندهٔ کلاس پدر را صدا می‌زند و باید اولین دستور سازندهٔ فرزند باشد؛ اگر ننویسید، کامپایلر super() بدون آرگومان را اضافه می‌کند و اگر چنین سازنده‌ای در پدر نباشد خطا می‌دهد.",
            "super.method(...) متد پدر را حتی وقتی فرزند آن را Override کرده صدا می‌زند؛ برای توسعهٔ رفتار پدر (نه جایگزینی کامل) مفید است.",
            "super.field به فیلد پدر اشاره می‌کند وقتی فیلد هم‌نامی در فرزند وجود دارد؛ فیلد پدر مستقل از فیلد فرزند است و با super و this جداگانه دسترسی می‌یابند.",
            "در جاوا super یک ارجاع به شیء پدر نیست که بتوان آن را به متغیر داد یا برگرداند؛ فقط برای دسترسی به اعضای پدر استفاده می‌شود.",
            "در متدهای static نمی‌توان از super استفاده کرد، چون متد static به شیء و سلسله‌مراتب نمونه وابسته نیست.",
            "سازندهٔ فرزند می‌تواند از super(...) یا this(...) استفاده کند، اما نه هر دو در یک سازنده؛ چون هر دو باید اولین دستور باشند.",
            "در کلاس داخلی (Inner Class) اگر بخواهیم متد نمونهٔ کلاس پدر بیرونی را صدا بزنیم می‌توان از Outer.super.method() استفاده کرد؛ برای کلاس جاری super.method() کار می‌کند.",
            "استفادهٔ درست از super وابستگی فرزند به پدر را نشان می‌دهد؛ اگر فرزند مجبور است جزئیات زیادی از پدر را با super دستکاری کند، شاید طراحی ارث‌بری یا ترکیب نیاز به بازبینی دارد."
        ],
        "table": {
            "headers": [
                "کاربرد",
                "نحو",
                "توضیح"
            ],
            "rows": [
                [
                    "سازندهٔ پدر",
                    "super(name, age);",
                    "اولین دستور سازندهٔ فرزند"
                ],
                [
                    "متد پدر",
                    "super.sound();",
                    "اجرای نسخهٔ پدر"
                ],
                [
                    "فیلد پدر",
                    "super.name",
                    "دسترسی به فیلد هم‌نام پدر"
                ],
                [
                    "محدودیت",
                    "static + super",
                    "خطای کامپایل"
                ],
                [
                    "هم‌زمان",
                    "super(...) و this(...)",
                    "در یک سازنده مجاز نیست"
                ],
                [
                    "زنجیرهٔ سازنده",
                    "super() خودکار",
                    "اگر سازندهٔ پدر بدون پارامتر باشد"
                ],
                [
                    "کلاس داخلی",
                    "Outer.super.method()",
                    "فراخوانی متد پدر کلاس بیرونی"
                ],
                [
                    "super != this",
                    "super برای پدر، this برای جاری",
                    "دو نقش متفاوت"
                ]
            ]
        },
        "code": {
            "caption": "super برای سازنده، متد و فیلد پدر",
            "lang": "java",
            "source": "class Vehicle {\n    String name;\n    int speed;\n\n    Vehicle(String name, int speed) {\n        this.name = name;\n        this.speed = speed;\n    }\n\n    void move() {\n        System.out.println(name + \" با سرعت \" + speed + \" حرکت می‌کند.\");\n    }\n\n    void describe() {\n        System.out.println(\"وسیله نقلیه: \" + name);\n    }\n}\n\nclass Car extends Vehicle {\n    String name;\n    int doors;\n\n    Car(String name, int speed, int doors) {\n        super(name, speed);\n        this.name = \"ماشین \" + name;\n        this.doors = doors;\n    }\n\n    @Override\n    void move() {\n        super.move();\n        System.out.println(\"ماشین با \" + doors + \" درب\");\n    }\n\n    @Override\n    void describe() {\n        super.describe();\n        System.out.println(\"نام فرزند: \" + name + \" | نام پدر: \" + super.name);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Car car = new Car(\"پژو\", 120, 4);\n        car.move();\n        car.describe();\n\n        Vehicle vehicle = new Vehicle(\"دوچرخه\", 20);\n        vehicle.move();\n    }\n}"
        },
        "extra": {
            "caption": "زنجیرهٔ سازنده‌ها و توسعهٔ متد پدر",
            "lang": "java",
            "source": "class Shape {\n    protected final String color;\n\n    Shape() {\n        this(\"سفید\");\n    }\n\n    Shape(String color) {\n        this.color = color;\n    }\n\n    double area() {\n        return 0;\n    }\n\n    @Override\n    public String toString() {\n        return getClass().getSimpleName() + \"(\" + color + \", area=\" + area() + \")\";\n    }\n}\n\nclass Rectangle extends Shape {\n    protected final double width;\n    protected final double height;\n\n    Rectangle(String color, double width, double height) {\n        super(color);\n        this.width = width;\n        this.height = height;\n    }\n\n    Rectangle(double width, double height) {\n        this(\"سفید\", width, height);\n    }\n\n    @Override\n    double area() {\n        return width * height;\n    }\n\n    @Override\n    public String toString() {\n        return super.toString() + \" [width=\" + width + \", height=\" + height + \"]\";\n    }\n}\n\nclass Square extends Rectangle {\n    Square(String color, double side) {\n        super(color, side, side);\n    }\n\n    @Override\n    public String toString() {\n        return \"مربع -> \" + super.toString();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Rectangle rectangle = new Rectangle(\"آبی\", 4, 5);\n        Rectangle defaultRectangle = new Rectangle(3, 3);\n        Square square = new Square(\"قرمز\", 6);\n\n        System.out.println(rectangle);\n        System.out.println(defaultRectangle);\n        System.out.println(square);\n    }\n}"
        },
        "tip": "super(...) را برای مقداردهی صحیح پدر در سازنده فرزند به کار ببرید و super.method() را وقتی می‌خواهید رفتار پدر را حفظ و توسعه دهید؛ اگر فرزند به جزئیات زیادی از پدر وابسته است، ترکیب را بررسی کنید."
    },
    {
        "id": "java-inner-classes",
        "num": "37",
        "title": "Java Inner Classes",
        "group": "Object-Oriented Programming",
        "summary": "کلاس داخلی کلاسی است که داخل کلاس دیگر تعریف می‌شود و می‌تواند به اعضای بیرونی دسترسی داشته باشد. جاوا چهار نوع دارد: داخلی نمونه‌ای، static nested، local و anonymous؛ در این درس سه نوع اول را با مثال می‌بینیم.",
        "points": [
            "Inner Class (غیرstatic): به نمونهٔ کلاس بیرونی وابسته است و با `outer.new Inner()` ساخته می‌شود؛ به فیلدها و متدهای private کلاس بیرونی دسترسی دارد.",
            "Static Nested Class: با static تعریف می‌شود و به نمونهٔ کلاس بیرونی وابسته نیست؛ با `Outer.Inner` ساخته می‌شود و فقط به اعضای static کلاس بیرونی دسترسی مستقیم دارد.",
            "Local Class: کلاسی است که داخل یک متد یا بلوک تعریف می‌شود و فقط تا پایان همان بلوک قابل استفاده است؛ می‌تواند متغیرهای محلی effectively final را ببیند.",
            "Anonymous Class: پیاده‌سازی درجا بدون نام برای یک interface یا کلاس abstract است؛ در درس Java Anonymous به‌طور جداگانه بررسی می‌شود.",
            "برای دسترسی به نمونهٔ کلاس بیرونی از Outer.this استفاده می‌شود؛ اگر نام فیلد داخلی و بیرونی یکی باشد Outer.this.field فیلد بیرونی را می‌دهد.",
            "کلاس‌های داخلی می‌توانند private، public، protected یا package-private باشند و به فیلدهای private بیرونی دسترسی دارند؛ همین باعث می‌شود ابزار مناسبی برای کپسوله‌سازی وابستگی‌های تنگاتنگ باشند.",
            "نکتهٔ عملکردی: کلاس داخلی غیرstatic ارجاع پنهانی به نمونهٔ بیرونی نگه می‌دارد؛ اگر به آن نیاز ندارید static nested را انتخاب کنید تا ساده‌تر و کم‌هزینه‌تر باشد.",
            "کاربردها: پیاده‌سازی Iterator یا Node در ساختار داده، Builder، کلاس‌های کمکی مربوط به یک کلاس، تعریف Listener و پردازش‌های محلی در متد."
        ],
        "table": {
            "headers": [
                "نوع",
                "نحو",
                "دسترسی به بیرونی",
                "ساخت"
            ],
            "rows": [
                [
                    "Inner",
                    "class Inner {}",
                    "همهٔ اعضای بیرونی",
                    "outer.new Inner()"
                ],
                [
                    "Static Nested",
                    "static class Nested {}",
                    "فقط static بیرونی",
                    "Outer.Nested()"
                ],
                [
                    "Local",
                    "داخل متد class Local {}",
                    "متغیرهای effectively final",
                    "داخل همان متد"
                ],
                [
                    "Anonymous",
                    "new Interface() { ... }",
                    "محدودهٔ تعریف",
                    "درجا با new"
                ],
                [
                    "Outer.this",
                    "Outer.this.field",
                    "ارجاع به نمونهٔ بیرونی",
                    "داخل inner"
                ],
                [
                    "private inner",
                    "private class Node",
                    "پنهان از بیرون",
                    "در کلاس بیرونی"
                ],
                [
                    "دسترسی به private",
                    "inner به فیلد private بیرونی",
                    "بله",
                    "در کد یکسان"
                ],
                [
                    "انتخاب طراحی",
                    "نیاز نداشتن به نمونهٔ بیرونی",
                    "static nested",
                    "ساده‌تر"
                ]
            ]
        },
        "code": {
            "caption": "کلاس داخلی نمونه‌ای و static nested",
            "lang": "java",
            "source": "public class Main {\n    private String secret = \"کد مخفی\";\n\n    class Inner {\n        void showSecret() {\n            System.out.println(\"دسترسی به بیرونی: \" + secret);\n        }\n    }\n\n    static class Nested {\n        void info() {\n            System.out.println(\"کلاس static nested بدون نیاز به نمونهٔ بیرونی\");\n        }\n    }\n\n    public static void main(String[] args) {\n        Main outer = new Main();\n        Main.Inner inner = outer.new Inner();\n        inner.showSecret();\n\n        Main.Nested nested = new Main.Nested();\n        nested.info();\n    }\n}"
        },
        "extra": {
            "caption": "کلاس محلی، Outer.this و ساختار Node در LinkedList",
            "lang": "java",
            "source": "class LinkedList {\n    private Node head;\n    private int size;\n\n    private class Node {\n        int value;\n        Node next;\n\n        Node(int value) {\n            this.value = value;\n        }\n    }\n\n    void add(int value) {\n        Node newNode = new Node(value);\n        if (head == null) {\n            head = newNode;\n        } else {\n            Node current = head;\n            while (current.next != null) {\n                current = current.next;\n            }\n            current.next = newNode;\n        }\n        size++;\n    }\n\n    void printAll() {\n        Node current = head;\n        while (current != null) {\n            System.out.print(current.value + \" -> \");\n            current = current.next;\n        }\n        System.out.println(\"null (size=\" + size + \")\");\n    }\n}\n\npublic class Main {\n    private String label = \"بیرونی\";\n\n    void run() {\n        class Local {\n            void show() {\n                System.out.println(\"کلاس محلی: \" + label);\n            }\n        }\n        new Local().show();\n    }\n\n    class Inner {\n        String label = \"داخلی\";\n\n        void showBoth() {\n            System.out.println(\"داخلی: \" + label);\n            System.out.println(\"بیرونی: \" + Main.this.label);\n        }\n    }\n\n    public static void main(String[] args) {\n        LinkedList list = new LinkedList();\n        list.add(10);\n        list.add(20);\n        list.add(30);\n        list.printAll();\n\n        Main main = new Main();\n        main.run();\n        Main.Inner inner = main.new Inner();\n        inner.showBoth();\n    }\n}"
        },
        "tip": "اگر کلاس داخلی به فیلد نمونهٔ بیرونی نیاز ندارد آن را static nested تعریف کنید؛ کلاس داخلی خصوصی برای ساختارهای داده و Builder مفید است و از کلاس‌های داخلی عمومی غیرضروری پرهیز کنید."
    },
    {
        "id": "java-abstraction",
        "num": "38",
        "title": "Java Abstraction",
        "group": "Object-Oriented Programming",
        "summary": "انتزاع یعنی تمرکز بر «چه کاری» و پنهان‌کردن «چگونه انجام دادن». در جاوا با کلاس abstract و متدهای abstract قرارداد مشترک تعریف می‌شود و زیرکلاس‌ها پیاده‌سازی جزئیات را ارائه می‌دهند.",
        "points": [
            "کلاس abstract با کلمهٔ abstract تعریف می‌شود و قابل نمونه‌سازی مستقیم نیست؛ می‌توان از آن به‌عنوان نوع پایه استفاده کرد و شیء زیرکلاس‌ها را در ارجاع آن نگه داشت.",
            "متد abstract امضای بدون بدنه دارد: abstract double area();. هر زیرکلاس concrete باید همهٔ متدهای abstract را پیاده‌سازی کند مگر خودش abstract باشد.",
            "کلاس abstract می‌تواند فیلد، سازنده، متد concrete (با بدنه) و متد abstract داشته باشد؛ سازندهٔ آن با super(...) از سازندهٔ زیرکلاس اجرا می‌شود.",
            "اگر کلاسی حداقل یک متد abstract داشته باشد باید خودش abstract باشد؛ اما کلاس abstract می‌تواند هیچ متد abstractی نداشته باشد (برای جلوگیری از نمونه‌سازی).",
            "تفاوت با interface: کلاس abstract می‌تواند وضعیت (فیلد نمونه) و سازنده و متدهای concrete داشته باشد و یک کلاس فقط از یک کلاس abstract ارث می‌برد؛ interface برای قرارداد چندگانه بهتر است.",
            "الگوی Template Method: در کلاس abstract یک متد عمومی الگوریتم کلی را اجرا می‌کند و مراحل متغیر را به متدهای abstract می‌سپارد؛ این کار منطق مشترک را یک‌جا نگه می‌دارد.",
            "انتزاع به کاهش وابستگی کمک می‌کند: کد مصرف‌کننده به نوع انتزاعی وابسته می‌شود نه پیاده‌سازی مشخص، بنابراین افزودن پیاده‌سازی جدید آسان است.",
            "انتزاع را بیش از حد انجام ندهید؛ اگر فقط یک پیاده‌سازی دارید و قرارداد مشترکی وجود ندارد، شاید کلاس concrete ساده‌تر باشد. کلاس‌های abstract را وقتی به کار ببرید که سلسله‌مراتب و رفتار مشترک دارید."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نحو",
                "توضیح"
            ],
            "rows": [
                [
                    "کلاس abstract",
                    "abstract class Shape",
                    "قابل new نیست"
                ],
                [
                    "متد abstract",
                    "abstract double area();",
                    "بدون بدنه"
                ],
                [
                    "متد concrete",
                    "void print() { ... }",
                    "پیاده‌سازی مشترک"
                ],
                [
                    "زیرکلاس concrete",
                    "class Circle extends Shape",
                    "پیاده‌سازی همهٔ abstractها"
                ],
                [
                    "سازنده",
                    "Shape(String color)",
                    "از طریق super صدا زده می‌شود"
                ],
                [
                    "Template Method",
                    "final void process()",
                    "الگوریتم کلی و مراحل انتزاعی"
                ],
                [
                    "محدودیت",
                    "کلاس فقط یک پدر کلاسی",
                    "برای چند قرارداد از interface"
                ],
                [
                    "بدون متد abstract",
                    "abstract class Base {}",
                    "جلوگیری از نمونه‌سازی"
                ]
            ]
        },
        "code": {
            "caption": "کلاس abstract و پیاده‌سازی در زیرکلاس‌ها",
            "lang": "java",
            "source": "abstract class Shape {\n    protected String color;\n\n    Shape(String color) {\n        this.color = color;\n    }\n\n    abstract double area();\n\n    abstract double perimeter();\n\n    void describe() {\n        System.out.printf(\"%s %s | مساحت: %.2f | محیط: %.2f%n\",\n                color, getClass().getSimpleName(), area(), perimeter());\n    }\n}\n\nclass Circle extends Shape {\n    private final double radius;\n\n    Circle(String color, double radius) {\n        super(color);\n        this.radius = radius;\n    }\n\n    @Override\n    double area() {\n        return Math.PI * radius * radius;\n    }\n\n    @Override\n    double perimeter() {\n        return 2 * Math.PI * radius;\n    }\n}\n\nclass Rectangle extends Shape {\n    private final double width;\n    private final double height;\n\n    Rectangle(String color, double width, double height) {\n        super(color);\n        this.width = width;\n        this.height = height;\n    }\n\n    @Override\n    double area() {\n        return width * height;\n    }\n\n    @Override\n    double perimeter() {\n        return 2 * (width + height);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape[] shapes = {\n            new Circle(\"قرمز\", 3),\n            new Rectangle(\"آبی\", 4, 5)\n        };\n\n        for (Shape shape : shapes) {\n            shape.describe();\n        }\n\n        // new Shape(\"سفید\"); // خطای کامپایل: abstract است\n    }\n}"
        },
        "extra": {
            "caption": "Template Method و کلاس abstract با وضعیت مشترک",
            "lang": "java",
            "source": "abstract class Report {\n    protected final String title;\n\n    Report(String title) {\n        this.title = title;\n    }\n\n    final void generate() {\n        printHeader();\n        printBody();\n        printFooter();\n    }\n\n    void printHeader() {\n        System.out.println(\"=== \" + title + \" ===\");\n    }\n\n    abstract void printBody();\n\n    void printFooter() {\n        System.out.println(\"--- پایان گزارش ---\");\n    }\n}\n\nclass SalesReport extends Report {\n    private final double[] monthlySales;\n\n    SalesReport(String title, double[] monthlySales) {\n        super(title);\n        this.monthlySales = monthlySales;\n    }\n\n    @Override\n    void printBody() {\n        double total = 0;\n        for (double sale : monthlySales) {\n            total += sale;\n            System.out.printf(\"فروش: %,.0f%n\", sale);\n        }\n        System.out.printf(\"جمع: %,.0f%n\", total);\n    }\n}\n\nclass InventoryReport extends Report {\n    private final int items;\n\n    InventoryReport(String title, int items) {\n        super(title);\n        this.items = items;\n    }\n\n    @Override\n    void printBody() {\n        System.out.println(\"تعداد اقلام موجود: \" + items);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Report[] reports = {\n            new SalesReport(\"گزارش فروش\", new double[]{100000, 250000, 180000}),\n            new InventoryReport(\"گزارش انبار\", 42)\n        };\n\n        for (Report report : reports) {\n            report.generate();\n            System.out.println();\n        }\n    }\n}"
        },
        "tip": "کلاس abstract را وقتی به کار ببرید که رفتار مشترک و وضعیت مشترک دارید؛ متدهای abstract را حداقل و معنادار نگه دارید و اگر فقط قرارداد بدون وضعیت می‌خواهید interface را انتخاب کنید."
    },
    {
        "id": "java-interface",
        "num": "39",
        "title": "Java Interface",
        "group": "Object-Oriented Programming",
        "summary": "رابط (Interface) قراردادی است که کلاس‌ها با implements پیاده‌سازی می‌کنند. interface از ارث‌بری چندگانهٔ قراردادها پشتیبانی می‌کند، متدهای default و static دارد و پایهٔ چندریختی و طراحی ماژولار است.",
        "points": [
            "interface با کلمهٔ interface تعریف می‌شود و کلاس با implements آن را پیاده‌سازی می‌کند؛ یک کلاس می‌تواند چند interface را هم‌زمان implements کند.",
            "متدهای interface به‌طور پیش‌فرض public abstract هستند؛ فیلدهای آن public static final هستند و باید مقداردهی اولیه شوند.",
            "از Java 8 متدهای default (با بدنه) و static در interface مجاز شدند؛ default برای افزودن رفتار بدون شکستن پیاده‌سازی‌های موجود و static برای توابع کمکی استفاده می‌شود.",
            "از Java 9 متدهای private و private static در interface مجازند تا کد مشترک متدهای default و static بدون افشا به بیرون بازاستفاده شود.",
            "interface نمی‌تواند سازنده یا فیلد نمونه (Instance Field) داشته باشد و نمی‌توان از آن نمونه ساخت؛ اما می‌توان متغیر ارجاعی از نوع interface ساخت و شیء کلاس پیاده‌ساز را در آن گذاشت.",
            "اگر دو interface متد default هم‌نام داشته باشند و کلاس هر دو را پیاده‌سازی کند، کلاس باید Override کند و می‌تواند با InterfaceName.super.method() نسخهٔ موردنظر را صدا بزند.",
            "interfaceهای تابعی (Functional Interface) دقیقاً یک متد abstract دارند و می‌توانند با Lambda پیاده‌سازی شوند؛ @FunctionalInterface این قصد را به کامپایلر نشان می‌دهد (مثل Runnable، Comparator، Predicate).",
            "interface برای تعریف قابلیت‌ها و نقش‌ها (Comparable، Runnable، List) عالی است؛ برای سلسله‌مراتب با وضعیت مشترک کلاس abstract مناسب‌تر است."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نحو",
                "نکته"
            ],
            "rows": [
                [
                    "تعریف",
                    "interface Flyable { ... }",
                    "قرارداد"
                ],
                [
                    "پیاده‌سازی",
                    "class Bird implements Flyable",
                    "می‌تواند چندتا باشد"
                ],
                [
                    "متد abstract",
                    "void fly();",
                    "public abstract ضمنی"
                ],
                [
                    "default method",
                    "default void info() {}",
                    "از Java 8"
                ],
                [
                    "static method",
                    "static boolean canFly() {}",
                    "با Interface.method()"
                ],
                [
                    "private method",
                    "private void helper() {}",
                    "از Java 9"
                ],
                [
                    "فیلد",
                    "int MAX = 10;",
                    "public static final"
                ],
                [
                    "Functional Interface",
                    "@FunctionalInterface",
                    "یک متد abstract، مناسب Lambda"
                ]
            ]
        },
        "code": {
            "caption": "تعریف interface، چند پیاده‌سازی و default method",
            "lang": "java",
            "source": "interface Shape {\n    double area();\n\n    default void describe() {\n        System.out.printf(\"%s با مساحت %.2f%n\", getClass().getSimpleName(), area());\n    }\n}\n\ninterface Printable {\n    void print();\n}\n\nclass Circle implements Shape, Printable {\n    private final double radius;\n\n    Circle(double radius) {\n        this.radius = radius;\n    }\n\n    @Override\n    public double area() {\n        return Math.PI * radius * radius;\n    }\n\n    @Override\n    public void print() {\n        System.out.println(\"چاپ دایره با شعاع \" + radius);\n    }\n}\n\nclass Square implements Shape, Printable {\n    private final double side;\n\n    Square(double side) {\n        this.side = side;\n    }\n\n    @Override\n    public double area() {\n        return side * side;\n    }\n\n    @Override\n    public void print() {\n        System.out.println(\"چاپ مربع با ضلع \" + side);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape[] shapes = {new Circle(2), new Square(4)};\n        for (Shape shape : shapes) {\n            shape.describe();\n        }\n\n        Printable printer = new Circle(3);\n        printer.print();\n\n        System.out.println(\"Shape یک interface است؟ \" + Shape.class.isInterface());\n    }\n}"
        },
        "extra": {
            "caption": "default conflict، Functional Interface و متد private",
            "lang": "java",
            "source": "interface Logger {\n    default void log(String message) {\n        System.out.println(prefix() + message);\n    }\n\n    private String prefix() {\n        return \"[APP] \";\n    }\n\n    static Logger console() {\n        return new Logger() {};\n    }\n}\n\ninterface Auditable {\n    default void log(String message) {\n        System.out.println(\"[AUDIT] \" + message);\n    }\n}\n\nclass Service implements Logger, Auditable {\n    @Override\n    public void log(String message) {\n        Logger.super.log(message);\n        Auditable.super.log(message);\n    }\n}\n\n@FunctionalInterface\ninterface Calculator {\n    int apply(int a, int b);\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.console();\n        logger.log(\"سلام\");\n        logger.log(\"شروع سرویس\");\n\n        Service service = new Service();\n        service.log(\"ذخیره شد\");\n\n        Calculator add = (a, b) -> a + b;\n        Calculator multiply = (a, b) -> a * b;\n        System.out.println(\"جمع: \" + add.apply(3, 4));\n        System.out.println(\"ضرب: \" + multiply.apply(3, 4));\n    }\n}"
        },
        "tip": "interface را برای قابلیت‌ها و قراردادهایی که چند کلاس مستقل می‌توانند پیاده‌سازی کنند به کار ببرید؛ متدهای default را کم و هدفمند نگه دارید و برای سلسله‌مراتب دارای وضعیت مشترک از کلاس abstract استفاده کنید."
    },
    {
        "id": "java-anonymous",
        "num": "40",
        "title": "Java Anonymous",
        "group": "Object-Oriented Programming",
        "summary": "کلاس بی‌نام (Anonymous Class) پیاده‌سازی درجای یک interface یا کلاس abstract است که هم‌زمان با new تعریف و نمونه‌سازی می‌شود. این الگو برای پیاده‌سازی‌های کوتاه یک‌بارمصرف و جایگزین ساده‌تر با Lambda مفید است.",
        "points": [
            "نحو anonymous class: `InterfaceName obj = new InterfaceName() { ... };` یا `new AbstractClass(args) { ... };`. کلاس نامی ندارد و فقط یک نمونه از آن ساخته می‌شود.",
            "anonymous class می‌تواند متدهای interface/کلاس abstract را پیاده‌سازی کند و می‌تواند متدها و فیلدهای اضافهٔ خودش را هم داشته باشد، اما از بیرون فقط اعضای نوع مرجع قابل دسترسی‌اند.",
            "anonymous class به متغیرهای محلی متد شامل‌کننده فقط اگر effectively final باشند دسترسی دارد (یعنی پس از مقداردهی اولیه تغییر نکرده باشند).",
            "anonymous class در سازندهٔ خود (بلوک مقداردهی) می‌تواند از متغیرهای بیرونی استفاده کند؛ این بلوک شبیه سازنده عمل می‌کند.",
            "از Java 8 برای interfaceهای تابعی، Lambda کوتاه‌تر و خواناتر است؛ anonymous class وقتی لازم است که بخواهیم چند متد را Override کنیم، وضعیت محلی نگه داریم یا از کلاس abstract با چند متد ارث ببریم.",
            "anonymous class نمی‌تواند constructor تعریف کند (نامی ندارد) و نمی‌تواند static member غیرثابت داشته باشد؛ همچنین نمی‌تواند abstract باشد چون همان‌جا نمونه‌سازی می‌شود.",
            "کاربردهای رایج: Listenerها، Comparatorهای سفارشی، Runnableهای دارای وضعیت، پیاده‌سازی‌های محلی رابط‌ها و تست‌های ساده.",
            "در کد مدرن، اگر anonymous class فقط یک متد را پیاده‌سازی می‌کند و به وضعیت نیاز ندارد، آن را با Lambda جایگزین کنید؛ اگر منطق طولانی است، یک کلاس نام‌دار یا record جداگانه خواناتر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "نکته",
                "نمونه"
            ],
            "rows": [
                [
                    "نحو",
                    "new Interface() { ... }",
                    "پیاده‌سازی درجا"
                ],
                [
                    "کلاس abstract",
                    "new AbstractClass(args) { ... }",
                    "پیاده‌سازی متدهای abstract"
                ],
                [
                    "دسترسی محلی",
                    "فقط effectively final",
                    "final int x = 10;"
                ],
                [
                    "چند متد",
                    "می‌توان چند متد را Override کرد",
                    "مناسب Listener"
                ],
                [
                    "سازنده",
                    "ندارد",
                    "بلوک مقداردهی دارد"
                ],
                [
                    "Lambda",
                    "برای Functional Interface",
                    "کوتاه‌تر از anonymous"
                ],
                [
                    "Comparator",
                    "new Comparator<T>() { ... }",
                    "یا Comparator.comparing(...)"
                ],
                [
                    "محدودیت",
                    "فقط یک نمونه",
                    "قابل استفادهٔ مجدد نیست"
                ]
            ]
        },
        "code": {
            "caption": "anonymous class برای interface و کلاس abstract",
            "lang": "java",
            "source": "interface Greeting {\n    void sayHello(String name);\n}\n\nabstract class Animal {\n    abstract void sound();\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Greeting greeting = new Greeting() {\n            @Override\n            public void sayHello(String name) {\n                System.out.println(\"سلام \" + name + \" از anonymous class\");\n            }\n        };\n        greeting.sayHello(\"سارا\");\n\n        Animal dog = new Animal() {\n            @Override\n            void sound() {\n                System.out.println(\"پارس!\");\n            }\n        };\n        dog.sound();\n\n        // مقایسه با Lambda برای Functional Interface\n        Greeting lambdaGreeting = name -> System.out.println(\"سلام \" + name + \" از Lambda\");\n        lambdaGreeting.sayHello(\"علی\");\n    }\n}"
        },
        "extra": {
            "caption": "Comparator، Runnable و دسترسی به متغیر effectively final",
            "lang": "java",
            "source": "import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(List.of(\"مریم\", \"علی\", \"سارا\", \"رضا\"));\n\n        names.sort(new Comparator<String>() {\n            @Override\n            public int compare(String a, String b) {\n                return a.compareTo(b);\n            }\n        });\n        System.out.println(\"مرتب‌شده: \" + names);\n\n        int counter = 0;\n        final int limit = 3;\n\n        Runnable task = new Runnable() {\n            private int localCount = 0;\n\n            @Override\n            public void run() {\n                for (int i = 0; i < limit; i++) {\n                    localCount++;\n                    System.out.println(\"اجرای \" + localCount + \" از تسک\");\n                }\n            }\n        };\n        task.run();\n        System.out.println(\"counter بیرونی تغییر نکرد: \" + counter);\n\n        Greeting greeting = new Greeting() {\n            @Override\n            public void sayHello(String name) {\n                System.out.println(\"خوش آمدی \" + name);\n            }\n        };\n        greeting.sayHello(\"دانشجو\");\n    }\n\n    interface Greeting {\n        void sayHello(String name);\n    }\n}"
        },
        "tip": "برای پیاده‌سازی‌های کوتاه یک‌بارمصرف از anonymous class استفاده کنید و در رابط‌های تابعی Lambda را ترجیح دهید؛ اگر anonymous class بزرگ یا چندبار استفاده می‌شود آن را به کلاس نام‌دار منتقل کنید."
    },
    {
        "id": "java-oop-visuals",
        "num": "41",
        "title": "Java OOP Visuals",
        "group": "Object-Oriented Programming",
        "summary": "تصویری‌کردن مفاهیم شی‌گرا به درک روابط کلاس‌ها، جهت وابستگی‌ها و جریان اجرای متدها کمک می‌کند. این درس با نمودارهای متنی و مدل‌های UML، کپسوله‌سازی، ارث‌بری، ترکیب و چندریختی را مرور می‌کند.",
        "points": [
            "نمودار کلاس UML: هر کلاس در یک جعبه با سه بخش نام، فیلدها و متدها نمایش داده می‌شود؛ علامت + عمومی، - خصوصی، # محافظت‌شده و ~ package-private است.",
            "رابطهٔ ارث‌بری با پیکان مثلثی توخالی از فرزند به پدر نشان داده می‌شود (Dog ─▷ Animal)؛ interface با پیکان خط‌چین و مثلث توخالی (Class ┄▷ Interface) نمایش داده می‌شود.",
            "ترکیب (Composition) با لوزی پُر در سمت کل و تجمیع (Aggregation) با لوزی توخالی نشان داده می‌شود؛ ترکیب رابطهٔ قوی‌تر «مالکیت» است و با از بین رفتن کل، جزء هم معمولاً از بین می‌رود.",
            "وابستگی (Dependency) با پیکان خط‌چین از مصرف‌کننده به کلاس مورد استفاده نشان داده می‌شود؛ وابستگی زیاد به کلاس‌های concrete نشانهٔ کوپلینگ بالا است.",
            "نمودار توالی (Sequence) جریان پیام‌ها بین اشیا را در طول زمان نشان می‌دهد: فراخوانی متد، بازگشت مقدار و ترتیب تعامل؛ برای فهم چندریختی مفید است.",
            "نمودار وضعیت (State) چرخهٔ حیات یک شیء را نشان می‌دهد؛ مثلاً سفارش: ایجاد → پرداخت → ارسال → تحویل یا لغو. کپسوله‌سازی انتقال‌های مجاز وضعیت را کنترل می‌کند.",
            "مدل ذهنی چندریختی: نوع ارجاع (پدر/interface) تعیین می‌کند چه متدهایی قابل صدا زدن هستند و نوع واقعی شیء تعیین می‌کند کدام پیاده‌سازی اجرا شود.",
            "چرخهٔ حیات شیء: بارگذاری کلاس → تخصیص حافظه با new → اجرای سازنده → استفاده → از دست رفتن ارجاع → جمع‌آوری زباله. درک این چرخه به طراحی سازنده و مدیریت منابع کمک می‌کند."
        ],
        "table": {
            "headers": [
                "نماد/مفهوم",
                "معنا",
                "مثال"
            ],
            "rows": [
                [
                    "▷ (خط پیوسته)",
                    "ارث‌بری کلاس",
                    "Dog ─▷ Animal"
                ],
                [
                    "┄▷ (خط‌چین)",
                    "پیاده‌سازی interface",
                    "Bird ┄▷ Flyable"
                ],
                [
                    "◆ (لوزی پر)",
                    "ترکیب (Composition)",
                    "Car ◆─ Engine"
                ],
                [
                    "◇ (لوزی توخالی)",
                    "تجمیع (Aggregation)",
                    "Team ◇─ Player"
                ],
                [
                    "---> خط‌چین",
                    "وابستگی",
                    "Service ---> Repository"
                ],
                [
                    "+ - # ~",
                    "سطوح دسترسی UML",
                    "+ public، - private"
                ],
                [
                    "جعبهٔ کلاس",
                    "نام / فیلد / متد",
                    "سه بخش UML"
                ],
                [
                    "نمودار توالی",
                    "ترتیب پیام‌ها",
                    "شیء A → شیء B"
                ]
            ]
        },
        "code": {
            "caption": "شبیه‌سازی نمودار سلسله‌مراتب و روابط OOP",
            "lang": "java",
            "source": "interface Shape {\n    double area();\n}\n\nabstract class BaseShape implements Shape {\n    protected final String color;\n\n    BaseShape(String color) {\n        this.color = color;\n    }\n\n    @Override\n    public String toString() {\n        return getClass().getSimpleName() + \"[\" + color + \"]\";\n    }\n}\n\nclass Circle extends BaseShape {\n    private final double radius;\n\n    Circle(String color, double radius) {\n        super(color);\n        this.radius = radius;\n    }\n\n    @Override\n    public double area() {\n        return Math.PI * radius * radius;\n    }\n}\n\nclass Rectangle extends BaseShape {\n    private final double width;\n    private final double height;\n\n    Rectangle(String color, double width, double height) {\n        super(color);\n        this.width = width;\n        this.height = height;\n    }\n\n    @Override\n    public double area() {\n        return width * height;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Shape (interface)\");\n        System.out.println(\"  └── BaseShape (abstract)\");\n        System.out.println(\"        ├── Circle\");\n        System.out.println(\"        └── Rectangle\");\n\n        Shape[] shapes = {new Circle(\"قرمز\", 2), new Rectangle(\"آبی\", 3, 4)};\n        for (Shape shape : shapes) {\n            System.out.printf(\"%s -> area=%.2f%n\", shape, shape.area());\n        }\n    }\n}"
        },
        "extra": {
            "caption": "نمایش ترکیب (Composition) در مدل سفارش",
            "lang": "java",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\nclass OrderItem {\n    private final String name;\n    private final int quantity;\n    private final double price;\n\n    OrderItem(String name, int quantity, double price) {\n        this.name = name;\n        this.quantity = quantity;\n        this.price = price;\n    }\n\n    double total() {\n        return quantity * price;\n    }\n\n    @Override\n    public String toString() {\n        return name + \" x\" + quantity + \" = \" + total();\n    }\n}\n\nclass Order {\n    private final int id;\n    private final List<OrderItem> items = new ArrayList<>();\n\n    Order(int id) {\n        this.id = id;\n    }\n\n    void addItem(String name, int quantity, double price) {\n        items.add(new OrderItem(name, quantity, price));\n    }\n\n    double total() {\n        double sum = 0;\n        for (OrderItem item : items) {\n            sum += item.total();\n        }\n        return sum;\n    }\n\n    void printDiagram() {\n        System.out.println(\"Order #\" + id + \" ◆── OrderItem (\" + items.size() + \" مورد)\");\n        for (OrderItem item : items) {\n            System.out.println(\"   - \" + item);\n        }\n        System.out.println(\"مجموع: \" + total());\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Order order = new Order(101);\n        order.addItem(\"کتاب\", 2, 150000);\n        order.addItem(\"دفتر\", 3, 45000);\n        order.printDiagram();\n    }\n}"
        },
        "tip": "قبل از کدنویسی، روابط کلاس‌ها را با یک نمودار ساده مشخص کنید؛ اگر رابطه has-a قوی است از ترکیب استفاده کنید و اگر is-a پایدار است ارث‌بری یا interface را انتخاب کنید."
    },
    {
        "id": "java-enum",
        "num": "42",
        "title": "Java Enum",
        "group": "Object-Oriented Programming",
        "summary": "نوع شمارشی (Enum) مجموعه‌ای ثابت و نوع‌امن از ثابت‌ها را تعریف می‌کند. Enum در جاوا یک کلاس ویژه است که می‌تواند فیلد، سازنده، متد و حتی پیاده‌سازی متفاوت برای هر ثابت داشته باشد و در switch به‌خوبی کار می‌کند.",
        "points": [
            "Enums: با کلمهٔ enum تعریف می‌شود و ثابت‌های آن با کاما جدا می‌شوند؛ نام ثابت‌ها معمولاً با حروف بزرگ نوشته می‌شود. enum نوع‌امن است و نمی‌توان به آن مقدار دلخواه از نوع دیگر داد.",
            "Enums: هر enum به‌طور خودکار از java.lang.Enum ارث می‌برد و متدهای values() (همهٔ ثابت‌ها)، valueOf(String) (تبدیل نام به ثابت)، name()، ordinal() و compareTo() را دارد.",
            "Enums: enum می‌تواند فیلد، متد، سازنده و حتی متد abstract با پیاده‌سازی جداگانه برای هر ثابت داشته باشد. enum نمی‌تواند کلاس دیگر را extend کند چون قبلاً از Enum ارث برده است.",
            "Enums: در switch روی enum، نام ثابت‌ها بدون نام enum نوشته می‌شود و کامپایلر کامل بودن شاخه‌ها را بررسی می‌کند؛ مقایسهٔ ثابت‌های enum با == کاملاً درست است.",
            "Enum Constructor: سازندهٔ enum همیشه به‌صورت ضمنی private است و نمی‌توان آن را public یا protected تعریف کرد؛ سازنده برای هر ثابت دقیقاً یک‌بار هنگام بارگذاری enum اجرا می‌شود.",
            "Enum Constructor: ثابت‌ها می‌توانند آرگومان به سازنده بدهند: RED(255, 0, 0)؛ این کار به هر ثابت داده‌های اضافه مثل برچسب، کد یا وزن می‌دهد و با getter قابل دسترسی است.",
            "Enum Constructor: نمی‌توان enum را مستقیماً با new ساخت؛ نمونه‌ها فقط همان ثابت‌های تعریف‌شده هستند. می‌توان مجموعه‌های EnumSet و نقشه‌های EnumMap ساخت که برای enum بهینه‌اند.",
            "کاربردها: وضعیت سفارش (NEW، PAID، SHIPPED)، روزهای هفته، نقش کاربر، نوع عملیات و سطح دسترسی؛ enum جایگزین امن‌تر و خواناتر از رشته‌ها یا کدهای عددی جادویی است."
        ],
        "table": {
            "headers": [
                "مفهوم",
                "نحو",
                "نکته"
            ],
            "rows": [
                [
                    "تعریف",
                    "enum Color { RED, GREEN, BLUE }",
                    "ثابت‌ها نوع‌امن‌اند"
                ],
                [
                    "values()",
                    "Color.values()",
                    "آرایه‌ای از همهٔ ثابت‌ها"
                ],
                [
                    "valueOf()",
                    "Color.valueOf(\"RED\")",
                    "خطا در صورت نامعتبر بودن نام"
                ],
                [
                    "name / ordinal",
                    "color.name(); color.ordinal()",
                    "نام و اندیس ثابت"
                ],
                [
                    "Enum Constructor",
                    "RED(255, 0, 0)",
                    "سازنده همیشه private است"
                ],
                [
                    "فیلد و متد",
                    "private final int code;",
                    "مانند کلاس معمولی"
                ],
                [
                    "متد abstract",
                    "abstract int weight();",
                    "پیاده‌سازی جدا برای هر ثابت"
                ],
                [
                    "switch",
                    "case RED -> ...",
                    "بدون پیشوند Color"
                ],
                [
                    "EnumSet / EnumMap",
                    "EnumSet.allOf(Day.class)",
                    "بهینه برای enum"
                ]
            ]
        },
        "code": {
            "caption": "تعریف enum، سازنده و پیمایش مقادیر",
            "lang": "java",
            "source": "enum Day {\n    SATURDAY(\"شنبه\", 1),\n    SUNDAY(\"یکشنبه\", 2),\n    MONDAY(\"دوشنبه\", 3),\n    TUESDAY(\"سه‌شنبه\", 4),\n    WEDNESDAY(\"چهارشنبه\", 5),\n    THURSDAY(\"پنجشنبه\", 6),\n    FRIDAY(\"جمعه\", 7);\n\n    private final String label;\n    private final int number;\n\n    Day(String label, int number) {\n        this.label = label;\n        this.number = number;\n    }\n\n    String getLabel() {\n        return label;\n    }\n\n    int getNumber() {\n        return number;\n    }\n\n    boolean isWeekend() {\n        return this == FRIDAY;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        for (Day day : Day.values()) {\n            System.out.println(day.name() + \" | \" + day.getLabel()\n                    + \" | شماره: \" + day.getNumber()\n                    + \" | تعطیل؟ \" + day.isWeekend());\n        }\n\n        Day selected = Day.valueOf(\"FRIDAY\");\n        System.out.println(\"انتخاب‌شده: \" + selected.getLabel());\n\n        switch (selected) {\n            case FRIDAY -> System.out.println(\"آخرین روز کاری هفته\");\n            case SATURDAY, SUNDAY -> System.out.println(\"تعطیل\");\n            default -> System.out.println(\"روز کاری\");\n        }\n    }\n}"
        },
        "extra": {
            "caption": "enum با متد abstract و پیاده‌سازی جدا برای هر ثابت",
            "lang": "java",
            "source": "enum Operation {\n    ADD(\"+\") {\n        @Override\n        double apply(double a, double b) {\n            return a + b;\n        }\n    },\n    SUBTRACT(\"-\") {\n        @Override\n        double apply(double a, double b) {\n            return a - b;\n        }\n    },\n    MULTIPLY(\"*\") {\n        @Override\n        double apply(double a, double b) {\n            return a * b;\n        }\n    },\n    DIVIDE(\"/\") {\n        @Override\n        double apply(double a, double b) {\n            if (b == 0) {\n                throw new ArithmeticException(\"تقسیم بر صفر\");\n            }\n            return a / b;\n        }\n    };\n\n    private final String symbol;\n\n    Operation(String symbol) {\n        this.symbol = symbol;\n    }\n\n    String getSymbol() {\n        return symbol;\n    }\n\n    abstract double apply(double a, double b);\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        double first = 20;\n        double second = 4;\n\n        for (Operation operation : Operation.values()) {\n            System.out.println(first + \" \" + operation.getSymbol() + \" \" + second\n                    + \" = \" + operation.apply(first, second));\n        }\n\n        try {\n            Operation.DIVIDE.apply(10, 0);\n        } catch (ArithmeticException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n\n        System.out.println(\"تعداد عملیات: \" + Operation.values().length);\n    }\n}"
        },
        "tip": "هر جا مجموعه‌ای ثابت از حالت‌ها یا دسته‌ها دارید enum را جای رشته و عدد جادویی انتخاب کنید؛ سازندهٔ enum را private نگه دارید و داده‌های هر ثابت را از طریق همان سازنده تزریق کنید."
    }
]
);
