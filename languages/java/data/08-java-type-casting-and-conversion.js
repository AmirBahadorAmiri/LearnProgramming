(function () {
    const add = javaGroup("08. Java Type Casting and Conversion");

    add(223,
        "Java Type Casting",
        "در این درس «Java Type Casting» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Type Casting: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Type Casting: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int number = 7;\n        double decimal = number;\n        int back = (int) decimal;\n        String text = String.valueOf(back);\n        int parsed = Integer.parseInt(text);\n        System.out.println(decimal + \" \" + back + \" \" + parsed);\n    }\n}\n// Java lesson 223: Java Type Casting",
        "خروجی نمونه:\n7.0 7 7\nتوضیح: مفهوم «Java Type Casting» در تبدیل نوع‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(224,
        "Widening Casting",
        "در این درس «Widening Casting» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Widening Casting: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Widening Casting: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        byte b = 10;\n        short s = b;\n        int i = s;\n        long l = i;\n        float f = l;\n        double d = f;\n        System.out.println(b + \" -> \" + s + \" -> \" + i + \" -> \" + l + \" -> \" + f + \" -> \" + d);\n    }\n}\n// Java lesson 224: Widening Casting",
        "خروجی نمونه:\n10 -> 10 -> 10 -> 10 -> 10.0 -> 10.0\nتوضیح: تبدیل widen با حفظ مقدار از نوع کوچک به بزرگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(225,
        "Narrowing Casting",
        "در این درس «Narrowing Casting» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Narrowing Casting: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Narrowing Casting: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        double price = 19.99;\n        int whole = (int) price;\n        long big = 300L;\n        byte small = (byte) big;\n        System.out.println(whole + \" / \" + small);\n    }\n}\n// Java lesson 225: Narrowing Casting",
        "خروجی نمونه:\n19 / 44\nتوضیح: تبدیل narrow با cast صریح و امکان از دست رفتن داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(226,
        "Implicit Type Conversion",
        "در این درس «Implicit Type Conversion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Implicit Type Conversion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Implicit Type Conversion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        byte b = 10;\n        short s = b;\n        int i = s;\n        long l = i;\n        float f = l;\n        double d = f;\n        System.out.println(b + \" -> \" + s + \" -> \" + i + \" -> \" + l + \" -> \" + f + \" -> \" + d);\n    }\n}\n// Java lesson 226: Implicit Type Conversion",
        "خروجی نمونه:\n10 -> 10 -> 10 -> 10 -> 10.0 -> 10.0\nتوضیح: تبدیل widen با حفظ مقدار از نوع کوچک به بزرگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(227,
        "Explicit Type Conversion",
        "در این درس «Explicit Type Conversion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Explicit Type Conversion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Explicit Type Conversion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        double price = 19.99;\n        int whole = (int) price;\n        long big = 300L;\n        byte small = (byte) big;\n        System.out.println(whole + \" / \" + small);\n    }\n}\n// Java lesson 227: Explicit Type Conversion",
        "خروجی نمونه:\n19 / 44\nتوضیح: تبدیل narrow با cast صریح و امکان از دست رفتن داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(228,
        "Numeric Promotion",
        "در این درس «Numeric Promotion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Numeric Promotion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Numeric Promotion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        byte b = 10;\n        short s = b;\n        int i = s;\n        long l = i;\n        float f = l;\n        double d = f;\n        System.out.println(b + \" -> \" + s + \" -> \" + i + \" -> \" + l + \" -> \" + f + \" -> \" + d);\n    }\n}\n// Java lesson 228: Numeric Promotion",
        "خروجی نمونه:\n10 -> 10 -> 10 -> 10 -> 10.0 -> 10.0\nتوضیح: تبدیل widen با حفظ مقدار از نوع کوچک به بزرگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(229,
        "Arithmetic Type Promotion",
        "در این درس «Arithmetic Type Promotion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arithmetic Type Promotion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arithmetic Type Promotion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        byte b = 10;\n        short s = b;\n        int i = s;\n        long l = i;\n        float f = l;\n        double d = f;\n        System.out.println(b + \" -> \" + s + \" -> \" + i + \" -> \" + l + \" -> \" + f + \" -> \" + d);\n    }\n}\n// Java lesson 229: Arithmetic Type Promotion",
        "خروجی نمونه:\n10 -> 10 -> 10 -> 10 -> 10.0 -> 10.0\nتوضیح: تبدیل widen با حفظ مقدار از نوع کوچک به بزرگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(230,
        "Assignment Conversion",
        "در این درس «Assignment Conversion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Assignment Conversion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Assignment Conversion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        byte b = 10;\n        short s = b;\n        int i = s;\n        long l = i;\n        float f = l;\n        double d = f;\n        System.out.println(b + \" -> \" + s + \" -> \" + i + \" -> \" + l + \" -> \" + f + \" -> \" + d);\n    }\n}\n// Java lesson 230: Assignment Conversion",
        "خروجی نمونه:\n10 -> 10 -> 10 -> 10 -> 10.0 -> 10.0\nتوضیح: تبدیل widen با حفظ مقدار از نوع کوچک به بزرگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(231,
        "Casting Between Numeric Types",
        "در این درس «Casting Between Numeric Types» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Casting Between Numeric Types: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Casting Between Numeric Types: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        double price = 19.99;\n        int whole = (int) price;\n        long big = 300L;\n        byte small = (byte) big;\n        System.out.println(whole + \" / \" + small);\n    }\n}\n// Java lesson 231: Casting Between Numeric Types",
        "خروجی نمونه:\n19 / 44\nتوضیح: تبدیل narrow با cast صریح و امکان از دست رفتن داده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(232,
        "Casting to byte",
        "در این درس «Casting to byte» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Casting to byte: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Casting to byte: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int value = 300;\n        byte result = (byte) value;\n        System.out.println(result);\n    }\n}\n// Java lesson 232: Casting to byte",
        "خروجی نمونه:\n44\nتوضیح: تبدیل نوع با cast به byte.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(233,
        "Casting to short",
        "در این درس «Casting to short» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Casting to short: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Casting to short: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int value = 70000;\n        short result = (short) value;\n        System.out.println(result);\n    }\n}\n// Java lesson 233: Casting to short",
        "خروجی نمونه:\n4464\nتوضیح: تبدیل نوع با cast به short.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(234,
        "Casting to int",
        "در این درس «Casting to int» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Casting to int: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Casting to int: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        double value = 42.99;\n        int result = (int) value;\n        System.out.println(result);\n    }\n}\n// Java lesson 234: Casting to int",
        "خروجی نمونه:\n42\nتوضیح: تبدیل نوع با cast به int.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(235,
        "Casting to long",
        "در این درس «Casting to long» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Casting to long: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Casting to long: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int value = 42;\n        long result = (long) value;\n        System.out.println(result);\n    }\n}\n// Java lesson 235: Casting to long",
        "خروجی نمونه:\n42\nتوضیح: تبدیل نوع با cast به long.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(236,
        "Casting to float",
        "در این درس «Casting to float» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Casting to float: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Casting to float: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        double value = 3.14159;\n        float result = (float) value;\n        System.out.println(result);\n    }\n}\n// Java lesson 236: Casting to float",
        "خروجی نمونه:\n3.14159\nتوضیح: تبدیل نوع با cast به float.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(237,
        "Casting to double",
        "در این درس «Casting to double» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Casting to double: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Casting to double: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int value = 7;\n        double result = (double) value / 2;\n        System.out.println(result);\n    }\n}\n// Java lesson 237: Casting to double",
        "خروجی نمونه:\n3.5\nتوضیح: تبدیل نوع با cast به double.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(238,
        "Character Conversion",
        "در این درس «Character Conversion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Character Conversion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Character Conversion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        char letter = 'A';\n        int code = letter;\n        char next = (char) (code + 1);\n        System.out.println(code + \" / \" + next);\n    }\n}\n// Java lesson 238: Character Conversion",
        "خروجی نمونه:\n65 / B\nتوضیح: تبدیل بین char و کد عددی آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(239,
        "Character and Integer Conversion",
        "در این درس «Character and Integer Conversion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Character and Integer Conversion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Character and Integer Conversion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        char letter = 'A';\n        int code = letter;\n        char next = (char) (code + 1);\n        System.out.println(code + \" / \" + next);\n    }\n}\n// Java lesson 239: Character and Integer Conversion",
        "خروجی نمونه:\n65 / B\nتوضیح: تبدیل بین char و کد عددی آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(240,
        "String to Primitive Conversion",
        "در این درس «String to Primitive Conversion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["String to Primitive Conversion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "String to Primitive Conversion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int i = Integer.parseInt(\"100\");\n        double d = Double.parseDouble(\"12.5\");\n        boolean b = Boolean.parseBoolean(\"false\");\n        System.out.println(i + \" \" + d + \" \" + b);\n    }\n}\n// Java lesson 240: String to Primitive Conversion",
        "خروجی نمونه:\n100 12.5 false\nتوضیح: تبدیل رشته به انواع primitive با متدهای parse.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(241,
        "Primitive to String Conversion",
        "در این درس «Primitive to String Conversion» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Primitive to String Conversion: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Primitive to String Conversion: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int number = 42;\n        String s1 = String.valueOf(number);\n        String s2 = Integer.toString(number);\n        String s3 = \"\" + number;\n        System.out.println(s1 + \" / \" + s2 + \" / \" + s3);\n    }\n}\n// Java lesson 241: Primitive to String Conversion",
        "خروجی نمونه:\n42 / 42 / 42\nتوضیح: تبدیل مقدار primitive به String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(242,
        "Parsing Numeric Strings",
        "در این درس «Parsing Numeric Strings» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Parsing Numeric Strings: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Parsing Numeric Strings: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int i = Integer.parseInt(\"100\");\n        double d = Double.parseDouble(\"12.5\");\n        boolean b = Boolean.parseBoolean(\"false\");\n        System.out.println(i + \" \" + d + \" \" + b);\n    }\n}\n// Java lesson 242: Parsing Numeric Strings",
        "خروجی نمونه:\n100 12.5 false\nتوضیح: تبدیل رشته به انواع primitive با متدهای parse.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(243,
        "Integer.parseInt()",
        "در این درس «Integer.parseInt()» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Integer.parseInt(): تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Integer.parseInt(): کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int n = Integer.parseInt(\"42\");\n        int hex = Integer.parseInt(\"2A\", 16);\n        System.out.println(n + \" / \" + hex);\n    }\n}\n// Java lesson 243: Integer.parseInt()",
        "خروجی نمونه:\n42 / 42\nتوضیح: تبدیل رشته به عدد صحیح با Integer.parseInt.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(244,
        "Double.parseDouble()",
        "در این درس «Double.parseDouble()» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Double.parseDouble(): تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Double.parseDouble(): کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        double d = Double.parseDouble(\"3.14\");\n        System.out.println(d);\n    }\n}\n// Java lesson 244: Double.parseDouble()",
        "خروجی نمونه:\n3.14\nتوضیح: تبدیل رشته به عدد اعشاری با Double.parseDouble.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(245,
        "Float.parseFloat()",
        "در این درس «Float.parseFloat()» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Float.parseFloat(): تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Float.parseFloat(): کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        float f = Float.parseFloat(\"2.5\");\n        System.out.println(f);\n    }\n}\n// Java lesson 245: Float.parseFloat()",
        "خروجی نمونه:\n2.5\nتوضیح: تبدیل رشته به float با Float.parseFloat.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(246,
        "Boolean.parseBoolean()",
        "در این درس «Boolean.parseBoolean()» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Boolean.parseBoolean(): تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Boolean.parseBoolean(): کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        boolean b = Boolean.parseBoolean(\"true\");\n        System.out.println(b);\n    }\n}\n// Java lesson 246: Boolean.parseBoolean()",
        "خروجی نمونه:\ntrue\nتوضیح: تبدیل رشته به boolean با Boolean.parseBoolean.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(247,
        "Value Conversion Methods",
        "در این درس «Value Conversion Methods» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Value Conversion Methods: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Value Conversion Methods: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int i = Integer.parseInt(\"100\");\n        double d = Double.parseDouble(\"12.5\");\n        boolean b = Boolean.parseBoolean(\"false\");\n        System.out.println(i + \" \" + d + \" \" + b);\n    }\n}\n// Java lesson 247: Value Conversion Methods",
        "خروجی نمونه:\n100 12.5 false\nتوضیح: تبدیل رشته به انواع primitive با متدهای parse.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(248,
        "NumberFormatException",
        "در این درس «NumberFormatException» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["NumberFormatException: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "NumberFormatException: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        try {\n            int value = Integer.parseInt(\"12x\");\n            System.out.println(value);\n        } catch (NumberFormatException e) {\n            System.out.println(\"ورودی عددی معتبر نیست: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 248: NumberFormatException",
        "خروجی نمونه:\nورودی عددی معتبر نیست: For input string: \"12x\"\nتوضیح: مدیریت خطای تبدیل رشته نامعتبر به عدد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(249,
        "Overflow and Underflow",
        "در این درس «Overflow and Underflow» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Overflow and Underflow: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Overflow and Underflow: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int max = Integer.MAX_VALUE;\n        int overflow = max + 1;\n        double a = 0.1 + 0.2;\n        System.out.println(overflow);\n        System.out.println(a);\n    }\n}\n// Java lesson 249: Overflow and Underflow",
        "خروجی نمونه:\n-2147483648\n0.30000000000000004\nتوضیح: سرریز عددی و از دست رفتن دقت اعشار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(250,
        "Loss of Precision",
        "در این درس «Loss of Precision» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Loss of Precision: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Loss of Precision: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int max = Integer.MAX_VALUE;\n        int overflow = max + 1;\n        double a = 0.1 + 0.2;\n        System.out.println(overflow);\n        System.out.println(a);\n    }\n}\n// Java lesson 250: Loss of Precision",
        "خروجی نمونه:\n-2147483648\n0.30000000000000004\nتوضیح: سرریز عددی و از دست رفتن دقت اعشار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

    add(251,
        "Type Conversion Best Practices",
        "در این درس «Type Conversion Best Practices» را بررسی می‌کنیم. این بخش به تبدیل نوع و Casting اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Type Conversion Best Practices: تبدیل نوع و Casting: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Type Conversion Best Practices: کاربرد تبدیل نوع و Casting در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین تبدیل نوع و Casting با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        String input = \"42\";\n        int number = Integer.parseInt(input);\n        long safe = Math.toIntExact(number);\n        double average = (double) safe / 4;\n        System.out.printf(\"%.2f%n\", average);\n    }\n}\n// Java lesson 251: Type Conversion Best Practices",
        "خروجی نمونه:\n10.50\nتوضیح: اعتبارسنجی و تبدیل ایمن نوع‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تبدیل نوع و Casting را با ورودی‌های مختلف بسنجید.",
        "java");

})();
