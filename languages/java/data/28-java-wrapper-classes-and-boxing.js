(function () {
    const add = javaGroup("28. Java Wrapper Classes and Boxing");

    add(836,
        "Wrapper Classes",
        "در این درس «Wrapper Classes» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Wrapper Classes: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Wrapper Classes: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer i = 42;\n        Double d = 2.5;\n        Boolean b = true;\n        System.out.println(i + \" \" + d + \" \" + b);\n    }\n}\n// Java lesson 836: Wrapper Classes",
        "خروجی نمونه:\n42 2.5 true\nتوضیح: Wrapper و Boxing در درس «Wrapper Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(837,
        "Byte Class",
        "در این درس «Byte Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Byte Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Byte Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Byte.BYTES + \" \" + Byte.MIN_VALUE + \" \" + Byte.MAX_VALUE);\n    }\n}\n// Java lesson 837: Byte Class",
        "خروجی نمونه:\n1 -128 127\nتوضیح: Wrapper و Boxing در درس «Byte Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(838,
        "Short Class",
        "در این درس «Short Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Short Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Short Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Short.BYTES + \" \" + Short.MIN_VALUE + \" \" + Short.MAX_VALUE);\n    }\n}\n// Java lesson 838: Short Class",
        "خروجی نمونه:\n2 -32768 32767\nتوضیح: Wrapper و Boxing در درس «Short Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(839,
        "Integer Class",
        "در این درس «Integer Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Integer Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Integer Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.BYTES + \" \" + Integer.MIN_VALUE + \" \" + Integer.MAX_VALUE);\n    }\n}\n// Java lesson 839: Integer Class",
        "خروجی نمونه:\n4 -2147483648 2147483647\nتوضیح: Wrapper و Boxing در درس «Integer Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(840,
        "Long Class",
        "در این درس «Long Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Long Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Long Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Long.BYTES + \" \" + Long.MIN_VALUE + \" \" + Long.MAX_VALUE);\n    }\n}\n// Java lesson 840: Long Class",
        "خروجی نمونه:\n8 -9223372036854775808 9223372036854775807\nتوضیح: Wrapper و Boxing در درس «Long Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(841,
        "Float Class",
        "در این درس «Float Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Float Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Float Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Float.BYTES + \" \" + Float.MAX_VALUE);\n    }\n}\n// Java lesson 841: Float Class",
        "خروجی نمونه:\n4 3.4028235E38\nتوضیح: Wrapper و Boxing در درس «Float Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(842,
        "Double Class",
        "در این درس «Double Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Double Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Double Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Double.BYTES + \" \" + Double.MAX_VALUE);\n    }\n}\n// Java lesson 842: Double Class",
        "خروجی نمونه:\n8 1.7976931348623157E308\nتوضیح: Wrapper و Boxing در درس «Double Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(843,
        "Character Class",
        "در این درس «Character Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Character Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Character Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Character.isLetter('J'));\n        System.out.println(Character.toLowerCase('J'));\n    }\n}\n// Java lesson 843: Character Class",
        "خروجی نمونه:\ntrue\nj\nتوضیح: Wrapper و Boxing در درس «Character Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(844,
        "Boolean Class",
        "در این درس «Boolean Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Boolean Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Boolean Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Boolean.parseBoolean(\"true\"));\n    }\n}\n// Java lesson 844: Boolean Class",
        "خروجی نمونه:\ntrue\nتوضیح: Wrapper و Boxing در درس «Boolean Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(845,
        "Number Class",
        "در این درس «Number Class» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Number Class: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Number Class: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Number n = 42;\n        System.out.println(n.intValue() + \" \" + n.doubleValue());\n    }\n}\n// Java lesson 845: Number Class",
        "خروجی نمونه:\n42 42.0\nتوضیح: Wrapper و Boxing در درس «Number Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(846,
        "Primitive vs Wrapper Types",
        "در این درس «Primitive vs Wrapper Types» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Primitive vs Wrapper Types: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Primitive vs Wrapper Types: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int primitive = 5;\n        Integer wrapper = primitive;\n        System.out.println(wrapper.equals(5));\n    }\n}\n// Java lesson 846: Primitive vs Wrapper Types",
        "خروجی نمونه:\ntrue\nتوضیح: Wrapper و Boxing در درس «Primitive vs Wrapper Types».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(847,
        "Autoboxing",
        "در این درس «Autoboxing» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Autoboxing: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Autoboxing: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer value = 10;\n        System.out.println(value instanceof Integer);\n    }\n}\n// Java lesson 847: Autoboxing",
        "خروجی نمونه:\ntrue\nتوضیح: Wrapper و Boxing در درس «Autoboxing».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(848,
        "Unboxing",
        "در این درس «Unboxing» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Unboxing: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Unboxing: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 10;\n        int value = boxed;\n        System.out.println(value + 5);\n    }\n}\n// Java lesson 848: Unboxing",
        "خروجی نمونه:\n15\nتوضیح: Wrapper و Boxing در درس «Unboxing».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(849,
        "Boxing Conversion",
        "در این درس «Boxing Conversion» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Boxing Conversion: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Boxing Conversion: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int value = 7;\n        Integer boxed = Integer.valueOf(value);\n        System.out.println(boxed);\n    }\n}\n// Java lesson 849: Boxing Conversion",
        "خروجی نمونه:\n7\nتوضیح: Wrapper و Boxing در درس «Boxing Conversion».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(850,
        "Unboxing Conversion",
        "در این درس «Unboxing Conversion» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Unboxing Conversion: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Unboxing Conversion: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = Integer.valueOf(7);\n        int value = boxed;\n        System.out.println(value * 2);\n    }\n}\n// Java lesson 850: Unboxing Conversion",
        "خروجی نمونه:\n14\nتوضیح: Wrapper و Boxing در درس «Unboxing Conversion».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(851,
        "Wrapper Constructors",
        "در این درس «Wrapper Constructors» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Wrapper Constructors: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Wrapper Constructors: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer value = new Integer(42);\n        System.out.println(value);\n    }\n}\n// Java lesson 851: Wrapper Constructors",
        "خروجی نمونه:\n42\nتوضیح: Wrapper و Boxing در درس «Wrapper Constructors».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(852,
        "valueOf()",
        "در این درس «valueOf()» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["valueOf(): مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "valueOf(): نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer a = Integer.valueOf(\"42\");\n        Integer b = Integer.valueOf(42);\n        System.out.println(a.equals(b));\n    }\n}\n// Java lesson 852: valueOf()",
        "خروجی نمونه:\ntrue\nتوضیح: Wrapper و Boxing در درس «valueOf()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(853,
        "xxxValue() Methods",
        "در این درس «xxxValue() Methods» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["xxxValue() Methods: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "xxxValue() Methods: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer i = 42;\n        System.out.println(i.byteValue());\n        System.out.println(i.doubleValue());\n    }\n}\n// Java lesson 853: xxxValue() Methods",
        "خروجی نمونه:\n42\n42.0\nتوضیح: Wrapper و Boxing در درس «xxxValue() Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(854,
        "parseXxx() Methods",
        "در این درس «parseXxx() Methods» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["parseXxx() Methods: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "parseXxx() Methods: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int i = Integer.parseInt(\"42\");\n        double d = Double.parseDouble(\"3.14\");\n        System.out.println(i + d);\n    }\n}\n// Java lesson 854: parseXxx() Methods",
        "خروجی نمونه:\n45.14\nتوضیح: Wrapper و Boxing در درس «parseXxx() Methods».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(855,
        "compare()",
        "در این درس «compare()» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["compare(): مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "compare(): نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.compare(3, 7));\n    }\n}\n// Java lesson 855: compare()",
        "خروجی نمونه:\n-1\nتوضیح: Wrapper و Boxing در درس «compare()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(856,
        "compareTo()",
        "در این درس «compareTo()» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["compareTo(): مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "compareTo(): نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.valueOf(7).compareTo(3));\n    }\n}\n// Java lesson 856: compareTo()",
        "خروجی نمونه:\n1\nتوضیح: Wrapper و Boxing در درس «compareTo()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(857,
        "Wrapper Constants",
        "در این درس «Wrapper Constants» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Wrapper Constants: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Wrapper Constants: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.BYTES + \" \" + Integer.SIZE);\n    }\n}\n// Java lesson 857: Wrapper Constants",
        "خروجی نمونه:\n4 32\nتوضیح: Wrapper و Boxing در درس «Wrapper Constants».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(858,
        "MIN_VALUE",
        "در این درس «MIN_VALUE» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["MIN_VALUE: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "MIN_VALUE: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.MIN_VALUE);\n    }\n}\n// Java lesson 858: MIN_VALUE",
        "خروجی نمونه:\n-2147483648\nتوضیح: Wrapper و Boxing در درس «MIN_VALUE».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(859,
        "MAX_VALUE",
        "در این درس «MAX_VALUE» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["MAX_VALUE: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "MAX_VALUE: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.MAX_VALUE);\n    }\n}\n// Java lesson 859: MAX_VALUE",
        "خروجی نمونه:\n2147483647\nتوضیح: Wrapper و Boxing در درس «MAX_VALUE».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(860,
        "SIZE",
        "در این درس «SIZE» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["SIZE: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "SIZE: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.SIZE);\n    }\n}\n// Java lesson 860: SIZE",
        "خروجی نمونه:\n32\nتوضیح: Wrapper و Boxing در درس «SIZE».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(861,
        "BYTES",
        "در این درس «BYTES» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BYTES: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "BYTES: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.BYTES);\n    }\n}\n// Java lesson 861: BYTES",
        "خروجی نمونه:\n4\nتوضیح: Wrapper و Boxing در درس «BYTES».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(862,
        "TYPE",
        "در این درس «TYPE» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["TYPE: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "TYPE: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Integer.TYPE);\n    }\n}\n// Java lesson 862: TYPE",
        "خروجی نمونه:\nint\nتوضیح: Wrapper و Boxing در درس «TYPE».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(863,
        "Integer Cache",
        "در این درس «Integer Cache» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Integer Cache: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Integer Cache: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer a = 127;\n        Integer b = 127;\n        Integer c = 128;\n        Integer d = 128;\n        System.out.println((a == b) + \" \" + (c == d));\n    }\n}\n// Java lesson 863: Integer Cache",
        "خروجی نمونه:\ntrue false\nتوضیح: Wrapper و Boxing در درس «Integer Cache».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(864,
        "Null Unboxing",
        "در این درس «Null Unboxing» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Null Unboxing: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Null Unboxing: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer value = null;\n        try {\n            int n = value;\n            System.out.println(n);\n        } catch (NullPointerException e) {\n            System.out.println(\"unboxing مقدار null خطا می‌دهد\");\n        }\n    }\n}\n// Java lesson 864: Null Unboxing",
        "خروجی نمونه:\nunboxing مقدار null خطا می‌دهد\nتوضیح: Wrapper و Boxing در درس «Null Unboxing».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

    add(865,
        "Wrapper Best Practices",
        "در این درس «Wrapper Best Practices» را بررسی می‌کنیم. در این بخش Wrapperها و Boxing را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Wrapper Best Practices: مفاهیم اصلی Wrapperها و Boxing و قواعد پایه آن در Java.", "Wrapper Best Practices: نکات عملی Wrapperها و Boxing برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Wrapperها و Boxing با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer value = Integer.valueOf(42);\n        System.out.println(value.equals(42) && value != null);\n    }\n}\n// Java lesson 865: Wrapper Best Practices",
        "خروجی نمونه:\ntrue\nتوضیح: Wrapper و Boxing در درس «Wrapper Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Wrapperها و Boxing را با ورودی‌های مختلف بسنجید.",
        "java");

})();
