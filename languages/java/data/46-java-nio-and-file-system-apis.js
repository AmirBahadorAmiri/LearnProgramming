(function () {
    const add = javaGroup("46. Java NIO and File System APIs");

    add(1449,
        "Java NIO",
        "در این درس «Java NIO» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java NIO: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Java NIO: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Path.of(\"a\", \"b\", \"c.txt\").normalize());\n    }\n}\n// Java lesson 1449: Java NIO",
        "خروجی نمونه:\na/b/c.txt\nتوضیح: نمونه‌ای از NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1450,
        "NIO vs Traditional I/O",
        "در این درس «NIO vs Traditional I/O» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["NIO vs Traditional I/O: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "NIO vs Traditional I/O: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "I/O کلاسیک: جریان‌های همگام و بافر‌شده\nNIO: Channel، Buffer و عملیات غیرهمگام\n# Java lesson 1450: NIO vs Traditional I/O",
        "خروجی نمونه:\nI/O کلاسیک: جریان‌های همگام و بافر‌شده\nNIO: Channel، Buffer و عملیات غیرهمگام\nتوضیح: مقایسه I/O و NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1451,
        "java.nio Package",
        "در این درس «java.nio Package» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["java.nio Package: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "java.nio Package: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Path.of(\"a\", \"b\", \"c.txt\").normalize());\n    }\n}\n// Java lesson 1451: java.nio Package",
        "خروجی نمونه:\na/b/c.txt\nتوضیح: نمونه‌ای از NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1452,
        "java.nio.file Package",
        "در این درس «java.nio.file Package» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["java.nio.file Package: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "java.nio.file Package: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Path.of(\"a\", \"b\", \"c.txt\").normalize());\n    }\n}\n// Java lesson 1452: java.nio.file Package",
        "خروجی نمونه:\na/b/c.txt\nتوضیح: نمونه‌ای از NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1453,
        "Path Interface",
        "در این درس «Path Interface» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Path Interface: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Path Interface: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path path = Path.of(\"data\", \"file.txt\");\n        System.out.println(path.getFileName() + \" / \" + path.getNameCount());\n    }\n}\n// Java lesson 1453: Path Interface",
        "خروجی نمونه:\nfile.txt / 2\nتوضیح: ساخت و بررسی Path.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1454,
        "Paths Utility",
        "در این درس «Paths Utility» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Paths Utility: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Paths Utility: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path path = Path.of(\"data\", \"file.txt\");\n        System.out.println(path.getFileName() + \" / \" + path.getNameCount());\n    }\n}\n// Java lesson 1454: Paths Utility",
        "خروجی نمونه:\nfile.txt / 2\nتوضیح: ساخت و بررسی Path.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1455,
        "Files Utility",
        "در این درس «Files Utility» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Files Utility: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Files Utility: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"nio\", \".txt\");\n        Files.writeString(file, \"Java NIO\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1455: Files Utility",
        "خروجی نمونه:\nJava NIO\nتوضیح: ابزارهای Files.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1456,
        "FileSystem Interface",
        "در این درس «FileSystem Interface» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["FileSystem Interface: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "FileSystem Interface: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        FileSystem fs = FileSystems.getDefault();\n        System.out.println(fs.getSeparator());\n    }\n}\n// Java lesson 1456: FileSystem Interface",
        "خروجی نمونه:\n/\nتوضیح: سیستم فایل پیش‌فرض.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1457,
        "FileSystems",
        "در این درس «FileSystems» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["FileSystems: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "FileSystems: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        FileSystem fs = FileSystems.getDefault();\n        System.out.println(fs.getSeparator());\n    }\n}\n// Java lesson 1457: FileSystems",
        "خروجی نمونه:\n/\nتوضیح: سیستم فایل پیش‌فرض.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1458,
        "DirectoryStream",
        "در این درس «DirectoryStream» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DirectoryStream: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "DirectoryStream: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"nio-dir\");\n        Files.createFile(dir.resolve(\"a.txt\"));\n        try (DirectoryStream<Path> stream = Files.newDirectoryStream(dir)) {\n            for (Path p : stream) System.out.println(p.getFileName());\n        }\n        Files.deleteIfExists(dir.resolve(\"a.txt\"));\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1458: DirectoryStream",
        "خروجی نمونه:\na.txt\nتوضیح: پیمایش پوشه با NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1459,
        "Directory Traversal",
        "در این درس «Directory Traversal» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Directory Traversal: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Directory Traversal: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"nio-dir\");\n        Files.createFile(dir.resolve(\"a.txt\"));\n        try (DirectoryStream<Path> stream = Files.newDirectoryStream(dir)) {\n            for (Path p : stream) System.out.println(p.getFileName());\n        }\n        Files.deleteIfExists(dir.resolve(\"a.txt\"));\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1459: Directory Traversal",
        "خروجی نمونه:\na.txt\nتوضیح: پیمایش پوشه با NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1460,
        "FileVisitor",
        "در این درس «FileVisitor» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["FileVisitor: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "FileVisitor: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"nio-dir\");\n        Files.createFile(dir.resolve(\"a.txt\"));\n        try (DirectoryStream<Path> stream = Files.newDirectoryStream(dir)) {\n            for (Path p : stream) System.out.println(p.getFileName());\n        }\n        Files.deleteIfExists(dir.resolve(\"a.txt\"));\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1460: FileVisitor",
        "خروجی نمونه:\na.txt\nتوضیح: پیمایش پوشه با NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1461,
        "SimpleFileVisitor",
        "در این درس «SimpleFileVisitor» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["SimpleFileVisitor: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "SimpleFileVisitor: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"nio-dir\");\n        Files.createFile(dir.resolve(\"a.txt\"));\n        try (DirectoryStream<Path> stream = Files.newDirectoryStream(dir)) {\n            for (Path p : stream) System.out.println(p.getFileName());\n        }\n        Files.deleteIfExists(dir.resolve(\"a.txt\"));\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1461: SimpleFileVisitor",
        "خروجی نمونه:\na.txt\nتوضیح: پیمایش پوشه با NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1462,
        "File Attributes",
        "در این درس «File Attributes» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["File Attributes: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "File Attributes: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"attr\", \".txt\");\n        BasicFileAttributes attr = Files.readAttributes(file, BasicFileAttributes.class);\n        System.out.println(attr.isRegularFile() + \" \" + attr.size());\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1462: File Attributes",
        "خروجی نمونه:\ntrue 0\nتوضیح: خواندن ویژگی‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1463,
        "BasicFileAttributes",
        "در این درس «BasicFileAttributes» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BasicFileAttributes: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "BasicFileAttributes: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"attr\", \".txt\");\n        BasicFileAttributes attr = Files.readAttributes(file, BasicFileAttributes.class);\n        System.out.println(attr.isRegularFile() + \" \" + attr.size());\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1463: BasicFileAttributes",
        "خروجی نمونه:\ntrue 0\nتوضیح: خواندن ویژگی‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1464,
        "PosixFileAttributes",
        "در این درس «PosixFileAttributes» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["PosixFileAttributes: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "PosixFileAttributes: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"attr\", \".txt\");\n        BasicFileAttributes attr = Files.readAttributes(file, BasicFileAttributes.class);\n        System.out.println(attr.isRegularFile() + \" \" + attr.size());\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1464: PosixFileAttributes",
        "خروجی نمونه:\ntrue 0\nتوضیح: خواندن ویژگی‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1465,
        "File Permissions",
        "در این درس «File Permissions» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["File Permissions: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "File Permissions: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"attr\", \".txt\");\n        BasicFileAttributes attr = Files.readAttributes(file, BasicFileAttributes.class);\n        System.out.println(attr.isRegularFile() + \" \" + attr.size());\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1465: File Permissions",
        "خروجی نمونه:\ntrue 0\nتوضیح: خواندن ویژگی‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1466,
        "Symbolic Links",
        "در این درس «Symbolic Links» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Symbolic Links: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Symbolic Links: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"link\");\n        Path a = dir.resolve(\"a.txt\");\n        Path b = dir.resolve(\"b.txt\");\n        Files.writeString(a, \"x\");\n        Files.createLink(b, a);\n        System.out.println(Files.exists(b));\n        Files.deleteIfExists(a);\n        Files.deleteIfExists(b);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1466: Symbolic Links",
        "خروجی نمونه:\ntrue\nتوضیح: ساخت لینک فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1467,
        "Hard Links",
        "در این درس «Hard Links» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Hard Links: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Hard Links: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path dir = Files.createTempDirectory(\"link\");\n        Path a = dir.resolve(\"a.txt\");\n        Path b = dir.resolve(\"b.txt\");\n        Files.writeString(a, \"x\");\n        Files.createLink(b, a);\n        System.out.println(Files.exists(b));\n        Files.deleteIfExists(a);\n        Files.deleteIfExists(b);\n        Files.deleteIfExists(dir);\n    }\n}\n// Java lesson 1467: Hard Links",
        "خروجی نمونه:\ntrue\nتوضیح: ساخت لینک فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1468,
        "WatchService",
        "در این درس «WatchService» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["WatchService: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "WatchService: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"WatchService رویدادهای ساخت، تغییر و حذف فایل را پایش می‌کند.\");\n    }\n}\n// Java lesson 1468: WatchService",
        "خروجی نمونه:\nWatchService رویدادهای ساخت، تغییر و حذف فایل را پایش می‌کند.\nتوضیح: پایش تغییرات فایل‌سیستم.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1469,
        "File Change Events",
        "در این درس «File Change Events» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["File Change Events: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "File Change Events: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"WatchService رویدادهای ساخت، تغییر و حذف فایل را پایش می‌کند.\");\n    }\n}\n// Java lesson 1469: File Change Events",
        "خروجی نمونه:\nWatchService رویدادهای ساخت، تغییر و حذف فایل را پایش می‌کند.\nتوضیح: پایش تغییرات فایل‌سیستم.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1470,
        "AsynchronousFileChannel",
        "در این درس «AsynchronousFileChannel» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["AsynchronousFileChannel: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "AsynchronousFileChannel: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"async\", \".txt\");\n        Files.writeString(file, \"Java\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1470: AsynchronousFileChannel",
        "خروجی نمونه:\nJava\nتوضیح: خواندن/نوشتن ناهمگام فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1471,
        "SeekableByteChannel",
        "در این درس «SeekableByteChannel» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["SeekableByteChannel: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "SeekableByteChannel: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"channel\", \".txt\");\n        Files.writeString(file, \"Java\");\n        try (FileChannel channel = FileChannel.open(file, StandardOpenOption.READ)) {\n            ByteBuffer buffer = ByteBuffer.allocate(4);\n            channel.read(buffer);\n            buffer.flip();\n            System.out.println(StandardCharsets.UTF_8.decode(buffer));\n        }\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1471: SeekableByteChannel",
        "خروجی نمونه:\nJava\nتوضیح: کار با FileChannel و ByteBuffer.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1472,
        "FileChannel",
        "در این درس «FileChannel» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["FileChannel: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "FileChannel: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"channel\", \".txt\");\n        Files.writeString(file, \"Java\");\n        try (FileChannel channel = FileChannel.open(file, StandardOpenOption.READ)) {\n            ByteBuffer buffer = ByteBuffer.allocate(4);\n            channel.read(buffer);\n            buffer.flip();\n            System.out.println(StandardCharsets.UTF_8.decode(buffer));\n        }\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1472: FileChannel",
        "خروجی نمونه:\nJava\nتوضیح: کار با FileChannel و ByteBuffer.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1473,
        "ByteBuffer",
        "در این درس «ByteBuffer» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ByteBuffer: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "ByteBuffer: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ByteBuffer buffer = ByteBuffer.allocate(8);\n        buffer.put(\"Java\".getBytes());\n        buffer.flip();\n        System.out.println(StandardCharsets.UTF_8.decode(buffer));\n    }\n}\n// Java lesson 1473: ByteBuffer",
        "خروجی نمونه:\nJava\nتوضیح: عملیات Buffer در NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1474,
        "CharBuffer",
        "در این درس «CharBuffer» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["CharBuffer: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "CharBuffer: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ByteBuffer buffer = ByteBuffer.allocate(8);\n        buffer.put(\"Java\".getBytes());\n        buffer.flip();\n        System.out.println(StandardCharsets.UTF_8.decode(buffer));\n    }\n}\n// Java lesson 1474: CharBuffer",
        "خروجی نمونه:\nJava\nتوضیح: عملیات Buffer در NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1475,
        "Buffer Operations",
        "در این درس «Buffer Operations» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Buffer Operations: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Buffer Operations: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ByteBuffer buffer = ByteBuffer.allocate(8);\n        buffer.put(\"Java\".getBytes());\n        buffer.flip();\n        System.out.println(StandardCharsets.UTF_8.decode(buffer));\n    }\n}\n// Java lesson 1475: Buffer Operations",
        "خروجی نمونه:\nJava\nتوضیح: عملیات Buffer در NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1476,
        "Buffer Position",
        "در این درس «Buffer Position» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Buffer Position: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Buffer Position: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ByteBuffer buffer = ByteBuffer.allocate(8);\n        buffer.put(\"Java\".getBytes());\n        buffer.flip();\n        System.out.println(StandardCharsets.UTF_8.decode(buffer));\n    }\n}\n// Java lesson 1476: Buffer Position",
        "خروجی نمونه:\nJava\nتوضیح: عملیات Buffer در NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1477,
        "Buffer Limit",
        "در این درس «Buffer Limit» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Buffer Limit: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Buffer Limit: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ByteBuffer buffer = ByteBuffer.allocate(8);\n        buffer.put(\"Java\".getBytes());\n        buffer.flip();\n        System.out.println(StandardCharsets.UTF_8.decode(buffer));\n    }\n}\n// Java lesson 1477: Buffer Limit",
        "خروجی نمونه:\nJava\nتوضیح: عملیات Buffer در NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1478,
        "Buffer Capacity",
        "در این درس «Buffer Capacity» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Buffer Capacity: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Buffer Capacity: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ByteBuffer buffer = ByteBuffer.allocate(8);\n        buffer.put(\"Java\".getBytes());\n        buffer.flip();\n        System.out.println(StandardCharsets.UTF_8.decode(buffer));\n    }\n}\n// Java lesson 1478: Buffer Capacity",
        "خروجی نمونه:\nJava\nتوضیح: عملیات Buffer در NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1479,
        "Memory-Mapped Files",
        "در این درس «Memory-Mapped Files» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory-Mapped Files: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "Memory-Mapped Files: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"channel\", \".txt\");\n        Files.writeString(file, \"Java\");\n        try (FileChannel channel = FileChannel.open(file, StandardOpenOption.READ)) {\n            ByteBuffer buffer = ByteBuffer.allocate(4);\n            channel.read(buffer);\n            buffer.flip();\n            System.out.println(StandardCharsets.UTF_8.decode(buffer));\n        }\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1479: Memory-Mapped Files",
        "خروجی نمونه:\nJava\nتوضیح: کار با FileChannel و ByteBuffer.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1480,
        "NIO Best Practices",
        "در این درس «NIO Best Practices» را بررسی می‌کنیم. در این بخش NIO و File System را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["NIO Best Practices: مفاهیم اصلی NIO و File System و قواعد پایه آن در Java.", "NIO Best Practices: نکات عملی NIO و File System برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین NIO و File System با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.nio.*;\nimport java.nio.file.*;\nimport java.nio.file.attribute.*;\nimport java.nio.channels.*;\nimport java.nio.charset.*;\nimport java.io.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"nio-best\", \".txt\");\n        Files.writeString(file, \"Java\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1480: NIO Best Practices",
        "خروجی نمونه:\nJava\nتوضیح: نکات استفاده از NIO.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار NIO و File System را با ورودی‌های مختلف بسنجید.",
        "java");

})();
