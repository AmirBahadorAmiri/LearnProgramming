(function () {
    const add = javaGroup("36. Java Generics");

    add(1085,
        "Java Generics",
        "در این درس «Java Generics» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Generics: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Java Generics: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(1, 2, 3)));\n    }\n}\n// Java lesson 1085: Java Generics",
        "خروجی نمونه:\n1\nتوضیح: نمونه‌ای از Generics.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1086,
        "Generic Types",
        "در این درس «Generic Types» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Types: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Types: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        Box<String> box = new Box<>(\"Java\");\n        System.out.println(box.get());\n    }\n}\n// Java lesson 1086: Generic Types",
        "خروجی نمونه:\nJava\nتوضیح: کلاس Generic با پارامتر نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1087,
        "Generic Classes",
        "در این درس «Generic Classes» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Classes: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Classes: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        Box<String> box = new Box<>(\"Java\");\n        System.out.println(box.get());\n    }\n}\n// Java lesson 1087: Generic Classes",
        "خروجی نمونه:\nJava\nتوضیح: کلاس Generic با پارامتر نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1088,
        "Generic Interfaces",
        "در این درس «Generic Interfaces» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Interfaces: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Interfaces: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Comparator<String> cmp = (a, b) -> a.compareTo(b);\n        System.out.println(cmp.compare(\"a\", \"b\"));\n    }\n}\n// Java lesson 1088: Generic Interfaces",
        "خروجی نمونه:\n-1\nتوضیح: اینترفیس Generic مانند Comparator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1089,
        "Generic Methods",
        "در این درس «Generic Methods» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Methods: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Methods: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(\"Java\", \"27\")));\n    }\n}\n// Java lesson 1089: Generic Methods",
        "خروجی نمونه:\nJava\nتوضیح: متد Generic با استنتاج نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1090,
        "Generic Constructors",
        "در این درس «Generic Constructors» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Constructors: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Constructors: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        Box<Integer> box = new Box<>(42);\n        System.out.println(box.get());\n    }\n}\n// Java lesson 1090: Generic Constructors",
        "خروجی نمونه:\n42\nتوضیح: استفاده از diamond operator در سازنده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1091,
        "Type Parameters",
        "در این درس «Type Parameters» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Type Parameters: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Type Parameters: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(\"Java\", \"27\")));\n    }\n}\n// Java lesson 1091: Type Parameters",
        "خروجی نمونه:\nJava\nتوضیح: متد Generic با استنتاج نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1092,
        "Type Arguments",
        "در این درس «Type Arguments» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Type Arguments: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Type Arguments: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        Pair<String, Integer> pair = new Pair<>(\"age\", 25);\n        System.out.println(pair.first() + \"=\" + pair.second());\n    }\n}\n// Java lesson 1092: Type Arguments",
        "خروجی نمونه:\nage=25\nتوضیح: چند پارامتر نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1093,
        "Multiple Type Parameters",
        "در این درس «Multiple Type Parameters» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Multiple Type Parameters: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Multiple Type Parameters: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(\"Java\", \"27\")));\n    }\n}\n// Java lesson 1093: Multiple Type Parameters",
        "خروجی نمونه:\nJava\nتوضیح: متد Generic با استنتاج نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1094,
        "Bounded Type Parameters",
        "در این درس «Bounded Type Parameters» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Bounded Type Parameters: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Bounded Type Parameters: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(\"Java\", \"27\")));\n    }\n}\n// Java lesson 1094: Bounded Type Parameters",
        "خروجی نمونه:\nJava\nتوضیح: متد Generic با استنتاج نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1095,
        "Upper Bounds",
        "در این درس «Upper Bounds» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Upper Bounds: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Upper Bounds: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(max(List.of(1, 5, 3)));\n    }\n}\n// Java lesson 1095: Upper Bounds",
        "خروجی نمونه:\n5\nتوضیح: کران بالا با extends.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1096,
        "Lower Bounds",
        "در این درس «Lower Bounds» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Lower Bounds: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Lower Bounds: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<? super Integer> list = new ArrayList<Number>();\n        list.add(5);\n        System.out.println(list.get(0));\n    }\n}\n// Java lesson 1096: Lower Bounds",
        "خروجی نمونه:\n5\nتوضیح: کران پایین با super.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1097,
        "Wildcards",
        "در این درس «Wildcards» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Wildcards: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Wildcards: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<? extends Number> src = List.of(1, 2);\n        List<Number> dst = new ArrayList<>();\n        dst.addAll(src);\n        System.out.println(dst);\n    }\n}\n// Java lesson 1097: Wildcards",
        "خروجی نمونه:\n[1, 2]\nتوضیح: اصل PECS در wildcardها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1098,
        "Unbounded Wildcards",
        "در این درس «Unbounded Wildcards» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Unbounded Wildcards: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Unbounded Wildcards: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<?> list = List.of(\"a\", 1);\n        System.out.println(list.size());\n    }\n}\n// Java lesson 1098: Unbounded Wildcards",
        "خروجی نمونه:\n2\nتوضیح: wildcard بدون کران.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1099,
        "Upper-Bounded Wildcards",
        "در این درس «Upper-Bounded Wildcards» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Upper-Bounded Wildcards: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Upper-Bounded Wildcards: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(max(List.of(1, 5, 3)));\n    }\n}\n// Java lesson 1099: Upper-Bounded Wildcards",
        "خروجی نمونه:\n5\nتوضیح: کران بالا با extends.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1100,
        "Lower-Bounded Wildcards",
        "در این درس «Lower-Bounded Wildcards» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Lower-Bounded Wildcards: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Lower-Bounded Wildcards: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(max(List.of(1, 5, 3)));\n    }\n}\n// Java lesson 1100: Lower-Bounded Wildcards",
        "خروجی نمونه:\n5\nتوضیح: کران بالا با extends.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1101,
        "Generic Type Inference",
        "در این درس «Generic Type Inference» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Type Inference: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Type Inference: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(\"Java\", \"27\")));\n    }\n}\n// Java lesson 1101: Generic Type Inference",
        "خروجی نمونه:\nJava\nتوضیح: متد Generic با استنتاج نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1102,
        "Diamond Operator",
        "در این درس «Diamond Operator» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Diamond Operator: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Diamond Operator: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        Box<Integer> box = new Box<>(42);\n        System.out.println(box.get());\n    }\n}\n// Java lesson 1102: Diamond Operator",
        "خروجی نمونه:\n42\nتوضیح: استفاده از diamond operator در سازنده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1103,
        "Generic Inheritance",
        "در این درس «Generic Inheritance» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Inheritance: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Inheritance: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Number> numbers = new ArrayList<>();\n        numbers.add(1);\n        System.out.println(numbers);\n    }\n}\n// Java lesson 1103: Generic Inheritance",
        "خروجی نمونه:\n[1]\nتوضیح: رفتار تغییرپذیری نوع‌های Generic.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1104,
        "Generic Subtypes",
        "در این درس «Generic Subtypes» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Subtypes: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Subtypes: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Number> numbers = new ArrayList<>();\n        numbers.add(1);\n        System.out.println(numbers);\n    }\n}\n// Java lesson 1104: Generic Subtypes",
        "خروجی نمونه:\n[1]\nتوضیح: رفتار تغییرپذیری نوع‌های Generic.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1105,
        "Invariance",
        "در این درس «Invariance» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Invariance: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Invariance: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Number> numbers = new ArrayList<>();\n        numbers.add(1);\n        System.out.println(numbers);\n    }\n}\n// Java lesson 1105: Invariance",
        "خروجی نمونه:\n[1]\nتوضیح: رفتار تغییرپذیری نوع‌های Generic.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1106,
        "Covariance Concepts",
        "در این درس «Covariance Concepts» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Covariance Concepts: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Covariance Concepts: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Number> numbers = new ArrayList<>();\n        numbers.add(1);\n        System.out.println(numbers);\n    }\n}\n// Java lesson 1106: Covariance Concepts",
        "خروجی نمونه:\n[1]\nتوضیح: رفتار تغییرپذیری نوع‌های Generic.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1107,
        "Contravariance Concepts",
        "در این درس «Contravariance Concepts» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Contravariance Concepts: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Contravariance Concepts: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Number> numbers = new ArrayList<>();\n        numbers.add(1);\n        System.out.println(numbers);\n    }\n}\n// Java lesson 1107: Contravariance Concepts",
        "خروجی نمونه:\n[1]\nتوضیح: رفتار تغییرپذیری نوع‌های Generic.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1108,
        "PECS Principle",
        "در این درس «PECS Principle» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["PECS Principle: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "PECS Principle: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<? extends Number> src = List.of(1, 2);\n        List<Number> dst = new ArrayList<>();\n        dst.addAll(src);\n        System.out.println(dst);\n    }\n}\n// Java lesson 1108: PECS Principle",
        "خروجی نمونه:\n[1, 2]\nتوضیح: اصل PECS در wildcardها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1109,
        "Type Erasure",
        "در این درس «Type Erasure» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Type Erasure: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Type Erasure: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        Box<String> box = new Box<>(\"Java\");\n        System.out.println(box.get().getClass().getSimpleName());\n    }\n}\n// Java lesson 1109: Type Erasure",
        "خروجی نمونه:\nString\nتوضیح: پاک شدن اطلاعات نوع در runtime.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1110,
        "Raw Types",
        "در این درس «Raw Types» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Raw Types: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Raw Types: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List raw = new ArrayList();\n        raw.add(\"Java\");\n        System.out.println(raw.get(0));\n    }\n}\n// Java lesson 1110: Raw Types",
        "خروجی نمونه:\nJava\nتوضیح: نوع خام بدون پارامتر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1111,
        "Heap Pollution",
        "در این درس «Heap Pollution» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Heap Pollution: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Heap Pollution: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Genericها در runtime پاک می‌شوند و برخی عملیات محدودند.\");\n    }\n}\n// Java lesson 1111: Heap Pollution",
        "خروجی نمونه:\nGenericها در runtime پاک می‌شوند و برخی عملیات محدودند.\nتوضیح: محدودیت‌های Genericها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1112,
        "Reifiable Types",
        "در این درس «Reifiable Types» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Reifiable Types: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Reifiable Types: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Genericها در runtime پاک می‌شوند و برخی عملیات محدودند.\");\n    }\n}\n// Java lesson 1112: Reifiable Types",
        "خروجی نمونه:\nGenericها در runtime پاک می‌شوند و برخی عملیات محدودند.\nتوضیح: محدودیت‌های Genericها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1113,
        "Non-Reifiable Types",
        "در این درس «Non-Reifiable Types» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Non-Reifiable Types: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Non-Reifiable Types: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Genericها در runtime پاک می‌شوند و برخی عملیات محدودند.\");\n    }\n}\n// Java lesson 1113: Non-Reifiable Types",
        "خروجی نمونه:\nGenericها در runtime پاک می‌شوند و برخی عملیات محدودند.\nتوضیح: محدودیت‌های Genericها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1114,
        "Generic Arrays",
        "در این درس «Generic Arrays» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Arrays: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Arrays: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String>[] lists = (List<String>[]) new List[]{List.of(\"a\")};\n        System.out.println(lists[0]);\n    }\n}\n// Java lesson 1114: Generic Arrays",
        "خروجی نمونه:\n[a]\nتوضیح: ساخت آرایه Generic با cast.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1115,
        "Generic Restrictions",
        "در این درس «Generic Restrictions» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Restrictions: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Restrictions: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Genericها در runtime پاک می‌شوند و برخی عملیات محدودند.\");\n    }\n}\n// Java lesson 1115: Generic Restrictions",
        "خروجی نمونه:\nGenericها در runtime پاک می‌شوند و برخی عملیات محدودند.\nتوضیح: محدودیت‌های Genericها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1116,
        "Generic Records",
        "در این درس «Generic Records» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Records: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Records: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        Pair<String, Integer> pair = new Pair<>(\"Java\", 27);\n        System.out.println(pair);\n    }\n}\n// Java lesson 1116: Generic Records",
        "خروجی نمونه:\nPair[first=Java, second=27]\nتوضیح: record با پارامتر نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1117,
        "Generic Methods with Varargs",
        "در این درس «Generic Methods with Varargs» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generic Methods with Varargs: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generic Methods with Varargs: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(\"Java\", \"27\")));\n    }\n}\n// Java lesson 1117: Generic Methods with Varargs",
        "خروجی نمونه:\nJava\nتوضیح: متد Generic با استنتاج نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1118,
        "Generics Best Practices",
        "در این درس «Generics Best Practices» را بررسی می‌کنیم. در ادامه Generics را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Generics Best Practices: شناخت مفاهیم بنیادی Generics و تفاوت آن با مفاهیم نزدیک.", "Generics Best Practices: الگوهای درست استفاده از Generics و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Generics با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    static <T> T first(List<T> list) { return list.get(0); }\n    static <T extends Comparable<T>> T max(List<T> list) { return Collections.max(list); }\n    static class Box<T> { T value; Box(T value) { this.value = value; } T get() { return value; } }\n    record Pair<A, B>(A first, B second) {}\n\n    public static void main(String[] args) {\n        System.out.println(first(List.of(1, 2, 3)));\n    }\n}\n// Java lesson 1118: Generics Best Practices",
        "خروجی نمونه:\n1\nتوضیح: نمونه‌ای از Generics.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Generics را با ورودی‌های مختلف بسنجید.",
        "java");

})();
