(function () {
    const add = javaGroup("56. Java Virtual Machine and Bytecode");

    add(1814,
        "Java Virtual Machine",
        "در این درس «Java Virtual Machine» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Virtual Machine: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Virtual Machine: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Class Loader → Runtime Data Areas → Execution Engine\nExecution Engine: Interpreter + JIT + Garbage Collector\n# Java lesson 1814: Java Virtual Machine",
        "خروجی نمونه:\nClass Loader → Runtime Data Areas → Execution Engine\nExecution Engine: Interpreter + JIT + Garbage Collector\nتوضیح: معماری JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1815,
        "JVM Architecture",
        "در این درس «JVM Architecture» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JVM Architecture: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JVM Architecture: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Class Loader → Runtime Data Areas → Execution Engine\nExecution Engine: Interpreter + JIT + Garbage Collector\n# Java lesson 1815: JVM Architecture",
        "خروجی نمونه:\nClass Loader → Runtime Data Areas → Execution Engine\nExecution Engine: Interpreter + JIT + Garbage Collector\nتوضیح: معماری JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1816,
        "JVM Specification",
        "در این درس «JVM Specification» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JVM Specification: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JVM Specification: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Class Loader → Runtime Data Areas → Execution Engine\nExecution Engine: Interpreter + JIT + Garbage Collector\n# Java lesson 1816: JVM Specification",
        "خروجی نمونه:\nClass Loader → Runtime Data Areas → Execution Engine\nExecution Engine: Interpreter + JIT + Garbage Collector\nتوضیح: معماری JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1817,
        "Class Loading",
        "در این درس «Class Loading» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Class Loading: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Class Loading: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = String.class.getClassLoader();\n        System.out.println(loader == null ? \"Bootstrap\" : loader.getName());\n    }\n}\n// Java lesson 1817: Class Loading",
        "خروجی نمونه:\nBootstrap\nتوضیح: بررسی ClassLoader کلاس‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1818,
        "Class Loader",
        "در این درس «Class Loader» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Class Loader: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Class Loader: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = String.class.getClassLoader();\n        System.out.println(loader == null ? \"Bootstrap\" : loader.getName());\n    }\n}\n// Java lesson 1818: Class Loader",
        "خروجی نمونه:\nBootstrap\nتوضیح: بررسی ClassLoader کلاس‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1819,
        "Bootstrap Class Loader",
        "در این درس «Bootstrap Class Loader» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Bootstrap Class Loader: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Bootstrap Class Loader: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = String.class.getClassLoader();\n        System.out.println(loader == null ? \"Bootstrap\" : loader.getName());\n    }\n}\n// Java lesson 1819: Bootstrap Class Loader",
        "خروجی نمونه:\nBootstrap\nتوضیح: بررسی ClassLoader کلاس‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1820,
        "Platform Class Loader",
        "در این درس «Platform Class Loader» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Platform Class Loader: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Platform Class Loader: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = String.class.getClassLoader();\n        System.out.println(loader == null ? \"Bootstrap\" : loader.getName());\n    }\n}\n// Java lesson 1820: Platform Class Loader",
        "خروجی نمونه:\nBootstrap\nتوضیح: بررسی ClassLoader کلاس‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1821,
        "Application Class Loader",
        "در این درس «Application Class Loader» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Application Class Loader: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Application Class Loader: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = String.class.getClassLoader();\n        System.out.println(loader == null ? \"Bootstrap\" : loader.getName());\n    }\n}\n// Java lesson 1821: Application Class Loader",
        "خروجی نمونه:\nBootstrap\nتوضیح: بررسی ClassLoader کلاس‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1822,
        "Custom Class Loaders",
        "در این درس «Custom Class Loaders» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Custom Class Loaders: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Custom Class Loaders: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = String.class.getClassLoader();\n        System.out.println(loader == null ? \"Bootstrap\" : loader.getName());\n    }\n}\n// Java lesson 1822: Custom Class Loaders",
        "خروجی نمونه:\nBootstrap\nتوضیح: بررسی ClassLoader کلاس‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1823,
        "Class Loading Lifecycle",
        "در این درس «Class Loading Lifecycle» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Class Loading Lifecycle: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Class Loading Lifecycle: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ClassLoader loader = String.class.getClassLoader();\n        System.out.println(loader == null ? \"Bootstrap\" : loader.getName());\n    }\n}\n// Java lesson 1823: Class Loading Lifecycle",
        "خروجی نمونه:\nBootstrap\nتوضیح: بررسی ClassLoader کلاس‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1824,
        "Loading",
        "در این درس «Loading» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Loading: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Loading: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Loading → Verification → Preparation → Resolution → Initialization\n# Java lesson 1824: Loading",
        "خروجی نمونه:\nمراحل بارگذاری کلاس در JVM\nتوضیح: چرخه بارگذاری کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1825,
        "Linking",
        "در این درس «Linking» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Linking: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Linking: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Loading → Verification → Preparation → Resolution → Initialization\n# Java lesson 1825: Linking",
        "خروجی نمونه:\nمراحل بارگذاری کلاس در JVM\nتوضیح: چرخه بارگذاری کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1826,
        "Verification",
        "در این درس «Verification» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Verification: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Verification: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Loading → Verification → Preparation → Resolution → Initialization\n# Java lesson 1826: Verification",
        "خروجی نمونه:\nمراحل بارگذاری کلاس در JVM\nتوضیح: چرخه بارگذاری کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1827,
        "Preparation",
        "در این درس «Preparation» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Preparation: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Preparation: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Loading → Verification → Preparation → Resolution → Initialization\n# Java lesson 1827: Preparation",
        "خروجی نمونه:\nمراحل بارگذاری کلاس در JVM\nتوضیح: چرخه بارگذاری کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1828,
        "Resolution",
        "در این درس «Resolution» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Resolution: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Resolution: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Loading → Verification → Preparation → Resolution → Initialization\n# Java lesson 1828: Resolution",
        "خروجی نمونه:\nمراحل بارگذاری کلاس در JVM\nتوضیح: چرخه بارگذاری کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1829,
        "Initialization",
        "در این درس «Initialization» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Initialization: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Initialization: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Loading → Verification → Preparation → Resolution → Initialization\n# Java lesson 1829: Initialization",
        "خروجی نمونه:\nمراحل بارگذاری کلاس در JVM\nتوضیح: چرخه بارگذاری کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1830,
        "Bytecode",
        "در این درس «Bytecode» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Bytecode: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Bytecode: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1830: Bytecode",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1831,
        "Bytecode Instructions",
        "در این درس «Bytecode Instructions» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Bytecode Instructions: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Bytecode Instructions: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1831: Bytecode Instructions",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1832,
        "Bytecode Verification",
        "در این درس «Bytecode Verification» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Bytecode Verification: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Bytecode Verification: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1832: Bytecode Verification",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1833,
        "Bytecode Execution",
        "در این درس «Bytecode Execution» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Bytecode Execution: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Bytecode Execution: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1833: Bytecode Execution",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1834,
        "Interpreter",
        "در این درس «Interpreter» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Interpreter: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Interpreter: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1834: Interpreter",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1835,
        "Just-In-Time Compilation",
        "در این درس «Just-In-Time Compilation» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Just-In-Time Compilation: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Just-In-Time Compilation: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1835: Just-In-Time Compilation",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1836,
        "JIT Compiler",
        "در این درس «JIT Compiler» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JIT Compiler: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JIT Compiler: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1836: JIT Compiler",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1837,
        "HotSpot JVM",
        "در این درس «HotSpot JVM» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HotSpot JVM: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "HotSpot JVM: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1837: HotSpot JVM",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1838,
        "Tiered Compilation",
        "در این درس «Tiered Compilation» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Tiered Compilation: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Tiered Compilation: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1838: Tiered Compilation",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1839,
        "Code Cache",
        "در این درس «Code Cache» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Code Cache: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Code Cache: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1839: Code Cache",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1840,
        "Runtime Constant Pool",
        "در این درس «Runtime Constant Pool» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Runtime Constant Pool: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Runtime Constant Pool: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac Main.java\njavap -c Main\n# Java lesson 1840: Runtime Constant Pool",
        "خروجی نمونه:\nCompiled from \"Main.java\"\npublic class Main {\n  public static void main(java.lang.String[]);\n    Code:\n       0: getstatic #7\n       3: ldc #9\nتوضیح: نمایش bytecode کلاس با javap.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1841,
        "Java Native Interface",
        "در این درس «Java Native Interface» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Native Interface: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Native Interface: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"JNI پل ارتباطی Java با کد C/C++ است.\");\n    }\n}\n// Java lesson 1841: Java Native Interface",
        "خروجی نمونه:\nJNI پل ارتباطی Java با کد C/C++ است.\nتوضیح: آشنایی با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1842,
        "JNI",
        "در این درس «JNI» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JNI: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JNI: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"JNI پل ارتباطی Java با کد C/C++ است.\");\n    }\n}\n// Java lesson 1842: JNI",
        "خروجی نمونه:\nJNI پل ارتباطی Java با کد C/C++ است.\nتوضیح: آشنایی با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1843,
        "Native Methods",
        "در این درس «Native Methods» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Native Methods: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Native Methods: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.management.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"JNI پل ارتباطی Java با کد C/C++ است.\");\n    }\n}\n// Java lesson 1843: Native Methods",
        "خروجی نمونه:\nJNI پل ارتباطی Java با کد C/C++ است.\nتوضیح: آشنایی با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1844,
        "JVM Flags",
        "در این درس «JVM Flags» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JVM Flags: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JVM Flags: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xmx512m -XX:+UseG1GC -Dspring.profiles.active=dev -jar app.jar\n# Java lesson 1844: JVM Flags",
        "خروجی نمونه:\nJVM با گزینه‌های حافظه و ویژگی‌ها اجرا شد.\nتوضیح: گزینه‌های JVM و ویژگی‌های سیستمی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1845,
        "JVM Options",
        "در این درس «JVM Options» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JVM Options: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JVM Options: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xmx512m -XX:+UseG1GC -Dspring.profiles.active=dev -jar app.jar\n# Java lesson 1845: JVM Options",
        "خروجی نمونه:\nJVM با گزینه‌های حافظه و ویژگی‌ها اجرا شد.\nتوضیح: گزینه‌های JVM و ویژگی‌های سیستمی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1846,
        "JVM System Properties",
        "در این درس «JVM System Properties» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JVM System Properties: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JVM System Properties: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xmx512m -XX:+UseG1GC -Dspring.profiles.active=dev -jar app.jar\n# Java lesson 1846: JVM System Properties",
        "خروجی نمونه:\nJVM با گزینه‌های حافظه و ویژگی‌ها اجرا شد.\nتوضیح: گزینه‌های JVM و ویژگی‌های سیستمی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1847,
        "JVM Troubleshooting",
        "در این درس «JVM Troubleshooting» را بررسی می‌کنیم. این بخش به JVM و Bytecode اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JVM Troubleshooting: JVM و Bytecode: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JVM Troubleshooting: کاربرد JVM و Bytecode در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین JVM و Bytecode با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xmx512m -XX:+UseG1GC -Dspring.profiles.active=dev -jar app.jar\n# Java lesson 1847: JVM Troubleshooting",
        "خروجی نمونه:\nJVM با گزینه‌های حافظه و ویژگی‌ها اجرا شد.\nتوضیح: گزینه‌های JVM و ویژگی‌های سیستمی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار JVM و Bytecode را با ورودی‌های مختلف بسنجید.",
        "bash");

})();
