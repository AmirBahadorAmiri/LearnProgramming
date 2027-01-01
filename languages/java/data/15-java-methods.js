(function () {
    const add = javaGroup("15. Java Methods");

    add(487,
        "Java Methods",
        "در این درس «Java Methods» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Methods: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Java Methods: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int add(int a, int b) { return a + b; }\n\n    public static void main(String[] args) {\n        int result = add(4, 5);\n        System.out.println(result);\n    }\n}\n// Java lesson 487: Java Methods",
        "خروجی نمونه:\n9\nتوضیح: متدها در درس «Java Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(488,
        "Method Declaration",
        "در این درس «Method Declaration» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Declaration: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Declaration: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int doubleValue(int x) { return x * 2; }\n\n    public static void main(String[] args) {\n        System.out.println(doubleValue(6));\n    }\n}\n// Java lesson 488: Method Declaration",
        "خروجی نمونه:\n12\nتوضیح: متدها در درس «Method Declaration».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(489,
        "Method Definition",
        "در این درس «Method Definition» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Definition: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Definition: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static String greet(String name) { return \"سلام \" + name; }\n\n    public static void main(String[] args) {\n        System.out.println(greet(\"Ali\"));\n    }\n}\n// Java lesson 489: Method Definition",
        "خروجی نمونه:\nسلام Ali\nتوضیح: متدها در درس «Method Definition».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(490,
        "Method Invocation",
        "در این درس «Method Invocation» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Invocation: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Invocation: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(3, 7));\n    }\n}\n// Java lesson 490: Method Invocation",
        "خروجی نمونه:\n7\nتوضیح: متدها در درس «Method Invocation».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(491,
        "Method Parameters",
        "در این درس «Method Parameters» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Parameters: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Parameters: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int multiply(int a, int b) { return a * b; }\n\n    public static void main(String[] args) {\n        System.out.println(multiply(3, 4));\n    }\n}\n// Java lesson 491: Method Parameters",
        "خروجی نمونه:\n12\nتوضیح: متدها در درس «Method Parameters».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(492,
        "Method Arguments",
        "در این درس «Method Arguments» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Arguments: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Arguments: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int add(int a, int b) { return a + b; }\n\n    public static void main(String[] args) {\n        System.out.println(add(10, 20));\n    }\n}\n// Java lesson 492: Method Arguments",
        "خروجی نمونه:\n30\nتوضیح: متدها در درس «Method Arguments».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(493,
        "Return Types",
        "در این درس «Return Types» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Return Types: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Return Types: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static double average(double a, double b) { return (a + b) / 2; }\n\n    public static void main(String[] args) {\n        System.out.println(average(10, 15));\n    }\n}\n// Java lesson 493: Return Types",
        "خروجی نمونه:\n12.5\nتوضیح: متدها در درس «Return Types».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(494,
        "void Methods",
        "در این درس «void Methods» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["void Methods: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "void Methods: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static void printHello() { System.out.println(\"Hello\"); }\n\n    public static void main(String[] args) {\n        printHello();\n    }\n}\n// Java lesson 494: void Methods",
        "خروجی نمونه:\nHello\nتوضیح: متدها در درس «void Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(495,
        "Returning Values",
        "در این درس «Returning Values» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Returning Values: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Returning Values: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int square(int x) { return x * x; }\n\n    public static void main(String[] args) {\n        System.out.println(square(7));\n    }\n}\n// Java lesson 495: Returning Values",
        "خروجی نمونه:\n49\nتوضیح: متدها در درس «Returning Values».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(496,
        "Multiple Parameters",
        "در این درس «Multiple Parameters» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Multiple Parameters: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Multiple Parameters: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static String fullName(String first, String last) { return first + \" \" + last; }\n\n    public static void main(String[] args) {\n        System.out.println(fullName(\"Ali\", \"Rezaei\"));\n    }\n}\n// Java lesson 496: Multiple Parameters",
        "خروجی نمونه:\nAli Rezaei\nتوضیح: متدها در درس «Multiple Parameters».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(497,
        "Default Method Parameters Concepts",
        "در این درس «Default Method Parameters Concepts» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Default Method Parameters Concepts: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Default Method Parameters Concepts: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static String greet(String name) { return \"سلام \" + name; }\n        static String greet(String name, String prefix) { return prefix + \" \" + name; }\n\n    public static void main(String[] args) {\n        System.out.println(greet(\"Ali\", \"سلام\"));\n        System.out.println(greet(\"Sara\"));\n    }\n}\n// Java lesson 497: Default Method Parameters Concepts",
        "خروجی نمونه:\nسلام Ali\nسلام Sara\nتوضیح: متدها در درس «Default Method Parameters Concepts».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(498,
        "Method Overloading",
        "در این درس «Method Overloading» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Overloading: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Overloading: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int sum(int a, int b) { return a + b; }\n        static int sum(int a, int b, int c) { return a + b + c; }\n\n    public static void main(String[] args) {\n        System.out.println(sum(2, 3) + \" \" + sum(2, 3, 4));\n    }\n}\n// Java lesson 498: Method Overloading",
        "خروجی نمونه:\n5 9\nتوضیح: متدها در درس «Method Overloading».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(499,
        "Overloaded Methods",
        "در این درس «Overloaded Methods» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Overloaded Methods: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Overloaded Methods: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static void print(int value) { System.out.println(\"int: \" + value); }\n        static void print(String value) { System.out.println(\"String: \" + value); }\n\n    public static void main(String[] args) {\n        print(5);\n        print(\"Java\");\n    }\n}\n// Java lesson 499: Overloaded Methods",
        "خروجی نمونه:\nint: 5\nString: Java\nتوضیح: متدها در درس «Overloaded Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(500,
        "Method Signature",
        "در این درس «Method Signature» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Signature: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Signature: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(-5));\n        System.out.println(Math.abs(-5.5));\n    }\n}\n// Java lesson 500: Method Signature",
        "خروجی نمونه:\n5\n5.5\nتوضیح: متدها در درس «Method Signature».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(501,
        "Method Resolution",
        "در این درس «Method Resolution» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Resolution: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Resolution: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(3, 4));\n        System.out.println(Math.max(3.5, 4.5));\n    }\n}\n// Java lesson 501: Method Resolution",
        "خروجی نمونه:\n4\n4.5\nتوضیح: متدها در درس «Method Resolution».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(502,
        "Varargs Parameters",
        "در این درس «Varargs Parameters» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Varargs Parameters: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Varargs Parameters: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int sum(int... numbers) { int total = 0; for (int n : numbers) total += n; return total; }\n\n    public static void main(String[] args) {\n        System.out.println(sum(1, 2, 3, 4));\n    }\n}\n// Java lesson 502: Varargs Parameters",
        "خروجی نمونه:\n10\nتوضیح: متدها در درس «Varargs Parameters».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(503,
        "Variable-Length Arguments",
        "در این درس «Variable-Length Arguments» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable-Length Arguments: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Variable-Length Arguments: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static void printAll(String... items) { System.out.println(String.join(\", \", items)); }\n\n    public static void main(String[] args) {\n        printAll(\"a\", \"b\", \"c\");\n    }\n}\n// Java lesson 503: Variable-Length Arguments",
        "خروجی نمونه:\na, b, c\nتوضیح: متدها در درس «Variable-Length Arguments».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(504,
        "Command-Line Arguments",
        "در این درس «Command-Line Arguments» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Command-Line Arguments: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Command-Line Arguments: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"args.length = \" + args.length);\n    }\n}\n// Java lesson 504: Command-Line Arguments",
        "خروجی نمونه:\nargs.length = 0\nتوضیح: متدها در درس «Command-Line Arguments».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(505,
        "Recursive Methods",
        "در این درس «Recursive Methods» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Recursive Methods: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Recursive Methods: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int factorial(int n) { if (n <= 1) return 1; return n * factorial(n - 1); }\n\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}\n// Java lesson 505: Recursive Methods",
        "خروجی نمونه:\n120\nتوضیح: متدها در درس «Recursive Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(506,
        "Recursion",
        "در این درس «Recursion» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Recursion: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Recursion: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int sum(int n) { if (n == 0) return 0; return n + sum(n - 1); }\n\n    public static void main(String[] args) {\n        System.out.println(sum(5));\n    }\n}\n// Java lesson 506: Recursion",
        "خروجی نمونه:\n15\nتوضیح: متدها در درس «Recursion».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(507,
        "Base Case",
        "در این درس «Base Case» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Base Case: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Base Case: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int countDown(int n) { if (n == 0) return 0; return countDown(n - 1) + 1; }\n\n    public static void main(String[] args) {\n        System.out.println(countDown(4));\n    }\n}\n// Java lesson 507: Base Case",
        "خروجی نمونه:\n4\nتوضیح: متدها در درس «Base Case».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(508,
        "Recursive Calls",
        "در این درس «Recursive Calls» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Recursive Calls: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Recursive Calls: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int fib(int n) { if (n < 2) return n; return fib(n - 1) + fib(n - 2); }\n\n    public static void main(String[] args) {\n        System.out.println(fib(7));\n    }\n}\n// Java lesson 508: Recursive Calls",
        "خروجی نمونه:\n13\nتوضیح: متدها در درس «Recursive Calls».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(509,
        "Direct Recursion",
        "در این درس «Direct Recursion» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Direct Recursion: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Direct Recursion: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int power(int base, int exp) { if (exp == 0) return 1; return base * power(base, exp - 1); }\n\n    public static void main(String[] args) {\n        System.out.println(power(2, 5));\n    }\n}\n// Java lesson 509: Direct Recursion",
        "خروجی نمونه:\n32\nتوضیح: متدها در درس «Direct Recursion».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(510,
        "Indirect Recursion",
        "در این درس «Indirect Recursion» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Indirect Recursion: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Indirect Recursion: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static boolean isEven(int n) { if (n == 0) return true; return isOdd(n - 1); }\n        static boolean isOdd(int n) { if (n == 0) return false; return isEven(n - 1); }\n\n    public static void main(String[] args) {\n        System.out.println(isEven(6));\n    }\n}\n// Java lesson 510: Indirect Recursion",
        "خروجی نمونه:\ntrue\nتوضیح: متدها در درس «Indirect Recursion».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(511,
        "Tail Recursion Concepts",
        "در این درس «Tail Recursion Concepts» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Tail Recursion Concepts: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Tail Recursion Concepts: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int factTail(int n, int result) { if (n <= 1) return result; return factTail(n - 1, n * result); }\n\n    public static void main(String[] args) {\n        System.out.println(factTail(5, 1));\n    }\n}\n// Java lesson 511: Tail Recursion Concepts",
        "خروجی نمونه:\n120\nتوضیح: متدها در درس «Tail Recursion Concepts».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(512,
        "Method Scope",
        "در این درس «Method Scope» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Scope: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Scope: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int value = 10;\n        static int getValue() { return value; }\n\n    public static void main(String[] args) {\n        System.out.println(getValue());\n    }\n}\n// Java lesson 512: Method Scope",
        "خروجی نمونه:\n10\nتوضیح: متدها در درس «Method Scope».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(513,
        "Local Variables in Methods",
        "در این درس «Local Variables in Methods» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Local Variables in Methods: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Local Variables in Methods: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int compute(int x) { int local = x * 2; return local; }\n\n    public static void main(String[] args) {\n        System.out.println(compute(8));\n    }\n}\n// Java lesson 513: Local Variables in Methods",
        "خروجی نمونه:\n16\nتوضیح: متدها در درس «Local Variables in Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(514,
        "Static Methods",
        "در این درس «Static Methods» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Static Methods: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Static Methods: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int square(int x) { return x * x; }\n\n    public static void main(String[] args) {\n        System.out.println(square(5));\n    }\n}\n// Java lesson 514: Static Methods",
        "خروجی نمونه:\n25\nتوضیح: متدها در درس «Static Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(515,
        "Instance Methods",
        "در این درس «Instance Methods» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Instance Methods: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Instance Methods: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class StringUpper { String upper(String s) { return s.toUpperCase(); } }\n\n    public static void main(String[] args) {\n        StringUpper tool = new StringUpper();\n        System.out.println(tool.upper(\"java\"));\n    }\n}\n// Java lesson 515: Instance Methods",
        "خروجی نمونه:\nJAVA\nتوضیح: متدها در درس «Instance Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(516,
        "Method References",
        "در این درس «Method References» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method References: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method References: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = List.of(\"b\", \"a\");\n        names.stream().map(String::toUpperCase).forEach(System.out::println);\n    }\n}\n// Java lesson 516: Method References",
        "خروجی نمونه:\nB\nA\nتوضیح: متدها در درس «Method References».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(517,
        "Method Documentation",
        "در این درس «Method Documentation» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Documentation: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Documentation: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"مستندسازی متد با Javadoc\");\n    }\n}\n// Java lesson 517: Method Documentation",
        "خروجی نمونه:\nمستندسازی متد با Javadoc\nتوضیح: متدها در درس «Method Documentation».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

    add(518,
        "Method Best Practices",
        "در این درس «Method Best Practices» را بررسی می‌کنیم. در ادامه متدها و توابع را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Method Best Practices: شناخت مفاهیم بنیادی متدها و توابع و تفاوت آن با مفاهیم نزدیک.", "Method Best Practices: الگوهای درست استفاده از متدها و توابع و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متدها و توابع با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int max(int[] numbers) { int best = numbers[0]; for (int n : numbers) best = Math.max(best, n); return best; }\n\n    public static void main(String[] args) {\n        System.out.println(max(new int[]{3, 9, 4}));\n    }\n}\n// Java lesson 518: Method Best Practices",
        "خروجی نمونه:\n9\nتوضیح: متدها در درس «Method Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متدها و توابع را با ورودی‌های مختلف بسنجید.",
        "java");

})();
