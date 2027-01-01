(function () {
    const add = javaGroup("59. Java Logging and Monitoring");

    add(1911,
        "Java Logging",
        "در این درس «Java Logging» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Logging: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Logging: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"errors\");\n        try {\n            Integer.parseInt(\"x\");\n        } catch (NumberFormatException e) {\n            logger.log(Level.WARNING, \"ورودی نامعتبر\", e);\n        }\n    }\n}\n// Java lesson 1911: Java Logging",
        "خروجی نمونه:\nWARNING: ورودی نامعتبر\njava.lang.NumberFormatException: For input string: \"x\"\nتوضیح: ثبت استثنا در Logger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1912,
        "java.util.logging",
        "در این درس «java.util.logging» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["java.util.logging: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "java.util.logging: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1912: java.util.logging",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1913,
        "Logger Class",
        "در این درس «Logger Class» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Logger Class: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Logger Class: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1913: Logger Class",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1914,
        "Log Levels",
        "در این درس «Log Levels» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Log Levels: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Log Levels: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1914: Log Levels",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1915,
        "SEVERE",
        "در این درس «SEVERE» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["SEVERE: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "SEVERE: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1915: SEVERE",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1916,
        "WARNING",
        "در این درس «WARNING» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["WARNING: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "WARNING: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1916: WARNING",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1917,
        "INFO",
        "در این درس «INFO» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["INFO: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "INFO: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1917: INFO",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1918,
        "CONFIG",
        "در این درس «CONFIG» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CONFIG: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CONFIG: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1918: CONFIG",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1919,
        "FINE",
        "در این درس «FINE» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["FINE: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "FINE: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1919: FINE",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1920,
        "FINER",
        "در این درس «FINER» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["FINER: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "FINER: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1920: FINER",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1921,
        "FINEST",
        "در این درس «FINEST» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["FINEST: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "FINEST: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"demo\");\n        logger.setLevel(Level.INFO);\n        logger.info(\"پیام اطلاع‌رسانی\");\n        System.out.println(logger.getName());\n    }\n}\n// Java lesson 1921: FINEST",
        "خروجی نمونه:\nپیام اطلاع‌رسانی\nINFO: پیام اطلاع‌رسانی\ndemo\nتوضیح: ثبت پیام با Logger و سطح INFO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1922,
        "Log Handlers",
        "در این درس «Log Handlers» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Log Handlers: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Log Handlers: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"handler\");\n        logger.setUseParentHandlers(false);\n        ConsoleHandler handler = new ConsoleHandler();\n        logger.addHandler(handler);\n        logger.info(\"با Handler چاپ شد\");\n    }\n}\n// Java lesson 1922: Log Handlers",
        "خروجی نمونه:\nINFO: با Handler چاپ شد\nتوضیح: افزودن Handler به Logger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1923,
        "ConsoleHandler",
        "در این درس «ConsoleHandler» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ConsoleHandler: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ConsoleHandler: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"handler\");\n        logger.setUseParentHandlers(false);\n        ConsoleHandler handler = new ConsoleHandler();\n        logger.addHandler(handler);\n        logger.info(\"با Handler چاپ شد\");\n    }\n}\n// Java lesson 1923: ConsoleHandler",
        "خروجی نمونه:\nINFO: با Handler چاپ شد\nتوضیح: افزودن Handler به Logger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1924,
        "FileHandler",
        "در این درس «FileHandler» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["FileHandler: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "FileHandler: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"handler\");\n        logger.setUseParentHandlers(false);\n        ConsoleHandler handler = new ConsoleHandler();\n        logger.addHandler(handler);\n        logger.info(\"با Handler چاپ شد\");\n    }\n}\n// Java lesson 1924: FileHandler",
        "خروجی نمونه:\nINFO: با Handler چاپ شد\nتوضیح: افزودن Handler به Logger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1925,
        "StreamHandler",
        "در این درس «StreamHandler» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["StreamHandler: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "StreamHandler: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"handler\");\n        logger.setUseParentHandlers(false);\n        ConsoleHandler handler = new ConsoleHandler();\n        logger.addHandler(handler);\n        logger.info(\"با Handler چاپ شد\");\n    }\n}\n// Java lesson 1925: StreamHandler",
        "خروجی نمونه:\nINFO: با Handler چاپ شد\nتوضیح: افزودن Handler به Logger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1926,
        "Logging Formatters",
        "در این درس «Logging Formatters» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Logging Formatters: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Logging Formatters: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SimpleFormatter formatter = new SimpleFormatter();\n        System.out.println(formatter.getClass().getSimpleName());\n    }\n}\n// Java lesson 1926: Logging Formatters",
        "خروجی نمونه:\nSimpleFormatter\nتوضیح: قالب‌بندی خروجی لاگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1927,
        "SimpleFormatter",
        "در این درس «SimpleFormatter» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["SimpleFormatter: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "SimpleFormatter: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SimpleFormatter formatter = new SimpleFormatter();\n        System.out.println(formatter.getClass().getSimpleName());\n    }\n}\n// Java lesson 1927: SimpleFormatter",
        "خروجی نمونه:\nSimpleFormatter\nتوضیح: قالب‌بندی خروجی لاگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1928,
        "XMLFormatter",
        "در این درس «XMLFormatter» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["XMLFormatter: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "XMLFormatter: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SimpleFormatter formatter = new SimpleFormatter();\n        System.out.println(formatter.getClass().getSimpleName());\n    }\n}\n// Java lesson 1928: XMLFormatter",
        "خروجی نمونه:\nSimpleFormatter\nتوضیح: قالب‌بندی خروجی لاگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1929,
        "Logging Filters",
        "در این درس «Logging Filters» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Logging Filters: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Logging Filters: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"filter\");\n        logger.setFilter(record -> record.getMessage().contains(\"مهم\"));\n        System.out.println(logger.getFilter() != null);\n    }\n}\n// Java lesson 1929: Logging Filters",
        "خروجی نمونه:\ntrue\nتوضیح: فیلتر کردن رکوردهای لاگ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1930,
        "Logging Configuration",
        "در این درس «Logging Configuration» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Logging Configuration: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Logging Configuration: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "handlers=java.util.logging.ConsoleHandler\n.level=INFO\njava.util.logging.FileHandler.pattern=app-%g.log\njava.util.logging.FileHandler.limit=1000000\njava.util.logging.FileHandler.count=3\n# Java lesson 1930: Logging Configuration",
        "خروجی نمونه:\nتنظیم logging.properties\nچرخش فایل لاگ با count و limit\nتوضیح: پیکربندی logging و چرخش فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1931,
        "Logging Exceptions",
        "در این درس «Logging Exceptions» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Logging Exceptions: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Logging Exceptions: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"errors\");\n        try {\n            Integer.parseInt(\"x\");\n        } catch (NumberFormatException e) {\n            logger.log(Level.WARNING, \"ورودی نامعتبر\", e);\n        }\n    }\n}\n// Java lesson 1931: Logging Exceptions",
        "خروجی نمونه:\nWARNING: ورودی نامعتبر\njava.lang.NumberFormatException: For input string: \"x\"\nتوضیح: ثبت استثنا در Logger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1932,
        "Log Rotation",
        "در این درس «Log Rotation» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Log Rotation: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Log Rotation: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "handlers=java.util.logging.ConsoleHandler\n.level=INFO\njava.util.logging.FileHandler.pattern=app-%g.log\njava.util.logging.FileHandler.limit=1000000\njava.util.logging.FileHandler.count=3\n# Java lesson 1932: Log Rotation",
        "خروجی نمونه:\nتنظیم logging.properties\nچرخش فایل لاگ با count و limit\nتوضیح: پیکربندی logging و چرخش فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1933,
        "Structured Logging Concepts",
        "در این درس «Structured Logging Concepts» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Structured Logging Concepts: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Structured Logging Concepts: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "handlers=java.util.logging.ConsoleHandler\n.level=INFO\njava.util.logging.FileHandler.pattern=app-%g.log\njava.util.logging.FileHandler.limit=1000000\njava.util.logging.FileHandler.count=3\n# Java lesson 1933: Structured Logging Concepts",
        "خروجی نمونه:\nتنظیم logging.properties\nچرخش فایل لاگ با count و limit\nتوضیح: پیکربندی logging و چرخش فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1934,
        "Application Monitoring",
        "در این درس «Application Monitoring» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Application Monitoring: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Application Monitoring: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -XX:StartFlightRecording=duration=30s,filename=app.jfr -jar app.jar\njfr summary app.jfr\njcmd <pid> JFR.start\n# Java lesson 1934: Application Monitoring",
        "خروجی نمونه:\nRecording started\napp.jfr ساخته شد.\nتوضیح: ضبط و تحلیل رویدادهای JFR.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1935,
        "Java Flight Recorder",
        "در این درس «Java Flight Recorder» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Flight Recorder: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Flight Recorder: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -XX:StartFlightRecording=duration=30s,filename=app.jfr -jar app.jar\njfr summary app.jfr\njcmd <pid> JFR.start\n# Java lesson 1935: Java Flight Recorder",
        "خروجی نمونه:\nRecording started\napp.jfr ساخته شد.\nتوضیح: ضبط و تحلیل رویدادهای JFR.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1936,
        "JFR Events",
        "در این درس «JFR Events» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JFR Events: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JFR Events: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -XX:StartFlightRecording=duration=30s,filename=app.jfr -jar app.jar\njfr summary app.jfr\njcmd <pid> JFR.start\n# Java lesson 1936: JFR Events",
        "خروجی نمونه:\nRecording started\napp.jfr ساخته شد.\nتوضیح: ضبط و تحلیل رویدادهای JFR.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1937,
        "Java Mission Control",
        "در این درس «Java Mission Control» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Mission Control: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Mission Control: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -XX:StartFlightRecording=duration=30s,filename=app.jfr -jar app.jar\njfr summary app.jfr\njcmd <pid> JFR.start\n# Java lesson 1937: Java Mission Control",
        "خروجی نمونه:\nRecording started\napp.jfr ساخته شد.\nتوضیح: ضبط و تحلیل رویدادهای JFR.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1938,
        "Runtime Monitoring",
        "در این درس «Runtime Monitoring» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Runtime Monitoring: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Runtime Monitoring: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -XX:StartFlightRecording=duration=30s,filename=app.jfr -jar app.jar\njfr summary app.jfr\njcmd <pid> JFR.start\n# Java lesson 1938: Runtime Monitoring",
        "خروجی نمونه:\nRecording started\napp.jfr ساخته شد.\nتوضیح: ضبط و تحلیل رویدادهای JFR.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1939,
        "Logging Best Practices",
        "در این درس «Logging Best Practices» را بررسی می‌کنیم. این بخش به Logging و Monitoring اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Logging Best Practices: Logging و Monitoring: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Logging Best Practices: کاربرد Logging و Monitoring در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Logging و Monitoring با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.logging.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Logger logger = Logger.getLogger(\"errors\");\n        try {\n            Integer.parseInt(\"x\");\n        } catch (NumberFormatException e) {\n            logger.log(Level.WARNING, \"ورودی نامعتبر\", e);\n        }\n    }\n}\n// Java lesson 1939: Logging Best Practices",
        "خروجی نمونه:\nWARNING: ورودی نامعتبر\njava.lang.NumberFormatException: For input string: \"x\"\nتوضیح: ثبت استثنا در Logger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Logging و Monitoring را با ورودی‌های مختلف بسنجید.",
        "java");

})();
