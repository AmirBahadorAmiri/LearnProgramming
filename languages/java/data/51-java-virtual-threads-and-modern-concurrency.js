(function () {
    const add = javaGroup("51. Java Virtual Threads and Modern Concurrency");

    add(1666,
        "Virtual Threads",
        "در این درس «Virtual Threads» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Virtual Threads: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Virtual Threads: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1666: Virtual Threads",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1667,
        "Platform Threads",
        "در این درس «Platform Threads» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Platform Threads: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Platform Threads: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1667: Platform Threads",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1668,
        "Virtual Threads vs Platform Threads",
        "در این درس «Virtual Threads vs Platform Threads» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Virtual Threads vs Platform Threads: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Virtual Threads vs Platform Threads: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1668: Virtual Threads vs Platform Threads",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1669,
        "Creating Virtual Threads",
        "در این درس «Creating Virtual Threads» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Creating Virtual Threads: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Creating Virtual Threads: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1669: Creating Virtual Threads",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1670,
        "Thread.ofVirtual()",
        "در این درس «Thread.ofVirtual()» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Thread.ofVirtual(): شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Thread.ofVirtual(): الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1670: Thread.ofVirtual()",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1671,
        "Thread.startVirtualThread()",
        "در این درس «Thread.startVirtualThread()» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Thread.startVirtualThread(): شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Thread.startVirtualThread(): الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1671: Thread.startVirtualThread()",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1672,
        "Thread.Builder",
        "در این درس «Thread.Builder» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Thread.Builder: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Thread.Builder: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1672: Thread.Builder",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1673,
        "Executors.newVirtualThreadPerTaskExecutor()",
        "در این درس «Executors.newVirtualThreadPerTaskExecutor()» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Executors.newVirtualThreadPerTaskExecutor(): شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Executors.newVirtualThreadPerTaskExecutor(): الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1673: Executors.newVirtualThreadPerTaskExecutor()",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1674,
        "Virtual Thread Scheduling",
        "در این درس «Virtual Thread Scheduling» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Virtual Thread Scheduling: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Virtual Thread Scheduling: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1674: Virtual Thread Scheduling",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1675,
        "Thread Pinning",
        "در این درس «Thread Pinning» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Thread Pinning: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Thread Pinning: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1675: Thread Pinning",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1676,
        "Carrier Threads",
        "در این درس «Carrier Threads» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Carrier Threads: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Carrier Threads: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1676: Carrier Threads",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1677,
        "Structured Concurrency",
        "در این درس «Structured Concurrency» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Structured Concurrency: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Structured Concurrency: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {\n    var user = scope.fork(() -> \"Ali\");\n    var order = scope.fork(() -> 42);\n    scope.join().throwIfFailed();\n    System.out.println(user.get() + \" \" + order.get());\n}\n# Java lesson 1677: Structured Concurrency",
        "خروجی نمونه:\nAli 42\nتوضیح: همروندی ساخت‌یافته با StructuredTaskScope.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1678,
        "StructuredTaskScope",
        "در این درس «StructuredTaskScope» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["StructuredTaskScope: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "StructuredTaskScope: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {\n    var user = scope.fork(() -> \"Ali\");\n    var order = scope.fork(() -> 42);\n    scope.join().throwIfFailed();\n    System.out.println(user.get() + \" \" + order.get());\n}\n# Java lesson 1678: StructuredTaskScope",
        "خروجی نمونه:\nAli 42\nتوضیح: همروندی ساخت‌یافته با StructuredTaskScope.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1679,
        "Task Scope",
        "در این درس «Task Scope» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Task Scope: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Task Scope: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {\n    var user = scope.fork(() -> \"Ali\");\n    var order = scope.fork(() -> 42);\n    scope.join().throwIfFailed();\n    System.out.println(user.get() + \" \" + order.get());\n}\n# Java lesson 1679: Task Scope",
        "خروجی نمونه:\nAli 42\nتوضیح: همروندی ساخت‌یافته با StructuredTaskScope.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1680,
        "Task Lifecycle",
        "در این درس «Task Lifecycle» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Task Lifecycle: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Task Lifecycle: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {\n    var user = scope.fork(() -> \"Ali\");\n    var order = scope.fork(() -> 42);\n    scope.join().throwIfFailed();\n    System.out.println(user.get() + \" \" + order.get());\n}\n# Java lesson 1680: Task Lifecycle",
        "خروجی نمونه:\nAli 42\nتوضیح: همروندی ساخت‌یافته با StructuredTaskScope.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1681,
        "Scoped Values",
        "در این درس «Scoped Values» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Scoped Values: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Scoped Values: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"ScopedValue برای انتقال امن داده بدون تغییر امضای متدهاست.\");\n    }\n}\n// Java lesson 1681: Scoped Values",
        "خروجی نمونه:\nScopedValue برای انتقال امن داده بدون تغییر امضای متدهاست.\nتوضیح: ScopedValue در Java مدرن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1682,
        "ScopedValue API",
        "در این درس «ScopedValue API» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ScopedValue API: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "ScopedValue API: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"ScopedValue برای انتقال امن داده بدون تغییر امضای متدهاست.\");\n    }\n}\n// Java lesson 1682: ScopedValue API",
        "خروجی نمونه:\nScopedValue برای انتقال امن داده بدون تغییر امضای متدهاست.\nتوضیح: ScopedValue در Java مدرن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1683,
        "Thread-Local Variables",
        "در این درس «Thread-Local Variables» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Thread-Local Variables: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Thread-Local Variables: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ThreadLocal<String> local = ThreadLocal.withInitial(() -> \"Java\");\n        System.out.println(local.get());\n        local.remove();\n    }\n}\n// Java lesson 1683: Thread-Local Variables",
        "خروجی نمونه:\nJava\nتوضیح: مقدار محلی برای هر نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1684,
        "ThreadLocal vs ScopedValue",
        "در این درس «ThreadLocal vs ScopedValue» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["ThreadLocal vs ScopedValue: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "ThreadLocal vs ScopedValue: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"ScopedValue برای انتقال امن داده بدون تغییر امضای متدهاست.\");\n    }\n}\n// Java lesson 1684: ThreadLocal vs ScopedValue",
        "خروجی نمونه:\nScopedValue برای انتقال امن داده بدون تغییر امضای متدهاست.\nتوضیح: ScopedValue در Java مدرن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1685,
        "Modern Concurrency Design",
        "در این درس «Modern Concurrency Design» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Modern Concurrency Design: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Modern Concurrency Design: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1685: Modern Concurrency Design",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1686,
        "Virtual Thread Best Practices",
        "در این درس «Virtual Thread Best Practices» را بررسی می‌کنیم. در ادامه Virtual Threads و همروندی مدرن را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Virtual Thread Best Practices: شناخت مفاهیم بنیادی Virtual Threads و همروندی مدرن و تفاوت آن با مفاهیم نزدیک.", "Virtual Thread Best Practices: الگوهای درست استفاده از Virtual Threads و همروندی مدرن و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین Virtual Threads و همروندی مدرن با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread vthread = Thread.ofVirtual().name(\"virtual-1\").start(() -> System.out.println(\"Virtual Thread\"));\n        vthread.join();\n        System.out.println(vthread.isVirtual());\n    }\n}\n// Java lesson 1686: Virtual Thread Best Practices",
        "خروجی نمونه:\nVirtual Thread\ntrue\nتوضیح: ساخت و اجرای Virtual Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Virtual Threads و همروندی مدرن را با ورودی‌های مختلف بسنجید.",
        "java");

})();
