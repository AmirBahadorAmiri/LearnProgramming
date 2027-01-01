(function () {
    const add = javaGroup("55. Java Memory Management");

    add(1777,
        "Java Memory Management",
        "در این درس «Java Memory Management» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Memory Management: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Java Memory Management: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 0; i < 10; i++) sum += i;\n        System.out.println(sum);\n    }\n}\n// Java lesson 1777: Java Memory Management",
        "خروجی نمونه:\n45\nتوضیح: استفاده بهینه از حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1778,
        "JVM Memory Model",
        "در این درس «JVM Memory Model» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JVM Memory Model: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "JVM Memory Model: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 0; i < 10; i++) sum += i;\n        System.out.println(sum);\n    }\n}\n// Java lesson 1778: JVM Memory Model",
        "خروجی نمونه:\n45\nتوضیح: استفاده بهینه از حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1779,
        "Runtime Data Areas",
        "در این درس «Runtime Data Areas» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Runtime Data Areas: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Runtime Data Areas: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Heap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\n# Java lesson 1779: Runtime Data Areas",
        "خروجی نمونه:\nHeap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\nتوضیح: نواحی حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1780,
        "Heap Memory",
        "در این درس «Heap Memory» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Heap Memory: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Heap Memory: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Heap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\n# Java lesson 1780: Heap Memory",
        "خروجی نمونه:\nHeap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\nتوضیح: نواحی حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1781,
        "Stack Memory",
        "در این درس «Stack Memory» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Stack Memory: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Stack Memory: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Heap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\n# Java lesson 1781: Stack Memory",
        "خروجی نمونه:\nHeap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\nتوضیح: نواحی حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1782,
        "Method Area",
        "در این درس «Method Area» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Method Area: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Method Area: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Heap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\n# Java lesson 1782: Method Area",
        "خروجی نمونه:\nHeap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\nتوضیح: نواحی حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1783,
        "Metaspace",
        "در این درس «Metaspace» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Metaspace: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Metaspace: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Heap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\n# Java lesson 1783: Metaspace",
        "خروجی نمونه:\nHeap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\nتوضیح: نواحی حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1784,
        "Program Counter Register",
        "در این درس «Program Counter Register» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Program Counter Register: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Program Counter Register: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Heap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\n# Java lesson 1784: Program Counter Register",
        "خروجی نمونه:\nHeap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\nتوضیح: نواحی حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1785,
        "Native Method Stack",
        "در این درس «Native Method Stack» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Native Method Stack: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Native Method Stack: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "Heap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\n# Java lesson 1785: Native Method Stack",
        "خروجی نمونه:\nHeap: اشیا و آرایه‌ها\nStack: فریم متدها و متغیرهای محلی\nMetaspace: متادیتای کلاس‌ها\nPC Register: آدرس دستور جاری هر نخ\nتوضیح: نواحی حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1786,
        "Object Allocation",
        "در این درس «Object Allocation» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Object Allocation: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Object Allocation: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xms64m -Xmx256m -XX:+HeapDumpOnOutOfMemoryError Main\n# Java lesson 1786: Object Allocation",
        "خروجی نمونه:\nپارامترهای حافظه و heap dump تنظیم شد.\nتوضیح: پایش و تنظیم حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1787,
        "Object References",
        "در این درس «Object References» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Object References: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Object References: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Reference<String> ref = new WeakReference<>(new String(\"Java\"));\n        System.out.println(ref.get());\n    }\n}\n// Java lesson 1787: Object References",
        "خروجی نمونه:\nJava\nتوضیح: انواع ارجاع در مدیریت حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1788,
        "Memory Layout",
        "در این درس «Memory Layout» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory Layout: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Memory Layout: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xms64m -Xmx256m -XX:+HeapDumpOnOutOfMemoryError Main\n# Java lesson 1788: Memory Layout",
        "خروجی نمونه:\nپارامترهای حافظه و heap dump تنظیم شد.\nتوضیح: پایش و تنظیم حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1789,
        "Garbage Collection",
        "در این درس «Garbage Collection» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Garbage Collection: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Garbage Collection: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1789: Garbage Collection",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1790,
        "Garbage Collector",
        "در این درس «Garbage Collector» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Garbage Collector: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Garbage Collector: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1790: Garbage Collector",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1791,
        "Garbage Collection Algorithms",
        "در این درس «Garbage Collection Algorithms» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Garbage Collection Algorithms: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Garbage Collection Algorithms: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1791: Garbage Collection Algorithms",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1792,
        "Mark and Sweep",
        "در این درس «Mark and Sweep» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Mark and Sweep: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Mark and Sweep: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1792: Mark and Sweep",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1793,
        "Generational Garbage Collection",
        "در این درس «Generational Garbage Collection» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Generational Garbage Collection: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Generational Garbage Collection: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1793: Generational Garbage Collection",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1794,
        "Young Generation",
        "در این درس «Young Generation» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Young Generation: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Young Generation: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1794: Young Generation",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1795,
        "Old Generation",
        "در این درس «Old Generation» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Old Generation: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Old Generation: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1795: Old Generation",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1796,
        "Survivor Spaces",
        "در این درس «Survivor Spaces» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Survivor Spaces: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Survivor Spaces: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1796: Survivor Spaces",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1797,
        "Minor GC",
        "در این درس «Minor GC» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Minor GC: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Minor GC: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1797: Minor GC",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1798,
        "Major GC",
        "در این درس «Major GC» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Major GC: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Major GC: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1798: Major GC",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1799,
        "Full GC",
        "در این درس «Full GC» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Full GC: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Full GC: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1799: Full GC",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1800,
        "Garbage Collection Roots",
        "در این درس «Garbage Collection Roots» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Garbage Collection Roots: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Garbage Collection Roots: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1800: Garbage Collection Roots",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1801,
        "Object Reachability",
        "در این درس «Object Reachability» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Object Reachability: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Object Reachability: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Reference<String> ref = new WeakReference<>(new String(\"Java\"));\n        System.out.println(ref.get());\n    }\n}\n// Java lesson 1801: Object Reachability",
        "خروجی نمونه:\nJava\nتوضیح: انواع ارجاع در مدیریت حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1802,
        "Strong References",
        "در این درس «Strong References» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Strong References: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Strong References: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Reference<String> ref = new WeakReference<>(new String(\"Java\"));\n        System.out.println(ref.get());\n    }\n}\n// Java lesson 1802: Strong References",
        "خروجی نمونه:\nJava\nتوضیح: انواع ارجاع در مدیریت حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1803,
        "Soft References",
        "در این درس «Soft References» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Soft References: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Soft References: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Reference<String> ref = new WeakReference<>(new String(\"Java\"));\n        System.out.println(ref.get());\n    }\n}\n// Java lesson 1803: Soft References",
        "خروجی نمونه:\nJava\nتوضیح: انواع ارجاع در مدیریت حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1804,
        "Weak References",
        "در این درس «Weak References» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Weak References: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Weak References: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Reference<String> ref = new WeakReference<>(new String(\"Java\"));\n        System.out.println(ref.get());\n    }\n}\n// Java lesson 1804: Weak References",
        "خروجی نمونه:\nJava\nتوضیح: انواع ارجاع در مدیریت حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1805,
        "Phantom References",
        "در این درس «Phantom References» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Phantom References: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Phantom References: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Reference<String> ref = new WeakReference<>(new String(\"Java\"));\n        System.out.println(ref.get());\n    }\n}\n// Java lesson 1805: Phantom References",
        "خروجی نمونه:\nJava\nتوضیح: انواع ارجاع در مدیریت حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1806,
        "ReferenceQueue",
        "در این درس «ReferenceQueue» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ReferenceQueue: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "ReferenceQueue: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Reference<String> ref = new WeakReference<>(new String(\"Java\"));\n        System.out.println(ref.get());\n    }\n}\n// Java lesson 1806: ReferenceQueue",
        "خروجی نمونه:\nJava\nتوضیح: انواع ارجاع در مدیریت حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1807,
        "Memory Leaks",
        "در این درس «Memory Leaks» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory Leaks: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Memory Leaks: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xms64m -Xmx256m -XX:+HeapDumpOnOutOfMemoryError Main\n# Java lesson 1807: Memory Leaks",
        "خروجی نمونه:\nپارامترهای حافظه و heap dump تنظیم شد.\nتوضیح: پایش و تنظیم حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1808,
        "OutOfMemoryError",
        "در این درس «OutOfMemoryError» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["OutOfMemoryError: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "OutOfMemoryError: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        try {\n            String text = \"x\".repeat(10);\n            System.out.println(text.length());\n        } catch (OutOfMemoryError e) {\n            System.out.println(\"حافظه کافی نیست\");\n        }\n    }\n}\n// Java lesson 1808: OutOfMemoryError",
        "خروجی نمونه:\n10\nتوضیح: آشنایی با OutOfMemoryError.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1809,
        "StackOverflowError",
        "در این درس «StackOverflowError» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["StackOverflowError: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "StackOverflowError: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    static int depth(int n) { return depth(n + 1); }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println(depth(0));\n        } catch (StackOverflowError e) {\n            System.out.println(\"سرریز پشته\");\n        }\n    }\n}\n// Java lesson 1809: StackOverflowError",
        "خروجی نمونه:\nسرریز پشته\nتوضیح: بازگشت بی‌نهایت و StackOverflowError.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1810,
        "Heap Dumps",
        "در این درس «Heap Dumps» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Heap Dumps: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Heap Dumps: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xms64m -Xmx256m -XX:+HeapDumpOnOutOfMemoryError Main\n# Java lesson 1810: Heap Dumps",
        "خروجی نمونه:\nپارامترهای حافظه و heap dump تنظیم شد.\nتوضیح: پایش و تنظیم حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1811,
        "Memory Profiling",
        "در این درس «Memory Profiling» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory Profiling: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Memory Profiling: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "java -Xms64m -Xmx256m -XX:+HeapDumpOnOutOfMemoryError Main\n# Java lesson 1811: Memory Profiling",
        "خروجی نمونه:\nپارامترهای حافظه و heap dump تنظیم شد.\nتوضیح: پایش و تنظیم حافظه JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1812,
        "Garbage Collection Tuning",
        "در این درس «Garbage Collection Tuning» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Garbage Collection Tuning: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Garbage Collection Tuning: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) {\n            byte[] data = new byte[1024];\n        }\n        System.gc();\n        System.out.println(\"اشیای بی‌ارجاع جمع‌آوری می‌شوند\");\n    }\n}\n// Java lesson 1812: Garbage Collection Tuning",
        "خروجی نمونه:\nاشیای بی‌ارجاع جمع‌آوری می‌شوند\nتوضیح: رفتار Garbage Collector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1813,
        "Memory Management Best Practices",
        "در این درس «Memory Management Best Practices» را بررسی می‌کنیم. در این بخش مدیریت حافظه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory Management Best Practices: مفاهیم اصلی مدیریت حافظه و قواعد پایه آن در Java.", "Memory Management Best Practices: نکات عملی مدیریت حافظه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مدیریت حافظه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.lang.ref.*;\nimport java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 0; i < 10; i++) sum += i;\n        System.out.println(sum);\n    }\n}\n// Java lesson 1813: Memory Management Best Practices",
        "خروجی نمونه:\n45\nتوضیح: استفاده بهینه از حافظه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مدیریت حافظه را با ورودی‌های مختلف بسنجید.",
        "java");

})();
