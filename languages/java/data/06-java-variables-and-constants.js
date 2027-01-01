(function () {
    const add = javaGroup("06. Java Variables and Constants");

    add(160,
        "Java Variables",
        "در این درس «Java Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Java Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int count = 1;\n        count = count + 1;\n        final int LIMIT = 10;\n        System.out.println(\"count = \" + count + \"، LIMIT = \" + LIMIT);\n    }\n}\n// Java lesson 160: Java Variables",
        "خروجی نمونه:\ncount = 2، LIMIT = 10\nتوضیح: مفهوم «Java Variables» در متغیرها و ثابت‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(161,
        "Variable Declaration",
        "در این درس «Variable Declaration» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Declaration: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Declaration: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 7, c;\n        c = a + b;\n        a = 10;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}\n// Java lesson 161: Variable Declaration",
        "خروجی نمونه:\n10 7 12\nتوضیح: اعلام، مقداردهی و تغییر مقدار متغیرها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(162,
        "Variable Initialization",
        "در این درس «Variable Initialization» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Initialization: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Initialization: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 7, c;\n        c = a + b;\n        a = 10;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}\n// Java lesson 162: Variable Initialization",
        "خروجی نمونه:\n10 7 12\nتوضیح: اعلام، مقداردهی و تغییر مقدار متغیرها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(163,
        "Variable Assignment",
        "در این درس «Variable Assignment» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Assignment: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Assignment: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 7, c;\n        c = a + b;\n        a = 10;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}\n// Java lesson 163: Variable Assignment",
        "خروجی نمونه:\n10 7 12\nتوضیح: اعلام، مقداردهی و تغییر مقدار متغیرها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(164,
        "Multiple Variable Declaration",
        "در این درس «Multiple Variable Declaration» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Multiple Variable Declaration: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Multiple Variable Declaration: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 7, c;\n        c = a + b;\n        a = 10;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}\n// Java lesson 164: Multiple Variable Declaration",
        "خروجی نمونه:\n10 7 12\nتوضیح: اعلام، مقداردهی و تغییر مقدار متغیرها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(165,
        "Multiple Variable Assignment",
        "در این درس «Multiple Variable Assignment» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Multiple Variable Assignment: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Multiple Variable Assignment: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 7, c;\n        c = a + b;\n        a = 10;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}\n// Java lesson 165: Multiple Variable Assignment",
        "خروجی نمونه:\n10 7 12\nتوضیح: اعلام، مقداردهی و تغییر مقدار متغیرها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(166,
        "Variable Naming Rules",
        "در این درس «Variable Naming Rules» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Naming Rules: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Naming Rules: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int userAge = 25;\n        String firstName = \"Ali\";\n        final int MAX_SIZE = 10;\n        System.out.println(userAge + \" \" + firstName + \" \" + MAX_SIZE);\n    }\n}\n// Java lesson 166: Variable Naming Rules",
        "خروجی نمونه:\n25 Ali 10\nتوضیح: نام‌گذاری معتبر متغیرها در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(167,
        "Variable Identifiers",
        "در این درس «Variable Identifiers» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Identifiers: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Identifiers: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int userAge = 25;\n        String firstName = \"Ali\";\n        final int MAX_SIZE = 10;\n        System.out.println(userAge + \" \" + firstName + \" \" + MAX_SIZE);\n    }\n}\n// Java lesson 167: Variable Identifiers",
        "خروجی نمونه:\n25 Ali 10\nتوضیح: نام‌گذاری معتبر متغیرها در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(168,
        "Local Variables",
        "در این درس «Local Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Local Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Local Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int local = 7;\n        for (int i = 0; i < 3; i++) {\n            int insideLoop = i * 2;\n            System.out.println(insideLoop);\n        }\n        System.out.println(\"local = \" + local);\n    }\n}\n// Java lesson 168: Local Variables",
        "خروجی نمونه:\n0\n2\n4\nlocal = 7\nتوضیح: متغیر local فقط در محدوده بلوک خود قابل دسترسی است.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(169,
        "Instance Variables",
        "در این درس «Instance Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Instance Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Instance Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class Demo {\n        int value = 10;\n        int getValue() { return value; }\n    }\n\n    public static void main(String[] args) {\n        Demo d1 = new Demo();\n        Demo d2 = new Demo();\n        d1.value = 99;\n        System.out.println(d1.getValue() + \" / \" + d2.getValue());\n    }\n}\n// Java lesson 169: Instance Variables",
        "خروجی نمونه:\n99 / 10\nمتغیر نمونه به هر شی تعلق دارد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(170,
        "Static Variables",
        "در این درس «Static Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Static Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Static Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class Demo {\n        static int counter = 1;\n\n    }\n\n    public static void main(String[] args) {\n        Demo d1 = new Demo();\n        Demo d2 = new Demo();\n        Demo.counter++;\n        System.out.println(\"counter = \" + Demo.counter);\n    }\n}\n// Java lesson 170: Static Variables",
        "خروجی نمونه:\ncounter = 2\nمتغیر static بین همه اشیا مشترک است.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(171,
        "Class Variables",
        "در این درس «Class Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Class Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Class Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class Demo {\n        static int counter = 1;\n\n    }\n\n    public static void main(String[] args) {\n        Demo d1 = new Demo();\n        Demo d2 = new Demo();\n        Demo.counter++;\n        System.out.println(\"counter = \" + Demo.counter);\n    }\n}\n// Java lesson 171: Class Variables",
        "خروجی نمونه:\ncounter = 2\nمتغیر static بین همه اشیا مشترک است.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(172,
        "Reference Variables",
        "در این درس «Reference Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Reference Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Reference Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int primitive = 5;\n        String reference = \"Java\";\n        String alias = reference;\n        alias = alias + \" 27\";\n        System.out.println(primitive + \" / \" + reference + \" / \" + alias);\n    }\n}\n// Java lesson 172: Reference Variables",
        "خروجی نمونه:\n5 / Java / Java 27\nتوضیح: تفاوت متغیر primitive و reference.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(173,
        "Primitive Variables",
        "در این درس «Primitive Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Primitive Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Primitive Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int primitive = 5;\n        String reference = \"Java\";\n        String alias = reference;\n        alias = alias + \" 27\";\n        System.out.println(primitive + \" / \" + reference + \" / \" + alias);\n    }\n}\n// Java lesson 173: Primitive Variables",
        "خروجی نمونه:\n5 / Java / Java 27\nتوضیح: تفاوت متغیر primitive و reference.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(174,
        "Variable Scope",
        "در این درس «Variable Scope» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Scope: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Scope: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int outer = 1;\n        {\n            int inner = 2;\n            System.out.println(outer + inner);\n        }\n        System.out.println(\"outer = \" + outer);\n    }\n}\n// Java lesson 174: Variable Scope",
        "خروجی نمونه:\n3\nouter = 1\nتوضیح: دامنه و طول عمر متغیرها در بلوک‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(175,
        "Variable Lifetime",
        "در این درس «Variable Lifetime» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Lifetime: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Lifetime: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int outer = 1;\n        {\n            int inner = 2;\n            System.out.println(outer + inner);\n        }\n        System.out.println(\"outer = \" + outer);\n    }\n}\n// Java lesson 175: Variable Lifetime",
        "خروجی نمونه:\n3\nouter = 1\nتوضیح: دامنه و طول عمر متغیرها در بلوک‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(176,
        "Variable Shadowing",
        "در این درس «Variable Shadowing» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Shadowing: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Shadowing: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class Demo {\n        int value = 10;\n        void show() {\n            int value = 20;\n            System.out.println(\"داخلی: \" + value);\n            System.out.println(\"بیرونی: \" + this.value);\n        }\n    }\n\n    public static void main(String[] args) {\n        Demo d = new Demo();\n        d.show();\n    }\n}\n// Java lesson 176: Variable Shadowing",
        "خروجی نمونه:\nداخلی: 20\nبیرونی: 10\nتوضیح: متغیر داخلی متغیر بیرونی را سایه می‌کند.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(177,
        "Variable Reassignment",
        "در این درس «Variable Reassignment» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Reassignment: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Reassignment: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 7, c;\n        c = a + b;\n        a = 10;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}\n// Java lesson 177: Variable Reassignment",
        "خروجی نمونه:\n10 7 12\nتوضیح: اعلام، مقداردهی و تغییر مقدار متغیرها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(178,
        "Variable Initialization Rules",
        "در این درس «Variable Initialization Rules» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Initialization Rules: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Initialization Rules: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 7, c;\n        c = a + b;\n        a = 10;\n        System.out.println(a + \" \" + b + \" \" + c);\n    }\n}\n// Java lesson 178: Variable Initialization Rules",
        "خروجی نمونه:\n10 7 12\nتوضیح: اعلام، مقداردهی و تغییر مقدار متغیرها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(179,
        "Default Values",
        "در این درس «Default Values» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Default Values: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Default Values: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class Demo { int number; boolean flag; String text; }\n\n    public static void main(String[] args) {\n        Demo d = new Demo();\n        System.out.println(\"int: \" + d.number);\n        System.out.println(\"boolean: \" + d.flag);\n        System.out.println(\"String: \" + d.text);\n    }\n}\n// Java lesson 179: Default Values",
        "خروجی نمونه:\nint: 0\nboolean: false\nString: null\nتوضیح: مقادیر پیش‌فرض فیلدهای مقداردهی‌نشده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(180,
        "final Variables",
        "در این درس «final Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["final Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "final Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        final int MAX_USERS = 100;\n        int count = 0;\n        count++;\n        System.out.println(\"MAX_USERS = \" + MAX_USERS);\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 180: final Variables",
        "خروجی نمونه:\nMAX_USERS = 100\ncount = 1\nتوضیح: مقدار final پس از مقداردهی قابل تغییر نیست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(181,
        "Constants",
        "در این درس «Constants» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Constants: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Constants: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        final int MAX_USERS = 100;\n        int count = 0;\n        count++;\n        System.out.println(\"MAX_USERS = \" + MAX_USERS);\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 181: Constants",
        "خروجی نمونه:\nMAX_USERS = 100\ncount = 1\nتوضیح: مقدار final پس از مقداردهی قابل تغییر نیست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(182,
        "static final Variables",
        "در این درس «static final Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["static final Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "static final Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static final double PI = 3.14159;\n\n    public static void main(String[] args) {\n        int count = 0;\n        count++;\n        System.out.println(\"PI = \" + PI);\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 182: static final Variables",
        "خروجی نمونه:\nPI = 3.14159\ncount = 1\nتوضیح: مقدار final پس از مقداردهی قابل تغییر نیست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(183,
        "Constant Naming Conventions",
        "در این درس «Constant Naming Conventions» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Constant Naming Conventions: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Constant Naming Conventions: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        final int MAX_USERS = 100;\n        int count = 0;\n        count++;\n        System.out.println(\"MAX_USERS = \" + MAX_USERS);\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 183: Constant Naming Conventions",
        "خروجی نمونه:\nMAX_USERS = 100\ncount = 1\nتوضیح: مقدار final پس از مقداردهی قابل تغییر نیست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(184,
        "Effectively Final Variables",
        "در این درس «Effectively Final Variables» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Effectively Final Variables: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Effectively Final Variables: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        final int MAX_USERS = 100;\n        int count = 0;\n        count++;\n        System.out.println(\"MAX_USERS = \" + MAX_USERS);\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 184: Effectively Final Variables",
        "خروجی نمونه:\nMAX_USERS = 100\ncount = 1\nتوضیح: مقدار final پس از مقداردهی قابل تغییر نیست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(185,
        "var Local Variable Type Inference",
        "در این درس «var Local Variable Type Inference» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["var Local Variable Type Inference: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "var Local Variable Type Inference: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        var name = \"Java\";\n        var version = 27;\n        var list = new ArrayList<String>();\n        list.add(name);\n        System.out.println(version + \" \" + list);\n    }\n}\n// Java lesson 185: var Local Variable Type Inference",
        "خروجی نمونه:\n27 [Java]\nنوع var در زمان کامپایل استنتاج می‌شود.\nتوضیح: استنتاج نوع محلی با var.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(186,
        "Type Inference Limitations",
        "در این درس «Type Inference Limitations» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Type Inference Limitations: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Type Inference Limitations: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        var name = \"Java\";\n        var version = 27;\n        var list = new ArrayList<String>();\n        list.add(name);\n        System.out.println(version + \" \" + list);\n    }\n}\n// Java lesson 186: Type Inference Limitations",
        "خروجی نمونه:\n27 [Java]\nنوع var در زمان کامپایل استنتاج می‌شود.\nتوضیح: استنتاج نوع محلی با var.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(187,
        "Variable Best Practices",
        "در این درس «Variable Best Practices» را بررسی می‌کنیم. در ادامه متغیرها و ثابت‌ها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Variable Best Practices: شناخت مفاهیم بنیادی متغیرها و ثابت‌ها و تفاوت آن با مفاهیم نزدیک.", "Variable Best Practices: الگوهای درست استفاده از متغیرها و ثابت‌ها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین متغیرها و ثابت‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int count = 1;\n        count = count + 1;\n        final int LIMIT = 10;\n        System.out.println(\"count = \" + count + \"، LIMIT = \" + LIMIT);\n    }\n}\n// Java lesson 187: Variable Best Practices",
        "خروجی نمونه:\ncount = 2، LIMIT = 10\nتوضیح: مفهوم «Variable Best Practices» در متغیرها و ثابت‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار متغیرها و ثابت‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

})();
