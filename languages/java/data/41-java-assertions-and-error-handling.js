(function () {
    const add = javaGroup("41. Java Assertions and Error Handling");

    add(1295,
        "Java Assertions",
        "در این درس «Java Assertions» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Assertions: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Assertions: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        assert age >= 18 : \"سن باید حداقل 18 باشد\";\n        System.out.println(\"تایید شد\");\n    }\n}\n// Java lesson 1295: Java Assertions",
        "خروجی نمونه:\nتایید شد\nتوضیح: استفاده از assert برای بررسی فرض‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1296,
        "assert Keyword",
        "در این درس «assert Keyword» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["assert Keyword: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "assert Keyword: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        assert age >= 18 : \"سن باید حداقل 18 باشد\";\n        System.out.println(\"تایید شد\");\n    }\n}\n// Java lesson 1296: assert Keyword",
        "خروجی نمونه:\nتایید شد\nتوضیح: استفاده از assert برای بررسی فرض‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1297,
        "Assertion Expressions",
        "در این درس «Assertion Expressions» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Assertion Expressions: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Assertion Expressions: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        assert age >= 18 : \"سن باید حداقل 18 باشد\";\n        System.out.println(\"تایید شد\");\n    }\n}\n// Java lesson 1297: Assertion Expressions",
        "خروجی نمونه:\nتایید شد\nتوضیح: استفاده از assert برای بررسی فرض‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1298,
        "Assertion Messages",
        "در این درس «Assertion Messages» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Assertion Messages: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Assertion Messages: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        assert age >= 18 : \"سن باید حداقل 18 باشد\";\n        System.out.println(\"تایید شد\");\n    }\n}\n// Java lesson 1298: Assertion Messages",
        "خروجی نمونه:\nتایید شد\nتوضیح: استفاده از assert برای بررسی فرض‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1299,
        "Enabling Assertions",
        "در این درس «Enabling Assertions» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Enabling Assertions: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Enabling Assertions: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -ea Main\n# Java lesson 1299: Enabling Assertions",
        "خروجی نمونه:\nAssertions فعال شد.\nتوضیح: فعال کردن assertion در اجرا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1300,
        "Disabling Assertions",
        "در این درس «Disabling Assertions» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Disabling Assertions: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Disabling Assertions: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java Main\n# Java lesson 1300: Disabling Assertions",
        "خروجی نمونه:\nAssertions غیرفعال است.\nتوضیح: غیرفعال بودن assertion به‌صورت پیش‌فرض.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1301,
        "AssertionError",
        "در این درس «AssertionError» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["AssertionError: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "AssertionError: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            assert false : \"شکست\";\n        } catch (AssertionError e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1301: AssertionError",
        "خروجی نمونه:\nشکست\nتوضیح: پرتاب AssertionError.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1302,
        "Assertions vs Exceptions",
        "در این درس «Assertions vs Exceptions» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Assertions vs Exceptions: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Assertions vs Exceptions: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int value = -5;\n        if (value < 0) throw new IllegalArgumentException(\"مقدار منفی\");\n        System.out.println(value);\n    }\n}\n// Java lesson 1302: Assertions vs Exceptions",
        "خروجی نمونه:\nIllegalArgumentException\nتوضیح: تفاوت assert و استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1303,
        "Error Handling Strategies",
        "در این درس «Error Handling Strategies» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Error Handling Strategies: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Error Handling Strategies: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"42\";\n        if (input == null) throw new IllegalArgumentException(\"ورودی null\");\n        System.out.println(Integer.parseInt(input));\n    }\n}\n// Java lesson 1303: Error Handling Strategies",
        "خروجی نمونه:\n42\nتوضیح: طراحی fail-fast و دفاعی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1304,
        "Defensive Programming",
        "در این درس «Defensive Programming» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Defensive Programming: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Defensive Programming: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"42\";\n        if (input == null) throw new IllegalArgumentException(\"ورودی null\");\n        System.out.println(Integer.parseInt(input));\n    }\n}\n// Java lesson 1304: Defensive Programming",
        "خروجی نمونه:\n42\nتوضیح: طراحی fail-fast و دفاعی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1305,
        "Input Validation",
        "در این درس «Input Validation» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Input Validation: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Input Validation: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static int validate(String input) { if (input == null || input.isBlank()) throw new IllegalArgumentException(\"ورودی خالی\"); return Integer.parseInt(input); }\n\n    public static void main(String[] args) {\n        String input = \"42\";\n        int value = validate(input);\n        System.out.println(value);\n    }\n}\n// Java lesson 1305: Input Validation",
        "خروجی نمونه:\n42\nتوضیح: اعتبارسنجی ورودی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1306,
        "Fail-Fast Design",
        "در این درس «Fail-Fast Design» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Fail-Fast Design: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Fail-Fast Design: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"42\";\n        if (input == null) throw new IllegalArgumentException(\"ورودی null\");\n        System.out.println(Integer.parseInt(input));\n    }\n}\n// Java lesson 1306: Fail-Fast Design",
        "خروجی نمونه:\n42\nتوضیح: طراحی fail-fast و دفاعی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1307,
        "Error Reporting",
        "در این درس «Error Reporting» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Error Reporting: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Error Reporting: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"خطای نمونه\");\n        } catch (RuntimeException e) {\n            e.printStackTrace();\n            System.out.println(\"خطا گزارش شد\");\n        }\n    }\n}\n// Java lesson 1307: Error Reporting",
        "خروجی نمونه:\njava.lang.RuntimeException: خطای نمونه\nخطا گزارش شد\nتوضیح: گزارش stack trace.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1308,
        "Logging Exceptions",
        "در این درس «Logging Exceptions» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Logging Exceptions: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Logging Exceptions: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            Integer.parseInt(\"x\");\n        } catch (NumberFormatException e) {\n            System.err.println(\"خطا: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1308: Logging Exceptions",
        "خروجی نمونه:\nخطا: For input string: \"x\"\nتوضیح: ثبت خطا هنگام مدیریت استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1309,
        "Exception Stack Traces",
        "در این درس «Exception Stack Traces» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Exception Stack Traces: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Exception Stack Traces: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"خطای نمونه\");\n        } catch (RuntimeException e) {\n            e.printStackTrace();\n            System.out.println(\"خطا گزارش شد\");\n        }\n    }\n}\n// Java lesson 1309: Exception Stack Traces",
        "خروجی نمونه:\njava.lang.RuntimeException: خطای نمونه\nخطا گزارش شد\nتوضیح: گزارش stack trace.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1310,
        "Error Handling Best Practices",
        "در این درس «Error Handling Best Practices» را بررسی می‌کنیم. این بخش به Assertion و مدیریت خطا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Error Handling Best Practices: Assertion و مدیریت خطا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Error Handling Best Practices: کاربرد Assertion و مدیریت خطا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Assertion و مدیریت خطا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"42\";\n        if (input == null) throw new IllegalArgumentException(\"ورودی null\");\n        System.out.println(Integer.parseInt(input));\n    }\n}\n// Java lesson 1310: Error Handling Best Practices",
        "خروجی نمونه:\n42\nتوضیح: طراحی fail-fast و دفاعی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Assertion و مدیریت خطا را با ورودی‌های مختلف بسنجید.",
        "java");

})();
