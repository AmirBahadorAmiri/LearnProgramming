(function () {
    const add = javaGroup("31. Java LinkedList and Specialized Lists");

    add(925,
        "LinkedList",
        "در این درس «LinkedList» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "LinkedList: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>(List.of(\"Java\", \"LinkedList\"));\n        list.addFirst(\"Start\");\n        System.out.println(list);\n    }\n}\n// Java lesson 925: LinkedList",
        "خروجی نمونه:\n[Start, Java, LinkedList]\nتوضیح: نمونه‌ای از LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(926,
        "Doubly Linked Lists",
        "در این درس «Doubly Linked Lists» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Doubly Linked Lists: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "Doubly Linked Lists: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>(List.of(\"A\", \"B\", \"C\"));\n        System.out.println(list.getFirst() + \" <-> \" + list.getLast());\n    }\n}\n// Java lesson 926: Doubly Linked Lists",
        "خروجی نمونه:\nA <-> C\nتوضیح: ساختار گره‌های دوطرفه LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(927,
        "LinkedList Nodes",
        "در این درس «LinkedList Nodes» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList Nodes: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "LinkedList Nodes: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>(List.of(\"A\", \"B\", \"C\"));\n        System.out.println(list.getFirst() + \" <-> \" + list.getLast());\n    }\n}\n// Java lesson 927: LinkedList Nodes",
        "خروجی نمونه:\nA <-> C\nتوضیح: ساختار گره‌های دوطرفه LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(928,
        "LinkedList Operations",
        "در این درس «LinkedList Operations» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList Operations: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "LinkedList Operations: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>(List.of(\"Java\", \"LinkedList\"));\n        list.addFirst(\"Start\");\n        System.out.println(list);\n    }\n}\n// Java lesson 928: LinkedList Operations",
        "خروجی نمونه:\n[Start, Java, LinkedList]\nتوضیح: نمونه‌ای از LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(929,
        "addFirst()",
        "در این درس «addFirst()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["addFirst(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "addFirst(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>();\n        list.addFirst(\"A\");\n        list.addFirst(\"B\");\n        System.out.println(list);\n    }\n}\n// Java lesson 929: addFirst()",
        "خروجی نمونه:\n[B, A]\nتوضیح: افزودن به ابتدای LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(930,
        "addLast()",
        "در این درس «addLast()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["addLast(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "addLast(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>();\n        list.addLast(\"A\");\n        list.addLast(\"B\");\n        System.out.println(list);\n    }\n}\n// Java lesson 930: addLast()",
        "خروجی نمونه:\n[A, B]\nتوضیح: افزودن به انتهای LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(931,
        "getFirst()",
        "در این درس «getFirst()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["getFirst(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "getFirst(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new LinkedList<>(List.of(\"A\", \"B\")).getFirst());\n    }\n}\n// Java lesson 931: getFirst()",
        "خروجی نمونه:\nA\nتوضیح: گرفتن اولین عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(932,
        "getLast()",
        "در این درس «getLast()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["getLast(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "getLast(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new LinkedList<>(List.of(\"A\", \"B\")).getLast());\n    }\n}\n// Java lesson 932: getLast()",
        "خروجی نمونه:\nB\nتوضیح: گرفتن آخرین عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(933,
        "removeFirst()",
        "در این درس «removeFirst()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["removeFirst(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "removeFirst(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>(List.of(\"A\", \"B\"));\n        list.removeFirst();\n        System.out.println(list);\n    }\n}\n// Java lesson 933: removeFirst()",
        "خروجی نمونه:\n[B]\nتوضیح: حذف اولین عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(934,
        "removeLast()",
        "در این درس «removeLast()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["removeLast(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "removeLast(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>(List.of(\"A\", \"B\"));\n        list.removeLast();\n        System.out.println(list);\n    }\n}\n// Java lesson 934: removeLast()",
        "خروجی نمونه:\n[A]\nتوضیح: حذف آخرین عنصر.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(935,
        "offer()",
        "در این درس «offer()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["offer(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "offer(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<Integer> list = new LinkedList<>();\n        list.offer(7);\n        System.out.println(list.peek());\n    }\n}\n// Java lesson 935: offer()",
        "خروجی نمونه:\n7\nتوضیح: افزودن با offer در صف.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(936,
        "poll()",
        "در این درس «poll()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["poll(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "poll(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<Integer> list = new LinkedList<>(List.of(1, 2));\n        System.out.println(list.poll() + \" \" + list);\n    }\n}\n// Java lesson 936: poll()",
        "خروجی نمونه:\n1 [2]\nتوضیح: برداشتن سر صف با poll.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(937,
        "peek()",
        "در این درس «peek()» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["peek(): مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "peek(): نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new LinkedList<>(List.of(5)).peek());\n    }\n}\n// Java lesson 937: peek()",
        "خروجی نمونه:\n5\nتوضیح: دیدن سر صف بدون حذف.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(938,
        "LinkedList as List",
        "در این درس «LinkedList as List» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList as List: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "LinkedList as List: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = new LinkedList<>(List.of(\"a\", \"b\"));\n        System.out.println(list.get(1));\n    }\n}\n// Java lesson 938: LinkedList as List",
        "خروجی نمونه:\nb\nتوضیح: استفاده از LinkedList به‌عنوان List.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(939,
        "LinkedList as Queue",
        "در این درس «LinkedList as Queue» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList as Queue: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "LinkedList as Queue: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Queue<Integer> q = new LinkedList<>();\n        q.offer(1);\n        q.offer(2);\n        System.out.println(q.poll());\n    }\n}\n// Java lesson 939: LinkedList as Queue",
        "خروجی نمونه:\n1\nتوضیح: استفاده از LinkedList به‌عنوان Queue.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(940,
        "LinkedList as Deque",
        "در این درس «LinkedList as Deque» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList as Deque: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "LinkedList as Deque: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Deque<String> d = new LinkedList<>();\n        d.addFirst(\"A\");\n        d.addLast(\"B\");\n        System.out.println(d);\n    }\n}\n// Java lesson 940: LinkedList as Deque",
        "خروجی نمونه:\n[A, B]\nتوضیح: استفاده از LinkedList به‌عنوان Deque.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(941,
        "ArrayList vs LinkedList",
        "در این درس «ArrayList vs LinkedList» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ArrayList vs LinkedList: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "ArrayList vs LinkedList: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> array = new ArrayList<>(List.of(1, 2));\n        List<Integer> linked = new LinkedList<>(List.of(1, 2));\n        System.out.println(array.get(1) + \" / \" + linked.get(1));\n    }\n}\n// Java lesson 941: ArrayList vs LinkedList",
        "خروجی نمونه:\n2 / 2\nتوضیح: مقایسه دسترسی ArrayList و LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(942,
        "Vector",
        "در این درس «Vector» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Vector: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "Vector: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Vector<String> vector = new Vector<>();\n        vector.add(\"A\");\n        System.out.println(vector);\n    }\n}\n// Java lesson 942: Vector",
        "خروجی نمونه:\n[A]\nتوضیح: لیست همگام‌شده Vector.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(943,
        "Stack",
        "در این درس «Stack» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Stack: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "Stack: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Stack<Integer> stack = new Stack<>();\n        stack.push(1);\n        stack.push(2);\n        System.out.println(stack.pop());\n    }\n}\n// Java lesson 943: Stack",
        "خروجی نمونه:\n2\nتوضیح: عملیات LIFO با Stack.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(944,
        "CopyOnWriteArrayList",
        "در این درس «CopyOnWriteArrayList» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["CopyOnWriteArrayList: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "CopyOnWriteArrayList: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        CopyOnWriteArrayList<String> list = new CopyOnWriteArrayList<>();\n        list.add(\"Java\");\n        System.out.println(list);\n    }\n}\n// Java lesson 944: CopyOnWriteArrayList",
        "خروجی نمونه:\n[Java]\nتوضیح: لیست امن برای سناریوهای خواندن زیاد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(945,
        "ListIterator",
        "در این درس «ListIterator» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["ListIterator: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "ListIterator: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        ListIterator<String> it = List.of(\"A\", \"B\").listIterator();\n        while (it.hasNext()) System.out.println(it.next());\n    }\n}\n// Java lesson 945: ListIterator",
        "خروجی نمونه:\nA\nB\nتوضیح: پیمایش دوطرفه با ListIterator.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(946,
        "LinkedList Performance",
        "در این درس «LinkedList Performance» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["LinkedList Performance: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "LinkedList Performance: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<Integer> list = new LinkedList<>();\n        list.addFirst(1);\n        System.out.println(list.getFirst());\n    }\n}\n// Java lesson 946: LinkedList Performance",
        "خروجی نمونه:\n1\nتوضیح: هزینه درج در ابتدای LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

    add(947,
        "Specialized List Best Practices",
        "در این درس «Specialized List Best Practices» را بررسی می‌کنیم. در این بخش LinkedList و Listهای ویژه را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Specialized List Best Practices: مفاهیم اصلی LinkedList و Listهای ویژه و قواعد پایه آن در Java.", "Specialized List Best Practices: نکات عملی LinkedList و Listهای ویژه برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین LinkedList و Listهای ویژه با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> list = new LinkedList<>(List.of(\"Java\", \"LinkedList\"));\n        list.addFirst(\"Start\");\n        System.out.println(list);\n    }\n}\n// Java lesson 947: Specialized List Best Practices",
        "خروجی نمونه:\n[Start, Java, LinkedList]\nتوضیح: نمونه‌ای از LinkedList.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار LinkedList و Listهای ویژه را با ورودی‌های مختلف بسنجید.",
        "java");

})();
