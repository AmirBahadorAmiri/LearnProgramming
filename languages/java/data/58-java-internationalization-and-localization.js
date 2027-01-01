(function () {
    const add = javaGroup("58. Java Internationalization and Localization");

    add(1887,
        "Internationalization",
        "در این درس «Internationalization» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Internationalization: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Internationalization: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.printf(new Locale(\"fa\"), \"%.1f%n\", 3.14);\n    }\n}\n// Java lesson 1887: Internationalization",
        "خروجی نمونه:\n3.1\nتوضیح: اصول بین‌المللی‌سازی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1888,
        "Localization",
        "در این درس «Localization» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Localization: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Localization: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.printf(new Locale(\"fa\"), \"%.1f%n\", 3.14);\n    }\n}\n// Java lesson 1888: Localization",
        "خروجی نمونه:\n3.1\nتوضیح: اصول بین‌المللی‌سازی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1889,
        "Locale Class",
        "در این درس «Locale Class» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Locale Class: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Locale Class: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Locale locale = Locale.forLanguageTag(\"fa-IR\");\n        System.out.println(locale.getLanguage() + \"-\" + locale.getCountry());\n    }\n}\n// Java lesson 1889: Locale Class",
        "خروجی نمونه:\nfa-IR\nتوضیح: ساخت Locale از تگ زبان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1890,
        "Locale Creation",
        "در این درس «Locale Creation» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Locale Creation: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Locale Creation: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Locale locale = Locale.forLanguageTag(\"fa-IR\");\n        System.out.println(locale.getLanguage() + \"-\" + locale.getCountry());\n    }\n}\n// Java lesson 1890: Locale Creation",
        "خروجی نمونه:\nfa-IR\nتوضیح: ساخت Locale از تگ زبان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1891,
        "Language Tags",
        "در این درس «Language Tags» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Language Tags: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Language Tags: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Locale locale = Locale.forLanguageTag(\"fa-IR\");\n        System.out.println(locale.getLanguage() + \"-\" + locale.getCountry());\n    }\n}\n// Java lesson 1891: Language Tags",
        "خروجی نمونه:\nfa-IR\nتوضیح: ساخت Locale از تگ زبان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1892,
        "ResourceBundle",
        "در این درس «ResourceBundle» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ResourceBundle: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "ResourceBundle: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Locale locale = Locale.US;\n        System.out.println(locale.getDisplayLanguage());\n    }\n}\n// Java lesson 1892: ResourceBundle",
        "خروجی نمونه:\nEnglish\nتوضیح: بارگذاری پیام‌های محلی با ResourceBundle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1893,
        "PropertyResourceBundle",
        "در این درس «PropertyResourceBundle» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["PropertyResourceBundle: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "PropertyResourceBundle: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Locale locale = Locale.US;\n        System.out.println(locale.getDisplayLanguage());\n    }\n}\n// Java lesson 1893: PropertyResourceBundle",
        "خروجی نمونه:\nEnglish\nتوضیح: بارگذاری پیام‌های محلی با ResourceBundle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1894,
        "ListResourceBundle",
        "در این درس «ListResourceBundle» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ListResourceBundle: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "ListResourceBundle: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Locale locale = Locale.US;\n        System.out.println(locale.getDisplayLanguage());\n    }\n}\n// Java lesson 1894: ListResourceBundle",
        "خروجی نمونه:\nEnglish\nتوضیح: بارگذاری پیام‌های محلی با ResourceBundle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1895,
        "Message Formatting",
        "در این درس «Message Formatting» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Message Formatting: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Message Formatting: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Locale.getDefault());\n    }\n}\n// Java lesson 1895: Message Formatting",
        "خروجی نمونه:\nen_US\nتوضیح: نمونه‌ای از Internationalization.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1896,
        "MessageFormat",
        "در این درس «MessageFormat» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["MessageFormat: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "MessageFormat: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(MessageFormat.format(\"سلام {0}، {1} پیام داری\", \"Ali\", 3));\n    }\n}\n// Java lesson 1896: MessageFormat",
        "خروجی نمونه:\nسلام Ali، 3 پیام داری\nتوضیح: قالب‌بندی پیام با MessageFormat.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1897,
        "Number Formatting",
        "در این درس «Number Formatting» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Number Formatting: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Number Formatting: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(NumberFormat.getNumberInstance(Locale.US).format(1234567.5));\n    }\n}\n// Java lesson 1897: Number Formatting",
        "خروجی نمونه:\n1,234,567.5\nتوضیح: قالب‌بندی عدد بر اساس Locale.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1898,
        "NumberFormat",
        "در این درس «NumberFormat» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["NumberFormat: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "NumberFormat: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(NumberFormat.getNumberInstance(Locale.US).format(1234567.5));\n    }\n}\n// Java lesson 1898: NumberFormat",
        "خروجی نمونه:\n1,234,567.5\nتوضیح: قالب‌بندی عدد بر اساس Locale.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1899,
        "DecimalFormat",
        "در این درس «DecimalFormat» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DecimalFormat: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "DecimalFormat: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new DecimalFormat(\"#,##0.00\").format(1234.5));\n    }\n}\n// Java lesson 1899: DecimalFormat",
        "خروجی نمونه:\n1,234.50\nتوضیح: قالب‌بندی سفارشی عدد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1900,
        "Currency Formatting",
        "در این درس «Currency Formatting» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Currency Formatting: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Currency Formatting: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(NumberFormat.getCurrencyInstance(Locale.US).format(99.5));\n    }\n}\n// Java lesson 1900: Currency Formatting",
        "خروجی نمونه:\n$99.50\nتوضیح: قالب‌بندی واحد پول.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1901,
        "Date Formatting",
        "در این درس «Date Formatting» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date Formatting: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Date Formatting: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(DateTimeFormatter.ofPattern(\"yyyy/MM/dd\").format(java.time.LocalDate.of(2026, 5, 14)));\n    }\n}\n// Java lesson 1901: Date Formatting",
        "خروجی نمونه:\n2026/05/14\nتوضیح: قالب‌بندی تاریخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1902,
        "DateTimeFormatter",
        "در این درس «DateTimeFormatter» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DateTimeFormatter: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "DateTimeFormatter: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(DateTimeFormatter.ofPattern(\"yyyy/MM/dd\").format(java.time.LocalDate.of(2026, 5, 14)));\n    }\n}\n// Java lesson 1902: DateTimeFormatter",
        "خروجی نمونه:\n2026/05/14\nتوضیح: قالب‌بندی تاریخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1903,
        "Collator",
        "در این درس «Collator» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Collator: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Collator: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Collator collator = Collator.getInstance(Locale.US);\n        System.out.println(collator.compare(\"a\", \"b\"));\n    }\n}\n// Java lesson 1903: Collator",
        "خروجی نمونه:\n-1\nتوضیح: مقایسه رشته بر اساس Locale.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1904,
        "Locale-Sensitive Sorting",
        "در این درس «Locale-Sensitive Sorting» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Locale-Sensitive Sorting: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Locale-Sensitive Sorting: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Collator collator = Collator.getInstance(Locale.US);\n        System.out.println(collator.compare(\"a\", \"b\"));\n    }\n}\n// Java lesson 1904: Locale-Sensitive Sorting",
        "خروجی نمونه:\n-1\nتوضیح: مقایسه رشته بر اساس Locale.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1905,
        "Unicode Support",
        "در این درس «Unicode Support» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Unicode Support: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Unicode Support: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Charset charset = StandardCharsets.UTF_8;\n        System.out.println(charset.name() + \" \" + \"سلام\".getBytes(charset).length);\n    }\n}\n// Java lesson 1905: Unicode Support",
        "خروجی نمونه:\nUTF-8 8\nتوضیح: کار با Unicode و Charset.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1906,
        "Character Encoding",
        "در این درس «Character Encoding» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Character Encoding: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Character Encoding: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Charset charset = StandardCharsets.UTF_8;\n        System.out.println(charset.name() + \" \" + \"سلام\".getBytes(charset).length);\n    }\n}\n// Java lesson 1906: Character Encoding",
        "خروجی نمونه:\nUTF-8 8\nتوضیح: کار با Unicode و Charset.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1907,
        "Charset",
        "در این درس «Charset» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Charset: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Charset: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Charset charset = StandardCharsets.UTF_8;\n        System.out.println(charset.name() + \" \" + \"سلام\".getBytes(charset).length);\n    }\n}\n// Java lesson 1907: Charset",
        "خروجی نمونه:\nUTF-8 8\nتوضیح: کار با Unicode و Charset.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1908,
        "UTF-8",
        "در این درس «UTF-8» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["UTF-8: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "UTF-8: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Charset charset = StandardCharsets.UTF_8;\n        System.out.println(charset.name() + \" \" + \"سلام\".getBytes(charset).length);\n    }\n}\n// Java lesson 1908: UTF-8",
        "خروجی نمونه:\nUTF-8 8\nتوضیح: کار با Unicode و Charset.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1909,
        "Unicode Normalization",
        "در این درس «Unicode Normalization» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Unicode Normalization: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Unicode Normalization: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Charset charset = StandardCharsets.UTF_8;\n        System.out.println(charset.name() + \" \" + \"سلام\".getBytes(charset).length);\n    }\n}\n// Java lesson 1909: Unicode Normalization",
        "خروجی نمونه:\nUTF-8 8\nتوضیح: کار با Unicode و Charset.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1910,
        "Internationalization Best Practices",
        "در این درس «Internationalization Best Practices» را بررسی می‌کنیم. در این بخش بین‌المللی‌سازی و Localization را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Internationalization Best Practices: مفاهیم اصلی بین‌المللی‌سازی و Localization و قواعد پایه آن در Java.", "Internationalization Best Practices: نکات عملی بین‌المللی‌سازی و Localization برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین بین‌المللی‌سازی و Localization با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.printf(new Locale(\"fa\"), \"%.1f%n\", 3.14);\n    }\n}\n// Java lesson 1910: Internationalization Best Practices",
        "خروجی نمونه:\n3.1\nتوضیح: اصول بین‌المللی‌سازی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار بین‌المللی‌سازی و Localization را با ورودی‌های مختلف بسنجید.",
        "java");

})();
