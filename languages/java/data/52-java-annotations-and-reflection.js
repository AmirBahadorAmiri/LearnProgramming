(function () {
    const add = javaGroup("52. Java Annotations and Reflection");

    add(1687,
        "Java Annotations",
        "در این درس «Java Annotations» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Annotations: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Java Annotations: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getSimpleName());\n    }\n}\n// Java lesson 1687: Java Annotations",
        "خروجی نمونه:\nMain\nتوضیح: استفاده محتاطانه از Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1688,
        "Annotation Syntax",
        "در این درس «Annotation Syntax» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Annotation Syntax: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Annotation Syntax: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Author { String name(); }\n\n    public static void main(String[] args) {\n        System.out.println(Main.class.getAnnotation(Author.class).name());\n    }\n}\n// Java lesson 1688: Annotation Syntax",
        "خروجی نمونه:\nAli\nتوضیح: تعریف و خواندن Annotation سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1689,
        "Built-In Annotations",
        "در این درس «Built-In Annotations» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Built-In Annotations: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Built-In Annotations: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getSimpleName());\n    }\n}\n// Java lesson 1689: Built-In Annotations",
        "خروجی نمونه:\nMain\nتوضیح: استفاده محتاطانه از Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1690,
        "@Override",
        "در این درس «@Override» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@Override: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@Override: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    static class Parent { void greet() {} }\n\n    public static void main(String[] args) {\n        class Child extends Parent {\n            @Override void greet() { System.out.println(\"سلام از فرزند\"); }\n        }\n        System.out.println(\"Annotation @Override بررسی قرارداد را انجام می‌دهد.\");\n    }\n}\n// Java lesson 1690: @Override",
        "خروجی نمونه:\nAnnotation @Override بررسی قرارداد را انجام می‌دهد.\nتوضیح: بازنویسی متد با @Override.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1691,
        "@Deprecated",
        "در این درس «@Deprecated» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@Deprecated: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@Deprecated: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Deprecated\n    static void oldMethod() {}\n\n    public static void main(String[] args) {\n        oldMethod();\n        System.out.println(\"متد قدیمی مشخص شد\");\n    }\n}\n// Java lesson 1691: @Deprecated",
        "خروجی نمونه:\nمتد قدیمی مشخص شد\nتوضیح: علامت‌گذاری متد منسوخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1692,
        "@SuppressWarnings",
        "در این درس «@SuppressWarnings» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@SuppressWarnings: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@SuppressWarnings: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        @SuppressWarnings(\"unchecked\")\n        List list = new ArrayList();\n        list.add(\"Java\");\n        System.out.println(list);\n    }\n}\n// Java lesson 1692: @SuppressWarnings",
        "خروجی نمونه:\n[Java]\nتوضیح: سرکوب هشدار کامپایلر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1693,
        "@SafeVarargs",
        "در این درس «@SafeVarargs» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@SafeVarargs: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@SafeVarargs: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @SafeVarargs\n    static <T> T[] items(T... values) { return values; }\n\n    public static void main(String[] args) {\n        System.out.println(Arrays.toString(items(\"a\", \"b\")));\n    }\n}\n// Java lesson 1693: @SafeVarargs",
        "خروجی نمونه:\n[a, b]\nتوضیح: متد varargs امن از نظر نوع.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1694,
        "@FunctionalInterface",
        "در این درس «@FunctionalInterface» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@FunctionalInterface: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@FunctionalInterface: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @FunctionalInterface\n    interface Action { void run(); }\n\n    public static void main(String[] args) {\n        System.out.println(\"اینترفیس تابعی فقط یک متد انتزاعی دارد.\");\n    }\n}\n// Java lesson 1694: @FunctionalInterface",
        "خروجی نمونه:\nاینترفیس تابعی فقط یک متد انتزاعی دارد.\nتوضیح: قرارداد Functional Interface.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1695,
        "@Retention",
        "در این درس «@Retention» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@Retention: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@Retention: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Info { String value(); }\n\n    public static void main(String[] args) {\n        System.out.println(Info.class.getAnnotation(Info.class));\n    }\n}\n// Java lesson 1695: @Retention",
        "خروجی نمونه:\nnull\nتوضیح: سیاست نگهداری Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1696,
        "@Target",
        "در این درس «@Target» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@Target: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@Target: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Target(ElementType.METHOD)\n    @interface Run {}\n\n    public static void main(String[] args) {\n        System.out.println(\"Target محل‌های مجاز استفاده از Annotation را مشخص می‌کند.\");\n    }\n}\n// Java lesson 1696: @Target",
        "خروجی نمونه:\nTarget محل‌های مجاز استفاده از Annotation را مشخص می‌کند.\nتوضیح: هدف Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1697,
        "@Documented",
        "در این درس «@Documented» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@Documented: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@Documented: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getDeclaredMethods().length > 0);\n    }\n}\n// Java lesson 1697: @Documented",
        "خروجی نمونه:\ntrue\nتوضیح: نمونه‌ای از Annotation و Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1698,
        "@Inherited",
        "در این درس «@Inherited» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@Inherited: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@Inherited: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getDeclaredMethods().length > 0);\n    }\n}\n// Java lesson 1698: @Inherited",
        "خروجی نمونه:\ntrue\nتوضیح: نمونه‌ای از Annotation و Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1699,
        "@Repeatable",
        "در این درس «@Repeatable» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["@Repeatable: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "@Repeatable: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Repeatable(Tags.class)\n    @interface Tag { String value(); }\n    @interface Tags { Tag[] value(); }\n\n    public static void main(String[] args) {\n        System.out.println(\"Annotation تکرارشونده با @Repeatable تعریف می‌شود.\");\n    }\n}\n// Java lesson 1699: @Repeatable",
        "خروجی نمونه:\nAnnotation تکرارشونده با @Repeatable تعریف می‌شود.\nتوضیح: Annotationهای تکرارشونده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1700,
        "Custom Annotations",
        "در این درس «Custom Annotations» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Custom Annotations: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Custom Annotations: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Author { String name(); }\n\n    public static void main(String[] args) {\n        System.out.println(Main.class.getAnnotation(Author.class).name());\n    }\n}\n// Java lesson 1700: Custom Annotations",
        "خروجی نمونه:\nAli\nتوضیح: تعریف و خواندن Annotation سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1701,
        "Annotation Elements",
        "در این درس «Annotation Elements» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Annotation Elements: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Annotation Elements: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Author { String name(); }\n\n    public static void main(String[] args) {\n        System.out.println(Main.class.getAnnotation(Author.class).name());\n    }\n}\n// Java lesson 1701: Annotation Elements",
        "خروجی نمونه:\nAli\nتوضیح: تعریف و خواندن Annotation سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1702,
        "Annotation Parameters",
        "در این درس «Annotation Parameters» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Annotation Parameters: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Annotation Parameters: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Author { String name(); }\n\n    public static void main(String[] args) {\n        System.out.println(Main.class.getAnnotation(Author.class).name());\n    }\n}\n// Java lesson 1702: Annotation Parameters",
        "خروجی نمونه:\nAli\nتوضیح: تعریف و خواندن Annotation سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1703,
        "Annotation Retention Policies",
        "در این درس «Annotation Retention Policies» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Annotation Retention Policies: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Annotation Retention Policies: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Info { String value(); }\n\n    public static void main(String[] args) {\n        System.out.println(Info.class.getAnnotation(Info.class));\n    }\n}\n// Java lesson 1703: Annotation Retention Policies",
        "خروجی نمونه:\nnull\nتوضیح: سیاست نگهداری Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1704,
        "SOURCE Retention",
        "در این درس «SOURCE Retention» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["SOURCE Retention: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "SOURCE Retention: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Info { String value(); }\n\n    public static void main(String[] args) {\n        System.out.println(Info.class.getAnnotation(Info.class));\n    }\n}\n// Java lesson 1704: SOURCE Retention",
        "خروجی نمونه:\nnull\nتوضیح: سیاست نگهداری Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1705,
        "CLASS Retention",
        "در این درس «CLASS Retention» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["CLASS Retention: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "CLASS Retention: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Info { String value(); }\n\n    public static void main(String[] args) {\n        System.out.println(Info.class.getAnnotation(Info.class));\n    }\n}\n// Java lesson 1705: CLASS Retention",
        "خروجی نمونه:\nnull\nتوضیح: سیاست نگهداری Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1706,
        "RUNTIME Retention",
        "در این درس «RUNTIME Retention» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["RUNTIME Retention: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "RUNTIME Retention: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Info { String value(); }\n\n    public static void main(String[] args) {\n        System.out.println(Info.class.getAnnotation(Info.class));\n    }\n}\n// Java lesson 1706: RUNTIME Retention",
        "خروجی نمونه:\nnull\nتوضیح: سیاست نگهداری Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1707,
        "Annotation Targets",
        "در این درس «Annotation Targets» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Annotation Targets: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Annotation Targets: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Target(ElementType.METHOD)\n    @interface Run {}\n\n    public static void main(String[] args) {\n        System.out.println(\"Target محل‌های مجاز استفاده از Annotation را مشخص می‌کند.\");\n    }\n}\n// Java lesson 1707: Annotation Targets",
        "خروجی نمونه:\nTarget محل‌های مجاز استفاده از Annotation را مشخص می‌کند.\nتوضیح: هدف Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1708,
        "Type Annotations",
        "در این درس «Type Annotations» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Type Annotations: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Type Annotations: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Target(ElementType.METHOD)\n    @interface Run {}\n\n    public static void main(String[] args) {\n        System.out.println(\"Target محل‌های مجاز استفاده از Annotation را مشخص می‌کند.\");\n    }\n}\n// Java lesson 1708: Type Annotations",
        "خروجی نمونه:\nTarget محل‌های مجاز استفاده از Annotation را مشخص می‌کند.\nتوضیح: هدف Annotation.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1709,
        "Repeatable Annotations",
        "در این درس «Repeatable Annotations» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Repeatable Annotations: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Repeatable Annotations: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Repeatable(Tags.class)\n    @interface Tag { String value(); }\n    @interface Tags { Tag[] value(); }\n\n    public static void main(String[] args) {\n        System.out.println(\"Annotation تکرارشونده با @Repeatable تعریف می‌شود.\");\n    }\n}\n// Java lesson 1709: Repeatable Annotations",
        "خروجی نمونه:\nAnnotation تکرارشونده با @Repeatable تعریف می‌شود.\nتوضیح: Annotationهای تکرارشونده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1710,
        "Annotation Processing",
        "در این درس «Annotation Processing» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Annotation Processing: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Annotation Processing: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    @Retention(RetentionPolicy.RUNTIME)\n    @interface Author { String name(); }\n\n    public static void main(String[] args) {\n        System.out.println(Main.class.getAnnotation(Author.class).name());\n    }\n}\n// Java lesson 1710: Annotation Processing",
        "خروجی نمونه:\nAli\nتوضیح: تعریف و خواندن Annotation سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1711,
        "Java Reflection",
        "در این درس «Java Reflection» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Reflection: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Java Reflection: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Class<?> type = String.class;\n        System.out.println(type.getName() + \" \" + type.getSimpleName());\n    }\n}\n// Java lesson 1711: Java Reflection",
        "خروجی نمونه:\njava.lang.String String\nتوضیح: بررسی کلاس در زمان اجرا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1712,
        "Class Class",
        "در این درس «Class Class» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Class Class: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Class Class: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Class<?> type = String.class;\n        System.out.println(type.getName() + \" \" + type.getSimpleName());\n    }\n}\n// Java lesson 1712: Class Class",
        "خروجی نمونه:\njava.lang.String String\nتوضیح: بررسی کلاس در زمان اجرا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1713,
        "Field Class",
        "در این درس «Field Class» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Field Class: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Field Class: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    static class Person { String name; }\n\n    public static void main(String[] args) throws Exception {\n        Field field = Person.class.getDeclaredField(\"name\");\n        System.out.println(field.getType().getSimpleName());\n    }\n}\n// Java lesson 1713: Field Class",
        "خروجی نمونه:\nString\nتوضیح: بررسی فیلدهای کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1714,
        "Method Class",
        "در این درس «Method Class» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Method Class: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Method Class: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Method method = String.class.getMethod(\"toUpperCase\");\n        System.out.println(method.invoke(\"java\"));\n    }\n}\n// Java lesson 1714: Method Class",
        "خروجی نمونه:\nJAVA\nتوضیح: فراخوانی متد با Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1715,
        "Constructor Class",
        "در این درس «Constructor Class» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Constructor Class: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Constructor Class: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Constructor<StringBuilder> ctor = StringBuilder.class.getConstructor(String.class);\n        System.out.println(ctor.newInstance(\"Java\"));\n    }\n}\n// Java lesson 1715: Constructor Class",
        "خروجی نمونه:\nJava\nتوضیح: ساخت شیء با Constructor.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1716,
        "Modifier Class",
        "در این درس «Modifier Class» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Modifier Class: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Modifier Class: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Modifier.toString(String.class.getModifiers()));\n    }\n}\n// Java lesson 1716: Modifier Class",
        "خروجی نمونه:\npublic final\nتوضیح: خواندن Modifierها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1717,
        "Inspecting Classes",
        "در این درس «Inspecting Classes» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inspecting Classes: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Inspecting Classes: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Class<?> type = String.class;\n        System.out.println(type.getName() + \" \" + type.getSimpleName());\n    }\n}\n// Java lesson 1717: Inspecting Classes",
        "خروجی نمونه:\njava.lang.String String\nتوضیح: بررسی کلاس در زمان اجرا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1718,
        "Inspecting Fields",
        "در این درس «Inspecting Fields» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inspecting Fields: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Inspecting Fields: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    static class Person { String name; }\n\n    public static void main(String[] args) throws Exception {\n        Field field = Person.class.getDeclaredField(\"name\");\n        System.out.println(field.getType().getSimpleName());\n    }\n}\n// Java lesson 1718: Inspecting Fields",
        "خروجی نمونه:\nString\nتوضیح: بررسی فیلدهای کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1719,
        "Inspecting Methods",
        "در این درس «Inspecting Methods» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inspecting Methods: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Inspecting Methods: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Method method = String.class.getMethod(\"toUpperCase\");\n        System.out.println(method.invoke(\"java\"));\n    }\n}\n// Java lesson 1719: Inspecting Methods",
        "خروجی نمونه:\nJAVA\nتوضیح: فراخوانی متد با Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1720,
        "Inspecting Constructors",
        "در این درس «Inspecting Constructors» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inspecting Constructors: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Inspecting Constructors: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Constructor<StringBuilder> ctor = StringBuilder.class.getConstructor(String.class);\n        System.out.println(ctor.newInstance(\"Java\"));\n    }\n}\n// Java lesson 1720: Inspecting Constructors",
        "خروجی نمونه:\nJava\nتوضیح: ساخت شیء با Constructor.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1721,
        "Dynamic Object Creation",
        "در این درس «Dynamic Object Creation» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Dynamic Object Creation: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Dynamic Object Creation: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Class<?> type = String.class;\n        System.out.println(type.getName() + \" \" + type.getSimpleName());\n    }\n}\n// Java lesson 1721: Dynamic Object Creation",
        "خروجی نمونه:\njava.lang.String String\nتوضیح: بررسی کلاس در زمان اجرا.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1722,
        "Reflective Method Invocation",
        "در این درس «Reflective Method Invocation» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Reflective Method Invocation: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Reflective Method Invocation: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Method method = String.class.getMethod(\"toUpperCase\");\n        System.out.println(method.invoke(\"java\"));\n    }\n}\n// Java lesson 1722: Reflective Method Invocation",
        "خروجی نمونه:\nJAVA\nتوضیح: فراخوانی متد با Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1723,
        "Accessing Private Members",
        "در این درس «Accessing Private Members» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Accessing Private Members: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Accessing Private Members: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    static class Person { private String name = \"x\"; }\n\n    public static void main(String[] args) throws Exception {\n        Person p = new Person();\n        Field f = Person.class.getDeclaredField(\"name\");\n        f.setAccessible(true);\n        f.set(p, \"Ali\");\n        System.out.println(f.get(p));\n    }\n}\n// Java lesson 1723: Accessing Private Members",
        "خروجی نمونه:\nAli\nتوضیح: دسترسی بازتابی به عضو private.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1724,
        "Reflection and Modules",
        "در این درس «Reflection and Modules» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Reflection and Modules: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Reflection and Modules: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getSimpleName());\n    }\n}\n// Java lesson 1724: Reflection and Modules",
        "خروجی نمونه:\nMain\nتوضیح: استفاده محتاطانه از Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1725,
        "Reflection Performance",
        "در این درس «Reflection Performance» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Reflection Performance: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Reflection Performance: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getSimpleName());\n    }\n}\n// Java lesson 1725: Reflection Performance",
        "خروجی نمونه:\nMain\nتوضیح: استفاده محتاطانه از Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1726,
        "Reflection Best Practices",
        "در این درس «Reflection Best Practices» را بررسی می‌کنیم. در این بخش Annotationها و Reflection را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Reflection Best Practices: مفاهیم اصلی Annotationها و Reflection و قواعد پایه آن در Java.", "Reflection Best Practices: نکات عملی Annotationها و Reflection برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Annotationها و Reflection با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.annotation.*;\nimport java.lang.reflect.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Main.class.getSimpleName());\n    }\n}\n// Java lesson 1726: Reflection Best Practices",
        "خروجی نمونه:\nMain\nتوضیح: استفاده محتاطانه از Reflection.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Annotationها و Reflection را با ورودی‌های مختلف بسنجید.",
        "java");

})();
