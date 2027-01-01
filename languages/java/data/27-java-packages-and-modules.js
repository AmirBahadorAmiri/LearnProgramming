(function () {
    const add = javaGroup("27. Java Packages and Modules");

    add(794,
        "Java Packages",
        "در این درس «Java Packages» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Packages: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Java Packages: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(String.class.getPackageName());\n    }\n}\n// Java lesson 794: Java Packages",
        "خروجی نمونه:\njava.lang\nتوضیح: بسته‌ها کلاس‌ها را گروه‌بندی می‌کنند.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(795,
        "Package Declaration",
        "در این درس «Package Declaration» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Package Declaration: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Package Declaration: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "package com.example.app;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getPackageName());\n    }\n}\n// Java lesson 795: Package Declaration",
        "خروجی نمونه:\nخروجی نمونه:\ncom.example.app\nتوضیح: اعلام بسته با package در ابتدای فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(796,
        "Package Naming Conventions",
        "در این درس «Package Naming Conventions» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Package Naming Conventions: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Package Naming Conventions: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "package com.example.app;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"نام بسته با حروف کوچک و دامنه معکوس\");\n    }\n}\n// Java lesson 796: Package Naming Conventions",
        "خروجی نمونه:\nخروجی نمونه:\nنام بسته با حروف کوچک و دامنه معکوس\nتوضیح: قاعده نام‌گذاری بسته‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(797,
        "Import Statements",
        "در این درس «Import Statements» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Import Statements: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Import Statements: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"Java\");\n        System.out.println(list);\n    }\n}\n// Java lesson 797: Import Statements",
        "خروجی نمونه:\n[Java]\nتوضیح: وارد کردن کلاس‌ها با import Statements.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(798,
        "Single-Type Import",
        "در این درس «Single-Type Import» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Single-Type Import: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Single-Type Import: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.List;\nimport java.util.ArrayList;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"Java\");\n        System.out.println(list);\n    }\n}\n// Java lesson 798: Single-Type Import",
        "خروجی نمونه:\n[Java]\nتوضیح: وارد کردن یک کلاس مشخص با import.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(799,
        "On-Demand Import",
        "در این درس «On-Demand Import» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["On-Demand Import: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "On-Demand Import: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        Collections.addAll(list, \"a\", \"b\");\n        System.out.println(list);\n    }\n}\n// Java lesson 799: On-Demand Import",
        "خروجی نمونه:\n[a, b]\nتوضیح: وارد کردن همه کلاس‌های یک بسته با *.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(800,
        "Static Imports",
        "در این درس «Static Imports» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Static Imports: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Static Imports: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import static java.lang.Math.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(sqrt(16));\n        System.out.println(PI);\n    }\n}\n// Java lesson 800: Static Imports",
        "خروجی نمونه:\n4.0\n3.141592653589793\nتوضیح: وارد کردن اعضای static با import static.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(801,
        "Fully Qualified Class Names",
        "در این درس «Fully Qualified Class Names» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Fully Qualified Class Names: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Fully Qualified Class Names: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        java.util.List<String> list = new java.util.ArrayList<>();\n        list.add(\"Java\");\n        System.out.println(list);\n    }\n}\n// Java lesson 801: Fully Qualified Class Names",
        "خروجی نمونه:\n[Java]\nتوضیح: استفاده از نام کامل کلاس بدون import.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(802,
        "Package Organization",
        "در این درس «Package Organization» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Package Organization: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Package Organization: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "com/example/app/\n├── Main.java\n├── model/User.java\n├── service/UserService.java\n└── repository/UserRepository.java\n# Java lesson 802: Package Organization",
        "خروجی نمونه:\nساختار بسته‌ها بر اساس مسئولیت\npackage com.example.app;\nتوضیح: سازمان‌دهی بسته‌ها در پروژه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "text");

    add(803,
        "Built-In Packages",
        "در این درس «Built-In Packages» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Built-In Packages: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Built-In Packages: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        String text = \"Java\";\n        int length = text.length();\n        System.out.println(text + \" \" + length);\n    }\n}\n// Java lesson 803: Built-In Packages",
        "خروجی نمونه:\nJava 4\nتوضیح: استفاده از بسته java.lang که به‌صورت خودکار import می‌شود.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(804,
        "java.lang",
        "در این درس «java.lang» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.lang: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.lang: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        String text = \"Java\";\n        int length = text.length();\n        System.out.println(text + \" \" + length);\n    }\n}\n// Java lesson 804: java.lang",
        "خروجی نمونه:\nJava 4\nتوضیح: استفاده از بسته java.lang که به‌صورت خودکار import می‌شود.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(805,
        "java.util",
        "در این درس «java.util» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.util: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.util: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = List.of(\"a\", \"b\");\n        System.out.println(list);\n    }\n}\n// Java lesson 805: java.util",
        "خروجی نمونه:\n[a, b]\nتوضیح: استفاده از کلاس‌های java.util.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(806,
        "java.io",
        "در این درس «java.io» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.io: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.io: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.io.File.separator);\n    }\n}\n// Java lesson 806: java.io",
        "خروجی نمونه:\n/\nتوضیح: استفاده از کلاس File در java.io.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(807,
        "java.nio",
        "در این درس «java.nio» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.nio: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.nio: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.nio.file.Path.of(\"data.txt\").getFileName());\n    }\n}\n// Java lesson 807: java.nio",
        "خروجی نمونه:\ndata.txt\nتوضیح: کار با Path در java.nio.file.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(808,
        "java.time",
        "در این درس «java.time» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.time: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.time: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.time.LocalDate.of(2026, 1, 1));\n    }\n}\n// Java lesson 808: java.time",
        "خروجی نمونه:\n2026-01-01\nتوضیح: کار با تاریخ در java.time.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(809,
        "java.net",
        "در این درس «java.net» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.net: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.net: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.net.URI.create(\"https://example.com\").getHost());\n    }\n}\n// Java lesson 809: java.net",
        "خروجی نمونه:\nexample.com\nتوضیح: کار با URI در java.net.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(810,
        "java.math",
        "در این درس «java.math» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.math: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.math: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.math.BigInteger.valueOf(2).pow(10));\n    }\n}\n// Java lesson 810: java.math",
        "خروجی نمونه:\n1024\nتوضیح: کار با BigInteger در java.math.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(811,
        "java.text",
        "در این درس «java.text» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.text: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.text: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(java.text.NumberFormat.getInstance().format(1234.5));\n    }\n}\n// Java lesson 811: java.text",
        "خروجی نمونه:\n1,234.5\nتوضیح: قالب‌بندی عدد در java.text.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(812,
        "java.security",
        "در این درس «java.security» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["java.security: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "java.security: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) throws Exception {\n        System.out.println(java.security.MessageDigest.getInstance(\"SHA-256\") != null);\n    }\n}\n// Java lesson 812: java.security",
        "خروجی نمونه:\ntrue\nتوضیح: استفاده از کلاس‌های امنیتی java.security.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(813,
        "Package Access",
        "در این درس «Package Access» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Package Access: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Package Access: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "com/example/app/\n├── Main.java\n├── model/User.java\n├── service/UserService.java\n└── repository/UserRepository.java\n# Java lesson 813: Package Access",
        "خروجی نمونه:\nساختار بسته‌ها بر اساس مسئولیت\npackage com.example.app;\nتوضیح: سازمان‌دهی بسته‌ها در پروژه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "text");

    add(814,
        "Package Hierarchy",
        "در این درس «Package Hierarchy» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Package Hierarchy: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Package Hierarchy: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "com/example/app/\n├── Main.java\n├── model/User.java\n├── service/UserService.java\n└── repository/UserRepository.java\n# Java lesson 814: Package Hierarchy",
        "خروجی نمونه:\nساختار بسته‌ها بر اساس مسئولیت\npackage com.example.app;\nتوضیح: سازمان‌دهی بسته‌ها در پروژه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "text");

    add(815,
        "Creating Custom Packages",
        "در این درس «Creating Custom Packages» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Creating Custom Packages: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Creating Custom Packages: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "com/example/app/\n├── Main.java\n├── model/User.java\n├── service/UserService.java\n└── repository/UserRepository.java\n# Java lesson 815: Creating Custom Packages",
        "خروجی نمونه:\nساختار بسته‌ها بر اساس مسئولیت\npackage com.example.app;\nتوضیح: سازمان‌دهی بسته‌ها در پروژه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "text");

    add(816,
        "Java Modules",
        "در این درس «Java Modules» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Modules: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Java Modules: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires java.base;\n    exports com.example.api;\n}\n// Java lesson 816: Java Modules",
        "خروجی نمونه:\nخروجی نمونه:\nmodule com.example.app تعریف شد.\nتوضیح: اعلان ماژول در module-info.java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(817,
        "Java Platform Module System",
        "در این درس «Java Platform Module System» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Platform Module System: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Java Platform Module System: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires java.base;\n    exports com.example.api;\n}\n// Java lesson 817: Java Platform Module System",
        "خروجی نمونه:\nخروجی نمونه:\nmodule com.example.app تعریف شد.\nتوضیح: اعلان ماژول در module-info.java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(818,
        "Module Declaration",
        "در این درس «Module Declaration» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Module Declaration: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Module Declaration: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires java.base;\n    exports com.example.api;\n}\n// Java lesson 818: Module Declaration",
        "خروجی نمونه:\nخروجی نمونه:\nmodule com.example.app تعریف شد.\nتوضیح: اعلان ماژول در module-info.java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(819,
        "module-info.java",
        "در این درس «module-info.java» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["module-info.java: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "module-info.java: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires java.base;\n    exports com.example.api;\n}\n// Java lesson 819: module-info.java",
        "خروجی نمونه:\nخروجی نمونه:\nmodule com.example.app تعریف شد.\nتوضیح: اعلان ماژول در module-info.java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(820,
        "requires Directive",
        "در این درس «requires Directive» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["requires Directive: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "requires Directive: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires transitive java.sql;\n    requires static java.logging;\n}\n// Java lesson 820: requires Directive",
        "خروجی نمونه:\nخروجی نمونه:\nوابستگی Module اعلام شد.\nتوضیح: دستور requires در درس «requires Directive».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(821,
        "exports Directive",
        "در این درس «exports Directive» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["exports Directive: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "exports Directive: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    exports com.example.api;\n    opens com.example.model to java.base;\n    uses com.example.Service;\n    provides com.example.Service with com.example.ServiceImpl;\n}\n// Java lesson 821: exports Directive",
        "خروجی نمونه:\nخروجی نمونه:\nدستورهای دسترسی Module تنظیم شدند.\nتوضیح: دستور Module در درس «exports Directive».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(822,
        "opens Directive",
        "در این درس «opens Directive» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["opens Directive: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "opens Directive: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    exports com.example.api;\n    opens com.example.model to java.base;\n    uses com.example.Service;\n    provides com.example.Service with com.example.ServiceImpl;\n}\n// Java lesson 822: opens Directive",
        "خروجی نمونه:\nخروجی نمونه:\nدستورهای دسترسی Module تنظیم شدند.\nتوضیح: دستور Module در درس «opens Directive».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(823,
        "uses Directive",
        "در این درس «uses Directive» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["uses Directive: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "uses Directive: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    exports com.example.api;\n    opens com.example.model to java.base;\n    uses com.example.Service;\n    provides com.example.Service with com.example.ServiceImpl;\n}\n// Java lesson 823: uses Directive",
        "خروجی نمونه:\nخروجی نمونه:\nدستورهای دسترسی Module تنظیم شدند.\nتوضیح: دستور Module در درس «uses Directive».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(824,
        "provides Directive",
        "در این درس «provides Directive» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["provides Directive: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "provides Directive: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    exports com.example.api;\n    opens com.example.model to java.base;\n    uses com.example.Service;\n    provides com.example.Service with com.example.ServiceImpl;\n}\n// Java lesson 824: provides Directive",
        "خروجی نمونه:\nخروجی نمونه:\nدستورهای دسترسی Module تنظیم شدند.\nتوضیح: دستور Module در درس «provides Directive».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(825,
        "transitive Modifier",
        "در این درس «transitive Modifier» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["transitive Modifier: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "transitive Modifier: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires transitive java.sql;\n    requires static java.logging;\n}\n// Java lesson 825: transitive Modifier",
        "خروجی نمونه:\nخروجی نمونه:\nوابستگی Module اعلام شد.\nتوضیح: دستور requires در درس «transitive Modifier».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(826,
        "static Module Dependencies",
        "در این درس «static Module Dependencies» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["static Module Dependencies: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "static Module Dependencies: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires transitive java.sql;\n    requires static java.logging;\n}\n// Java lesson 826: static Module Dependencies",
        "خروجی نمونه:\nخروجی نمونه:\nوابستگی Module اعلام شد.\nتوضیح: دستور requires در درس «static Module Dependencies».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(827,
        "Automatic Modules",
        "در این درس «Automatic Modules» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Automatic Modules: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Automatic Modules: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "jar --create --file app.jar -C classes .\njava --module-path libs:app.jar --module app/com.example.Main\n# Java lesson 827: Automatic Modules",
        "خروجی نمونه:\njar معمولی به Automatic Module تبدیل می‌شود.\nclasspath در Unnamed Module قرار دارد.\nتوضیح: ماژول خودکار و بی‌نام.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "text");

    add(828,
        "Unnamed Modules",
        "در این درس «Unnamed Modules» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Unnamed Modules: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Unnamed Modules: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "jar --create --file app.jar -C classes .\njava --module-path libs:app.jar --module app/com.example.Main\n# Java lesson 828: Unnamed Modules",
        "خروجی نمونه:\njar معمولی به Automatic Module تبدیل می‌شود.\nclasspath در Unnamed Module قرار دارد.\nتوضیح: ماژول خودکار و بی‌نام.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "text");

    add(829,
        "Named Modules",
        "در این درس «Named Modules» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Named Modules: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Named Modules: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "module com.example.app {\n    requires java.sql;\n    exports com.example.api;\n}\n// Java lesson 829: Named Modules",
        "خروجی نمونه:\nخروجی نمونه:\nماژول نام‌دار com.example.app\nتوضیح: اعلام یک ماژول نام‌دار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(830,
        "Module Path",
        "در این درس «Module Path» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Module Path: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Module Path: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java --module-path mods --module com.example.app/com.example.Main\n# Java lesson 830: Module Path",
        "خروجی نمونه:\nسلام از ماژول\nتوضیح: اجرای برنامه با module-path.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(831,
        "Classpath vs Module Path",
        "در این درس «Classpath vs Module Path» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Classpath vs Module Path: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Classpath vs Module Path: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java --module-path mods --module com.example.app/com.example.Main\n# Java lesson 831: Classpath vs Module Path",
        "خروجی نمونه:\nسلام از ماژول\nتوضیح: اجرای برنامه با module-path.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(832,
        "Modular JAR Files",
        "در این درس «Modular JAR Files» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Modular JAR Files: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Modular JAR Files: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java --module-path mods --module com.example.app/com.example.Main\n# Java lesson 832: Modular JAR Files",
        "خروجی نمونه:\nسلام از ماژول\nتوضیح: اجرای برنامه با module-path.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(833,
        "jlink",
        "در این درس «jlink» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["jlink: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "jlink: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "jlink --add-modules java.base --output myjre\n# Java lesson 833: jlink",
        "خروجی نمونه:\nmyjre ساخته شد.\nتوضیح: ساخت runtime سفارشی با jlink.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(834,
        "jmod",
        "در این درس «jmod» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["jmod: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "jmod: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "jmod create --class-path mods/com.example.jar com.example.jmod\n# Java lesson 834: jmod",
        "خروجی نمونه:\ncom.example.jmod ساخته شد.\nتوضیح: ساخت فایل jmod.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(835,
        "Module Best Practices",
        "در این درس «Module Best Practices» را بررسی می‌کنیم. در ادامه Packageها و Moduleها را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Module Best Practices: شناخت مفاهیم بنیادی Packageها و Moduleها و تفاوت آن با مفاهیم نزدیک.", "Module Best Practices: الگوهای درست استفاده از Packageها و Moduleها و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Packageها و Moduleها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(\"Java\", \"27\"));\n    }\n}\n// Java lesson 835: Module Best Practices",
        "خروجی نمونه:\n[Java, 27]\nتوضیح: مفهوم «Module Best Practices» در Packageها و Moduleهای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Packageها و Moduleها را با ورودی‌های مختلف بسنجید.",
        "java");

})();
