(function () {
    const add = javaGroup("13. Java Loops");

    add(421,
        "Java Loops",
        "در این درس «Java Loops» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Loops: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Java Loops: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(i);\n        }\n    }\n}\n// Java lesson 421: Java Loops",
        "خروجی نمونه:\n1\n2\n3\nتوضیح: مفهوم «Java Loops» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(422,
        "while Loop",
        "در این درس «while Loop» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["while Loop: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "while Loop: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int i = 1;\n        while (i <= 3) {\n            System.out.println(i);\n            i++;\n        }\n    }\n}\n// Java lesson 422: while Loop",
        "خروجی نمونه:\n1\n2\n3\nتوضیح: مفهوم «while Loop» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(423,
        "do...while Loop",
        "در این درس «do...while Loop» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["do...while Loop: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "do...while Loop: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int i = 1;\n        do {\n            System.out.println(i);\n            i++;\n        } while (i <= 3);\n    }\n}\n// Java lesson 423: do...while Loop",
        "خروجی نمونه:\n1\n2\n3\nتوضیح: مفهوم «do...while Loop» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(424,
        "for Loop",
        "در این درس «for Loop» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["for Loop: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "for Loop: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 4; i++) {\n            System.out.println(i * 2);\n        }\n    }\n}\n// Java lesson 424: for Loop",
        "خروجی نمونه:\n0\n2\n4\n6\nتوضیح: مفهوم «for Loop» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(425,
        "Traditional for Loop",
        "در این درس «Traditional for Loop» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Traditional for Loop: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Traditional for Loop: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 2; i <= 6; i += 2) {\n            System.out.println(i);\n        }\n    }\n}\n// Java lesson 425: Traditional for Loop",
        "خروجی نمونه:\n2\n4\n6\nتوضیح: مفهوم «Traditional for Loop» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(426,
        "Enhanced for Loop",
        "در این درس «Enhanced for Loop» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Enhanced for Loop: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Enhanced for Loop: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {3, 5, 7};\n        for (int number : numbers) {\n            System.out.println(number);\n        }\n    }\n}\n// Java lesson 426: Enhanced for Loop",
        "خروجی نمونه:\n3\n5\n7\nتوضیح: مفهوم «Enhanced for Loop» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(427,
        "for-each Loop",
        "در این درس «for-each Loop» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["for-each Loop: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "for-each Loop: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = List.of(\"Ali\", \"Sara\");\n        for (String name : names) {\n            System.out.println(name);\n        }\n    }\n}\n// Java lesson 427: for-each Loop",
        "خروجی نمونه:\nAli\nSara\nتوضیح: مفهوم «for-each Loop» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(428,
        "Nested Loops",
        "در این درس «Nested Loops» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nested Loops: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Nested Loops: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 2; i++) {\n            for (int j = 1; j <= 3; j++) {\n                System.out.print(i * j + \" \");\n            }\n            System.out.println();\n        }\n    }\n}\n// Java lesson 428: Nested Loops",
        "خروجی نمونه:\n1 2 3 \n2 4 6 \nتوضیح: مفهوم «Nested Loops» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(429,
        "Infinite Loops",
        "در این درس «Infinite Loops» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Infinite Loops: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Infinite Loops: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int count = 0;\n        while (true) {\n            count++;\n            if (count == 3) break;\n        }\n        System.out.println(count);\n    }\n}\n// Java lesson 429: Infinite Loops",
        "خروجی نمونه:\n3\nتوضیح: مفهوم «Infinite Loops» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(430,
        "Loop Conditions",
        "در این درس «Loop Conditions» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Loop Conditions: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Loop Conditions: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 100 && sum < 10; i++) {\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}\n// Java lesson 430: Loop Conditions",
        "خروجی نمونه:\n10\nتوضیح: مفهوم «Loop Conditions» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(431,
        "Loop Initialization",
        "در این درس «Loop Initialization» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Loop Initialization: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Loop Initialization: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 10; i > 0; i--) {\n            System.out.println(i);\n        }\n    }\n}\n// Java lesson 431: Loop Initialization",
        "خروجی نمونه:\n10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nتوضیح: مفهوم «Loop Initialization» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(432,
        "Loop Update Expressions",
        "در این درس «Loop Update Expressions» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Loop Update Expressions: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Loop Update Expressions: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 20; i += 5) {\n            System.out.println(i);\n        }\n    }\n}\n// Java lesson 432: Loop Update Expressions",
        "خروجی نمونه:\n0\n5\n10\n15\nتوضیح: مفهوم «Loop Update Expressions» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(433,
        "break Statement",
        "در این درس «break Statement» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["break Statement: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "break Statement: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i == 3) break;\n            System.out.println(i);\n        }\n    }\n}\n// Java lesson 433: break Statement",
        "خروجی نمونه:\n1\n2\nتوضیح: مفهوم «break Statement» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(434,
        "continue Statement",
        "در این درس «continue Statement» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["continue Statement: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "continue Statement: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i % 2 == 0) continue;\n            System.out.println(i);\n        }\n    }\n}\n// Java lesson 434: continue Statement",
        "خروجی نمونه:\n1\n3\n5\nتوضیح: مفهوم «continue Statement» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(435,
        "Labeled break",
        "در این درس «Labeled break» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Labeled break: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Labeled break: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        outer:\n        for (int i = 0; i < 3; i++) {\n            for (int j = 0; j < 3; j++) {\n                if (i == 1 && j == 1) break outer;\n                System.out.println(i + \",\" + j);\n            }\n        }\n    }\n}\n// Java lesson 435: Labeled break",
        "خروجی نمونه:\n0,0\n0,1\n0,2\n1,0\nتوضیح: مفهوم «Labeled break» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(436,
        "Labeled continue",
        "در این درس «Labeled continue» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Labeled continue: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Labeled continue: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        outer:\n        for (int i = 0; i < 3; i++) {\n            for (int j = 0; j < 3; j++) {\n                if (j == 1) continue outer;\n                System.out.println(i + \",\" + j);\n            }\n        }\n    }\n}\n// Java lesson 436: Labeled continue",
        "خروجی نمونه:\n0,0\n1,0\n2,0\nتوضیح: مفهوم «Labeled continue» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(437,
        "Loop Control",
        "در این درس «Loop Control» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Loop Control: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Loop Control: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 5; i++) {\n            if (i == 1) continue;\n            if (i == 4) break;\n            System.out.println(i);\n        }\n    }\n}\n// Java lesson 437: Loop Control",
        "خروجی نمونه:\n0\n2\n3\nتوضیح: مفهوم «Loop Control» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(438,
        "Iteration",
        "در این درس «Iteration» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Iteration: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Iteration: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(2, 4, 6);\n        int sum = 0;\n        for (int n : numbers) sum += n;\n        System.out.println(sum);\n    }\n}\n// Java lesson 438: Iteration",
        "خروجی نمونه:\n12\nتوضیح: مفهوم «Iteration» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(439,
        "Looping Through Arrays",
        "در این درس «Looping Through Arrays» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Looping Through Arrays: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Looping Through Arrays: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] names = {\"Ali\", \"Sara\", \"Reza\"};\n        for (int i = 0; i < names.length; i++) {\n            System.out.println(names[i]);\n        }\n    }\n}\n// Java lesson 439: Looping Through Arrays",
        "خروجی نمونه:\nAli\nSara\nReza\nتوضیح: مفهوم «Looping Through Arrays» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(440,
        "Looping Through Collections",
        "در این درس «Looping Through Collections» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Looping Through Collections: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Looping Through Collections: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> values = List.of(1, 2, 3);\n        for (int value : values) {\n            System.out.println(value * 10);\n        }\n    }\n}\n// Java lesson 440: Looping Through Collections",
        "خروجی نمونه:\n10\n20\n30\nتوضیح: مفهوم «Looping Through Collections» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(441,
        "Looping Through Strings",
        "در این درس «Looping Through Strings» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Looping Through Strings: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Looping Through Strings: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java\";\n        for (char ch : text.toCharArray()) {\n            System.out.println(ch);\n        }\n    }\n}\n// Java lesson 441: Looping Through Strings",
        "خروجی نمونه:\nJ\na\nv\na\nتوضیح: مفهوم «Looping Through Strings» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(442,
        "Loop Performance",
        "در این درس «Loop Performance» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Loop Performance: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Loop Performance: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 0; i < 1_000_000; i++) {\n            sum += i;\n        }\n        System.out.println(sum);\n    }\n}\n// Java lesson 442: Loop Performance",
        "خروجی نمونه:\n499999500000\nتوضیح: مفهوم «Loop Performance» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

    add(443,
        "Loop Best Practices",
        "در این درس «Loop Best Practices» را بررسی می‌کنیم. در این بخش حلقه‌ها و تکرار را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Loop Best Practices: مفاهیم اصلی حلقه‌ها و تکرار و قواعد پایه آن در Java.", "Loop Best Practices: نکات عملی حلقه‌ها و تکرار برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین حلقه‌ها و تکرار با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {5, 2, 8};\n        int max = numbers[0];\n        for (int number : numbers) {\n            max = Math.max(max, number);\n        }\n        System.out.println(max);\n    }\n}\n// Java lesson 443: Loop Best Practices",
        "خروجی نمونه:\n8\nتوضیح: مفهوم «Loop Best Practices» در حلقه‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار حلقه‌ها و تکرار را با ورودی‌های مختلف بسنجید.",
        "java");

})();
