(function () {
    const add = javaGroup("25. Java Nested and Inner Classes");

    add(739,
        "Nested Classes",
        "در این درس «Nested Classes» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nested Classes: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Nested Classes: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.StaticNested n = new Outer.StaticNested();\n        System.out.println(n.get());\n    }\n}\n// Java lesson 739: Nested Classes",
        "خروجی نمونه:\n20\nتوضیح: کلاس‌های تودرتو در درس «Nested Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(740,
        "Static Nested Classes",
        "در این درس «Static Nested Classes» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Static Nested Classes: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Static Nested Classes: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.StaticNested n = new Outer.StaticNested();\n        System.out.println(n.get());\n    }\n}\n// Java lesson 740: Static Nested Classes",
        "خروجی نمونه:\n20\nتوضیح: کلاس‌های تودرتو در درس «Static Nested Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(741,
        "Inner Classes",
        "در این درس «Inner Classes» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inner Classes: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Inner Classes: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        Outer.Inner i = o.new Inner();\n        System.out.println(i.get());\n    }\n}\n// Java lesson 741: Inner Classes",
        "خروجی نمونه:\n10\nتوضیح: کلاس‌های تودرتو در درس «Inner Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(742,
        "Member Inner Classes",
        "در این درس «Member Inner Classes» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Member Inner Classes: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Member Inner Classes: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        Outer.Inner i = o.new Inner();\n        System.out.println(i.get());\n    }\n}\n// Java lesson 742: Member Inner Classes",
        "خروجی نمونه:\n10\nتوضیح: کلاس‌های تودرتو در درس «Member Inner Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(743,
        "Local Classes",
        "در این درس «Local Classes» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Local Classes: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Local Classes: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        o.useLocal();\n    }\n}\n// Java lesson 743: Local Classes",
        "خروجی نمونه:\n20\nتوضیح: کلاس‌های تودرتو در درس «Local Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(744,
        "Anonymous Inner Classes",
        "در این درس «Anonymous Inner Classes» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Anonymous Inner Classes: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Anonymous Inner Classes: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Greeting g = new Greeting() {\n            public String greet() { return \"سلام\"; }\n        };\n        System.out.println(g.greet());\n    }\n}\n// Java lesson 744: Anonymous Inner Classes",
        "خروجی نمونه:\nسلام\nتوضیح: کلاس‌های تودرتو در درس «Anonymous Inner Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(745,
        "Nested Class Access",
        "در این درس «Nested Class Access» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nested Class Access: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Nested Class Access: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.StaticNested n = new Outer.StaticNested();\n        System.out.println(n.get());\n    }\n}\n// Java lesson 745: Nested Class Access",
        "خروجی نمونه:\n20\nتوضیح: کلاس‌های تودرتو در درس «Nested Class Access».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(746,
        "Enclosing Class References",
        "در این درس «Enclosing Class References» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Enclosing Class References: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Enclosing Class References: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        Outer.Inner i = o.new Inner();\n        System.out.println(i.get());\n    }\n}\n// Java lesson 746: Enclosing Class References",
        "خروجی نمونه:\n10\nتوضیح: کلاس‌های تودرتو در درس «Enclosing Class References».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(747,
        "Outer Class Access",
        "در این درس «Outer Class Access» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Outer Class Access: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Outer Class Access: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        System.out.println(o.value);\n    }\n}\n// Java lesson 747: Outer Class Access",
        "خروجی نمونه:\n10\nتوضیح: کلاس‌های تودرتو در درس «Outer Class Access».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(748,
        "Inner Class Instantiation",
        "در این درس «Inner Class Instantiation» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inner Class Instantiation: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Inner Class Instantiation: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        Outer.Inner i = o.new Inner();\n        System.out.println(i.get());\n    }\n}\n// Java lesson 748: Inner Class Instantiation",
        "خروجی نمونه:\n10\nتوضیح: کلاس‌های تودرتو در درس «Inner Class Instantiation».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(749,
        "Static Nested Class Instantiation",
        "در این درس «Static Nested Class Instantiation» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Static Nested Class Instantiation: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Static Nested Class Instantiation: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.StaticNested n = new Outer.StaticNested();\n        System.out.println(n.get());\n    }\n}\n// Java lesson 749: Static Nested Class Instantiation",
        "خروجی نمونه:\n20\nتوضیح: کلاس‌های تودرتو در درس «Static Nested Class Instantiation».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(750,
        "Anonymous Class Expressions",
        "در این درس «Anonymous Class Expressions» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Anonymous Class Expressions: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Anonymous Class Expressions: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Greeting g = new Greeting() {\n            public String greet() { return \"Hello\"; }\n        };\n        System.out.println(g.greet());\n    }\n}\n// Java lesson 750: Anonymous Class Expressions",
        "خروجی نمونه:\nHello\nتوضیح: کلاس‌های تودرتو در درس «Anonymous Class Expressions».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(751,
        "Local Class Scope",
        "در این درس «Local Class Scope» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Local Class Scope: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Local Class Scope: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        o.useLocal();\n    }\n}\n// Java lesson 751: Local Class Scope",
        "خروجی نمونه:\n20\nتوضیح: کلاس‌های تودرتو در درس «Local Class Scope».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(752,
        "Inner Class Constructors",
        "در این درس «Inner Class Constructors» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inner Class Constructors: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Inner Class Constructors: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        Outer.Inner i = o.new Inner();\n        System.out.println(i.get());\n    }\n}\n// Java lesson 752: Inner Class Constructors",
        "خروجی نمونه:\n10\nتوضیح: کلاس‌های تودرتو در درس «Inner Class Constructors».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(753,
        "Inner Class and Inheritance",
        "در این درس «Inner Class and Inheritance» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inner Class and Inheritance: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Inner Class and Inheritance: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer o = new Outer();\n        Outer.Inner i = o.new Inner();\n        System.out.println(i instanceof Outer.Inner);\n    }\n}\n// Java lesson 753: Inner Class and Inheritance",
        "خروجی نمونه:\ntrue\nتوضیح: کلاس‌های تودرتو در درس «Inner Class and Inheritance».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(754,
        "Nested Interfaces",
        "در این درس «Nested Interfaces» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nested Interfaces: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Nested Interfaces: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.NestedInterface n = () -> System.out.println(\"سلام\");\n        n.hello();\n    }\n}\n// Java lesson 754: Nested Interfaces",
        "خروجی نمونه:\nسلام\nتوضیح: کلاس‌های تودرتو در درس «Nested Interfaces».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(755,
        "Nested Enums",
        "در این درس «Nested Enums» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nested Enums: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Nested Enums: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        System.out.println(Outer.NestedEnum.A);\n    }\n}\n// Java lesson 755: Nested Enums",
        "خروجی نمونه:\nA\nتوضیح: کلاس‌های تودرتو در درس «Nested Enums».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(756,
        "Nested Records",
        "در این درس «Nested Records» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nested Records: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Nested Records: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.NestedRecord r = new Outer.NestedRecord(5);\n        System.out.println(r.x());\n    }\n}\n// Java lesson 756: Nested Records",
        "خروجی نمونه:\n5\nتوضیح: کلاس‌های تودرتو در درس «Nested Records».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(757,
        "Inner Classes vs Nested Classes",
        "در این درس «Inner Classes vs Nested Classes» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Inner Classes vs Nested Classes: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Inner Classes vs Nested Classes: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.StaticNested s = new Outer.StaticNested();\n        Outer o = new Outer();\n        Outer.Inner i = o.new Inner();\n        System.out.println(s.get() + \" \" + i.get());\n    }\n}\n// Java lesson 757: Inner Classes vs Nested Classes",
        "خروجی نمونه:\n20 10\nتوضیح: کلاس‌های تودرتو در درس «Inner Classes vs Nested Classes».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(758,
        "Nested Class Best Practices",
        "در این درس «Nested Class Best Practices» را بررسی می‌کنیم. در این بخش کلاس‌های تودرتو و Inner Classها را گام‌به‌گام بررسی می‌کنیم و مفاهیم آن را با مثال‌های اجرایی Java تمرین می‌کنیم.",
        ["Nested Class Best Practices: مفاهیم اصلی کلاس‌های تودرتو و Inner Classها و قواعد پایه آن در Java.", "Nested Class Best Practices: نکات عملی کلاس‌های تودرتو و Inner Classها برای نوشتن کد خوانا، درست و قابل نگهداری.", "کاربرد عملی: تمرین کلاس‌های تودرتو و Inner Classها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Outer {\n        private int value = 10;\n        static int staticValue = 20;\n\n        static class StaticNested {\n            int get() { return staticValue; }\n        }\n\n        class Inner {\n            int get() { return value; }\n        }\n\n        interface NestedInterface { void hello(); }\n\n        enum NestedEnum { A, B }\n\n        record NestedRecord(int x) {}\n\n        void useLocal() {\n            class Local {\n                int get() { return value * 2; }\n            }\n            System.out.println(new Local().get());\n        }\n    }\n\n    interface Greeting { String greet(); }\n\n    public static void main(String[] args) {\n        Outer.StaticNested n = new Outer.StaticNested();\n        System.out.println(n.get());\n    }\n}\n// Java lesson 758: Nested Class Best Practices",
        "خروجی نمونه:\n20\nتوضیح: کلاس‌های تودرتو در درس «Nested Class Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار کلاس‌های تودرتو و Inner Classها را با ورودی‌های مختلف بسنجید.",
        "java");

})();
