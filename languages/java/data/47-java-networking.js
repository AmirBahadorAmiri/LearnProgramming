(function () {
    const add = javaGroup("47. Java Networking");

    add(1481,
        "Java Networking",
        "در این درس «Java Networking» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Networking: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Networking: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(URI.create(\"https://example.com\").getHost());\n    }\n}\n// Java lesson 1481: Java Networking",
        "خروجی نمونه:\nexample.com\nتوضیح: نمونه‌ای از Networking.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1482,
        "Network Fundamentals",
        "در این درس «Network Fundamentals» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Network Fundamentals: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Network Fundamentals: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1482: Network Fundamentals",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1483,
        "IP Addresses",
        "در این درس «IP Addresses» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["IP Addresses: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "IP Addresses: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1483: IP Addresses",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1484,
        "Ports",
        "در این درس «Ports» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Ports: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Ports: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1484: Ports",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1485,
        "Protocols",
        "در این درس «Protocols» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Protocols: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Protocols: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1485: Protocols",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1486,
        "TCP",
        "در این درس «TCP» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["TCP: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "TCP: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1486: TCP",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1487,
        "UDP",
        "در این درس «UDP» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["UDP: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "UDP: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        DatagramSocket socket = new DatagramSocket(0);\n        byte[] data = \"سلام\".getBytes();\n        DatagramPacket packet = new DatagramPacket(data, data.length, InetAddress.getLoopbackAddress(), socket.getLocalPort());\n        socket.send(packet);\n        System.out.println(\"بسته UDP ارسال شد\");\n        socket.close();\n    }\n}\n// Java lesson 1487: UDP",
        "خروجی نمونه:\nبسته UDP ارسال شد\nتوضیح: ارسال بسته UDP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1488,
        "DNS",
        "در این درس «DNS» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["DNS: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "DNS: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1488: DNS",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1489,
        "URI",
        "در این درس «URI» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["URI: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "URI: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        URI uri = URI.create(\"https://example.com/path?q=java\");\n        System.out.println(uri.getHost() + \" \" + uri.getPath());\n    }\n}\n// Java lesson 1489: URI",
        "خروجی نمونه:\nexample.com /path\nتوضیح: تجزیه URI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1490,
        "URL",
        "در این درس «URL» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["URL: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "URL: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        URL url = new URL(\"https://example.com/api\");\n        System.out.println(url.getProtocol() + \"://\" + url.getHost());\n    }\n}\n// Java lesson 1490: URL",
        "خروجی نمونه:\nhttps://example.com\nتوضیح: کار با URL.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1491,
        "URLConnection",
        "در این درس «URLConnection» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["URLConnection: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "URLConnection: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        URL url = new URL(\"https://example.com/api\");\n        System.out.println(url.getProtocol() + \"://\" + url.getHost());\n    }\n}\n// Java lesson 1491: URLConnection",
        "خروجی نمونه:\nhttps://example.com\nتوضیح: کار با URL.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1492,
        "HttpURLConnection",
        "در این درس «HttpURLConnection» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HttpURLConnection: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HttpURLConnection: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        URL url = new URL(\"https://example.com/api\");\n        System.out.println(url.getProtocol() + \"://\" + url.getHost());\n    }\n}\n// Java lesson 1492: HttpURLConnection",
        "خروجی نمونه:\nhttps://example.com\nتوضیح: کار با URL.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1493,
        "Socket Programming",
        "در این درس «Socket Programming» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Socket Programming: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Socket Programming: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Socket socket = new Socket();\n        socket.connect(new InetSocketAddress(\"example.com\", 80), 1000);\n        System.out.println(socket.isConnected());\n        socket.close();\n    }\n}\n// Java lesson 1493: Socket Programming",
        "خروجی نمونه:\ntrue\nتوضیح: اتصال TCP با Socket.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1494,
        "Socket Class",
        "در این درس «Socket Class» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Socket Class: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Socket Class: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Socket socket = new Socket();\n        socket.connect(new InetSocketAddress(\"example.com\", 80), 1000);\n        System.out.println(socket.isConnected());\n        socket.close();\n    }\n}\n// Java lesson 1494: Socket Class",
        "خروجی نمونه:\ntrue\nتوضیح: اتصال TCP با Socket.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1495,
        "ServerSocket Class",
        "در این درس «ServerSocket Class» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ServerSocket Class: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "ServerSocket Class: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ServerSocket server = new ServerSocket(0);\n        System.out.println(\"پورت سرور: \" + server.getLocalPort());\n        server.close();\n    }\n}\n// Java lesson 1495: ServerSocket Class",
        "خروجی نمونه:\nپورت سرور: 0\nتوضیح: ساخت سرور TCP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1496,
        "DatagramSocket",
        "در این درس «DatagramSocket» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["DatagramSocket: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "DatagramSocket: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        DatagramSocket socket = new DatagramSocket(0);\n        byte[] data = \"سلام\".getBytes();\n        DatagramPacket packet = new DatagramPacket(data, data.length, InetAddress.getLoopbackAddress(), socket.getLocalPort());\n        socket.send(packet);\n        System.out.println(\"بسته UDP ارسال شد\");\n        socket.close();\n    }\n}\n// Java lesson 1496: DatagramSocket",
        "خروجی نمونه:\nبسته UDP ارسال شد\nتوضیح: ارسال بسته UDP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1497,
        "DatagramPacket",
        "در این درس «DatagramPacket» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["DatagramPacket: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "DatagramPacket: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        DatagramSocket socket = new DatagramSocket(0);\n        byte[] data = \"سلام\".getBytes();\n        DatagramPacket packet = new DatagramPacket(data, data.length, InetAddress.getLoopbackAddress(), socket.getLocalPort());\n        socket.send(packet);\n        System.out.println(\"بسته UDP ارسال شد\");\n        socket.close();\n    }\n}\n// Java lesson 1497: DatagramPacket",
        "خروجی نمونه:\nبسته UDP ارسال شد\nتوضیح: ارسال بسته UDP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1498,
        "InetAddress",
        "در این درس «InetAddress» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["InetAddress: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "InetAddress: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        System.out.println(InetAddress.getLoopbackAddress().getHostAddress());\n    }\n}\n// Java lesson 1498: InetAddress",
        "خروجی نمونه:\n127.0.0.1\nتوضیح: آدرس IP با InetAddress.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1499,
        "Network Interfaces",
        "در این درس «Network Interfaces» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Network Interfaces: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Network Interfaces: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        for (NetworkInterface nic : Collections.list(NetworkInterface.getNetworkInterfaces())) {\n            if (!nic.isLoopback()) System.out.println(nic.getName());\n        }\n    }\n}\n// Java lesson 1499: Network Interfaces",
        "خروجی نمونه:\neth0\nتوضیح: فهرست رابط‌های شبکه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1500,
        "TCP Client",
        "در این درس «TCP Client» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["TCP Client: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "TCP Client: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Socket socket = new Socket();\n        socket.connect(new InetSocketAddress(\"example.com\", 80), 1000);\n        System.out.println(socket.isConnected());\n        socket.close();\n    }\n}\n// Java lesson 1500: TCP Client",
        "خروجی نمونه:\ntrue\nتوضیح: اتصال TCP با Socket.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1501,
        "TCP Server",
        "در این درس «TCP Server» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["TCP Server: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "TCP Server: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ServerSocket server = new ServerSocket(0);\n        System.out.println(\"پورت سرور: \" + server.getLocalPort());\n        server.close();\n    }\n}\n// Java lesson 1501: TCP Server",
        "خروجی نمونه:\nپورت سرور: 0\nتوضیح: ساخت سرور TCP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1502,
        "UDP Client",
        "در این درس «UDP Client» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["UDP Client: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "UDP Client: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        DatagramSocket socket = new DatagramSocket(0);\n        byte[] data = \"سلام\".getBytes();\n        DatagramPacket packet = new DatagramPacket(data, data.length, InetAddress.getLoopbackAddress(), socket.getLocalPort());\n        socket.send(packet);\n        System.out.println(\"بسته UDP ارسال شد\");\n        socket.close();\n    }\n}\n// Java lesson 1502: UDP Client",
        "خروجی نمونه:\nبسته UDP ارسال شد\nتوضیح: ارسال بسته UDP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1503,
        "UDP Server",
        "در این درس «UDP Server» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["UDP Server: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "UDP Server: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        DatagramSocket socket = new DatagramSocket(0);\n        byte[] data = \"سلام\".getBytes();\n        DatagramPacket packet = new DatagramPacket(data, data.length, InetAddress.getLoopbackAddress(), socket.getLocalPort());\n        socket.send(packet);\n        System.out.println(\"بسته UDP ارسال شد\");\n        socket.close();\n    }\n}\n// Java lesson 1503: UDP Server",
        "خروجی نمونه:\nبسته UDP ارسال شد\nتوضیح: ارسال بسته UDP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1504,
        "Socket Timeouts",
        "در این درس «Socket Timeouts» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Socket Timeouts: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Socket Timeouts: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Socket socket = new Socket();\n        socket.setSoTimeout(1000);\n        System.out.println(socket.getSoTimeout());\n        socket.close();\n    }\n}\n// Java lesson 1504: Socket Timeouts",
        "خروجی نمونه:\n1000\nتوضیح: تنظیم timeout سوکت.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1505,
        "Network Streams",
        "در این درس «Network Streams» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Network Streams: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Network Streams: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        Socket socket = new Socket();\n        socket.connect(new InetSocketAddress(\"example.com\", 80), 1000);\n        System.out.println(socket.isConnected());\n        socket.close();\n    }\n}\n// Java lesson 1505: Network Streams",
        "خروجی نمونه:\ntrue\nتوضیح: اتصال TCP با Socket.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1506,
        "Java HTTP Client",
        "در این درس «Java HTTP Client» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java HTTP Client: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java HTTP Client: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(URI.create(\"https://example.com\").getHost());\n    }\n}\n// Java lesson 1506: Java HTTP Client",
        "خروجی نمونه:\nexample.com\nتوضیح: نمونه‌ای از Networking.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1507,
        "HttpClient",
        "در این درس «HttpClient» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HttpClient: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HttpClient: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpClient client = HttpClient.newHttpClient();\n        System.out.println(client.version());\n    }\n}\n// Java lesson 1507: HttpClient",
        "خروجی نمونه:\nHTTP_2\nتوضیح: ساخت کلاینت HTTP مدرن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1508,
        "HttpRequest",
        "در این درس «HttpRequest» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HttpRequest: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HttpRequest: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).GET().build();\n        System.out.println(request.method() + \" \" + request.uri().getHost());\n    }\n}\n// Java lesson 1508: HttpRequest",
        "خروجی نمونه:\nGET example.com\nتوضیح: ساخت درخواست HTTP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1509,
        "HttpResponse",
        "در این درس «HttpResponse» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HttpResponse: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HttpResponse: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        HttpResponse<String> response = HttpClient.newHttpClient().send(HttpRequest.newBuilder(URI.create(\"https://example.com\")).GET().build(), HttpResponse.BodyHandlers.ofString());\n        System.out.println(response.statusCode());\n    }\n}\n// Java lesson 1509: HttpResponse",
        "خروجی نمونه:\n200\nتوضیح: دریافت پاسخ HTTP.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1510,
        "HTTP Methods",
        "در این درس «HTTP Methods» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HTTP Methods: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HTTP Methods: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).method(\"POST\", HttpRequest.BodyPublishers.ofString(\"{\\\"name\\\":\\\"Java\\\"}\")).build();\n        System.out.println(request.method() + \" \" + request.bodyPublisher().isPresent());\n    }\n}\n// Java lesson 1510: HTTP Methods",
        "خروجی نمونه:\nPOST true\nتوضیح: ارسال متد و بدنه درخواست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1511,
        "GET Requests",
        "در این درس «GET Requests» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["GET Requests: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "GET Requests: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(URI.create(\"https://example.com\").getHost());\n    }\n}\n// Java lesson 1511: GET Requests",
        "خروجی نمونه:\nexample.com\nتوضیح: نمونه‌ای از Networking.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1512,
        "POST Requests",
        "در این درس «POST Requests» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["POST Requests: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "POST Requests: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).method(\"POST\", HttpRequest.BodyPublishers.ofString(\"{\\\"name\\\":\\\"Java\\\"}\")).build();\n        System.out.println(request.method() + \" \" + request.bodyPublisher().isPresent());\n    }\n}\n// Java lesson 1512: POST Requests",
        "خروجی نمونه:\nPOST true\nتوضیح: ارسال متد و بدنه درخواست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1513,
        "PUT Requests",
        "در این درس «PUT Requests» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["PUT Requests: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "PUT Requests: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).method(\"POST\", HttpRequest.BodyPublishers.ofString(\"{\\\"name\\\":\\\"Java\\\"}\")).build();\n        System.out.println(request.method() + \" \" + request.bodyPublisher().isPresent());\n    }\n}\n// Java lesson 1513: PUT Requests",
        "خروجی نمونه:\nPOST true\nتوضیح: ارسال متد و بدنه درخواست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1514,
        "DELETE Requests",
        "در این درس «DELETE Requests» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["DELETE Requests: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "DELETE Requests: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).method(\"POST\", HttpRequest.BodyPublishers.ofString(\"{\\\"name\\\":\\\"Java\\\"}\")).build();\n        System.out.println(request.method() + \" \" + request.bodyPublisher().isPresent());\n    }\n}\n// Java lesson 1514: DELETE Requests",
        "خروجی نمونه:\nPOST true\nتوضیح: ارسال متد و بدنه درخواست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1515,
        "HTTP Headers",
        "در این درس «HTTP Headers» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HTTP Headers: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HTTP Headers: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).header(\"Accept\", \"application/json\").GET().build();\n        System.out.println(request.headers().map());\n    }\n}\n// Java lesson 1515: HTTP Headers",
        "خروجی نمونه:\n{Accept=[application/json]}\nتوضیح: تنظیم هدرهای درخواست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1516,
        "HTTP Status Codes",
        "در این درس «HTTP Status Codes» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HTTP Status Codes: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HTTP Status Codes: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        HttpResponse<String> response = HttpClient.newHttpClient().send(HttpRequest.newBuilder(URI.create(\"https://example.com\")).GET().build(), HttpResponse.BodyHandlers.ofString());\n        System.out.println(response.statusCode() + \" \" + response.body().length());\n    }\n}\n// Java lesson 1516: HTTP Status Codes",
        "خروجی نمونه:\n200 1256\nتوضیح: خواندن کد وضعیت و بدنه پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1517,
        "Request Bodies",
        "در این درس «Request Bodies» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Request Bodies: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Request Bodies: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) {\n        HttpRequest request = HttpRequest.newBuilder(URI.create(\"https://example.com\")).method(\"POST\", HttpRequest.BodyPublishers.ofString(\"{\\\"name\\\":\\\"Java\\\"}\")).build();\n        System.out.println(request.method() + \" \" + request.bodyPublisher().isPresent());\n    }\n}\n// Java lesson 1517: Request Bodies",
        "خروجی نمونه:\nPOST true\nتوضیح: ارسال متد و بدنه درخواست.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1518,
        "Response Bodies",
        "در این درس «Response Bodies» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Response Bodies: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Response Bodies: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        HttpResponse<String> response = HttpClient.newHttpClient().send(HttpRequest.newBuilder(URI.create(\"https://example.com\")).GET().build(), HttpResponse.BodyHandlers.ofString());\n        System.out.println(response.statusCode() + \" \" + response.body().length());\n    }\n}\n// Java lesson 1518: Response Bodies",
        "خروجی نمونه:\n200 1256\nتوضیح: خواندن کد وضعیت و بدنه پاسخ.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1519,
        "Asynchronous HTTP Requests",
        "در این درس «Asynchronous HTTP Requests» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Asynchronous HTTP Requests: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Asynchronous HTTP Requests: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        CompletableFuture<HttpResponse<String>> future = HttpClient.newHttpClient().sendAsync(HttpRequest.newBuilder(URI.create(\"https://example.com\")).GET().build(), HttpResponse.BodyHandlers.ofString());\n        System.out.println(future.join().statusCode());\n    }\n}\n// Java lesson 1519: Asynchronous HTTP Requests",
        "خروجی نمونه:\n200\nتوضیح: درخواست HTTP ناهمگام.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1520,
        "WebSocket API",
        "در این درس «WebSocket API» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["WebSocket API: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "WebSocket API: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1520: WebSocket API",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1521,
        "Network Security",
        "در این درس «Network Security» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Network Security: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Network Security: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SSLContext ssl = SSLContext.getDefault();\n        System.out.println(ssl.getProtocol());\n    }\n}\n// Java lesson 1521: Network Security",
        "خروجی نمونه:\nTLSv1.3\nتوضیح: استفاده از TLS/SSL در اتصال.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1522,
        "TLS and SSL",
        "در این درس «TLS and SSL» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["TLS and SSL: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "TLS and SSL: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SSLContext ssl = SSLContext.getDefault();\n        System.out.println(ssl.getProtocol());\n    }\n}\n// Java lesson 1522: TLS and SSL",
        "خروجی نمونه:\nTLSv1.3\nتوضیح: استفاده از TLS/SSL در اتصال.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1523,
        "HTTPS",
        "در این درس «HTTPS» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["HTTPS: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "HTTPS: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.net.*;\nimport java.net.http.*;\nimport java.io.*;\nimport java.util.*;\nimport java.util.concurrent.CompletableFuture;\nimport javax.net.ssl.SSLContext;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        SSLContext ssl = SSLContext.getDefault();\n        System.out.println(ssl.getProtocol());\n    }\n}\n// Java lesson 1523: HTTPS",
        "خروجی نمونه:\nTLSv1.3\nتوضیح: استفاده از TLS/SSL در اتصال.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1524,
        "Networking Best Practices",
        "در این درس «Networking Best Practices» را بررسی می‌کنیم. این بخش به شبکه (Networking) اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Networking Best Practices: شبکه (Networking): تعریف، هدف و جایگاه این مبحث در زبان Java.", "Networking Best Practices: کاربرد شبکه (Networking) در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین شبکه (Networking) با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "TCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\n# Java lesson 1524: Networking Best Practices",
        "خروجی نمونه:\nTCP: اتصال مطمئن و ترتیبی\nUDP: بسته‌های سبک و بدون اتصال\nHTTP: پروتکل لایه کاربرد روی TCP/TLS\nتوضیح: مبانی شبکه در Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار شبکه (Networking) را با ورودی‌های مختلف بسنجید.",
        "text");

})();
