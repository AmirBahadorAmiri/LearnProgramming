(function () {
    const add = javaGroup("40. Java Exception Handling");

    add(1257,
        "Java Exceptions",
        "در این درس «Java Exceptions» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Exceptions: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Java Exceptions: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(\"شروع\");\n            throw new IllegalStateException(\"خطا\");\n        } catch (IllegalStateException e) {\n            System.out.println(\"مدیریت شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1257: Java Exceptions",
        "خروجی نمونه:\nشروع\nمدیریت شد: خطا\nتوضیح: نمونه‌ای از مدیریت استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1258,
        "Exception Hierarchy",
        "در این درس «Exception Hierarchy» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Exception Hierarchy: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Exception Hierarchy: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1258: Exception Hierarchy",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1259,
        "Throwable Class",
        "در این درس «Throwable Class» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Throwable Class: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Throwable Class: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1259: Throwable Class",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1260,
        "Error Class",
        "در این درس «Error Class» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Error Class: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Error Class: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1260: Error Class",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1261,
        "Exception Class",
        "در این درس «Exception Class» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Exception Class: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Exception Class: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1261: Exception Class",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1262,
        "RuntimeException",
        "در این درس «RuntimeException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["RuntimeException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "RuntimeException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1262: RuntimeException",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1263,
        "Checked Exceptions",
        "در این درس «Checked Exceptions» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Checked Exceptions: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Checked Exceptions: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1263: Checked Exceptions",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1264,
        "Unchecked Exceptions",
        "در این درس «Unchecked Exceptions» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Unchecked Exceptions: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Unchecked Exceptions: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1264: Unchecked Exceptions",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1265,
        "Common Java Exceptions",
        "در این درس «Common Java Exceptions» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Common Java Exceptions: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Common Java Exceptions: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"unchecked\");\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1265: Common Java Exceptions",
        "خروجی نمونه:\nunchecked\nتوضیح: تفاوت استثناهای checked و unchecked.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1266,
        "NullPointerException",
        "در این درس «NullPointerException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["NullPointerException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "NullPointerException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = null;\n        try {\n            System.out.println(text.length());\n        } catch (NullPointerException e) {\n            System.out.println(\"رشته null است\");\n        }\n    }\n}\n// Java lesson 1266: NullPointerException",
        "خروجی نمونه:\nرشته null است\nتوضیح: مدیریت NullPointerException.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1267,
        "ArithmeticException",
        "در این درس «ArithmeticException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ArithmeticException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "ArithmeticException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(10 / 0);\n        } catch (ArithmeticException e) {\n            System.out.println(\"تقسیم بر صفر نامعتبر است\");\n        }\n    }\n}\n// Java lesson 1267: ArithmeticException",
        "خروجی نمونه:\nتقسیم بر صفر نامعتبر است\nتوضیح: مدیریت تقسیم بر صفر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1268,
        "ArrayIndexOutOfBoundsException",
        "در این درس «ArrayIndexOutOfBoundsException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ArrayIndexOutOfBoundsException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "ArrayIndexOutOfBoundsException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] nums = {1, 2};\n        try {\n            System.out.println(nums[5]);\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"شاخص نامعتبر\");\n        }\n    }\n}\n// Java lesson 1268: ArrayIndexOutOfBoundsException",
        "خروجی نمونه:\nشاخص نامعتبر\nتوضیح: مدیریت شاخص خارج از محدوده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1269,
        "ClassCastException",
        "در این درس «ClassCastException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ClassCastException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "ClassCastException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object obj = \"Java\";\n        try {\n            Integer number = (Integer) obj;\n        } catch (ClassCastException e) {\n            System.out.println(\"تبدیل نوع نامعتبر\");\n        }\n    }\n}\n// Java lesson 1269: ClassCastException",
        "خروجی نمونه:\nتبدیل نوع نامعتبر\nتوضیح: مدیریت Cast نامعتبر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1270,
        "NumberFormatException",
        "در این درس «NumberFormatException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["NumberFormatException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "NumberFormatException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            Integer.parseInt(\"abc\");\n        } catch (NumberFormatException e) {\n            System.out.println(\"عدد نامعتبر\");\n        }\n    }\n}\n// Java lesson 1270: NumberFormatException",
        "خروجی نمونه:\nعدد نامعتبر\nتوضیح: مدیریت قالب عدد نامعتبر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1271,
        "IllegalArgumentException",
        "در این درس «IllegalArgumentException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["IllegalArgumentException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "IllegalArgumentException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static void checkAge(int age) { if (age < 0) throw new IllegalArgumentException(\"سن نامعتبر\"); }\n\n    public static void main(String[] args) {\n        try {\n            checkAge(-1);\n        } catch (IllegalArgumentException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1271: IllegalArgumentException",
        "خروجی نمونه:\nسن نامعتبر\nتوضیح: اعتبارسنجی آرگومان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1272,
        "IllegalStateException",
        "در این درس «IllegalStateException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["IllegalStateException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "IllegalStateException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new IllegalStateException(\"وضعیت نامعتبر\");\n        } catch (IllegalStateException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1272: IllegalStateException",
        "خروجی نمونه:\nوضعیت نامعتبر\nتوضیح: مدیریت وضعیت نامعتبر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1273,
        "IOException",
        "در این درس «IOException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["IOException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "IOException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new IOException(\"خطای ورودی/خروجی\");\n        } catch (IOException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1273: IOException",
        "خروجی نمونه:\nخطای ورودی/خروجی\nتوضیح: مدیریت خطای I/O.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1274,
        "FileNotFoundException",
        "در این درس «FileNotFoundException» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["FileNotFoundException: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "FileNotFoundException: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new IOException(\"خطای ورودی/خروجی\");\n        } catch (IOException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1274: FileNotFoundException",
        "خروجی نمونه:\nخطای ورودی/خروجی\nتوضیح: مدیریت خطای I/O.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1275,
        "try Block",
        "در این درس «try Block» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["try Block: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "try Block: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(\"شروع\");\n            throw new IllegalStateException(\"خطا\");\n        } catch (IllegalStateException e) {\n            System.out.println(\"مدیریت شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1275: try Block",
        "خروجی نمونه:\nشروع\nمدیریت شد: خطا\nتوضیح: نمونه‌ای از مدیریت استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1276,
        "catch Block",
        "در این درس «catch Block» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["catch Block: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "catch Block: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(\"شروع\");\n            throw new IllegalStateException(\"خطا\");\n        } catch (IllegalStateException e) {\n            System.out.println(\"مدیریت شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1276: catch Block",
        "خروجی نمونه:\nشروع\nمدیریت شد: خطا\nتوضیح: نمونه‌ای از مدیریت استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1277,
        "Multiple catch Blocks",
        "در این درس «Multiple catch Blocks» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Multiple catch Blocks: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Multiple catch Blocks: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            int x = 10 / 0;\n        } catch (ArithmeticException e) {\n            System.out.println(\"حسابی\");\n        } catch (Exception e) {\n            System.out.println(\"عمومی\");\n        }\n    }\n}\n// Java lesson 1277: Multiple catch Blocks",
        "خروجی نمونه:\nحسابی\nتوضیح: چندین بلوک catch.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1278,
        "Multi-Catch",
        "در این درس «Multi-Catch» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Multi-Catch: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Multi-Catch: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            Object x = \"a\";\n            int n = (Integer) x;\n        } catch (NumberFormatException | ClassCastException e) {\n            System.out.println(\"خطای تبدیل\");\n        }\n    }\n}\n// Java lesson 1278: Multi-Catch",
        "خروجی نمونه:\nخطای تبدیل\nتوضیح: گرفتن چند استثنا با multi-catch.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1279,
        "finally Block",
        "در این درس «finally Block» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["finally Block: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "finally Block: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(\"کار\");\n        } finally {\n            System.out.println(\"پاکسازی\");\n        }\n    }\n}\n// Java lesson 1279: finally Block",
        "خروجی نمونه:\nکار\nپاکسازی\nتوضیح: اجرای همیشگی بلوک finally.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1280,
        "throw Keyword",
        "در این درس «throw Keyword» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["throw Keyword: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "throw Keyword: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static void risky() throws Exception { throw new Exception(\"خطر\"); }\n\n    public static void main(String[] args) {\n        try {\n            risky();\n        } catch (Exception e) {\n            System.out.println(\"گرفته شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1280: throw Keyword",
        "خروجی نمونه:\nگرفته شد: خطر\nتوضیح: پرتاب و انتشار استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1281,
        "throws Keyword",
        "در این درس «throws Keyword» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["throws Keyword: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "throws Keyword: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static void risky() throws Exception { throw new Exception(\"خطر\"); }\n\n    public static void main(String[] args) {\n        try {\n            risky();\n        } catch (Exception e) {\n            System.out.println(\"گرفته شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1281: throws Keyword",
        "خروجی نمونه:\nگرفته شد: خطر\nتوضیح: پرتاب و انتشار استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1282,
        "Custom Exceptions",
        "در این درس «Custom Exceptions» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Custom Exceptions: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Custom Exceptions: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static class CustomException extends Exception { CustomException(String message) { super(message); } }\n\n    public static void main(String[] args) {\n        try {\n            throw new CustomException(\"خطای سفارشی\");\n        } catch (CustomException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1282: Custom Exceptions",
        "خروجی نمونه:\nخطای سفارشی\nتوضیح: ساخت و استفاده از استثنای سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1283,
        "Creating Exception Classes",
        "در این درس «Creating Exception Classes» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Creating Exception Classes: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Creating Exception Classes: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static class CustomException extends Exception { CustomException(String message) { super(message); } }\n\n    public static void main(String[] args) {\n        try {\n            throw new CustomException(\"خطای سفارشی\");\n        } catch (CustomException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1283: Creating Exception Classes",
        "خروجی نمونه:\nخطای سفارشی\nتوضیح: ساخت و استفاده از استثنای سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1284,
        "Exception Constructors",
        "در این درس «Exception Constructors» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Exception Constructors: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Exception Constructors: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static class CustomException extends Exception { CustomException(String message) { super(message); } }\n\n    public static void main(String[] args) {\n        try {\n            throw new CustomException(\"خطای سفارشی\");\n        } catch (CustomException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1284: Exception Constructors",
        "خروجی نمونه:\nخطای سفارشی\nتوضیح: ساخت و استفاده از استثنای سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1285,
        "Exception Chaining",
        "در این درس «Exception Chaining» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Exception Chaining: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Exception Chaining: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"خطای بیرونی\", new IllegalArgumentException(\"علت\"));\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage() + \" / \" + e.getCause().getMessage());\n        }\n    }\n}\n// Java lesson 1285: Exception Chaining",
        "خروجی نمونه:\nخطای بیرونی / علت\nتوضیح: زنجیره و علت استثناها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1286,
        "Cause and Suppressed Exceptions",
        "در این درس «Cause and Suppressed Exceptions» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Cause and Suppressed Exceptions: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Cause and Suppressed Exceptions: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"خطای بیرونی\", new IllegalArgumentException(\"علت\"));\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage() + \" / \" + e.getCause().getMessage());\n        }\n    }\n}\n// Java lesson 1286: Cause and Suppressed Exceptions",
        "خروجی نمونه:\nخطای بیرونی / علت\nتوضیح: زنجیره و علت استثناها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1287,
        "try-with-resources",
        "در این درس «try-with-resources» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["try-with-resources: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "try-with-resources: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try (AutoCloseable resource = () -> System.out.println(\"بسته شد\")) {\n            System.out.println(\"استفاده از منبع\");\n        } catch (Exception e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1287: try-with-resources",
        "خروجی نمونه:\nاستفاده از منبع\nبسته شد\nتوضیح: بستن خودکار منبع در try-with-resources.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1288,
        "AutoCloseable Interface",
        "در این درس «AutoCloseable Interface» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["AutoCloseable Interface: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "AutoCloseable Interface: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try (AutoCloseable resource = () -> System.out.println(\"بسته شد\")) {\n            System.out.println(\"استفاده از منبع\");\n        } catch (Exception e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1288: AutoCloseable Interface",
        "خروجی نمونه:\nاستفاده از منبع\nبسته شد\nتوضیح: بستن خودکار منبع در try-with-resources.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1289,
        "Closeable Interface",
        "در این درس «Closeable Interface» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Closeable Interface: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Closeable Interface: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try (AutoCloseable resource = () -> System.out.println(\"بسته شد\")) {\n            System.out.println(\"استفاده از منبع\");\n        } catch (Exception e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1289: Closeable Interface",
        "خروجی نمونه:\nاستفاده از منبع\nبسته شد\nتوضیح: بستن خودکار منبع در try-with-resources.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1290,
        "Suppressed Exceptions",
        "در این درس «Suppressed Exceptions» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Suppressed Exceptions: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Suppressed Exceptions: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            throw new RuntimeException(\"خطای بیرونی\", new IllegalArgumentException(\"علت\"));\n        } catch (RuntimeException e) {\n            System.out.println(e.getMessage() + \" / \" + e.getCause().getMessage());\n        }\n    }\n}\n// Java lesson 1290: Suppressed Exceptions",
        "خروجی نمونه:\nخطای بیرونی / علت\nتوضیح: زنجیره و علت استثناها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1291,
        "Exception Propagation",
        "در این درس «Exception Propagation» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Exception Propagation: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Exception Propagation: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static void risky() throws Exception { throw new Exception(\"خطر\"); }\n\n    public static void main(String[] args) {\n        try {\n            risky();\n        } catch (Exception e) {\n            System.out.println(\"گرفته شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1291: Exception Propagation",
        "خروجی نمونه:\nگرفته شد: خطر\nتوضیح: پرتاب و انتشار استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1292,
        "Exception Rethrowing",
        "در این درس «Exception Rethrowing» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Exception Rethrowing: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Exception Rethrowing: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static void risky() throws Exception { throw new Exception(\"خطر\"); }\n\n    public static void main(String[] args) {\n        try {\n            risky();\n        } catch (Exception e) {\n            System.out.println(\"گرفته شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1292: Exception Rethrowing",
        "خروجی نمونه:\nگرفته شد: خطر\nتوضیح: پرتاب و انتشار استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1293,
        "Precise Rethrow",
        "در این درس «Precise Rethrow» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Precise Rethrow: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Precise Rethrow: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    static void risky() throws Exception { throw new Exception(\"خطر\"); }\n\n    public static void main(String[] args) {\n        try {\n            risky();\n        } catch (Exception e) {\n            System.out.println(\"گرفته شد: \" + e.getMessage());\n        }\n    }\n}\n// Java lesson 1293: Precise Rethrow",
        "خروجی نمونه:\nگرفته شد: خطر\nتوضیح: پرتاب و انتشار استثنا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1294,
        "Exception Handling Best Practices",
        "در این درس «Exception Handling Best Practices» را بررسی می‌کنیم. در این بخش مدیریت استثناها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Exception Handling Best Practices: مفاهیم اصلی مدیریت استثناها و قواعد پایه آن در Java.", "Exception Handling Best Practices: نکات عملی مدیریت استثناها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت استثناها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            int value = Integer.parseInt(\"42\");\n            System.out.println(value);\n        } catch (NumberFormatException e) {\n            System.out.println(\"ورودی نامعتبر\");\n        }\n    }\n}\n// Java lesson 1294: Exception Handling Best Practices",
        "خروجی نمونه:\n42\nتوضیح: مدیریت اصولی استثناها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت استثناها را با ورودی‌های مختلف بسنجید.",
        "java");

})();
