(function () {
    const add = javaGroup("39. Java Optional API");

    add(1234,
        "Optional Class",
        "در این درس «Optional Class» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional Class: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional Class: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> value = Optional.of(\"Java\");\n        System.out.println(value.orElse(\"خالی\"));\n    }\n}\n// Java lesson 1234: Optional Class",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Optional API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1235,
        "Optional Creation",
        "در این درس «Optional Creation» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional Creation: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional Creation: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> value = Optional.of(\"Java\");\n        System.out.println(value.orElse(\"خالی\"));\n    }\n}\n// Java lesson 1235: Optional Creation",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Optional API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1236,
        "Optional.empty()",
        "در این درس «Optional.empty()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional.empty(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional.empty(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> empty = Optional.empty();\n        System.out.println(empty.isPresent());\n    }\n}\n// Java lesson 1236: Optional.empty()",
        "خروجی نمونه:\nfalse\nتوضیح: Optional خالی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1237,
        "Optional.of()",
        "در این درس «Optional.of()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional.of(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional.of(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> value = Optional.of(\"Java\");\n        System.out.println(value.get());\n    }\n}\n// Java lesson 1237: Optional.of()",
        "خروجی نمونه:\nJava\nتوضیح: ساخت Optional از مقدار غیرnull.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1238,
        "Optional.ofNullable()",
        "در این درس «Optional.ofNullable()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional.ofNullable(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional.ofNullable(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> value = Optional.ofNullable(null);\n        System.out.println(value.orElse(\"پیش‌فرض\"));\n    }\n}\n// Java lesson 1238: Optional.ofNullable()",
        "خروجی نمونه:\nپیش‌فرض\nتوضیح: ساخت Optional از مقدار بالقوه null.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1239,
        "isPresent()",
        "در این درس «isPresent()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["isPresent(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "isPresent(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.of(\"Java\").isPresent());\n    }\n}\n// Java lesson 1239: isPresent()",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی وجود مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1240,
        "isEmpty()",
        "در این درس «isEmpty()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["isEmpty(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "isEmpty(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.empty().isEmpty());\n    }\n}\n// Java lesson 1240: isEmpty()",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی خالی بودن Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1241,
        "get()",
        "در این درس «get()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["get(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "get(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.of(\"Java\").get());\n    }\n}\n// Java lesson 1241: get()",
        "خروجی نمونه:\nJava\nتوضیح: خواندن مقدار Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1242,
        "orElse()",
        "در این درس «orElse()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["orElse(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "orElse(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.empty().orElse(\"پیش‌فرض\"));\n    }\n}\n// Java lesson 1242: orElse()",
        "خروجی نمونه:\nپیش‌فرض\nتوضیح: مقدار جایگزین با orElse.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1243,
        "orElseGet()",
        "در این درس «orElseGet()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["orElseGet(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "orElseGet(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.empty().orElseGet(() -> \"تولید پیش‌فرض\"));\n    }\n}\n// Java lesson 1243: orElseGet()",
        "خروجی نمونه:\nتولید پیش‌فرض\nتوضیح: مقدار پیش‌فرض تنبل با orElseGet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1244,
        "orElseThrow()",
        "در این درس «orElseThrow()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["orElseThrow(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "orElseThrow(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            Optional.empty().orElseThrow(() -> new IllegalStateException(\"خالی\"));\n        } catch (IllegalStateException e) {\n            System.out.println(e.getMessage());\n        }\n    }\n}\n// Java lesson 1244: orElseThrow()",
        "خروجی نمونه:\nخالی\nتوضیح: پرتاب استثنا در نبود مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1245,
        "ifPresent()",
        "در این درس «ifPresent()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ifPresent(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "ifPresent(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional.of(\"Java\").ifPresent(System.out::println);\n    }\n}\n// Java lesson 1245: ifPresent()",
        "خروجی نمونه:\nJava\nتوضیح: اجرا در صورت وجود مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1246,
        "ifPresentOrElse()",
        "در این درس «ifPresentOrElse()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ifPresentOrElse(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "ifPresentOrElse(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional.empty().ifPresentOrElse(v -> System.out.println(v), () -> System.out.println(\"خالی\"));\n    }\n}\n// Java lesson 1246: ifPresentOrElse()",
        "خروجی نمونه:\nخالی\nتوضیح: اجرای دو شاخه با ifPresentOrElse.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1247,
        "map()",
        "در این درس «map()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["map(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "map(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.of(\"Java\").map(String::toUpperCase));\n    }\n}\n// Java lesson 1247: map()",
        "خروجی نمونه:\nOptional[JAVA]\nتوضیح: نگاشت مقدار Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1248,
        "flatMap()",
        "در این درس «flatMap()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["flatMap(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "flatMap(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.of(\"Java\").flatMap(s -> Optional.of(s.length())));\n    }\n}\n// Java lesson 1248: flatMap()",
        "خروجی نمونه:\nOptional[4]\nتوضیح: ترکیب Optional با flatMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1249,
        "filter()",
        "در این درس «filter()» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["filter(): شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "filter(): الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.of(5).filter(x -> x > 3));\n    }\n}\n// Java lesson 1249: filter()",
        "خروجی نمونه:\nOptional[5]\nتوضیح: فیلتر مقدار Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1250,
        "Optional Chaining",
        "در این درس «Optional Chaining» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional Chaining: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional Chaining: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.of(\" Java \").map(String::trim).filter(s -> !s.isEmpty()).map(String::toLowerCase));\n    }\n}\n// Java lesson 1250: Optional Chaining",
        "خروجی نمونه:\nOptional[java]\nتوضیح: زنجیره عملیات روی Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1251,
        "Optional with Streams",
        "در این درس «Optional with Streams» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional with Streams: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional with Streams: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3).filter(x -> x > 1).findFirst().flatMap(x -> Optional.of(x * 10)));\n    }\n}\n// Java lesson 1251: Optional with Streams",
        "خروجی نمونه:\nOptional[20]\nتوضیح: استفاده از Optional در Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1252,
        "OptionalInt",
        "در این درس «OptionalInt» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["OptionalInt: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "OptionalInt: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(OptionalInt.of(5).getAsInt());\n    }\n}\n// Java lesson 1252: OptionalInt",
        "خروجی نمونه:\n5\nتوضیح: Optional ویژه int.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1253,
        "OptionalLong",
        "در این درس «OptionalLong» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["OptionalLong: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "OptionalLong: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(OptionalLong.of(5L).getAsLong());\n    }\n}\n// Java lesson 1253: OptionalLong",
        "خروجی نمونه:\n5\nتوضیح: Optional ویژه long.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1254,
        "OptionalDouble",
        "در این درس «OptionalDouble» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["OptionalDouble: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "OptionalDouble: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(OptionalDouble.of(2.5).getAsDouble());\n    }\n}\n// Java lesson 1254: OptionalDouble",
        "خروجی نمونه:\n2.5\nتوضیح: Optional ویژه double.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1255,
        "Optional vs null",
        "در این درس «Optional vs null» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional vs null: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional vs null: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Optional<String> name = Optional.ofNullable(null);\n        System.out.println(name.orElse(\"ناشناس\"));\n    }\n}\n// Java lesson 1255: Optional vs null",
        "خروجی نمونه:\nناشناس\nتوضیح: جایگزین null با Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1256,
        "Optional Best Practices",
        "در این درس «Optional Best Practices» را بررسی می‌کنیم. در ادامه Optional API را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Optional Best Practices: شناخت مفاهیم بنیادی Optional API و تفاوت آن با مفاهیم نزدیک.", "Optional Best Practices: الگوهای درست استفاده از Optional API و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Optional API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Optional.ofNullable(\"Java\").map(String::length).orElse(0));\n    }\n}\n// Java lesson 1256: Optional Best Practices",
        "خروجی نمونه:\n4\nتوضیح: استفاده صحیح از Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Optional API را با ورودی‌های مختلف بسنجید.",
        "java");

})();
