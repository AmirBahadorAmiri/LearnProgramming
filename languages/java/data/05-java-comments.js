(function () {
    const add = javaGroup("05. Java Comments");

    add(132,
        "Java Comments",
        "در این درس «Java Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        // Java Comments\n        /* نمونه کامنت توضیحی برای درس */\n        System.out.println(\"درس: Java Comments\");\n    }\n}\n// Java lesson 132: Java Comments",
        "خروجی نمونه:\nدرس: Java Comments\nتوضیح: کاربرد کامنت در «Java Comments».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(133,
        "Single-Line Comments",
        "در این درس «Single-Line Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Single-Line Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Single-Line Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        // این یک کامنت تک‌خطی است\n        int x = 10; // کامنت بعد از کد\n              System.out.println(\"کامنت‌ها در کامپایل نادیده گرفته می‌شوند.\");\n    }\n}\n// Java lesson 133: Single-Line Comments",
        "خروجی نمونه:\nکامنت‌ها در کامپایل نادیده گرفته می‌شوند.\nتوضیح: نحوه نوشتن کامنت در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(134,
        "Multi-Line Comments",
        "در این درس «Multi-Line Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Multi-Line Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Multi-Line Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        /* این کامنت\n           چند خطی است */\n        int x = 10;\n              System.out.println(\"کامنت‌ها در کامپایل نادیده گرفته می‌شوند.\");\n    }\n}\n// Java lesson 134: Multi-Line Comments",
        "خروجی نمونه:\nکامنت‌ها در کامپایل نادیده گرفته می‌شوند.\nتوضیح: نحوه نوشتن کامنت در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(135,
        "Documentation Comments",
        "در این درس «Documentation Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Documentation Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Documentation Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        /** مستندات کلاس */\n              System.out.println(\"کامنت‌ها در کامپایل نادیده گرفته می‌شوند.\");\n    }\n}\n// Java lesson 135: Documentation Comments",
        "خروجی نمونه:\nمستندات کلاس\nکامنت‌ها در کامپایل نادیده گرفته می‌شوند.\nتوضیح: نحوه نوشتن کامنت در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(136,
        "Javadoc Comments",
        "در این درس «Javadoc Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Javadoc Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Javadoc Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        // Javadoc Comments\n        /* نمونه کامنت توضیحی برای درس */\n        System.out.println(\"درس: Javadoc Comments\");\n    }\n}\n// Java lesson 136: Javadoc Comments",
        "خروجی نمونه:\nدرس: Javadoc Comments\nتوضیح: کاربرد کامنت در «Javadoc Comments».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(137,
        "Comment Syntax",
        "در این درس «Comment Syntax» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comment Syntax: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comment Syntax: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        // کامنت خطی\n        /* کامنت بلوکی */\n        /** کامنت مستندات */\n              System.out.println(\"کامنت‌ها در کامپایل نادیده گرفته می‌شوند.\");\n    }\n}\n// Java lesson 137: Comment Syntax",
        "خروجی نمونه:\nکامنت‌ها در کامپایل نادیده گرفته می‌شوند.\nتوضیح: نحوه نوشتن کامنت در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(138,
        "Inline Comments",
        "در این درس «Inline Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Inline Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Inline Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        int total = 5 /* مقدار اولیه */ + 10;\n              System.out.println(\"کامنت‌ها در کامپایل نادیده گرفته می‌شوند.\");\n    }\n}\n// Java lesson 138: Inline Comments",
        "خروجی نمونه:\nکامنت‌ها در کامپایل نادیده گرفته می‌شوند.\nتوضیح: نحوه نوشتن کامنت در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(139,
        "Block Comments",
        "در این درس «Block Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Block Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Block Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        /* بلوک توضیحی\n           برای چند خط کد */\n        int y = 20;\n              System.out.println(\"کامنت‌ها در کامپایل نادیده گرفته می‌شوند.\");\n    }\n}\n// Java lesson 139: Block Comments",
        "خروجی نمونه:\nکامنت‌ها در کامپایل نادیده گرفته می‌شوند.\nتوضیح: نحوه نوشتن کامنت در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(140,
        "Class Documentation",
        "در این درس «Class Documentation» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Class Documentation: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Class Documentation: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/** مستندات کلاس Main */\npublic class Main {\n    /** شمارنده نمونه */\n    private static int count = 0;\n\n    /** افزایش شمارنده */\n    public static void increase() {\n        count++;\n    }\n\n    public static void main(String[] args) {\n        increase();\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 140: Class Documentation",
        "خروجی نمونه:\ncount = 1\nتوضیح: مستندسازی کلاس، فیلد و متد با Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(141,
        "Method Documentation",
        "در این درس «Method Documentation» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Method Documentation: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Method Documentation: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/** مستندات کلاس Main */\npublic class Main {\n    /** شمارنده نمونه */\n    private static int count = 0;\n\n    /** افزایش شمارنده */\n    public static void increase() {\n        count++;\n    }\n\n    public static void main(String[] args) {\n        increase();\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 141: Method Documentation",
        "خروجی نمونه:\ncount = 1\nتوضیح: مستندسازی کلاس، فیلد و متد با Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(142,
        "Field Documentation",
        "در این درس «Field Documentation» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Field Documentation: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Field Documentation: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/** مستندات کلاس Main */\npublic class Main {\n    /** شمارنده نمونه */\n    private static int count = 0;\n\n    /** افزایش شمارنده */\n    public static void increase() {\n        count++;\n    }\n\n    public static void main(String[] args) {\n        increase();\n        System.out.println(\"count = \" + count);\n    }\n}\n// Java lesson 142: Field Documentation",
        "خروجی نمونه:\ncount = 1\nتوضیح: مستندسازی کلاس، فیلد و متد با Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(143,
        "Javadoc Tags",
        "در این درس «Javadoc Tags» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Javadoc Tags: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Javadoc Tags: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        // Javadoc Tags\n        /* نمونه کامنت توضیحی برای درس */\n        System.out.println(\"درس: Javadoc Tags\");\n    }\n}\n// Java lesson 143: Javadoc Tags",
        "خروجی نمونه:\nدرس: Javadoc Tags\nتوضیح: کاربرد کامنت در «Javadoc Tags».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(144,
        "@author",
        "در این درس «@author» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@author: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@author: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @author Sara\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @author\");\n    }\n}\n// Java lesson 144: @author",
        "خروجی نمونه:\nJavadoc tag: @author\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @author در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(145,
        "@version",
        "در این درس «@version» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@version: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@version: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @version 1.0\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @version\");\n    }\n}\n// Java lesson 145: @version",
        "خروجی نمونه:\nJavadoc tag: @version\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @version در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(146,
        "@param",
        "در این درس «@param» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@param: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@param: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @param value مقدار ورودی\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @param\");\n    }\n}\n// Java lesson 146: @param",
        "خروجی نمونه:\nJavadoc tag: @param\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @param در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(147,
        "@return",
        "در این درس «@return» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@return: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@return: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @return حاصل محاسبه\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @return\");\n    }\n}\n// Java lesson 147: @return",
        "خروجی نمونه:\nJavadoc tag: @return\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @return در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(148,
        "@throws",
        "در این درس «@throws» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@throws: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@throws: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @throws IllegalArgumentException اگر مقدار نامعتبر باشد\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @throws\");\n    }\n}\n// Java lesson 148: @throws",
        "خروجی نمونه:\nJavadoc tag: @throws\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @throws در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(149,
        "@exception",
        "در این درس «@exception» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@exception: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@exception: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @exception IOException در صورت خطای ورودی\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @exception\");\n    }\n}\n// Java lesson 149: @exception",
        "خروجی نمونه:\nJavadoc tag: @exception\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @exception در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(150,
        "@see",
        "در این درس «@see» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@see: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@see: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @see java.util.List\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @see\");\n    }\n}\n// Java lesson 150: @see",
        "خروجی نمونه:\nJavadoc tag: @see\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @see در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(151,
        "@since",
        "در این درس «@since» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@since: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@since: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @since 1.0\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @since\");\n    }\n}\n// Java lesson 151: @since",
        "خروجی نمونه:\nJavadoc tag: @since\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @since در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(152,
        "@deprecated",
        "در این درس «@deprecated» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@deprecated: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@deprecated: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @deprecated از متد جدید استفاده کنید\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @deprecated\");\n    }\n}\n// Java lesson 152: @deprecated",
        "خروجی نمونه:\nJavadoc tag: @deprecated\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @deprecated در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(153,
        "@link",
        "در این درس «@link» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@link: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@link: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * {@link java.util.List#size()}\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @link\");\n    }\n}\n// Java lesson 153: @link",
        "خروجی نمونه:\nJavadoc tag: @link\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @link در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(154,
        "@code",
        "در این درس «@code» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@code: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@code: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * {@code int x = 5;}\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @code\");\n    }\n}\n// Java lesson 154: @code",
        "خروجی نمونه:\nJavadoc tag: @code\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @code در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(155,
        "@literal",
        "در این درس «@literal» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@literal: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@literal: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * {@literal a < b}\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @literal\");\n    }\n}\n// Java lesson 155: @literal",
        "خروجی نمونه:\nJavadoc tag: @literal\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @literal در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(156,
        "@implNote",
        "در این درس «@implNote» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@implNote: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@implNote: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @implNote پیاده‌سازی از آرایه پویا استفاده می‌کند\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @implNote\");\n    }\n}\n// Java lesson 156: @implNote",
        "خروجی نمونه:\nJavadoc tag: @implNote\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @implNote در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(157,
        "@implSpec",
        "در این درس «@implSpec» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["@implSpec: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "@implSpec: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "/**\n * نمونه استفاده از تگ Javadoc.\n * @implSpec این متد قابل override است\n */\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Javadoc tag: @implSpec\");\n    }\n}\n// Java lesson 157: @implSpec",
        "خروجی نمونه:\nJavadoc tag: @implSpec\nمستندات با javadoc تولید می‌شود.\nتوضیح: کاربرد تگ @implSpec در مستندات Javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

    add(158,
        "Generating Javadoc",
        "در این درس «Generating Javadoc» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Generating Javadoc: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Generating Javadoc: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javadoc -d docs -author -version src/Main.java\n# Java lesson 158: Generating Javadoc",
        "خروجی نمونه:\ndocs/index.html ساخته شد.\nتوضیح: تولید مستندات HTML با ابزار javadoc.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(159,
        "Writing Effective Comments",
        "در این درس «Writing Effective Comments» را بررسی می‌کنیم. این بخش به کامنت‌ها و مستندسازی Javadoc اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Writing Effective Comments: کامنت‌ها و مستندسازی Javadoc: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Writing Effective Comments: کاربرد کامنت‌ها و مستندسازی Javadoc در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کامنت‌ها و مستندسازی Javadoc با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        // چرا این محاسبه انجام می‌شود، نه اینکه چه کاری انجام می‌شود\n        int price = 120;\n        int discount = price >= 100 ? 10 : 0; // قانون فروشگاه برای خرید بالای 100\n        System.out.println(\"تخفیف: \" + discount);\n    }\n}\n// Java lesson 159: Writing Effective Comments",
        "خروجی نمونه:\nتخفیف: 10\nتوضیح: نوشتن کامنت مفید که دلیل کد را توضیح می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کامنت‌ها و مستندسازی Javadoc را با ورودی‌های مختلف بسنجید.",
        "java");

})();
