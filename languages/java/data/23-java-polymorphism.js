(function () {
    const add = javaGroup("23. Java Polymorphism");

    add(689,
        "Java Polymorphism",
        "در این درس «Java Polymorphism» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Polymorphism: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Polymorphism: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        Animal b = new Cat();\n        System.out.println(a.sound() + \" / \" + b.sound());\n    }\n}\n// Java lesson 689: Java Polymorphism",
        "خروجی نمونه:\nپارس / میو\nتوضیح: چندریختی در درس «Java Polymorphism».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(690,
        "Compile-Time Polymorphism",
        "در این درس «Compile-Time Polymorphism» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Compile-Time Polymorphism: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Compile-Time Polymorphism: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        System.out.println(add(2, 3));\n        System.out.println(add(2.5, 3.5));\n    }\n}\n// Java lesson 690: Compile-Time Polymorphism",
        "خروجی نمونه:\n5\n6.0\nتوضیح: چندریختی در درس «Compile-Time Polymorphism».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(691,
        "Runtime Polymorphism",
        "در این درس «Runtime Polymorphism» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Runtime Polymorphism: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Runtime Polymorphism: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.sound());\n    }\n}\n// Java lesson 691: Runtime Polymorphism",
        "خروجی نمونه:\nپارس\nتوضیح: چندریختی در درس «Runtime Polymorphism».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(692,
        "Method Overloading",
        "در این درس «Method Overloading» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Method Overloading: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Method Overloading: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        System.out.println(add(2, 3) + \" \" + add(1.5, 2.5));\n    }\n}\n// Java lesson 692: Method Overloading",
        "خروجی نمونه:\n5 4.0\nتوضیح: چندریختی در درس «Method Overloading».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(693,
        "Method Overriding",
        "در این درس «Method Overriding» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Method Overriding: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Method Overriding: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Cat();\n        System.out.println(a.sound());\n    }\n}\n// Java lesson 693: Method Overriding",
        "خروجی نمونه:\nمیو\nتوضیح: چندریختی در درس «Method Overriding».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(694,
        "Dynamic Method Dispatch",
        "در این درس «Dynamic Method Dispatch» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Dynamic Method Dispatch: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Dynamic Method Dispatch: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal[] animals = {new Dog(), new Cat()};\n        for (Animal a : animals) System.out.println(a.sound());\n    }\n}\n// Java lesson 694: Dynamic Method Dispatch",
        "خروجی نمونه:\nپارس\nمیو\nتوضیح: چندریختی در درس «Dynamic Method Dispatch».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(695,
        "Upcasting",
        "در این درس «Upcasting» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Upcasting: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Upcasting: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.sound());\n    }\n}\n// Java lesson 695: Upcasting",
        "خروجی نمونه:\nپارس\nتوضیح: چندریختی در درس «Upcasting».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(696,
        "Downcasting",
        "در این درس «Downcasting» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Downcasting: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Downcasting: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        Dog d = (Dog) a;\n        System.out.println(d.sound());\n    }\n}\n// Java lesson 696: Downcasting",
        "خروجی نمونه:\nپارس\nتوضیح: چندریختی در درس «Downcasting».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(697,
        "Type Casting with Objects",
        "در این درس «Type Casting with Objects» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Type Casting with Objects: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Type Casting with Objects: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Cat();\n        if (a instanceof Dog) {\n            System.out.println(\"سگ\");\n        } else {\n            System.out.println(\"سگ نیست\");\n        }\n    }\n}\n// Java lesson 697: Type Casting with Objects",
        "خروجی نمونه:\nسگ نیست\nتوضیح: چندریختی در درس «Type Casting with Objects».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(698,
        "instanceof Operator",
        "در این درس «instanceof Operator» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["instanceof Operator: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "instanceof Operator: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a instanceof Dog);\n        System.out.println(a instanceof Cat);\n    }\n}\n// Java lesson 698: instanceof Operator",
        "خروجی نمونه:\ntrue\nfalse\nتوضیح: چندریختی در درس «instanceof Operator».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(699,
        "Pattern Matching for instanceof",
        "در این درس «Pattern Matching for instanceof» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Pattern Matching for instanceof: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Pattern Matching for instanceof: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Cat();\n        if (a instanceof Cat cat) {\n            System.out.println(cat.sound());\n        }\n    }\n}\n// Java lesson 699: Pattern Matching for instanceof",
        "خروجی نمونه:\nمیو\nتوضیح: چندریختی در درس «Pattern Matching for instanceof».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(700,
        "Polymorphic References",
        "در این درس «Polymorphic References» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Polymorphic References: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Polymorphic References: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.sound());\n    }\n}\n// Java lesson 700: Polymorphic References",
        "خروجی نمونه:\nپارس\nتوضیح: چندریختی در درس «Polymorphic References».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(701,
        "Abstract References",
        "در این درس «Abstract References» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Abstract References: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Abstract References: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Shape s = new Circle(2);\n        System.out.printf(\"%.1f%n\", s.area());\n    }\n}\n// Java lesson 701: Abstract References",
        "خروجی نمونه:\n12.6\nتوضیح: چندریختی در درس «Abstract References».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(702,
        "Interface-Based Polymorphism",
        "در این درس «Interface-Based Polymorphism» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Interface-Based Polymorphism: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Interface-Based Polymorphism: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Payment p = new CardPayment();\n        System.out.println(p.pay(5000));\n    }\n}\n// Java lesson 702: Interface-Based Polymorphism",
        "خروجی نمونه:\nکارت: 5000\nتوضیح: چندریختی در درس «Interface-Based Polymorphism».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(703,
        "Polymorphism and Inheritance",
        "در این درس «Polymorphism and Inheritance» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Polymorphism and Inheritance: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Polymorphism and Inheritance: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.sound());\n    }\n}\n// Java lesson 703: Polymorphism and Inheritance",
        "خروجی نمونه:\nپارس\nتوضیح: چندریختی در درس «Polymorphism and Inheritance».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(704,
        "Binding",
        "در این درس «Binding» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Binding: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Binding: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(a.sound());\n    }\n}\n// Java lesson 704: Binding",
        "خروجی نمونه:\nپارس\nتوضیح: چندریختی در درس «Binding».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(705,
        "Static Binding",
        "در این درس «Static Binding» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Static Binding: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Static Binding: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        System.out.println(add(2, 3));\n    }\n}\n// Java lesson 705: Static Binding",
        "خروجی نمونه:\n5\nتوضیح: چندریختی در درس «Static Binding».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(706,
        "Dynamic Binding",
        "در این درس «Dynamic Binding» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Dynamic Binding: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Dynamic Binding: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal a = new Cat();\n        System.out.println(a.sound());\n    }\n}\n// Java lesson 706: Dynamic Binding",
        "خروجی نمونه:\nمیو\nتوضیح: چندریختی در درس «Dynamic Binding».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

    add(707,
        "Polymorphism Best Practices",
        "در این درس «Polymorphism Best Practices» را بررسی می‌کنیم. این بخش به چندریختی اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Polymorphism Best Practices: چندریختی: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Polymorphism Best Practices: کاربرد چندریختی در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین چندریختی با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "public class Main {\n    static class Animal {\n        String sound() { return \"صدای عمومی\"; }\n    }\n\n    static class Dog extends Animal {\n        @Override\n        String sound() { return \"پارس\"; }\n    }\n\n    static class Cat extends Animal {\n        @Override\n        String sound() { return \"میو\"; }\n    }\n\n    interface Payment {\n        String pay(int amount);\n    }\n\n    static class CardPayment implements Payment {\n        public String pay(int amount) { return \"کارت: \" + amount; }\n    }\n\n    static abstract class Shape {\n        abstract double area();\n    }\n\n    static class Circle extends Shape {\n        double radius;\n        Circle(double radius) { this.radius = radius; }\n        double area() { return Math.PI * radius * radius; }\n    }\n\n    static int add(int a, int b) { return a + b; }\n    static double add(double a, double b) { return a + b; }\n\n    public static void main(String[] args) {\n        Animal[] animals = {new Dog(), new Cat()};\n        for (Animal a : animals) System.out.println(a.sound());\n    }\n}\n// Java lesson 707: Polymorphism Best Practices",
        "خروجی نمونه:\nپارس\nمیو\nتوضیح: چندریختی در درس «Polymorphism Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار چندریختی را با ورودی‌های مختلف بسنجید.",
        "java");

})();
