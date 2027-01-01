(function () {
    const add = javaGroup("44. Java File Handling");

    add(1385,
        "Java File Handling",
        "در این درس «Java File Handling» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java File Handling: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java File Handling: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"java\", \".txt\");\n        Files.writeString(file, \"Java File\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1385: Java File Handling",
        "خروجی نمونه:\nJava File\nتوضیح: نمونه‌ای از کار با فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1386,
        "File Class",
        "در این درس «File Class» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Class: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Class: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"java\", \".txt\");\n        Files.writeString(file, \"Java File\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1386: File Class",
        "خروجی نمونه:\nJava File\nتوضیح: نمونه‌ای از کار با فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1387,
        "Creating Files",
        "در این درس «Creating Files» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Creating Files: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Creating Files: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"java-demo\");\n        Path file = dir.resolve(\"sample.txt\");\n        Files.writeString(file, \"سلام فایل\");\n        System.out.println(Files.exists(file));\n        Files.deleteIfExists(file);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1387: Creating Files",
        "خروجی نمونه:\ntrue\nتوضیح: ساخت فایل موقت و پاک‌سازی آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1388,
        "Checking File Existence",
        "در این درس «Checking File Existence» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Checking File Existence: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Checking File Existence: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"info\", \".txt\");\n        System.out.println(Files.exists(file) + \" \" + Files.size(file) + \" \" + Files.isRegularFile(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1388: Checking File Existence",
        "خروجی نمونه:\ntrue 0 true\nتوضیح: بررسی وجود و اطلاعات فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1389,
        "File Information",
        "در این درس «File Information» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Information: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Information: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"info\", \".txt\");\n        System.out.println(Files.exists(file) + \" \" + Files.size(file) + \" \" + Files.isRegularFile(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1389: File Information",
        "خروجی نمونه:\ntrue 0 true\nتوضیح: بررسی وجود و اطلاعات فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1390,
        "File Paths",
        "در این درس «File Paths» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Paths: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Paths: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path relative = Path.of(\"data/file.txt\");\n        System.out.println(relative.isAbsolute() + \" \" + relative.toAbsolutePath().getFileName());\n    }\n}\n// Java lesson 1390: File Paths",
        "خروجی نمونه:\nfalse file.txt\nتوضیح: کار با مسیر نسبی و مطلق.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1391,
        "Absolute Paths",
        "در این درس «Absolute Paths» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Absolute Paths: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Absolute Paths: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path relative = Path.of(\"data/file.txt\");\n        System.out.println(relative.isAbsolute() + \" \" + relative.toAbsolutePath().getFileName());\n    }\n}\n// Java lesson 1391: Absolute Paths",
        "خروجی نمونه:\nfalse file.txt\nتوضیح: کار با مسیر نسبی و مطلق.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1392,
        "Relative Paths",
        "در این درس «Relative Paths» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Relative Paths: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Relative Paths: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path relative = Path.of(\"data/file.txt\");\n        System.out.println(relative.isAbsolute() + \" \" + relative.toAbsolutePath().getFileName());\n    }\n}\n// Java lesson 1392: Relative Paths",
        "خروجی نمونه:\nfalse file.txt\nتوضیح: کار با مسیر نسبی و مطلق.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1393,
        "File Properties",
        "در این درس «File Properties» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Properties: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Properties: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"info\", \".txt\");\n        System.out.println(Files.exists(file) + \" \" + Files.size(file) + \" \" + Files.isRegularFile(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1393: File Properties",
        "خروجی نمونه:\ntrue 0 true\nتوضیح: بررسی وجود و اطلاعات فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1394,
        "File Permissions",
        "در این درس «File Permissions» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Permissions: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Permissions: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"perm\", \".txt\");\n        System.out.println(Files.isWritable(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1394: File Permissions",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی مجوز فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1395,
        "Creating Directories",
        "در این درس «Creating Directories» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Creating Directories: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Creating Directories: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"list\");\n        Files.createFile(dir.resolve(\"a.txt\"));\n        try (var stream = Files.list(dir)) {\n            stream.forEach(p -> System.out.println(p.getFileName()));\n        }\n        Files.deleteIfExists(dir.resolve(\"a.txt\"));\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1395: Creating Directories",
        "خروجی نمونه:\na.txt\nتوضیح: ساخت پوشه و فهرست محتویات.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1396,
        "Listing Directory Contents",
        "در این درس «Listing Directory Contents» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Listing Directory Contents: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Listing Directory Contents: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"list\");\n        Files.createFile(dir.resolve(\"a.txt\"));\n        try (var stream = Files.list(dir)) {\n            stream.forEach(p -> System.out.println(p.getFileName()));\n        }\n        Files.deleteIfExists(dir.resolve(\"a.txt\"));\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1396: Listing Directory Contents",
        "خروجی نمونه:\na.txt\nتوضیح: ساخت پوشه و فهرست محتویات.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1397,
        "Renaming Files",
        "در این درس «Renaming Files» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Renaming Files: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Renaming Files: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"move\");\n        Path a = dir.resolve(\"a.txt\");\n        Path b = dir.resolve(\"b.txt\");\n        Files.writeString(a, \"x\");\n        Files.move(a, b);\n        System.out.println(Files.exists(b));\n        Files.deleteIfExists(b);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1397: Renaming Files",
        "خروجی نمونه:\ntrue\nتوضیح: جابه‌جایی یا تغییر نام فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1398,
        "Copying Files",
        "در این درس «Copying Files» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Copying Files: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Copying Files: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"copy\");\n        Path a = dir.resolve(\"a.txt\");\n        Path b = dir.resolve(\"b.txt\");\n        Files.writeString(a, \"Java\");\n        Files.copy(a, b);\n        System.out.println(Files.readString(b));\n        Files.deleteIfExists(a);\n        Files.deleteIfExists(b);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1398: Copying Files",
        "خروجی نمونه:\nJava\nتوضیح: کپی فایل با Files.copy.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1399,
        "Moving Files",
        "در این درس «Moving Files» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Moving Files: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Moving Files: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"move\");\n        Path a = dir.resolve(\"a.txt\");\n        Path b = dir.resolve(\"b.txt\");\n        Files.writeString(a, \"x\");\n        Files.move(a, b);\n        System.out.println(Files.exists(b));\n        Files.deleteIfExists(b);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1399: Moving Files",
        "خروجی نمونه:\ntrue\nتوضیح: جابه‌جایی یا تغییر نام فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1400,
        "Deleting Files",
        "در این درس «Deleting Files» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Deleting Files: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Deleting Files: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"del\", \".txt\");\n        Files.delete(file);\n        System.out.println(Files.exists(file));\n    }\n}\n// Java lesson 1400: Deleting Files",
        "خروجی نمونه:\nfalse\nتوضیح: حذف فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1401,
        "Temporary Files",
        "در این درس «Temporary Files» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Temporary Files: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Temporary Files: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"tmp\", \".txt\");\n        System.out.println(Files.exists(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1401: Temporary Files",
        "خروجی نمونه:\ntrue\nتوضیح: ساخت فایل موقت.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1402,
        "File Filters",
        "در این درس «File Filters» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Filters: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Filters: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"tree\");\n        Path sub = Files.createDirectory(dir.resolve(\"sub\"));\n        Files.createFile(sub.resolve(\"a.txt\"));\n        try (var stream = Files.walk(dir)) {\n            System.out.println(stream.filter(Files::isRegularFile).count());\n        }\n        Files.deleteIfExists(sub.resolve(\"a.txt\"));\n        Files.deleteIfExists(sub);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1402: File Filters",
        "خروجی نمونه:\n1\nتوضیح: پیمایش بازگشتی و فیلتر فایل‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1403,
        "Filename Filters",
        "در این درس «Filename Filters» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Filename Filters: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Filename Filters: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"tree\");\n        Path sub = Files.createDirectory(dir.resolve(\"sub\"));\n        Files.createFile(sub.resolve(\"a.txt\"));\n        try (var stream = Files.walk(dir)) {\n            System.out.println(stream.filter(Files::isRegularFile).count());\n        }\n        Files.deleteIfExists(sub.resolve(\"a.txt\"));\n        Files.deleteIfExists(sub);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1403: Filename Filters",
        "خروجی نمونه:\n1\nتوضیح: پیمایش بازگشتی و فیلتر فایل‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1404,
        "Directory Traversal",
        "در این درس «Directory Traversal» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Directory Traversal: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Directory Traversal: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"tree\");\n        Path sub = Files.createDirectory(dir.resolve(\"sub\"));\n        Files.createFile(sub.resolve(\"a.txt\"));\n        try (var stream = Files.walk(dir)) {\n            System.out.println(stream.filter(Files::isRegularFile).count());\n        }\n        Files.deleteIfExists(sub.resolve(\"a.txt\"));\n        Files.deleteIfExists(sub);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1404: Directory Traversal",
        "خروجی نمونه:\n1\nتوضیح: پیمایش بازگشتی و فیلتر فایل‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1405,
        "Recursive Directory Traversal",
        "در این درس «Recursive Directory Traversal» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Recursive Directory Traversal: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Recursive Directory Traversal: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"tree\");\n        Path sub = Files.createDirectory(dir.resolve(\"sub\"));\n        Files.createFile(sub.resolve(\"a.txt\"));\n        try (var stream = Files.walk(dir)) {\n            System.out.println(stream.filter(Files::isRegularFile).count());\n        }\n        Files.deleteIfExists(sub.resolve(\"a.txt\"));\n        Files.deleteIfExists(sub);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1405: Recursive Directory Traversal",
        "خروجی نمونه:\n1\nتوضیح: پیمایش بازگشتی و فیلتر فایل‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1406,
        "File Handling Exceptions",
        "در این درس «File Handling Exceptions» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Handling Exceptions: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Handling Exceptions: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            Files.readString(Path.of(\"not-found.txt\"));\n        } catch (IOException e) {\n            System.out.println(\"خطای فایل: \" + e.getClass().getSimpleName());\n        }\n    }\n}\n// Java lesson 1406: File Handling Exceptions",
        "خروجی نمونه:\nخطای فایل: NoSuchFileException\nتوضیح: مدیریت خطای فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1407,
        "File Best Practices",
        "در این درس «File Best Practices» را بررسی می‌کنیم. این بخش به کار با فایل اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["File Best Practices: کار با فایل: تعریف، هدف و جایگاه این مبحث در زبان Java.", "File Best Practices: کاربرد کار با فایل در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین کار با فایل با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.nio.file.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"safe\", \".txt\");\n        Files.writeString(file, \"متن\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1407: File Best Practices",
        "خروجی نمونه:\nمتن\nتوضیح: نوشتن و خواندن امن فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کار با فایل را با ورودی‌های مختلف بسنجید.",
        "java");

})();
