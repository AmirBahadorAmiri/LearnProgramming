(function () {
    const add = javaGroup("43. Java Date and Time API");

    add(1348,
        "Java Date and Time",
        "در این درس «Java Date and Time» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Date and Time: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Java Date and Time: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14));\n    }\n}\n// Java lesson 1348: Java Date and Time",
        "خروجی نمونه:\n2026-05-14\nتوضیح: نمونه‌ای از Date/Time API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1349,
        "Legacy Date Class",
        "در این درس «Legacy Date Class» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Legacy Date Class: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Legacy Date Class: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Date date = new Date(0);\n        System.out.println(date.getTime());\n    }\n}\n// Java lesson 1349: Legacy Date Class",
        "خروجی نمونه:\n0\nتوضیح: کار با کلاس قدیمی Date.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1350,
        "Calendar Class",
        "در این درس «Calendar Class» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Calendar Class: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Calendar Class: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Calendar cal = Calendar.getInstance();\n        cal.set(2026, Calendar.JANUARY, 1);\n        System.out.println(cal.get(Calendar.YEAR));\n    }\n}\n// Java lesson 1350: Calendar Class",
        "خروجی نمونه:\n2026\nتوضیح: کار با Calendar.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1351,
        "GregorianCalendar",
        "در این درس «GregorianCalendar» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["GregorianCalendar: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "GregorianCalendar: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Calendar cal = Calendar.getInstance();\n        cal.set(2026, Calendar.JANUARY, 1);\n        System.out.println(cal.get(Calendar.YEAR));\n    }\n}\n// Java lesson 1351: GregorianCalendar",
        "خروجی نمونه:\n2026\nتوضیح: کار با Calendar.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1352,
        "TimeZone",
        "در این درس «TimeZone» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["TimeZone: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "TimeZone: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(ZoneId.of(\"Asia/Tehran\"));\n    }\n}\n// Java lesson 1352: TimeZone",
        "خروجی نمونه:\nAsia/Tehran\nتوضیح: کار با منطقه زمانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1353,
        "SimpleDateFormat",
        "در این درس «SimpleDateFormat» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["SimpleDateFormat: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "SimpleDateFormat: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SimpleDateFormat f = new SimpleDateFormat(\"yyyy/MM/dd\");\n        System.out.println(f.format(new Date(0)));\n    }\n}\n// Java lesson 1353: SimpleDateFormat",
        "خروجی نمونه:\n1970/01/01\nتوضیح: قالب‌بندی قدیمی تاریخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1354,
        "Legacy Date API Limitations",
        "در این درس «Legacy Date API Limitations» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Legacy Date API Limitations: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Legacy Date API Limitations: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Date date = new Date(0);\n        System.out.println(date.getTime());\n    }\n}\n// Java lesson 1354: Legacy Date API Limitations",
        "خروجی نمونه:\n0\nتوضیح: کار با کلاس قدیمی Date.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1355,
        "java.time Package",
        "در این درس «java.time Package» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["java.time Package: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "java.time Package: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14));\n    }\n}\n// Java lesson 1355: java.time Package",
        "خروجی نمونه:\n2026-05-14\nتوضیح: نمونه‌ای از Date/Time API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1356,
        "LocalDate",
        "در این درس «LocalDate» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LocalDate: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "LocalDate: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate date = LocalDate.of(2026, 5, 14);\n        System.out.println(date);\n    }\n}\n// Java lesson 1356: LocalDate",
        "خروجی نمونه:\n2026-05-14\nتوضیح: تاریخ بدون زمان با LocalDate.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1357,
        "LocalTime",
        "در این درس «LocalTime» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LocalTime: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "LocalTime: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalTime.of(9, 30));\n    }\n}\n// Java lesson 1357: LocalTime",
        "خروجی نمونه:\n09:30\nتوضیح: زمان بدون تاریخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1358,
        "LocalDateTime",
        "در این درس «LocalDateTime» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LocalDateTime: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "LocalDateTime: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate date = LocalDate.of(2026, 5, 14);\n        System.out.println(date);\n    }\n}\n// Java lesson 1358: LocalDateTime",
        "خروجی نمونه:\n2026-05-14\nتوضیح: تاریخ بدون زمان با LocalDate.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1359,
        "ZonedDateTime",
        "در این درس «ZonedDateTime» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ZonedDateTime: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "ZonedDateTime: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(ZonedDateTime.of(2026, 5, 14, 9, 30, 0, 0, ZoneId.of(\"UTC\")));\n    }\n}\n// Java lesson 1359: ZonedDateTime",
        "خروجی نمونه:\n2026-05-14T09:30Z[UTC]\nتوضیح: تاریخ و زمان با منطقه زمانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1360,
        "OffsetDateTime",
        "در این درس «OffsetDateTime» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["OffsetDateTime: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "OffsetDateTime: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(OffsetDateTime.of(2026, 5, 14, 9, 30, 0, 0, ZoneOffset.UTC));\n    }\n}\n// Java lesson 1360: OffsetDateTime",
        "خروجی نمونه:\n2026-05-14T09:30Z\nتوضیح: تاریخ و زمان با offset.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1361,
        "OffsetTime",
        "در این درس «OffsetTime» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["OffsetTime: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "OffsetTime: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(OffsetTime.of(9, 30, 0, 0, ZoneOffset.of(\"+03:30\")));\n    }\n}\n// Java lesson 1361: OffsetTime",
        "خروجی نمونه:\n09:30+03:30\nتوضیح: زمان با offset.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1362,
        "Instant",
        "در این درس «Instant» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Instant: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Instant: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Instant.ofEpochSecond(0));\n    }\n}\n// Java lesson 1362: Instant",
        "خروجی نمونه:\n1970-01-01T00:00:00Z\nتوضیح: لحظه دقیق روی خط زمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1363,
        "Duration",
        "در این درس «Duration» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Duration: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Duration: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Duration.ofMinutes(90).toHours());\n    }\n}\n// Java lesson 1363: Duration",
        "خروجی نمونه:\n1\nتوضیح: بازه زمانی با Duration.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1364,
        "Period",
        "در این درس «Period» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Period: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Period: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Period.ofDays(10).getDays());\n    }\n}\n// Java lesson 1364: Period",
        "خروجی نمونه:\n10\nتوضیح: بازه تاریخ با Period.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1365,
        "Year",
        "در این درس «Year» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Year: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Year: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Year.of(2026));\n    }\n}\n// Java lesson 1365: Year",
        "خروجی نمونه:\n2026\nتوضیح: سال.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1366,
        "YearMonth",
        "در این درس «YearMonth» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["YearMonth: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "YearMonth: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(YearMonth.of(2026, 5));\n    }\n}\n// Java lesson 1366: YearMonth",
        "خروجی نمونه:\n2026-05\nتوضیح: سال و ماه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1367,
        "MonthDay",
        "در این درس «MonthDay» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["MonthDay: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "MonthDay: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(MonthDay.of(5, 14));\n    }\n}\n// Java lesson 1367: MonthDay",
        "خروجی نمونه:\n--05-14\nتوضیح: ماه و روز.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1368,
        "ZoneId",
        "در این درس «ZoneId» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ZoneId: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "ZoneId: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(ZoneId.of(\"Asia/Tehran\"));\n    }\n}\n// Java lesson 1368: ZoneId",
        "خروجی نمونه:\nAsia/Tehran\nتوضیح: کار با منطقه زمانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1369,
        "ZoneOffset",
        "در این درس «ZoneOffset» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ZoneOffset: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "ZoneOffset: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14));\n    }\n}\n// Java lesson 1369: ZoneOffset",
        "خروجی نمونه:\n2026-05-14\nتوضیح: نمونه‌ای از Date/Time API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1370,
        "DateTimeFormatter",
        "در این درس «DateTimeFormatter» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DateTimeFormatter: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "DateTimeFormatter: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        DateTimeFormatter fmt = DateTimeFormatter.ofPattern(\"yyyy/MM/dd\");\n        System.out.println(LocalDate.of(2026, 5, 14).format(fmt));\n    }\n}\n// Java lesson 1370: DateTimeFormatter",
        "خروجی نمونه:\n2026/05/14\nتوضیح: قالب‌بندی تاریخ با DateTimeFormatter.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1371,
        "Date Parsing",
        "در این درس «Date Parsing» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date Parsing: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Date Parsing: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.parse(\"2026-05-14\"));\n    }\n}\n// Java lesson 1371: Date Parsing",
        "خروجی نمونه:\n2026-05-14\nتوضیح: تجزیه رشته تاریخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1372,
        "Date Formatting",
        "در این درس «Date Formatting» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date Formatting: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Date Formatting: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        DateTimeFormatter fmt = DateTimeFormatter.ofPattern(\"yyyy/MM/dd\");\n        System.out.println(LocalDate.of(2026, 5, 14).format(fmt));\n    }\n}\n// Java lesson 1372: Date Formatting",
        "خروجی نمونه:\n2026/05/14\nتوضیح: قالب‌بندی تاریخ با DateTimeFormatter.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1373,
        "Date Arithmetic",
        "در این درس «Date Arithmetic» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date Arithmetic: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Date Arithmetic: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14).plusDays(10));\n    }\n}\n// Java lesson 1373: Date Arithmetic",
        "خروجی نمونه:\n2026-05-24\nتوضیح: محاسبات تاریخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1374,
        "Date Comparison",
        "در این درس «Date Comparison» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date Comparison: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Date Comparison: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 1, 1).isBefore(LocalDate.of(2026, 12, 31)));\n    }\n}\n// Java lesson 1374: Date Comparison",
        "خروجی نمونه:\ntrue\nتوضیح: مقایسه تاریخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1375,
        "TemporalAdjusters",
        "در این درس «TemporalAdjusters» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["TemporalAdjusters: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "TemporalAdjusters: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14).with(TemporalAdjusters.firstDayOfNextMonth()));\n    }\n}\n// Java lesson 1375: TemporalAdjusters",
        "خروجی نمونه:\n2026-06-01\nتوضیح: تنظیم تاریخ با TemporalAdjusters.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1376,
        "ChronoUnit",
        "در این درس «ChronoUnit» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ChronoUnit: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "ChronoUnit: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(ChronoUnit.DAYS.between(LocalDate.of(2026, 5, 1), LocalDate.of(2026, 5, 14)));\n    }\n}\n// Java lesson 1376: ChronoUnit",
        "خروجی نمونه:\n13\nتوضیح: اختلاف زمانی با ChronoUnit.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1377,
        "ChronoField",
        "در این درس «ChronoField» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ChronoField: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "ChronoField: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14).get(ChronoField.YEAR));\n    }\n}\n// Java lesson 1377: ChronoField",
        "خروجی نمونه:\n2026\nتوضیح: خواندن میدان زمانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1378,
        "Clock",
        "در این درس «Clock» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Clock: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Clock: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Clock clock = Clock.fixed(Instant.EPOCH, ZoneOffset.UTC);\n        System.out.println(Instant.now(clock));\n    }\n}\n// Java lesson 1378: Clock",
        "خروجی نمونه:\n1970-01-01T00:00:00Z\nتوضیح: ساعت قابل تزریق برای تست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1379,
        "DayOfWeek",
        "در این درس «DayOfWeek» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DayOfWeek: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "DayOfWeek: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14).getDayOfWeek());\n    }\n}\n// Java lesson 1379: DayOfWeek",
        "خروجی نمونه:\nTHURSDAY\nتوضیح: روز هفته.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1380,
        "Month",
        "در این درس «Month» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Month: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Month: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14).getMonth());\n    }\n}\n// Java lesson 1380: Month",
        "خروجی نمونه:\nMAY\nتوضیح: ماه سال.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1381,
        "Date and Time Localization",
        "در این درس «Date and Time Localization» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date and Time Localization: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Date and Time Localization: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(DateTimeFormatter.ofLocalizedDate(FormatStyle.LONG).withLocale(Locale.US).format(LocalDate.of(2026, 5, 14)));\n    }\n}\n// Java lesson 1381: Date and Time Localization",
        "خروجی نمونه:\nMay 14, 2026\nتوضیح: بومی‌سازی قالب تاریخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1382,
        "Time Zones",
        "در این درس «Time Zones» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Time Zones: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Time Zones: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LocalDate.of(2026, 5, 14));\n    }\n}\n// Java lesson 1382: Time Zones",
        "خروجی نمونه:\n2026-05-14\nتوضیح: نمونه‌ای از Date/Time API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1383,
        "Daylight Saving Time",
        "در این درس «Daylight Saving Time» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Daylight Saving Time: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Daylight Saving Time: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(ZoneId.of(\"Europe/Berlin\").getRules().isDaylightSavings(Instant.now()));\n    }\n}\n// Java lesson 1383: Daylight Saving Time",
        "خروجی نمونه:\ntrue/false\nتوضیح: بررسی ساعت تابستانی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1384,
        "Date and Time Best Practices",
        "در این درس «Date and Time Best Practices» را بررسی می‌کنیم. در این بخش تاریخ و زمان (Date/Time API) را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date and Time Best Practices: مفاهیم اصلی تاریخ و زمان (Date/Time API) و قواعد پایه آن در Java.", "Date and Time Best Practices: نکات عملی تاریخ و زمان (Date/Time API) برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین تاریخ و زمان (Date/Time API) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.time.*;\nimport java.time.format.*;\nimport java.time.temporal.*;\nimport java.util.*;\nimport java.text.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDate today = LocalDate.of(2026, 5, 14);\n        System.out.println(today.plusDays(7));\n    }\n}\n// Java lesson 1384: Date and Time Best Practices",
        "خروجی نمونه:\n2026-05-21\nتوضیح: استفاده از java.time به‌جای API قدیمی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار تاریخ و زمان (Date/Time API) را با ورودی‌های مختلف بسنجید.",
        "java");

})();
