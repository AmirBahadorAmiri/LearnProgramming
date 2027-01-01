(function () {
    const add = javaGroup("74. Java Practical Projects");

    add(2432,
        "Hello World Application",
        "در این درس «Hello World Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Hello World Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Hello World Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"سلام دنیا!\");\n    }\n}\n// Java lesson 2432: Hello World Application",
        "خروجی نمونه:\nسلام دنیا!\nتوضیح: اولین برنامه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2433,
        "Calculator Application",
        "در این درس «Calculator Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Calculator Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Calculator Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 12, b = 4;\n        System.out.println(\"جمع: \" + (a + b));\n        System.out.println(\"ضرب: \" + (a * b));\n        System.out.println(\"تقسیم: \" + (a / b));\n    }\n}\n// Java lesson 2433: Calculator Application",
        "خروجی نمونه:\nجمع: 16\nضرب: 48\nتقسیم: 3\nتوضیح: ماشین‌حساب ساده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2434,
        "Unit Converter",
        "در این درس «Unit Converter» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Unit Converter: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Unit Converter: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        double km = 5;\n        System.out.println(km + \" کیلومتر = \" + (km * 1000) + \" متر\");\n    }\n}\n// Java lesson 2434: Unit Converter",
        "خروجی نمونه:\n5.0 کیلومتر = 5000.0 متر\nتوضیح: تبدیل واحد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2435,
        "Temperature Converter",
        "در این درس «Temperature Converter» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Temperature Converter: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Temperature Converter: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        double c = 25;\n        System.out.println(\"فارنهایت: \" + (c * 9 / 5 + 32));\n    }\n}\n// Java lesson 2435: Temperature Converter",
        "خروجی نمونه:\nفارنهایت: 77.0\nتوضیح: تبدیل دمای سلسیوس به فارنهایت.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2436,
        "Number Guessing Game",
        "در این درس «Number Guessing Game» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Number Guessing Game: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Number Guessing Game: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int secret = 7, guess = 7;\n        System.out.println(guess == secret ? \"درست!\" : \"دوباره تلاش کن\");\n    }\n}\n// Java lesson 2436: Number Guessing Game",
        "خروجی نمونه:\nدرست!\nتوضیح: بازی حدس عدد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2437,
        "Rock Paper Scissors Game",
        "در این درس «Rock Paper Scissors Game» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Rock Paper Scissors Game: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Rock Paper Scissors Game: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] moves = {\"سنگ\", \"کاغذ\", \"قیچی\"};\n        System.out.println(\"حرکت کامپیوتر: \" + moves[0]);\n    }\n}\n// Java lesson 2437: Rock Paper Scissors Game",
        "خروجی نمونه:\nحرکت کامپیوتر: سنگ\nتوضیح: بازی سنگ کاغذ قیچی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2438,
        "Quiz Application",
        "در این درس «Quiz Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Quiz Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Quiz Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String answer = \"Java\";\n        System.out.println(answer.equals(\"Java\") ? \"پاسخ صحیح\" : \"پاسخ غلط\");\n    }\n}\n// Java lesson 2438: Quiz Application",
        "خروجی نمونه:\nپاسخ صحیح\nتوضیح: برنامه آزمون.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2439,
        "Student Management System",
        "در این درس «Student Management System» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Student Management System: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Student Management System: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> students = new ArrayList<>(List.of(\"Ali\", \"Sara\"));\n        students.add(\"Reza\");\n        System.out.println(students);\n    }\n}\n// Java lesson 2439: Student Management System",
        "خروجی نمونه:\n[Ali, Sara, Reza]\nتوضیح: سیستم مدیریت دانش‌آموزان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2440,
        "Employee Management System",
        "در این درس «Employee Management System» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Employee Management System: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Employee Management System: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<Integer, String> employees = new HashMap<>();\n        employees.put(1, \"Ali\");\n        System.out.println(employees);\n    }\n}\n// Java lesson 2440: Employee Management System",
        "خروجی نمونه:\n{1=Ali}\nتوضیح: سیستم مدیریت کارمندان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2441,
        "Library Management System",
        "در این درس «Library Management System» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Library Management System: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Library Management System: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> books = new ArrayList<>(List.of(\"Java\", \"OOP\"));\n        books.remove(\"OOP\");\n        System.out.println(books);\n    }\n}\n// Java lesson 2441: Library Management System",
        "خروجی نمونه:\n[Java]\nتوضیح: سیستم مدیریت کتابخانه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2442,
        "Inventory Management System",
        "در این درس «Inventory Management System» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Inventory Management System: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Inventory Management System: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> stock = new HashMap<>();\n        stock.put(\"لپ‌تاپ\", 5);\n        stock.merge(\"لپ‌تاپ\", -1, Integer::sum);\n        System.out.println(stock);\n    }\n}\n// Java lesson 2442: Inventory Management System",
        "خروجی نمونه:\n{لپ‌تاپ=4}\nتوضیح: سیستم مدیریت موجودی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2443,
        "Bank Account Management System",
        "در این درس «Bank Account Management System» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Bank Account Management System: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Bank Account Management System: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        double balance = 1000;\n        balance -= 250;\n        System.out.println(\"موجودی: \" + balance);\n    }\n}\n// Java lesson 2443: Bank Account Management System",
        "خروجی نمونه:\nموجودی: 750.0\nتوضیح: سیستم حساب بانکی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2444,
        "Personal Expense Tracker",
        "در این درس «Personal Expense Tracker» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Personal Expense Tracker: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Personal Expense Tracker: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        double[] expenses = {120, 80, 50};\n        System.out.println(\"جمع: \" + Arrays.stream(expenses).sum());\n    }\n}\n// Java lesson 2444: Personal Expense Tracker",
        "خروجی نمونه:\nجمع: 250.0\nتوضیح: پیگیری هزینه‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2445,
        "Contact Management System",
        "در این درس «Contact Management System» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Contact Management System: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Contact Management System: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, String> contacts = new HashMap<>();\n        contacts.put(\"Ali\", \"0912...\");\n        System.out.println(contacts.get(\"Ali\"));\n    }\n}\n// Java lesson 2445: Contact Management System",
        "خروجی نمونه:\n0912...\nتوضیح: سیستم مدیریت مخاطبین.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2446,
        "To-Do List Application",
        "در این درس «To-Do List Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["To-Do List Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "To-Do List Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> tasks = new ArrayList<>(List.of(\"تمرین Java\"));\n        tasks.add(\"مرور Stream\");\n        System.out.println(tasks);\n    }\n}\n// Java lesson 2446: To-Do List Application",
        "خروجی نمونه:\n[تمرین Java, مرور Stream]\nتوضیح: برنامه لیست کارها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2447,
        "Notes Application",
        "در این درس «Notes Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Notes Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Notes Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"note\", \".txt\");\n        Files.writeString(file, \"یادداشت مهم\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 2447: Notes Application",
        "خروجی نمونه:\nیادداشت مهم\nتوضیح: برنامه یادداشت‌برداری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2448,
        "Password Generator",
        "در این درس «Password Generator» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Password Generator: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Password Generator: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SecureRandom random = new SecureRandom();\n        byte[] bytes = new byte[12];\n        random.nextBytes(bytes);\n        System.out.println(java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(bytes));\n    }\n}\n// Java lesson 2448: Password Generator",
        "خروجی نمونه:\nرمز تصادفی تولید شد.\nتوضیح: تولید رمز امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2449,
        "File Manager",
        "در این درس «File Manager» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Manager: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Manager: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"جستجو در فایل‌ها با Files.walk و filter انجام می‌شود.\");\n    }\n}\n// Java lesson 2449: File Manager",
        "خروجی نمونه:\nجستجو در فایل‌ها با Files.walk و filter انجام می‌شود.\nتوضیح: ابزار جستجو/مدیریت فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2450,
        "Text File Search Tool",
        "در این درس «Text File Search Tool» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Text File Search Tool: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Text File Search Tool: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"جستجو در فایل‌ها با Files.walk و filter انجام می‌شود.\");\n    }\n}\n// Java lesson 2450: Text File Search Tool",
        "خروجی نمونه:\nجستجو در فایل‌ها با Files.walk و filter انجام می‌شود.\nتوضیح: ابزار جستجو/مدیریت فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2451,
        "CSV File Processor",
        "در این درس «CSV File Processor» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CSV File Processor: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CSV File Processor: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String csv = \"name,age\\nAli,25\\nSara,30\";\n        long rows = csv.lines().count();\n        System.out.println(rows);\n    }\n}\n// Java lesson 2451: CSV File Processor",
        "خروجی نمونه:\n3\nتوضیح: پردازش فایل CSV.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2452,
        "JSON File Processor",
        "در این درس «JSON File Processor» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JSON File Processor: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JSON File Processor: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "{\n  \"name\": \"Java\",\n  \"versions\": [21, 27]\n}\n// پردازش با Jackson: ObjectMapper.readTree(...)\n# Java lesson 2452: JSON File Processor",
        "خروجی نمونه:\nJSON معتبر خوانده شد.\nتوضیح: پردازش فایل JSON.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2453,
        "Log Analyzer",
        "در این درس «Log Analyzer» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Log Analyzer: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Log Analyzer: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String logs = \"INFO start\\nERROR failed\\nINFO done\";\n        long errors = logs.lines().filter(l -> l.startsWith(\"ERROR\")).count();\n        System.out.println(errors);\n    }\n}\n// Java lesson 2453: Log Analyzer",
        "خروجی نمونه:\n1\nتوضیح: تحلیل فایل لاگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2454,
        "Multithreaded Downloader",
        "در این درس «Multithreaded Downloader» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Multithreaded Downloader: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Multithreaded Downloader: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "ExecutorService pool = Executors.newFixedThreadPool(4);\nfor (String url : urls) {\n    pool.submit(() -> download(url));\n}\npool.shutdown();\n# Java lesson 2454: Multithreaded Downloader",
        "خروجی نمونه:\nدانلود هم‌زمان چند فایل آغاز شد.\nتوضیح: دانلودر چندنخی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2455,
        "Chat Application",
        "در این درس «Chat Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Chat Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Chat Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "HttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder(URI.create(\"https://api.example.com/data\")).GET().build();\nHttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\nSystem.out.println(response.statusCode());\n# Java lesson 2455: Chat Application",
        "خروجی نمونه:\n200\nتوضیح: کلاینت شبکه/API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2456,
        "TCP Client-Server Application",
        "در این درس «TCP Client-Server Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["TCP Client-Server Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "TCP Client-Server Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "HttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder(URI.create(\"https://api.example.com/data\")).GET().build();\nHttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\nSystem.out.println(response.statusCode());\n# Java lesson 2456: TCP Client-Server Application",
        "خروجی نمونه:\n200\nتوضیح: کلاینت شبکه/API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2457,
        "REST API Client",
        "در این درس «REST API Client» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["REST API Client: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "REST API Client: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "HttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder(URI.create(\"https://api.example.com/data\")).GET().build();\nHttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\nSystem.out.println(response.statusCode());\n# Java lesson 2457: REST API Client",
        "خروجی نمونه:\n200\nتوضیح: کلاینت شبکه/API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2458,
        "Weather API Application",
        "در این درس «Weather API Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Weather API Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Weather API Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "HttpClient client = HttpClient.newHttpClient();\nHttpRequest request = HttpRequest.newBuilder(URI.create(\"https://api.example.com/data\")).GET().build();\nHttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());\nSystem.out.println(response.statusCode());\n# Java lesson 2458: Weather API Application",
        "خروجی نمونه:\n200\nتوضیح: کلاینت شبکه/API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2459,
        "JDBC Database Application",
        "در این درس «JDBC Database Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JDBC Database Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JDBC Database Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.nio.file.*;\nimport java.security.SecureRandom;\nimport java.sql.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (Connection c = DriverManager.getConnection(\"jdbc:sqlite::memory:\"); Statement st = c.createStatement()) {\n            st.execute(\"CREATE TABLE notes(id INTEGER, text TEXT)\");\n            st.execute(\"INSERT INTO notes VALUES(1, 'سلام')\");\n            ResultSet rs = st.executeQuery(\"SELECT text FROM notes\");\n            if (rs.next()) System.out.println(rs.getString(1));\n        }\n    }\n}\n// Java lesson 2459: JDBC Database Application",
        "خروجی نمونه:\nسلام\nتوضیح: برنامه پایگاه داده JDBC.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2460,
        "Desktop GUI Application",
        "در این درس «Desktop GUI Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Desktop GUI Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Desktop GUI Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JFrame frame = new JFrame(\"پروژه GUI\");\nframe.add(new JButton(\"ذخیره\"));\nframe.setSize(300, 200);\nframe.setVisible(true);\n# Java lesson 2460: Desktop GUI Application",
        "خروجی نمونه:\nپنجره برنامه دسکتاپ نمایش داده شد.\nتوضیح: پروژه رابط گرافیکی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2461,
        "JavaFX Dashboard",
        "در این درس «JavaFX Dashboard» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JavaFX Dashboard: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JavaFX Dashboard: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "JFrame frame = new JFrame(\"پروژه GUI\");\nframe.add(new JButton(\"ذخیره\"));\nframe.setSize(300, 200);\nframe.setVisible(true);\n# Java lesson 2461: JavaFX Dashboard",
        "خروجی نمونه:\nپنجره برنامه دسکتاپ نمایش داده شد.\nتوضیح: پروژه رابط گرافیکی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2462,
        "Web Application",
        "در این درس «Web Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Web Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Web Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass ApiController {\n    @GetMapping(\"/api/products\")\n    List<String> products() { return List.of(\"لپ‌تاپ\", \"هدفون\"); }\n}\n# Java lesson 2462: Web Application",
        "خروجی نمونه:\nGET /api/products → [\"لپ‌تاپ\", \"هدفون\"]\nتوضیح: پروژه وب/سرویس REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2463,
        "Spring Boot REST API",
        "در این درس «Spring Boot REST API» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Spring Boot REST API: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Spring Boot REST API: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass ApiController {\n    @GetMapping(\"/api/products\")\n    List<String> products() { return List.of(\"لپ‌تاپ\", \"هدفون\"); }\n}\n# Java lesson 2463: Spring Boot REST API",
        "خروجی نمونه:\nGET /api/products → [\"لپ‌تاپ\", \"هدفون\"]\nتوضیح: پروژه وب/سرویس REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2464,
        "Authentication Service",
        "در این درس «Authentication Service» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Authentication Service: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Authentication Service: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass ApiController {\n    @GetMapping(\"/api/products\")\n    List<String> products() { return List.of(\"لپ‌تاپ\", \"هدفون\"); }\n}\n# Java lesson 2464: Authentication Service",
        "خروجی نمونه:\nGET /api/products → [\"لپ‌تاپ\", \"هدفون\"]\nتوضیح: پروژه وب/سرویس REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2465,
        "E-Commerce Backend",
        "در این درس «E-Commerce Backend» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["E-Commerce Backend: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "E-Commerce Backend: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass ApiController {\n    @GetMapping(\"/api/products\")\n    List<String> products() { return List.of(\"لپ‌تاپ\", \"هدفون\"); }\n}\n# Java lesson 2465: E-Commerce Backend",
        "خروجی نمونه:\nGET /api/products → [\"لپ‌تاپ\", \"هدفون\"]\nتوضیح: پروژه وب/سرویس REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2466,
        "Microservice Application",
        "در این درس «Microservice Application» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Microservice Application: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Microservice Application: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "@RestController\nclass ApiController {\n    @GetMapping(\"/api/products\")\n    List<String> products() { return List.of(\"لپ‌تاپ\", \"هدفون\"); }\n}\n# Java lesson 2466: Microservice Application",
        "خروجی نمونه:\nGET /api/products → [\"لپ‌تاپ\", \"هدفون\"]\nتوضیح: پروژه وب/سرویس REST.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2467,
        "Android Application with Java",
        "در این درس «Android Application with Java» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Android Application with Java: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Android Application with Java: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class MainActivity extends Activity {\n    @Override protected void onCreate(Bundle state) {\n        super.onCreate(state);\n        setContentView(new TextView(this) {{ setText(\"سلام Android\"); }});\n    }\n}\n# Java lesson 2467: Android Application with Java",
        "خروجی نمونه:\nسلام Android\nتوضیح: پروژه Android با Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2468,
        "Complete Java Project",
        "در این درس «Complete Java Project» را بررسی می‌کنیم. این بخش به پروژه‌های عملی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Complete Java Project: پروژه‌های عملی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Complete Java Project: کاربرد پروژه‌های عملی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین پروژه‌های عملی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "project/\n├── src/main/java\n├── src/test/java\n├── pom.xml\n└── README.md\n\n// پروژه شامل مدل، سرویس، مخزن، تست و مستندات\n# Java lesson 2468: Complete Java Project",
        "خروجی نمونه:\nپروژه کامل Java آماده است.\nتوضیح: ساختار پروژه کامل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار پروژه‌های عملی را با ورودی‌های مختلف بسنجید.",
        "text");

})();
