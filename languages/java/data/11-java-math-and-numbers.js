(function () {
    const add = javaGroup("11. Java Math and Numbers");

    add(354,
        "Java Math Class",
        "در این درس «Java Math Class» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Math Class: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Math Class: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        double value = 16.0;\n        System.out.println(\"sqrt: \" + Math.sqrt(value));\n        System.out.println(\"pow: \" + Math.pow(2, 4));\n        System.out.println(\"round: \" + Math.round(4.6));\n    }\n}\n// Java lesson 354: Java Math Class",
        "خروجی نمونه:\nsqrt: 4.0\npow: 16.0\nround: 5\nتوضیح: مفهوم «Java Math Class» در کلاس Math و اعداد Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(355,
        "Math Constants",
        "در این درس «Math Constants» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math Constants: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math Constants: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.PI);\n        System.out.println(Math.E);\n    }\n}\n// Java lesson 355: Math Constants",
        "خروجی نمونه:\n3.141592653589793\n2.718281828459045\nتوضیح: محاسبه عددی در درس «Math Constants».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(356,
        "Math.PI",
        "در این درس «Math.PI» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.PI: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.PI: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.PI);\n    }\n}\n// Java lesson 356: Math.PI",
        "خروجی نمونه:\n3.141592653589793\nتوضیح: محاسبه عددی در درس «Math.PI».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(357,
        "Math.E",
        "در این درس «Math.E» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.E: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.E: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.E);\n    }\n}\n// Java lesson 357: Math.E",
        "خروجی نمونه:\n2.718281828459045\nتوضیح: محاسبه عددی در درس «Math.E».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(358,
        "Math.abs()",
        "در این درس «Math.abs()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.abs(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.abs(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.abs(-7.5));\n    }\n}\n// Java lesson 358: Math.abs()",
        "خروجی نمونه:\n7.5\nتوضیح: محاسبه عددی در درس «Math.abs()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(359,
        "Math.max()",
        "در این درس «Math.max()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.max(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.max(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.max(8, 12));\n    }\n}\n// Java lesson 359: Math.max()",
        "خروجی نمونه:\n12\nتوضیح: محاسبه عددی در درس «Math.max()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(360,
        "Math.min()",
        "در این درس «Math.min()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.min(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.min(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.min(8, 12));\n    }\n}\n// Java lesson 360: Math.min()",
        "خروجی نمونه:\n8\nتوضیح: محاسبه عددی در درس «Math.min()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(361,
        "Math.sqrt()",
        "در این درس «Math.sqrt()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.sqrt(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.sqrt(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.sqrt(144));\n    }\n}\n// Java lesson 361: Math.sqrt()",
        "خروجی نمونه:\n12.0\nتوضیح: محاسبه عددی در درس «Math.sqrt()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(362,
        "Math.cbrt()",
        "در این درس «Math.cbrt()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.cbrt(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.cbrt(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.cbrt(27));\n    }\n}\n// Java lesson 362: Math.cbrt()",
        "خروجی نمونه:\n3.0\nتوضیح: محاسبه عددی در درس «Math.cbrt()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(363,
        "Math.pow()",
        "در این درس «Math.pow()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.pow(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.pow(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.pow(2, 10));\n    }\n}\n// Java lesson 363: Math.pow()",
        "خروجی نمونه:\n1024.0\nتوضیح: محاسبه عددی در درس «Math.pow()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(364,
        "Math.floor()",
        "در این درس «Math.floor()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.floor(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.floor(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.floor(4.7));\n    }\n}\n// Java lesson 364: Math.floor()",
        "خروجی نمونه:\n4.0\nتوضیح: محاسبه عددی در درس «Math.floor()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(365,
        "Math.ceil()",
        "در این درس «Math.ceil()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.ceil(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.ceil(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.ceil(4.2));\n    }\n}\n// Java lesson 365: Math.ceil()",
        "خروجی نمونه:\n5.0\nتوضیح: محاسبه عددی در درس «Math.ceil()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(366,
        "Math.round()",
        "در این درس «Math.round()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.round(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.round(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.round(4.6));\n    }\n}\n// Java lesson 366: Math.round()",
        "خروجی نمونه:\n5\nتوضیح: محاسبه عددی در درس «Math.round()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(367,
        "Math.rint()",
        "در این درس «Math.rint()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.rint(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.rint(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.rint(4.5));\n        System.out.println(Math.rint(5.5));\n    }\n}\n// Java lesson 367: Math.rint()",
        "خروجی نمونه:\n4.0\n6.0\nتوضیح: محاسبه عددی در درس «Math.rint()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(368,
        "Math.random()",
        "در این درس «Math.random()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.random(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.random(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        double value = Math.random();\n        System.out.println(value >= 0 && value < 1);\n    }\n}\n// Java lesson 368: Math.random()",
        "خروجی نمونه:\ntrue\nتوضیح: محاسبه عددی در درس «Math.random()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(369,
        "Math.signum()",
        "در این درس «Math.signum()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.signum(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.signum(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.signum(-12));\n        System.out.println(Math.signum(0));\n    }\n}\n// Java lesson 369: Math.signum()",
        "خروجی نمونه:\n-1.0\n0.0\nتوضیح: محاسبه عددی در درس «Math.signum()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(370,
        "Math.hypot()",
        "در این درس «Math.hypot()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.hypot(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.hypot(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.hypot(3, 4));\n    }\n}\n// Java lesson 370: Math.hypot()",
        "خروجی نمونه:\n5.0\nتوضیح: محاسبه عددی در درس «Math.hypot()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(371,
        "Math.log()",
        "در این درس «Math.log()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.log(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.log(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.log(Math.E));\n    }\n}\n// Java lesson 371: Math.log()",
        "خروجی نمونه:\n1.0\nتوضیح: محاسبه عددی در درس «Math.log()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(372,
        "Math.log10()",
        "در این درس «Math.log10()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.log10(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.log10(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.log10(1000));\n    }\n}\n// Java lesson 372: Math.log10()",
        "خروجی نمونه:\n3.0\nتوضیح: محاسبه عددی در درس «Math.log10()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(373,
        "Math.exp()",
        "در این درس «Math.exp()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.exp(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.exp(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.exp(1));\n    }\n}\n// Java lesson 373: Math.exp()",
        "خروجی نمونه:\n2.718281828459045\nتوضیح: محاسبه عددی در درس «Math.exp()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(374,
        "Math.sin()",
        "در این درس «Math.sin()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.sin(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.sin(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.sin(Math.PI / 2));\n    }\n}\n// Java lesson 374: Math.sin()",
        "خروجی نمونه:\n1.0\nتوضیح: محاسبه عددی در درس «Math.sin()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(375,
        "Math.cos()",
        "در این درس «Math.cos()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.cos(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.cos(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.cos(0));\n    }\n}\n// Java lesson 375: Math.cos()",
        "خروجی نمونه:\n1.0\nتوضیح: محاسبه عددی در درس «Math.cos()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(376,
        "Math.tan()",
        "در این درس «Math.tan()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.tan(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.tan(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.tan(0));\n    }\n}\n// Java lesson 376: Math.tan()",
        "خروجی نمونه:\n0.0\nتوضیح: محاسبه عددی در درس «Math.tan()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(377,
        "Math.asin()",
        "در این درس «Math.asin()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.asin(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.asin(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.asin(1));\n    }\n}\n// Java lesson 377: Math.asin()",
        "خروجی نمونه:\n1.5707963267948966\nتوضیح: محاسبه عددی در درس «Math.asin()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(378,
        "Math.acos()",
        "در این درس «Math.acos()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.acos(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.acos(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.acos(1));\n    }\n}\n// Java lesson 378: Math.acos()",
        "خروجی نمونه:\n0.0\nتوضیح: محاسبه عددی در درس «Math.acos()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(379,
        "Math.atan()",
        "در این درس «Math.atan()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.atan(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.atan(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.atan(1));\n    }\n}\n// Java lesson 379: Math.atan()",
        "خروجی نمونه:\n0.7853981633974483\nتوضیح: محاسبه عددی در درس «Math.atan()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(380,
        "Math.atan2()",
        "در این درس «Math.atan2()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.atan2(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.atan2(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.atan2(1, 1));\n    }\n}\n// Java lesson 380: Math.atan2()",
        "خروجی نمونه:\n0.7853981633974483\nتوضیح: محاسبه عددی در درس «Math.atan2()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(381,
        "Math.toRadians()",
        "در این درس «Math.toRadians()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.toRadians(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.toRadians(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.toRadians(180));\n    }\n}\n// Java lesson 381: Math.toRadians()",
        "خروجی نمونه:\n3.141592653589793\nتوضیح: محاسبه عددی در درس «Math.toRadians()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(382,
        "Math.toDegrees()",
        "در این درس «Math.toDegrees()» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Math.toDegrees(): ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Math.toDegrees(): کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Math.toDegrees(Math.PI));\n    }\n}\n// Java lesson 382: Math.toDegrees()",
        "خروجی نمونه:\n180.0\nتوضیح: محاسبه عددی در درس «Math.toDegrees()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(383,
        "BigInteger",
        "در این درس «BigInteger» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["BigInteger: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "BigInteger: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        BigInteger a = new BigInteger(\"100000000000000000000\");\n        BigInteger b = BigInteger.valueOf(3);\n        System.out.println(a.multiply(b));\n    }\n}\n// Java lesson 383: BigInteger",
        "خروجی نمونه:\n300000000000000000000\nتوضیح: محاسبه عددی در درس «BigInteger».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(384,
        "BigDecimal",
        "در این درس «BigDecimal» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["BigDecimal: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "BigDecimal: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        BigDecimal a = new BigDecimal(\"0.1\");\n        BigDecimal b = new BigDecimal(\"0.2\");\n        System.out.println(a.add(b));\n    }\n}\n// Java lesson 384: BigDecimal",
        "خروجی نمونه:\n0.3\nتوضیح: محاسبه عددی در درس «BigDecimal».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(385,
        "BigDecimal Precision",
        "در این درس «BigDecimal Precision» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["BigDecimal Precision: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "BigDecimal Precision: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        BigDecimal value = new BigDecimal(\"123.456\");\n        System.out.println(value.precision());\n        System.out.println(value.scale());\n    }\n}\n// Java lesson 385: BigDecimal Precision",
        "خروجی نمونه:\n6\n3\nتوضیح: محاسبه عددی در درس «BigDecimal Precision».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(386,
        "BigDecimal Rounding",
        "در این درس «BigDecimal Rounding» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["BigDecimal Rounding: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "BigDecimal Rounding: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        BigDecimal value = new BigDecimal(\"12.345\");\n        System.out.println(value.setScale(2, RoundingMode.HALF_UP));\n    }\n}\n// Java lesson 386: BigDecimal Rounding",
        "خروجی نمونه:\n12.35\nتوضیح: محاسبه عددی در درس «BigDecimal Rounding».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(387,
        "RoundingMode",
        "در این درس «RoundingMode» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["RoundingMode: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "RoundingMode: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new BigDecimal(\"2.5\").setScale(0, RoundingMode.HALF_UP));\n        System.out.println(new BigDecimal(\"2.5\").setScale(0, RoundingMode.HALF_DOWN));\n    }\n}\n// Java lesson 387: RoundingMode",
        "خروجی نمونه:\n3\n2\nتوضیح: محاسبه عددی در درس «RoundingMode».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(388,
        "Number Class",
        "در این درس «Number Class» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Number Class: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Number Class: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        Number value = 42;\n        System.out.println(value.intValue());\n        System.out.println(value.doubleValue());\n    }\n}\n// Java lesson 388: Number Class",
        "خروجی نمونه:\n42\n42.0\nتوضیح: محاسبه عددی در درس «Number Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(389,
        "Numeric Wrapper Classes",
        "در این درس «Numeric Wrapper Classes» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Numeric Wrapper Classes: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Numeric Wrapper Classes: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer i = 10;\n        Double d = 2.5;\n        System.out.println(i + d);\n    }\n}\n// Java lesson 389: Numeric Wrapper Classes",
        "خروجی نمونه:\n12.5\nتوضیح: محاسبه عددی در درس «Numeric Wrapper Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(390,
        "Random Class",
        "در این درس «Random Class» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Random Class: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Random Class: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        Random random = new Random(42);\n        System.out.println(random.nextInt(100));\n        System.out.println(random.nextBoolean());\n    }\n}\n// Java lesson 390: Random Class",
        "خروجی نمونه:\n30\ntrue\nتوضیح: محاسبه عددی در درس «Random Class».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(391,
        "SecureRandom",
        "در این درس «SecureRandom» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["SecureRandom: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "SecureRandom: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        SecureRandom random = new SecureRandom();\n        byte[] bytes = new byte[8];\n        random.nextBytes(bytes);\n        System.out.println(bytes.length);\n    }\n}\n// Java lesson 391: SecureRandom",
        "خروجی نمونه:\n8\nتوضیح: محاسبه عددی در درس «SecureRandom».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(392,
        "ThreadLocalRandom",
        "در این درس «ThreadLocalRandom» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ThreadLocalRandom: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ThreadLocalRandom: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        int value = ThreadLocalRandom.current().nextInt(1, 10);\n        System.out.println(value >= 1 && value < 10);\n    }\n}\n// Java lesson 392: ThreadLocalRandom",
        "خروجی نمونه:\ntrue\nتوضیح: محاسبه عددی در درس «ThreadLocalRandom».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(393,
        "Numeric Overflow",
        "در این درس «Numeric Overflow» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Numeric Overflow: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Numeric Overflow: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        int max = Integer.MAX_VALUE;\n        System.out.println(max + 1);\n        System.out.println(Math.addExact(5, 3));\n    }\n}\n// Java lesson 393: Numeric Overflow",
        "خروجی نمونه:\n-2147483648\n8\nتوضیح: محاسبه عددی در درس «Numeric Overflow».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(394,
        "Floating-Point Precision",
        "در این درس «Floating-Point Precision» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Floating-Point Precision: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Floating-Point Precision: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(0.1 + 0.2);\n        System.out.println(BigDecimal.valueOf(0.1).add(BigDecimal.valueOf(0.2)));\n    }\n}\n// Java lesson 394: Floating-Point Precision",
        "خروجی نمونه:\n0.30000000000000004\n0.3\nتوضیح: محاسبه عددی در درس «Floating-Point Precision».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

    add(395,
        "Number Handling Best Practices",
        "در این درس «Number Handling Best Practices» را بررسی می‌کنیم. این بخش به ریاضیات و کار با اعداد اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Number Handling Best Practices: ریاضیات و کار با اعداد: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Number Handling Best Practices: کاربرد ریاضیات و کار با اعداد در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ریاضیات و کار با اعداد با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.math.*;\nimport java.util.*;\nimport java.security.SecureRandom;\nimport java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    public static void main(String[] args) {\n        BigDecimal price = new BigDecimal(\"19.99\");\n        BigDecimal tax = price.multiply(new BigDecimal(\"0.09\"));\n        System.out.println(tax.setScale(2, RoundingMode.HALF_UP));\n    }\n}\n// Java lesson 395: Number Handling Best Practices",
        "خروجی نمونه:\n1.80\nتوضیح: محاسبه عددی در درس «Number Handling Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ریاضیات و کار با اعداد را با ورودی‌های مختلف بسنجید.",
        "java");

})();
