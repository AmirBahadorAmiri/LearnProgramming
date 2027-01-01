(function () {
    const add = javaGroup("37. Java Lambda Expressions and Functional Programming");

    add(1119,
        "Functional Programming in Java",
        "در این درس «Functional Programming in Java» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Functional Programming in Java: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Functional Programming in Java: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x + 1;\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1119: Functional Programming in Java",
        "خروجی نمونه:\n5\nتوضیح: مثال Function به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1120,
        "Lambda Expressions",
        "در این درس «Lambda Expressions» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda Expressions: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda Expressions: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<String> notEmpty = s -> !s.isEmpty();\n        System.out.println(notEmpty.test(\"Java\"));\n    }\n}\n// Java lesson 1120: Lambda Expressions",
        "خروجی نمونه:\ntrue\nتوضیح: نمونه‌ای از Lambda و برنامه‌نویسی تابعی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1121,
        "Lambda Syntax",
        "در این درس «Lambda Syntax» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda Syntax: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda Syntax: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<String> notEmpty = s -> !s.isEmpty();\n        System.out.println(notEmpty.test(\"Java\"));\n    }\n}\n// Java lesson 1121: Lambda Syntax",
        "خروجی نمونه:\ntrue\nتوضیح: نمونه‌ای از Lambda و برنامه‌نویسی تابعی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1122,
        "Lambda Parameters",
        "در این درس «Lambda Parameters» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda Parameters: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda Parameters: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<String> notEmpty = s -> !s.isEmpty();\n        System.out.println(notEmpty.test(\"Java\"));\n    }\n}\n// Java lesson 1122: Lambda Parameters",
        "خروجی نمونه:\ntrue\nتوضیح: نمونه‌ای از Lambda و برنامه‌نویسی تابعی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1123,
        "Lambda Return Values",
        "در این درس «Lambda Return Values» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda Return Values: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda Return Values: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> square = x -> x * x;\n        System.out.println(square.apply(6));\n    }\n}\n// Java lesson 1123: Lambda Return Values",
        "خروجی نمونه:\n36\nتوضیح: بدنه و مقدار بازگشتی lambda.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1124,
        "Single-Parameter Lambdas",
        "در این درس «Single-Parameter Lambdas» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Single-Parameter Lambdas: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Single-Parameter Lambdas: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> square = x -> x * x;\n        System.out.println(square.apply(5));\n    }\n}\n// Java lesson 1124: Single-Parameter Lambdas",
        "خروجی نمونه:\n25\nتوضیح: lambda تک‌پارامتری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1125,
        "Multi-Parameter Lambdas",
        "در این درس «Multi-Parameter Lambdas» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Multi-Parameter Lambdas: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Multi-Parameter Lambdas: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        BiFunction<Integer, Integer, Integer> add = (a, b) -> a + b;\n        System.out.println(add.apply(3, 4));\n    }\n}\n// Java lesson 1125: Multi-Parameter Lambdas",
        "خروجی نمونه:\n7\nتوضیح: lambda چندپارامتری.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1126,
        "Lambda Expression Bodies",
        "در این درس «Lambda Expression Bodies» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda Expression Bodies: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda Expression Bodies: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> square = x -> x * x;\n        System.out.println(square.apply(6));\n    }\n}\n// Java lesson 1126: Lambda Expression Bodies",
        "خروجی نمونه:\n36\nتوضیح: بدنه و مقدار بازگشتی lambda.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1127,
        "Block Lambdas",
        "در این درس «Block Lambdas» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Block Lambdas: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Block Lambdas: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> {\n            int y = x * 2;\n            return y + 1;\n        };\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1127: Block Lambdas",
        "خروجی نمونه:\n9\nتوضیح: بدنه بلوکی lambda.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1128,
        "Expression Lambdas",
        "در این درس «Expression Lambdas» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Expression Lambdas: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Expression Lambdas: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> square = x -> x * x;\n        System.out.println(square.apply(6));\n    }\n}\n// Java lesson 1128: Expression Lambdas",
        "خروجی نمونه:\n36\nتوضیح: بدنه و مقدار بازگشتی lambda.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1129,
        "Functional Interfaces",
        "در این درس «Functional Interfaces» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Functional Interfaces: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Functional Interfaces: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x + 1;\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1129: Functional Interfaces",
        "خروجی نمونه:\n5\nتوضیح: مثال Function به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1130,
        "@FunctionalInterface",
        "در این درس «@FunctionalInterface» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@FunctionalInterface: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "@FunctionalInterface: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x + 1;\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1130: @FunctionalInterface",
        "خروجی نمونه:\n5\nتوضیح: مثال Function به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1131,
        "Built-In Functional Interfaces",
        "در این درس «Built-In Functional Interfaces» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Built-In Functional Interfaces: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Built-In Functional Interfaces: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x + 1;\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1131: Built-In Functional Interfaces",
        "خروجی نمونه:\n5\nتوضیح: مثال Function به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1132,
        "Predicate",
        "در این درس «Predicate» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Predicate: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Predicate: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<Integer> p = x -> x > 0;\n        System.out.println(p.test(5));\n    }\n}\n// Java lesson 1132: Predicate",
        "خروجی نمونه:\ntrue\nتوضیح: مثال Predicate به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1133,
        "Function",
        "در این درس «Function» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Function: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Function: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x + 1;\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1133: Function",
        "خروجی نمونه:\n5\nتوضیح: مثال Function به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1134,
        "Consumer",
        "در این درس «Consumer» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Consumer: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Consumer: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Consumer<String> c = System.out::println;\n        c.accept(\"Java\");\n    }\n}\n// Java lesson 1134: Consumer",
        "خروجی نمونه:\nJava\nتوضیح: مثال Consumer به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1135,
        "Supplier",
        "در این درس «Supplier» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Supplier: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Supplier: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Supplier<String> s = () -> \"Java\";\n        System.out.println(s.get());\n    }\n}\n// Java lesson 1135: Supplier",
        "خروجی نمونه:\nJava\nتوضیح: مثال Supplier به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1136,
        "UnaryOperator",
        "در این درس «UnaryOperator» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["UnaryOperator: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "UnaryOperator: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        UnaryOperator<Integer> op = x -> x * 2;\n        System.out.println(op.apply(3));\n    }\n}\n// Java lesson 1136: UnaryOperator",
        "خروجی نمونه:\n6\nتوضیح: مثال UnaryOperator به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1137,
        "BinaryOperator",
        "در این درس «BinaryOperator» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BinaryOperator: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "BinaryOperator: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        BinaryOperator<Integer> op = (a, b) -> a + b;\n        System.out.println(op.apply(2, 3));\n    }\n}\n// Java lesson 1137: BinaryOperator",
        "خروجی نمونه:\n5\nتوضیح: مثال BinaryOperator به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1138,
        "BiPredicate",
        "در این درس «BiPredicate» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BiPredicate: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "BiPredicate: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        BiPredicate<Integer, Integer> p = (a, b) -> a > b;\n        System.out.println(p.test(5, 3));\n    }\n}\n// Java lesson 1138: BiPredicate",
        "خروجی نمونه:\ntrue\nتوضیح: مثال BiPredicate به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1139,
        "BiFunction",
        "در این درس «BiFunction» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BiFunction: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "BiFunction: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        BiFunction<Integer, Integer, Integer> f = (a, b) -> a * b;\n        System.out.println(f.apply(3, 4));\n    }\n}\n// Java lesson 1139: BiFunction",
        "خروجی نمونه:\n12\nتوضیح: مثال BiFunction به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1140,
        "BiConsumer",
        "در این درس «BiConsumer» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BiConsumer: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "BiConsumer: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        BiConsumer<String, Integer> c = (s, i) -> System.out.println(s + i);\n        c.accept(\"Java\", 27);\n    }\n}\n// Java lesson 1140: BiConsumer",
        "خروجی نمونه:\nJava27\nتوضیح: مثال BiConsumer به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1141,
        "Primitive Functional Interfaces",
        "در این درس «Primitive Functional Interfaces» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Primitive Functional Interfaces: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Primitive Functional Interfaces: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x + 1;\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1141: Primitive Functional Interfaces",
        "خروجی نمونه:\n5\nتوضیح: مثال Function به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1142,
        "IntFunction",
        "در این درس «IntFunction» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["IntFunction: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "IntFunction: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        IntFunction<String> f = x -> \"int:\" + x;\n        System.out.println(f.apply(7));\n    }\n}\n// Java lesson 1142: IntFunction",
        "خروجی نمونه:\nint:7\nتوضیح: مثال IntFunction به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1143,
        "LongFunction",
        "در این درس «LongFunction» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LongFunction: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "LongFunction: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LongFunction<String> f = x -> \"long:\" + x;\n        System.out.println(f.apply(5L));\n    }\n}\n// Java lesson 1143: LongFunction",
        "خروجی نمونه:\nlong:5\nتوضیح: مثال LongFunction به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1144,
        "DoubleFunction",
        "در این درس «DoubleFunction» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DoubleFunction: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "DoubleFunction: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        DoubleFunction<String> f = x -> \"double:\" + x;\n        System.out.println(f.apply(2.5));\n    }\n}\n// Java lesson 1144: DoubleFunction",
        "خروجی نمونه:\ndouble:2.5\nتوضیح: مثال DoubleFunction به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1145,
        "IntPredicate",
        "در این درس «IntPredicate» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["IntPredicate: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "IntPredicate: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        IntPredicate p = x -> x % 2 == 0;\n        System.out.println(p.test(4));\n    }\n}\n// Java lesson 1145: IntPredicate",
        "خروجی نمونه:\ntrue\nتوضیح: مثال IntPredicate به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1146,
        "LongPredicate",
        "در این درس «LongPredicate» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LongPredicate: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "LongPredicate: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LongPredicate p = x -> x > 0;\n        System.out.println(p.test(5L));\n    }\n}\n// Java lesson 1146: LongPredicate",
        "خروجی نمونه:\ntrue\nتوضیح: مثال LongPredicate به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1147,
        "DoublePredicate",
        "در این درس «DoublePredicate» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DoublePredicate: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "DoublePredicate: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        DoublePredicate p = x -> x > 0;\n        System.out.println(p.test(1.5));\n    }\n}\n// Java lesson 1147: DoublePredicate",
        "خروجی نمونه:\ntrue\nتوضیح: مثال DoublePredicate به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1148,
        "Method References",
        "در این درس «Method References» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Method References: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Method References: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> f = Integer::parseInt;\n        System.out.println(f.apply(\"42\"));\n    }\n}\n// Java lesson 1148: Method References",
        "خروجی نمونه:\n42\nتوضیح: ارجاع به متد static.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1149,
        "Static Method References",
        "در این درس «Static Method References» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Static Method References: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Static Method References: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> f = Integer::parseInt;\n        System.out.println(f.apply(\"42\"));\n    }\n}\n// Java lesson 1149: Static Method References",
        "خروجی نمونه:\n42\nتوضیح: ارجاع به متد static.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1150,
        "Instance Method References",
        "در این درس «Instance Method References» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Instance Method References: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Instance Method References: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> f = Integer::parseInt;\n        System.out.println(f.apply(\"42\"));\n    }\n}\n// Java lesson 1150: Instance Method References",
        "خروجی نمونه:\n42\nتوضیح: ارجاع به متد static.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1151,
        "Constructor References",
        "در این درس «Constructor References» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Constructor References: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Constructor References: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Supplier<StringBuilder> s = StringBuilder::new;\n        System.out.println(s.get().append(\"Java\"));\n    }\n}\n// Java lesson 1151: Constructor References",
        "خروجی نمونه:\nJava\nتوضیح: ارجاع به سازنده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1152,
        "Arbitrary Object Method References",
        "در این درس «Arbitrary Object Method References» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Arbitrary Object Method References: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Arbitrary Object Method References: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> f = Integer::parseInt;\n        System.out.println(f.apply(\"42\"));\n    }\n}\n// Java lesson 1152: Arbitrary Object Method References",
        "خروجی نمونه:\n42\nتوضیح: ارجاع به متد static.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1153,
        "Bound Method References",
        "در این درس «Bound Method References» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Bound Method References: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Bound Method References: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> f = Integer::parseInt;\n        System.out.println(f.apply(\"42\"));\n    }\n}\n// Java lesson 1153: Bound Method References",
        "خروجی نمونه:\n42\nتوضیح: ارجاع به متد static.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1154,
        "Unbound Method References",
        "در این درس «Unbound Method References» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Unbound Method References: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Unbound Method References: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<String, Integer> f = Integer::parseInt;\n        System.out.println(f.apply(\"42\"));\n    }\n}\n// Java lesson 1154: Unbound Method References",
        "خروجی نمونه:\n42\nتوضیح: ارجاع به متد static.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1155,
        "Variable Capture",
        "در این درس «Variable Capture» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Variable Capture: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Variable Capture: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int base = 10;\n        Function<Integer, Integer> add = x -> x + base;\n        System.out.println(add.apply(5));\n    }\n}\n// Java lesson 1155: Variable Capture",
        "خروجی نمونه:\n15\nتوضیح: گرفتن متغیر effectively final در lambda.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1156,
        "Effectively Final Variables",
        "در این درس «Effectively Final Variables» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Effectively Final Variables: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Effectively Final Variables: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int base = 10;\n        Function<Integer, Integer> add = x -> x + base;\n        System.out.println(add.apply(5));\n    }\n}\n// Java lesson 1156: Effectively Final Variables",
        "خروجی نمونه:\n15\nتوضیح: گرفتن متغیر effectively final در lambda.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1157,
        "Lambda Scope",
        "در این درس «Lambda Scope» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda Scope: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda Scope: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int base = 10;\n        Function<Integer, Integer> add = x -> x + base;\n        System.out.println(add.apply(5));\n    }\n}\n// Java lesson 1157: Lambda Scope",
        "خروجی نمونه:\n15\nتوضیح: گرفتن متغیر effectively final در lambda.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1158,
        "Lambda vs Anonymous Classes",
        "در این درس «Lambda vs Anonymous Classes» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda vs Anonymous Classes: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda vs Anonymous Classes: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Runnable a = new Runnable() { public void run() { System.out.println(\"کلاس بی‌نام\"); } };\n        Runnable b = () -> System.out.println(\"lambda\");\n        a.run(); b.run();\n    }\n}\n// Java lesson 1158: Lambda vs Anonymous Classes",
        "خروجی نمونه:\nکلاس بی‌نام\nlambda\nتوضیح: مقایسه lambda و کلاس بی‌نام.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1159,
        "Functional Composition",
        "در این درس «Functional Composition» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Functional Composition: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Functional Composition: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x + 1;\n        System.out.println(f.apply(4));\n    }\n}\n// Java lesson 1159: Functional Composition",
        "خروجی نمونه:\n5\nتوضیح: مثال Function به‌عنوان Functional Interface در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1160,
        "andThen()",
        "در این درس «andThen()» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["andThen(): مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "andThen(): نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x * 2;\n        Function<Integer, Integer> g = x -> x + 3;\n        System.out.println(f.andThen(g).apply(4));\n    }\n}\n// Java lesson 1160: andThen()",
        "خروجی نمونه:\n11\nتوضیح: ترکیب توابع با andThen.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1161,
        "compose()",
        "در این درس «compose()» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["compose(): مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "compose(): نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> f = x -> x * 2;\n        Function<Integer, Integer> g = x -> x + 3;\n        System.out.println(f.compose(g).apply(4));\n    }\n}\n// Java lesson 1161: compose()",
        "خروجی نمونه:\n14\nتوضیح: ترکیب توابع با compose.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1162,
        "and()",
        "در این درس «and()» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["and(): مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "and(): نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<Integer> p = x -> x > 0 && x < 10;\n        System.out.println(p.test(5));\n    }\n}\n// Java lesson 1162: and()",
        "خروجی نمونه:\ntrue\nتوضیح: ترکیب Predicateها با and.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1163,
        "or()",
        "در این درس «or()» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["or(): مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "or(): نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<Integer> p = x -> x < 0 || x > 10;\n        System.out.println(p.test(15));\n    }\n}\n// Java lesson 1163: or()",
        "خروجی نمونه:\ntrue\nتوضیح: ترکیب Predicateها با or.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1164,
        "negate()",
        "در این درس «negate()» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["negate(): مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "negate(): نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Predicate<Integer> p = x -> x > 0;\n        System.out.println(p.negate().test(5));\n    }\n}\n// Java lesson 1164: negate()",
        "خروجی نمونه:\nfalse\nتوضیح: نقیض Predicate با negate.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1165,
        "Lambda Best Practices",
        "در این درس «Lambda Best Practices» را بررسی می‌کنیم. در این بخش Lambda و برنامه‌نویسی تابعی را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Lambda Best Practices: مفاهیم اصلی Lambda و برنامه‌نویسی تابعی و قواعد پایه آن در Java.", "Lambda Best Practices: نکات عملی Lambda و برنامه‌نویسی تابعی برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Lambda و برنامه‌نویسی تابعی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = List.of(\"b\", \"a\");\n        names.stream().sorted().forEach(System.out::println);\n    }\n}\n// Java lesson 1165: Lambda Best Practices",
        "خروجی نمونه:\na\nb\nتوضیح: نکات نوشتن lambda خوانا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Lambda و برنامه‌نویسی تابعی را با ورودی‌های مختلف بسنجید.",
        "java");

})();
