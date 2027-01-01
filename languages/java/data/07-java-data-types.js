(function () {
    const add = javaGroup("07. Java Data Types");

    add(188,
        "Java Data Types",
        "در این درس «Java Data Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Data Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Java Data Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int number = 42;\n        double decimal = 3.14;\n        char letter = 'J';\n        boolean active = true;\n        String text = \"Java\";\n        System.out.println(number + \" \" + decimal + \" \" + letter + \" \" + active + \" \" + text);\n    }\n}\n// Java lesson 188: Java Data Types",
        "خروجی نمونه:\n42 3.14 J true Java\nتوضیح: مرور نوع داده‌ها در درس «Java Data Types».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(189,
        "Primitive Data Types",
        "در این درس «Primitive Data Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Primitive Data Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Primitive Data Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"byte: \" + Byte.BYTES + \" byte, \" + Byte.MIN_VALUE + \"..\" + Byte.MAX_VALUE);\n        System.out.println(\"short: \" + Short.BYTES + \" bytes, \" + Short.MIN_VALUE + \"..\" + Short.MAX_VALUE);\n        System.out.println(\"int: \" + Integer.BYTES + \" bytes, \" + Integer.MIN_VALUE + \"..\" + Integer.MAX_VALUE);\n        System.out.println(\"long: \" + Long.BYTES + \" bytes\");\n        System.out.println(\"double: \" + Double.BYTES + \" bytes\");\n        System.out.println(\"char: \" + Character.BYTES + \" bytes\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 189: Primitive Data Types",
        "خروجی نمونه:\nbyte: 1 byte, -128..127\nshort: 2 bytes, -32768..32767\nint: 4 bytes, -2147483648..2147483647\nlong: 8 bytes\ndouble: 8 bytes\nchar: 2 bytes\nboolean: true/false\nتوضیح: اندازه و محدوده انواع primitive در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(190,
        "Reference Data Types",
        "در این درس «Reference Data Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Reference Data Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Reference Data Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 190: Reference Data Types",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(191,
        "Primitive vs Reference Types",
        "در این درس «Primitive vs Reference Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Primitive vs Reference Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Primitive vs Reference Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 191: Primitive vs Reference Types",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(192,
        "Type System",
        "در این درس «Type System» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Type System: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Type System: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int count = 5;\n        long larger = count;\n        double ratio = larger / 2.0;\n        System.out.println(ratio);\n    }\n}\n// Java lesson 192: Type System",
        "خروجی نمونه:\n2.5\nتوضیح: سیستم نوع ایستا و قوی Java تبدیل‌های مجاز را کنترل می‌کند.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(193,
        "Static Typing",
        "در این درس «Static Typing» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Static Typing: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Static Typing: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int count = 5;\n        long larger = count;\n        double ratio = larger / 2.0;\n        System.out.println(ratio);\n    }\n}\n// Java lesson 193: Static Typing",
        "خروجی نمونه:\n2.5\nتوضیح: سیستم نوع ایستا و قوی Java تبدیل‌های مجاز را کنترل می‌کند.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(194,
        "Strong Typing",
        "در این درس «Strong Typing» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Strong Typing: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Strong Typing: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int count = 5;\n        long larger = count;\n        double ratio = larger / 2.0;\n        System.out.println(ratio);\n    }\n}\n// Java lesson 194: Strong Typing",
        "خروجی نمونه:\n2.5\nتوضیح: سیستم نوع ایستا و قوی Java تبدیل‌های مجاز را کنترل می‌کند.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(195,
        "Type Compatibility",
        "در این درس «Type Compatibility» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Type Compatibility: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Type Compatibility: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int count = 5;\n        long larger = count;\n        double ratio = larger / 2.0;\n        System.out.println(ratio);\n    }\n}\n// Java lesson 195: Type Compatibility",
        "خروجی نمونه:\n2.5\nتوضیح: سیستم نوع ایستا و قوی Java تبدیل‌های مجاز را کنترل می‌کند.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(196,
        "Type Conversion",
        "در این درس «Type Conversion» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Type Conversion: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Type Conversion: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        byte b = 10;\n        int i = b + 5;\n        double d = i * 1.5;\n        System.out.println(i + \" / \" + d);\n    }\n}\n// Java lesson 196: Type Conversion",
        "خروجی نمونه:\n15 / 22.5\nتوضیح: ارتقای خودکار نوع در عبارت‌های عددی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(197,
        "Type Promotion",
        "در این درس «Type Promotion» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Type Promotion: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Type Promotion: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        byte b = 10;\n        int i = b + 5;\n        double d = i * 1.5;\n        System.out.println(i + \" / \" + d);\n    }\n}\n// Java lesson 197: Type Promotion",
        "خروجی نمونه:\n15 / 22.5\nتوضیح: ارتقای خودکار نوع در عبارت‌های عددی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(198,
        "Default Values of Data Types",
        "در این درس «Default Values of Data Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Default Values of Data Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Default Values of Data Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class Demo { int number; boolean flag; String text; }\n\n    public static void main(String[] args) {\n        Demo d = new Demo();\n        System.out.println(d.number + \" \" + d.flag + \" \" + d.text);\n    }\n}\n// Java lesson 198: Default Values of Data Types",
        "خروجی نمونه:\n0 false null\nتوضیح: مقادیر پیش‌فرض انواع داده در فیلدهای کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(199,
        "Integer Data Types",
        "در این درس «Integer Data Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Integer Data Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Integer Data Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"byte: \" + Byte.BYTES + \" byte, \" + Byte.MIN_VALUE + \"..\" + Byte.MAX_VALUE);\n        System.out.println(\"short: \" + Short.BYTES + \" bytes, \" + Short.MIN_VALUE + \"..\" + Short.MAX_VALUE);\n        System.out.println(\"int: \" + Integer.BYTES + \" bytes, \" + Integer.MIN_VALUE + \"..\" + Integer.MAX_VALUE);\n        System.out.println(\"long: \" + Long.BYTES + \" bytes\");\n        System.out.println(\"double: \" + Double.BYTES + \" bytes\");\n        System.out.println(\"char: \" + Character.BYTES + \" bytes\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 199: Integer Data Types",
        "خروجی نمونه:\nbyte: 1 byte, -128..127\nshort: 2 bytes, -32768..32767\nint: 4 bytes, -2147483648..2147483647\nlong: 8 bytes\ndouble: 8 bytes\nchar: 2 bytes\nboolean: true/false\nتوضیح: اندازه و محدوده انواع primitive در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(200,
        "byte",
        "در این درس «byte» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["byte: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "byte: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        byte value = 100;\n        System.out.println(\"MIN=-128 MAX=127\");\n        System.out.println(\"byte: 1 byte\");\n    }\n}\n// Java lesson 200: byte",
        "خروجی نمونه:\nbyte value = 100\nbyte: 1 byte\nتوضیح: نوع داده byte و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(201,
        "short",
        "در این درس «short» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["short: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "short: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        short value = 30000;\n        System.out.println(\"MIN=-32768 MAX=32767\");\n        System.out.println(\"short: 2 bytes\");\n    }\n}\n// Java lesson 201: short",
        "خروجی نمونه:\nshort value = 30000\nshort: 2 bytes\nتوضیح: نوع داده short و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(202,
        "int",
        "در این درس «int» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["int: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "int: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int value = 2_000_000;\n        System.out.println(\"MIN=-2147483648 MAX=2147483647\");\n        System.out.println(\"int: 4 bytes\");\n    }\n}\n// Java lesson 202: int",
        "خروجی نمونه:\nint value = 2_000_000\nint: 4 bytes\nتوضیح: نوع داده int و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(203,
        "long",
        "در این درس «long» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["long: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "long: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        long value = 9_000_000_000L;\n        System.out.println(\"MIN=-9223372036854775808 MAX=9223372036854775807\");\n        System.out.println(\"long: 8 bytes\");\n    }\n}\n// Java lesson 203: long",
        "خروجی نمونه:\nlong value = 9_000_000_000L\nlong: 8 bytes\nتوضیح: نوع داده long و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(204,
        "Floating-Point Data Types",
        "در این درس «Floating-Point Data Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Floating-Point Data Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Floating-Point Data Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"byte: \" + Byte.BYTES + \" byte, \" + Byte.MIN_VALUE + \"..\" + Byte.MAX_VALUE);\n        System.out.println(\"short: \" + Short.BYTES + \" bytes, \" + Short.MIN_VALUE + \"..\" + Short.MAX_VALUE);\n        System.out.println(\"int: \" + Integer.BYTES + \" bytes, \" + Integer.MIN_VALUE + \"..\" + Integer.MAX_VALUE);\n        System.out.println(\"long: \" + Long.BYTES + \" bytes\");\n        System.out.println(\"double: \" + Double.BYTES + \" bytes\");\n        System.out.println(\"char: \" + Character.BYTES + \" bytes\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 204: Floating-Point Data Types",
        "خروجی نمونه:\nbyte: 1 byte, -128..127\nshort: 2 bytes, -32768..32767\nint: 4 bytes, -2147483648..2147483647\nlong: 8 bytes\ndouble: 8 bytes\nchar: 2 bytes\nboolean: true/false\nتوضیح: اندازه و محدوده انواع primitive در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(205,
        "float",
        "در این درس «float» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["float: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "float: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        float value = 3.14f;\n        System.out.println(\"3.14\");\n        System.out.println(\"float: 4 bytes\");\n    }\n}\n// Java lesson 205: float",
        "خروجی نمونه:\n3.14\nfloat: 4 bytes\nتوضیح: نوع داده float و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(206,
        "double",
        "در این درس «double» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["double: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "double: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        double value = 3.141592653589793;\n        System.out.println(\"3.141592653589793\");\n        System.out.println(\"double: 8 bytes\");\n    }\n}\n// Java lesson 206: double",
        "خروجی نمونه:\n3.141592653589793\ndouble: 8 bytes\nتوضیح: نوع داده double و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(207,
        "Character Data Type",
        "در این درس «Character Data Type» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Character Data Type: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Character Data Type: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"byte: \" + Byte.BYTES + \" byte, \" + Byte.MIN_VALUE + \"..\" + Byte.MAX_VALUE);\n        System.out.println(\"short: \" + Short.BYTES + \" bytes, \" + Short.MIN_VALUE + \"..\" + Short.MAX_VALUE);\n        System.out.println(\"int: \" + Integer.BYTES + \" bytes, \" + Integer.MIN_VALUE + \"..\" + Integer.MAX_VALUE);\n        System.out.println(\"long: \" + Long.BYTES + \" bytes\");\n        System.out.println(\"double: \" + Double.BYTES + \" bytes\");\n        System.out.println(\"char: \" + Character.BYTES + \" bytes\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 207: Character Data Type",
        "خروجی نمونه:\nbyte: 1 byte, -128..127\nshort: 2 bytes, -32768..32767\nint: 4 bytes, -2147483648..2147483647\nlong: 8 bytes\ndouble: 8 bytes\nchar: 2 bytes\nboolean: true/false\nتوضیح: اندازه و محدوده انواع primitive در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(208,
        "char",
        "در این درس «char» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["char: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "char: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        char value = 'J';\n        System.out.println(\"J / 74\");\n        System.out.println(\"char: 2 bytes\");\n    }\n}\n// Java lesson 208: char",
        "خروجی نمونه:\nJ / 74\nchar: 2 bytes\nتوضیح: نوع داده char و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(209,
        "Boolean Data Type",
        "در این درس «Boolean Data Type» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Boolean Data Type: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Boolean Data Type: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"byte: \" + Byte.BYTES + \" byte, \" + Byte.MIN_VALUE + \"..\" + Byte.MAX_VALUE);\n        System.out.println(\"short: \" + Short.BYTES + \" bytes, \" + Short.MIN_VALUE + \"..\" + Short.MAX_VALUE);\n        System.out.println(\"int: \" + Integer.BYTES + \" bytes, \" + Integer.MIN_VALUE + \"..\" + Integer.MAX_VALUE);\n        System.out.println(\"long: \" + Long.BYTES + \" bytes\");\n        System.out.println(\"double: \" + Double.BYTES + \" bytes\");\n        System.out.println(\"char: \" + Character.BYTES + \" bytes\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 209: Boolean Data Type",
        "خروجی نمونه:\nbyte: 1 byte, -128..127\nshort: 2 bytes, -32768..32767\nint: 4 bytes, -2147483648..2147483647\nlong: 8 bytes\ndouble: 8 bytes\nchar: 2 bytes\nboolean: true/false\nتوضیح: اندازه و محدوده انواع primitive در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(210,
        "boolean",
        "در این درس «boolean» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["boolean: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "boolean: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        boolean value = true;\n        System.out.println(\"true\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 210: boolean",
        "خروجی نمونه:\ntrue\nboolean: true/false\nتوضیح: نوع داده boolean و محدوده آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(211,
        "Primitive Type Ranges",
        "در این درس «Primitive Type Ranges» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Primitive Type Ranges: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Primitive Type Ranges: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"byte: \" + Byte.BYTES + \" byte, \" + Byte.MIN_VALUE + \"..\" + Byte.MAX_VALUE);\n        System.out.println(\"short: \" + Short.BYTES + \" bytes, \" + Short.MIN_VALUE + \"..\" + Short.MAX_VALUE);\n        System.out.println(\"int: \" + Integer.BYTES + \" bytes, \" + Integer.MIN_VALUE + \"..\" + Integer.MAX_VALUE);\n        System.out.println(\"long: \" + Long.BYTES + \" bytes\");\n        System.out.println(\"double: \" + Double.BYTES + \" bytes\");\n        System.out.println(\"char: \" + Character.BYTES + \" bytes\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 211: Primitive Type Ranges",
        "خروجی نمونه:\nbyte: 1 byte, -128..127\nshort: 2 bytes, -32768..32767\nint: 4 bytes, -2147483648..2147483647\nlong: 8 bytes\ndouble: 8 bytes\nchar: 2 bytes\nboolean: true/false\nتوضیح: اندازه و محدوده انواع primitive در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(212,
        "Primitive Type Sizes",
        "در این درس «Primitive Type Sizes» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Primitive Type Sizes: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Primitive Type Sizes: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"byte: \" + Byte.BYTES + \" byte, \" + Byte.MIN_VALUE + \"..\" + Byte.MAX_VALUE);\n        System.out.println(\"short: \" + Short.BYTES + \" bytes, \" + Short.MIN_VALUE + \"..\" + Short.MAX_VALUE);\n        System.out.println(\"int: \" + Integer.BYTES + \" bytes, \" + Integer.MIN_VALUE + \"..\" + Integer.MAX_VALUE);\n        System.out.println(\"long: \" + Long.BYTES + \" bytes\");\n        System.out.println(\"double: \" + Double.BYTES + \" bytes\");\n        System.out.println(\"char: \" + Character.BYTES + \" bytes\");\n        System.out.println(\"boolean: true/false\");\n    }\n}\n// Java lesson 212: Primitive Type Sizes",
        "خروجی نمونه:\nbyte: 1 byte, -128..127\nshort: 2 bytes, -32768..32767\nint: 4 bytes, -2147483648..2147483647\nlong: 8 bytes\ndouble: 8 bytes\nchar: 2 bytes\nboolean: true/false\nتوضیح: اندازه و محدوده انواع primitive در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(213,
        "Wrapper Classes",
        "در این درس «Wrapper Classes» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Wrapper Classes: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Wrapper Classes: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 213: Wrapper Classes",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(214,
        "Reference Types",
        "در این درس «Reference Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Reference Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Reference Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 214: Reference Types",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(215,
        "Arrays as Reference Types",
        "در این درس «Arrays as Reference Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Arrays as Reference Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Arrays as Reference Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 215: Arrays as Reference Types",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(216,
        "Classes as Reference Types",
        "در این درس «Classes as Reference Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Classes as Reference Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Classes as Reference Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 216: Classes as Reference Types",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(217,
        "Interfaces as Reference Types",
        "در این درس «Interfaces as Reference Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Interfaces as Reference Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Interfaces as Reference Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 217: Interfaces as Reference Types",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(218,
        "Enumerated Types",
        "در این درس «Enumerated Types» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Enumerated Types: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Enumerated Types: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        String text = \"Java\";\n        int[] numbers = {1, 2, 3};\n        System.out.println(boxed + \" / \" + text + \" / \" + numbers.length);\n        System.out.println(boxed.getClass().getSimpleName());\n    }\n}\n// Java lesson 218: Enumerated Types",
        "خروجی نمونه:\n42 / Java / 3\nInteger\nتوضیح: تفاوت انواع reference و wrapper با primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(219,
        "The null Value",
        "در این درس «The null Value» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["The null Value: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "The null Value: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String name = null;\n        System.out.println(\"name = \" + name);\n        if (name == null) {\n            System.out.println(\"مقدار null است و شیء وجود ندارد.\");\n        }\n    }\n}\n// Java lesson 219: The null Value",
        "خروجی نمونه:\nname = null\nمقدار null است و شیء وجود ندارد.\nتوضیح: مقدار null فقط برای reference typeها معتبر است.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(220,
        "Type Inference",
        "در این درس «Type Inference» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Type Inference: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Type Inference: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        var count = 10;\n        var name = \"Java\";\n        var list = List.of(1, 2, 3);\n        System.out.println(count + \" \" + name + \" \" + list);\n    }\n}\n// Java lesson 220: Type Inference",
        "خروجی نمونه:\n10 Java [1, 2, 3]\nتوضیح: استنتاج نوع با var در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(221,
        "var Keyword",
        "در این درس «var Keyword» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["var Keyword: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "var Keyword: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        var count = 10;\n        var name = \"Java\";\n        var list = List.of(1, 2, 3);\n        System.out.println(count + \" \" + name + \" \" + list);\n    }\n}\n// Java lesson 221: var Keyword",
        "خروجی نمونه:\n10 Java [1, 2, 3]\nتوضیح: استنتاج نوع با var در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(222,
        "Data Type Best Practices",
        "در این درس «Data Type Best Practices» را بررسی می‌کنیم. در این بخش انواع داده در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Data Type Best Practices: مفاهیم اصلی انواع داده در Java و قواعد پایه آن در Java.", "Data Type Best Practices: نکات عملی انواع داده در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین انواع داده در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int number = 42;\n        double decimal = 3.14;\n        char letter = 'J';\n        boolean active = true;\n        String text = \"Java\";\n        System.out.println(number + \" \" + decimal + \" \" + letter + \" \" + active + \" \" + text);\n    }\n}\n// Java lesson 222: Data Type Best Practices",
        "خروجی نمونه:\n42 3.14 J true Java\nتوضیح: مرور نوع داده‌ها در درس «Data Type Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار انواع داده در Java را با ورودی‌های مختلف بسنجید.",
        "java");

})();
