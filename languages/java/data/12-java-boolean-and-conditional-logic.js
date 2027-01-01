(function () {
    const add = javaGroup("12. Java Boolean and Conditional Logic");

    add(396,
        "Java Boolean",
        "در این درس «Java Boolean» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Boolean: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Java Boolean: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        boolean ok = true;\n        boolean failed = false;\n        System.out.println(ok + \" \" + failed);\n    }\n}\n// Java lesson 396: Java Boolean",
        "خروجی نمونه:\ntrue false\nتوضیح: منطق شرطی در درس «Java Boolean».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(397,
        "Boolean Values",
        "در این درس «Boolean Values» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Boolean Values: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Boolean Values: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        boolean active = true;\n        System.out.println(!active);\n    }\n}\n// Java lesson 397: Boolean Values",
        "خروجی نمونه:\nfalse\nتوضیح: منطق شرطی در درس «Boolean Values».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(398,
        "Boolean Expressions",
        "در این درس «Boolean Expressions» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Boolean Expressions: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Boolean Expressions: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        boolean adult = age >= 18 && age < 120;\n        System.out.println(adult);\n    }\n}\n// Java lesson 398: Boolean Expressions",
        "خروجی نمونه:\ntrue\nتوضیح: منطق شرطی در درس «Boolean Expressions».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(399,
        "Boolean Wrapper Class",
        "در این درس «Boolean Wrapper Class» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Boolean Wrapper Class: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Boolean Wrapper Class: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        Boolean value = Boolean.valueOf(\"true\");\n        System.out.println(value);\n    }\n}\n// Java lesson 399: Boolean Wrapper Class",
        "خروجی نمونه:\ntrue\nتوضیح: منطق شرطی در درس «Boolean Wrapper Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(400,
        "Boolean Logical Operations",
        "در این درس «Boolean Logical Operations» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Boolean Logical Operations: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Boolean Logical Operations: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        boolean a = true, b = false;\n        System.out.println(a && !b);\n        System.out.println(a || b);\n    }\n}\n// Java lesson 400: Boolean Logical Operations",
        "خروجی نمونه:\ntrue\ntrue\nتوضیح: منطق شرطی در درس «Boolean Logical Operations».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(401,
        "Java Conditions",
        "در این درس «Java Conditions» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Conditions: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Java Conditions: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int score = 82;\n        if (score >= 50) System.out.println(\"قبول\");\n    }\n}\n// Java lesson 401: Java Conditions",
        "خروجی نمونه:\nقبول\nتوضیح: منطق شرطی در درس «Java Conditions».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(402,
        "if Statement",
        "در این درس «if Statement» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["if Statement: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "if Statement: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int temperature = 30;\n        if (temperature > 25) {\n            System.out.println(\"گرم است\");\n        }\n    }\n}\n// Java lesson 402: if Statement",
        "خروجی نمونه:\nگرم است\nتوضیح: منطق شرطی در درس «if Statement».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(403,
        "if...else Statement",
        "در این درس «if...else Statement» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["if...else Statement: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "if...else Statement: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int number = 7;\n        if (number % 2 == 0) {\n            System.out.println(\"زوج\");\n        } else {\n            System.out.println(\"فرد\");\n        }\n    }\n}\n// Java lesson 403: if...else Statement",
        "خروجی نمونه:\nفرد\nتوضیح: منطق شرطی در درس «if...else Statement».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(404,
        "if...else if Statement",
        "در این درس «if...else if Statement» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["if...else if Statement: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "if...else if Statement: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int score = 75;\n        if (score >= 90) System.out.println(\"A\");\n        else if (score >= 60) System.out.println(\"B\");\n        else System.out.println(\"C\");\n    }\n}\n// Java lesson 404: if...else if Statement",
        "خروجی نمونه:\nB\nتوضیح: منطق شرطی در درس «if...else if Statement».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(405,
        "Nested if Statements",
        "در این درس «Nested if Statements» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Nested if Statements: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Nested if Statements: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        boolean member = true;\n        if (age >= 18) {\n            if (member) System.out.println(\"ورود آزاد است\");\n        }\n    }\n}\n// Java lesson 405: Nested if Statements",
        "خروجی نمونه:\nورود آزاد است\nتوضیح: منطق شرطی در درس «Nested if Statements».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(406,
        "Conditional Expressions",
        "در این درس «Conditional Expressions» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Conditional Expressions: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Conditional Expressions: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int a = 5, b = 9;\n        int max = a > b ? a : b;\n        System.out.println(max);\n    }\n}\n// Java lesson 406: Conditional Expressions",
        "خروجی نمونه:\n9\nتوضیح: منطق شرطی در درس «Conditional Expressions».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(407,
        "Ternary Operator",
        "در این درس «Ternary Operator» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Ternary Operator: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Ternary Operator: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int age = 15;\n        System.out.println(age >= 18 ? \"بزرگسال\" : \"نوجوان\");\n    }\n}\n// Java lesson 407: Ternary Operator",
        "خروجی نمونه:\nنوجوان\nتوضیح: منطق شرطی در درس «Ternary Operator».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(408,
        "switch Statement",
        "در این درس «switch Statement» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["switch Statement: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "switch Statement: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int day = 3;\n        switch (day) {\n            case 1: System.out.println(\"شنبه\"); break;\n            case 2: System.out.println(\"یکشنبه\"); break;\n            case 3: System.out.println(\"دوشنبه\"); break;\n            default: System.out.println(\"روز دیگر\");\n        }\n    }\n}\n// Java lesson 408: switch Statement",
        "خروجی نمونه:\nدوشنبه\nتوضیح: منطق شرطی در درس «switch Statement».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(409,
        "switch Case Labels",
        "در این درس «switch Case Labels» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["switch Case Labels: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "switch Case Labels: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        String color = \"green\";\n        switch (color) {\n            case \"red\": System.out.println(\"توقف\"); break;\n            case \"green\": System.out.println(\"حرکت\"); break;\n            default: System.out.println(\"نامشخص\");\n        }\n    }\n}\n// Java lesson 409: switch Case Labels",
        "خروجی نمونه:\nحرکت\nتوضیح: منطق شرطی در درس «switch Case Labels».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(410,
        "default Case",
        "در این درس «default Case» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["default Case: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "default Case: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int value = 5;\n        switch (value) {\n            case 1: System.out.println(\"یک\"); break;\n            default: System.out.println(\"مقدار دیگر\");\n        }\n    }\n}\n// Java lesson 410: default Case",
        "خروجی نمونه:\nمقدار دیگر\nتوضیح: منطق شرطی در درس «default Case».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(411,
        "break in switch",
        "در این درس «break in switch» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["break in switch: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "break in switch: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int n = 2;\n        switch (n) {\n            case 2: System.out.println(\"دو\"); break;\n            default: System.out.println(\"سایر\");\n        }\n    }\n}\n// Java lesson 411: break in switch",
        "خروجی نمونه:\nدو\nتوضیح: منطق شرطی در درس «break in switch».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(412,
        "Fall-Through Behavior",
        "در این درس «Fall-Through Behavior» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Fall-Through Behavior: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Fall-Through Behavior: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int n = 1;\n        switch (n) {\n            case 1: System.out.println(\"یک\");\n            case 2: System.out.println(\"دو\"); break;\n            default: System.out.println(\"سایر\");\n        }\n    }\n}\n// Java lesson 412: Fall-Through Behavior",
        "خروجی نمونه:\nیک\nدو\nتوضیح: منطق شرطی در درس «Fall-Through Behavior».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(413,
        "Multiple Case Labels",
        "در این درس «Multiple Case Labels» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Multiple Case Labels: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Multiple Case Labels: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        char grade = 'B';\n        switch (grade) {\n            case 'A': case 'B':\n                System.out.println(\"عالی\"); break;\n            default: System.out.println(\"معمولی\");\n        }\n    }\n}\n// Java lesson 413: Multiple Case Labels",
        "خروجی نمونه:\nعالی\nتوضیح: منطق شرطی در درس «Multiple Case Labels».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(414,
        "switch Expressions",
        "در این درس «switch Expressions» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["switch Expressions: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "switch Expressions: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int day = 2;\n        String name = switch (day) {\n            case 1 -> \"شنبه\";\n            case 2 -> \"یکشنبه\";\n            default -> \"سایر\";\n        };\n        System.out.println(name);\n    }\n}\n// Java lesson 414: switch Expressions",
        "خروجی نمونه:\nیکشنبه\nتوضیح: منطق شرطی در درس «switch Expressions».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(415,
        "Arrow Case Labels",
        "در این درس «Arrow Case Labels» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Arrow Case Labels: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Arrow Case Labels: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int code = 200;\n        String result = switch (code) {\n            case 200 -> \"OK\";\n            case 404 -> \"NOT FOUND\";\n            default -> \"OTHER\";\n        };\n        System.out.println(result);\n    }\n}\n// Java lesson 415: Arrow Case Labels",
        "خروجی نمونه:\nOK\nتوضیح: منطق شرطی در درس «Arrow Case Labels».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(416,
        "yield Keyword",
        "در این درس «yield Keyword» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["yield Keyword: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "yield Keyword: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int code = 2;\n        int points = switch (code) {\n            case 1 -> 10;\n            case 2 -> {\n                int bonus = 5;\n                yield 10 + bonus;\n            }\n            default -> 0;\n        };\n        System.out.println(points);\n    }\n}\n// Java lesson 416: yield Keyword",
        "خروجی نمونه:\n15\nتوضیح: منطق شرطی در درس «yield Keyword».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(417,
        "Pattern Matching in switch",
        "در این درس «Pattern Matching in switch» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern Matching in switch: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Pattern Matching in switch: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        String type = switch (value) {\n            case String s -> \"رشته: \" + s;\n            case Integer i -> \"عدد: \" + i;\n            default -> \"نوع دیگر\";\n        };\n        System.out.println(type);\n    }\n}\n// Java lesson 417: Pattern Matching in switch",
        "خروجی نمونه:\nرشته: Java\nتوضیح: منطق شرطی در درس «Pattern Matching in switch».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(418,
        "Guarded Patterns",
        "در این درس «Guarded Patterns» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Guarded Patterns: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Guarded Patterns: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        Object value = 25;\n        String result = switch (value) {\n            case Integer i when i > 18 -> \"بزرگسال\";\n            case Integer i -> \"کوچک‌تر\";\n            default -> \"سایر\";\n        };\n        System.out.println(result);\n    }\n}\n// Java lesson 418: Guarded Patterns",
        "خروجی نمونه:\nبزرگسال\nتوضیح: منطق شرطی در درس «Guarded Patterns».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(419,
        "Null Handling in switch",
        "در این درس «Null Handling in switch» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Null Handling in switch: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Null Handling in switch: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        String text = null;\n        switch (text) {\n            case null -> System.out.println(\"مقدار خالی است\");\n            case \"Java\" -> System.out.println(\"جاوا\");\n            default -> System.out.println(\"سایر\");\n        }\n    }\n}\n// Java lesson 419: Null Handling in switch",
        "خروجی نمونه:\nمقدار خالی است\nتوضیح: منطق شرطی در درس «Null Handling in switch».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

    add(420,
        "Conditional Logic Best Practices",
        "در این درس «Conditional Logic Best Practices» را بررسی می‌کنیم. در ادامه منطق شرطی و Boolean را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Conditional Logic Best Practices: شناخت مفاهیم بنیادی منطق شرطی و Boolean و تفاوت آن با مفاهیم نزدیک.", "Conditional Logic Best Practices: الگوهای درست استفاده از منطق شرطی و Boolean و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین منطق شرطی و Boolean با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        String input = \"42\";\n        if (input == null || input.isBlank()) {\n            System.out.println(\"ورودی نامعتبر\");\n        } else {\n            System.out.println(Integer.parseInt(input));\n        }\n    }\n}\n// Java lesson 420: Conditional Logic Best Practices",
        "خروجی نمونه:\n42\nتوضیح: منطق شرطی در درس «Conditional Logic Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار منطق شرطی و Boolean را با ورودی‌های مختلف بسنجید.",
        "java");

})();
