(function () {
    const add = javaGroup("01. Java Introduction");

    add(1,
        "What is Java?",
        "در این درس «What is Java?» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["What is Java?: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "What is Java?: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: What is Java?\");\n        System.out.println(\"Java یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 1: What is Java?",
        "خروجی نمونه:\nWhat is Java?\nJava یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «What is Java?» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2,
        "History of Java",
        "در این درس «History of Java» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["History of Java: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "History of Java: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: History of Java\");\n        System.out.println(\"Java در سال 1995 توسط Sun Microsystems معرفی شد و امروز با OpenJDK و Oracle توسعه می‌یابد.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 2: History of Java",
        "خروجی نمونه:\nHistory of Java\nJava در سال 1995 توسط Sun Microsystems معرفی شد و امروز با OpenJDK و Oracle توسعه می‌یابد.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «History of Java» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(3,
        "Java Design Goals",
        "در این درس «Java Design Goals» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Design Goals: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Design Goals: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Design Goals\");\n        System.out.println(\"سادگی، شی‌گرایی، استقلال از سکو، امنیت و مدیریت خودکار حافظه اهداف اصلی طراحی Java هستند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 3: Java Design Goals",
        "خروجی نمونه:\nJava Design Goals\nسادگی، شی‌گرایی، استقلال از سکو، امنیت و مدیریت خودکار حافظه اهداف اصلی طراحی Java هستند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Design Goals» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(4,
        "Java Features",
        "در این درس «Java Features» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Features: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Features: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Features\");\n        System.out.println(\"سادگی، شی‌گرایی، استقلال از سکو، امنیت و مدیریت خودکار حافظه اهداف اصلی طراحی Java هستند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 4: Java Features",
        "خروجی نمونه:\nJava Features\nسادگی، شی‌گرایی، استقلال از سکو، امنیت و مدیریت خودکار حافظه اهداف اصلی طراحی Java هستند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Features» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(5,
        "Java Characteristics",
        "در این درس «Java Characteristics» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Characteristics: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Characteristics: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Characteristics\");\n        System.out.println(\"سادگی، شی‌گرایی، استقلال از سکو، امنیت و مدیریت خودکار حافظه اهداف اصلی طراحی Java هستند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 5: Java Characteristics",
        "خروجی نمونه:\nJava Characteristics\nسادگی، شی‌گرایی، استقلال از سکو، امنیت و مدیریت خودکار حافظه اهداف اصلی طراحی Java هستند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Characteristics» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(6,
        "Java Platform",
        "در این درس «Java Platform» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Platform: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Platform: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Platform\");\n        System.out.println(\"پلتفرم Java شامل JVM و کتابخانه‌های استاندارد است و اجرای bytecode را روی سیستم‌عامل‌ها ممکن می‌کند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 6: Java Platform",
        "خروجی نمونه:\nJava Platform\nپلتفرم Java شامل JVM و کتابخانه‌های استاندارد است و اجرای bytecode را روی سیستم‌عامل‌ها ممکن می‌کند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Platform» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(7,
        "Java Editions",
        "در این درس «Java Editions» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Editions: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Editions: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Editions\");\n        System.out.println(\"نسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 7: Java Editions",
        "خروجی نمونه:\nJava Editions\nنسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Editions» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(8,
        "Java Standard Edition (Java SE)",
        "در این درس «Java Standard Edition (Java SE)» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Standard Edition (Java SE): مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Standard Edition (Java SE): نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Standard Edition (Java SE)\");\n        System.out.println(\"نسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 8: Java Standard Edition (Java SE)",
        "خروجی نمونه:\nJava Standard Edition (Java SE)\nنسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Standard Edition (Java SE)» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(9,
        "Java Enterprise Edition (Jakarta EE)",
        "در این درس «Java Enterprise Edition (Jakarta EE)» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Enterprise Edition (Jakarta EE): مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Enterprise Edition (Jakarta EE): نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Enterprise Edition (Jakarta EE)\");\n        System.out.println(\"نسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 9: Java Enterprise Edition (Jakarta EE)",
        "خروجی نمونه:\nJava Enterprise Edition (Jakarta EE)\nنسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Enterprise Edition (Jakarta EE)» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(10,
        "Java Micro Edition (Java ME)",
        "در این درس «Java Micro Edition (Java ME)» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Micro Edition (Java ME): مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Micro Edition (Java ME): نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Micro Edition (Java ME)\");\n        System.out.println(\"نسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 10: Java Micro Edition (Java ME)",
        "خروجی نمونه:\nJava Micro Edition (Java ME)\nنسخه‌های Java شامل Java SE، Jakarta EE و Java ME هستند؛ هر کدام برای دامنه متفاوتی طراحی شده‌اند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Micro Edition (Java ME)» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(11,
        "Java Language vs Java Platform",
        "در این درس «Java Language vs Java Platform» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Language vs Java Platform: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Language vs Java Platform: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java vs Java Platform\");\n        System.out.println(\"Java: bytecode + JVM, static typing, strong OOP\");\n        System.out.println(\"Java Platform: تفاوت در نحو، نوع‌دهی و محیط اجرا\");\n        System.out.println(\"انتخاب زبان به نیاز پروژه، اکوسیستم و تیم بستگی دارد.\");\n    }\n}\n// Java lesson 11: Java Language vs Java Platform",
        "خروجی نمونه:\nJava vs Java Platform\nJava: bytecode + JVM, static typing, strong OOP\nJava Platform: تفاوت در نحو، نوع‌دهی و محیط اجرا\nانتخاب زبان به نیاز پروژه و اکوسیستم بستگی دارد.\nتوضیح: مقایسه Java با Java Platform را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(12,
        "Java vs C",
        "در این درس «Java vs C» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java vs C: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java vs C: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java vs C\");\n        System.out.println(\"Java: bytecode + JVM, static typing, strong OOP\");\n        System.out.println(\"C: حافظه دستی و کامپایل مستقیم به کد ماشین\");\n        System.out.println(\"انتخاب زبان به نیاز پروژه، اکوسیستم و تیم بستگی دارد.\");\n    }\n}\n// Java lesson 12: Java vs C",
        "خروجی نمونه:\nJava vs C\nJava: bytecode + JVM, static typing, strong OOP\nC: حافظه دستی و کامپایل مستقیم به کد ماشین\nانتخاب زبان به نیاز پروژه و اکوسیستم بستگی دارد.\nتوضیح: مقایسه Java با C را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(13,
        "Java vs C++",
        "در این درس «Java vs C++» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java vs C++: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java vs C++: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java vs C++\");\n        System.out.println(\"Java: bytecode + JVM, static typing, strong OOP\");\n        System.out.println(\"C++: چندریختی زمان کامپایل، حافظه دستی و چند ارث‌بری\");\n        System.out.println(\"انتخاب زبان به نیاز پروژه، اکوسیستم و تیم بستگی دارد.\");\n    }\n}\n// Java lesson 13: Java vs C++",
        "خروجی نمونه:\nJava vs C++\nJava: bytecode + JVM, static typing, strong OOP\nC++: چندریختی زمان کامپایل، حافظه دستی و چند ارث‌بری\nانتخاب زبان به نیاز پروژه و اکوسیستم بستگی دارد.\nتوضیح: مقایسه Java با C++ را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(14,
        "Java vs C#",
        "در این درس «Java vs C#» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java vs C#: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java vs C#: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java vs C#\");\n        System.out.println(\"Java: bytecode + JVM, static typing, strong OOP\");\n        System.out.println(\"C#: زبان شی‌گرای مایکروسافتی روی .NET با نحو نزدیک\");\n        System.out.println(\"انتخاب زبان به نیاز پروژه، اکوسیستم و تیم بستگی دارد.\");\n    }\n}\n// Java lesson 14: Java vs C#",
        "خروجی نمونه:\nJava vs C#\nJava: bytecode + JVM, static typing, strong OOP\nC#: زبان شی‌گرای مایکروسافتی روی .NET با نحو نزدیک\nانتخاب زبان به نیاز پروژه و اکوسیستم بستگی دارد.\nتوضیح: مقایسه Java با C# را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(15,
        "Java vs Python",
        "در این درس «Java vs Python» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java vs Python: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java vs Python: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java vs Python\");\n        System.out.println(\"Java: bytecode + JVM, static typing, strong OOP\");\n        System.out.println(\"Python: زبان پویا با نحو کوتاه‌تر و اجرای مفسری\");\n        System.out.println(\"انتخاب زبان به نیاز پروژه، اکوسیستم و تیم بستگی دارد.\");\n    }\n}\n// Java lesson 15: Java vs Python",
        "خروجی نمونه:\nJava vs Python\nJava: bytecode + JVM, static typing, strong OOP\nPython: زبان پویا با نحو کوتاه‌تر و اجرای مفسری\nانتخاب زبان به نیاز پروژه و اکوسیستم بستگی دارد.\nتوضیح: مقایسه Java با Python را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(16,
        "Java vs JavaScript",
        "در این درس «Java vs JavaScript» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java vs JavaScript: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java vs JavaScript: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java vs JavaScript\");\n        System.out.println(\"Java: bytecode + JVM, static typing, strong OOP\");\n        System.out.println(\"JavaScript: زبان پویا و رویدادمحور برای وب و Node.js\");\n        System.out.println(\"انتخاب زبان به نیاز پروژه، اکوسیستم و تیم بستگی دارد.\");\n    }\n}\n// Java lesson 16: Java vs JavaScript",
        "خروجی نمونه:\nJava vs JavaScript\nJava: bytecode + JVM, static typing, strong OOP\nJavaScript: زبان پویا و رویدادمحور برای وب و Node.js\nانتخاب زبان به نیاز پروژه و اکوسیستم بستگی دارد.\nتوضیح: مقایسه Java با JavaScript را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(17,
        "Java vs Kotlin",
        "در این درس «Java vs Kotlin» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java vs Kotlin: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java vs Kotlin: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Java vs Kotlin\");\n        System.out.println(\"Java: bytecode + JVM, static typing, strong OOP\");\n        System.out.println(\"Kotlin: زبان مدرن JVM با null-safety و نحو خلاصه‌تر\");\n        System.out.println(\"انتخاب زبان به نیاز پروژه، اکوسیستم و تیم بستگی دارد.\");\n    }\n}\n// Java lesson 17: Java vs Kotlin",
        "خروجی نمونه:\nJava vs Kotlin\nJava: bytecode + JVM, static typing, strong OOP\nKotlin: زبان مدرن JVM با null-safety و نحو خلاصه‌تر\nانتخاب زبان به نیاز پروژه و اکوسیستم بستگی دارد.\nتوضیح: مقایسه Java با Kotlin را نشان می‌دهد.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(18,
        "Java Use Cases",
        "در این درس «Java Use Cases» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Use Cases: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Use Cases: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Use Cases\");\n        System.out.println(\"Java یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 18: Java Use Cases",
        "خروجی نمونه:\nJava Use Cases\nJava یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Use Cases» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(19,
        "Java Applications",
        "در این درس «Java Applications» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Applications: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Applications: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Applications\");\n        System.out.println(\"Java یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 19: Java Applications",
        "خروجی نمونه:\nJava Applications\nJava یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Applications» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(20,
        "Java for Desktop Development",
        "در این درس «Java for Desktop Development» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java for Desktop Development: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java for Desktop Development: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java for Desktop Development\");\n        System.out.println(\"برای برنامه‌های دسکتاپ Java از Swing، JavaFX و AWT استفاده می‌کند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 20: Java for Desktop Development",
        "خروجی نمونه:\nJava for Desktop Development\nبرای برنامه‌های دسکتاپ Java از Swing، JavaFX و AWT استفاده می‌کند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java for Desktop Development» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(21,
        "Java for Web Development",
        "در این درس «Java for Web Development» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java for Web Development: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java for Web Development: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java for Web Development\");\n        System.out.println(\"Java در سرورها، APIها و سیستم‌های سازمانی با Spring و Jakarta EE کاربرد گسترده دارد.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 21: Java for Web Development",
        "خروجی نمونه:\nJava for Web Development\nJava در سرورها، APIها و سیستم‌های سازمانی با Spring و Jakarta EE کاربرد گسترده دارد.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java for Web Development» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(22,
        "Java for Backend Development",
        "در این درس «Java for Backend Development» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java for Backend Development: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java for Backend Development: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java for Backend Development\");\n        System.out.println(\"Java در سرورها، APIها و سیستم‌های سازمانی با Spring و Jakarta EE کاربرد گسترده دارد.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 22: Java for Backend Development",
        "خروجی نمونه:\nJava for Backend Development\nJava در سرورها، APIها و سیستم‌های سازمانی با Spring و Jakarta EE کاربرد گسترده دارد.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java for Backend Development» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(23,
        "Java for Enterprise Applications",
        "در این درس «Java for Enterprise Applications» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java for Enterprise Applications: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java for Enterprise Applications: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java for Enterprise Applications\");\n        System.out.println(\"Java در سرورها، APIها و سیستم‌های سازمانی با Spring و Jakarta EE کاربرد گسترده دارد.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 23: Java for Enterprise Applications",
        "خروجی نمونه:\nJava for Enterprise Applications\nJava در سرورها، APIها و سیستم‌های سازمانی با Spring و Jakarta EE کاربرد گسترده دارد.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java for Enterprise Applications» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(24,
        "Java for Android Development",
        "در این درس «Java for Android Development» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java for Android Development: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java for Android Development: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java for Android Development\");\n        System.out.println(\"در Android کد Java به DEX کامپایل و روی ART اجرا می‌شود.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 24: Java for Android Development",
        "خروجی نمونه:\nJava for Android Development\nدر Android کد Java به DEX کامپایل و روی ART اجرا می‌شود.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java for Android Development» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(25,
        "Java for Cloud Applications",
        "در این درس «Java for Cloud Applications» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java for Cloud Applications: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java for Cloud Applications: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java for Cloud Applications\");\n        System.out.println(\"Java برای سرویس‌های ابری و میکروسرویس‌ها با Spring Boot، Quarkus و ابزارهای کانتینری استفاده می‌شود.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 25: Java for Cloud Applications",
        "خروجی نمونه:\nJava for Cloud Applications\nJava برای سرویس‌های ابری و میکروسرویس‌ها با Spring Boot، Quarkus و ابزارهای کانتینری استفاده می‌شود.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java for Cloud Applications» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(26,
        "Java Ecosystem",
        "در این درس «Java Ecosystem» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Ecosystem: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Ecosystem: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Ecosystem\");\n        System.out.println(\"Java یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 26: Java Ecosystem",
        "خروجی نمونه:\nJava Ecosystem\nJava یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Ecosystem» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(27,
        "Java Community",
        "در این درس «Java Community» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Community: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Community: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Community\");\n        System.out.println(\"OpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 27: Java Community",
        "خروجی نمونه:\nJava Community\nOpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Community» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(28,
        "Java OpenJDK",
        "در این درس «Java OpenJDK» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java OpenJDK: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java OpenJDK: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java OpenJDK\");\n        System.out.println(\"OpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 28: Java OpenJDK",
        "خروجی نمونه:\nJava OpenJDK\nOpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java OpenJDK» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(29,
        "Java SE Specifications",
        "در این درس «Java SE Specifications» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java SE Specifications: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java SE Specifications: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java SE Specifications\");\n        System.out.println(\"Java یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 29: Java SE Specifications",
        "خروجی نمونه:\nJava SE Specifications\nJava یک زبان شی‌گرا، ایستا-نوع و چندسکویی است که کد آن روی JVM اجرا می‌شود.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java SE Specifications» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(30,
        "Java Release Model",
        "در این درس «Java Release Model» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Release Model: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Release Model: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Release Model\");\n        System.out.println(\"OpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 30: Java Release Model",
        "خروجی نمونه:\nJava Release Model\nOpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Release Model» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(31,
        "Long-Term Support (LTS) Releases",
        "در این درس «Long-Term Support (LTS) Releases» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Long-Term Support (LTS) Releases: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Long-Term Support (LTS) Releases: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Long-Term Support (LTS) Releases\");\n        System.out.println(\"OpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 31: Long-Term Support (LTS) Releases",
        "خروجی نمونه:\nLong-Term Support (LTS) Releases\nOpenJDK پیاده‌سازی مرجع و متن‌باز Java است و انتشارهای LTS هر دو سال یک‌بار منتشر می‌شوند.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Long-Term Support (LTS) Releases» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

    add(32,
        "Java Learning Roadmap",
        "در این درس «Java Learning Roadmap» را بررسی می‌کنیم. در این بخش مقدمات و جایگاه زبان Java را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Learning Roadmap: مفاهیم اصلی مقدمات و جایگاه زبان Java و قواعد پایه آن در Java.", "Java Learning Roadmap: نکات عملی مقدمات و جایگاه زبان Java برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین مقدمات و جایگاه زبان Java با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"موضوع: Java Learning Roadmap\");\n        System.out.println(\"مسیر یادگیری Java از نحو پایه و OOP شروع و با Collections، Streams، Concurrency و Spring ادامه می‌یابد.\");\n        System.out.println(\"Java version: \" + System.getProperty(\"java.version\"));\n        System.out.println(\"OS: \" + System.getProperty(\"os.name\"));\n    }\n}\n// Java lesson 32: Java Learning Roadmap",
        "خروجی نمونه:\nJava Learning Roadmap\nمسیر یادگیری Java از نحو پایه و OOP شروع و با Collections، Streams، Concurrency و Spring ادامه می‌یابد.\nJava version: %JAVA_VERSION%\nOS: %OS%\nتوضیح: معرفی «Java Learning Roadmap» همراه با اطلاعات محیط اجرای Java.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار مقدمات و جایگاه زبان Java را با ورودی‌های مختلف بسنجید.",
        "java");

})();
