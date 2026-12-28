COURSE_LESSONS.push(...
[
    {
        "id": "java-file-handling",
        "summary": "جاوا برای کار با فایل‌ها دو سبک اصلی دارد: API مدرن java.nio.file با کلاس‌های Path و Files، و API قدیمی java.io با کلاس File و FileReader/FileWriter. این درس نمای کلی، مدیریت IOException و نکات امنیتی مسیرها را آموزش می‌دهد.",
        "points": [
            "API مدرن java.nio.file: کلاس Path مسیر را نمایش می‌دهد و Files متدهای استاتیک exists، createFile، writeString، readString، deleteIfExists و size را ارائه می‌کند.",
            "API قدیمی java.io: کلاس File فقط مسیر را نمایش می‌دهد و متدهای exists، createNewFile، length، delete و getName دارد؛ برای خواندن/نوشتن از FileReader/FileWriter یا Scanner استفاده می‌شود.",
            "مدیریت خطا: عملیات فایل معمولاً IOException پرتاب می‌کنند و باید در try/catch مدیریت شوند یا در امضای متد با throws اعلام شوند؛ منابع را با try-with-resources ببندید.",
            "ایمنی مسیر: مسیر نسبی نسبت به پوشهٔ اجرای برنامه حل می‌شود؛ مسیر ورودی کاربر را اعتبارسنجی کنید و اجازه ندهید با .. از پوشهٔ مجاز خارج شود (Path Traversal)."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "مسیر",
                    "Path.of(\"data.txt\")",
                    "new File(\"data.txt\")"
                ],
                [
                    "وجود فایل",
                    "Files.exists(path)",
                    "file.exists()"
                ],
                [
                    "ساخت فایل",
                    "Files.createFile(path)",
                    "file.createNewFile()"
                ],
                [
                    "نوشتن",
                    "Files.writeString(path, text)",
                    "new FileWriter(file)"
                ],
                [
                    "خواندن",
                    "Files.readString(path)",
                    "Scanner / BufferedReader"
                ],
                [
                    "حذف",
                    "Files.deleteIfExists(path)",
                    "file.delete()"
                ],
                [
                    "کدگذاری",
                    "StandardCharsets.UTF_8",
                    "FileWriter(file, charset)"
                ]
            ]
        },
        "code": {
            "caption": "ساخت، خواندن و حذف فایل با java.nio.file",
            "source": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path file = null;\n        try {\n            file = Files.createTempFile(\"java-intro-\", \".txt\");\n            Files.writeString(file, \"سلام فایل!\\n\", StandardCharsets.UTF_8);\n            String content = Files.readString(file, StandardCharsets.UTF_8);\n            System.out.println(\"محتوا: \" + content.strip());\n            System.out.println(\"حجم: \" + Files.size(file) + \" بایت\");\n            System.out.println(\"فایل منظم است؟ \" + Files.isRegularFile(file));\n        } catch (IOException error) {\n            System.out.println(\"خطای فایل: \" + error.getMessage());\n        } finally {\n            try {\n                if (file != null) {\n                    System.out.println(\"حذف شد؟ \" + Files.deleteIfExists(file));\n                }\n            } catch (IOException error) {\n                System.out.println(\"خطای حذف: \" + error.getMessage());\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "کلاس File قدیمی و اطلاعات فایل",
            "source": "import java.io.File;\nimport java.io.IOException;\nimport java.nio.file.Files;\n\npublic class Main {\n    public static void main(String[] args) {\n        File file = null;\n        try {\n            file = Files.createTempFile(\"java-legacy-\", \".txt\").toFile();\n            System.out.println(\"نام: \" + file.getName());\n            System.out.println(\"مسیر مطلق: \" + file.getAbsolutePath());\n            System.out.println(\"وجود دارد؟ \" + file.exists());\n            System.out.println(\"فایل است؟ \" + file.isFile());\n            System.out.println(\"حجم: \" + file.length() + \" بایت\");\n        } catch (IOException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        } finally {\n            if (file != null) {\n                System.out.println(\"حذف شد؟ \" + file.delete());\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای کد جدید java.nio.file را ترجیح دهید؛ همیشه UTF-8 را صریح مشخص کنید و مسیرهای ورودی کاربر را اعتبارسنجی کنید.",
        "num": "52",
        "title": "Java File Handling",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-files",
        "summary": "کلاس Path و کلاس کمکی Files پایهٔ کار با فایل‌ها در جاوا مدرن هستند. با Path مسیر می‌سازید، ترکیب و نرمال می‌کنید و با Files وجود، نوع، حجم و ویژگی‌های فایل را بررسی می‌کنید.",
        "points": [
            "ساخت Path: Path.of(\"data.txt\")، Path.of(\"folder\", \"file.txt\") یا Paths.get(...)؛ Path تغییرناپذیر است و متدهای resolve، resolveSibling، getParent و getFileName دارد.",
            "بررسی وضعیت: Files.exists، Files.notExists، Files.isDirectory، Files.isRegularFile، Files.isReadable و Files.size وضعیت فایل را بدون باز کردن محتوا برمی‌گردانند.",
            "مسیر مطلق و نرمال‌سازی: toAbsolutePath مسیر کامل می‌دهد، normalize بخش‌های . و .. را حذف می‌کند و toRealPath مسیر واقعی و کانونیک را برمی‌گرداند.",
            "نکته: Path.of با مسیر نامعتبر InvalidPathException می‌دهد و متدهای Files ممکن است IOException پرتاب کنند؛ برای مسیرهای کاربر از normalize و بررسی محدوده استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Path.of",
                    "ساخت مسیر",
                    "Path.of(\"data.txt\")"
                ],
                [
                    "resolve",
                    "ترکیب مسیر",
                    "dir.resolve(\"file.txt\")"
                ],
                [
                    "normalize",
                    "حذف . و ..",
                    "path.normalize()"
                ],
                [
                    "toAbsolutePath",
                    "مسیر کامل",
                    "path.toAbsolutePath()"
                ],
                [
                    "Files.exists",
                    "بررسی وجود",
                    "boolean"
                ],
                [
                    "Files.size",
                    "حجم به بایت",
                    "long"
                ]
            ]
        },
        "code": {
            "caption": "ساخت Path و بررسی ویژگی‌های فایل",
            "source": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-files-\", \".txt\");\n        Files.writeString(file, \"محتوای نمونه\", StandardCharsets.UTF_8);\n        try {\n            System.out.println(\"نام فایل: \" + file.getFileName());\n            System.out.println(\"پوشهٔ والد: \" + file.getParent());\n            System.out.println(\"مسیر مطلق: \" + file.toAbsolutePath());\n            System.out.println(\"وجود دارد؟ \" + Files.exists(file));\n            System.out.println(\"فایل منظم است؟ \" + Files.isRegularFile(file));\n            System.out.println(\"پوشه است؟ \" + Files.isDirectory(file));\n            System.out.println(\"حجم: \" + Files.size(file) + \" بایت\");\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "ترکیب و نرمال‌سازی مسیرها",
            "source": "import java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path base = Path.of(\"data\");\n        Path file = base.resolve(\"users\").resolve(\"ali.txt\");\n        System.out.println(\"مسیر: \" + file);\n        System.out.println(\"نام: \" + file.getFileName());\n        System.out.println(\"والد: \" + file.getParent());\n\n        Path messy = Path.of(\"data\", \"users\", \"..\", \"config.txt\");\n        System.out.println(\"خام: \" + messy);\n        System.out.println(\"نرمال: \" + messy.normalize());\n        System.out.println(\"مطلق: \" + file.toAbsolutePath());\n    }\n}",
            "lang": "java"
        },
        "tip": "قبل از خواندن یا نوشتن همیشه وجود و نوع مسیر را بررسی کنید و مسیر را با normalize و resolve از یک پوشهٔ پایهٔ امن بسازید.",
        "num": "53",
        "title": "Java Files",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-create-files",
        "summary": "ایجاد فایل و پوشه در جاوا با Files.createFile، Files.createDirectories و Files.createTempFile انجام می‌شود. این درس تفاوت ایجاد فایل، ساخت پوشه‌های تودرتو و مدیریت خطای فایل تکراری را نشان می‌دهد.",
        "points": [
            "Files.createFile(path): یک فایل خالی جدید می‌سازد؛ اگر فایل از قبل وجود داشته باشد FileAlreadyExistsException پرتاب می‌کند.",
            "Files.createDirectory(path): فقط یک پوشه می‌سازد و اگر والد وجود نداشته باشد خطا می‌دهد؛ createDirectories پوشه و همهٔ والدهای لازم را می‌سازد.",
            "فایل موقت: Files.createTempFile(prefix, suffix) و Files.createTempDirectory(prefix) فایل/پوشهٔ موقت امن با نام یکتا می‌سازند.",
            "روش قدیمی: File.createNewFile() نیز فایل خالی می‌سازد و boolean برمی‌گرداند؛ Files.writeString هم در صورت نبودن فایل، آن را ایجاد می‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "createFile",
                    "فایل خالی جدید",
                    "FileAlreadyExistsException در تکرار"
                ],
                [
                    "createDirectory",
                    "یک پوشه",
                    "والد باید وجود داشته باشد"
                ],
                [
                    "createDirectories",
                    "پوشه و والدها",
                    "ایمن برای مسیرهای تودرتو"
                ],
                [
                    "createTempFile",
                    "فایل موقت یکتا",
                    "پاک‌سازی با deleteIfExists"
                ],
                [
                    "File.createNewFile",
                    "روش قدیمی",
                    "boolean"
                ]
            ]
        },
        "code": {
            "caption": "ساخت فایل و پوشه‌های تودرتو",
            "source": "import java.io.IOException;\nimport java.nio.file.FileAlreadyExistsException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path dir = Files.createTempDirectory(\"java-create-\");\n        Path nested = dir.resolve(\"a\").resolve(\"b\");\n        try {\n            Files.createDirectories(nested);\n            Path file = nested.resolve(\"data.txt\");\n            Files.createFile(file);\n            System.out.println(\"فایل ساخته شد: \" + Files.exists(file));\n            try {\n                Files.createFile(file);\n            } catch (FileAlreadyExistsException error) {\n                System.out.println(\"فایل تکراری است: \" + error.getFile());\n            }\n            Files.delete(file);\n            Files.delete(nested);\n            Files.delete(nested.getParent());\n        } finally {\n            Files.deleteIfExists(dir);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "فایل موقت و File.createNewFile",
            "source": "import java.io.File;\nimport java.io.IOException;\nimport java.nio.file.Files;\n\npublic class Main {\n    public static void main(String[] args) {try {\n            File file = File.createTempFile(\"java-legacy-\", \".tmp\");\n            file.deleteOnExit();\n            System.out.println(\"نام: \" + file.getName());\n            System.out.println(\"ساخته شد؟ \" + file.exists());\n\n            File next = new File(file.getParentFile(), \"new-file.txt\");\n            System.out.println(\"createNewFile: \" + next.createNewFile());\n            System.out.println(\"دوباره: \" + next.createNewFile());\n            next.delete();\n        } catch (IOException error) {\n            System.out.println(\"خطای فایل: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای ساخت پوشه‌های تودرتو همیشه createDirectories را به createDirectory ترجیح دهید و فایل‌های موقت را در صورت نیاز با deleteIfExists یا deleteOnExit پاک کنید.",
        "num": "54",
        "title": "Java Create Files",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-write-files",
        "summary": "نوشتن فایل در جاوا با Files.writeString، Files.write یا کلاس‌های قدیمی‌تر FileWriter و PrintWriter انجام می‌شود. این درس نوشتن، افزودن به انتهای فایل، کدگذاری UTF-8 و انتخاب گزینه‌های باز کردن فایل را آموزش می‌دهد.",
        "points": [
            "Files.writeString(path, text, charset, options): متن را می‌نویسد؛ به‌طور پیش‌فرض فایل را ایجاد یا بازنویسی می‌کند.",
            "افزودن به انتهای فایل: از StandardOpenOption.APPEND همراه با WRITE یا CREATE استفاده کنید؛ بدون APPEND محتوای قبلی بازنویسی می‌شود.",
            "Files.write(path, lines): لیستی از خطوط یا آرایه‌ای از بایت‌ها را می‌نویسد و برای متن‌های چندخطی مناسب است؛ charset را UTF-8 بدهید.",
            "روش قدیمی: FileWriter با سازندهٔ (file, charset) یا (file, append) و PrintWriter برای println/printf؛ این منابع باید با try-with-resources بسته شوند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "writeString",
                    "نوشتن متن",
                    "پیش‌فرض بازنویسی"
                ],
                [
                    "StandardOpenOption.APPEND",
                    "افزودن به انتها",
                    "نیازمند WRITE یا CREATE"
                ],
                [
                    "Files.write",
                    "چند خط یا بایت",
                    "List<String>"
                ],
                [
                    "StandardCharsets.UTF_8",
                    "کدگذاری صریح",
                    "برای متن فارسی"
                ],
                [
                    "FileWriter / PrintWriter",
                    "روش قدیمی",
                    "بستن با try-with-resources"
                ]
            ]
        },
        "code": {
            "caption": "نوشتن و افزودن به فایل با Files",
            "source": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.StandardOpenOption;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-write-\", \".txt\");\n        try {\n            Files.writeString(file, \"خط اول\\n\", StandardCharsets.UTF_8);\n            Files.writeString(file, \"خط دوم\\n\", StandardCharsets.UTF_8,\n                    StandardOpenOption.WRITE, StandardOpenOption.APPEND);\n            Files.write(file, List.of(\"خط سوم\", \"خط چهارم\"), StandardCharsets.UTF_8,\n                    StandardOpenOption.APPEND);\n            System.out.println(Files.readString(file, StandardCharsets.UTF_8));\n            System.out.println(\"تعداد خطوط: \" + Files.readAllLines(file).size());\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "نوشتن با FileWriter و PrintWriter",
            "source": "import java.io.FileWriter;\nimport java.io.IOException;\nimport java.io.PrintWriter;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-writer-\", \".txt\");\n        try {\n            try (PrintWriter writer = new PrintWriter(\n                    new FileWriter(file.toFile(), StandardCharsets.UTF_8))) {\n                writer.println(\"نام: سارا\");\n                writer.printf(\"نمره: %d%n\", 19);\n            }\n            try (PrintWriter append = new PrintWriter(\n                    new FileWriter(file.toFile(), StandardCharsets.UTF_8, true))) {\n                append.println(\"وضعیت: قبول\");\n            }\n            System.out.print(Files.readString(file, StandardCharsets.UTF_8));\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "کدگذاری را همیشه صریح UTF-8 بدهید و برای فایل‌های متنی چندخطی Files.write یا BufferedWriter را جایگزین نوشتن خط‌به‌خط کنید.",
        "num": "55",
        "title": "Java Write Files",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-read-files",
        "summary": "خواندن فایل در جاوا با Files.readString، Files.readAllLines، Files.lines یا کلاس‌های Scanner و BufferedReader انجام می‌شود. این درس انتخاب روش مناسب بر اساس اندازهٔ فایل و پردازش خطوط را نشان می‌دهد.",
        "points": [
            "Files.readString(path, charset): کل فایل را به‌صورت یک String می‌خواند و برای فایل‌های کوچک و متوسط ساده‌ترین گزینه است.",
            "Files.readAllLines(path, charset): لیستی از خطوط را برمی‌گرداند؛ برای پردازش خط‌به‌خط فایل‌های معمولی مناسب است اما همهٔ خطوط را در حافظه نگه می‌دارد.",
            "Files.lines(path, charset): Stream<String> تنبل و خطی برمی‌گرداند؛ برای فایل‌های بزرگ یا فیلتر/شمارش بهتر است و باید با try-with-resources بسته شود.",
            "روش قدیمی: Scanner برای توکن‌ها و BufferedReader برای خواندن سریع خطوط؛ هر دو باید بسته شوند و Scanner می‌تواند خطاها را بی‌صدا برگرداند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "readString",
                    "کل محتوا",
                    "فایل کوچک"
                ],
                [
                    "readAllLines",
                    "List<String>",
                    "فایل متوسط"
                ],
                [
                    "Files.lines",
                    "Stream<String>",
                    "فایل بزرگ، پردازش خطی"
                ],
                [
                    "BufferedReader",
                    "readLine()",
                    "خواندن خطی سریع"
                ],
                [
                    "Scanner",
                    "توکن و نوع داده",
                    "ورودی تعاملی یا ساده"
                ]
            ]
        },
        "code": {
            "caption": "خواندن فایل با readString و readAllLines",
            "source": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-read-\", \".txt\");\n        try {\n            Files.writeString(file, \"سارا: 18\\nعلی: 16\\nمریم: 20\\n\", StandardCharsets.UTF_8);\n            String all = Files.readString(file, StandardCharsets.UTF_8);\n            System.out.println(\"--- readString ---\");\n            System.out.print(all);\n\n            System.out.println(\"--- readAllLines ---\");\n            List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);\n            for (int i = 0; i < lines.size(); i++) {\n                System.out.println((i + 1) + \") \" + lines.get(i));\n            }\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "خواندن خطی با Files.lines و Scanner",
            "source": "import java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.Scanner;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-lines-\", \".txt\");\n        try {\n            Files.write(file, java.util.List.of(\"Java\", \"Python\", \"Go\", \"JavaScript\"),\n                    StandardCharsets.UTF_8);\n            try (var lines = Files.lines(file, StandardCharsets.UTF_8)) {\n                System.out.println(\"تعداد: \" + lines.count());\n            }\n            try (Scanner scanner = new Scanner(file, StandardCharsets.UTF_8)) {\n                while (scanner.hasNextLine()) {\n                    String line = scanner.nextLine();\n                    if (line.startsWith(\"Java\")) {\n                        System.out.println(\"پیدا شد: \" + line);\n                    }\n                }\n            }\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای فایل‌های بزرگ از readString یا readAllLines استفاده نکنید؛ Files.lines یا BufferedReader را انتخاب کنید و Stream را در try-with-resources ببندید.",
        "num": "56",
        "title": "Java Read Files",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-delete-files",
        "summary": "حذف فایل و پوشه در جاوا با Files.delete، Files.deleteIfExists یا متد قدیمی File.delete انجام می‌شود. این درس حذف امن، مدیریت فایل ناموجود و پاک‌سازی پوشهٔ غیرخالی را آموزش می‌دهد.",
        "points": [
            "Files.delete(path): فایل یا پوشهٔ خالی را حذف می‌کند و اگر مسیر وجود نداشته باشد NoSuchFileException پرتاب می‌کند.",
            "Files.deleteIfExists(path): اگر مسیر وجود داشته باشد حذف می‌کند و true برمی‌گرداند؛ در غیر این صورت false می‌دهد و خطای فایل ناموجود تولید نمی‌کند.",
            "حذف پوشهٔ غیرخالی: Files.delete روی پوشه‌ای که محتوا دارد DirectoryNotEmptyException می‌دهد؛ باید ابتدا محتوا حذف شود، مثلاً با Files.walk به ترتیب معکوس.",
            "روش قدیمی: File.delete() boolean برمی‌گرداند و دلیل شکست را نمی‌گوید؛ برای عملیات جدید Files.deleteIfExists و مدیریت IOException بهتر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "delete",
                    "حذف قطعی",
                    "NoSuchFileException"
                ],
                [
                    "deleteIfExists",
                    "حذف ایمن",
                    "boolean"
                ],
                [
                    "DirectoryNotEmptyException",
                    "پوشه غیرخالی",
                    "ابتدا محتوا پاک شود"
                ],
                [
                    "Files.walk",
                    "پیمایش درختی",
                    "برای حذف بازگشتی"
                ],
                [
                    "File.delete",
                    "روش قدیمی",
                    "بدون جزئیات خطا"
                ]
            ]
        },
        "code": {
            "caption": "حذف فایل و پوشهٔ خالی",
            "source": "import java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-delete-\", \".txt\");\n        System.out.println(\"قبل از حذف وجود دارد؟ \" + Files.exists(file));\n        System.out.println(\"حذف اول: \" + Files.deleteIfExists(file));\n        System.out.println(\"حذف دوم: \" + Files.deleteIfExists(file));\n\n        Path dir = Files.createTempDirectory(\"java-empty-\");\n        System.out.println(\"پوشه ساخته شد: \" + Files.isDirectory(dir));\n        Files.delete(dir);\n        System.out.println(\"بعد از حذف وجود دارد؟ \" + Files.exists(dir));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "حذف بازگشتی پوشه با Files.walk",
            "source": "import java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    static void deleteTree(Path root) throws IOException {\n        if (!Files.exists(root)) {\n            return;\n        }\n        try (var paths = Files.walk(root)) {\n            List<Path> items = paths.sorted(Comparator.reverseOrder()).toList();\n            for (Path item : items) {\n                Files.delete(item);\n            }\n        }\n    }\n\n    public static void main(String[] args) throws IOException {\n        Path dir = Files.createTempDirectory(\"java-tree-\");\n        Path nested = Files.createDirectories(dir.resolve(\"a\").resolve(\"b\"));\n        Files.writeString(nested.resolve(\"data.txt\"), \"محتوا\");\n        deleteTree(dir);\n        System.out.println(\"پوشه حذف شد؟ \" + !Files.exists(dir));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای حذف فایل همیشه deleteIfExists را ترجیح دهید و برای پوشه‌ها ابتدا مطمئن شوید مسیر هدف واقعاً همان پوشهٔ موردنظر است؛ حذف بازگشتی را فقط روی مسیرهای کنترل‌شده اجرا کنید.",
        "num": "57",
        "title": "Java Delete Files",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-io-streams",
        "summary": "ورودی/خروجی جاوا بر پایهٔ جریان‌ها است: جریان‌های بایتی InputStream/OutputStream برای دادهٔ خام و جریان‌های کاراکتری Reader/Writer برای متن. این درس تفاوت آن‌ها، لایه‌بندی و بافر کردن را معرفی می‌کند.",
        "points": [
            "جریان بایتی: InputStream و OutputStream واحد داده را بایت می‌بینند و برای تصویر، PDF، فایل فشرده و دادهٔ دودویی مناسب‌اند.",
            "جریان کاراکتری: Reader و Writer برای متن و کاراکترها با کدگذاری مشخص مانند UTF-8 هستند؛ InputStreamReader و OutputStreamWriter پل بین بایت و کاراکترند.",
            "بافر و لایه‌بندی: BufferedInputStream/BufferedOutputStream و BufferedReader/BufferedWriter تماس‌های سیستمی را کم می‌کنند و سرعت را بالا می‌برند.",
            "بستن و خطا: همهٔ جریان‌ها AutoCloseable هستند؛ آن‌ها را در try-with-resources قرار دهید و IOException را مدیریت کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "InputStream / OutputStream",
                    "بایت",
                    "تصویر، PDF، دادهٔ دودویی"
                ],
                [
                    "Reader / Writer",
                    "کاراکتر",
                    "متن با UTF-8"
                ],
                [
                    "Buffered*",
                    "بافر",
                    "کارایی بیشتر"
                ],
                [
                    "InputStreamReader",
                    "پل بایت به کاراکتر",
                    "System.in با UTF-8"
                ],
                [
                    "OutputStreamWriter",
                    "پل کاراکتر به بایت",
                    "نوشتن متن روی خروجی بایتی"
                ]
            ]
        },
        "code": {
            "caption": "نمایش جریان بایتی و کاراکتری در حافظه",
            "source": "import java.io.ByteArrayInputStream;\nimport java.io.ByteArrayOutputStream;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        byte[] bytes = \"سلام Java\".getBytes(StandardCharsets.UTF_8);\n        try (ByteArrayOutputStream output = new ByteArrayOutputStream()) {\n            output.write(bytes);\n            output.write('!');\n            byte[] result = output.toByteArray();\n            System.out.println(\"تعداد بایت‌ها: \" + result.length);\n            try (ByteArrayInputStream input = new ByteArrayInputStream(result)) {\n                System.out.println(\"متن: \" + new String(input.readAllBytes(), StandardCharsets.UTF_8));\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "پل کاراکتر به بایت با OutputStreamWriter",
            "source": "import java.io.ByteArrayOutputStream;\nimport java.io.IOException;\nimport java.io.InputStreamReader;\nimport java.io.OutputStreamWriter;\nimport java.io.ByteArrayInputStream;\nimport java.nio.charset.StandardCharsets;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        ByteArrayOutputStream buffer = new ByteArrayOutputStream();\n        try (OutputStreamWriter writer = new OutputStreamWriter(buffer, StandardCharsets.UTF_8)) {\n            writer.write(\"خط اول\\nخط دوم\");\n        }\n        try (InputStreamReader reader = new InputStreamReader(\n                new ByteArrayInputStream(buffer.toByteArray()), StandardCharsets.UTF_8)) {\n            int ch;\n            while ((ch = reader.read()) != -1) {\n                System.out.print((char) ch);\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای دادهٔ دودویی از Stream و برای متن از Reader/Writer با UTF-8 استفاده کنید و برای کارایی Buffered را دور جریان خام بپیچید.",
        "num": "58",
        "title": "Java I/O Streams",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-fileinputstream",
        "summary": "FileInputStream جریان ورودی بایتی از فایل است. این درس read() تک‌بایتی، read(byte[]) برای خواندن دسته‌ای، readAllBytes و بستن خودکار منبع را آموزش می‌دهد.",
        "points": [
            "متد read(): یک بایت (۰ تا ۲۵۵) برمی‌گرداند و در پایان فایل -1 می‌دهد؛ برای فایل‌های بزرگ بایت‌به‌بایت کند است.",
            "متد read(byte[] buffer): چند بایت را در آرایه می‌خواند و تعداد بایت‌های خوانده‌شده را برمی‌گرداند؛ در حلقه تا رسیدن به -1 استفاده کنید.",
            "readAllBytes() و readNBytes(n): کل فایل یا تعداد مشخصی بایت را برمی‌گردانند؛ برای فایل‌های خیلی بزرگ مناسب نیستند.",
            "نکته: FileInputStream داده را به‌صورت بایت خام می‌خواند و کدگذاری را در نظر نمی‌گیرد؛ برای متن از FileReader/BufferedReader یا مشخص کردن Charset هنگام تبدیل استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "FileInputStream",
                    "ورودی بایت فایل",
                    "AutoCloseable"
                ],
                [
                    "read()",
                    "یک بایت یا -1",
                    "کند برای فایل بزرگ"
                ],
                [
                    "read(byte[])",
                    "خواندن دسته‌ای",
                    "تعداد خوانده‌شده"
                ],
                [
                    "readAllBytes()",
                    "همهٔ بایت‌ها",
                    "فایل کوچک"
                ],
                [
                    "available()",
                    "تخمین بایت‌های آماده",
                    "برای اندازه‌گیری قطعی نیست"
                ]
            ]
        },
        "code": {
            "caption": "خواندن بایت‌های فایل با FileInputStream",
            "source": "import java.io.FileInputStream;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-fis-\", \".bin\");\n        try {\n            Files.writeString(file, \"سلام Java\", StandardCharsets.UTF_8);\n            try (FileInputStream input = new FileInputStream(file.toFile())) {\n                int first = input.read();\n                System.out.println(\"بایت اول: \" + first);\n                byte[] buffer = new byte[8];\n                int read = input.read(buffer);\n                System.out.println(\"تعداد خوانده‌شده: \" + read);\n                System.out.println(\"ادامه: \" + new String(buffer, 0, read, StandardCharsets.UTF_8));\n            }\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "خواندن کامل با readAllBytes",
            "source": "import java.io.FileInputStream;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-fis-all-\", \".txt\");\n        try {\n            Files.writeString(file, \"محتوای کامل فایل\", StandardCharsets.UTF_8);\n            try (FileInputStream input = new FileInputStream(file.toFile())) {\n                byte[] all = input.readAllBytes();\n                System.out.println(\"طول: \" + all.length + \" بایت\");\n                System.out.println(new String(all, StandardCharsets.UTF_8));\n            }\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "همیشه FileInputStream را در try-with-resources بگذارید و در فایل‌های بزرگ به‌جای read() تک‌بایتی از بافر یا Streamهای بافرشده استفاده کنید.",
        "num": "59",
        "title": "Java FileInputStream",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-fileoutputstream",
        "summary": "FileOutputStream جریان خروجی بایتی به فایل است. این درس نوشتن بایت، نوشتن آرایهٔ بایت، حالت افزودن (Append) و کپی دادهٔ دودویی را آموزش می‌دهد.",
        "points": [
            "سازنده: new FileOutputStream(file) فایل را ایجاد یا بازنویسی می‌کند؛ new FileOutputStream(file, true) محتوا را به انتهای فایل اضافه می‌کند.",
            "متدها: write(int) یک بایت می‌نویسد، write(byte[]) کل آرایه را می‌نویسد و write(byte[], offset, length) بخشی از آرایه را می‌نویسد.",
            "flush و close: write ممکن است در بافر داخلی بماند؛ flush داده‌ها را به خروجی می‌فرستد و close هم flush و هم منبع را می‌بندد (در try-with-resources خودکار).",
            "کاربرد: نوشتن فایل دودویی، کپی فایل و ترکیب با BufferedOutputStream؛ برای متن از FileWriter/BufferedWriter با UTF-8 استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "FileOutputStream(file)",
                    "بازنویسی/ساخت",
                    "در صورت وجود پاک می‌شود"
                ],
                [
                    "FileOutputStream(file, true)",
                    "افزودن",
                    "Append"
                ],
                [
                    "write(int)",
                    "یک بایت",
                    "فقط ۸ بیت کم‌ارزش"
                ],
                [
                    "write(byte[])",
                    "آرایه بایت",
                    "رایج‌ترین روش"
                ],
                [
                    "BufferedOutputStream",
                    "بافر خروجی",
                    "کارایی بیشتر"
                ]
            ]
        },
        "code": {
            "caption": "نوشتن و افزودن بایت با FileOutputStream",
            "source": "import java.io.FileOutputStream;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-fos-\", \".bin\");\n        try {\n            byte[] data = \"سلام\".getBytes(StandardCharsets.UTF_8);\n            try (FileOutputStream output = new FileOutputStream(file.toFile())) {\n                output.write(data);\n            }\n            try (FileOutputStream append = new FileOutputStream(file.toFile(), true)) {\n                append.write(\" Java\".getBytes(StandardCharsets.UTF_8));\n            }\n            System.out.println(\"حجم نهایی: \" + Files.size(file) + \" بایت\");\n            System.out.println(Files.readString(file, StandardCharsets.UTF_8));\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "کپی فایل با FileInputStream و FileOutputStream",
            "source": "import java.io.FileInputStream;\nimport java.io.FileOutputStream;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path source = Files.createTempFile(\"java-src-\", \".txt\");\n        Path target = Files.createTempFile(\"java-dst-\", \".txt\");\n        try {\n            Files.writeString(source, \"کپی داده با بافر\", StandardCharsets.UTF_8);\n            try (FileInputStream input = new FileInputStream(source.toFile());\n                 FileOutputStream output = new FileOutputStream(target.toFile())) {\n                byte[] buffer = new byte[4];\n                int read;\n                while ((read = input.read(buffer)) != -1) {\n                    output.write(buffer, 0, read);\n                }\n            }\n            System.out.println(\"کپی: \" + Files.readString(target, StandardCharsets.UTF_8));\n        } finally {\n            Files.deleteIfExists(source);\n            Files.deleteIfExists(target);\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای کپی فایل همیشه از بافر (مثلاً ۸ کیلوبایت) استفاده کنید و FileOutputStream را در try-with-resources قرار دهید تا دادهٔ بافر روی دیسک نشست کند.",
        "num": "60",
        "title": "Java FileOutputStream",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-bufferedreader",
        "summary": "BufferedReader متن را خط‌به‌خط و با بافر می‌خواند. این درس ساخت آن روی FileReader یا StringReader، متد readLine و خطوط Stream را همراه با UTF-8 و try-with-resources آموزش می‌دهد.",
        "points": [
            "ساخت: new BufferedReader(new FileReader(file, StandardCharsets.UTF_8)) یا Files.newBufferedReader(path, StandardCharsets.UTF_8)؛ برای ورودی کنسول از InputStreamReader با UTF-8 استفاده کنید.",
            "readLine(): یک خط را بدون کاراکتر پایان خط برمی‌گرداند و در پایان فایل null می‌دهد؛ همیشه در حلقه تا null بخوانید.",
            "lines(): یک Stream<String> از خطوط می‌دهد که می‌توان filter/map/count کرد؛ Stream را در try-with-resources ببندید.",
            "مزیت بافر: خواندن کاراکترها را دسته‌ای می‌کند و نسبت به FileReader خام سریع‌تر است؛ برای متن دودویی از BufferedReader استفاده نکنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "BufferedReader",
                    "خواندن کاراکتری بافرشده",
                    "AutoCloseable"
                ],
                [
                    "readLine()",
                    "یک خط یا null",
                    "حلقه while"
                ],
                [
                    "lines()",
                    "Stream<String>",
                    "پردازش خطوط"
                ],
                [
                    "newBufferedReader",
                    "روش مدرن",
                    "Files.newBufferedReader"
                ],
                [
                    "InputStreamReader",
                    "پل بایت/کاراکتر",
                    "System.in با UTF-8"
                ]
            ]
        },
        "code": {
            "caption": "خواندن خطوط فایل با BufferedReader",
            "source": "import java.io.BufferedReader;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-br-\", \".txt\");\n        try {\n            Files.writeString(file, \"سطر اول\\nسطر دوم\\nسطر سوم\", StandardCharsets.UTF_8);\n            try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {\n                String line;\n                int number = 1;\n                while ((line = reader.readLine()) != null) {\n                    System.out.println(number++ + \": \" + line);\n                }\n            }\n            try (BufferedReader reader = Files.newBufferedReader(file, StandardCharsets.UTF_8)) {\n                long count = reader.lines().filter(line -> line.contains(\"دوم\")).count();\n                System.out.println(\"خطوط شامل «دوم»: \" + count);\n            }\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "BufferedReader روی رشته با StringReader",
            "source": "import java.io.BufferedReader;\nimport java.io.IOException;\nimport java.io.StringReader;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java\\nPython\\nGo\";\n        try (BufferedReader reader = new BufferedReader(new StringReader(text))) {\n            String line;\n            int totalChars = 0;\n            while ((line = reader.readLine()) != null) {\n                System.out.println(\"زبان: \" + line);\n                totalChars += line.length();\n            }\n            System.out.println(\"مجموع کاراکترها: \" + totalChars);\n        } catch (IOException error) {\n            System.out.println(\"خطای خواندن: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "BufferedReader را همیشه در try-with-resources بگذارید و کدگذاری را صریح UTF-8 مشخص کنید؛ برای خواندن فایل‌های بزرگ از readLine در حلقه استفاده کنید نه خواندن کل فایل.",
        "num": "61",
        "title": "Java BufferedReader",
        "group": "File Handling and I/O Streams"
    },
    {
        "id": "java-bufferedwriter",
        "summary": "BufferedWriter متن را با بافر و به‌صورت کاراکتری می‌نویسد و برای نوشتن خطوط زیاد سریع‌تر از FileWriter خام است. این درس write، newLine، flush، حالت افزودن و UTF-8 را آموزش می‌دهد.",
        "points": [
            "ساخت: new BufferedWriter(new FileWriter(file, StandardCharsets.UTF_8)) یا Files.newBufferedWriter(path, charset, options)؛ برای افزودن گزینهٔ APPEND را بدهید.",
            "متدها: write(String) متن را می‌نویسد، newLine() کاراکتر خط جدید مناسب سکو را اضافه می‌کند و flush() بافر را به خروجی می‌فرستد.",
            "بستن: try-with-resources به‌طور خودکار flush و close می‌کند؛ اگر از flush صرف‌نظر کنید ممکن است بخشی از داده‌ها نوشته نشود.",
            "گزینهٔ جایگزین: PrintWriter متدهای println/printf دارد و روی BufferedWriter یا FileWriter ساخته می‌شود؛ برای نوشتن خطوط ساده BufferedWriter صریح‌تر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "BufferedWriter",
                    "نوشتن کاراکتری بافرشده",
                    "AutoCloseable"
                ],
                [
                    "write / newLine",
                    "نوشتن متن و خط جدید",
                    "سریع‌تر از FileWriter"
                ],
                [
                    "newBufferedWriter",
                    "روش مدرن",
                    "با StandardOpenOption.APPEND"
                ],
                [
                    "flush",
                    "فرستادن بافر",
                    "قبل از خواندن فوری لازم است"
                ],
                [
                    "PrintWriter",
                    "println/printf",
                    "راحتی بیشتر"
                ]
            ]
        },
        "code": {
            "caption": "نوشتن متن و افزودن خط با BufferedWriter",
            "source": "import java.io.BufferedWriter;\nimport java.io.IOException;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\nimport java.nio.file.StandardOpenOption;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        Path file = Files.createTempFile(\"java-bw-\", \".txt\");\n        try {\n            try (BufferedWriter writer = Files.newBufferedWriter(file, StandardCharsets.UTF_8)) {\n                writer.write(\"خط اول: BufferedWriter\");\n                writer.newLine();\n                writer.write(\"خط دوم: جاوا\");\n                writer.newLine();\n                writer.flush();\n            }\n            try (BufferedWriter append = Files.newBufferedWriter(file, StandardCharsets.UTF_8,\n                    StandardOpenOption.APPEND)) {\n                append.write(\"خط سوم: افزوده شد\");\n                append.newLine();\n            }\n            System.out.print(Files.readString(file, StandardCharsets.UTF_8));\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "نوشتن خطوط با PrintWriter",
            "source": "import java.io.IOException;\nimport java.io.PrintWriter;\nimport java.io.StringWriter;\nimport java.nio.charset.StandardCharsets;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        StringWriter buffer = new StringWriter();\n        try (PrintWriter writer = new PrintWriter(buffer)) {\n            writer.println(\"ردیف اول\");\n            writer.printf(\"عدد: %d%n\", 42);\n        }\n        System.out.print(buffer.toString());\n\n        Path file = Files.createTempFile(\"java-pw-\", \".txt\");\n        try {\n            try (PrintWriter writer = new PrintWriter(\n                    Files.newBufferedWriter(file, StandardCharsets.UTF_8))) {\n                writer.println(\"مقصد: فایل\");\n            }\n            System.out.println(Files.readString(file, StandardCharsets.UTF_8).strip());\n        } finally {\n            Files.deleteIfExists(file);\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "BufferedWriter را در try-with-resources قرار دهید و در صورت نیاز به خواندن فوری فایل flush کنید؛ برای متن فارسی همیشه UTF-8 را صریح مشخص کنید.",
        "num": "62",
        "title": "Java BufferedWriter",
        "group": "File Handling and I/O Streams"
    }
]
);
