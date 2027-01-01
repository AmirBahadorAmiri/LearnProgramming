(function () {
    const add = javaGroup("32. Java Set and Set Implementations");

    add(948,
        "Java Set",
        "در این درس «Java Set» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Set: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Set: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 948: Java Set",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(949,
        "Set Interface",
        "در این درس «Set Interface» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set Interface: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set Interface: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 949: Set Interface",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(950,
        "HashSet",
        "در این درس «HashSet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HashSet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "HashSet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 950: HashSet",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(951,
        "Creating a HashSet",
        "در این درس «Creating a HashSet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Creating a HashSet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Creating a HashSet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 951: Creating a HashSet",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(952,
        "Adding Set Elements",
        "در این درس «Adding Set Elements» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Adding Set Elements: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Adding Set Elements: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 952: Adding Set Elements",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(953,
        "Removing Set Elements",
        "در این درس «Removing Set Elements» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Removing Set Elements: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Removing Set Elements: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 953: Removing Set Elements",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(954,
        "Checking Set Membership",
        "در این درس «Checking Set Membership» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Checking Set Membership: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Checking Set Membership: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"x\"));\n        System.out.println(set.contains(\"x\"));\n    }\n}\n// Java lesson 954: Checking Set Membership",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی عضویت.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(955,
        "Set Iteration",
        "در این درس «Set Iteration» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set Iteration: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set Iteration: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int x : Set.of(1, 2)) System.out.println(x);\n    }\n}\n// Java lesson 955: Set Iteration",
        "خروجی نمونه:\n1\n2\nتوضیح: پیمایش Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(956,
        "Duplicate Prevention",
        "در این درس «Duplicate Prevention» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Duplicate Prevention: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Duplicate Prevention: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>();\n        set.add(\"A\"); set.add(\"A\");\n        System.out.println(set.size());\n    }\n}\n// Java lesson 956: Duplicate Prevention",
        "خروجی نمونه:\n1\nتوضیح: جلوگیری از تکرار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(957,
        "Hashing in Sets",
        "در این درس «Hashing in Sets» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Hashing in Sets: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Hashing in Sets: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>();\n        set.add(\"Java\");\n        System.out.println(set.contains(\"Java\"));\n    }\n}\n// Java lesson 957: Hashing in Sets",
        "خروجی نمونه:\ntrue\nتوضیح: نقش hashCode و equals در Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(958,
        "equals() and hashCode()",
        "در این درس «equals() and hashCode()» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["equals() and hashCode(): Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "equals() and hashCode(): کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>();\n        set.add(\"Java\");\n        System.out.println(set.contains(\"Java\"));\n    }\n}\n// Java lesson 958: equals() and hashCode()",
        "خروجی نمونه:\ntrue\nتوضیح: نقش hashCode و equals در Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(959,
        "LinkedHashSet",
        "در این درس «LinkedHashSet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["LinkedHashSet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "LinkedHashSet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new LinkedHashSet<>(List.of(\"C\", \"A\", \"B\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 959: LinkedHashSet",
        "خروجی نمونه:\n[C, A, B]\nتوضیح: حفظ ترتیب درج در LinkedHashSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(960,
        "Insertion Order",
        "در این درس «Insertion Order» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Insertion Order: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Insertion Order: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new LinkedHashSet<>(List.of(\"C\", \"A\", \"B\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 960: Insertion Order",
        "خروجی نمونه:\n[C, A, B]\nتوضیح: حفظ ترتیب درج در LinkedHashSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(961,
        "TreeSet",
        "در این درس «TreeSet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["TreeSet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "TreeSet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<Integer> set = new TreeSet<>(List.of(5, 1, 3));\n        System.out.println(set + \" first=\" + set.first());\n    }\n}\n// Java lesson 961: TreeSet",
        "خروجی نمونه:\n[1, 3, 5] first=1\nتوضیح: مجموعه مرتب با TreeSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(962,
        "Sorted Sets",
        "در این درس «Sorted Sets» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Sorted Sets: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Sorted Sets: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<Integer> set = new TreeSet<>(List.of(5, 1, 3));\n        System.out.println(set + \" first=\" + set.first());\n    }\n}\n// Java lesson 962: Sorted Sets",
        "خروجی نمونه:\n[1, 3, 5] first=1\nتوضیح: مجموعه مرتب با TreeSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(963,
        "NavigableSet",
        "در این درس «NavigableSet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["NavigableSet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "NavigableSet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<Integer> set = new TreeSet<>(List.of(5, 1, 3));\n        System.out.println(set + \" first=\" + set.first());\n    }\n}\n// Java lesson 963: NavigableSet",
        "خروجی نمونه:\n[1, 3, 5] first=1\nتوضیح: مجموعه مرتب با TreeSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(964,
        "Comparator in TreeSet",
        "در این درس «Comparator in TreeSet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparator in TreeSet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparator in TreeSet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<Integer> set = new TreeSet<>(List.of(5, 1, 3));\n        System.out.println(set + \" first=\" + set.first());\n    }\n}\n// Java lesson 964: Comparator in TreeSet",
        "خروجی نمونه:\n[1, 3, 5] first=1\nتوضیح: مجموعه مرتب با TreeSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(965,
        "EnumSet",
        "در این درس «EnumSet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["EnumSet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "EnumSet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        EnumSet<DayOfWeek> set = EnumSet.of(DayOfWeek.MONDAY, DayOfWeek.FRIDAY);\n        System.out.println(set);\n    }\n}\n// Java lesson 965: EnumSet",
        "خروجی نمونه:\n[MONDAY, FRIDAY]\nتوضیح: مجموعه ویژه Enumها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(966,
        "CopyOnWriteArraySet",
        "در این درس «CopyOnWriteArraySet» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CopyOnWriteArraySet: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CopyOnWriteArraySet: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        CopyOnWriteArraySet<String> set = new CopyOnWriteArraySet<>();\n        set.add(\"A\");\n        System.out.println(set);\n    }\n}\n// Java lesson 966: CopyOnWriteArraySet",
        "خروجی نمونه:\n[A]\nتوضیح: مجموعه امن برای همروندی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(967,
        "Set Operations",
        "در این درس «Set Operations» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set Operations: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set Operations: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 967: Set Operations",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(968,
        "Union",
        "در این درس «Union» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Union: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Union: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> a = new HashSet<>(Set.of(1, 2));\n        Set<Integer> b = new HashSet<>(Set.of(2, 3));\n        a.addAll(b);\n        System.out.println(a);\n    }\n}\n// Java lesson 968: Union",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: اجتماع دو مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(969,
        "Intersection",
        "در این درس «Intersection» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Intersection: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Intersection: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> a = new HashSet<>(Set.of(1, 2, 3));\n        a.retainAll(Set.of(2, 3, 4));\n        System.out.println(a);\n    }\n}\n// Java lesson 969: Intersection",
        "خروجی نمونه:\n[2, 3]\nتوضیح: اشتراک دو مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(970,
        "Difference",
        "در این درس «Difference» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Difference: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Difference: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> a = new HashSet<>(Set.of(1, 2, 3));\n        a.removeAll(Set.of(2));\n        System.out.println(a);\n    }\n}\n// Java lesson 970: Difference",
        "خروجی نمونه:\n[1, 3]\nتوضیح: تفاضل دو مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(971,
        "Set Equality",
        "در این درس «Set Equality» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set Equality: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set Equality: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Set.of(1, 2).equals(Set.of(2, 1)));\n    }\n}\n// Java lesson 971: Set Equality",
        "خروجی نمونه:\ntrue\nتوضیح: برابری مجموعه‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(972,
        "Set Performance",
        "در این درس «Set Performance» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set Performance: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set Performance: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> set = new HashSet<>();\n        for (int i = 0; i < 500; i++) set.add(i);\n        System.out.println(set.contains(200));\n    }\n}\n// Java lesson 972: Set Performance",
        "خروجی نمونه:\ntrue\nتوضیح: کارایی جستجو در HashSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(973,
        "Set Best Practices",
        "در این درس «Set Best Practices» را بررسی می‌کنیم. این بخش به Set و پیاده‌سازی‌های آن اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set Best Practices: Set و پیاده‌سازی‌های آن: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set Best Practices: کاربرد Set و پیاده‌سازی‌های آن در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Set و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.CopyOnWriteArraySet;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = new HashSet<>(List.of(\"Java\", \"Set\", \"Java\"));\n        System.out.println(set);\n    }\n}\n// Java lesson 973: Set Best Practices",
        "خروجی نمونه:\n[Java, Set]\nتوضیح: نمونه‌ای از Set.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Set و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

})();
