(function () {
    const add = javaGroup("54. Java Modern Language Features");

    add(1742,
        "Local Variable Type Inference",
        "در این درس «Local Variable Type Inference» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Local Variable Type Inference: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Local Variable Type Inference: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        var names = List.of(\"Java\", \"27\");\n        System.out.println(names);\n    }\n}\n// Java lesson 1742: Local Variable Type Inference",
        "خروجی نمونه:\n[Java, 27]\nتوضیح: استنتاج نوع محلی با var.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1743,
        "var Keyword",
        "در این درس «var Keyword» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["var Keyword: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "var Keyword: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        var names = List.of(\"Java\", \"27\");\n        System.out.println(names);\n    }\n}\n// Java lesson 1743: var Keyword",
        "خروجی نمونه:\n[Java, 27]\nتوضیح: استنتاج نوع محلی با var.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1744,
        "Switch Expressions",
        "در این درس «Switch Expressions» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Switch Expressions: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Switch Expressions: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int day = 2;\n        String name = switch (day) {\n            case 1 -> \"شنبه\";\n            case 2 -> { yield \"یکشنبه\"; }\n            default -> \"سایر\";\n        };\n        System.out.println(name);\n    }\n}\n// Java lesson 1744: Switch Expressions",
        "خروجی نمونه:\nیکشنبه\nتوضیح: عبارت switch با arrow و yield.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1745,
        "Arrow Switch Labels",
        "در این درس «Arrow Switch Labels» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Arrow Switch Labels: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Arrow Switch Labels: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int day = 2;\n        String name = switch (day) {\n            case 1 -> \"شنبه\";\n            case 2 -> { yield \"یکشنبه\"; }\n            default -> \"سایر\";\n        };\n        System.out.println(name);\n    }\n}\n// Java lesson 1745: Arrow Switch Labels",
        "خروجی نمونه:\nیکشنبه\nتوضیح: عبارت switch با arrow و yield.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1746,
        "yield Keyword",
        "در این درس «yield Keyword» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["yield Keyword: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "yield Keyword: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int day = 2;\n        String name = switch (day) {\n            case 1 -> \"شنبه\";\n            case 2 -> { yield \"یکشنبه\"; }\n            default -> \"سایر\";\n        };\n        System.out.println(name);\n    }\n}\n// Java lesson 1746: yield Keyword",
        "خروجی نمونه:\nیکشنبه\nتوضیح: عبارت switch با arrow و yield.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1747,
        "Text Blocks",
        "در این درس «Text Blocks» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Text Blocks: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Text Blocks: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String json = \"\"\"\n                {\"name\":\"Java\",\"version\":27}\n                \"\"\";\n        System.out.println(json.trim());\n    }\n}\n// Java lesson 1747: Text Blocks",
        "خروجی نمونه:\n{\"name\":\"Java\",\"version\":27}\nتوضیح: رشته چندخطی با Text Block.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1748,
        "Multiline String Literals",
        "در این درس «Multiline String Literals» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Multiline String Literals: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Multiline String Literals: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String json = \"\"\"\n                {\"name\":\"Java\",\"version\":27}\n                \"\"\";\n        System.out.println(json.trim());\n    }\n}\n// Java lesson 1748: Multiline String Literals",
        "خروجی نمونه:\n{\"name\":\"Java\",\"version\":27}\nتوضیح: رشته چندخطی با Text Block.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1749,
        "Records",
        "در این درس «Records» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Records: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Records: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        record Point(int x, int y) {}\n        Point p = new Point(3, 4);\n        System.out.println(p);\n    }\n}\n// Java lesson 1749: Records",
        "خروجی نمونه:\nPoint[x=3, y=4]\nتوضیح: record و الگوهای آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1750,
        "Sealed Classes",
        "در این درس «Sealed Classes» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Sealed Classes: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Sealed Classes: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    sealed interface Shape permits Circle {}\n    static final class Circle implements Shape {}\n\n    public static void main(String[] args) {\n        Shape s = new Circle();\n        System.out.println(s instanceof Shape);\n    }\n}\n// Java lesson 1750: Sealed Classes",
        "خروجی نمونه:\ntrue\nتوضیح: سلسله‌مراتب بسته با sealed.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1751,
        "Sealed Interfaces",
        "در این درس «Sealed Interfaces» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Sealed Interfaces: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Sealed Interfaces: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    sealed interface Shape permits Circle {}\n    static final class Circle implements Shape {}\n\n    public static void main(String[] args) {\n        Shape s = new Circle();\n        System.out.println(s instanceof Shape);\n    }\n}\n// Java lesson 1751: Sealed Interfaces",
        "خروجی نمونه:\ntrue\nتوضیح: سلسله‌مراتب بسته با sealed.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1752,
        "permits Clause",
        "در این درس «permits Clause» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["permits Clause: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "permits Clause: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    sealed interface Shape permits Circle {}\n    static final class Circle implements Shape {}\n\n    public static void main(String[] args) {\n        Shape s = new Circle();\n        System.out.println(s instanceof Shape);\n    }\n}\n// Java lesson 1752: permits Clause",
        "خروجی نمونه:\ntrue\nتوضیح: سلسله‌مراتب بسته با sealed.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1753,
        "Pattern Matching",
        "در این درس «Pattern Matching» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern Matching: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Pattern Matching: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1753: Pattern Matching",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1754,
        "Pattern Matching for instanceof",
        "در این درس «Pattern Matching for instanceof» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern Matching for instanceof: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Pattern Matching for instanceof: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1754: Pattern Matching for instanceof",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1755,
        "Pattern Variables",
        "در این درس «Pattern Variables» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern Variables: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Pattern Variables: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1755: Pattern Variables",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1756,
        "Pattern Matching for switch",
        "در این درس «Pattern Matching for switch» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Pattern Matching for switch: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Pattern Matching for switch: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1756: Pattern Matching for switch",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1757,
        "Type Patterns",
        "در این درس «Type Patterns» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Type Patterns: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Type Patterns: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1757: Type Patterns",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1758,
        "Record Patterns",
        "در این درس «Record Patterns» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Record Patterns: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Record Patterns: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        record Point(int x, int y) {}\n        Point p = new Point(3, 4);\n        System.out.println(p);\n    }\n}\n// Java lesson 1758: Record Patterns",
        "خروجی نمونه:\nPoint[x=3, y=4]\nتوضیح: record و الگوهای آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1759,
        "Deconstruction Patterns",
        "در این درس «Deconstruction Patterns» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Deconstruction Patterns: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Deconstruction Patterns: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        record Point(int x, int y) {}\n        Point p = new Point(3, 4);\n        System.out.println(p);\n    }\n}\n// Java lesson 1759: Deconstruction Patterns",
        "خروجی نمونه:\nPoint[x=3, y=4]\nتوضیح: record و الگوهای آن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1760,
        "Guarded Patterns",
        "در این درس «Guarded Patterns» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Guarded Patterns: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Guarded Patterns: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1760: Guarded Patterns",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1761,
        "Unnamed Variables",
        "در این درس «Unnamed Variables» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Unnamed Variables: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Unnamed Variables: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        var names = List.of(\"Java\", \"27\");\n        System.out.println(names);\n    }\n}\n// Java lesson 1761: Unnamed Variables",
        "خروجی نمونه:\n[Java, 27]\nتوضیح: استنتاج نوع محلی با var.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1762,
        "Unnamed Patterns",
        "در این درس «Unnamed Patterns» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Unnamed Patterns: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Unnamed Patterns: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1762: Unnamed Patterns",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1763,
        "Unnamed Classes",
        "در این درس «Unnamed Classes» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Unnamed Classes: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Unnamed Classes: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "String message = \"کلاس بدون نام\";\nvoid main() {\n    System.out.println(message);\n}\n// Java lesson 1763: Unnamed Classes",
        "خروجی نمونه:\nکلاس بدون نام\nتوضیح: کلاس ضمنی در فایل منبع فشرده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1764,
        "Instance Main Methods",
        "در این درس «Instance Main Methods» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Instance Main Methods: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Instance Main Methods: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    void main() {\n        System.out.println(\"متد main نمونه‌ای اجرا شد\");\n    }\n}\n// Java lesson 1764: Instance Main Methods",
        "خروجی نمونه:\nمتد main نمونه‌ای اجرا شد\nتوضیح: متد main بدون static در Java مدرن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1765,
        "Flexible Constructor Bodies",
        "در این درس «Flexible Constructor Bodies» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Flexible Constructor Bodies: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Flexible Constructor Bodies: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "class Parent {\n    Parent(int value) {\n        System.out.println(\"Parent: \" + value);\n    }\n}\npublic class Main extends Parent {\n    Main() {\n        int value = 10;\n        super(value);\n    }\n    public static void main(String[] args) {\n        new Main();\n    }\n}\n// Java lesson 1765: Flexible Constructor Bodies",
        "خروجی نمونه:\nParent: 10\nتوضیح: دستورها پیش از super در بدنه سازنده.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1766,
        "Compact Source Files",
        "در این درس «Compact Source Files» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Compact Source Files: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Compact Source Files: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.List;\n\nvoid main() {\n    var items = List.of(\"Java\", \"27\");\n    System.out.println(items);\n}\n// Java lesson 1766: Compact Source Files",
        "خروجی نمونه:\n[Java, 27]\nتوضیح: فایل منبع فشرده بدون اعلان کلاس.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1767,
        "Module Import Declarations",
        "در این درس «Module Import Declarations» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Module Import Declarations: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Module Import Declarations: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import module java.base;\nimport module java.sql;\n# Java lesson 1767: Module Import Declarations",
        "خروجی نمونه:\nوارد کردن کل ماژول‌ها با import module\nتوضیح: اعلان import ماژول.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(1768,
        "Primitive Types in Patterns",
        "در این درس «Primitive Types in Patterns» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Primitive Types in Patterns: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Primitive Types in Patterns: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Object value = \"Java\";\n        if (value instanceof String s && s.length() == 4) {\n            System.out.println(s);\n        }\n    }\n}\n// Java lesson 1768: Primitive Types in Patterns",
        "خروجی نمونه:\nJava\nتوضیح: تطبیق الگو با instanceof.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1769,
        "String Templates",
        "در این درس «String Templates» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["String Templates: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "String Templates: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String name = \"Java\";\n        System.out.println(\"سلام \" + name);\n    }\n}\n// Java lesson 1769: String Templates",
        "خروجی نمونه:\nسلام Java\nتوضیح: قالب‌بندی رشته در Java مدرن.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1770,
        "Foreign Function and Memory API",
        "در این درس «Foreign Function and Memory API» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Foreign Function and Memory API: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Foreign Function and Memory API: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"FMA امکان فراخوانی کد بومی و مدیریت حافظه خارجی را می‌دهد.\");\n    }\n}\n// Java lesson 1770: Foreign Function and Memory API",
        "خروجی نمونه:\nFMA امکان فراخوانی کد بومی و مدیریت حافظه خارجی را می‌دهد.\nتوضیح: Foreign Function and Memory API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1771,
        "Vector API",
        "در این درس «Vector API» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Vector API: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Vector API: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\nimport java.util.function.*;\nimport java.util.stream.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int sum = Arrays.stream(a).sum();\n        System.out.println(sum);\n    }\n}\n// Java lesson 1771: Vector API",
        "خروجی نمونه:\n10\nتوضیح: محاسبات برداری با Vector API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(1772,
        "Modern Java Feature Compatibility",
        "در این درس «Modern Java Feature Compatibility» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Modern Java Feature Compatibility: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Modern Java Feature Compatibility: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac --enable-preview --release 27 Main.java\njava --enable-preview Main\n# Java lesson 1772: Modern Java Feature Compatibility",
        "خروجی نمونه:\nویژگی‌های preview با پرچم --enable-preview فعال می‌شوند.\nتوضیح: کامپایل ویژگی‌های پیش‌نمایش.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1773,
        "Java Preview Features",
        "در این درس «Java Preview Features» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Preview Features: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Java Preview Features: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac --enable-preview --release 27 Main.java\njava --enable-preview Main\n# Java lesson 1773: Java Preview Features",
        "خروجی نمونه:\nویژگی‌های preview با پرچم --enable-preview فعال می‌شوند.\nتوضیح: کامپایل ویژگی‌های پیش‌نمایش.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1774,
        "Java Incubator Modules",
        "در این درس «Java Incubator Modules» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Java Incubator Modules: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Java Incubator Modules: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac --enable-preview --release 27 Main.java\njava --enable-preview Main\n# Java lesson 1774: Java Incubator Modules",
        "خروجی نمونه:\nویژگی‌های preview با پرچم --enable-preview فعال می‌شوند.\nتوضیح: کامپایل ویژگی‌های پیش‌نمایش.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1775,
        "Preview Feature Compilation",
        "در این درس «Preview Feature Compilation» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Preview Feature Compilation: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Preview Feature Compilation: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac --enable-preview --release 27 Main.java\njava --enable-preview Main\n# Java lesson 1775: Preview Feature Compilation",
        "خروجی نمونه:\nویژگی‌های preview با پرچم --enable-preview فعال می‌شوند.\nتوضیح: کامپایل ویژگی‌های پیش‌نمایش.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(1776,
        "Modern Java Best Practices",
        "در این درس «Modern Java Best Practices» را بررسی می‌کنیم. در ادامه قابلیت‌های مدرن Java را با تمرکز بر نکات عملی، مثال‌های کوتاه و اشتباهات رایج یاد می‌گیریم.",
        ["Modern Java Best Practices: شناخت مفاهیم بنیادی قابلیت‌های مدرن Java و تفاوت آن با مفاهیم نزدیک.", "Modern Java Best Practices: الگوهای درست استفاده از قابلیت‌های مدرن Java و خطاهای رایجی که باید از آن‌ها پرهیز کرد.", "کاربرد عملی: تمرین قابلیت‌های مدرن Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "javac --enable-preview --release 27 Main.java\njava --enable-preview Main\n# Java lesson 1776: Modern Java Best Practices",
        "خروجی نمونه:\nویژگی‌های preview با پرچم --enable-preview فعال می‌شوند.\nتوضیح: کامپایل ویژگی‌های پیش‌نمایش.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار قابلیت‌های مدرن Java را با ورودی‌های مختلف بسنجید.",
        "bash");

})();
