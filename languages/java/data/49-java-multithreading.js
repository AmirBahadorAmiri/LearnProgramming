(function () {
    const add = javaGroup("49. Java Multithreading");

    add(1562,
        "Java Threads",
        "در این درس «Java Threads» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Threads: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Java Threads: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> System.out.println(\"نخ امن\"));\n        t.start();\n        t.join();\n        System.out.println(\"اتمام\");\n    }\n}\n// Java lesson 1562: Java Threads",
        "خروجی نمونه:\nنخ امن\nاتمام\nتوضیح: اصول نوشتن کد چندنخی امن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1563,
        "Processes vs Threads",
        "در این درس «Processes vs Threads» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Processes vs Threads: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Processes vs Threads: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> {});\n        System.out.println(t.getState());\n        t.start();\n        t.join();\n        System.out.println(t.getState());\n    }\n}\n// Java lesson 1563: Processes vs Threads",
        "خروجی نمونه:\nNEW\nTERMINATED\nتوضیح: چرخه حیات و وضعیت نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1564,
        "Thread Lifecycle",
        "در این درس «Thread Lifecycle» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Lifecycle: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Lifecycle: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> {});\n        System.out.println(t.getState());\n        t.start();\n        t.join();\n        System.out.println(t.getState());\n    }\n}\n// Java lesson 1564: Thread Lifecycle",
        "خروجی نمونه:\nNEW\nTERMINATED\nتوضیح: چرخه حیات و وضعیت نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1565,
        "Thread States",
        "در این درس «Thread States» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread States: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread States: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> {});\n        System.out.println(t.getState());\n        t.start();\n        t.join();\n        System.out.println(t.getState());\n    }\n}\n// Java lesson 1565: Thread States",
        "خروجی نمونه:\nNEW\nTERMINATED\nتوضیح: چرخه حیات و وضعیت نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1566,
        "Creating Threads",
        "در این درس «Creating Threads» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Creating Threads: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Creating Threads: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread thread = new Thread(() -> System.out.println(\"Thread در حال اجرا\"));\n        thread.start();\n        thread.join();\n    }\n}\n// Java lesson 1566: Creating Threads",
        "خروجی نمونه:\nThread در حال اجرا\nتوضیح: ساخت و اجرای Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1567,
        "Thread Class",
        "در این درس «Thread Class» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Class: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Class: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread thread = new Thread(() -> System.out.println(\"Thread در حال اجرا\"));\n        thread.start();\n        thread.join();\n    }\n}\n// Java lesson 1567: Thread Class",
        "خروجی نمونه:\nThread در حال اجرا\nتوضیح: ساخت و اجرای Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1568,
        "Runnable Interface",
        "در این درس «Runnable Interface» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Runnable Interface: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Runnable Interface: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Runnable task = () -> System.out.println(\"اجرای Runnable\");\n        new Thread(task).start();\n    }\n}\n// Java lesson 1568: Runnable Interface",
        "خروجی نمونه:\nاجرای Runnable\nتوضیح: پیاده‌سازی Runnable.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1569,
        "Callable Interface",
        "در این درس «Callable Interface» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Callable Interface: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Callable Interface: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        FutureTask<Integer> task = new FutureTask<>(() -> 40 + 2);\n        new Thread(task).start();\n        System.out.println(task.get());\n    }\n}\n// Java lesson 1569: Callable Interface",
        "خروجی نمونه:\n42\nتوضیح: وظیفه دارای خروجی با Callable.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1570,
        "Starting Threads",
        "در این درس «Starting Threads» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Starting Threads: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Starting Threads: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread thread = new Thread(() -> System.out.println(\"Thread در حال اجرا\"));\n        thread.start();\n        thread.join();\n    }\n}\n// Java lesson 1570: Starting Threads",
        "خروجی نمونه:\nThread در حال اجرا\nتوضیح: ساخت و اجرای Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1571,
        "run() Method",
        "در این درس «run() Method» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["run() Method: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "run() Method: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread thread = new Thread(() -> System.out.println(\"Thread در حال اجرا\"));\n        thread.start();\n        thread.join();\n    }\n}\n// Java lesson 1571: run() Method",
        "خروجی نمونه:\nThread در حال اجرا\nتوضیح: ساخت و اجرای Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1572,
        "start() Method",
        "در این درس «start() Method» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["start() Method: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "start() Method: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread thread = new Thread(() -> System.out.println(\"Thread در حال اجرا\"));\n        thread.start();\n        thread.join();\n    }\n}\n// Java lesson 1572: start() Method",
        "خروجی نمونه:\nThread در حال اجرا\nتوضیح: ساخت و اجرای Thread.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1573,
        "Thread.sleep()",
        "در این درس «Thread.sleep()» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread.sleep(): مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread.sleep(): نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread.sleep(10);\n        System.out.println(\"بعد از مکث کوتاه\");\n    }\n}\n// Java lesson 1573: Thread.sleep()",
        "خروجی نمونه:\nبعد از مکث کوتاه\nتوضیح: مکث نخ با Thread.sleep.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1574,
        "Thread.join()",
        "در این درس «Thread.join()» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread.join(): مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread.join(): نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> System.out.println(\"کار نخ\"));\n        t.start();\n        t.join();\n        System.out.println(\"پایان\");\n    }\n}\n// Java lesson 1574: Thread.join()",
        "خروجی نمونه:\nکار نخ\nپایان\nتوضیح: انتظار برای پایان نخ با join.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1575,
        "Thread.yield()",
        "در این درس «Thread.yield()» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread.yield(): مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread.yield(): نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Thread.yield();\n        System.out.println(\"نخ اجرا شد\");\n    }\n}\n// Java lesson 1575: Thread.yield()",
        "خروجی نمونه:\nنخ اجرا شد\nتوضیح: واگذاری زمان CPU با yield.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1576,
        "Thread Interruption",
        "در این درس «Thread Interruption» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Interruption: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Interruption: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Thread t = Thread.currentThread();\n        t.interrupt();\n        System.out.println(Thread.interrupted());\n    }\n}\n// Java lesson 1576: Thread Interruption",
        "خروجی نمونه:\ntrue\nتوضیح: قطع اجرای نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1577,
        "Interrupt Handling",
        "در این درس «Interrupt Handling» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Interrupt Handling: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Interrupt Handling: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Thread t = Thread.currentThread();\n        t.interrupt();\n        System.out.println(Thread.interrupted());\n    }\n}\n// Java lesson 1577: Interrupt Handling",
        "خروجی نمونه:\ntrue\nتوضیح: قطع اجرای نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1578,
        "Thread Priority",
        "در این درس «Thread Priority» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Priority: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Priority: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Thread t = new Thread(() -> {});\n        t.setPriority(Thread.MAX_PRIORITY);\n        System.out.println(t.getPriority());\n    }\n}\n// Java lesson 1578: Thread Priority",
        "خروجی نمونه:\n10\nتوضیح: تنظیم اولویت نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1579,
        "Daemon Threads",
        "در این درس «Daemon Threads» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Daemon Threads: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Daemon Threads: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Thread t = new Thread(() -> {});\n        t.setDaemon(true);\n        System.out.println(t.isDaemon());\n    }\n}\n// Java lesson 1579: Daemon Threads",
        "خروجی نمونه:\ntrue\nتوضیح: نخ daemon.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1580,
        "Thread Naming",
        "در این درس «Thread Naming» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Naming: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Naming: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Thread t = new Thread(() -> {});\n        t.setName(\"worker-1\");\n        System.out.println(t.getName());\n    }\n}\n// Java lesson 1580: Thread Naming",
        "خروجی نمونه:\nworker-1\nتوضیح: نام‌گذاری نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1581,
        "Thread Groups",
        "در این درس «Thread Groups» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Groups: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Groups: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ThreadGroup group = new ThreadGroup(\"workers\");\n        Thread t = new Thread(group, () -> {});\n        System.out.println(group.getName());\n    }\n}\n// Java lesson 1581: Thread Groups",
        "خروجی نمونه:\nworkers\nتوضیح: گروه‌بندی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1582,
        "Thread Scheduling",
        "در این درس «Thread Scheduling» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Scheduling: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Scheduling: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> {});\n        System.out.println(t.getState());\n        t.start();\n        t.join();\n        System.out.println(t.getState());\n    }\n}\n// Java lesson 1582: Thread Scheduling",
        "خروجی نمونه:\nNEW\nTERMINATED\nتوضیح: چرخه حیات و وضعیت نخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1583,
        "Race Conditions",
        "در این درس «Race Conditions» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Race Conditions: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Race Conditions: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Counter { int value; synchronized void increment() { value++; } }\n\n    public static void main(String[] args) throws Exception {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(counter::increment);\n        Thread t2 = new Thread(counter::increment);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.value);\n    }\n}\n// Java lesson 1583: Race Conditions",
        "خروجی نمونه:\n2\nتوضیح: حفاظت از حالت مشترک با synchronized.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1584,
        "Thread Safety",
        "در این درس «Thread Safety» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Safety: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Safety: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Counter { int value; synchronized void increment() { value++; } }\n\n    public static void main(String[] args) throws Exception {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(counter::increment);\n        Thread t2 = new Thread(counter::increment);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.value);\n    }\n}\n// Java lesson 1584: Thread Safety",
        "خروجی نمونه:\n2\nتوضیح: حفاظت از حالت مشترک با synchronized.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1585,
        "Shared Mutable State",
        "در این درس «Shared Mutable State» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Shared Mutable State: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Shared Mutable State: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        int[] counter = {0};\n        Thread t = new Thread(() -> counter[0]++);\n        t.start(); t.join();\n        System.out.println(counter[0]);\n    }\n}\n// Java lesson 1585: Shared Mutable State",
        "خروجی نمونه:\n1\nتوضیح: دسترسی مشترک به حالت تغییرپذیر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1586,
        "Thread Synchronization",
        "در این درس «Thread Synchronization» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Synchronization: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Synchronization: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Counter { int value; synchronized void increment() { value++; } }\n\n    public static void main(String[] args) throws Exception {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(counter::increment);\n        Thread t2 = new Thread(counter::increment);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.value);\n    }\n}\n// Java lesson 1586: Thread Synchronization",
        "خروجی نمونه:\n2\nتوضیح: حفاظت از حالت مشترک با synchronized.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1587,
        "synchronized Keyword",
        "در این درس «synchronized Keyword» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["synchronized Keyword: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "synchronized Keyword: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Counter { int value; synchronized void increment() { value++; } }\n\n    public static void main(String[] args) throws Exception {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(counter::increment);\n        Thread t2 = new Thread(counter::increment);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.value);\n    }\n}\n// Java lesson 1587: synchronized Keyword",
        "خروجی نمونه:\n2\nتوضیح: حفاظت از حالت مشترک با synchronized.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1588,
        "Synchronized Methods",
        "در این درس «Synchronized Methods» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Synchronized Methods: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Synchronized Methods: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> System.out.println(\"سلام از نخ\"));\n        t.start();\n        t.join();\n    }\n}\n// Java lesson 1588: Synchronized Methods",
        "خروجی نمونه:\nسلام از نخ\nتوضیح: نمونه‌ای از Multithreading.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1589,
        "Synchronized Blocks",
        "در این درس «Synchronized Blocks» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Synchronized Blocks: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Synchronized Blocks: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Thread t = new Thread(() -> System.out.println(\"سلام از نخ\"));\n        t.start();\n        t.join();\n    }\n}\n// Java lesson 1589: Synchronized Blocks",
        "خروجی نمونه:\nسلام از نخ\nتوضیح: نمونه‌ای از Multithreading.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1590,
        "Intrinsic Locks",
        "در این درس «Intrinsic Locks» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Intrinsic Locks: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Intrinsic Locks: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Counter { int value; synchronized void increment() { value++; } }\n\n    public static void main(String[] args) throws Exception {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(counter::increment);\n        Thread t2 = new Thread(counter::increment);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.value);\n    }\n}\n// Java lesson 1590: Intrinsic Locks",
        "خروجی نمونه:\n2\nتوضیح: حفاظت از حالت مشترک با synchronized.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1591,
        "Monitor Locks",
        "در این درس «Monitor Locks» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Monitor Locks: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Monitor Locks: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Counter { int value; synchronized void increment() { value++; } }\n\n    public static void main(String[] args) throws Exception {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(counter::increment);\n        Thread t2 = new Thread(counter::increment);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.value);\n    }\n}\n// Java lesson 1591: Monitor Locks",
        "خروجی نمونه:\n2\nتوضیح: حفاظت از حالت مشترک با synchronized.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1592,
        "Deadlocks",
        "در این درس «Deadlocks» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Deadlocks: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Deadlocks: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Object lockA = new Object();\n        Object lockB = new Object();\n        Thread t1 = new Thread(() -> {\n            synchronized (lockA) { System.out.println(\"قفل A گرفته شد\"); }\n        });\n        t1.start();\n        t1.join();\n    }\n}\n// Java lesson 1592: Deadlocks",
        "خروجی نمونه:\nقفل A گرفته شد\nتوضیح: قفل‌گذاری و پرهیز از deadlock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1593,
        "Livelocks",
        "در این درس «Livelocks» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Livelocks: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Livelocks: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Object lockA = new Object();\n        Object lockB = new Object();\n        Thread t1 = new Thread(() -> {\n            synchronized (lockA) { System.out.println(\"قفل A گرفته شد\"); }\n        });\n        t1.start();\n        t1.join();\n    }\n}\n// Java lesson 1593: Livelocks",
        "خروجی نمونه:\nقفل A گرفته شد\nتوضیح: قفل‌گذاری و پرهیز از deadlock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1594,
        "Starvation",
        "در این درس «Starvation» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Starvation: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Starvation: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Object lockA = new Object();\n        Object lockB = new Object();\n        Thread t1 = new Thread(() -> {\n            synchronized (lockA) { System.out.println(\"قفل A گرفته شد\"); }\n        });\n        t1.start();\n        t1.join();\n    }\n}\n// Java lesson 1594: Starvation",
        "خروجی نمونه:\nقفل A گرفته شد\nتوضیح: قفل‌گذاری و پرهیز از deadlock.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1595,
        "Volatile Keyword",
        "در این درس «Volatile Keyword» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Volatile Keyword: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Volatile Keyword: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Flag { volatile boolean running = false; }\n\n    public static void main(String[] args) {\n        Flag flag = new Flag();\n        flag.running = true;\n        System.out.println(flag.running);\n    }\n}\n// Java lesson 1595: Volatile Keyword",
        "خروجی نمونه:\ntrue\nتوضیح: مفهوم visibility و volatile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1596,
        "Atomicity",
        "در این درس «Atomicity» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Atomicity: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Atomicity: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Flag { volatile boolean running = false; }\n\n    public static void main(String[] args) {\n        Flag flag = new Flag();\n        flag.running = true;\n        System.out.println(flag.running);\n    }\n}\n// Java lesson 1596: Atomicity",
        "خروجی نمونه:\ntrue\nتوضیح: مفهوم visibility و volatile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1597,
        "Visibility",
        "در این درس «Visibility» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Visibility: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Visibility: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Flag { volatile boolean running = false; }\n\n    public static void main(String[] args) {\n        Flag flag = new Flag();\n        flag.running = true;\n        System.out.println(flag.running);\n    }\n}\n// Java lesson 1597: Visibility",
        "خروجی نمونه:\ntrue\nتوضیح: مفهوم visibility و volatile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1598,
        "Memory Consistency",
        "در این درس «Memory Consistency» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory Consistency: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Memory Consistency: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Flag { volatile boolean running = false; }\n\n    public static void main(String[] args) {\n        Flag flag = new Flag();\n        flag.running = true;\n        System.out.println(flag.running);\n    }\n}\n// Java lesson 1598: Memory Consistency",
        "خروجی نمونه:\ntrue\nتوضیح: مفهوم visibility و volatile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1599,
        "Java Memory Model",
        "در این درس «Java Memory Model» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Memory Model: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Java Memory Model: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Flag { volatile boolean running = false; }\n\n    public static void main(String[] args) {\n        Flag flag = new Flag();\n        flag.running = true;\n        System.out.println(flag.running);\n    }\n}\n// Java lesson 1599: Java Memory Model",
        "خروجی نمونه:\ntrue\nتوضیح: مفهوم visibility و volatile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1600,
        "Happens-Before Relationship",
        "در این درس «Happens-Before Relationship» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Happens-Before Relationship: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Happens-Before Relationship: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Flag { volatile boolean running = false; }\n\n    public static void main(String[] args) {\n        Flag flag = new Flag();\n        flag.running = true;\n        System.out.println(flag.running);\n    }\n}\n// Java lesson 1600: Happens-Before Relationship",
        "خروجی نمونه:\ntrue\nتوضیح: مفهوم visibility و volatile.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1601,
        "Thread Safety Best Practices",
        "در این درس «Thread Safety Best Practices» را بررسی می‌کنیم. در این بخش Multithreading را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Thread Safety Best Practices: مفاهیم اصلی Multithreading و قواعد پایه آن در Java.", "Thread Safety Best Practices: نکات عملی Multithreading برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Multithreading با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    static class Counter { int value; synchronized void increment() { value++; } }\n\n    public static void main(String[] args) throws Exception {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(counter::increment);\n        Thread t2 = new Thread(counter::increment);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.value);\n    }\n}\n// Java lesson 1601: Thread Safety Best Practices",
        "خروجی نمونه:\n2\nتوضیح: حفاظت از حالت مشترک با synchronized.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Multithreading را با ورودی‌های مختلف بسنجید.",
        "java");

})();
