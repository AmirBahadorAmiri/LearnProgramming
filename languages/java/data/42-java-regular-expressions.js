(function () {
    const add = javaGroup("42. Java Regular Expressions");

    add(1311,
        "Regular Expressions",
        "در این درس «Regular Expressions» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Regular Expressions: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Regular Expressions: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern email = Pattern.compile(\"^[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}$\");\n        System.out.println(email.matcher(\"a@b.com\").matches());\n    }\n}\n// Java lesson 1311: Regular Expressions",
        "خروجی نمونه:\ntrue\nتوضیح: کامپایل و استفاده بهینه از Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1312,
        "Regex Syntax",
        "در این درس «Regex Syntax» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Regex Syntax: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Regex Syntax: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern email = Pattern.compile(\"^[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}$\");\n        System.out.println(email.matcher(\"a@b.com\").matches());\n    }\n}\n// Java lesson 1312: Regex Syntax",
        "خروجی نمونه:\ntrue\nتوضیح: کامپایل و استفاده بهینه از Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1313,
        "Pattern Class",
        "در این درس «Pattern Class» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern Class: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Pattern Class: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern pattern = Pattern.compile(\"\\\\d+\");\n        Matcher matcher = pattern.matcher(\"abc123\");\n        System.out.println(matcher.find());\n    }\n}\n// Java lesson 1313: Pattern Class",
        "خروجی نمونه:\ntrue\nتوضیح: کامپایل الگو با Pattern.compile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1314,
        "Matcher Class",
        "در این درس «Matcher Class» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher Class: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher Class: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.compile(\"\\\\d+\").matcher(\"Java 27\").find());\n    }\n}\n// Java lesson 1314: Matcher Class",
        "خروجی نمونه:\ntrue\nتوضیح: نمونه‌ای از عبارت باقاعده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1315,
        "Pattern Compilation",
        "در این درس «Pattern Compilation» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern Compilation: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Pattern Compilation: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern pattern = Pattern.compile(\"\\\\d+\");\n        Matcher matcher = pattern.matcher(\"abc123\");\n        System.out.println(matcher.find());\n    }\n}\n// Java lesson 1315: Pattern Compilation",
        "خروجی نمونه:\ntrue\nتوضیح: کامپایل الگو با Pattern.compile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1316,
        "Pattern.compile()",
        "در این درس «Pattern.compile()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern.compile(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Pattern.compile(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern pattern = Pattern.compile(\"\\\\d+\");\n        Matcher matcher = pattern.matcher(\"abc123\");\n        System.out.println(matcher.find());\n    }\n}\n// Java lesson 1316: Pattern.compile()",
        "خروجی نمونه:\ntrue\nتوضیح: کامپایل الگو با Pattern.compile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1317,
        "Pattern.matches()",
        "در این درس «Pattern.matches()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern.matches(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Pattern.matches(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"\\\\d{3}\", \"123\"));\n    }\n}\n// Java lesson 1317: Pattern.matches()",
        "خروجی نمونه:\ntrue\nتوضیح: تطبیق کامل الگو.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1318,
        "Matcher.matches()",
        "در این درس «Matcher.matches()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher.matches(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher.matches(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.compile(\"\\\\d+\").matcher(\"123\").matches());\n    }\n}\n// Java lesson 1318: Matcher.matches()",
        "خروجی نمونه:\ntrue\nتوضیح: تطبیق کل رشته.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1319,
        "Matcher.find()",
        "در این درس «Matcher.find()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher.find(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher.find(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Matcher m = Pattern.compile(\"[a-z]+\").matcher(\"123abc456def\");\n        while (m.find()) System.out.println(m.group());\n    }\n}\n// Java lesson 1319: Matcher.find()",
        "خروجی نمونه:\nabc\ndef\nتوضیح: یافتن و استخراج گروه‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1320,
        "Matcher.group()",
        "در این درس «Matcher.group()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher.group(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher.group(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Matcher m = Pattern.compile(\"[a-z]+\").matcher(\"123abc456def\");\n        while (m.find()) System.out.println(m.group());\n    }\n}\n// Java lesson 1320: Matcher.group()",
        "خروجی نمونه:\nabc\ndef\nتوضیح: یافتن و استخراج گروه‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1321,
        "Matcher.start()",
        "در این درس «Matcher.start()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher.start(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher.start(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Matcher m = Pattern.compile(\"java\", Pattern.CASE_INSENSITIVE).matcher(\"Java\");\n        if (m.find()) System.out.println(m.start() + \" \" + m.end());\n    }\n}\n// Java lesson 1321: Matcher.start()",
        "خروجی نمونه:\n0 4\nتوضیح: موقعیت شروع و پایان تطبیق.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1322,
        "Matcher.end()",
        "در این درس «Matcher.end()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher.end(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher.end(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Matcher m = Pattern.compile(\"java\", Pattern.CASE_INSENSITIVE).matcher(\"Java\");\n        if (m.find()) System.out.println(m.start() + \" \" + m.end());\n    }\n}\n// Java lesson 1322: Matcher.end()",
        "خروجی نمونه:\n0 4\nتوضیح: موقعیت شروع و پایان تطبیق.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1323,
        "Matcher.replaceAll()",
        "در این درس «Matcher.replaceAll()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher.replaceAll(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher.replaceAll(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.compile(\"\\\\d+\").matcher(\"a1b22\").replaceAll(\"#\"));\n    }\n}\n// Java lesson 1323: Matcher.replaceAll()",
        "خروجی نمونه:\na#b#\nتوضیح: جایگزینی همه تطبیق‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1324,
        "Matcher.replaceFirst()",
        "در این درس «Matcher.replaceFirst()» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Matcher.replaceFirst(): شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Matcher.replaceFirst(): الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.compile(\"\\\\d+\").matcher(\"a1b22\").replaceFirst(\"#\"));\n    }\n}\n// Java lesson 1324: Matcher.replaceFirst()",
        "خروجی نمونه:\na#b22\nتوضیح: جایگزینی اولین تطبیق.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1325,
        "Literal Characters",
        "در این درس «Literal Characters» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Literal Characters: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Literal Characters: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1325: Literal Characters",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1326,
        "Metacharacters",
        "در این درس «Metacharacters» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Metacharacters: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Metacharacters: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1326: Metacharacters",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1327,
        "Character Classes",
        "در این درس «Character Classes» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Character Classes: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Character Classes: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1327: Character Classes",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1328,
        "Predefined Character Classes",
        "در این درس «Predefined Character Classes» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Predefined Character Classes: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Predefined Character Classes: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1328: Predefined Character Classes",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1329,
        "Character Ranges",
        "در این درس «Character Ranges» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Character Ranges: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Character Ranges: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1329: Character Ranges",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1330,
        "Quantifiers",
        "در این درس «Quantifiers» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Quantifiers: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Quantifiers: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"a+?\", \"aaa\"));\n        System.out.println(Pattern.matches(\"a++\", \"aaa\"));\n    }\n}\n// Java lesson 1330: Quantifiers",
        "خروجی نمونه:\ntrue\ntrue\nتوضیح: انواع Quantifier در Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1331,
        "Greedy Quantifiers",
        "در این درس «Greedy Quantifiers» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Greedy Quantifiers: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Greedy Quantifiers: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"a+?\", \"aaa\"));\n        System.out.println(Pattern.matches(\"a++\", \"aaa\"));\n    }\n}\n// Java lesson 1331: Greedy Quantifiers",
        "خروجی نمونه:\ntrue\ntrue\nتوضیح: انواع Quantifier در Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1332,
        "Reluctant Quantifiers",
        "در این درس «Reluctant Quantifiers» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Reluctant Quantifiers: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Reluctant Quantifiers: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"a+?\", \"aaa\"));\n        System.out.println(Pattern.matches(\"a++\", \"aaa\"));\n    }\n}\n// Java lesson 1332: Reluctant Quantifiers",
        "خروجی نمونه:\ntrue\ntrue\nتوضیح: انواع Quantifier در Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1333,
        "Possessive Quantifiers",
        "در این درس «Possessive Quantifiers» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Possessive Quantifiers: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Possessive Quantifiers: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"a+?\", \"aaa\"));\n        System.out.println(Pattern.matches(\"a++\", \"aaa\"));\n    }\n}\n// Java lesson 1333: Possessive Quantifiers",
        "خروجی نمونه:\ntrue\ntrue\nتوضیح: انواع Quantifier در Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1334,
        "Anchors",
        "در این درس «Anchors» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Anchors: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Anchors: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1334: Anchors",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1335,
        "Boundaries",
        "در این درس «Boundaries» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Boundaries: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Boundaries: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1335: Boundaries",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1336,
        "Capturing Groups",
        "در این درس «Capturing Groups» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Capturing Groups: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Capturing Groups: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Matcher m = Pattern.compile(\"(\\\\w+)@(\\\\w+)\\\\.com\").matcher(\"ali@gmail.com\");\n        if (m.matches()) System.out.println(m.group(1) + \" در \" + m.group(2));\n    }\n}\n// Java lesson 1336: Capturing Groups",
        "خروجی نمونه:\nali در gmail\nتوضیح: گروه‌های گرفتن در Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1337,
        "Non-Capturing Groups",
        "در این درس «Non-Capturing Groups» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Non-Capturing Groups: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Non-Capturing Groups: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Matcher m = Pattern.compile(\"(\\\\w+)@(\\\\w+)\\\\.com\").matcher(\"ali@gmail.com\");\n        if (m.matches()) System.out.println(m.group(1) + \" در \" + m.group(2));\n    }\n}\n// Java lesson 1337: Non-Capturing Groups",
        "خروجی نمونه:\nali در gmail\nتوضیح: گروه‌های گرفتن در Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1338,
        "Named Groups",
        "در این درس «Named Groups» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Named Groups: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Named Groups: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Matcher m = Pattern.compile(\"(?<year>\\\\d{4})-(?<month>\\\\d{2})\").matcher(\"2026-05\");\n        if (m.matches()) System.out.println(m.group(\"year\") + \"/\" + m.group(\"month\"));\n    }\n}\n// Java lesson 1338: Named Groups",
        "خروجی نمونه:\n2026/05\nتوضیح: گروه‌های نام‌دار در Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1339,
        "Backreferences",
        "در این درس «Backreferences» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Backreferences: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Backreferences: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"(\\\\w+)-\\\\1\", \"go-go\"));\n    }\n}\n// Java lesson 1339: Backreferences",
        "خروجی نمونه:\ntrue\nتوضیح: بازگشت به گروه قبلی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1340,
        "Alternation",
        "در این درس «Alternation» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Alternation: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Alternation: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1340: Alternation",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1341,
        "Lookahead",
        "در این درس «Lookahead» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Lookahead: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Lookahead: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.compile(\"java(?=27)\").matcher(\"java27\").find());\n    }\n}\n// Java lesson 1341: Lookahead",
        "خروجی نمونه:\ntrue\nتوضیح: Lookahead مثبت.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1342,
        "Lookbehind",
        "در این درس «Lookbehind» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Lookbehind: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Lookbehind: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.compile(\"(?<=\\\\$)\\\\d+\").matcher(\"$42\").find());\n    }\n}\n// Java lesson 1342: Lookbehind",
        "خروجی نمونه:\ntrue\nتوضیح: Lookbehind مثبت.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1343,
        "Flags",
        "در این درس «Flags» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Flags: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Flags: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1343: Flags",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1344,
        "Unicode Regular Expressions",
        "در این درس «Unicode Regular Expressions» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Unicode Regular Expressions: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Unicode Regular Expressions: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Pattern.matches(\"^[A-Za-z0-9_]+$\", \"Java_27\"));\n    }\n}\n// Java lesson 1344: Unicode Regular Expressions",
        "خروجی نمونه:\ntrue\nتوضیح: کاراکتر کلاس‌ها و لنگرهای Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1345,
        "Regex Validation",
        "در این درس «Regex Validation» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Regex Validation: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Regex Validation: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String email = \"ali@example.com\";\n        boolean valid = email.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1345: Regex Validation",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی با Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1346,
        "Regex Performance",
        "در این درس «Regex Performance» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Regex Performance: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Regex Performance: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern email = Pattern.compile(\"^[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}$\");\n        System.out.println(email.matcher(\"a@b.com\").matches());\n    }\n}\n// Java lesson 1346: Regex Performance",
        "خروجی نمونه:\ntrue\nتوضیح: کامپایل و استفاده بهینه از Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1347,
        "Regular Expression Best Practices",
        "در این درس «Regular Expression Best Practices» را بررسی می‌کنیم. در ادامه عبارت‌های باقاعده (Regex) را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Regular Expression Best Practices: شناخت مفاهیم بنیادی عبارت‌های باقاعده (Regex) و تفاوت آن با مفاهیم نزدیک.", "Regular Expression Best Practices: الگوهای درست استفاده از عبارت‌های باقاعده (Regex) و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین عبارت‌های باقاعده (Regex) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.regex.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern email = Pattern.compile(\"^[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}$\");\n        System.out.println(email.matcher(\"a@b.com\").matches());\n    }\n}\n// Java lesson 1347: Regular Expression Best Practices",
        "خروجی نمونه:\ntrue\nتوضیح: کامپایل و استفاده بهینه از Regex.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار عبارت‌های باقاعده (Regex) را با ورودی‌های مختلف بسنجید.",
        "java");

})();
