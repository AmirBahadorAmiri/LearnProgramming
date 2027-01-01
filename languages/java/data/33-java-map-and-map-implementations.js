(function () {
    const add = javaGroup("33. Java Map and Map Implementations");

    add(974,
        "Java Map",
        "در این درس «Java Map» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Map: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Java Map: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Java\", 27);\n        System.out.println(map);\n    }\n}\n// Java lesson 974: Java Map",
        "خروجی نمونه:\n{Java=27}\nتوضیح: نمونه‌ای از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(975,
        "Map Interface",
        "در این درس «Map Interface» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Map Interface: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Map Interface: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Java\", 27);\n        System.out.println(map);\n    }\n}\n// Java lesson 975: Map Interface",
        "خروجی نمونه:\n{Java=27}\nتوضیح: نمونه‌ای از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(976,
        "HashMap",
        "در این درس «HashMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["HashMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "HashMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Java\", 27);\n        System.out.println(map);\n    }\n}\n// Java lesson 976: HashMap",
        "خروجی نمونه:\n{Java=27}\nتوضیح: نمونه‌ای از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(977,
        "Creating a HashMap",
        "در این درس «Creating a HashMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Creating a HashMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Creating a HashMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Java\", 27);\n        System.out.println(map);\n    }\n}\n// Java lesson 977: Creating a HashMap",
        "خروجی نمونه:\n{Java=27}\nتوضیح: نمونه‌ای از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(978,
        "Adding Key-Value Pairs",
        "در این درس «Adding Key-Value Pairs» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Adding Key-Value Pairs: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Adding Key-Value Pairs: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Java\", 27);\n        System.out.println(map);\n    }\n}\n// Java lesson 978: Adding Key-Value Pairs",
        "خروجی نمونه:\n{Java=27}\nتوضیح: نمونه‌ای از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(979,
        "Accessing Map Values",
        "در این درس «Accessing Map Values» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Accessing Map Values: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Accessing Map Values: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = Map.of(\"a\", 1);\n        System.out.println(map.containsKey(\"a\") + \" \" + map.containsValue(1));\n    }\n}\n// Java lesson 979: Accessing Map Values",
        "خروجی نمونه:\ntrue true\nتوضیح: بررسی وجود کلید و مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(980,
        "Updating Map Values",
        "در این درس «Updating Map Values» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Updating Map Values: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Updating Map Values: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>(Map.of(\"a\", 1));\n        map.put(\"a\", 2);\n        System.out.println(map.get(\"a\"));\n    }\n}\n// Java lesson 980: Updating Map Values",
        "خروجی نمونه:\n2\nتوضیح: به‌روزرسانی مقدار کلید.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(981,
        "Removing Map Entries",
        "در این درس «Removing Map Entries» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Removing Map Entries: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Removing Map Entries: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>(Map.of(\"a\", 1));\n        map.remove(\"a\");\n        System.out.println(map);\n    }\n}\n// Java lesson 981: Removing Map Entries",
        "خروجی نمونه:\n{}\nتوضیح: حذف کلید از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(982,
        "Checking Keys",
        "در این درس «Checking Keys» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Checking Keys: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Checking Keys: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = Map.of(\"a\", 1);\n        System.out.println(map.containsKey(\"a\") + \" \" + map.containsValue(1));\n    }\n}\n// Java lesson 982: Checking Keys",
        "خروجی نمونه:\ntrue true\nتوضیح: بررسی وجود کلید و مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(983,
        "Checking Values",
        "در این درس «Checking Values» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Checking Values: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Checking Values: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = Map.of(\"a\", 1);\n        System.out.println(map.containsKey(\"a\") + \" \" + map.containsValue(1));\n    }\n}\n// Java lesson 983: Checking Values",
        "خروجی نمونه:\ntrue true\nتوضیح: بررسی وجود کلید و مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(984,
        "Map Size",
        "در این درس «Map Size» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Map Size: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Map Size: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Map.of(\"a\", 1, \"b\", 2).size());\n    }\n}\n// Java lesson 984: Map Size",
        "خروجی نمونه:\n2\nتوضیح: اندازه Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(985,
        "Map Iteration",
        "در این درس «Map Iteration» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Map Iteration: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Map Iteration: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = Map.of(\"a\", 1);\n        for (String key : map.keySet()) System.out.println(key);\n    }\n}\n// Java lesson 985: Map Iteration",
        "خروجی نمونه:\na\nتوضیح: پیمایش کلیدها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(986,
        "keySet()",
        "در این درس «keySet()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["keySet(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "keySet(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Map.of(\"a\", 1, \"b\", 2).keySet());\n    }\n}\n// Java lesson 986: keySet()",
        "خروجی نمونه:\n[a, b]\nتوضیح: گرفتن کلیدهای Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(987,
        "values()",
        "در این درس «values()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["values(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "values(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Map.of(\"a\", 1, \"b\", 2).values());\n    }\n}\n// Java lesson 987: values()",
        "خروجی نمونه:\n[1, 2]\nتوضیح: گرفتن مقادیر Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(988,
        "entrySet()",
        "در این درس «entrySet()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["entrySet(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "entrySet(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (Map.Entry<String, Integer> e : Map.of(\"a\", 1).entrySet()) System.out.println(e.getKey() + \":\" + e.getValue());\n    }\n}\n// Java lesson 988: entrySet()",
        "خروجی نمونه:\na:1\nتوضیح: پیمایش جفت‌های Map با entrySet.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(989,
        "get()",
        "در این درس «get()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["get(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "get(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Map.of(\"a\", 1).get(\"a\"));\n    }\n}\n// Java lesson 989: get()",
        "خروجی نمونه:\n1\nتوضیح: خواندن مقدار با get.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(990,
        "getOrDefault()",
        "در این درس «getOrDefault()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["getOrDefault(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "getOrDefault(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = Map.of(\"a\", 1);\n        System.out.println(map.getOrDefault(\"b\", 0));\n    }\n}\n// Java lesson 990: getOrDefault()",
        "خروجی نمونه:\n0\nتوضیح: مقدار پیش‌فرض برای کلید ناموجود.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(991,
        "put()",
        "در این درس «put()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["put(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "put(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"a\", 1);\n        System.out.println(map);\n    }\n}\n// Java lesson 991: put()",
        "خروجی نمونه:\n{a=1}\nتوضیح: افزودن جفت کلید-مقدار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(992,
        "putIfAbsent()",
        "در این درس «putIfAbsent()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["putIfAbsent(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "putIfAbsent(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.putIfAbsent(\"a\", 1);\n        map.putIfAbsent(\"a\", 2);\n        System.out.println(map);\n    }\n}\n// Java lesson 992: putIfAbsent()",
        "خروجی نمونه:\n{a=1}\nتوضیح: افزودن تنها در صورت نبود کلید.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(993,
        "replace()",
        "در این درس «replace()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["replace(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "replace(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>(Map.of(\"a\", 1));\n        map.replace(\"a\", 9);\n        System.out.println(map);\n    }\n}\n// Java lesson 993: replace()",
        "خروجی نمونه:\n{a=9}\nتوضیح: جایگزینی مقدار کلید موجود.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(994,
        "replaceAll()",
        "در این درس «replaceAll()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["replaceAll(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "replaceAll(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>(Map.of(\"a\", 1));\n        map.replaceAll((k, v) -> v + 10);\n        System.out.println(map);\n    }\n}\n// Java lesson 994: replaceAll()",
        "خروجی نمونه:\n{a=11}\nتوضیح: تغییر همه مقادیر Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(995,
        "compute()",
        "در این درس «compute()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["compute(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "compute(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>(Map.of(\"a\", 1));\n        map.compute(\"a\", (k, v) -> v == null ? 1 : v * 2);\n        System.out.println(map);\n    }\n}\n// Java lesson 995: compute()",
        "خروجی نمونه:\n{a=2}\nتوضیح: محاسبه مقدار جدید برای کلید.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(996,
        "computeIfAbsent()",
        "در این درس «computeIfAbsent()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["computeIfAbsent(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "computeIfAbsent(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, List<String>> map = new HashMap<>();\n        map.computeIfAbsent(\"a\", k -> new ArrayList<>()).add(\"x\");\n        System.out.println(map);\n    }\n}\n// Java lesson 996: computeIfAbsent()",
        "خروجی نمونه:\n{a=[x]}\nتوضیح: ساخت مقدار در صورت نبود کلید.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(997,
        "computeIfPresent()",
        "در این درس «computeIfPresent()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["computeIfPresent(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "computeIfPresent(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>(Map.of(\"a\", 1));\n        map.computeIfPresent(\"a\", (k, v) -> v + 1);\n        System.out.println(map);\n    }\n}\n// Java lesson 997: computeIfPresent()",
        "خروجی نمونه:\n{a=2}\nتوضیح: به‌روزرسانی مقدار موجود.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(998,
        "merge()",
        "در این درس «merge()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["merge(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "merge(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>(Map.of(\"a\", 1));\n        map.merge(\"a\", 2, Integer::sum);\n        System.out.println(map);\n    }\n}\n// Java lesson 998: merge()",
        "خروجی نمونه:\n{a=3}\nتوضیح: ادغام مقدار با merge.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(999,
        "forEach()",
        "در این درس «forEach()» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["forEach(): شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "forEach(): الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map.of(\"a\", 1, \"b\", 2).forEach((k, v) -> System.out.println(k + \"=\" + v));\n    }\n}\n// Java lesson 999: forEach()",
        "خروجی نمونه:\na=1\nb=2\nتوضیح: پیمایش Map با forEach.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1000,
        "HashMap Internal Structure",
        "در این درس «HashMap Internal Structure» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["HashMap Internal Structure: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "HashMap Internal Structure: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"key\", 1);\n        System.out.println(map.get(\"key\"));\n    }\n}\n// Java lesson 1000: HashMap Internal Structure",
        "خروجی نمونه:\n1\nتوضیح: ساختار داخلی و هش در HashMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1001,
        "Hashing and Collisions",
        "در این درس «Hashing and Collisions» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Hashing and Collisions: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Hashing and Collisions: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"key\", 1);\n        System.out.println(map.get(\"key\"));\n    }\n}\n// Java lesson 1001: Hashing and Collisions",
        "خروجی نمونه:\n1\nتوضیح: ساختار داخلی و هش در HashMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1002,
        "LinkedHashMap",
        "در این درس «LinkedHashMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["LinkedHashMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "LinkedHashMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new LinkedHashMap<>();\n        map.put(\"b\", 2); map.put(\"a\", 1);\n        System.out.println(map);\n    }\n}\n// Java lesson 1002: LinkedHashMap",
        "خروجی نمونه:\n{b=2, a=1}\nتوضیح: حفظ ترتیب در LinkedHashMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1003,
        "Insertion Order",
        "در این درس «Insertion Order» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Insertion Order: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Insertion Order: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Java\", 27);\n        System.out.println(map);\n    }\n}\n// Java lesson 1003: Insertion Order",
        "خروجی نمونه:\n{Java=27}\nتوضیح: نمونه‌ای از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1004,
        "Access Order",
        "در این درس «Access Order» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Access Order: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Access Order: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedHashMap<String, Integer> map = new LinkedHashMap<>(16, 0.75f, true);\n        map.put(\"a\", 1); map.put(\"b\", 2);\n        map.get(\"a\");\n        System.out.println(map);\n    }\n}\n// Java lesson 1004: Access Order",
        "خروجی نمونه:\n{b=2, a=1}\nتوضیح: ترتیب دسترسی در LinkedHashMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1005,
        "TreeMap",
        "در این درس «TreeMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["TreeMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "TreeMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<Integer, String> map = new TreeMap<>();\n        map.put(3, \"c\"); map.put(1, \"a\");\n        System.out.println(map);\n    }\n}\n// Java lesson 1005: TreeMap",
        "خروجی نمونه:\n{1=a, 3=c}\nتوضیح: نقشه مرتب با TreeMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1006,
        "Sorted Maps",
        "در این درس «Sorted Maps» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Sorted Maps: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Sorted Maps: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<Integer, String> map = new TreeMap<>();\n        map.put(3, \"c\"); map.put(1, \"a\");\n        System.out.println(map);\n    }\n}\n// Java lesson 1006: Sorted Maps",
        "خروجی نمونه:\n{1=a, 3=c}\nتوضیح: نقشه مرتب با TreeMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1007,
        "NavigableMap",
        "در این درس «NavigableMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["NavigableMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "NavigableMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<Integer, String> map = new TreeMap<>();\n        map.put(3, \"c\"); map.put(1, \"a\");\n        System.out.println(map);\n    }\n}\n// Java lesson 1007: NavigableMap",
        "خروجی نمونه:\n{1=a, 3=c}\nتوضیح: نقشه مرتب با TreeMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1008,
        "EnumMap",
        "در این درس «EnumMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["EnumMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "EnumMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        EnumMap<DayOfWeek, String> map = new EnumMap<>(DayOfWeek.class);\n        map.put(DayOfWeek.MONDAY, \"شروع هفته\");\n        System.out.println(map);\n    }\n}\n// Java lesson 1008: EnumMap",
        "خروجی نمونه:\n{MONDAY=شروع هفته}\nتوضیح: نقشه ویژه Enumها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1009,
        "WeakHashMap",
        "در این درس «WeakHashMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["WeakHashMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "WeakHashMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        WeakHashMap<String, Integer> map = new WeakHashMap<>();\n        map.put(\"k\", 1);\n        System.out.println(map.get(\"k\"));\n    }\n}\n// Java lesson 1009: WeakHashMap",
        "خروجی نمونه:\n1\nتوضیح: کلیدهای ضعیف در WeakHashMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1010,
        "IdentityHashMap",
        "در این درس «IdentityHashMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["IdentityHashMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "IdentityHashMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        IdentityHashMap<String, Integer> map = new IdentityHashMap<>();\n        map.put(new String(\"a\"), 1);\n        System.out.println(map.size());\n    }\n}\n// Java lesson 1010: IdentityHashMap",
        "خروجی نمونه:\n1\nتوضیح: مقایسه کلید با == در IdentityHashMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1011,
        "ConcurrentHashMap",
        "در این درس «ConcurrentHashMap» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ConcurrentHashMap: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "ConcurrentHashMap: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();\n        map.put(\"A\", 1);\n        System.out.println(map.get(\"A\"));\n    }\n}\n// Java lesson 1011: ConcurrentHashMap",
        "خروجی نمونه:\n1\nتوضیح: نقشه امن برای همروندی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1012,
        "Hashtable",
        "در این درس «Hashtable» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Hashtable: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Hashtable: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Hashtable<String, Integer> table = new Hashtable<>();\n        table.put(\"A\", 1);\n        System.out.println(table.get(\"A\"));\n    }\n}\n// Java lesson 1012: Hashtable",
        "خروجی نمونه:\n1\nتوضیح: نقشه قدیمی همگام‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1013,
        "HashMap vs Hashtable",
        "در این درس «HashMap vs Hashtable» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["HashMap vs Hashtable: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "HashMap vs Hashtable: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Hashtable<String, Integer> table = new Hashtable<>();\n        table.put(\"A\", 1);\n        System.out.println(table.get(\"A\"));\n    }\n}\n// Java lesson 1013: HashMap vs Hashtable",
        "خروجی نمونه:\n1\nتوضیح: نقشه قدیمی همگام‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1014,
        "Map Performance",
        "در این درس «Map Performance» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Map Performance: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Map Performance: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < 1000; i++) map.put(i, i * 2);\n        System.out.println(map.get(500));\n    }\n}\n// Java lesson 1014: Map Performance",
        "خروجی نمونه:\n1000\nتوضیح: کارایی جستجوی HashMap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1015,
        "Map Best Practices",
        "در این درس «Map Best Practices» را بررسی می‌کنیم. در ادامه Map و پیاده‌سازی‌های آن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Map Best Practices: شناخت مفاهیم بنیادی Map و پیاده‌سازی‌های آن و تفاوت آن با مفاهیم نزدیک.", "Map Best Practices: الگوهای درست استفاده از Map و پیاده‌سازی‌های آن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Map و پیاده‌سازی‌های آن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.time.DayOfWeek;\nimport java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> map = new HashMap<>();\n        map.put(\"Java\", 27);\n        System.out.println(map);\n    }\n}\n// Java lesson 1015: Map Best Practices",
        "خروجی نمونه:\n{Java=27}\nتوضیح: نمونه‌ای از Map.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Map و پیاده‌سازی‌های آن را با ورودی‌های مختلف بسنجید.",
        "java");

})();
