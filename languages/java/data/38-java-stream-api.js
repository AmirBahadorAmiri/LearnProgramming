(function () {
    const add = javaGroup("38. Java Stream API");

    add(1166,
        "Java Stream API",
        "در این درس «Java Stream API» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Stream API: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Stream API: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().map(x -> x * 2).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1166: Java Stream API",
        "خروجی نمونه:\n[2, 4, 6, 8, 10]\nتوضیح: نمونه‌ای از Stream API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1167,
        "Stream Fundamentals",
        "در این درس «Stream Fundamentals» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream Fundamentals: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream Fundamentals: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().count());\n    }\n}\n// Java lesson 1167: Stream Fundamentals",
        "خروجی نمونه:\n5\nتوضیح: ساخت Stream از مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1168,
        "Stream Creation",
        "در این درس «Stream Creation» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream Creation: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream Creation: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().count());\n    }\n}\n// Java lesson 1168: Stream Creation",
        "خروجی نمونه:\n5\nتوضیح: ساخت Stream از مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1169,
        "Collection Streams",
        "در این درس «Collection Streams» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Streams: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Streams: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().count());\n    }\n}\n// Java lesson 1169: Collection Streams",
        "خروجی نمونه:\n5\nتوضیح: ساخت Stream از مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1170,
        "Stream.of()",
        "در این درس «Stream.of()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream.of(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream.of(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"a\", \"b\").count());\n    }\n}\n// Java lesson 1170: Stream.of()",
        "خروجی نمونه:\n2\nتوضیح: ساخت Stream با Stream.of.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1171,
        "Arrays.stream()",
        "در این درس «Arrays.stream()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.stream(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.stream(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Arrays.stream(new int[]{1, 2, 3}).sum());\n    }\n}\n// Java lesson 1171: Arrays.stream()",
        "خروجی نمونه:\n6\nتوضیح: ساخت Stream از آرایه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1172,
        "Stream.generate()",
        "در این درس «Stream.generate()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream.generate(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream.generate(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.generate(() -> \"x\").limit(3).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1172: Stream.generate()",
        "خروجی نمونه:\n[x, x, x]\nتوضیح: تولید نامتناهی با generate و limit.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1173,
        "Stream.iterate()",
        "در این درس «Stream.iterate()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream.iterate(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream.iterate(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.iterate(1, x -> x * 2).limit(4).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1173: Stream.iterate()",
        "خروجی نمونه:\n[1, 2, 4, 8]\nتوضیح: تولید تکراری با iterate.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1174,
        "Empty Streams",
        "در این درس «Empty Streams» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Empty Streams: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Empty Streams: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.empty().count());\n    }\n}\n// Java lesson 1174: Empty Streams",
        "خروجی نمونه:\n0\nتوضیح: جریان خالی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1175,
        "Infinite Streams",
        "در این درس «Infinite Streams» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Infinite Streams: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Infinite Streams: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.iterate(0, x -> x + 1).limit(3).count());\n    }\n}\n// Java lesson 1175: Infinite Streams",
        "خروجی نمونه:\n3\nتوضیح: جریان نامتناهی محدودشده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1176,
        "Intermediate Operations",
        "در این درس «Intermediate Operations» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Intermediate Operations: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Intermediate Operations: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().map(x -> x * 2).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1176: Intermediate Operations",
        "خروجی نمونه:\n[2, 4, 6, 8, 10]\nتوضیح: نمونه‌ای از Stream API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1177,
        "filter()",
        "در این درس «filter()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["filter(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "filter(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x % 2 == 0).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1177: filter()",
        "خروجی نمونه:\n[2, 4]\nتوضیح: فیلتر عناصر Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1178,
        "map()",
        "در این درس «map()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["map(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "map(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().map(x -> x * 2).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1178: map()",
        "خروجی نمونه:\n[2, 4, 6, 8, 10]\nتوضیح: نگاشت عناصر Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1179,
        "flatMap()",
        "در این درس «flatMap()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["flatMap(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "flatMap(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(List.of(1, 2), List.of(3)).flatMap(List::stream).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1179: flatMap()",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: مسطح‌سازی Streamها با flatMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1180,
        "mapToInt()",
        "در این درس «mapToInt()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["mapToInt(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "mapToInt(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"a\", \"bb\").mapToInt(String::length).sum());\n    }\n}\n// Java lesson 1180: mapToInt()",
        "خروجی نمونه:\n3\nتوضیح: تبدیل به IntStream با mapToInt.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1181,
        "mapToLong()",
        "در این درس «mapToLong()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["mapToLong(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "mapToLong(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2).mapToLong(Long::valueOf).sum());\n    }\n}\n// Java lesson 1181: mapToLong()",
        "خروجی نمونه:\n3\nتوضیح: تبدیل به LongStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1182,
        "mapToDouble()",
        "در این درس «mapToDouble()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["mapToDouble(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "mapToDouble(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2).mapToDouble(Double::valueOf).average().orElse(0));\n    }\n}\n// Java lesson 1182: mapToDouble()",
        "خروجی نمونه:\n1.5\nتوضیح: تبدیل به DoubleStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1183,
        "distinct()",
        "در این درس «distinct()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["distinct(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "distinct(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 1, 2).distinct().collect(Collectors.toList()));\n    }\n}\n// Java lesson 1183: distinct()",
        "خروجی نمونه:\n[1, 2]\nتوضیح: حذف تکراری‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1184,
        "sorted()",
        "در این درس «sorted()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["sorted(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "sorted(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(3, 1, 2).sorted().collect(Collectors.toList()));\n    }\n}\n// Java lesson 1184: sorted()",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: مرتب‌سازی Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1185,
        "peek()",
        "در این درس «peek()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["peek(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "peek(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2).peek(System.out::println).count());\n    }\n}\n// Java lesson 1185: peek()",
        "خروجی نمونه:\n1\n2\n2\nتوضیح: مشاهده عناصر بدون توقف جریان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1186,
        "limit()",
        "در این درس «limit()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["limit(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "limit(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().limit(3).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1186: limit()",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: محدود کردن تعداد عناصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1187,
        "skip()",
        "در این درس «skip()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["skip(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "skip(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().skip(2).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1187: skip()",
        "خروجی نمونه:\n[3, 4, 5]\nتوضیح: رد کردن عناصر ابتدایی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1188,
        "takeWhile()",
        "در این درس «takeWhile()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["takeWhile(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "takeWhile(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().takeWhile(x -> x < 4).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1188: takeWhile()",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: گرفتن تا زمان برقراری شرط.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1189,
        "dropWhile()",
        "در این درس «dropWhile()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["dropWhile(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "dropWhile(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().dropWhile(x -> x < 4).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1189: dropWhile()",
        "خروجی نمونه:\n[4, 5]\nتوضیح: رها کردن تا زمان برقراری شرط.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1190,
        "Terminal Operations",
        "در این درس «Terminal Operations» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Terminal Operations: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Terminal Operations: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().map(x -> x * 2).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1190: Terminal Operations",
        "خروجی نمونه:\n[2, 4, 6, 8, 10]\nتوضیح: نمونه‌ای از Stream API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1191,
        "forEach()",
        "در این درس «forEach()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["forEach(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "forEach(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Stream.of(\"a\", \"b\").forEach(System.out::println);\n    }\n}\n// Java lesson 1191: forEach()",
        "خروجی نمونه:\na\nb\nتوضیح: پیمایش Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1192,
        "forEachOrdered()",
        "در این درس «forEachOrdered()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["forEachOrdered(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "forEachOrdered(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Stream.of(1, 2, 3).forEachOrdered(System.out::println);\n    }\n}\n// Java lesson 1192: forEachOrdered()",
        "خروجی نمونه:\n1\n2\n3\nتوضیح: پیمایش با حفظ ترتیب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1193,
        "toArray()",
        "در این درس «toArray()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["toArray(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "toArray(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(Stream.of(\"a\", \"b\").toArray(String[]::new)));\n    }\n}\n// Java lesson 1193: toArray()",
        "خروجی نمونه:\n[a, b]\nتوضیح: تبدیل Stream به آرایه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1194,
        "reduce()",
        "در این درس «reduce()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["reduce(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "reduce(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().reduce(0, Integer::sum));\n    }\n}\n// Java lesson 1194: reduce()",
        "خروجی نمونه:\n15\nتوضیح: کاهش عناصر با reduce.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1195,
        "collect()",
        "در این درس «collect()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["collect(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "collect(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = Stream.of(\"a\", \"b\").collect(Collectors.toList());\n        System.out.println(list);\n    }\n}\n// Java lesson 1195: collect()",
        "خروجی نمونه:\n[a, b]\nتوضیح: جمع‌آوری Stream در List.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1196,
        "count()",
        "در این درس «count()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["count(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "count(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3).count());\n    }\n}\n// Java lesson 1196: count()",
        "خروجی نمونه:\n3\nتوضیح: شمارش عناصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1197,
        "min()",
        "در این درس «min()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["min(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "min(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().min(Integer::compare).orElse(0));\n    }\n}\n// Java lesson 1197: min()",
        "خروجی نمونه:\n1\nتوضیح: یافتن کمینه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1198,
        "max()",
        "در این درس «max()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["max(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "max(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().max(Integer::compare).orElse(0));\n    }\n}\n// Java lesson 1198: max()",
        "خروجی نمونه:\n5\nتوضیح: یافتن بیشینه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1199,
        "anyMatch()",
        "در این درس «anyMatch()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["anyMatch(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "anyMatch(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().anyMatch(x -> x > 4));\n    }\n}\n// Java lesson 1199: anyMatch()",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی وجود حداقل یک تطابق.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1200,
        "allMatch()",
        "در این درس «allMatch()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["allMatch(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "allMatch(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().allMatch(x -> x > 0));\n    }\n}\n// Java lesson 1200: allMatch()",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی برقراری شرط برای همه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1201,
        "noneMatch()",
        "در این درس «noneMatch()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["noneMatch(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "noneMatch(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().noneMatch(x -> x < 0));\n    }\n}\n// Java lesson 1201: noneMatch()",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی عدم تطابق هیچ عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1202,
        "findFirst()",
        "در این درس «findFirst()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["findFirst(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "findFirst(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().findFirst().orElse(0));\n    }\n}\n// Java lesson 1202: findFirst()",
        "خروجی نمونه:\n1\nتوضیح: یافتن اولین عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1203,
        "findAny()",
        "در این درس «findAny()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["findAny(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "findAny(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.parallelStream().findAny().isPresent());\n    }\n}\n// Java lesson 1203: findAny()",
        "خروجی نمونه:\ntrue\nتوضیح: یافتن یک عنصر در جریان موازی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1204,
        "Collectors",
        "در این درس «Collectors» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().map(x -> x * 2).collect(Collectors.toList()));\n    }\n}\n// Java lesson 1204: Collectors",
        "خروجی نمونه:\n[2, 4, 6, 8, 10]\nتوضیح: نمونه‌ای از Stream API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1205,
        "Collectors.toList()",
        "در این درس «Collectors.toList()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.toList(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.toList(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = Stream.of(\"a\", \"b\").collect(Collectors.toList());\n        System.out.println(list);\n    }\n}\n// Java lesson 1205: Collectors.toList()",
        "خروجی نمونه:\n[a, b]\nتوضیح: جمع‌آوری Stream در List.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1206,
        "Collectors.toSet()",
        "در این درس «Collectors.toSet()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.toSet(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.toSet(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 1, 2).collect(Collectors.toSet()));\n    }\n}\n// Java lesson 1206: Collectors.toSet()",
        "خروجی نمونه:\n[1, 2]\nتوضیح: تبدیل Stream به Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1207,
        "Collectors.toMap()",
        "در این درس «Collectors.toMap()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.toMap(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.toMap(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = Stream.of(\"a\", \"bb\").collect(Collectors.toMap(s -> s, String::length));\n        System.out.println(map);\n    }\n}\n// Java lesson 1207: Collectors.toMap()",
        "خروجی نمونه:\n{a=1, bb=2}\nتوضیح: ساخت Map از Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1208,
        "Collectors.joining()",
        "در این درس «Collectors.joining()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.joining(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.joining(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"Java\", \"27\").collect(Collectors.joining(\"-\")));\n    }\n}\n// Java lesson 1208: Collectors.joining()",
        "خروجی نمونه:\nJava-27\nتوضیح: چسباندن عناصر با joining.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1209,
        "Collectors.groupingBy()",
        "در این درس «Collectors.groupingBy()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.groupingBy(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.groupingBy(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<Integer, List<String>> map = Stream.of(\"a\", \"bb\", \"c\").collect(Collectors.groupingBy(String::length));\n        System.out.println(map);\n    }\n}\n// Java lesson 1209: Collectors.groupingBy()",
        "خروجی نمونه:\n{1=[a, c], 2=[bb]}\nتوضیح: گروه‌بندی عناصر با groupingBy.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1210,
        "Collectors.partitioningBy()",
        "در این درس «Collectors.partitioningBy()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.partitioningBy(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.partitioningBy(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<Boolean, List<Integer>> map = Stream.of(1, 2, 3).collect(Collectors.partitioningBy(x -> x % 2 == 0));\n        System.out.println(map);\n    }\n}\n// Java lesson 1210: Collectors.partitioningBy()",
        "خروجی نمونه:\n{false=[1, 3], true=[2]}\nتوضیح: تقسیم عناصر با partitioningBy.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1211,
        "Collectors.counting()",
        "در این درس «Collectors.counting()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.counting(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.counting(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"a\", \"b\").collect(Collectors.counting()));\n    }\n}\n// Java lesson 1211: Collectors.counting()",
        "خروجی نمونه:\n2\nتوضیح: شمارش عناصر با Collectors.counting.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1212,
        "Collectors.summarizingInt()",
        "در این درس «Collectors.summarizingInt()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.summarizingInt(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.summarizingInt(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3).collect(Collectors.summarizingInt(Integer::intValue)));\n    }\n}\n// Java lesson 1212: Collectors.summarizingInt()",
        "خروجی نمونه:\nIntSummaryStatistics{count=3, sum=6, min=1, average=2.000000, max=3}\nتوضیح: آمار خلاصه با summarizingInt.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1213,
        "Collectors.summingInt()",
        "در این درس «Collectors.summingInt()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.summingInt(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.summingInt(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3).collect(Collectors.summingInt(Integer::intValue)));\n    }\n}\n// Java lesson 1213: Collectors.summingInt()",
        "خروجی نمونه:\n6\nتوضیح: جمع عناصر با summingInt.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1214,
        "Collectors.averagingInt()",
        "در این درس «Collectors.averagingInt()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.averagingInt(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.averagingInt(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3).collect(Collectors.averagingInt(Integer::intValue)));\n    }\n}\n// Java lesson 1214: Collectors.averagingInt()",
        "خروجی نمونه:\n2.0\nتوضیح: میانگین با averagingInt.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1215,
        "Collectors.mapping()",
        "در این درس «Collectors.mapping()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.mapping(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.mapping(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"a\", \"bb\").collect(Collectors.mapping(String::length, Collectors.toList())));\n    }\n}\n// Java lesson 1215: Collectors.mapping()",
        "خروجی نمونه:\n[1, 2]\nتوضیح: نگاشت داخلی با Collectors.mapping.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1216,
        "Collectors.flatMapping()",
        "در این درس «Collectors.flatMapping()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.flatMapping(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.flatMapping(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(\"a b\", \"c\").collect(Collectors.flatMapping(s -> Arrays.stream(s.split(\" \")), Collectors.toList())));\n    }\n}\n// Java lesson 1216: Collectors.flatMapping()",
        "خروجی نمونه:\n[a, b, c]\nتوضیح: مسطح‌سازی در Collectors.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1217,
        "Collectors.filtering()",
        "در این درس «Collectors.filtering()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.filtering(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.filtering(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3).collect(Collectors.filtering(x -> x > 1, Collectors.toList())));\n    }\n}\n// Java lesson 1217: Collectors.filtering()",
        "خروجی نمونه:\n[2, 3]\nتوضیح: فیلتر داخل Collectors.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1218,
        "Collectors.collectingAndThen()",
        "در این درس «Collectors.collectingAndThen()» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collectors.collectingAndThen(): Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collectors.collectingAndThen(): کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> result = Stream.of(1, 2).collect(Collectors.collectingAndThen(Collectors.toList(), List::copyOf));\n        System.out.println(result);\n    }\n}\n// Java lesson 1218: Collectors.collectingAndThen()",
        "خروجی نمونه:\n[1, 2]\nتوضیح: تبدیل نتیجه collect.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1219,
        "Custom Collectors",
        "در این درس «Custom Collectors» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Custom Collectors: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Custom Collectors: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder builder = Stream.of(\"a\", \"b\").collect(StringBuilder::new, StringBuilder::append, StringBuilder::append);\n        System.out.println(builder.toString());\n    }\n}\n// Java lesson 1219: Custom Collectors",
        "خروجی نمونه:\nab\nتوضیح: ساخت Collector سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1220,
        "Stream Pipeline",
        "در این درس «Stream Pipeline» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream Pipeline: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream Pipeline: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x > 2).findFirst().orElse(0));\n    }\n}\n// Java lesson 1220: Stream Pipeline",
        "خروجی نمونه:\n3\nتوضیح: ارزیابی تنبل و کوتاه‌مدار در خط لوله Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1221,
        "Lazy Evaluation",
        "در این درس «Lazy Evaluation» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Lazy Evaluation: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Lazy Evaluation: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x > 2).findFirst().orElse(0));\n    }\n}\n// Java lesson 1221: Lazy Evaluation",
        "خروجی نمونه:\n3\nتوضیح: ارزیابی تنبل و کوتاه‌مدار در خط لوله Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1222,
        "Short-Circuit Operations",
        "در این درس «Short-Circuit Operations» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Short-Circuit Operations: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Short-Circuit Operations: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x > 2).findFirst().orElse(0));\n    }\n}\n// Java lesson 1222: Short-Circuit Operations",
        "خروجی نمونه:\n3\nتوضیح: ارزیابی تنبل و کوتاه‌مدار در خط لوله Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1223,
        "Primitive Streams",
        "در این درس «Primitive Streams» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Primitive Streams: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Primitive Streams: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(IntStream.of(3, 4).sum());\n    }\n}\n// Java lesson 1223: Primitive Streams",
        "خروجی نمونه:\n7\nتوضیح: جریان‌های primitive.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1224,
        "IntStream",
        "در این درس «IntStream» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["IntStream: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "IntStream: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(IntStream.rangeClosed(1, 5).sum());\n    }\n}\n// Java lesson 1224: IntStream",
        "خروجی نمونه:\n15\nتوضیح: محدوده اعداد با IntStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1225,
        "LongStream",
        "در این درس «LongStream» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["LongStream: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "LongStream: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(LongStream.rangeClosed(1, 4).count());\n    }\n}\n// Java lesson 1225: LongStream",
        "خروجی نمونه:\n4\nتوضیح: محدوده اعداد با LongStream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1226,
        "DoubleStream",
        "در این درس «DoubleStream» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["DoubleStream: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "DoubleStream: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(DoubleStream.of(1.5, 2.5).sum());\n    }\n}\n// Java lesson 1226: DoubleStream",
        "خروجی نمونه:\n4.0\nتوضیح: جریان اعداد اعشاری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1227,
        "Optional with Streams",
        "در این درس «Optional with Streams» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Optional with Streams: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Optional with Streams: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Stream.of(1, 2, 3).filter(x -> x > 2).findFirst());\n    }\n}\n// Java lesson 1227: Optional with Streams",
        "خروجی نمونه:\nOptional[3]\nتوضیح: ترکیب Stream و Optional.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1228,
        "Parallel Streams",
        "در این درس «Parallel Streams» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Parallel Streams: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Parallel Streams: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.parallelStream().mapToInt(Integer::intValue).sum());\n    }\n}\n// Java lesson 1228: Parallel Streams",
        "خروجی نمونه:\n15\nتوضیح: پردازش موازی Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1229,
        "Sequential vs Parallel Streams",
        "در این درس «Sequential vs Parallel Streams» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Sequential vs Parallel Streams: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Sequential vs Parallel Streams: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.parallelStream().mapToInt(Integer::intValue).sum());\n    }\n}\n// Java lesson 1229: Sequential vs Parallel Streams",
        "خروجی نمونه:\n15\nتوضیح: پردازش موازی Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1230,
        "Stream Ordering",
        "در این درس «Stream Ordering» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream Ordering: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream Ordering: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x > 2).findFirst().orElse(0));\n    }\n}\n// Java lesson 1230: Stream Ordering",
        "خروجی نمونه:\n3\nتوضیح: ارزیابی تنبل و کوتاه‌مدار در خط لوله Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1231,
        "Stream Statefulness",
        "در این درس «Stream Statefulness» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream Statefulness: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream Statefulness: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x > 2).findFirst().orElse(0));\n    }\n}\n// Java lesson 1231: Stream Statefulness",
        "خروجی نمونه:\n3\nتوضیح: ارزیابی تنبل و کوتاه‌مدار در خط لوله Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1232,
        "Stream Performance",
        "در این درس «Stream Performance» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream Performance: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream Performance: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x > 2).findFirst().orElse(0));\n    }\n}\n// Java lesson 1232: Stream Performance",
        "خروجی نمونه:\n3\nتوضیح: ارزیابی تنبل و کوتاه‌مدار در خط لوله Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1233,
        "Stream Best Practices",
        "در این درس «Stream Best Practices» را بررسی می‌کنیم. این بخش به Stream API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Stream Best Practices: Stream API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Stream Best Practices: کاربرد Stream API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Stream API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.stream.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = List.of(1, 2, 3, 4, 5);\n        System.out.println(numbers.stream().filter(x -> x > 2).findFirst().orElse(0));\n    }\n}\n// Java lesson 1233: Stream Best Practices",
        "خروجی نمونه:\n3\nتوضیح: ارزیابی تنبل و کوتاه‌مدار در خط لوله Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Stream API را با ورودی‌های مختلف بسنجید.",
        "java");

})();
