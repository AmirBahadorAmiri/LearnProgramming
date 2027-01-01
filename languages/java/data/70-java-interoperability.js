(function () {
    const add = javaGroup("70. Java Interoperability");

    add(2308,
        "Java Interoperability",
        "در این درس «Java Interoperability» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Interoperability: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Java Interoperability: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "System.out.println(\"Java Interoperability\");\n# Java lesson 2308: Java Interoperability",
        "خروجی نمونه:\nJava Interoperability\nتوضیح: نمونه‌ای از Interoperability.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2309,
        "Java Native Interface",
        "در این درس «Java Native Interface» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Native Interface: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Java Native Interface: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "System.out.println(\"Java Interoperability\");\n# Java lesson 2309: Java Native Interface",
        "خروجی نمونه:\nJava Interoperability\nتوضیح: نمونه‌ای از Interoperability.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2310,
        "JNI Architecture",
        "در این درس «JNI Architecture» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["JNI Architecture: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "JNI Architecture: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class NativeDemo {\n    static { System.loadLibrary(\"demo\"); }\n    public native int add(int a, int b);\n\n    public static void main(String[] args) {\n        System.out.println(new NativeDemo().add(2, 3));\n    }\n}\n\n// C:\n// JNIEXPORT jint JNICALL Java_NativeDemo_add(JNIEnv *env, jobject obj, jint a, jint b) { return a + b; }\n# Java lesson 2310: JNI Architecture",
        "خروجی نمونه:\n5\nتوضیح: فراخوانی تابع C از Java با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2311,
        "Native Method Declaration",
        "در این درس «Native Method Declaration» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Native Method Declaration: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Native Method Declaration: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class NativeDemo {\n    static { System.loadLibrary(\"demo\"); }\n    public native int add(int a, int b);\n\n    public static void main(String[] args) {\n        System.out.println(new NativeDemo().add(2, 3));\n    }\n}\n\n// C:\n// JNIEXPORT jint JNICALL Java_NativeDemo_add(JNIEnv *env, jobject obj, jint a, jint b) { return a + b; }\n# Java lesson 2311: Native Method Declaration",
        "خروجی نمونه:\n5\nتوضیح: فراخوانی تابع C از Java با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2312,
        "Native Libraries",
        "در این درس «Native Libraries» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Native Libraries: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Native Libraries: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class NativeDemo {\n    static { System.loadLibrary(\"demo\"); }\n    public native int add(int a, int b);\n\n    public static void main(String[] args) {\n        System.out.println(new NativeDemo().add(2, 3));\n    }\n}\n\n// C:\n// JNIEXPORT jint JNICALL Java_NativeDemo_add(JNIEnv *env, jobject obj, jint a, jint b) { return a + b; }\n# Java lesson 2312: Native Libraries",
        "خروجی نمونه:\n5\nتوضیح: فراخوانی تابع C از Java با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2313,
        "Calling C and C++ from Java",
        "در این درس «Calling C and C++ from Java» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Calling C and C++ from Java: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Calling C and C++ from Java: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class NativeDemo {\n    static { System.loadLibrary(\"demo\"); }\n    public native int add(int a, int b);\n\n    public static void main(String[] args) {\n        System.out.println(new NativeDemo().add(2, 3));\n    }\n}\n\n// C:\n// JNIEXPORT jint JNICALL Java_NativeDemo_add(JNIEnv *env, jobject obj, jint a, jint b) { return a + b; }\n# Java lesson 2313: Calling C and C++ from Java",
        "خروجی نمونه:\n5\nتوضیح: فراخوانی تابع C از Java با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2314,
        "Calling Java from Native Code",
        "در این درس «Calling Java from Native Code» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Calling Java from Native Code: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Calling Java from Native Code: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class NativeDemo {\n    static { System.loadLibrary(\"demo\"); }\n    public native int add(int a, int b);\n\n    public static void main(String[] args) {\n        System.out.println(new NativeDemo().add(2, 3));\n    }\n}\n\n// C:\n// JNIEXPORT jint JNICALL Java_NativeDemo_add(JNIEnv *env, jobject obj, jint a, jint b) { return a + b; }\n# Java lesson 2314: Calling Java from Native Code",
        "خروجی نمونه:\n5\nتوضیح: فراخوانی تابع C از Java با JNI.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2315,
        "Java Native Access",
        "در این درس «Java Native Access» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java Native Access: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Java Native Access: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public interface CLibrary extends Library {\n    CLibrary INSTANCE = Native.load(\"c\", CLibrary.class);\n    int strlen(String s);\n}\n// CLibrary.INSTANCE.strlen(\"Java\")\n# Java lesson 2315: Java Native Access",
        "خروجی نمونه:\n4\nتوضیح: فراخوانی کتابخانه بومی با JNA.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2316,
        "Foreign Function and Memory API",
        "در این درس «Foreign Function and Memory API» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Foreign Function and Memory API: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Foreign Function and Memory API: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"FMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\");\n    }\n}\n// Java lesson 2316: Foreign Function and Memory API",
        "خروجی نمونه:\nFMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\nتوضیح: Foreign Function and Memory API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2317,
        "Foreign Linker API",
        "در این درس «Foreign Linker API» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Foreign Linker API: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Foreign Linker API: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"FMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\");\n    }\n}\n// Java lesson 2317: Foreign Linker API",
        "خروجی نمونه:\nFMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\nتوضیح: Foreign Function and Memory API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2318,
        "Memory Segments",
        "در این درس «Memory Segments» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory Segments: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Memory Segments: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"FMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\");\n    }\n}\n// Java lesson 2318: Memory Segments",
        "خروجی نمونه:\nFMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\nتوضیح: Foreign Function and Memory API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2319,
        "Memory Layouts",
        "در این درس «Memory Layouts» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Memory Layouts: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Memory Layouts: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"FMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\");\n    }\n}\n// Java lesson 2319: Memory Layouts",
        "خروجی نمونه:\nFMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\nتوضیح: Foreign Function and Memory API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2320,
        "Arena API",
        "در این درس «Arena API» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Arena API: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Arena API: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"FMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\");\n    }\n}\n// Java lesson 2320: Arena API",
        "خروجی نمونه:\nFMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\nتوضیح: Foreign Function and Memory API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2321,
        "Native Memory Access",
        "در این درس «Native Memory Access» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Native Memory Access: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Native Memory Access: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"FMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\");\n    }\n}\n// Java lesson 2321: Native Memory Access",
        "خروجی نمونه:\nFMA با Arena، MemorySegment و Linker کد بومی را بدون JNI فراخوانی می‌کند.\nتوضیح: Foreign Function and Memory API.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "java");

    add(2322,
        "Java and JavaScript Interoperability",
        "در این درس «Java and JavaScript Interoperability» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java and JavaScript Interoperability: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Java and JavaScript Interoperability: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "ScriptEngine engine = new ScriptEngineManager().getEngineByName(\"graal.js\");\nSystem.out.println(engine.eval(\"1 + 2\"));\n# Java lesson 2322: Java and JavaScript Interoperability",
        "خروجی نمونه:\n3\nتوضیح: اجرای کد JavaScript از Java با GraalJS.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2323,
        "Java and Kotlin Interoperability",
        "در این درس «Java and Kotlin Interoperability» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java and Kotlin Interoperability: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Java and Kotlin Interoperability: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "// فایل Kotlin\nfun greet(name: String) = \"سلام $name\"\n\n// فراخوانی از Java\n// String result = InteropKt.greet(\"Ali\");\n# Java lesson 2323: Java and Kotlin Interoperability",
        "خروجی نمونه:\nسلام Ali\nتوضیح: تعامل Java و Kotlin روی JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2324,
        "Java and Scala Interoperability",
        "در این درس «Java and Scala Interoperability» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java and Scala Interoperability: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Java and Scala Interoperability: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "// Scala\nobject Greeter { def greet(name: String) = s\"سلام $name\" }\n\n// Java\n// String result = Greeter.greet(\"Ali\");\n# Java lesson 2324: Java and Scala Interoperability",
        "خروجی نمونه:\nسلام Ali\nتوضیح: تعامل Java و Scala روی JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2325,
        "Java and Other JVM Languages",
        "در این درس «Java and Other JVM Languages» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Java and Other JVM Languages: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Java and Other JVM Languages: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "// Java، Kotlin، Scala، Groovy و Clojure همگی به bytecode JVM کامپایل می‌شوند\nSystem.out.println(\"هم‌افزایی روی JVM\");\n# Java lesson 2325: Java and Other JVM Languages",
        "خروجی نمونه:\nهم‌افزایی روی JVM\nتوضیح: زبان‌های مختلف روی JVM.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

    add(2326,
        "Interoperability Best Practices",
        "در این درس «Interoperability Best Practices» را بررسی می‌کنیم. در این بخش Interoperability را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Interoperability Best Practices: مفاهیم اصلی Interoperability و قواعد پایه آن در Java.", "Interoperability Best Practices: نکات عملی Interoperability برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین Interoperability با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "// در مرز Java/کد بومی: مالکیت حافظه، خطاها و نوع‌ها را صریح مدیریت کنید\nSystem.out.println(\"Native resources را ببندید.\");\n# Java lesson 2326: Interoperability Best Practices",
        "خروجی نمونه:\nNative resources را ببندید.\nتوضیح: نکات تعامل با کد بومی.",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار Interoperability را با ورودی‌های مختلف بسنجید.",
        "text");

})();
