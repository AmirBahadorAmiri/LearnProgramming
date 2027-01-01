(function () {
    const add = javaGroup("29. Java Collections Framework");

    add(866,
        "Java Collections Framework",
        "در این درس «Java Collections Framework» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Collections Framework: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Collections Framework: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"Java\", \"Collections\"));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 866: Java Collections Framework",
        "خروجی نمونه:\n[Collections, Java]\nتوضیح: نمونه‌ای از کار با Collections Framework.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(867,
        "Collection Interface",
        "در این درس «Collection Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"Java\", \"Collections\"));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 867: Collection Interface",
        "خروجی نمونه:\n[Collections, Java]\nتوضیح: نمونه‌ای از کار با Collections Framework.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(868,
        "Collections Hierarchy",
        "در این درس «Collections Hierarchy» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections Hierarchy: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections Hierarchy: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"Java\", \"Collections\"));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 868: Collections Hierarchy",
        "خروجی نمونه:\n[Collections, Java]\nتوضیح: نمونه‌ای از کار با Collections Framework.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(869,
        "Iterable Interface",
        "در این درس «Iterable Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Iterable Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Iterable Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Iterable<String> items = List.of(\"a\", \"b\");\n        for (String item : items) System.out.println(item);\n    }\n}\n// Java lesson 869: Iterable Interface",
        "خروجی نمونه:\na\nb\nتوضیح: پیمایش Iterable با for-each.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(870,
        "Iterator Interface",
        "در این درس «Iterator Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Iterator Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Iterator Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Iterator<String> it = List.of(\"a\", \"b\").iterator();\n        while (it.hasNext()) System.out.println(it.next());\n    }\n}\n// Java lesson 870: Iterator Interface",
        "خروجی نمونه:\na\nb\nتوضیح: پیمایش مجموعه با Iterator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(871,
        "List Interface",
        "در این درس «List Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["List Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "List Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"Java\");\n        list.add(\"OOP\");\n        System.out.println(list.get(0) + \" \" + list.size());\n    }\n}\n// Java lesson 871: List Interface",
        "خروجی نمونه:\nJava 2\nتوضیح: ذخیره ترتیبی عناصر در List.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(872,
        "Set Interface",
        "در این درس «Set Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> names = new HashSet<>();\n        names.add(\"Ali\");\n        names.add(\"Ali\");\n        System.out.println(names.size() + \" \" + names);\n    }\n}\n// Java lesson 872: Set Interface",
        "خروجی نمونه:\n1 [Ali]\nتوضیح: مجموعه بدون عناصر تکراری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(873,
        "Queue Interface",
        "در این درس «Queue Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Queue Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Queue Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<Integer> queue = new ArrayDeque<>();\n        queue.offer(1);\n        queue.offer(2);\n        System.out.println(queue.poll() + \" \" + queue);\n    }\n}\n// Java lesson 873: Queue Interface",
        "خروجی نمونه:\n1 [2]\nتوضیح: عملیات صف در Collection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(874,
        "Deque Interface",
        "در این درس «Deque Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Deque Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Deque Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<String> deque = new ArrayDeque<>();\n        deque.addFirst(\"A\");\n        deque.addLast(\"B\");\n        System.out.println(deque);\n    }\n}\n// Java lesson 874: Deque Interface",
        "خروجی نمونه:\n[A, B]\nتوضیح: صف دوطرفه در Deque.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(875,
        "Map Interface",
        "در این درس «Map Interface» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Map Interface: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Map Interface: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> ages = new HashMap<>();\n        ages.put(\"Ali\", 25);\n        ages.put(\"Sara\", 30);\n        System.out.println(ages.get(\"Ali\") + \" \" + ages.size());\n    }\n}\n// Java lesson 875: Map Interface",
        "خروجی نمونه:\n25 2\nتوضیح: ذخیره و خواندن جفت کلید-مقدار در Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(876,
        "Collection Implementations",
        "در این درس «Collection Implementations» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Implementations: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Implementations: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"Java\", \"Collections\"));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 876: Collection Implementations",
        "خروجی نمونه:\n[Collections, Java]\nتوضیح: نمونه‌ای از کار با Collections Framework.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(877,
        "Mutable Collections",
        "در این درس «Mutable Collections» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Mutable Collections: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Mutable Collections: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"Java\", \"Collections\"));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 877: Mutable Collections",
        "خروجی نمونه:\n[Collections, Java]\nتوضیح: نمونه‌ای از کار با Collections Framework.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(878,
        "Immutable Collections",
        "در این درس «Immutable Collections» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Immutable Collections: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Immutable Collections: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = List.of(\"Java\", \"27\");\n        try {\n            list.add(\"X\");\n        } catch (UnsupportedOperationException e) {\n            System.out.println(\"لیست تغییرناپذیر است\");\n        }\n    }\n}\n// Java lesson 878: Immutable Collections",
        "خروجی نمونه:\nلیست تغییرناپذیر است\nتوضیح: ساخت مجموعه تغییرناپذیر و رفتار آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(879,
        "Unmodifiable Collections",
        "در این درس «Unmodifiable Collections» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Unmodifiable Collections: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Unmodifiable Collections: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = List.of(\"Java\", \"27\");\n        try {\n            list.add(\"X\");\n        } catch (UnsupportedOperationException e) {\n            System.out.println(\"لیست تغییرناپذیر است\");\n        }\n    }\n}\n// Java lesson 879: Unmodifiable Collections",
        "خروجی نمونه:\nلیست تغییرناپذیر است\nتوضیح: ساخت مجموعه تغییرناپذیر و رفتار آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(880,
        "Collection Factories",
        "در این درس «Collection Factories» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Factories: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Factories: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> set = Set.of(1, 2, 3);\n        Map<String, Integer> map = Map.of(\"a\", 1, \"b\", 2);\n        System.out.println(set + \" \" + map);\n    }\n}\n// Java lesson 880: Collection Factories",
        "خروجی نمونه:\n[1, 2, 3] {a=1, b=2}\nتوضیح: متدهای کارخانه‌ای ساخت مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(881,
        "List.of()",
        "در این درس «List.of()» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["List.of(): چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "List.of(): کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = List.of(\"Java\", \"27\", \"LTS\");\n        System.out.println(list + \" / \" + list.size());\n    }\n}\n// Java lesson 881: List.of()",
        "خروجی نمونه:\n[Java, 27, LTS] / 3\nتوضیح: ساخت لیست تغییرناپذیر با List.of.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(882,
        "Set.of()",
        "در این درس «Set.of()» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Set.of(): چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Set.of(): کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = Set.of(\"A\", \"B\", \"C\");\n        System.out.println(set.contains(\"B\") + \" / \" + set.size());\n    }\n}\n// Java lesson 882: Set.of()",
        "خروجی نمونه:\ntrue / 3\nتوضیح: ساخت مجموعه تغییرناپذیر با Set.of.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(883,
        "Map.of()",
        "در این درس «Map.of()» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Map.of(): چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Map.of(): کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = Map.of(\"one\", 1, \"two\", 2);\n        System.out.println(map.get(\"two\"));\n    }\n}\n// Java lesson 883: Map.of()",
        "خروجی نمونه:\n2\nتوضیح: ساخت نقشه تغییرناپذیر با Map.of.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(884,
        "Collection Operations",
        "در این درس «Collection Operations» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Operations: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Operations: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"Java\", \"Collections\"));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 884: Collection Operations",
        "خروجی نمونه:\n[Collections, Java]\nتوضیح: نمونه‌ای از کار با Collections Framework.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(885,
        "Adding Elements",
        "در این درس «Adding Elements» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Adding Elements: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Adding Elements: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add(\"A\");\n        list.add(1, \"B\");\n        System.out.println(list);\n    }\n}\n// Java lesson 885: Adding Elements",
        "خروجی نمونه:\n[A, B]\nتوضیح: افزودن عنصر به مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(886,
        "Removing Elements",
        "در این درس «Removing Elements» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Removing Elements: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Removing Elements: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> list = new ArrayList<>(List.of(1, 2, 3));\n        list.remove(Integer.valueOf(2));\n        System.out.println(list);\n    }\n}\n// Java lesson 886: Removing Elements",
        "خروجی نمونه:\n[1, 3]\nتوضیح: حذف عنصر از مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(887,
        "Searching Elements",
        "در این درس «Searching Elements» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Searching Elements: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Searching Elements: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = List.of(\"Java\", \"Python\");\n        System.out.println(list.indexOf(\"Python\"));\n    }\n}\n// Java lesson 887: Searching Elements",
        "خروجی نمونه:\n1\nتوضیح: جستجو در مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(888,
        "Checking Membership",
        "در این درس «Checking Membership» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Checking Membership: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Checking Membership: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> set = Set.of(\"A\", \"B\");\n        System.out.println(set.contains(\"B\"));\n    }\n}\n// Java lesson 888: Checking Membership",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی عضویت در مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(889,
        "Collection Size",
        "در این درس «Collection Size» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Size: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Size: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Collection<Integer> c = List.of(1, 2, 3);\n        System.out.println(c.size());\n    }\n}\n// Java lesson 889: Collection Size",
        "خروجی نمونه:\n3\nتوضیح: اندازه مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(890,
        "Collection Traversal",
        "در این درس «Collection Traversal» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Traversal: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Traversal: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (String s : List.of(\"x\", \"y\")) System.out.println(s);\n    }\n}\n// Java lesson 890: Collection Traversal",
        "خروجی نمونه:\nx\ny\nتوضیح: پیمایش مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(891,
        "Collection Equality",
        "در این درس «Collection Equality» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Equality: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Equality: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Set.of(1, 2).equals(Set.of(2, 1)));\n    }\n}\n// Java lesson 891: Collection Equality",
        "خروجی نمونه:\ntrue\nتوضیح: برابری مجموعه‌ها مستقل از ترتیب.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(892,
        "Collection Ordering",
        "در این درس «Collection Ordering» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Ordering: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Ordering: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(List.of(1, 2, 3));\n    }\n}\n// Java lesson 892: Collection Ordering",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: ترتیب در List حفظ می‌شود.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(893,
        "Collection Performance",
        "در این درس «Collection Performance» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collection Performance: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collection Performance: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> set = new HashSet<>();\n        for (int i = 0; i < 1000; i++) set.add(i);\n        System.out.println(set.contains(500));\n    }\n}\n// Java lesson 893: Collection Performance",
        "خروجی نمونه:\ntrue\nتوضیح: جستجوی سریع HashSet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

    add(894,
        "Collections Best Practices",
        "در این درس «Collections Best Practices» را بررسی می‌کنیم. این بخش به چارچوب Collections اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Collections Best Practices: چارچوب Collections: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Collections Best Practices: کاربرد چارچوب Collections در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چارچوب Collections با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"Java\", \"Collections\"));\n        Collections.sort(list);\n        System.out.println(list);\n    }\n}\n// Java lesson 894: Collections Best Practices",
        "خروجی نمونه:\n[Collections, Java]\nتوضیح: نمونه‌ای از کار با Collections Framework.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چارچوب Collections را با ورودی‌های مختلف بسنجید.",
        "java");

})();
