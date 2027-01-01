(function () {
    const add = javaGroup("35. Java Collections Utilities and Algorithms");

    add(1051,
        "Collections Class",
        "در این درس «Collections Class» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections Class: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections Class: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(3, 1, 2));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 1051: Collections Class",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: نمونه‌ای از ابزارهای Collections.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1052,
        "Sorting Collections",
        "در این درس «Sorting Collections» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Sorting Collections: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Sorting Collections: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] values = {4, 2, 5, 1};\n        Arrays.sort(values);\n        System.out.println(Arrays.toString(values));\n    }\n}\n// Java lesson 1052: Sorting Collections",
        "خروجی نمونه:\n[1, 2, 4, 5]\nتوضیح: الگوریتم مرتب‌سازی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1053,
        "Collections.sort()",
        "در این درس «Collections.sort()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.sort(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.sort(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(3, 1, 2));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 1053: Collections.sort()",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: مرتب‌سازی با Collections.sort.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1054,
        "Collections.reverse()",
        "در این درس «Collections.reverse()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.reverse(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.reverse(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"a\", \"b\"));\n        Collections.reverse(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 1054: Collections.reverse()",
        "خروجی نمونه:\n[b, a]\nتوضیح: برعکس کردن ترتیب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1055,
        "Collections.shuffle()",
        "در این درس «Collections.shuffle()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.shuffle(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.shuffle(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(1, 2, 3));\n        Collections.shuffle(list, new Random(1));\n        System.out.println(list.size());\n    }\n}\n// Java lesson 1055: Collections.shuffle()",
        "خروجی نمونه:\n3\nتوضیح: بر زدن تصادفی عناصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1056,
        "Collections.rotate()",
        "در این درس «Collections.rotate()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.rotate(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.rotate(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(1, 2, 3, 4));\n        Collections.rotate(list, 2);\n        System.out.println(list);\n    }\n}\n// Java lesson 1056: Collections.rotate()",
        "خروجی نمونه:\n[3, 4, 1, 2]\nتوضیح: چرخش عناصر لیست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1057,
        "Collections.swap()",
        "در این درس «Collections.swap()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.swap(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.swap(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"a\", \"b\"));\n        Collections.swap(list, 0, 1);\n        System.out.println(list);\n    }\n}\n// Java lesson 1057: Collections.swap()",
        "خروجی نمونه:\n[b, a]\nتوضیح: جابه‌جایی دو عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1058,
        "Collections.max()",
        "در این درس «Collections.max()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.max(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.max(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Collections.max(List.of(4, 9, 2)));\n    }\n}\n// Java lesson 1058: Collections.max()",
        "خروجی نمونه:\n9\nتوضیح: بزرگ‌ترین عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1059,
        "Collections.min()",
        "در این درس «Collections.min()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.min(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.min(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Collections.min(List.of(4, 9, 2)));\n    }\n}\n// Java lesson 1059: Collections.min()",
        "خروجی نمونه:\n2\nتوضیح: کوچک‌ترین عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1060,
        "Collections.frequency()",
        "در این درس «Collections.frequency()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.frequency(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.frequency(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Collections.frequency(List.of(1, 2, 1), 1));\n    }\n}\n// Java lesson 1060: Collections.frequency()",
        "خروجی نمونه:\n2\nتوضیح: شمارش تکرار یک مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1061,
        "Collections.disjoint()",
        "در این درس «Collections.disjoint()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.disjoint(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.disjoint(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Collections.disjoint(List.of(1, 2), List.of(3, 4)));\n    }\n}\n// Java lesson 1061: Collections.disjoint()",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی اشتراک نداشتن دو مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1062,
        "Collections.binarySearch()",
        "در این درس «Collections.binarySearch()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.binarySearch(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.binarySearch(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = List.of(1, 2, 3, 4);\n        System.out.println(Collections.binarySearch(list, 3));\n    }\n}\n// Java lesson 1062: Collections.binarySearch()",
        "خروجی نمونه:\n2\nتوضیح: جستجوی دودویی در لیست مرتب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1063,
        "Collections.copy()",
        "در این درس «Collections.copy()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.copy(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.copy(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> dest = new ArrayList<>(List.of(0, 0));\n        Collections.copy(dest, List.of(1, 2));\n        System.out.println(dest);\n    }\n}\n// Java lesson 1063: Collections.copy()",
        "خروجی نمونه:\n[1, 2]\nتوضیح: کپی عناصر در لیست مقصد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1064,
        "Collections.fill()",
        "در این درس «Collections.fill()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.fill(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.fill(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"a\", \"b\"));\n        Collections.fill(list, \"x\");\n        System.out.println(list);\n    }\n}\n// Java lesson 1064: Collections.fill()",
        "خروجی نمونه:\n[x, x]\nتوضیح: پر کردن لیست با یک مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1065,
        "Collections.replaceAll()",
        "در این درس «Collections.replaceAll()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.replaceAll(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.replaceAll(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"a\", \"b\", \"a\"));\n        Collections.replaceAll(list, \"a\", \"x\");\n        System.out.println(list);\n    }\n}\n// Java lesson 1065: Collections.replaceAll()",
        "خروجی نمونه:\n[x, b, x]\nتوضیح: جایگزینی همه مقادیر برابر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1066,
        "Collections.unmodifiableList()",
        "در این درس «Collections.unmodifiableList()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.unmodifiableList(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.unmodifiableList(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = Collections.unmodifiableList(new ArrayList<>(List.of(\"a\")));\n        System.out.println(list);\n    }\n}\n// Java lesson 1066: Collections.unmodifiableList()",
        "خروجی نمونه:\n[a]\nتوضیح: ساخت نمای تغییرناپذیر از مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1067,
        "Collections.unmodifiableSet()",
        "در این درس «Collections.unmodifiableSet()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.unmodifiableSet(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.unmodifiableSet(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = Collections.unmodifiableList(new ArrayList<>(List.of(\"a\")));\n        System.out.println(list);\n    }\n}\n// Java lesson 1067: Collections.unmodifiableSet()",
        "خروجی نمونه:\n[a]\nتوضیح: ساخت نمای تغییرناپذیر از مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1068,
        "Collections.unmodifiableMap()",
        "در این درس «Collections.unmodifiableMap()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.unmodifiableMap(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.unmodifiableMap(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = Collections.unmodifiableList(new ArrayList<>(List.of(\"a\")));\n        System.out.println(list);\n    }\n}\n// Java lesson 1068: Collections.unmodifiableMap()",
        "خروجی نمونه:\n[a]\nتوضیح: ساخت نمای تغییرناپذیر از مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1069,
        "Collections.synchronizedList()",
        "در این درس «Collections.synchronizedList()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.synchronizedList(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.synchronizedList(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = Collections.synchronizedList(new ArrayList<>());\n        list.add(1);\n        System.out.println(list);\n    }\n}\n// Java lesson 1069: Collections.synchronizedList()",
        "خروجی نمونه:\n[1]\nتوضیح: مجموعه همگام‌شده برای دسترسی چندنخی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1070,
        "Collections.synchronizedSet()",
        "در این درس «Collections.synchronizedSet()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.synchronizedSet(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.synchronizedSet(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = Collections.synchronizedList(new ArrayList<>());\n        list.add(1);\n        System.out.println(list);\n    }\n}\n// Java lesson 1070: Collections.synchronizedSet()",
        "خروجی نمونه:\n[1]\nتوضیح: مجموعه همگام‌شده برای دسترسی چندنخی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1071,
        "Collections.synchronizedMap()",
        "در این درس «Collections.synchronizedMap()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections.synchronizedMap(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections.synchronizedMap(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = Collections.synchronizedList(new ArrayList<>());\n        list.add(1);\n        System.out.println(list);\n    }\n}\n// Java lesson 1071: Collections.synchronizedMap()",
        "خروجی نمونه:\n[1]\nتوضیح: مجموعه همگام‌شده برای دسترسی چندنخی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1072,
        "Comparator Interface",
        "در این درس «Comparator Interface» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparator Interface: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparator Interface: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"aaa\", \"b\"));\n        list.sort(Comparator.comparingInt(String::length));\n        System.out.println(list);\n    }\n}\n// Java lesson 1072: Comparator Interface",
        "خروجی نمونه:\n[b, aaa]\nتوضیح: ترتیب سفارشی با Comparator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1073,
        "Comparable Interface",
        "در این درس «Comparable Interface» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparable Interface: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparable Interface: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(3, 1, 2));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 1073: Comparable Interface",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: ترتیب طبیعی با Comparable.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1074,
        "Natural Ordering",
        "در این درس «Natural Ordering» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Natural Ordering: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Natural Ordering: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(3, 1, 2));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 1074: Natural Ordering",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: ترتیب طبیعی با Comparable.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1075,
        "Custom Ordering",
        "در این درس «Custom Ordering» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Custom Ordering: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Custom Ordering: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"aaa\", \"b\"));\n        list.sort(Comparator.comparingInt(String::length));\n        System.out.println(list);\n    }\n}\n// Java lesson 1075: Custom Ordering",
        "خروجی نمونه:\n[b, aaa]\nتوضیح: ترتیب سفارشی با Comparator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1076,
        "Comparator.comparing()",
        "در این درس «Comparator.comparing()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparator.comparing(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparator.comparing(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(List.of(\"Sara\", \"Ali\"));\n        names.sort(Comparator.comparing(String::length));\n        System.out.println(names);\n    }\n}\n// Java lesson 1076: Comparator.comparing()",
        "خروجی نمونه:\n[Ali, Sara]\nتوضیح: مرتب‌سازی با Comparator.comparing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1077,
        "Comparator.thenComparing()",
        "در این درس «Comparator.thenComparing()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparator.thenComparing(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparator.thenComparing(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(List.of(\"bb\", \"a\", \"cc\"));\n        names.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(names);\n    }\n}\n// Java lesson 1077: Comparator.thenComparing()",
        "خروجی نمونه:\n[a, bb, cc]\nتوضیح: ترتیب چندسطحی با thenComparing.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1078,
        "Comparator.reversed()",
        "در این درس «Comparator.reversed()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparator.reversed(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparator.reversed(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(1, 3, 2));\n        list.sort(Comparator.reverseOrder());\n        System.out.println(list);\n    }\n}\n// Java lesson 1078: Comparator.reversed()",
        "خروجی نمونه:\n[3, 2, 1]\nتوضیح: معکوس کردن ترتیب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1079,
        "Comparator.nullsFirst()",
        "در این درس «Comparator.nullsFirst()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparator.nullsFirst(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparator.nullsFirst(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(Arrays.asList(null, \"a\", \"b\"));\n        list.sort(Comparator.nullsFirst(Comparator.naturalOrder()));\n        System.out.println(list);\n    }\n}\n// Java lesson 1079: Comparator.nullsFirst()",
        "خروجی نمونه:\n[null, a, b]\nتوضیح: قرار دادن nullها در ابتدا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1080,
        "Comparator.nullsLast()",
        "در این درس «Comparator.nullsLast()» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Comparator.nullsLast(): ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Comparator.nullsLast(): کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(Arrays.asList(null, \"a\", \"b\"));\n        list.sort(Comparator.nullsLast(Comparator.naturalOrder()));\n        System.out.println(list);\n    }\n}\n// Java lesson 1080: Comparator.nullsLast()",
        "خروجی نمونه:\n[a, b, null]\nتوضیح: قرار دادن nullها در انتها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1081,
        "Binary Search",
        "در این درس «Binary Search» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Binary Search: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Binary Search: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = List.of(1, 2, 3, 4);\n        System.out.println(Collections.binarySearch(list, 3));\n    }\n}\n// Java lesson 1081: Binary Search",
        "خروجی نمونه:\n2\nتوضیح: جستجوی دودویی در لیست مرتب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1082,
        "Sorting Algorithms",
        "در این درس «Sorting Algorithms» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Sorting Algorithms: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Sorting Algorithms: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] values = {4, 2, 5, 1};\n        Arrays.sort(values);\n        System.out.println(Arrays.toString(values));\n    }\n}\n// Java lesson 1082: Sorting Algorithms",
        "خروجی نمونه:\n[1, 2, 4, 5]\nتوضیح: الگوریتم مرتب‌سازی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1083,
        "Collection Algorithms",
        "در این درس «Collection Algorithms» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Algorithms: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Algorithms: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(3, 1, 2));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 1083: Collection Algorithms",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: نمونه‌ای از ابزارهای Collections.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1084,
        "Collection Utilities Best Practices",
        "در این درس «Collection Utilities Best Practices» را بررسی می‌کنیم. این بخش به ابزارها و الگوریتم‌های Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Utilities Best Practices: ابزارها و الگوریتم‌های Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Utilities Best Practices: کاربرد ابزارها و الگوریتم‌های Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین ابزارها و الگوریتم‌های Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(3, 1, 2));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 1084: Collection Utilities Best Practices",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: نمونه‌ای از ابزارهای Collections.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار ابزارها و الگوریتم‌های Collections را با ورودی‌های مختلف بسنجید.",
        "java");

})();
