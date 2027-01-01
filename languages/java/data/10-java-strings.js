(function () {
    const add = javaGroup("10. Java Strings");

    add(296,
        "Java Strings",
        "در این درس «Java Strings» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Strings: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "Java Strings: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java\";\n        System.out.println(text.length());\n        System.out.println(text.toUpperCase());\n    }\n}\n// Java lesson 296: Java Strings",
        "خروجی نمونه:\n4\nJAVA\nتوضیح: متد یا مفهوم «Java Strings» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(297,
        "String Class",
        "در این درس «String Class» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Class: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Class: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Hello\";\n        String upper = text.toUpperCase();\n        System.out.println(upper);\n    }\n}\n// Java lesson 297: String Class",
        "خروجی نمونه:\nHELLO\nتوضیح: متد یا مفهوم «String Class» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(298,
        "Creating Strings",
        "در این درس «Creating Strings» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Creating Strings: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "Creating Strings: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String a = \"Java\";\n        String b = new String(\"Java\");\n        System.out.println(a + \" / \" + b);\n    }\n}\n// Java lesson 298: Creating Strings",
        "خروجی نمونه:\nJava / Java\nتوضیح: متد یا مفهوم «Creating Strings» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(299,
        "String Literals",
        "در این درس «String Literals» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Literals: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Literals: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String a = \"Java\";\n        String b = \"Java\";\n        System.out.println(a == b);\n    }\n}\n// Java lesson 299: String Literals",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «String Literals» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(300,
        "String Constructors",
        "در این درس «String Constructors» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Constructors: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Constructors: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        char[] letters = {'J', 'a', 'v', 'a'};\n        String text = new String(letters);\n        System.out.println(text);\n    }\n}\n// Java lesson 300: String Constructors",
        "خروجی نمونه:\nJava\nتوضیح: متد یا مفهوم «String Constructors» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(301,
        "String Immutability",
        "در این درس «String Immutability» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Immutability: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Immutability: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java\";\n        text.toUpperCase();\n        System.out.println(text);\n        System.out.println(text.toUpperCase());\n    }\n}\n// Java lesson 301: String Immutability",
        "خروجی نمونه:\nJava\nJAVA\nتوضیح: متد یا مفهوم «String Immutability» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(302,
        "String Pool",
        "در این درس «String Pool» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Pool: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Pool: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String a = \"Pool\";\n        String b = \"Pool\";\n        System.out.println(a == b);\n    }\n}\n// Java lesson 302: String Pool",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «String Pool» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(303,
        "String Interning",
        "در این درس «String Interning» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Interning: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Interning: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String a = new String(\"Java\").intern();\n        String b = \"Java\";\n        System.out.println(a == b);\n    }\n}\n// Java lesson 303: String Interning",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «String Interning» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(304,
        "String Comparison",
        "در این درس «String Comparison» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Comparison: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Comparison: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String a = \"Java\";\n        String b = \"Java\";\n        System.out.println(a.equals(b));\n    }\n}\n// Java lesson 304: String Comparison",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «String Comparison» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(305,
        "== vs equals()",
        "در این درس «== vs equals()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["== vs equals(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "== vs equals(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String a = new String(\"Java\");\n        String b = \"Java\";\n        System.out.println(a == b);\n        System.out.println(a.equals(b));\n    }\n}\n// Java lesson 305: == vs equals()",
        "خروجی نمونه:\nfalse\ntrue\nتوضیح: متد یا مفهوم «== vs equals()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(306,
        "equalsIgnoreCase()",
        "در این درس «equalsIgnoreCase()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["equalsIgnoreCase(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "equalsIgnoreCase(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java\".equalsIgnoreCase(\"java\"));\n    }\n}\n// Java lesson 306: equalsIgnoreCase()",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «equalsIgnoreCase()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(307,
        "compareTo()",
        "در این درس «compareTo()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["compareTo(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "compareTo(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"apple\".compareTo(\"banana\"));\n    }\n}\n// Java lesson 307: compareTo()",
        "خروجی نمونه:\n-1\nتوضیح: متد یا مفهوم «compareTo()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(308,
        "compareToIgnoreCase()",
        "در این درس «compareToIgnoreCase()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["compareToIgnoreCase(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "compareToIgnoreCase(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java\".compareToIgnoreCase(\"java\"));\n    }\n}\n// Java lesson 308: compareToIgnoreCase()",
        "خروجی نمونه:\n0\nتوضیح: متد یا مفهوم «compareToIgnoreCase()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(309,
        "String Concatenation",
        "در این درس «String Concatenation» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Concatenation: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Concatenation: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String first = \"Java\";\n        String result = first + \" \" + 27;\n        System.out.println(result);\n    }\n}\n// Java lesson 309: String Concatenation",
        "خروجی نمونه:\nJava 27\nتوضیح: متد یا مفهوم «String Concatenation» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(310,
        "concat()",
        "در این درس «concat()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["concat(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "concat(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String result = \"Java\".concat(\" 27\");\n        System.out.println(result);\n    }\n}\n// Java lesson 310: concat()",
        "خروجی نمونه:\nJava 27\nتوضیح: متد یا مفهوم «concat()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(311,
        "String Length",
        "در این درس «String Length» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Length: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Length: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java\";\n        System.out.println(text.length());\n    }\n}\n// Java lesson 311: String Length",
        "خروجی نمونه:\n4\nتوضیح: متد یا مفهوم «String Length» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(312,
        "length()",
        "در این درس «length()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["length(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "length(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello\".length());\n    }\n}\n// Java lesson 312: length()",
        "خروجی نمونه:\n5\nتوضیح: متد یا مفهوم «length()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(313,
        "charAt()",
        "در این درس «charAt()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["charAt(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "charAt(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java\".charAt(1));\n    }\n}\n// Java lesson 313: charAt()",
        "خروجی نمونه:\na\nتوضیح: متد یا مفهوم «charAt()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(314,
        "substring()",
        "در این درس «substring()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["substring(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "substring(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"JavaScript\";\n        System.out.println(text.substring(0, 4));\n        System.out.println(text.substring(4));\n    }\n}\n// Java lesson 314: substring()",
        "خروجی نمونه:\nJava\nScript\nتوضیح: متد یا مفهوم «substring()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(315,
        "contains()",
        "در این درس «contains()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["contains(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "contains(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java 27\".contains(\"27\"));\n    }\n}\n// Java lesson 315: contains()",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «contains()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(316,
        "startsWith()",
        "در این درس «startsWith()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["startsWith(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "startsWith(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java\".startsWith(\"Ja\"));\n    }\n}\n// Java lesson 316: startsWith()",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «startsWith()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(317,
        "endsWith()",
        "در این درس «endsWith()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["endsWith(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "endsWith(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Main.java\".endsWith(\".java\"));\n    }\n}\n// Java lesson 317: endsWith()",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «endsWith()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(318,
        "indexOf()",
        "در این درس «indexOf()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["indexOf(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "indexOf(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"banana\".indexOf(\"na\"));\n    }\n}\n// Java lesson 318: indexOf()",
        "خروجی نمونه:\n2\nتوضیح: متد یا مفهوم «indexOf()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(319,
        "lastIndexOf()",
        "در این درس «lastIndexOf()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["lastIndexOf(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "lastIndexOf(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"banana\".lastIndexOf(\"na\"));\n    }\n}\n// Java lesson 319: lastIndexOf()",
        "خروجی نمونه:\n4\nتوضیح: متد یا مفهوم «lastIndexOf()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(320,
        "toUpperCase()",
        "در این درس «toUpperCase()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["toUpperCase(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "toUpperCase(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"java\".toUpperCase());\n    }\n}\n// Java lesson 320: toUpperCase()",
        "خروجی نمونه:\nJAVA\nتوضیح: متد یا مفهوم «toUpperCase()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(321,
        "toLowerCase()",
        "در این درس «toLowerCase()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["toLowerCase(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "toLowerCase(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"JAVA\".toLowerCase());\n    }\n}\n// Java lesson 321: toLowerCase()",
        "خروجی نمونه:\njava\nتوضیح: متد یا مفهوم «toLowerCase()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(322,
        "trim()",
        "در این درس «trim()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["trim(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "trim(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"[\" + \"  Java  \".trim() + \"]\");\n    }\n}\n// Java lesson 322: trim()",
        "خروجی نمونه:\n[Java]\nتوضیح: متد یا مفهوم «trim()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(323,
        "strip()",
        "در این درس «strip()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["strip(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "strip(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"[\" + \"  Java  \".strip() + \"]\");\n    }\n}\n// Java lesson 323: strip()",
        "خروجی نمونه:\n[Java]\nتوضیح: متد یا مفهوم «strip()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(324,
        "stripLeading()",
        "در این درس «stripLeading()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["stripLeading(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "stripLeading(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"[\" + \"  Java\".stripLeading() + \"]\");\n    }\n}\n// Java lesson 324: stripLeading()",
        "خروجی نمونه:\n[Java]\nتوضیح: متد یا مفهوم «stripLeading()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(325,
        "stripTrailing()",
        "در این درس «stripTrailing()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["stripTrailing(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "stripTrailing(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"[\" + \"Java  \".stripTrailing() + \"]\");\n    }\n}\n// Java lesson 325: stripTrailing()",
        "خروجی نمونه:\n[Java]\nتوضیح: متد یا مفهوم «stripTrailing()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(326,
        "isEmpty()",
        "در این درس «isEmpty()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["isEmpty(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "isEmpty(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"\".isEmpty());\n        System.out.println(\" \".isEmpty());\n    }\n}\n// Java lesson 326: isEmpty()",
        "خروجی نمونه:\ntrue\nfalse\nتوضیح: متد یا مفهوم «isEmpty()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(327,
        "isBlank()",
        "در این درس «isBlank()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["isBlank(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "isBlank(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"   \".isBlank());\n    }\n}\n// Java lesson 327: isBlank()",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «isBlank()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(328,
        "replace()",
        "در این درس «replace()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["replace(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "replace(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java 17\".replace(\"17\", \"27\"));\n    }\n}\n// Java lesson 328: replace()",
        "خروجی نمونه:\nJava 27\nتوضیح: متد یا مفهوم «replace()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(329,
        "replaceAll()",
        "در این درس «replaceAll()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["replaceAll(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "replaceAll(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"a1b2c3\".replaceAll(\"\\\\d\", \"#\"));\n    }\n}\n// Java lesson 329: replaceAll()",
        "خروجی نمونه:\na#b#c#\nتوضیح: متد یا مفهوم «replaceAll()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(330,
        "replaceFirst()",
        "در این درس «replaceFirst()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["replaceFirst(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "replaceFirst(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"a1b2c3\".replaceFirst(\"\\\\d\", \"#\"));\n    }\n}\n// Java lesson 330: replaceFirst()",
        "خروجی نمونه:\na#b2c3\nتوضیح: متد یا مفهوم «replaceFirst()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(331,
        "split()",
        "در این درس «split()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["split(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "split(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] parts = \"red,green,blue\".split(\",\");\n        System.out.println(parts.length);\n        System.out.println(parts[1]);\n    }\n}\n// Java lesson 331: split()",
        "خروجی نمونه:\n3\ngreen\nتوضیح: متد یا مفهوم «split()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(332,
        "join()",
        "در این درس «join()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["join(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "join(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String result = String.join(\"-\", \"Java\", \"27\", \"LTS\");\n        System.out.println(result);\n    }\n}\n// Java lesson 332: join()",
        "خروجی نمونه:\nJava-27-LTS\nتوضیح: متد یا مفهوم «join()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(333,
        "String Formatting",
        "در این درس «String Formatting» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Formatting: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Formatting: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = String.format(\"%s %d\", \"Java\", 27);\n        System.out.println(text);\n    }\n}\n// Java lesson 333: String Formatting",
        "خروجی نمونه:\nJava 27\nتوضیح: متد یا مفهوم «String Formatting» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(334,
        "String.format()",
        "در این درس «String.format()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String.format(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String.format(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(String.format(\"%05d\", 42));\n    }\n}\n// Java lesson 334: String.format()",
        "خروجی نمونه:\n00042\nتوضیح: متد یا مفهوم «String.format()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(335,
        "formatted()",
        "در این درس «formatted()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["formatted(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "formatted(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"%s-%d\".formatted(\"JDK\", 27));\n    }\n}\n// Java lesson 335: formatted()",
        "خروجی نمونه:\nJDK-27\nتوضیح: متد یا مفهوم «formatted()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(336,
        "String Value Conversion",
        "در این درس «String Value Conversion» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Value Conversion: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Value Conversion: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = String.valueOf(3.14);\n        System.out.println(text);\n    }\n}\n// Java lesson 336: String Value Conversion",
        "خروجی نمونه:\n3.14\nتوضیح: متد یا مفهوم «String Value Conversion» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(337,
        "valueOf()",
        "در این درس «valueOf()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["valueOf(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "valueOf(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(String.valueOf(true));\n        System.out.println(String.valueOf(123));\n    }\n}\n// Java lesson 337: valueOf()",
        "خروجی نمونه:\ntrue\n123\nتوضیح: متد یا مفهوم «valueOf()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(338,
        "String Character Access",
        "در این درس «String Character Access» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Character Access: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Character Access: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java\";\n        for (int i = 0; i < text.length(); i++) {\n            System.out.println(text.charAt(i));\n        }\n    }\n}\n// Java lesson 338: String Character Access",
        "خروجی نمونه:\nJ\na\nv\na\nتوضیح: متد یا مفهوم «String Character Access» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(339,
        "toCharArray()",
        "در این درس «toCharArray()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["toCharArray(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "toCharArray(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        char[] chars = \"Java\".toCharArray();\n        System.out.println(chars.length + \" \" + chars[0]);\n    }\n}\n// Java lesson 339: toCharArray()",
        "خروجی نمونه:\n4 J\nتوضیح: متد یا مفهوم «toCharArray()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(340,
        "getBytes()",
        "در این درس «getBytes()» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["getBytes(): مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "getBytes(): نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        byte[] bytes = \"Java\".getBytes();\n        System.out.println(bytes.length);\n    }\n}\n// Java lesson 340: getBytes()",
        "خروجی نمونه:\n4\nتوضیح: متد یا مفهوم «getBytes()» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(341,
        "String Searching",
        "در این درس «String Searching» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Searching: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Searching: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"Java Programming\";\n        System.out.println(text.contains(\"Pro\"));\n        System.out.println(text.indexOf(\"Java\"));\n    }\n}\n// Java lesson 341: String Searching",
        "خروجی نمونه:\ntrue\n0\nتوضیح: متد یا مفهوم «String Searching» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(342,
        "String Manipulation",
        "در این درس «String Manipulation» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Manipulation: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Manipulation: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"  hello java  \";\n        System.out.println(text.trim().replace(\"java\", \"Java\").toUpperCase());\n    }\n}\n// Java lesson 342: String Manipulation",
        "خروجی نمونه:\nHELLO JAVA\nتوضیح: متد یا مفهوم «String Manipulation» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(343,
        "String Unicode Support",
        "در این درس «String Unicode Support» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Unicode Support: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Unicode Support: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String emoji = \"Java ☕\";\n        System.out.println(emoji.length());\n        System.out.println(emoji.codePointCount(0, emoji.length()));\n    }\n}\n// Java lesson 343: String Unicode Support",
        "خروجی نمونه:\n7\n6\nتوضیح: متد یا مفهوم «String Unicode Support» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(344,
        "String Code Points",
        "در این درس «String Code Points» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Code Points: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Code Points: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"A☕\";\n        text.codePoints().forEach(cp -> System.out.println(cp));\n    }\n}\n// Java lesson 344: String Code Points",
        "خروجی نمونه:\n65\n9749\nتوضیح: متد یا مفهوم «String Code Points» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(345,
        "StringBuilder",
        "در این درس «StringBuilder» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["StringBuilder: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "StringBuilder: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"Java\");\n        sb.append(\" \").append(27);\n        System.out.println(sb);\n    }\n}\n// Java lesson 345: StringBuilder",
        "خروجی نمونه:\nJava 27\nتوضیح: متد یا مفهوم «StringBuilder» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(346,
        "StringBuffer",
        "در این درس «StringBuffer» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["StringBuffer: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "StringBuffer: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        StringBuffer sb = new StringBuffer(\"Java\");\n        sb.append(\" 27\");\n        System.out.println(sb);\n    }\n}\n// Java lesson 346: StringBuffer",
        "خروجی نمونه:\nJava 27\nتوضیح: متد یا مفهوم «StringBuffer» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(347,
        "StringBuilder vs StringBuffer",
        "در این درس «StringBuilder vs StringBuffer» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["StringBuilder vs StringBuffer: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "StringBuilder vs StringBuffer: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder builder = new StringBuilder();\n        builder.append(\"fast\");\n        System.out.println(builder);\n    }\n}\n// Java lesson 347: StringBuilder vs StringBuffer",
        "خروجی نمونه:\nfast\nStringBuilder همگام‌سازی ندارد و سریع‌تر است.\nتوضیح: متد یا مفهوم «StringBuilder vs StringBuffer» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(348,
        "StringBuilder Methods",
        "در این درس «StringBuilder Methods» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["StringBuilder Methods: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "StringBuilder Methods: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"Java\");\n        sb.insert(4, \" 27\");\n        sb.reverse();\n        sb.reverse();\n        System.out.println(sb);\n    }\n}\n// Java lesson 348: StringBuilder Methods",
        "خروجی نمونه:\nJava 27\nتوضیح: متد یا مفهوم «StringBuilder Methods» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(349,
        "StringBuilder Capacity",
        "در این درس «StringBuilder Capacity» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["StringBuilder Capacity: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "StringBuilder Capacity: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        StringBuilder sb = new StringBuilder(\"Java\");\n        System.out.println(sb.capacity());\n        System.out.println(sb.length());\n    }\n}\n// Java lesson 349: StringBuilder Capacity",
        "خروجی نمونه:\n20\n4\nتوضیح: متد یا مفهوم «StringBuilder Capacity» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(350,
        "StringBuilder Performance",
        "در این درس «StringBuilder Performance» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["StringBuilder Performance: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "StringBuilder Performance: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        long start = System.nanoTime();\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < 100; i++) sb.append(i);\n        System.out.println(sb.length());\n        System.out.println(\"elapsed: \" + (System.nanoTime() - start > 0));\n    }\n}\n// Java lesson 350: StringBuilder Performance",
        "خروجی نمونه:\n192\nelapsed: true\nتوضیح: متد یا مفهوم «StringBuilder Performance» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(351,
        "Text Blocks",
        "در این درس «Text Blocks» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Text Blocks: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "Text Blocks: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"\"\"\n                خط اول\n                خط دوم\n                \"\"\";\n        System.out.println(text.lines().count());\n        System.out.println(text.strip());\n    }\n}\n// Java lesson 351: Text Blocks",
        "خروجی نمونه:\n2\nخط اول\nخط دوم\nتوضیح: تعریف رشته چندخطی با Text Block.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(352,
        "Multiline Strings",
        "در این درس «Multiline Strings» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Multiline Strings: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "Multiline Strings: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String text = \"\"\"\n                خط اول\n                خط دوم\n                \"\"\";\n        System.out.println(text.lines().count());\n        System.out.println(text.strip());\n    }\n}\n// Java lesson 352: Multiline Strings",
        "خروجی نمونه:\n2\nخط اول\nخط دوم\nتوضیح: تعریف رشته چندخطی با Text Block.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

    add(353,
        "String Best Practices",
        "در این درس «String Best Practices» را بررسی می‌کنیم. در این بخش رشته‌ها و کلاس String را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["String Best Practices: مفاهیم اصلی رشته‌ها و کلاس String و قواعد پایه آن در Java.", "String Best Practices: نکات عملی رشته‌ها و کلاس String برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین رشته‌ها و کلاس String با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.regex.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String input = \"  Java  \";\n        String clean = input.strip();\n        System.out.println(clean.equalsIgnoreCase(\"java\"));\n    }\n}\n// Java lesson 353: String Best Practices",
        "خروجی نمونه:\ntrue\nتوضیح: متد یا مفهوم «String Best Practices» در کلاس String.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار رشته‌ها و کلاس String را با ورودی‌های مختلف بسنجید.",
        "java");

})();
