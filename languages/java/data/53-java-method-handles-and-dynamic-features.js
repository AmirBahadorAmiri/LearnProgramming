(function () {
    const add = javaGroup("53. Java Method Handles and Dynamic Features");

    add(1727,
        "Method Handles",
        "در این درس «Method Handles» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Method Handles: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Method Handles: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Throwable {\n        MethodHandles.Lookup lookup = MethodHandles.lookup();\n        MethodHandle handle = lookup.findStatic(Integer.class, \"parseInt\", MethodType.methodType(int.class, String.class));\n        System.out.println((int) handle.invoke(\"42\"));\n    }\n}\n// Java lesson 1727: Method Handles",
        "خروجی نمونه:\n42\nتوضیح: فراخوانی متد با MethodHandle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1728,
        "MethodHandle Class",
        "در این درس «MethodHandle Class» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["MethodHandle Class: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "MethodHandle Class: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Throwable {\n        MethodHandles.Lookup lookup = MethodHandles.lookup();\n        MethodHandle handle = lookup.findStatic(Integer.class, \"parseInt\", MethodType.methodType(int.class, String.class));\n        System.out.println((int) handle.invoke(\"42\"));\n    }\n}\n// Java lesson 1728: MethodHandle Class",
        "خروجی نمونه:\n42\nتوضیح: فراخوانی متد با MethodHandle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1729,
        "MethodHandles Lookup",
        "در این درس «MethodHandles Lookup» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["MethodHandles Lookup: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "MethodHandles Lookup: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Throwable {\n        MethodHandles.Lookup lookup = MethodHandles.lookup();\n        MethodHandle handle = lookup.findStatic(Integer.class, \"parseInt\", MethodType.methodType(int.class, String.class));\n        System.out.println((int) handle.invoke(\"42\"));\n    }\n}\n// Java lesson 1729: MethodHandles Lookup",
        "خروجی نمونه:\n42\nتوضیح: فراخوانی متد با MethodHandle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1730,
        "MethodType",
        "در این درس «MethodType» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["MethodType: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "MethodType: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(MethodType.methodType(int.class, String.class));\n    }\n}\n// Java lesson 1730: MethodType",
        "خروجی نمونه:\n(String)int\nتوضیح: توصیف نوع متد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1731,
        "Finding Method Handles",
        "در این درس «Finding Method Handles» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Finding Method Handles: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Finding Method Handles: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Throwable {\n        MethodHandles.Lookup lookup = MethodHandles.lookup();\n        MethodHandle handle = lookup.findStatic(Integer.class, \"parseInt\", MethodType.methodType(int.class, String.class));\n        System.out.println((int) handle.invoke(\"42\"));\n    }\n}\n// Java lesson 1731: Finding Method Handles",
        "خروجی نمونه:\n42\nتوضیح: فراخوانی متد با MethodHandle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1732,
        "Invoking Method Handles",
        "در این درس «Invoking Method Handles» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Invoking Method Handles: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Invoking Method Handles: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Throwable {\n        MethodHandles.Lookup lookup = MethodHandles.lookup();\n        MethodHandle handle = lookup.findStatic(Integer.class, \"parseInt\", MethodType.methodType(int.class, String.class));\n        System.out.println((int) handle.invoke(\"42\"));\n    }\n}\n// Java lesson 1732: Invoking Method Handles",
        "خروجی نمونه:\n42\nتوضیح: فراخوانی متد با MethodHandle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1733,
        "MethodHandle Combinators",
        "در این درس «MethodHandle Combinators» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["MethodHandle Combinators: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "MethodHandle Combinators: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Throwable {\n        MethodHandles.Lookup lookup = MethodHandles.lookup();\n        MethodHandle handle = lookup.findStatic(Integer.class, \"parseInt\", MethodType.methodType(int.class, String.class));\n        System.out.println((int) handle.invoke(\"42\"));\n    }\n}\n// Java lesson 1733: MethodHandle Combinators",
        "خروجی نمونه:\n42\nتوضیح: فراخوانی متد با MethodHandle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1734,
        "VarHandle API",
        "در این درس «VarHandle API» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["VarHandle API: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "VarHandle API: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"VarHandle دسترسی اتمیک به فیلدها را فراهم می‌کند.\");\n    }\n}\n// Java lesson 1734: VarHandle API",
        "خروجی نمونه:\nVarHandle دسترسی اتمیک به فیلدها را فراهم می‌کند.\nتوضیح: VarHandle API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1735,
        "Dynamic Invocation",
        "در این درس «Dynamic Invocation» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Dynamic Invocation: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Dynamic Invocation: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "invokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\n# Java lesson 1735: Dynamic Invocation",
        "خروجی نمونه:\ninvokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\nتوضیح: قابلیت‌های پویای JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1736,
        "invokedynamic",
        "در این درس «invokedynamic» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["invokedynamic: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "invokedynamic: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "invokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\n# Java lesson 1736: invokedynamic",
        "خروجی نمونه:\ninvokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\nتوضیح: قابلیت‌های پویای JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1737,
        "Call Sites",
        "در این درس «Call Sites» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Call Sites: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Call Sites: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "invokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\n# Java lesson 1737: Call Sites",
        "خروجی نمونه:\ninvokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\nتوضیح: قابلیت‌های پویای JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1738,
        "Lambda Metafactory",
        "در این درس «Lambda Metafactory» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Lambda Metafactory: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Lambda Metafactory: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "invokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\n# Java lesson 1738: Lambda Metafactory",
        "خروجی نمونه:\ninvokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\nتوضیح: قابلیت‌های پویای JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1739,
        "String Concatenation Internals",
        "در این درس «String Concatenation Internals» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["String Concatenation Internals: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "String Concatenation Internals: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "invokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\n# Java lesson 1739: String Concatenation Internals",
        "خروجی نمونه:\ninvokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\nتوضیح: قابلیت‌های پویای JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1740,
        "Dynamic Language Support",
        "در این درس «Dynamic Language Support» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Dynamic Language Support: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Dynamic Language Support: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "invokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\n# Java lesson 1740: Dynamic Language Support",
        "خروجی نمونه:\ninvokedynamic: دستور JVM برای اتصال پویا\nCallSite: مقصد فراخوانی که می‌تواند تغییر کند\nLambdaMetafactory: تولید کلاس‌های lambda در runtime\nتوضیح: قابلیت‌های پویای JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1741,
        "Method Handles vs Reflection",
        "در این درس «Method Handles vs Reflection» را بررسی می‌کنیم. این بخش به Method Handleها و قابلیت‌های پویا اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Method Handles vs Reflection: Method Handleها و قابلیت‌های پویا: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Method Handles vs Reflection: کاربرد Method Handleها و قابلیت‌های پویا در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Method Handleها و قابلیت‌های پویا با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.invoke.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) throws Throwable {\n        MethodHandles.Lookup lookup = MethodHandles.lookup();\n        MethodHandle handle = lookup.findStatic(Integer.class, \"parseInt\", MethodType.methodType(int.class, String.class));\n        System.out.println((int) handle.invoke(\"42\"));\n    }\n}\n// Java lesson 1741: Method Handles vs Reflection",
        "خروجی نمونه:\n42\nتوضیح: فراخوانی متد با MethodHandle.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Method Handleها و قابلیت‌های پویا را با ورودی‌های مختلف بسنجید.",
        "java");

})();
