(function () {
    const add = javaGroup("34. Java Queue, Deque and Iterators");

    add(1016,
        "Java Queue",
        "در این درس «Java Queue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Queue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Java Queue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> queue = new ArrayDeque<>();\n        queue.offer(\"Java\");\n        System.out.println(queue.poll());\n    }\n}\n// Java lesson 1016: Java Queue",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1017,
        "Queue Interface",
        "در این درس «Queue Interface» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Queue Interface: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Queue Interface: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> queue = new ArrayDeque<>();\n        queue.offer(\"Java\");\n        System.out.println(queue.poll());\n    }\n}\n// Java lesson 1017: Queue Interface",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1018,
        "PriorityQueue",
        "در این درس «PriorityQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["PriorityQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "PriorityQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.reverseOrder());\n        pq.offer(3); pq.offer(1); pq.offer(2);\n        System.out.println(pq.poll());\n    }\n}\n// Java lesson 1018: PriorityQueue",
        "خروجی نمونه:\n3\nتوضیح: صف اولویت‌دار با ترتیب سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1019,
        "Priority Queues",
        "در این درس «Priority Queues» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Priority Queues: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Priority Queues: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.reverseOrder());\n        pq.offer(3); pq.offer(1); pq.offer(2);\n        System.out.println(pq.poll());\n    }\n}\n// Java lesson 1019: Priority Queues",
        "خروجی نمونه:\n3\nتوضیح: صف اولویت‌دار با ترتیب سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1020,
        "Queue Ordering",
        "در این درس «Queue Ordering» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Queue Ordering: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Queue Ordering: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.reverseOrder());\n        pq.offer(3); pq.offer(1); pq.offer(2);\n        System.out.println(pq.poll());\n    }\n}\n// Java lesson 1020: Queue Ordering",
        "خروجی نمونه:\n3\nتوضیح: صف اولویت‌دار با ترتیب سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1021,
        "Comparator in PriorityQueue",
        "در این درس «Comparator in PriorityQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Comparator in PriorityQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Comparator in PriorityQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.reverseOrder());\n        pq.offer(3); pq.offer(1); pq.offer(2);\n        System.out.println(pq.poll());\n    }\n}\n// Java lesson 1021: Comparator in PriorityQueue",
        "خروجی نمونه:\n3\nتوضیح: صف اولویت‌دار با ترتیب سفارشی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1022,
        "Queue Operations",
        "در این درس «Queue Operations» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Queue Operations: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Queue Operations: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> queue = new ArrayDeque<>();\n        queue.offer(\"Java\");\n        System.out.println(queue.poll());\n    }\n}\n// Java lesson 1022: Queue Operations",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1023,
        "offer()",
        "در این درس «offer()» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["offer(): مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "offer(): نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<Integer> q = new ArrayDeque<>();\n        q.offer(5);\n        System.out.println(q.peek());\n    }\n}\n// Java lesson 1023: offer()",
        "خروجی نمونه:\n5\nتوضیح: افزودن با offer.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1024,
        "poll()",
        "در این درس «poll()» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["poll(): مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "poll(): نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<Integer> q = new ArrayDeque<>(List.of(5));\n        System.out.println(q.poll());\n    }\n}\n// Java lesson 1024: poll()",
        "خروجی نمونه:\n5\nتوضیح: حذف سر صف با poll.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1025,
        "peek()",
        "در این درس «peek()» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["peek(): مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "peek(): نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new ArrayDeque<>(List.of(5)).peek());\n    }\n}\n// Java lesson 1025: peek()",
        "خروجی نمونه:\n5\nتوضیح: دیدن سر صف.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1026,
        "Deque Interface",
        "در این درس «Deque Interface» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Deque Interface: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Deque Interface: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> deque = new ArrayDeque<>();\n        deque.push(1);\n        deque.push(2);\n        System.out.println(deque.pop() + \" \" + deque);\n    }\n}\n// Java lesson 1026: Deque Interface",
        "خروجی نمونه:\n2 [1]\nتوضیح: عملیات دوطرفه و پشته با ArrayDeque.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1027,
        "ArrayDeque",
        "در این درس «ArrayDeque» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ArrayDeque: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "ArrayDeque: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> deque = new ArrayDeque<>();\n        deque.push(1);\n        deque.push(2);\n        System.out.println(deque.pop() + \" \" + deque);\n    }\n}\n// Java lesson 1027: ArrayDeque",
        "خروجی نمونه:\n2 [1]\nتوضیح: عملیات دوطرفه و پشته با ArrayDeque.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1028,
        "LinkedList as Deque",
        "در این درس «LinkedList as Deque» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList as Deque: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "LinkedList as Deque: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> deque = new ArrayDeque<>();\n        deque.push(1);\n        deque.push(2);\n        System.out.println(deque.pop() + \" \" + deque);\n    }\n}\n// Java lesson 1028: LinkedList as Deque",
        "خروجی نمونه:\n2 [1]\nتوضیح: عملیات دوطرفه و پشته با ArrayDeque.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1029,
        "Double-Ended Queues",
        "در این درس «Double-Ended Queues» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Double-Ended Queues: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Double-Ended Queues: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> deque = new ArrayDeque<>();\n        deque.push(1);\n        deque.push(2);\n        System.out.println(deque.pop() + \" \" + deque);\n    }\n}\n// Java lesson 1029: Double-Ended Queues",
        "خروجی نمونه:\n2 [1]\nتوضیح: عملیات دوطرفه و پشته با ArrayDeque.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1030,
        "Stack Operations with Deque",
        "در این درس «Stack Operations with Deque» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Stack Operations with Deque: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Stack Operations with Deque: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<Integer> deque = new ArrayDeque<>();\n        deque.push(1);\n        deque.push(2);\n        System.out.println(deque.pop() + \" \" + deque);\n    }\n}\n// Java lesson 1030: Stack Operations with Deque",
        "خروجی نمونه:\n2 [1]\nتوضیح: عملیات دوطرفه و پشته با ArrayDeque.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1031,
        "Queue Implementations",
        "در این درس «Queue Implementations» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Queue Implementations: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Queue Implementations: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> queue = new ArrayDeque<>();\n        queue.offer(\"Java\");\n        System.out.println(queue.poll());\n    }\n}\n// Java lesson 1031: Queue Implementations",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1032,
        "BlockingQueue",
        "در این درس «BlockingQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["BlockingQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "BlockingQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);\n        queue.offer(\"A\");\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1032: BlockingQueue",
        "خروجی نمونه:\nA\nتوضیح: صف مسدودکننده برای هماهنگی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1033,
        "ArrayBlockingQueue",
        "در این درس «ArrayBlockingQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ArrayBlockingQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "ArrayBlockingQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);\n        queue.offer(\"A\");\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1033: ArrayBlockingQueue",
        "خروجی نمونه:\nA\nتوضیح: صف مسدودکننده برای هماهنگی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1034,
        "LinkedBlockingQueue",
        "در این درس «LinkedBlockingQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedBlockingQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "LinkedBlockingQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);\n        queue.offer(\"A\");\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1034: LinkedBlockingQueue",
        "خروجی نمونه:\nA\nتوضیح: صف مسدودکننده برای هماهنگی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1035,
        "PriorityBlockingQueue",
        "در این درس «PriorityBlockingQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["PriorityBlockingQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "PriorityBlockingQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);\n        queue.offer(\"A\");\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1035: PriorityBlockingQueue",
        "خروجی نمونه:\nA\nتوضیح: صف مسدودکننده برای هماهنگی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1036,
        "DelayQueue",
        "در این درس «DelayQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["DelayQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "DelayQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);\n        queue.offer(\"A\");\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1036: DelayQueue",
        "خروجی نمونه:\nA\nتوضیح: صف مسدودکننده برای هماهنگی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1037,
        "SynchronousQueue",
        "در این درس «SynchronousQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["SynchronousQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "SynchronousQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);\n        queue.offer(\"A\");\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1037: SynchronousQueue",
        "خروجی نمونه:\nA\nتوضیح: صف مسدودکننده برای هماهنگی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1038,
        "TransferQueue",
        "در این درس «TransferQueue» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["TransferQueue: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "TransferQueue: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        BlockingQueue<String> queue = new ArrayBlockingQueue<>(2);\n        queue.offer(\"A\");\n        System.out.println(queue.take());\n    }\n}\n// Java lesson 1038: TransferQueue",
        "خروجی نمونه:\nA\nتوضیح: صف مسدودکننده برای هماهنگی نخ‌ها.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1039,
        "Iterator",
        "در این درس «Iterator» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Iterator: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Iterator: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> queue = new ArrayDeque<>();\n        queue.offer(\"Java\");\n        System.out.println(queue.poll());\n    }\n}\n// Java lesson 1039: Iterator",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1040,
        "Iterator Interface",
        "در این درس «Iterator Interface» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Iterator Interface: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Iterator Interface: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> queue = new ArrayDeque<>();\n        queue.offer(\"Java\");\n        System.out.println(queue.poll());\n    }\n}\n// Java lesson 1040: Iterator Interface",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1041,
        "hasNext()",
        "در این درس «hasNext()» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["hasNext(): مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "hasNext(): نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Iterator<Integer> it = List.of(1).iterator();\n        System.out.println(it.hasNext());\n    }\n}\n// Java lesson 1041: hasNext()",
        "خروجی نمونه:\ntrue\nتوضیح: بررسی وجود عنصر بعدی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1042,
        "next()",
        "در این درس «next()» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["next(): مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "next(): نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Iterator<String> it = List.of(\"Java\").iterator();\n        System.out.println(it.next());\n    }\n}\n// Java lesson 1042: next()",
        "خروجی نمونه:\nJava\nتوضیح: خواندن عنصر بعدی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1043,
        "remove()",
        "در این درس «remove()» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["remove(): مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "remove(): نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"a\", \"b\"));\n        Iterator<String> it = list.iterator();\n        it.next();\n        it.remove();\n        System.out.println(list);\n    }\n}\n// Java lesson 1043: remove()",
        "خروجی نمونه:\n[b]\nتوضیح: حذف امن با Iterator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1044,
        "ListIterator",
        "در این درس «ListIterator» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ListIterator: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "ListIterator: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ListIterator<String> it = List.of(\"A\", \"B\").listIterator();\n        while (it.hasNext()) System.out.println(it.next());\n    }\n}\n// Java lesson 1044: ListIterator",
        "خروجی نمونه:\nA\nB\nتوضیح: پیمایش با ListIterator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1045,
        "Iterator vs ListIterator",
        "در این درس «Iterator vs ListIterator» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Iterator vs ListIterator: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Iterator vs ListIterator: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ListIterator<String> it = List.of(\"A\", \"B\").listIterator();\n        while (it.hasNext()) System.out.println(it.next());\n    }\n}\n// Java lesson 1045: Iterator vs ListIterator",
        "خروجی نمونه:\nA\nB\nتوضیح: پیمایش با ListIterator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1046,
        "Enhanced for Loop",
        "در این درس «Enhanced for Loop» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Enhanced for Loop: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Enhanced for Loop: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        for (String s : List.of(\"A\", \"B\")) System.out.println(s);\n    }\n}\n// Java lesson 1046: Enhanced for Loop",
        "خروجی نمونه:\nA\nB\nتوضیح: پیمایش ساده با for-each.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1047,
        "Fail-Fast Iterators",
        "در این درس «Fail-Fast Iterators» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Fail-Fast Iterators: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Fail-Fast Iterators: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(List.of(\"A\", \"B\"));\n        for (String s : list) {\n            if (s.equals(\"A\")) list.add(\"C\");\n        }\n    }\n}\n// Java lesson 1047: Fail-Fast Iterators",
        "خروجی نمونه:\nConcurrentModificationException رخ می‌دهد.\nتوضیح: رفتار fail-fast هنگام تغییر مجموعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1048,
        "Weakly Consistent Iterators",
        "در این درس «Weakly Consistent Iterators» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Weakly Consistent Iterators: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Weakly Consistent Iterators: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>(List.of(\"A\"));\n        for (String s : list) System.out.println(s);\n    }\n}\n// Java lesson 1048: Weakly Consistent Iterators",
        "خروجی نمونه:\nA\nتوضیح: پیمایش ضعیف‌سازگار در مجموعه‌های همزمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1049,
        "Spliterator",
        "در این درس «Spliterator» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Spliterator: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Spliterator: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Spliterator<String> sp = List.of(\"A\", \"B\").spliterator();\n        sp.forEachRemaining(System.out::println);\n    }\n}\n// Java lesson 1049: Spliterator",
        "خروجی نمونه:\nA\nB\nتوضیح: پیمایش موازی با Spliterator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1050,
        "Iterator Best Practices",
        "در این درس «Iterator Best Practices» را بررسی می‌کنیم. در این بخش Queue، Deque و Iteratorها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Iterator Best Practices: مفاهیم اصلی Queue، Deque و Iteratorها و قواعد پایه آن در Java.", "Iterator Best Practices: نکات عملی Queue، Deque و Iteratorها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Queue، Deque و Iteratorها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<String> queue = new ArrayDeque<>();\n        queue.offer(\"Java\");\n        System.out.println(queue.poll());\n    }\n}\n// Java lesson 1050: Iterator Best Practices",
        "خروجی نمونه:\nJava\nتوضیح: نمونه‌ای از Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Queue، Deque و Iteratorها را با ورودی‌های مختلف بسنجید.",
        "java");

})();
