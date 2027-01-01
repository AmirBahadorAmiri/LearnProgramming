(function () {
    const add = javaGroup("57. Java Security");

    add(1848,
        "Java Security Architecture",
        "در این درس «Java Security Architecture» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Security Architecture: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Java Security Architecture: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1848: Java Security Architecture",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1849,
        "Java Cryptography Architecture",
        "در این درس «Java Cryptography Architecture» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Cryptography Architecture: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Java Cryptography Architecture: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1849: Java Cryptography Architecture",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1850,
        "Java Cryptography Extension",
        "در این درس «Java Cryptography Extension» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Cryptography Extension: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Java Cryptography Extension: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1850: Java Cryptography Extension",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1851,
        "Secure Random Numbers",
        "در این درس «Secure Random Numbers» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Secure Random Numbers: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Secure Random Numbers: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SecureRandom random = new SecureRandom();\n        byte[] bytes = new byte[8];\n        random.nextBytes(bytes);\n        System.out.println(bytes.length);\n    }\n}\n// Java lesson 1851: Secure Random Numbers",
        "خروجی نمونه:\n8\nتوضیح: تولید اعداد تصادفی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1852,
        "SecureRandom",
        "در این درس «SecureRandom» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SecureRandom: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "SecureRandom: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        SecureRandom random = new SecureRandom();\n        byte[] bytes = new byte[8];\n        random.nextBytes(bytes);\n        System.out.println(bytes.length);\n    }\n}\n// Java lesson 1852: SecureRandom",
        "خروجی نمونه:\n8\nتوضیح: تولید اعداد تصادفی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1853,
        "Message Digests",
        "در این درس «Message Digests» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Message Digests: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Message Digests: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\n        byte[] hash = digest.digest(\"Java\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(java.util.HexFormat.of().formatHex(hash).substring(0, 8));\n    }\n}\n// Java lesson 1853: Message Digests",
        "خروجی نمونه:\na7b6f7a6\nتوضیح: محاسبه هش SHA-256.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1854,
        "MessageDigest",
        "در این درس «MessageDigest» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["MessageDigest: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "MessageDigest: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\n        byte[] hash = digest.digest(\"Java\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(java.util.HexFormat.of().formatHex(hash).substring(0, 8));\n    }\n}\n// Java lesson 1854: MessageDigest",
        "خروجی نمونه:\na7b6f7a6\nتوضیح: محاسبه هش SHA-256.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1855,
        "Hash Algorithms",
        "در این درس «Hash Algorithms» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Hash Algorithms: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Hash Algorithms: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\n        byte[] hash = digest.digest(\"Java\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(java.util.HexFormat.of().formatHex(hash).substring(0, 8));\n    }\n}\n// Java lesson 1855: Hash Algorithms",
        "خروجی نمونه:\na7b6f7a6\nتوضیح: محاسبه هش SHA-256.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1856,
        "SHA-256",
        "در این درس «SHA-256» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SHA-256: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "SHA-256: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\n        byte[] hash = digest.digest(\"Java\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(java.util.HexFormat.of().formatHex(hash).substring(0, 8));\n    }\n}\n// Java lesson 1856: SHA-256",
        "خروجی نمونه:\na7b6f7a6\nتوضیح: محاسبه هش SHA-256.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1857,
        "SHA-3",
        "در این درس «SHA-3» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SHA-3: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "SHA-3: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\n        byte[] hash = digest.digest(\"Java\".getBytes(StandardCharsets.UTF_8));\n        System.out.println(java.util.HexFormat.of().formatHex(hash).substring(0, 8));\n    }\n}\n// Java lesson 1857: SHA-3",
        "خروجی نمونه:\na7b6f7a6\nتوضیح: محاسبه هش SHA-256.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1858,
        "Digital Signatures",
        "در این درس «Digital Signatures» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Digital Signatures: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Digital Signatures: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyPairGenerator gen = KeyPairGenerator.getInstance(\"RSA\");\n        gen.initialize(2048);\n        KeyPair pair = gen.generateKeyPair();\n        System.out.println(pair.getPublic().getAlgorithm());\n    }\n}\n// Java lesson 1858: Digital Signatures",
        "خروجی نمونه:\nRSA\nتوضیح: تولید جفت کلید RSA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1859,
        "Signature API",
        "در این درس «Signature API» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Signature API: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Signature API: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyPairGenerator gen = KeyPairGenerator.getInstance(\"RSA\");\n        gen.initialize(2048);\n        KeyPair pair = gen.generateKeyPair();\n        System.out.println(pair.getPublic().getAlgorithm());\n    }\n}\n// Java lesson 1859: Signature API",
        "خروجی نمونه:\nRSA\nتوضیح: تولید جفت کلید RSA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1860,
        "Public-Key Cryptography",
        "در این درس «Public-Key Cryptography» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Public-Key Cryptography: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Public-Key Cryptography: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyPairGenerator gen = KeyPairGenerator.getInstance(\"RSA\");\n        gen.initialize(2048);\n        KeyPair pair = gen.generateKeyPair();\n        System.out.println(pair.getPublic().getAlgorithm());\n    }\n}\n// Java lesson 1860: Public-Key Cryptography",
        "خروجی نمونه:\nRSA\nتوضیح: تولید جفت کلید RSA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1861,
        "Private-Key Cryptography",
        "در این درس «Private-Key Cryptography» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Private-Key Cryptography: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Private-Key Cryptography: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyPairGenerator gen = KeyPairGenerator.getInstance(\"RSA\");\n        gen.initialize(2048);\n        KeyPair pair = gen.generateKeyPair();\n        System.out.println(pair.getPublic().getAlgorithm());\n    }\n}\n// Java lesson 1861: Private-Key Cryptography",
        "خروجی نمونه:\nRSA\nتوضیح: تولید جفت کلید RSA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1862,
        "KeyPair",
        "در این درس «KeyPair» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["KeyPair: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "KeyPair: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyPairGenerator gen = KeyPairGenerator.getInstance(\"RSA\");\n        gen.initialize(2048);\n        KeyPair pair = gen.generateKeyPair();\n        System.out.println(pair.getPublic().getAlgorithm());\n    }\n}\n// Java lesson 1862: KeyPair",
        "خروجی نمونه:\nRSA\nتوضیح: تولید جفت کلید RSA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1863,
        "KeyPairGenerator",
        "در این درس «KeyPairGenerator» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["KeyPairGenerator: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "KeyPairGenerator: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyPairGenerator gen = KeyPairGenerator.getInstance(\"RSA\");\n        gen.initialize(2048);\n        KeyPair pair = gen.generateKeyPair();\n        System.out.println(pair.getPublic().getAlgorithm());\n    }\n}\n// Java lesson 1863: KeyPairGenerator",
        "خروجی نمونه:\nRSA\nتوضیح: تولید جفت کلید RSA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1864,
        "SecretKey",
        "در این درس «SecretKey» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SecretKey: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "SecretKey: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyGenerator gen = KeyGenerator.getInstance(\"AES\");\n        gen.init(128);\n        SecretKey key = gen.generateKey();\n        Cipher cipher = Cipher.getInstance(\"AES/ECB/PKCS5Padding\");\n        cipher.init(Cipher.ENCRYPT_MODE, key);\n        byte[] encrypted = cipher.doFinal(\"Java\".getBytes());\n        System.out.println(encrypted.length > 0);\n    }\n}\n// Java lesson 1864: SecretKey",
        "خروجی نمونه:\ntrue\nتوضیح: رمزنگاری AES.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1865,
        "SecretKeySpec",
        "در این درس «SecretKeySpec» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SecretKeySpec: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "SecretKeySpec: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyGenerator gen = KeyGenerator.getInstance(\"AES\");\n        gen.init(128);\n        SecretKey key = gen.generateKey();\n        Cipher cipher = Cipher.getInstance(\"AES/ECB/PKCS5Padding\");\n        cipher.init(Cipher.ENCRYPT_MODE, key);\n        byte[] encrypted = cipher.doFinal(\"Java\".getBytes());\n        System.out.println(encrypted.length > 0);\n    }\n}\n// Java lesson 1865: SecretKeySpec",
        "خروجی نمونه:\ntrue\nتوضیح: رمزنگاری AES.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1866,
        "Cipher API",
        "در این درس «Cipher API» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Cipher API: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Cipher API: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyGenerator gen = KeyGenerator.getInstance(\"AES\");\n        gen.init(128);\n        SecretKey key = gen.generateKey();\n        Cipher cipher = Cipher.getInstance(\"AES/ECB/PKCS5Padding\");\n        cipher.init(Cipher.ENCRYPT_MODE, key);\n        byte[] encrypted = cipher.doFinal(\"Java\".getBytes());\n        System.out.println(encrypted.length > 0);\n    }\n}\n// Java lesson 1866: Cipher API",
        "خروجی نمونه:\ntrue\nتوضیح: رمزنگاری AES.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1867,
        "Encryption and Decryption",
        "در این درس «Encryption and Decryption» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Encryption and Decryption: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Encryption and Decryption: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyGenerator gen = KeyGenerator.getInstance(\"AES\");\n        gen.init(128);\n        SecretKey key = gen.generateKey();\n        Cipher cipher = Cipher.getInstance(\"AES/ECB/PKCS5Padding\");\n        cipher.init(Cipher.ENCRYPT_MODE, key);\n        byte[] encrypted = cipher.doFinal(\"Java\".getBytes());\n        System.out.println(encrypted.length > 0);\n    }\n}\n// Java lesson 1867: Encryption and Decryption",
        "خروجی نمونه:\ntrue\nتوضیح: رمزنگاری AES.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1868,
        "AES",
        "در این درس «AES» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["AES: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "AES: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        KeyGenerator gen = KeyGenerator.getInstance(\"AES\");\n        gen.init(128);\n        SecretKey key = gen.generateKey();\n        Cipher cipher = Cipher.getInstance(\"AES/ECB/PKCS5Padding\");\n        cipher.init(Cipher.ENCRYPT_MODE, key);\n        byte[] encrypted = cipher.doFinal(\"Java\".getBytes());\n        System.out.println(encrypted.length > 0);\n    }\n}\n// Java lesson 1868: AES",
        "خروجی نمونه:\ntrue\nتوضیح: رمزنگاری AES.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1869,
        "RSA",
        "در این درس «RSA» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["RSA: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "RSA: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"RSA برای رمزنگاری کلید عمومی و امضای دیجیتال استفاده می‌شود.\");\n    }\n}\n// Java lesson 1869: RSA",
        "خروجی نمونه:\nRSA برای رمزنگاری کلید عمومی و امضای دیجیتال استفاده می‌شود.\nتوضیح: الگوریتم RSA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1870,
        "KeyStore",
        "در این درس «KeyStore» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["KeyStore: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "KeyStore: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1870: KeyStore",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1871,
        "TrustStore",
        "در این درس «TrustStore» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["TrustStore: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "TrustStore: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1871: TrustStore",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1872,
        "Certificates",
        "در این درس «Certificates» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Certificates: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Certificates: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1872: Certificates",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1873,
        "X.509 Certificates",
        "در این درس «X.509 Certificates» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["X.509 Certificates: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "X.509 Certificates: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1873: X.509 Certificates",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1874,
        "Certificate Validation",
        "در این درس «Certificate Validation» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Certificate Validation: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Certificate Validation: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        MessageDigest digest = MessageDigest.getInstance(\"SHA-256\");\n        System.out.println(digest.getAlgorithm());\n    }\n}\n// Java lesson 1874: Certificate Validation",
        "خروجی نمونه:\nSHA-256\nتوضیح: نمونه‌ای از امنیت Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1875,
        "TLS",
        "در این درس «TLS» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["TLS: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "TLS: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SSLContext context = SSLContext.getDefault();\n        System.out.println(context.getProtocol());\n    }\n}\n// Java lesson 1875: TLS",
        "خروجی نمونه:\nTLSv1.3\nتوضیح: راه‌اندازی TLS با SSLContext.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1876,
        "SSLContext",
        "در این درس «SSLContext» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["SSLContext: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "SSLContext: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SSLContext context = SSLContext.getDefault();\n        System.out.println(context.getProtocol());\n    }\n}\n// Java lesson 1876: SSLContext",
        "خروجی نمونه:\nTLSv1.3\nتوضیح: راه‌اندازی TLS با SSLContext.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1877,
        "Secure Socket Communication",
        "در این درس «Secure Socket Communication» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Secure Socket Communication: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Secure Socket Communication: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SSLContext context = SSLContext.getDefault();\n        System.out.println(context.getProtocol());\n    }\n}\n// Java lesson 1877: Secure Socket Communication",
        "خروجی نمونه:\nTLSv1.3\nتوضیح: راه‌اندازی TLS با SSLContext.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1878,
        "Secure Coding",
        "در این درس «Secure Coding» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Secure Coding: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Secure Coding: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1878: Secure Coding",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1879,
        "Input Validation",
        "در این درس «Input Validation» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Input Validation: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Input Validation: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1879: Input Validation",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1880,
        "Password Hashing",
        "در این درس «Password Hashing» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Password Hashing: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Password Hashing: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"رمز عبور را با الگوریتم کند مانند bcrypt/Argon2 و salt ذخیره کنید.\");\n    }\n}\n// Java lesson 1880: Password Hashing",
        "خروجی نمونه:\nرمز عبور را با الگوریتم کند مانند bcrypt/Argon2 و salt ذخیره کنید.\nتوضیح: هش امن رمز عبور.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1881,
        "Secure Password Storage",
        "در این درس «Secure Password Storage» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Secure Password Storage: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Secure Password Storage: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"رمز عبور را با الگوریتم کند مانند bcrypt/Argon2 و salt ذخیره کنید.\");\n    }\n}\n// Java lesson 1881: Secure Password Storage",
        "خروجی نمونه:\nرمز عبور را با الگوریتم کند مانند bcrypt/Argon2 و salt ذخیره کنید.\nتوضیح: هش امن رمز عبور.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1882,
        "Randomness and Entropy",
        "در این درس «Randomness and Entropy» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Randomness and Entropy: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Randomness and Entropy: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1882: Randomness and Entropy",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1883,
        "Serialization Security",
        "در این درس «Serialization Security» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Serialization Security: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Serialization Security: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"فیلتر کردن کلاس‌ها هنگام deserialization خطر اجرای کد را کاهش می‌دهد.\");\n    }\n}\n// Java lesson 1883: Serialization Security",
        "خروجی نمونه:\nفیلتر کردن کلاس‌ها هنگام deserialization خطر اجرای کد را کاهش می‌دهد.\nتوضیح: امنیت deserialization و وابستگی‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1884,
        "Deserialization Risks",
        "در این درس «Deserialization Risks» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Deserialization Risks: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Deserialization Risks: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"فیلتر کردن کلاس‌ها هنگام deserialization خطر اجرای کد را کاهش می‌دهد.\");\n    }\n}\n// Java lesson 1884: Deserialization Risks",
        "خروجی نمونه:\nفیلتر کردن کلاس‌ها هنگام deserialization خطر اجرای کد را کاهش می‌دهد.\nتوضیح: امنیت deserialization و وابستگی‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1885,
        "Dependency Security",
        "در این درس «Dependency Security» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Dependency Security: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Dependency Security: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"فیلتر کردن کلاس‌ها هنگام deserialization خطر اجرای کد را کاهش می‌دهد.\");\n    }\n}\n// Java lesson 1885: Dependency Security",
        "خروجی نمونه:\nفیلتر کردن کلاس‌ها هنگام deserialization خطر اجرای کد را کاهش می‌دهد.\nتوضیح: امنیت deserialization و وابستگی‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1886,
        "Java Security Best Practices",
        "در این درس «Java Security Best Practices» را بررسی می‌کنیم. در ادامه امنیت Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Security Best Practices: شناخت مفاهیم بنیادی امنیت Java و تفاوت آن با مفاهیم نزدیک.", "Java Security Best Practices: الگوهای درست استفاده از امنیت Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین امنیت Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.security.*;\nimport javax.crypto.*;\nimport javax.crypto.spec.*;\nimport java.util.*;\nimport java.security.cert.*;\nimport javax.net.ssl.*;\nimport java.nio.charset.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"ali@example.com\";\n        boolean valid = input.matches(\"[\\\\w.]+@[\\\\w.]+\\\\.[a-z]{2,}\");\n        System.out.println(valid);\n    }\n}\n// Java lesson 1886: Java Security Best Practices",
        "خروجی نمونه:\ntrue\nتوضیح: اعتبارسنجی ورودی و کدنویسی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار امنیت Java را با ورودی‌های مختلف بسنجید.",
        "java");

})();
