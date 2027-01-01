(function () {
    const add = javaGroup("45. Java I/O Streams");

    add(1408,
        "Java I/O",
        "در این درس «Java I/O» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java I/O: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Java I/O: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"Java\".getBytes());\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1408: Java I/O",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از I/O Streams.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1409,
        "Input and Output Streams",
        "در این درس «Input and Output Streams» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Input and Output Streams: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Input and Output Streams: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"Java\".getBytes());\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1409: Input and Output Streams",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از I/O Streams.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1410,
        "Byte Streams",
        "در این درس «Byte Streams» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Byte Streams: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Byte Streams: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"جریان بایتی برای داده خام و جریان کاراکتری برای متن است.\");\n    }\n}\n// Java lesson 1410: Byte Streams",
        "خروجی نمونه:\nجریان بایتی برای داده خام و جریان کاراکتری برای متن است.\nتوضیح: تفاوت جریان‌های بایتی و کاراکتری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1411,
        "Character Streams",
        "در این درس «Character Streams» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Character Streams: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Character Streams: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"جریان بایتی برای داده خام و جریان کاراکتری برای متن است.\");\n    }\n}\n// Java lesson 1411: Character Streams",
        "خروجی نمونه:\nجریان بایتی برای داده خام و جریان کاراکتری برای متن است.\nتوضیح: تفاوت جریان‌های بایتی و کاراکتری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1412,
        "InputStream",
        "در این درس «InputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["InputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "InputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"Java\".getBytes());\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1412: InputStream",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از I/O Streams.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1413,
        "OutputStream",
        "در این درس «OutputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["OutputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "OutputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"Java\".getBytes());\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1413: OutputStream",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از I/O Streams.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1414,
        "Reader",
        "در این درس «Reader» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Reader: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Reader: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"Java\".getBytes());\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1414: Reader",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از I/O Streams.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1415,
        "Writer",
        "در این درس «Writer» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Writer: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Writer: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"Java\".getBytes());\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1415: Writer",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از I/O Streams.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1416,
        "FileInputStream",
        "در این درس «FileInputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["FileInputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "FileInputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"io\", \".txt\");\n        Files.writeString(file, \"Java\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1416: FileInputStream",
        "خروجی نمونه:\nJava\nتوضیح: کار با جریان‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1417,
        "FileOutputStream",
        "در این درس «FileOutputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["FileOutputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "FileOutputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"io\", \".txt\");\n        Files.writeString(file, \"Java\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1417: FileOutputStream",
        "خروجی نمونه:\nJava\nتوضیح: کار با جریان‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1418,
        "FileReader",
        "در این درس «FileReader» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["FileReader: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "FileReader: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"io\", \".txt\");\n        Files.writeString(file, \"Java\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1418: FileReader",
        "خروجی نمونه:\nJava\nتوضیح: کار با جریان‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1419,
        "FileWriter",
        "در این درس «FileWriter» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["FileWriter: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "FileWriter: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Path file = Files.createTempFile(\"io\", \".txt\");\n        Files.writeString(file, \"Java\");\n        System.out.println(Files.readString(file));\n        Files.deleteIfExists(file);\n    }\n}\n// Java lesson 1419: FileWriter",
        "خروجی نمونه:\nJava\nتوضیح: کار با جریان‌های فایل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1420,
        "BufferedInputStream",
        "در این درس «BufferedInputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["BufferedInputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "BufferedInputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream out = new ByteArrayOutputStream();\n        BufferedOutputStream buffered = new BufferedOutputStream(out);\n        buffered.write(\"Java\".getBytes());\n        buffered.flush();\n        System.out.println(out.toString());\n    }\n}\n// Java lesson 1420: BufferedInputStream",
        "خروجی نمونه:\nJava\nتوضیح: بافر کردن جریان بایتی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1421,
        "BufferedOutputStream",
        "در این درس «BufferedOutputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["BufferedOutputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "BufferedOutputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream out = new ByteArrayOutputStream();\n        BufferedOutputStream buffered = new BufferedOutputStream(out);\n        buffered.write(\"Java\".getBytes());\n        buffered.flush();\n        System.out.println(out.toString());\n    }\n}\n// Java lesson 1421: BufferedOutputStream",
        "خروجی نمونه:\nJava\nتوضیح: بافر کردن جریان بایتی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1422,
        "BufferedReader",
        "در این درس «BufferedReader» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["BufferedReader: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "BufferedReader: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BufferedReader reader = new BufferedReader(new StringReader(\"خط اول\\nخط دوم\"));\n        String line;\n        while ((line = reader.readLine()) != null) System.out.println(line);\n    }\n}\n// Java lesson 1422: BufferedReader",
        "خروجی نمونه:\nخط اول\nخط دوم\nتوضیح: خواندن خط‌به‌خط با BufferedReader.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1423,
        "BufferedWriter",
        "در این درس «BufferedWriter» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["BufferedWriter: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "BufferedWriter: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        StringWriter writer = new StringWriter();\n        BufferedWriter bw = new BufferedWriter(writer);\n        bw.write(\"سلام\");\n        System.out.println(writer);\n    }\n}\n// Java lesson 1423: BufferedWriter",
        "خروجی نمونه:\nسلام\nتوضیح: نوشتن بافر‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1424,
        "InputStreamReader",
        "در این درس «InputStreamReader» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["InputStreamReader: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "InputStreamReader: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"سلام\".getBytes(StandardCharsets.UTF_8));\n        InputStreamReader reader = new InputStreamReader(in, StandardCharsets.UTF_8);\n        System.out.println((char) reader.read());\n    }\n}\n// Java lesson 1424: InputStreamReader",
        "خروجی نمونه:\nس\nتوضیح: تبدیل بایت به کاراکتر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1425,
        "OutputStreamWriter",
        "در این درس «OutputStreamWriter» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["OutputStreamWriter: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "OutputStreamWriter: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayInputStream in = new ByteArrayInputStream(\"سلام\".getBytes(StandardCharsets.UTF_8));\n        InputStreamReader reader = new InputStreamReader(in, StandardCharsets.UTF_8);\n        System.out.println((char) reader.read());\n    }\n}\n// Java lesson 1425: OutputStreamWriter",
        "خروجی نمونه:\nس\nتوضیح: تبدیل بایت به کاراکتر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1426,
        "PrintStream",
        "در این درس «PrintStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["PrintStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "PrintStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PrintStream ps = System.out;\n        ps.println(\"چاپ با PrintStream\");\n    }\n}\n// Java lesson 1426: PrintStream",
        "خروجی نمونه:\nچاپ با PrintStream\nتوضیح: چاپ با PrintStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1427,
        "PrintWriter",
        "در این درس «PrintWriter» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["PrintWriter: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "PrintWriter: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        StringWriter sw = new StringWriter();\n        PrintWriter pw = new PrintWriter(sw);\n        pw.println(\"Java 27\");\n        System.out.println(sw.toString().trim());\n    }\n}\n// Java lesson 1427: PrintWriter",
        "خروجی نمونه:\nJava 27\nتوضیح: چاپ قالب‌بندی‌شده در جریان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1428,
        "ByteArrayInputStream",
        "در این درس «ByteArrayInputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ByteArrayInputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "ByteArrayInputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream out = new ByteArrayOutputStream();\n        out.write(\"Java\".getBytes());\n        System.out.println(out.toString());\n    }\n}\n// Java lesson 1428: ByteArrayInputStream",
        "خروجی نمونه:\nJava\nتوضیح: جریان ورودی/خروجی در حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1429,
        "ByteArrayOutputStream",
        "در این درس «ByteArrayOutputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ByteArrayOutputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "ByteArrayOutputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream out = new ByteArrayOutputStream();\n        out.write(\"Java\".getBytes());\n        System.out.println(out.toString());\n    }\n}\n// Java lesson 1429: ByteArrayOutputStream",
        "خروجی نمونه:\nJava\nتوضیح: جریان ورودی/خروجی در حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1430,
        "StringReader",
        "در این درس «StringReader» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["StringReader: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "StringReader: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        StringReader reader = new StringReader(\"سلام\");\n        System.out.println((char) reader.read());\n    }\n}\n// Java lesson 1430: StringReader",
        "خروجی نمونه:\nس\nتوضیح: خواندن از رشته.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1431,
        "StringWriter",
        "در این درس «StringWriter» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["StringWriter: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "StringWriter: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        StringReader reader = new StringReader(\"سلام\");\n        System.out.println((char) reader.read());\n    }\n}\n// Java lesson 1431: StringWriter",
        "خروجی نمونه:\nس\nتوضیح: خواندن از رشته.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1432,
        "PipedInputStream",
        "در این درس «PipedInputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["PipedInputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "PipedInputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        PipedOutputStream out = new PipedOutputStream();\n        PipedInputStream in = new PipedInputStream(out);\n        out.write(\"Java\".getBytes());\n        out.close();\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1432: PipedInputStream",
        "خروجی نمونه:\nJava\nتوضیح: ارتباط جریان‌های لوله‌ای.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1433,
        "PipedOutputStream",
        "در این درس «PipedOutputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["PipedOutputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "PipedOutputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        PipedOutputStream out = new PipedOutputStream();\n        PipedInputStream in = new PipedInputStream(out);\n        out.write(\"Java\".getBytes());\n        out.close();\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1433: PipedOutputStream",
        "خروجی نمونه:\nJava\nتوضیح: ارتباط جریان‌های لوله‌ای.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1434,
        "SequenceInputStream",
        "در این درس «SequenceInputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SequenceInputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "SequenceInputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SequenceInputStream in = new SequenceInputStream(new ByteArrayInputStream(\"A\".getBytes()), new ByteArrayInputStream(\"B\".getBytes()));\n        System.out.println(new String(in.readAllBytes()));\n    }\n}\n// Java lesson 1434: SequenceInputStream",
        "خروجی نمونه:\nAB\nتوضیح: ترکیب چند جریان ورودی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1435,
        "DataInputStream",
        "در این درس «DataInputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["DataInputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "DataInputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        DataOutputStream out = new DataOutputStream(bytes);\n        out.writeInt(42);\n        out.writeUTF(\"Java\");\n        DataInputStream in = new DataInputStream(new ByteArrayInputStream(bytes.toByteArray()));\n        System.out.println(in.readInt() + \" \" + in.readUTF());\n    }\n}\n// Java lesson 1435: DataInputStream",
        "خروجی نمونه:\n42 Java\nتوضیح: خواندن و نوشتن داده‌های primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1436,
        "DataOutputStream",
        "در این درس «DataOutputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["DataOutputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "DataOutputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        DataOutputStream out = new DataOutputStream(bytes);\n        out.writeInt(42);\n        out.writeUTF(\"Java\");\n        DataInputStream in = new DataInputStream(new ByteArrayInputStream(bytes.toByteArray()));\n        System.out.println(in.readInt() + \" \" + in.readUTF());\n    }\n}\n// Java lesson 1436: DataOutputStream",
        "خروجی نمونه:\n42 Java\nتوضیح: خواندن و نوشتن داده‌های primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1437,
        "ObjectInputStream",
        "در این درس «ObjectInputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ObjectInputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "ObjectInputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1437: ObjectInputStream",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1438,
        "ObjectOutputStream",
        "در این درس «ObjectOutputStream» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ObjectOutputStream: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "ObjectOutputStream: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1438: ObjectOutputStream",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1439,
        "Serialization",
        "در این درس «Serialization» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Serialization: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Serialization: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1439: Serialization",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1440,
        "Deserialization",
        "در این درس «Deserialization» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Deserialization: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Deserialization: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1440: Deserialization",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1441,
        "Serializable Interface",
        "در این درس «Serializable Interface» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Serializable Interface: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Serializable Interface: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1441: Serializable Interface",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1442,
        "serialVersionUID",
        "در این درس «serialVersionUID» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["serialVersionUID: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "serialVersionUID: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1442: serialVersionUID",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1443,
        "transient Fields",
        "در این درس «transient Fields» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["transient Fields: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "transient Fields: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1443: transient Fields",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1444,
        "Externalizable Interface",
        "در این درس «Externalizable Interface» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Externalizable Interface: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Externalizable Interface: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ByteArrayOutputStream bytes = new ByteArrayOutputStream();\n        try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {\n            out.writeObject(\"Java\");\n        }\n        try (ObjectInputStream in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {\n            System.out.println(in.readObject());\n        }\n    }\n}\n// Java lesson 1444: Externalizable Interface",
        "خروجی نمونه:\nJava\nتوضیح: سریال‌سازی و بازگردانی شیء.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1445,
        "Stream Chaining",
        "در این درس «Stream Chaining» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Stream Chaining: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Stream Chaining: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        StringReader source = new StringReader(\"Java\");\n        BufferedReader reader = new BufferedReader(source);\n        System.out.println(reader.readLine());\n    }\n}\n// Java lesson 1445: Stream Chaining",
        "خروجی نمونه:\nJava\nتوضیح: زنجیره‌سازی جریان‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1446,
        "Stream Buffering",
        "در این درس «Stream Buffering» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Stream Buffering: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Stream Buffering: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (BufferedReader reader = new BufferedReader(new StringReader(\"Java\"))) {\n            System.out.println(reader.readLine());\n        }\n    }\n}\n// Java lesson 1446: Stream Buffering",
        "خروجی نمونه:\nJava\nتوضیح: بستن خودکار جریان‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1447,
        "Stream Closing",
        "در این درس «Stream Closing» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Stream Closing: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "Stream Closing: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (BufferedReader reader = new BufferedReader(new StringReader(\"Java\"))) {\n            System.out.println(reader.readLine());\n        }\n    }\n}\n// Java lesson 1447: Stream Closing",
        "خروجی نمونه:\nJava\nتوضیح: بستن خودکار جریان‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1448,
        "I/O Best Practices",
        "در این درس «I/O Best Practices» را بررسی می‌کنیم. در ادامه جریان‌های I/O را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["I/O Best Practices: شناخت مفاهیم بنیادی جریان‌های I/O و تفاوت آن با مفاهیم نزدیک.", "I/O Best Practices: الگوهای درست استفاده از جریان‌های I/O و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین جریان‌های I/O با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.io.*;\nimport java.util.*;\nimport java.nio.*;\nimport java.nio.file.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (BufferedReader reader = new BufferedReader(new StringReader(\"Java\"))) {\n            System.out.println(reader.readLine());\n        }\n    }\n}\n// Java lesson 1448: I/O Best Practices",
        "خروجی نمونه:\nJava\nتوضیح: بستن خودکار جریان‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار جریان‌های I/O را با ورودی‌های مختلف بسنجید.",
        "java");

})();
