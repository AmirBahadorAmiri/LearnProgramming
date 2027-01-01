(function () {
    const add = javaGroup("50. Java Concurrency API");

    add(1602,
        "Java Concurrency",
        "در این درس «Java Concurrency» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Concurrency: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Concurrency: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(1);\n        System.out.println(pool.submit(() -> \"همروندی امن\").get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1602: Java Concurrency",
        "خروجی نمونه:\nهمروندی امن\nتوضیح: نکات هم‌روندی در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1603,
        "java.util.concurrent Package",
        "در این درس «java.util.concurrent Package» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["java.util.concurrent Package: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "java.util.concurrent Package: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(1);\n        System.out.println(pool.submit(() -> \"همروندی امن\").get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1603: java.util.concurrent Package",
        "خروجی نمونه:\nهمروندی امن\nتوضیح: نکات هم‌روندی در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1604,
        "Executor Framework",
        "در این درس «Executor Framework» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Executor Framework: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Executor Framework: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture.supplyAsync(() -> 6 * 7).thenAccept(System.out::println).join();\n    }\n}\n// Java lesson 1604: Executor Framework",
        "خروجی نمونه:\n42\nتوضیح: نمونه‌ای از Concurrency API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1605,
        "Executor Interface",
        "در این درس «Executor Interface» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Executor Interface: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Executor Interface: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture.supplyAsync(() -> 6 * 7).thenAccept(System.out::println).join();\n    }\n}\n// Java lesson 1605: Executor Interface",
        "خروجی نمونه:\n42\nتوضیح: نمونه‌ای از Concurrency API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1606,
        "ExecutorService",
        "در این درس «ExecutorService» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ExecutorService: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ExecutorService: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture.supplyAsync(() -> 6 * 7).thenAccept(System.out::println).join();\n    }\n}\n// Java lesson 1606: ExecutorService",
        "خروجی نمونه:\n42\nتوضیح: نمونه‌ای از Concurrency API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1607,
        "ScheduledExecutorService",
        "در این درس «ScheduledExecutorService» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ScheduledExecutorService: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ScheduledExecutorService: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ScheduledExecutorService scheduler = Executors.newSingleThreadScheduledExecutor();\n        ScheduledFuture<?> future = scheduler.schedule(() -> System.out.println(\"زمان‌بندی\"), 1, TimeUnit.MILLISECONDS);\n        future.get();\n        scheduler.shutdown();\n    }\n}\n// Java lesson 1607: ScheduledExecutorService",
        "خروجی نمونه:\nزمان‌بندی\nتوضیح: اجرای زمان‌بندی‌شده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1608,
        "Thread Pools",
        "در این درس «Thread Pools» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Thread Pools: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Thread Pools: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(2);\n        Future<Integer> future = pool.submit(() -> 21 * 2);\n        System.out.println(future.get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1608: Thread Pools",
        "خروجی نمونه:\n42\nتوضیح: استفاده از Thread Pool.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1609,
        "Fixed Thread Pool",
        "در این درس «Fixed Thread Pool» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Fixed Thread Pool: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Fixed Thread Pool: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(2);\n        Future<Integer> future = pool.submit(() -> 21 * 2);\n        System.out.println(future.get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1609: Fixed Thread Pool",
        "خروجی نمونه:\n42\nتوضیح: استفاده از Thread Pool.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1610,
        "Cached Thread Pool",
        "در این درس «Cached Thread Pool» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Cached Thread Pool: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Cached Thread Pool: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(2);\n        Future<Integer> future = pool.submit(() -> 21 * 2);\n        System.out.println(future.get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1610: Cached Thread Pool",
        "خروجی نمونه:\n42\nتوضیح: استفاده از Thread Pool.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1611,
        "Single Thread Executor",
        "در این درس «Single Thread Executor» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Single Thread Executor: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Single Thread Executor: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture.supplyAsync(() -> 6 * 7).thenAccept(System.out::println).join();\n    }\n}\n// Java lesson 1611: Single Thread Executor",
        "خروجی نمونه:\n42\nتوضیح: نمونه‌ای از Concurrency API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1612,
        "Scheduled Thread Pool",
        "در این درس «Scheduled Thread Pool» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Scheduled Thread Pool: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Scheduled Thread Pool: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(2);\n        Future<Integer> future = pool.submit(() -> 21 * 2);\n        System.out.println(future.get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1612: Scheduled Thread Pool",
        "خروجی نمونه:\n42\nتوضیح: استفاده از Thread Pool.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1613,
        "ThreadPoolExecutor",
        "در این درس «ThreadPoolExecutor» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ThreadPoolExecutor: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ThreadPoolExecutor: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"ThreadPoolExecutor اندازه هسته، صف و سیاست رد کار را کنترل می‌کند.\");\n    }\n}\n// Java lesson 1613: ThreadPoolExecutor",
        "خروجی نمونه:\nThreadPoolExecutor اندازه هسته، صف و سیاست رد کار را کنترل می‌کند.\nتوضیح: پیکربندی ThreadPoolExecutor.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1614,
        "RejectedExecutionHandler",
        "در این درس «RejectedExecutionHandler» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["RejectedExecutionHandler: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "RejectedExecutionHandler: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"ThreadPoolExecutor اندازه هسته، صف و سیاست رد کار را کنترل می‌کند.\");\n    }\n}\n// Java lesson 1614: RejectedExecutionHandler",
        "خروجی نمونه:\nThreadPoolExecutor اندازه هسته، صف و سیاست رد کار را کنترل می‌کند.\nتوضیح: پیکربندی ThreadPoolExecutor.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1615,
        "Future Interface",
        "در این درس «Future Interface» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Future Interface: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Future Interface: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        FutureTask<String> task = new FutureTask<>(() -> \"نتیجه\");\n        new Thread(task).start();\n        System.out.println(task.get());\n    }\n}\n// Java lesson 1615: Future Interface",
        "خروجی نمونه:\nنتیجه\nتوضیح: نتیجه آینده با Future.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1616,
        "FutureTask",
        "در این درس «FutureTask» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["FutureTask: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "FutureTask: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        FutureTask<String> task = new FutureTask<>(() -> \"نتیجه\");\n        new Thread(task).start();\n        System.out.println(task.get());\n    }\n}\n// Java lesson 1616: FutureTask",
        "خروجی نمونه:\nنتیجه\nتوضیح: نتیجه آینده با Future.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1617,
        "CompletableFuture",
        "در این درس «CompletableFuture» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CompletableFuture: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CompletableFuture: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1617: CompletableFuture",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1618,
        "Asynchronous Computation",
        "در این درس «Asynchronous Computation» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Asynchronous Computation: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Asynchronous Computation: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1618: Asynchronous Computation",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1619,
        "CompletionStage",
        "در این درس «CompletionStage» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CompletionStage: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CompletionStage: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1619: CompletionStage",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1620,
        "thenApply()",
        "در این درس «thenApply()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["thenApply(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "thenApply(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1620: thenApply()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1621,
        "thenAccept()",
        "در این درس «thenAccept()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["thenAccept(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "thenAccept(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1621: thenAccept()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1622,
        "thenRun()",
        "در این درس «thenRun()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["thenRun(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "thenRun(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1622: thenRun()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1623,
        "thenCompose()",
        "در این درس «thenCompose()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["thenCompose(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "thenCompose(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1623: thenCompose()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1624,
        "thenCombine()",
        "در این درس «thenCombine()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["thenCombine(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "thenCombine(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1624: thenCombine()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1625,
        "exceptionally()",
        "در این درس «exceptionally()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["exceptionally(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "exceptionally(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1625: exceptionally()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1626,
        "handle()",
        "در این درس «handle()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["handle(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "handle(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1626: handle()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1627,
        "allOf()",
        "در این درس «allOf()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["allOf(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "allOf(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1627: allOf()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1628,
        "anyOf()",
        "در این درس «anyOf()» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["anyOf(): Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "anyOf(): کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> \"Java\").thenApply(String::toUpperCase);\n        System.out.println(future.join());\n    }\n}\n// Java lesson 1628: anyOf()",
        "خروجی نمونه:\nJAVA\nتوضیح: محاسبه ناهمگام با CompletableFuture.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1629,
        "Cancellation",
        "در این درس «Cancellation» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Cancellation: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Cancellation: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Future<Integer> f = Executors.newSingleThreadExecutor().submit(() -> 42);\n        System.out.println(f.get(1, TimeUnit.SECONDS));\n    }\n}\n// Java lesson 1629: Cancellation",
        "خروجی نمونه:\n42\nتوضیح: مهلت و لغو کار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1630,
        "Timeouts",
        "در این درس «Timeouts» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Timeouts: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Timeouts: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Future<Integer> f = Executors.newSingleThreadExecutor().submit(() -> 42);\n        System.out.println(f.get(1, TimeUnit.SECONDS));\n    }\n}\n// Java lesson 1630: Timeouts",
        "خروجی نمونه:\n42\nتوضیح: مهلت و لغو کار.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1631,
        "BlockingQueue",
        "در این درس «BlockingQueue» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["BlockingQueue: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "BlockingQueue: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(1);\n        queue.put(1);\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1631: BlockingQueue",
        "خروجی نمونه:\n1\nتوضیح: الگوی تولیدکننده-مصرف‌کننده با صف مسدودکننده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1632,
        "Concurrent Collections",
        "در این درس «Concurrent Collections» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Concurrent Collections: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Concurrent Collections: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture.supplyAsync(() -> 6 * 7).thenAccept(System.out::println).join();\n    }\n}\n// Java lesson 1632: Concurrent Collections",
        "خروجی نمونه:\n42\nتوضیح: نمونه‌ای از Concurrency API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1633,
        "ConcurrentHashMap",
        "در این درس «ConcurrentHashMap» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ConcurrentHashMap: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ConcurrentHashMap: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();\n        map.put(\"a\", 1);\n        System.out.println(map.get(\"a\"));\n    }\n}\n// Java lesson 1633: ConcurrentHashMap",
        "خروجی نمونه:\n1\nتوضیح: نقشه امن برای همروندی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1634,
        "CopyOnWriteArrayList",
        "در این درس «CopyOnWriteArrayList» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CopyOnWriteArrayList: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CopyOnWriteArrayList: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();\n        list.add(\"Java\");\n        System.out.println(list);\n    }\n}\n// Java lesson 1634: CopyOnWriteArrayList",
        "خروجی نمونه:\n[Java]\nتوضیح: لیست امن برای خواندن زیاد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1635,
        "BlockingDeque",
        "در این درس «BlockingDeque» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["BlockingDeque: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "BlockingDeque: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(1);\n        queue.put(1);\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1635: BlockingDeque",
        "خروجی نمونه:\n1\nتوضیح: الگوی تولیدکننده-مصرف‌کننده با صف مسدودکننده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1636,
        "CountDownLatch",
        "در این درس «CountDownLatch» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CountDownLatch: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CountDownLatch: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        CountDownLatch latch = new CountDownLatch(1);\n        latch.countDown();\n        latch.await();\n        System.out.println(\"شمارنده صفر شد\");\n    }\n}\n// Java lesson 1636: CountDownLatch",
        "خروجی نمونه:\nشمارنده صفر شد\nتوضیح: هماهنگی نخ‌ها با CountDownLatch.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1637,
        "CyclicBarrier",
        "در این درس «CyclicBarrier» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["CyclicBarrier: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "CyclicBarrier: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        CyclicBarrier barrier = new CyclicBarrier(1);\n        barrier.await();\n        System.out.println(\"سد رد شد\");\n    }\n}\n// Java lesson 1637: CyclicBarrier",
        "خروجی نمونه:\nسد رد شد\nتوضیح: هماهنگی با CyclicBarrier.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1638,
        "Phaser",
        "در این درس «Phaser» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Phaser: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Phaser: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Phaser phaser = new Phaser(1);\n        phaser.arriveAndAwaitAdvance();\n        System.out.println(\"فاز \" + phaser.getPhase());\n    }\n}\n// Java lesson 1638: Phaser",
        "خروجی نمونه:\nفاز 1\nتوضیح: هماهنگی چندمرحله‌ای با Phaser.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1639,
        "Semaphore",
        "در این درس «Semaphore» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Semaphore: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Semaphore: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Semaphore sem = new Semaphore(1);\n        sem.acquire();\n        sem.release();\n        System.out.println(\"مجوز آزاد شد\");\n    }\n}\n// Java lesson 1639: Semaphore",
        "خروجی نمونه:\nمجوز آزاد شد\nتوضیح: کنترل دسترسی با Semaphore.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1640,
        "Exchanger",
        "در این درس «Exchanger» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Exchanger: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Exchanger: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Exchanger<String> exchanger = new Exchanger<>();\n        System.out.println(\"Exchanger برای تبادل داده بین دو نخ است.\");\n    }\n}\n// Java lesson 1640: Exchanger",
        "خروجی نمونه:\nExchanger برای تبادل داده بین دو نخ است.\nتوضیح: تبادل داده با Exchanger.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1641,
        "Locks",
        "در این درس «Locks» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Locks: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Locks: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Lock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(\"قفل گرفته شد\");\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n// Java lesson 1641: Locks",
        "خروجی نمونه:\nقفل گرفته شد\nتوضیح: قفل صریح با ReentrantLock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1642,
        "Lock Interface",
        "در این درس «Lock Interface» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Lock Interface: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Lock Interface: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Lock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(\"قفل گرفته شد\");\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n// Java lesson 1642: Lock Interface",
        "خروجی نمونه:\nقفل گرفته شد\nتوضیح: قفل صریح با ReentrantLock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1643,
        "ReentrantLock",
        "در این درس «ReentrantLock» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ReentrantLock: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ReentrantLock: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Lock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(\"قفل گرفته شد\");\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n// Java lesson 1643: ReentrantLock",
        "خروجی نمونه:\nقفل گرفته شد\nتوضیح: قفل صریح با ReentrantLock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1644,
        "ReadWriteLock",
        "در این درس «ReadWriteLock» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ReadWriteLock: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ReadWriteLock: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Lock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(\"قفل گرفته شد\");\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n// Java lesson 1644: ReadWriteLock",
        "خروجی نمونه:\nقفل گرفته شد\nتوضیح: قفل صریح با ReentrantLock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1645,
        "ReentrantReadWriteLock",
        "در این درس «ReentrantReadWriteLock» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ReentrantReadWriteLock: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ReentrantReadWriteLock: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Lock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(\"قفل گرفته شد\");\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n// Java lesson 1645: ReentrantReadWriteLock",
        "خروجی نمونه:\nقفل گرفته شد\nتوضیح: قفل صریح با ReentrantLock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1646,
        "StampedLock",
        "در این درس «StampedLock» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["StampedLock: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "StampedLock: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Lock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(\"قفل گرفته شد\");\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n// Java lesson 1646: StampedLock",
        "خروجی نمونه:\nقفل گرفته شد\nتوضیح: قفل صریح با ReentrantLock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1647,
        "Condition Interface",
        "در این درس «Condition Interface» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Condition Interface: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Condition Interface: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Lock lock = new ReentrantLock();\n        lock.lock();\n        try {\n            System.out.println(\"قفل گرفته شد\");\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n// Java lesson 1647: Condition Interface",
        "خروجی نمونه:\nقفل گرفته شد\nتوضیح: قفل صریح با ReentrantLock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1648,
        "Atomic Variables",
        "در این درس «Atomic Variables» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Atomic Variables: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Atomic Variables: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger counter = new AtomicInteger();\n        counter.incrementAndGet();\n        System.out.println(counter.get());\n    }\n}\n// Java lesson 1648: Atomic Variables",
        "خروجی نمونه:\n1\nتوضیح: عملیات اتمیک بدون قفل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1649,
        "AtomicInteger",
        "در این درس «AtomicInteger» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["AtomicInteger: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "AtomicInteger: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger counter = new AtomicInteger();\n        counter.incrementAndGet();\n        System.out.println(counter.get());\n    }\n}\n// Java lesson 1649: AtomicInteger",
        "خروجی نمونه:\n1\nتوضیح: عملیات اتمیک بدون قفل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1650,
        "AtomicLong",
        "در این درس «AtomicLong» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["AtomicLong: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "AtomicLong: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger counter = new AtomicInteger();\n        counter.incrementAndGet();\n        System.out.println(counter.get());\n    }\n}\n// Java lesson 1650: AtomicLong",
        "خروجی نمونه:\n1\nتوضیح: عملیات اتمیک بدون قفل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1651,
        "AtomicBoolean",
        "در این درس «AtomicBoolean» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["AtomicBoolean: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "AtomicBoolean: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger counter = new AtomicInteger();\n        counter.incrementAndGet();\n        System.out.println(counter.get());\n    }\n}\n// Java lesson 1651: AtomicBoolean",
        "خروجی نمونه:\n1\nتوضیح: عملیات اتمیک بدون قفل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1652,
        "AtomicReference",
        "در این درس «AtomicReference» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["AtomicReference: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "AtomicReference: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger counter = new AtomicInteger();\n        counter.incrementAndGet();\n        System.out.println(counter.get());\n    }\n}\n// Java lesson 1652: AtomicReference",
        "خروجی نمونه:\n1\nتوضیح: عملیات اتمیک بدون قفل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1653,
        "LongAdder",
        "در این درس «LongAdder» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["LongAdder: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "LongAdder: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger counter = new AtomicInteger();\n        counter.incrementAndGet();\n        System.out.println(counter.get());\n    }\n}\n// Java lesson 1653: LongAdder",
        "خروجی نمونه:\n1\nتوضیح: عملیات اتمیک بدون قفل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1654,
        "LongAccumulator",
        "در این درس «LongAccumulator» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["LongAccumulator: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "LongAccumulator: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger counter = new AtomicInteger();\n        counter.incrementAndGet();\n        System.out.println(counter.get());\n    }\n}\n// Java lesson 1654: LongAccumulator",
        "خروجی نمونه:\n1\nتوضیح: عملیات اتمیک بدون قفل.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1655,
        "Concurrent Programming Patterns",
        "در این درس «Concurrent Programming Patterns» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Concurrent Programming Patterns: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Concurrent Programming Patterns: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(1);\n        System.out.println(pool.submit(() -> \"همروندی امن\").get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1655: Concurrent Programming Patterns",
        "خروجی نمونه:\nهمروندی امن\nتوضیح: نکات هم‌روندی در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1656,
        "Producer-Consumer Pattern",
        "در این درس «Producer-Consumer Pattern» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Producer-Consumer Pattern: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Producer-Consumer Pattern: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(1);\n        queue.put(1);\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1656: Producer-Consumer Pattern",
        "خروجی نمونه:\n1\nتوضیح: الگوی تولیدکننده-مصرف‌کننده با صف مسدودکننده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1657,
        "Thread Confinement",
        "در این درس «Thread Confinement» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Thread Confinement: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Thread Confinement: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(1);\n        System.out.println(pool.submit(() -> \"همروندی امن\").get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1657: Thread Confinement",
        "خروجی نمونه:\nهمروندی امن\nتوضیح: نکات هم‌روندی در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1658,
        "Immutable Objects in Concurrency",
        "در این درس «Immutable Objects in Concurrency» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Immutable Objects in Concurrency: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Immutable Objects in Concurrency: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(1);\n        System.out.println(pool.submit(() -> \"همروندی امن\").get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1658: Immutable Objects in Concurrency",
        "خروجی نمونه:\nهمروندی امن\nتوضیح: نکات هم‌روندی در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1659,
        "Fork/Join Framework",
        "در این درس «Fork/Join Framework» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Fork/Join Framework: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Fork/Join Framework: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CompletableFuture.supplyAsync(() -> 6 * 7).thenAccept(System.out::println).join();\n    }\n}\n// Java lesson 1659: Fork/Join Framework",
        "خروجی نمونه:\n42\nتوضیح: نمونه‌ای از Concurrency API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1660,
        "ForkJoinPool",
        "در این درس «ForkJoinPool» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ForkJoinPool: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ForkJoinPool: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(java.util.stream.IntStream.rangeClosed(1, 10).parallel().sum());\n    }\n}\n// Java lesson 1660: ForkJoinPool",
        "خروجی نمونه:\n55\nتوضیح: پردازش موازی با Fork/Join و Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1661,
        "RecursiveTask",
        "در این درس «RecursiveTask» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["RecursiveTask: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "RecursiveTask: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(java.util.stream.IntStream.rangeClosed(1, 10).parallel().sum());\n    }\n}\n// Java lesson 1661: RecursiveTask",
        "خروجی نمونه:\n55\nتوضیح: پردازش موازی با Fork/Join و Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1662,
        "RecursiveAction",
        "در این درس «RecursiveAction» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["RecursiveAction: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "RecursiveAction: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(java.util.stream.IntStream.rangeClosed(1, 10).parallel().sum());\n    }\n}\n// Java lesson 1662: RecursiveAction",
        "خروجی نمونه:\n55\nتوضیح: پردازش موازی با Fork/Join و Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1663,
        "Parallelism",
        "در این درس «Parallelism» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Parallelism: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Parallelism: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(java.util.stream.IntStream.rangeClosed(1, 10).parallel().sum());\n    }\n}\n// Java lesson 1663: Parallelism",
        "خروجی نمونه:\n55\nتوضیح: پردازش موازی با Fork/Join و Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1664,
        "Parallel Streams",
        "در این درس «Parallel Streams» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Parallel Streams: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Parallel Streams: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(java.util.stream.IntStream.rangeClosed(1, 10).parallel().sum());\n    }\n}\n// Java lesson 1664: Parallel Streams",
        "خروجی نمونه:\n55\nتوضیح: پردازش موازی با Fork/Join و Stream.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1665,
        "Concurrency Best Practices",
        "در این درس «Concurrency Best Practices» را بررسی می‌کنیم. این بخش به Concurrency API اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Concurrency Best Practices: Concurrency API: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Concurrency Best Practices: کاربرد Concurrency API در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین Concurrency API با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\nimport java.util.concurrent.locks.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService pool = Executors.newFixedThreadPool(1);\n        System.out.println(pool.submit(() -> \"همروندی امن\").get());\n        pool.shutdown();\n    }\n}\n// Java lesson 1665: Concurrency Best Practices",
        "خروجی نمونه:\nهمروندی امن\nتوضیح: نکات هم‌روندی در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Concurrency API را با ورودی‌های مختلف بسنجید.",
        "java");

})();
