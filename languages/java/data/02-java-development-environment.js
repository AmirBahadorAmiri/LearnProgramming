(function () {
    const add = javaGroup("02. Java Development Environment");

    add(33,
        "Java Development Kit (JDK)",
        "در این درس «Java Development Kit (JDK)» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Development Kit (JDK): محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Development Kit (JDK): کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"Java home: \" + System.getProperty(\"java.home\"));\n        System.out.println(\"Vendor: \" + System.getProperty(\"java.vendor\"));\n        System.out.println(\"JDK = JRE + development tools\");\n    }\n}\n// Java lesson 33: Java Development Kit (JDK)",
        "خروجی نمونه:\njava.version = 27.0.1\njava.home = /opt/jdk-27\njava.vendor = OpenJDK\nJDK = JRE + ابزارهای توسعه؛ JRE = JVM + کتابخانه‌ها\nتوضیح: تفاوت Java Development Kit (JDK) و اطلاعات JVM را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(34,
        "Java Runtime Environment (JRE)",
        "در این درس «Java Runtime Environment (JRE)» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Runtime Environment (JRE): محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Runtime Environment (JRE): کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"Java home: \" + System.getProperty(\"java.home\"));\n        System.out.println(\"Vendor: \" + System.getProperty(\"java.vendor\"));\n        System.out.println(\"JDK = JRE + development tools\");\n    }\n}\n// Java lesson 34: Java Runtime Environment (JRE)",
        "خروجی نمونه:\njava.version = 27.0.1\njava.home = /opt/jdk-27\njava.vendor = OpenJDK\nJDK = JRE + ابزارهای توسعه؛ JRE = JVM + کتابخانه‌ها\nتوضیح: تفاوت Java Runtime Environment (JRE) و اطلاعات JVM را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(35,
        "Java Virtual Machine (JVM)",
        "در این درس «Java Virtual Machine (JVM)» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Virtual Machine (JVM): محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Virtual Machine (JVM): کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"Java home: \" + System.getProperty(\"java.home\"));\n        System.out.println(\"Vendor: \" + System.getProperty(\"java.vendor\"));\n        System.out.println(\"JDK = JRE + development tools\");\n    }\n}\n// Java lesson 35: Java Virtual Machine (JVM)",
        "خروجی نمونه:\njava.version = 27.0.1\njava.home = /opt/jdk-27\njava.vendor = OpenJDK\nJDK = JRE + ابزارهای توسعه؛ JRE = JVM + کتابخانه‌ها\nتوضیح: تفاوت Java Virtual Machine (JVM) و اطلاعات JVM را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(36,
        "JDK vs JRE vs JVM",
        "در این درس «JDK vs JRE vs JVM» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JDK vs JRE vs JVM: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JDK vs JRE vs JVM: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"Java home: \" + System.getProperty(\"java.home\"));\n        System.out.println(\"Vendor: \" + System.getProperty(\"java.vendor\"));\n        System.out.println(\"JDK = JRE + development tools\");\n    }\n}\n// Java lesson 36: JDK vs JRE vs JVM",
        "خروجی نمونه:\njava.version = 27.0.1\njava.home = /opt/jdk-27\njava.vendor = OpenJDK\nJDK = JRE + ابزارهای توسعه؛ JRE = JVM + کتابخانه‌ها\nتوضیح: تفاوت JDK vs JRE vs JVM و اطلاعات JVM را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(37,
        "Installing Java",
        "در این درس «Installing Java» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Installing Java: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Installing Java: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# بررسی نصب و متغیرهای محیطی\njava -version\njavac -version\necho $JAVA_HOME\necho $PATH | tr ':' '\\n' | grep openjdk\n# Java lesson 37: Installing Java",
        "خروجی نمونه:\nopenjdk version \"27.0.1\"\njavac 27.0.1\n/usr/lib/jvm/java-27-openjdk\nمسیر JDK در PATH پیدا شد.\nتوضیح: بررسی نصب JDK و تنظیم متغیرهای محیطی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(38,
        "Installing OpenJDK",
        "در این درس «Installing OpenJDK» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Installing OpenJDK: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Installing OpenJDK: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# بررسی نصب و متغیرهای محیطی\njava -version\njavac -version\necho $JAVA_HOME\necho $PATH | tr ':' '\\n' | grep openjdk\n# Java lesson 38: Installing OpenJDK",
        "خروجی نمونه:\nopenjdk version \"27.0.1\"\njavac 27.0.1\n/usr/lib/jvm/java-27-openjdk\nمسیر JDK در PATH پیدا شد.\nتوضیح: بررسی نصب JDK و تنظیم متغیرهای محیطی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(39,
        "Oracle JDK",
        "در این درس «Oracle JDK» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Oracle JDK: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Oracle JDK: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"Java home: \" + System.getProperty(\"java.home\"));\n        System.out.println(\"Vendor: \" + System.getProperty(\"java.vendor\"));\n        System.out.println(\"JDK = JRE + development tools\");\n    }\n}\n// Java lesson 39: Oracle JDK",
        "خروجی نمونه:\njava.version = 27.0.1\njava.home = /opt/jdk-27\njava.vendor = OpenJDK\nJDK = JRE + ابزارهای توسعه؛ JRE = JVM + کتابخانه‌ها\nتوضیح: تفاوت Oracle JDK و اطلاعات JVM را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(40,
        "OpenJDK Distributions",
        "در این درس «OpenJDK Distributions» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["OpenJDK Distributions: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "OpenJDK Distributions: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"Java home: \" + System.getProperty(\"java.home\"));\n        System.out.println(\"Vendor: \" + System.getProperty(\"java.vendor\"));\n        System.out.println(\"JDK = JRE + development tools\");\n    }\n}\n// Java lesson 40: OpenJDK Distributions",
        "خروجی نمونه:\njava.version = 27.0.1\njava.home = /opt/jdk-27\njava.vendor = OpenJDK\nJDK = JRE + ابزارهای توسعه؛ JRE = JVM + کتابخانه‌ها\nتوضیح: تفاوت OpenJDK Distributions و اطلاعات JVM را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(41,
        "Java Environment Variables",
        "در این درس «Java Environment Variables» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Environment Variables: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Environment Variables: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# بررسی نصب و متغیرهای محیطی\njava -version\njavac -version\necho $JAVA_HOME\necho $PATH | tr ':' '\\n' | grep openjdk\n# Java lesson 41: Java Environment Variables",
        "خروجی نمونه:\nopenjdk version \"27.0.1\"\njavac 27.0.1\n/usr/lib/jvm/java-27-openjdk\nمسیر JDK در PATH پیدا شد.\nتوضیح: بررسی نصب JDK و تنظیم متغیرهای محیطی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(42,
        "JAVA_HOME",
        "در این درس «JAVA_HOME» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["JAVA_HOME: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "JAVA_HOME: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# بررسی نصب و متغیرهای محیطی\njava -version\njavac -version\necho $JAVA_HOME\necho $PATH | tr ':' '\\n' | grep openjdk\n# Java lesson 42: JAVA_HOME",
        "خروجی نمونه:\nopenjdk version \"27.0.1\"\njavac 27.0.1\n/usr/lib/jvm/java-27-openjdk\nمسیر JDK در PATH پیدا شد.\nتوضیح: بررسی نصب JDK و تنظیم متغیرهای محیطی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(43,
        "PATH Configuration",
        "در این درس «PATH Configuration» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["PATH Configuration: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "PATH Configuration: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# بررسی نصب و متغیرهای محیطی\njava -version\njavac -version\necho $JAVA_HOME\necho $PATH | tr ':' '\\n' | grep openjdk\n# Java lesson 43: PATH Configuration",
        "خروجی نمونه:\nopenjdk version \"27.0.1\"\njavac 27.0.1\n/usr/lib/jvm/java-27-openjdk\nمسیر JDK در PATH پیدا شد.\nتوضیح: بررسی نصب JDK و تنظیم متغیرهای محیطی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(44,
        "Java Installation Verification",
        "در این درس «Java Installation Verification» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Installation Verification: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Installation Verification: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# بررسی نصب و متغیرهای محیطی\njava -version\njavac -version\necho $JAVA_HOME\necho $PATH | tr ':' '\\n' | grep openjdk\n# Java lesson 44: Java Installation Verification",
        "خروجی نمونه:\nopenjdk version \"27.0.1\"\njavac 27.0.1\n/usr/lib/jvm/java-27-openjdk\nمسیر JDK در PATH پیدا شد.\nتوضیح: بررسی نصب JDK و تنظیم متغیرهای محیطی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(45,
        "java Command",
        "در این درس «java Command» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["java Command: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "java Command: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 45: java Command",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(46,
        "javac Command",
        "در این درس «javac Command» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["javac Command: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "javac Command: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 46: javac Command",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(47,
        "jshell Command",
        "در این درس «jshell Command» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["jshell Command: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "jshell Command: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "jshell <<'EOF'\nint a = 7;\nint b = 5;\nSystem.out.println(a * b);\n/exit\nEOF\n# Java lesson 47: jshell Command",
        "خروجی نمونه:\n|  Welcome to JShell -- Version 27.0.1\n35\n|  Goodbye\nتوضیح: اجرای تعاملی کد Java در JShell.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(48,
        "Java Source Files",
        "در این درس «Java Source Files» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Source Files: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Source Files: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 48: Java Source Files",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(49,
        "Java Class Files",
        "در این درس «Java Class Files» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Class Files: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Class Files: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 49: Java Class Files",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(50,
        "Java Bytecode",
        "در این درس «Java Bytecode» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Bytecode: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Bytecode: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Bytecode\");\n        System.out.println(\"JDK 27\");\n        System.out.println(\"javac الملف.java -> الملف.class -> java الملف\");\n    }\n}\n// Java lesson 50: Java Bytecode",
        "خروجی نمونه:\nJava Bytecode\nJDK 27\njavac -> .class -> JVM\nتوضیح: نقش «Java Bytecode» در محیط توسعه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(51,
        "Compiling Java Programs",
        "در این درس «Compiling Java Programs» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Compiling Java Programs: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Compiling Java Programs: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 51: Compiling Java Programs",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(52,
        "Running Java Programs",
        "در این درس «Running Java Programs» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Running Java Programs: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Running Java Programs: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 52: Running Java Programs",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(53,
        "Java Command-Line Execution",
        "در این درس «Java Command-Line Execution» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Command-Line Execution: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Command-Line Execution: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 53: Java Command-Line Execution",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(54,
        "Java Source-File Mode",
        "در این درس «Java Source-File Mode» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Source-File Mode: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Source-File Mode: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# فایل Main.java را بسازید و اجرا کنید\njavac Main.java\njava Main\njava Main.java\n# Java lesson 54: Java Source-File Mode",
        "خروجی نمونه:\nMain.class ساخته شد.\nسلام Java!\nسلام Java! (اجرای مستقیم فایل منبع)\nتوضیح: کامپایل و اجرای برنامه Java از خط فرمان.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(55,
        "Java Shell (JShell)",
        "در این درس «Java Shell (JShell)» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Shell (JShell): محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Shell (JShell): کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "jshell <<'EOF'\nint a = 7;\nint b = 5;\nSystem.out.println(a * b);\n/exit\nEOF\n# Java lesson 55: Java Shell (JShell)",
        "خروجی نمونه:\n|  Welcome to JShell -- Version 27.0.1\n35\n|  Goodbye\nتوضیح: اجرای تعاملی کد Java در JShell.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(56,
        "Choosing a Java IDE",
        "در این درس «Choosing a Java IDE» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Choosing a Java IDE: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Choosing a Java IDE: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# پروژه Java را در IDE باز کنید\n# Run -> Run 'Main.main()'\n# Debug -> Debug 'Main.main()'\n# Java lesson 56: Choosing a Java IDE",
        "خروجی نمونه:\nIDE انتخاب شد: IDE\nاجرای برنامه از منوی Run\nدیباگ با Breakpoint فعال است.\nتوضیح: اجرای پروژه در IDE و امکانات توسعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(57,
        "IntelliJ IDEA",
        "در این درس «IntelliJ IDEA» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["IntelliJ IDEA: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "IntelliJ IDEA: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# پروژه Java را در IntelliJ IDEA باز کنید\n# Run -> Run 'Main.main()'\n# Debug -> Debug 'Main.main()'\n# Java lesson 57: IntelliJ IDEA",
        "خروجی نمونه:\nIDE انتخاب شد: IntelliJ IDEA\nاجرای برنامه از منوی Run\nدیباگ با Breakpoint فعال است.\nتوضیح: اجرای پروژه در IntelliJ IDEA و امکانات توسعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(58,
        "Eclipse IDE",
        "در این درس «Eclipse IDE» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Eclipse IDE: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Eclipse IDE: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# پروژه Java را در Eclipse IDE باز کنید\n# Run -> Run 'Main.main()'\n# Debug -> Debug 'Main.main()'\n# Java lesson 58: Eclipse IDE",
        "خروجی نمونه:\nIDE انتخاب شد: Eclipse IDE\nاجرای برنامه از منوی Run\nدیباگ با Breakpoint فعال است.\nتوضیح: اجرای پروژه در Eclipse IDE و امکانات توسعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(59,
        "NetBeans",
        "در این درس «NetBeans» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["NetBeans: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "NetBeans: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# پروژه Java را در NetBeans باز کنید\n# Run -> Run 'Main.main()'\n# Debug -> Debug 'Main.main()'\n# Java lesson 59: NetBeans",
        "خروجی نمونه:\nIDE انتخاب شد: NetBeans\nاجرای برنامه از منوی Run\nدیباگ با Breakpoint فعال است.\nتوضیح: اجرای پروژه در NetBeans و امکانات توسعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(60,
        "Visual Studio Code",
        "در این درس «Visual Studio Code» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Visual Studio Code: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Visual Studio Code: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# پروژه Java را در Visual Studio Code باز کنید\n# Run -> Run 'Main.main()'\n# Debug -> Debug 'Main.main()'\n# Java lesson 60: Visual Studio Code",
        "خروجی نمونه:\nIDE انتخاب شد: Visual Studio Code\nاجرای برنامه از منوی Run\nدیباگ با Breakpoint فعال است.\nتوضیح: اجرای پروژه در Visual Studio Code و امکانات توسعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(61,
        "Java Development Tools",
        "در این درس «Java Development Tools» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Development Tools: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Development Tools: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "# پروژه Java را در IDE باز کنید\n# Run -> Run 'Main.main()'\n# Debug -> Debug 'Main.main()'\n# Java lesson 61: Java Development Tools",
        "خروجی نمونه:\nIDE انتخاب شد: IDE\nاجرای برنامه از منوی Run\nدیباگ با Breakpoint فعال است.\nتوضیح: اجرای پروژه در IDE و امکانات توسعه.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "bash");

    add(62,
        "Java Project Structure",
        "در این درس «Java Project Structure» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Project Structure: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Project Structure: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "my-java-app/\n├── pom.xml\n├── src/\n│   └── main/\n│       └── java/\n│           └── com/example/Main.java\n└── target/\n# Java lesson 62: Java Project Structure",
        "خروجی نمونه:\nساختار استاندارد پروژه Maven\nsrc/main/java برای کد اصلی\ntarget برای خروجی build\nتوضیح: ساختار پوشه‌های یک پروژه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "text");

    add(63,
        "Creating Your First Java Project",
        "در این درس «Creating Your First Java Project» را بررسی می‌کنیم. این بخش به محیط توسعه و ابزارهای Java اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Creating Your First Java Project: محیط توسعه و ابزارهای Java: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Creating Your First Java Project: کاربرد محیط توسعه و ابزارهای Java در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین محیط توسعه و ابزارهای Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"پروژه اول Java ساخته شد.\");\n        System.out.println(\"فایل: src/main/java/com/example/Main.java\");\n        System.out.println(\"اجرا: java com.example.Main\");\n    }\n}\n// Java lesson 63: Creating Your First Java Project",
        "خروجی نمونه:\nپروژه اول Java ساخته شد.\nفایل: src/main/java/com/example/Main.java\nاجرا: java com.example.Main\nتوضیح: ساخت اولین پروژه Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار محیط توسعه و ابزارهای Java را با ورودی‌های مختلف بسنجید.",
        "java");

})();
