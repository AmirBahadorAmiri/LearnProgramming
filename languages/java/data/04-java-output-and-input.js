(function () {
    const add = javaGroup("04. Java Output and Input");

    add(93,
        "Java Output",
        "در این درس «Java Output» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Output: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Java Output: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream printer = System.out;\n        printer.println(\"چاپ با PrintStream\");\n        printer.print(\"بدون خط جدید \");\n        printer.println(\"ادامه خط\");\n    }\n}\n// Java lesson 93: Java Output",
        "خروجی نمونه:\nچاپ با PrintStream\nبدون خط جدید ادامه خط\nتوضیح: چاپ خروجی با System.out و PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(94,
        "System.out",
        "در این درس «System.out» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["System.out: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "System.out: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream printer = System.out;\n        printer.println(\"چاپ با PrintStream\");\n        printer.print(\"بدون خط جدید \");\n        printer.println(\"ادامه خط\");\n    }\n}\n// Java lesson 94: System.out",
        "خروجی نمونه:\nچاپ با PrintStream\nبدون خط جدید ادامه خط\nتوضیح: چاپ خروجی با System.out و PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(95,
        "System.out.print()",
        "در این درس «System.out.print()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["System.out.print(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "System.out.print(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream printer = System.out;\n        printer.println(\"چاپ با PrintStream\");\n        printer.print(\"بدون خط جدید \");\n        printer.println(\"ادامه خط\");\n    }\n}\n// Java lesson 95: System.out.print()",
        "خروجی نمونه:\nچاپ با PrintStream\nبدون خط جدید ادامه خط\nتوضیح: چاپ خروجی با System.out و PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(96,
        "System.out.println()",
        "در این درس «System.out.println()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["System.out.println(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "System.out.println(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream printer = System.out;\n        printer.println(\"چاپ با PrintStream\");\n        printer.print(\"بدون خط جدید \");\n        printer.println(\"ادامه خط\");\n    }\n}\n// Java lesson 96: System.out.println()",
        "خروجی نمونه:\nچاپ با PrintStream\nبدون خط جدید ادامه خط\nتوضیح: چاپ خروجی با System.out و PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(97,
        "System.out.printf()",
        "در این درس «System.out.printf()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["System.out.printf(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "System.out.printf(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream printer = System.out;\n        printer.println(\"چاپ با PrintStream\");\n        printer.print(\"بدون خط جدید \");\n        printer.println(\"ادامه خط\");\n    }\n}\n// Java lesson 97: System.out.printf()",
        "خروجی نمونه:\nچاپ با PrintStream\nبدون خط جدید ادامه خط\nتوضیح: چاپ خروجی با System.out و PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(98,
        "System.err",
        "در این درس «System.err» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["System.err: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "System.err: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"پیام عادی\");\n        System.err.println(\"پیام خطا روی stderr\");\n    }\n}\n// Java lesson 98: System.err",
        "خروجی نمونه:\nپیام عادی\nپیام خطا روی stderr\nتوضیح: تفاوت خروجی استاندارد و خطای استاندارد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(99,
        "PrintStream",
        "در این درس «PrintStream» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["PrintStream: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "PrintStream: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream printer = System.out;\n        printer.println(\"چاپ با PrintStream\");\n        printer.print(\"بدون خط جدید \");\n        printer.println(\"ادامه خط\");\n    }\n}\n// Java lesson 99: PrintStream",
        "خروجی نمونه:\nچاپ با PrintStream\nبدون خط جدید ادامه خط\nتوضیح: چاپ خروجی با System.out و PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(100,
        "Print Formatting",
        "در این درس «Print Formatting» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Print Formatting: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Print Formatting: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String name = \"Sara\";\n        int age = 21;\n        double score = 18.75;\n        System.out.printf(\"نام: %s، سن: %d، نمره: %.1f%n\", name, age, score);\n        System.out.printf(\"کد: %04d | درصد: %5.2f%%%n\", 7, 92.5);\n    }\n}\n// Java lesson 100: Print Formatting",
        "خروجی نمونه:\nنام: Sara، سن: 21، نمره: 18.8\nکد: 0007 | درصد: 92.50%\nتوضیح: قالب‌بندی خروجی با printf و format specifierها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(101,
        "Format Specifiers",
        "در این درس «Format Specifiers» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Format Specifiers: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Format Specifiers: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String name = \"Sara\";\n        int age = 21;\n        double score = 18.75;\n        System.out.printf(\"نام: %s، سن: %d، نمره: %.1f%n\", name, age, score);\n        System.out.printf(\"کد: %04d | درصد: %5.2f%%%n\", 7, 92.5);\n    }\n}\n// Java lesson 101: Format Specifiers",
        "خروجی نمونه:\nنام: Sara، سن: 21، نمره: 18.8\nکد: 0007 | درصد: 92.50%\nتوضیح: قالب‌بندی خروجی با printf و format specifierها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(102,
        "String Formatting",
        "در این درس «String Formatting» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Formatting: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "String Formatting: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String name = \"Sara\";\n        int age = 21;\n        double score = 18.75;\n        System.out.printf(\"نام: %s، سن: %d، نمره: %.1f%n\", name, age, score);\n        System.out.printf(\"کد: %04d | درصد: %5.2f%%%n\", 7, 92.5);\n    }\n}\n// Java lesson 102: String Formatting",
        "خروجی نمونه:\nنام: Sara، سن: 21، نمره: 18.8\nکد: 0007 | درصد: 92.50%\nتوضیح: قالب‌بندی خروجی با printf و format specifierها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(103,
        "Number Formatting",
        "در این درس «Number Formatting» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Number Formatting: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Number Formatting: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        NumberFormat nf = NumberFormat.getNumberInstance(Locale.US);\n        nf.setMaximumFractionDigits(2);\n        System.out.println(nf.format(1234567.891));\n        DecimalFormat df = new DecimalFormat(\"#,##0.00\");\n        System.out.println(df.format(2500.5));\n    }\n}\n// Java lesson 103: Number Formatting",
        "خروجی نمونه:\n1,234,567.89\n2,500.50\nتوضیح: قالب‌بندی اعداد اعشاری با NumberFormat و DecimalFormat.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(104,
        "Decimal Formatting",
        "در این درس «Decimal Formatting» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Decimal Formatting: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Decimal Formatting: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        NumberFormat nf = NumberFormat.getNumberInstance(Locale.US);\n        nf.setMaximumFractionDigits(2);\n        System.out.println(nf.format(1234567.891));\n        DecimalFormat df = new DecimalFormat(\"#,##0.00\");\n        System.out.println(df.format(2500.5));\n    }\n}\n// Java lesson 104: Decimal Formatting",
        "خروجی نمونه:\n1,234,567.89\n2,500.50\nتوضیح: قالب‌بندی اعداد اعشاری با NumberFormat و DecimalFormat.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(105,
        "Date and Time Formatting",
        "در این درس «Date and Time Formatting» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Date and Time Formatting: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Date and Time Formatting: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LocalDateTime now = LocalDateTime.of(2026, 5, 14, 9, 30);\n        DateTimeFormatter fmt = DateTimeFormatter.ofPattern(\"yyyy/MM/dd HH:mm\");\n        System.out.println(now.format(fmt));\n    }\n}\n// Java lesson 105: Date and Time Formatting",
        "خروجی نمونه:\n2026/05/14 09:30\nتوضیح: قالب‌بندی تاریخ و زمان با DateTimeFormatter.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(106,
        "Escape Sequences",
        "در این درس «Escape Sequences» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Escape Sequences: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Escape Sequences: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"خط اول\\nخط دوم\");\n        System.out.println(\"نام\\tسن\");\n        System.out.println(\"مسیر: C:\\\\Users\\\\Ali\");\n        System.out.println(\"نقل‌قول: \\\"سلام\\\"\");\n    }\n}\n// Java lesson 106: Escape Sequences",
        "خروجی نمونه:\nخط اول\nخط دوم\nنام\tسن\nمسیر: C:\\Users\\Ali\nنقل‌قول: \"سلام\"\nتوضیح: کاربرد escape sequenceها در رشته‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(107,
        "Newline Character",
        "در این درس «Newline Character» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Newline Character: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Newline Character: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"خط اول\\nخط دوم\");\n        System.out.println(\"نام\\tسن\");\n        System.out.println(\"مسیر: C:\\\\Users\\\\Ali\");\n        System.out.println(\"نقل‌قول: \\\"سلام\\\"\");\n    }\n}\n// Java lesson 107: Newline Character",
        "خروجی نمونه:\nخط اول\nخط دوم\nنام\tسن\nمسیر: C:\\Users\\Ali\nنقل‌قول: \"سلام\"\nتوضیح: کاربرد escape sequenceها در رشته‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(108,
        "Tab Character",
        "در این درس «Tab Character» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Tab Character: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Tab Character: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"خط اول\\nخط دوم\");\n        System.out.println(\"نام\\tسن\");\n        System.out.println(\"مسیر: C:\\\\Users\\\\Ali\");\n        System.out.println(\"نقل‌قول: \\\"سلام\\\"\");\n    }\n}\n// Java lesson 108: Tab Character",
        "خروجی نمونه:\nخط اول\nخط دوم\nنام\tسن\nمسیر: C:\\Users\\Ali\nنقل‌قول: \"سلام\"\nتوضیح: کاربرد escape sequenceها در رشته‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(109,
        "Backslash Character",
        "در این درس «Backslash Character» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Backslash Character: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Backslash Character: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"خط اول\\nخط دوم\");\n        System.out.println(\"نام\\tسن\");\n        System.out.println(\"مسیر: C:\\\\Users\\\\Ali\");\n        System.out.println(\"نقل‌قول: \\\"سلام\\\"\");\n    }\n}\n// Java lesson 109: Backslash Character",
        "خروجی نمونه:\nخط اول\nخط دوم\nنام\tسن\nمسیر: C:\\Users\\Ali\nنقل‌قول: \"سلام\"\nتوضیح: کاربرد escape sequenceها در رشته‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(110,
        "Quotation Marks",
        "در این درس «Quotation Marks» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Quotation Marks: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Quotation Marks: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"خط اول\\nخط دوم\");\n        System.out.println(\"نام\\tسن\");\n        System.out.println(\"مسیر: C:\\\\Users\\\\Ali\");\n        System.out.println(\"نقل‌قول: \\\"سلام\\\"\");\n    }\n}\n// Java lesson 110: Quotation Marks",
        "خروجی نمونه:\nخط اول\nخط دوم\nنام\tسن\nمسیر: C:\\Users\\Ali\nنقل‌قول: \"سلام\"\nتوضیح: کاربرد escape sequenceها در رشته‌های Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(111,
        "Java Input",
        "در این درس «Java Input» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Input: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Java Input: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"Sara 20\");\n        String name = input.next();\n        int age = input.nextInt();\n        System.out.println(\"نام: \" + name + \"، سن: \" + age);\n        input.close();\n    }\n}\n// Java lesson 111: Java Input",
        "خروجی نمونه:\nنام: Sara، سن: 20\nتوضیح: ورودی از Scanner و پردازش آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(112,
        "Scanner Class",
        "در این درس «Scanner Class» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Scanner Class: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Scanner Class: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String data = \"age: 21 score: 18.5\";\n        Scanner input = new Scanner(data);\n        System.out.println(\"token بعدی: \" + input.next());\n        System.out.println(\"عدد صحیح: \" + input.nextInt());\n        System.out.println(\"عدد اعشاری: \" + input.nextDouble());\n        System.out.println(\"باقی‌مانده: \" + (input.hasNext() ? input.next() : \"ندارد\"));\n        input.close();\n    }\n}\n// Java lesson 112: Scanner Class",
        "خروجی نمونه:\ntoken بعدی: age:\nعدد صحیح: 21\nعدد اعشاری: 18.5\nباقی‌مانده: score:\nتوضیح: ساخت Scanner و خواندن توکن‌ها با اعتبارسنجی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(113,
        "Creating a Scanner Object",
        "در این درس «Creating a Scanner Object» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Creating a Scanner Object: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Creating a Scanner Object: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String data = \"age: 21 score: 18.5\";\n        Scanner input = new Scanner(data);\n        System.out.println(\"token بعدی: \" + input.next());\n        System.out.println(\"عدد صحیح: \" + input.nextInt());\n        System.out.println(\"عدد اعشاری: \" + input.nextDouble());\n        System.out.println(\"باقی‌مانده: \" + (input.hasNext() ? input.next() : \"ندارد\"));\n        input.close();\n    }\n}\n// Java lesson 113: Creating a Scanner Object",
        "خروجی نمونه:\ntoken بعدی: age:\nعدد صحیح: 21\nعدد اعشاری: 18.5\nباقی‌مانده: score:\nتوضیح: ساخت Scanner و خواندن توکن‌ها با اعتبارسنجی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(114,
        "next()",
        "در این درس «next()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["next(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "next(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"Sara 21 18.5\");\n        var value = input.next();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 114: next()",
        "خروجی نمونه:\nخوانده شد: Sara\nتوضیح: خواندن مقدار با next() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(115,
        "nextLine()",
        "در این درس «nextLine()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextLine(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextLine(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"سلام دنیا\");\n        var value = input.nextLine();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 115: nextLine()",
        "خروجی نمونه:\nخوانده شد: سلام دنیا\nتوضیح: خواندن مقدار با nextLine() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(116,
        "nextInt()",
        "در این درس «nextInt()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextInt(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextInt(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"42 3.14\");\n        var value = input.nextInt();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 116: nextInt()",
        "خروجی نمونه:\nخوانده شد: 42\nتوضیح: خواندن مقدار با nextInt() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(117,
        "nextDouble()",
        "در این درس «nextDouble()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextDouble(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextDouble(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"42 3.14\");\n        var value = input.nextDouble();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 117: nextDouble()",
        "خروجی نمونه:\nخوانده شد: 3.14\nتوضیح: خواندن مقدار با nextDouble() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(118,
        "nextFloat()",
        "در این درس «nextFloat()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextFloat(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextFloat(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"3.14\");\n        var value = input.nextFloat();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 118: nextFloat()",
        "خروجی نمونه:\nخوانده شد: 3.14\nتوضیح: خواندن مقدار با nextFloat() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(119,
        "nextBoolean()",
        "در این درس «nextBoolean()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextBoolean(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextBoolean(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"true false\");\n        var value = input.nextBoolean();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 119: nextBoolean()",
        "خروجی نمونه:\nخوانده شد: true\nتوضیح: خواندن مقدار با nextBoolean() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(120,
        "nextLong()",
        "در این درس «nextLong()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextLong(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextLong(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"9000000000\");\n        var value = input.nextLong();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 120: nextLong()",
        "خروجی نمونه:\nخوانده شد: 9000000000\nتوضیح: خواندن مقدار با nextLong() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(121,
        "nextShort()",
        "در این درس «nextShort()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextShort(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextShort(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"120\");\n        var value = input.nextShort();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 121: nextShort()",
        "خروجی نمونه:\nخوانده شد: 120\nتوضیح: خواندن مقدار با nextShort() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(122,
        "nextByte()",
        "در این درس «nextByte()» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["nextByte(): مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "nextByte(): نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"7\");\n        var value = input.nextByte();\n        System.out.println(\"خوانده شد: \" + value);\n    }\n}\n// Java lesson 122: nextByte()",
        "خروجی نمونه:\nخوانده شد: 7\nتوضیح: خواندن مقدار با nextByte() از Scanner.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(123,
        "Scanner Delimiters",
        "در این درس «Scanner Delimiters» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Scanner Delimiters: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Scanner Delimiters: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"apple,banana;cherry\");\n        input.useDelimiter(\"[,;]\");\n        while (input.hasNext()) {\n            System.out.println(input.next());\n        }\n        input.close();\n    }\n}\n// Java lesson 123: Scanner Delimiters",
        "خروجی نمونه:\napple\nbanana\ncherry\nتوضیح: تغییر جداکننده توکن‌ها با useDelimiter.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(124,
        "Scanner Tokenization",
        "در این درس «Scanner Tokenization» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Scanner Tokenization: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Scanner Tokenization: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String data = \"age: 21 score: 18.5\";\n        Scanner input = new Scanner(data);\n        System.out.println(\"token بعدی: \" + input.next());\n        System.out.println(\"عدد صحیح: \" + input.nextInt());\n        System.out.println(\"عدد اعشاری: \" + input.nextDouble());\n        System.out.println(\"باقی‌مانده: \" + (input.hasNext() ? input.next() : \"ندارد\"));\n        input.close();\n    }\n}\n// Java lesson 124: Scanner Tokenization",
        "خروجی نمونه:\ntoken بعدی: age:\nعدد صحیح: 21\nعدد اعشاری: 18.5\nباقی‌مانده: score:\nتوضیح: ساخت Scanner و خواندن توکن‌ها با اعتبارسنجی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(125,
        "Scanner Input Validation",
        "در این درس «Scanner Input Validation» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Scanner Input Validation: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Scanner Input Validation: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String data = \"age: 21 score: 18.5\";\n        Scanner input = new Scanner(data);\n        System.out.println(\"token بعدی: \" + input.next());\n        System.out.println(\"عدد صحیح: \" + input.nextInt());\n        System.out.println(\"عدد اعشاری: \" + input.nextDouble());\n        System.out.println(\"باقی‌مانده: \" + (input.hasNext() ? input.next() : \"ندارد\"));\n        input.close();\n    }\n}\n// Java lesson 125: Scanner Input Validation",
        "خروجی نمونه:\ntoken بعدی: age:\nعدد صحیح: 21\nعدد اعشاری: 18.5\nباقی‌مانده: score:\nتوضیح: ساخت Scanner و خواندن توکن‌ها با اعتبارسنجی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(126,
        "System.in",
        "در این درس «System.in» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["System.in: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "System.in: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner input = new Scanner(\"Java 27\");\n        String name = input.next();\n        int version = input.nextInt();\n        System.out.println(name + \" \" + version);\n        input.close();\n    }\n}\n// Java lesson 126: System.in",
        "خروجی نمونه:\nJava 27\nتوضیح: مفهوم «System.in» در ورودی و خروجی Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(127,
        "BufferedReader Input",
        "در این درس «BufferedReader Input» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BufferedReader Input: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "BufferedReader Input: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader reader = new BufferedReader(new StringReader(\"خط اول\\nخط دوم\"));\n        String line;\n        while ((line = reader.readLine()) != null) {\n            System.out.println(line);\n        }\n        reader.close();\n    }\n}\n// Java lesson 127: BufferedReader Input",
        "خروجی نمونه:\nخط اول\nخط دوم\nتوضیح: خواندن خط‌به‌خط ورودی با BufferedReader.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(128,
        "Console Input",
        "در این درس «Console Input» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Console Input: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Console Input: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Console console = System.console();\n        if (console == null) {\n            System.out.println(\"Console در دسترس نیست (اجرای IDE).\");\n        } else {\n            String name = console.readLine(\"نام: \");\n            System.out.println(\"سلام \" + name);\n        }\n    }\n}\n// Java lesson 128: Console Input",
        "خروجی نمونه:\nConsole در دسترس نیست (اجرای IDE).\nتوضیح: خواندن ورودی از کنسول با System.console().",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(129,
        "Command-Line Arguments",
        "در این درس «Command-Line Arguments» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Command-Line Arguments: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Command-Line Arguments: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"تعداد آرگومان‌ها: \" + args.length);\n        for (int i = 0; i < args.length; i++) {\n            System.out.println(i + \" -> \" + args[i]);\n        }\n    }\n}\n// Java lesson 129: Command-Line Arguments",
        "خروجی نمونه:\nتعداد آرگومان‌ها: 2\n0 -> ali\n1 -> 1404\nتوضیح: خواندن آرگومان‌های خط فرمان از متد main.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(130,
        "Standard Input and Output",
        "در این درس «Standard Input and Output» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Standard Input and Output: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Standard Input and Output: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream printer = System.out;\n        printer.println(\"چاپ با PrintStream\");\n        printer.print(\"بدون خط جدید \");\n        printer.println(\"ادامه خط\");\n    }\n}\n// Java lesson 130: Standard Input and Output",
        "خروجی نمونه:\nچاپ با PrintStream\nبدون خط جدید ادامه خط\nتوضیح: چاپ خروجی با System.out و PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(131,
        "Input and Output Best Practices",
        "در این درس «Input and Output Best Practices» را بررسی می‌کنیم. در این بخش ورودی و خروجی در Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Input and Output Best Practices: مفاهیم اصلی ورودی و خروجی در Java و قواعد پایه آن در Java.", "Input and Output Best Practices: نکات عملی ورودی و خروجی در Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین ورودی و خروجی در Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.Scanner;\nimport java.io.*;\nimport java.util.*;\nimport java.text.*;\nimport java.time.*;\nimport java.time.format.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String line;\n        try (Scanner input = new Scanner(System.in)) {\n            System.out.println(\"ورودی را وارد کنید:\");\n            if (input.hasNextLine()) {\n                line = input.nextLine();\n                System.out.println(\"شما نوشتید: \" + line);\n            }\n        }\n    }\n}\n// Java lesson 131: Input and Output Best Practices",
        "خروجی نمونه:\nورودی را وارد کنید:\nشما نوشتید: سلام\nتوضیح: بستن منابع Scanner و اعتبارسنجی ورودی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ورودی و خروجی در Java را با ورودی‌های مختلف بسنجید.",
        "java");

})();
