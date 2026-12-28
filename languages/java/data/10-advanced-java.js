COURSE_LESSONS.push(...
[
    {
        "id": "java-wrapper-classes",
        "summary": "هر نوع اولیه در جاوا یک کلاس پوششی (Wrapper) متناظر دارد: int→Integer، double→Double، boolean→Boolean و غیره. این کلاس‌ها متدهای کمکی، پشتیبانی از null و امکان استفاده در مجموعه‌های ژنریک را فراهم می‌کنند.",
        "points": [
            "تبدیل خودکار: Autoboxing تبدیل int به Integer و Unboxing تبدیل Integer به int است و توسط کامپایلر انجام می‌شود.",
            "متدهای کمکی: parseInt، valueOf، compare، equals، toString، isDigit/isLetter و ثابت‌های MAX_VALUE/MIN_VALUE در کلاس‌های پوششی موجودند.",
            "کش و مقایسه: Integer مقادیر ‎-128 تا 127 را کش می‌کند؛ مقایسهٔ مقادیر با == برای خارج این بازه نادرست است، پس از equals یا compare استفاده کنید.",
            "نکتهٔ null: کلاس‌های پوششی تغییرناپذیرند اما null می‌پذیرند؛ unboxing مقدار null باعث NullPointerException می‌شود."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "int → Integer",
                    "autoboxing",
                    "Integer x = 5;"
                ],
                [
                    "Integer → int",
                    "unboxing",
                    "int y = x;"
                ],
                [
                    "parseInt / valueOf",
                    "تبدیل رشته به عدد",
                    "parseInt عدد اولیه، valueOf شیء"
                ],
                [
                    "مقایسه",
                    "equals یا compare",
                    "== برای خارج کش نادرست است"
                ],
                [
                    "null",
                    "پذیرفته می‌شود",
                    "unboxing null خطا می‌دهد"
                ]
            ]
        },
        "code": {
            "caption": "Autoboxing، Unboxing و متدهای کلاس‌های پوششی",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        Integer boxed = 42;\n        int unboxed = boxed;\n        Integer parsed = Integer.valueOf(\"123\");\n        double price = Double.parseDouble(\"19.75\");\n        Character letter = 'A';\n\n        System.out.println(\"boxed: \" + boxed + \" | unboxed: \" + unboxed);\n        System.out.println(\"parsed + 1 = \" + (parsed + 1));\n        System.out.println(\"price = \" + price);\n        System.out.println(\"رقم است؟ \" + Character.isDigit(letter));\n        System.out.println(\"بازهٔ int: \" + Integer.MIN_VALUE + \" .. \" + Integer.MAX_VALUE);\n\n        List<Integer> numbers = new ArrayList<>();\n        numbers.add(10);\n        numbers.add(20);\n        int sum = numbers.get(0) + numbers.get(1);\n        System.out.println(\"جمع لیست: \" + sum);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "کش Integer و مقایسهٔ درست",
            "source": "public class Main {\n    public static void main(String[] args) {\n        Integer a = 100;\n        Integer b = 100;\n        Integer c = 1000;\n        Integer d = 1000;\n        System.out.println(\"100 == 100: \" + (a == b));\n        System.out.println(\"1000 == 1000: \" + (c == d));\n        System.out.println(\"equals(1000): \" + c.equals(d));\n        System.out.println(\"compare(1000, 200): \" + Integer.compare(1000, 200));\n\n        Integer maybeNull = null;\n        try {\n            int value = maybeNull;\n            System.out.println(value);\n        } catch (NullPointerException error) {\n            System.out.println(\"unboxing مقدار null خطا می‌دهد\");\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "برای مقایسهٔ مقادیر کلاس‌های پوششی همیشه از equals یا compare استفاده کنید و قبل از unboxing مقدار null را بررسی کنید.",
        "num": "79",
        "title": "Java Wrapper Classes",
        "group": "Advanced Java"
    },
    {
        "id": "java-generics",
        "summary": "ژنریک‌ها (Generics) امکان نوشتن کلاس‌ها و متدهای نوع‌امن و قابل استفادهٔ مجدد را فراهم می‌کنند. با پارامتر نوع، خطاهای نوع در زمان کامپایل پیدا می‌شوند و نیاز به cast دستی از بین می‌رود.",
        "points": [
            "پارامتر نوع: class Box<T>، متد <T> T identity(T value) و استفاده در مجموعه‌ها مثل List<String>؛ پرانتزهای الماس <> در Java 7+ نوع را استنتاج می‌کنند.",
            "کران‌ها (Bounded Types): <T extends Number> یا <T extends Comparable<T>> نوع مجاز را محدود می‌کند و امکان فراخوانی متدهای آن نوع را می‌دهد.",
            "Wildcardها: ? extends T (فقط خواندن، Covariance)، ? super T (نوشتن، Contravariance) و ? نامحدود؛ PECS: Producer Extends, Consumer Super.",
            "محدودیت‌ها: Type Erasure اطلاعات نوع را در زمان اجرا حذف می‌کند؛ نمی‌توان new T()، آرایهٔ ژنریک یا instanceof List<String> نوشت و نوع اولیه نمی‌تواند پارامتر نوع باشد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "class Box<T>",
                    "کلاس ژنریک",
                    "Box<String> box = new Box<>();"
                ],
                [
                    "<T extends Number>",
                    "کران بالا",
                    "پذیرش Integer/Long/...</T>"
                ],
                [
                    "? extends T",
                    "فقط خواندن",
                    "Covariance"
                ],
                [
                    "? super T",
                    "فقط نوشتن",
                    "Contravariance"
                ],
                [
                    "Type Erasure",
                    "حذف نوع در runtime",
                    "محدودیت‌های ژنریک"
                ]
            ]
        },
        "code": {
            "caption": "کلاس و متد ژنریک نوع‌امن",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static class Box<T> {\n        private final List<T> items = new ArrayList<>();\n\n        void add(T item) {\n            items.add(item);\n        }\n\n        T get(int index) {\n            return items.get(index);\n        }\n\n        int size() {\n            return items.size();\n        }\n    }\n\n    static <T> T firstOrNull(List<T> list) {\n        return list.isEmpty() ? null : list.get(0);\n    }\n\n    public static void main(String[] args) {\n        Box<String> names = new Box<>();\n        names.add(\"سارا\");\n        names.add(\"علی\");\n        String name = names.get(0);\n        System.out.println(\"نام: \" + name + \" | تعداد: \" + names.size());\n\n        Box<Integer> scores = new Box<>();\n        scores.add(19);\n        scores.add(20);\n        int score = scores.get(1);\n        System.out.println(\"نمره: \" + score);\n        System.out.println(\"اولین زبان: \" + firstOrNull(List.of(\"Java\", \"Go\")));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "کران نوع و Wildcardها",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    static <T extends Comparable<T>> T max(List<T> items) {\n        if (items.isEmpty()) {\n            throw new IllegalArgumentException(\"لیست خالی است\");\n        }\n        T best = items.get(0);\n        for (T item : items) {\n            if (item.compareTo(best) > 0) {\n                best = item;\n            }\n        }\n        return best;\n    }\n\n    static double sum(List<? extends Number> numbers) {\n        double total = 0;\n        for (Number number : numbers) {\n            total += number.doubleValue();\n        }\n        return total;\n    }\n\n    static void addNumber(List<? super Integer> target, int value) {\n        target.add(value);\n    }\n\n    public static void main(String[] args) {\n        System.out.println(\"بیشینه: \" + max(List.of(4, 9, 2, 7)));\n        System.out.println(\"جمع: \" + sum(List.of(1, 2.5, 3)));\n        List<Number> numbers = new ArrayList<>();\n        addNumber(numbers, 10);\n        System.out.println(\"لیست اعداد: \" + numbers);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای ساختارهای دادهٔ عمومی از ژنریک استفاده کنید؛ در امضای متدها کران‌ها و Wildcardها را بر اساس قاعدهٔ PECS انتخاب کنید.",
        "num": "80",
        "title": "Java Generics",
        "group": "Advanced Java"
    },
    {
        "id": "java-annotations",
        "summary": "انوتیشن‌ها (Annotations) فراداده‌ای هستند که با @interface تعریف می‌شوند و اطلاعاتی دربارهٔ کلاس، متد یا فیلد به کامپایلر یا فریم‌ورک می‌دهند. Spring، JUnit و Hibernate بخش زیادی از رفتار خود را بر پایهٔ انوتیشن‌ها و Reflection انجام می‌دهند.",
        "points": [
            "تعریف: @interface MyAnnotation { String value(); int count() default 1; } و استفاده به‌صورت @MyAnnotation(value = \"x\", count = 2).",
            "متا-انوتیشن‌ها: @Retention (SOURCE/CLASS/RUNTIME)، @Target (TYPE, METHOD, FIELD و ...)، @Documented و @Inherited رفتار انوتیشن را مشخص می‌کنند.",
            "انوتیشن‌های استاندارد: @Override، @Deprecated، @SuppressWarnings، @FunctionalInterface و @SafeVarargs توسط کامپایلر بررسی می‌شوند.",
            "خواندن در زمان اجرا: فقط انوتیشن با RetentionPolicy.RUNTIME با Reflection قابل خواندن است (getAnnotation، getDeclaredMethods)؛ انوتیشن به‌خودی‌خود منطق اجرا نمی‌کند و به پردازشگر نیاز دارد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "@interface",
                    "تعریف انوتیشن",
                    "متدهای بدون بدنه"
                ],
                [
                    "@Retention",
                    "مدت نگهداری",
                    "SOURCE / CLASS / RUNTIME"
                ],
                [
                    "@Target",
                    "محل استفاده",
                    "TYPE، METHOD، FIELD، ..."
                ],
                [
                    "@Override",
                    "بررسی بازنویسی",
                    "خطای کامپایل در امضای اشتباه"
                ],
                [
                    "Reflection",
                    "خواندن انوتیشن",
                    "getAnnotation(...)"
                ]
            ]
        },
        "code": {
            "caption": "تعریف و استفاده از انوتیشن سفارشی",
            "source": "import java.lang.annotation.ElementType;\nimport java.lang.annotation.Retention;\nimport java.lang.annotation.RetentionPolicy;\nimport java.lang.annotation.Target;\n\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.TYPE)\n@interface Info {\n    String author();\n    int version() default 1;\n}\n\n@Info(author = \"Amir\", version = 2)\nclass Report {\n    void print() {\n        System.out.println(\"گزارش\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Report report = new Report();\n        report.print();\n        Info info = Report.class.getAnnotation(Info.class);\n        if (info != null) {\n            System.out.println(\"نویسنده: \" + info.author());\n            System.out.println(\"نسخه: \" + info.version());\n        }\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "انوتیشن‌های استاندارد و Reflection روی متدها",
            "source": "import java.lang.annotation.ElementType;\nimport java.lang.annotation.Retention;\nimport java.lang.annotation.RetentionPolicy;\nimport java.lang.annotation.Target;\nimport java.lang.reflect.Method;\n\n@Retention(RetentionPolicy.RUNTIME)\n@Target(ElementType.METHOD)\n@interface RunnableMethod {\n    String label() default \"\";\n}\n\npublic class Main {\n    static class Tasks {\n        @RunnableMethod(label = \"گزارش روزانه\")\n        void daily() {}\n\n        @RunnableMethod\n        void cleanup() {}\n\n        void helper() {}\n    }\n\n    public static void main(String[] args) throws Exception {\n        for (Method method : Tasks.class.getDeclaredMethods()) {\n            RunnableMethod annotation = method.getAnnotation(RunnableMethod.class);\n            if (annotation != null) {\n                System.out.println(method.getName() + \" -> [\" + annotation.label() + \"]\");\n            }\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "انوتیشن‌های سفارشی را فقط وقتی بسازید که پردازشگر یا فریم‌ورک آن را بخواند؛ Retention و Target را دقیق انتخاب کنید تا فرادادهٔ لازم در زمان مناسب در دسترس باشد.",
        "num": "81",
        "title": "Java Annotations",
        "group": "Advanced Java"
    },
    {
        "id": "java-regex",
        "summary": "عبارات باقاعده (Regular Expressions) در بستهٔ java.util.regex برای تطبیق، جست‌وجو، استخراج و جایگزینی الگو در متن استفاده می‌شوند. کلاس‌های Pattern و Matcher هستهٔ این قابلیت هستند.",
        "points": [
            "Pattern و Matcher: Pattern.compile الگو را کامپایل می‌کند و matcher(text) یک Matcher می‌سازد؛ matches کل رشته را بررسی می‌کند اما find زیررشتهٔ منطبق را پیدا می‌کند.",
            "سینتکس پرکاربرد: \\d رقم، \\w کاراکتر کلمه، \\s فاصله، . هر کاراکتر، ^/$ ابتدا/انتها، + یک یا چند، * صفر یا چند، ? اختیاری، {n,m} تکرار و [] مجموعه.",
            "گروه‌ها و جایگزینی: group() و group(n) بخش‌های منطبق را می‌دهند؛ replaceAll، replaceFirst و split با الگو کار می‌کنند و $1 در رشتهٔ جایگزین به گروه اول اشاره دارد.",
            "کارایی و امنیت: Pattern را برای استفادهٔ مکرر یک‌بار کامپایل کنید؛ از الگوهای پس‌گرد فاجعه‌بار (ReDoS) و ورودی بدون محدودیت طول پرهیز کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Pattern.compile",
                    "کامپایل الگو",
                    "یک‌بار بسازید و دوباره استفاده کنید"
                ],
                [
                    "matches",
                    "تطبیق کل رشته",
                    "boolean"
                ],
                [
                    "find / group",
                    "جست‌وجو و استخراج",
                    "حلقه while (find())"
                ],
                [
                    "replaceAll / split",
                    "جایگزینی و شکستن",
                    "الگو به‌عنوان جداکننده"
                ],
                [
                    "ReDoS",
                    "الگوهای خطرناک",
                    "ورودی را محدود کنید"
                ]
            ]
        },
        "code": {
            "caption": "تطبیق و استخراج اعداد با RegEx",
            "source": "import java.util.regex.Matcher;\nimport java.util.regex.Pattern;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern mobile = Pattern.compile(\"^(\\\\+98|0)9\\\\d{9}$\");\n        String[] phones = {\"09121234567\", \"+989121234567\", \"12345\"};\n        for (String phone : phones) {\n            System.out.println(phone + \" معتبر؟ \" + mobile.matcher(phone).matches());\n        }\n\n        Matcher numbers = Pattern.compile(\"\\\\d+\").matcher(\"سال 2026 و ماه 12\");\n        while (numbers.find()) {\n            System.out.println(\"عدد پیدا شد: \" + numbers.group());\n        }\n\n        String masked = \"تماس: 09121234567\".replaceAll(\"\\\\d{7}\", \"*******\");\n        System.out.println(masked);\n        System.out.println(\"تقسیم: \" + String.join(\" | \", \"a,b,c\".split(\",\")));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "گروه‌های استخراج و جایگزینی",
            "source": "import java.util.regex.Matcher;\nimport java.util.regex.Pattern;\n\npublic class Main {\n    public static void main(String[] args) {\n        Pattern date = Pattern.compile(\"(\\\\d{4})-(\\\\d{2})-(\\\\d{2})\");\n        Matcher matcher = date.matcher(\"تاریخ انتشار: 2026-12-28\");\n        if (matcher.find()) {\n            System.out.println(\"کل: \" + matcher.group());\n            System.out.println(\"سال: \" + matcher.group(1));\n            System.out.println(\"ماه: \" + matcher.group(2));\n            System.out.println(\"روز: \" + matcher.group(3));\n        }\n\n        String original = \"2026-12-28\";\n        String formatted = original.replaceAll(\"(\\\\d{4})-(\\\\d{2})-(\\\\d{2})\", \"$3/$2/$1\");\n        System.out.println(\"قالب جدید: \" + formatted);\n        System.out.println(\"فقط حروف: \" + \"Ja1va2 3Go\".replaceAll(\"\\\\d\", \"\"));\n    }\n}",
            "lang": "java"
        },
        "tip": "برای کارهای تکراری Pattern را یک‌بار بسازید و از matches برای اعتبارسنجی کل رشته و find برای پیدا کردن بخشی از متن استفاده کنید.",
        "num": "82",
        "title": "Java RegEx",
        "group": "Advanced Java"
    },
    {
        "id": "java-threads",
        "summary": "Threads اجازه می‌دهند چند کار به‌صورت هم‌زمان اجرا شوند. جاوا برای این کار Thread، Runnable/Callable، ExecutorService و ابزارهای همگام‌سازی مانند synchronized و AtomicInteger را ارائه می‌دهد.",
        "points": [
            "ساخت ریسمان: با extends Thread و Override run() یا با پیاده‌سازی Runnable؛ همیشه start() را صدا بزنید نه run() و برای انتظار از join() استفاده کنید.",
            "ExecutorService: استخر ریسمان را مدیریت می‌کند؛ submit(Callable) یک Future برمی‌گرداند و shutdown/awaitTermination باید فراخوانی شود.",
            "همگام‌سازی: دادهٔ مشترک باید با synchronized، AtomicInteger، Lock یا ساختارهای concurrent محافظت شود وگرنه Race Condition رخ می‌دهد.",
            "volatile: فقط دیده‌شدن تغییرات بین ریسمان‌ها را تضمین می‌کند و اتمی بودن عمل‌های مرکب را نه؛ برای شمارنده از AtomicInteger استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Thread / Runnable",
                    "اجرای موازی",
                    "start() نه run()"
                ],
                [
                    "join()",
                    "انتظار برای پایان",
                    "همگام‌سازی ساده"
                ],
                [
                    "ExecutorService",
                    "استخر ریسمان",
                    "shutdown فراموش نشود"
                ],
                [
                    "AtomicInteger",
                    "عمل اتمی",
                    "جلوگیری از Race Condition"
                ],
                [
                    "synchronized / Lock",
                    "بخش بحرانی",
                    "محافظت از داده مشترک"
                ]
            ]
        },
        "code": {
            "caption": "Thread و AtomicInteger با join",
            "source": "import java.util.concurrent.atomic.AtomicInteger;\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        AtomicInteger counter = new AtomicInteger();\n        Thread worker = new Thread(() -> {\n            for (int i = 0; i < 5; i++) {\n                counter.incrementAndGet();\n            }\n            System.out.println(\"ریسمان کارگر تمام شد\");\n        });\n        worker.start();\n        worker.join();\n        System.out.println(\"شمارنده: \" + counter.get());\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "ExecutorService و Future برای اجرای هم‌زمان",
            "source": "import java.util.concurrent.Callable;\nimport java.util.concurrent.ExecutorService;\nimport java.util.concurrent.Executors;\nimport java.util.concurrent.Future;\nimport java.util.concurrent.TimeUnit;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService executor = Executors.newFixedThreadPool(2);\n        try {\n            Callable<Integer> sumTask = () -> {\n                int sum = 0;\n                for (int i = 1; i <= 100; i++) {\n                    sum += i;\n                }\n                return sum;\n            };\n            Future<Integer> future = executor.submit(sumTask);\n            System.out.println(\"نتیجهٔ Future: \" + future.get());\n        } finally {\n            executor.shutdown();\n            executor.awaitTermination(1, TimeUnit.SECONDS);\n        }\n        System.out.println(\"استخر بسته شد\");\n    }\n}",
            "lang": "java"
        },
        "tip": "برای کارهای هم‌زمان در کد واقعی ExecutorService را جایگزین ساخت دستی Thread کنید و همیشه shutdown را در finally قرار دهید.",
        "num": "83",
        "title": "Java Threads",
        "group": "Advanced Java"
    },
    {
        "id": "java-lambda",
        "summary": "عبارت Lambda پیاده‌سازی کوتاه یک رابط تابعی (Functional Interface) است؛ رابطی با دقیقاً یک متد abstract. Lambdaها کدهای نویز مانند anonymous class را حذف می‌کنند و پایهٔ Stream API هستند.",
        "points": [
            "نحو: (a, b) -> a + b؛ اگر نوع پارامترها مشخص نباشد می‌توان آن را نوشت: (int a, int b) -> a + b و برای بدنهٔ چندخطی از { } و return استفاده کرد.",
            "رابط‌های تابعی استاندارد: Function<T,R>، BiFunction<T,U,R>، Predicate<T>، Consumer<T>، Supplier<T> و UnaryOperator<T> در java.util.function.",
            "Method Reference: Class::method، instance::method و Class::new کوتاه‌نویسی Lambda هستند؛ مثلاً String::length معادل s -> s.length() است.",
            "قیدها: متغیرهای محلی که در Lambda استفاده می‌شوند باید effectively final باشند؛ Lambda فقط برای رابط تابعی معتبر است و دسترسی به this همان شیء enclosing است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "(a, b) -> a + b",
                    "نحو Lambda",
                    "بدنهٔ عبارت یا بلوک"
                ],
                [
                    "Function / BiFunction",
                    "ورودی → خروجی",
                    "apply()"
                ],
                [
                    "Predicate",
                    "شرط",
                    "test()"
                ],
                [
                    "Consumer / Supplier",
                    "مصرف / تأمین",
                    "accept() / get()"
                ],
                [
                    "Method Reference",
                    "کوتاه‌نویسی",
                    "String::length"
                ]
            ]
        },
        "code": {
            "caption": "Lambda و رابط‌های تابعی استاندارد",
            "source": "import java.util.ArrayList;\nimport java.util.List;\nimport java.util.function.BiFunction;\nimport java.util.function.Consumer;\nimport java.util.function.Function;\nimport java.util.function.Predicate;\nimport java.util.function.Supplier;\n\npublic class Main {\n    public static void main(String[] args) {\n        Function<Integer, Integer> square = x -> x * x;\n        Predicate<Integer> isEven = x -> x % 2 == 0;\n        BiFunction<Integer, Integer, Integer> add = (a, b) -> a + b;\n        Supplier<List<String>> factory = ArrayList::new;\n        Consumer<String> printer = System.out::println;\n\n        System.out.println(\"square(5): \" + square.apply(5));\n        System.out.println(\"isEven(8): \" + isEven.test(8));\n        System.out.println(\"add(3, 4): \" + add.apply(3, 4));\n\n        List<String> names = factory.get();\n        names.add(\"Java\");\n        names.add(\"Python\");\n        names.add(\"Go\");\n        names.removeIf(name -> name.length() <= 2);\n        names.forEach(printer);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "Method Reference و مرتب‌سازی با Lambda",
            "source": "import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\nimport java.util.function.UnaryOperator;\n\npublic class Main {\n    public static void main(String[] args) {\n        UnaryOperator<String> upper = String::toUpperCase;\n        System.out.println(upper.apply(\"java\"));\n\n        List<String> languages = new ArrayList<>(List.of(\"Java\", \"Go\", \"Python\", \"Rust\"));\n        languages.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(\"مرتب: \" + languages);\n\n        List<Integer> numbers = new ArrayList<>(List.of(1, 2, 3, 4, 5, 6));\n        numbers.removeIf(n -> n % 2 != 0);\n        int total = numbers.stream().mapToInt(Integer::intValue).sum();\n        System.out.println(\"زوج‌ها: \" + numbers + \" | جمع: \" + total);\n    }\n}",
            "lang": "java"
        },
        "tip": "Lambda را برای رابط‌های تابعی و منطق کوتاه به کار ببرید؛ اگر بدنهٔ Lambda طولانی یا دارای منطق پیچیده شد آن را به متد نام‌دار منتقل کنید.",
        "num": "84",
        "title": "Java Lambda",
        "group": "Advanced Java"
    },
    {
        "id": "java-optional",
        "summary": "Optional<T> وجود یا نبود یک مقدار را به‌جای null صریح می‌کند و زنجیرهٔ امنی از تبدیل‌ها و مقدار جایگزین ارائه می‌دهد. این کلاس برای نوع بازگشتی متدها بسیار مفید است اما نباید همه‌جا استفاده شود.",
        "points": [
            "ساخت: Optional.of(value) برای مقدار غیرnull، Optional.ofNullable(value) برای مقدار احتمالی null و Optional.empty() برای نبود مقدار؛ of(null) خطای NullPointerException می‌دهد.",
            "تبدیل و فیلتر: map برای تغییر مقدار، flatMap برای باز کردن Optional تودرتو، filter برای شرط و or برای Optional جایگزین.",
            "مصرف: orElse مقدار پیش‌فرض، orElseGet با Supplier، orElseThrow برای پرتاب استثنا، ifPresent/ifPresentOrElse و isPresent/isEmpty برای بررسی.",
            "بهترین‌روش: Optional را برای فیلد کلاس، پارامتر متد و مجموعه‌ها به‌طور گسترده به کار نبرید؛ آن را برای نوع بازگشتی متدهایی که ممکن است نتیجه نداشته باشند استفاده کنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "of / ofNullable / empty",
                    "ساخت",
                    "of(null) خطا می‌دهد"
                ],
                [
                    "map / filter / flatMap",
                    "تبدیل",
                    "زنجیرهٔ ایمن"
                ],
                [
                    "orElse / orElseGet / orElseThrow",
                    "مقدار جایگزین",
                    "orElseGet تنبل است"
                ],
                [
                    "ifPresent / ifPresentOrElse",
                    "مصرف",
                    "بدون بررسی null"
                ],
                [
                    "isPresent / isEmpty",
                    "بررسی وجود",
                    "برای شرط ساده"
                ]
            ]
        },
        "code": {
            "caption": "ساخت و مصرف Optional",
            "source": "import java.util.List;\nimport java.util.Optional;\n\npublic class Main {\n    static Optional<String> findUserEmail(List<String> users, String username) {\n        for (String user : users) {\n            if (user.startsWith(username + \":\")) {\n                return Optional.of(user.substring(username.length() + 1));\n            }\n        }\n        return Optional.empty();\n    }\n\n    public static void main(String[] args) {\n        List<String> users = List.of(\"sara:sara@example.com\", \"ali:ali@example.com\");\n        Optional<String> email = findUserEmail(users, \"sara\");\n        System.out.println(\"ایمیل: \" + email.orElse(\"ثبت نشده\"));\n        System.out.println(\"ناموجود: \" + findUserEmail(users, \"reza\").orElse(\"ثبت نشده\"));\n\n        email.map(String::toUpperCase).ifPresent(value -> System.out.println(\"بزرگ: \" + value));\n        System.out.println(\"خالی است؟ \" + findUserEmail(users, \"reza\").isEmpty());\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "زنجیرهٔ map/filter و orElseThrow",
            "source": "import java.util.Optional;\n\npublic class Main {\n    record User(String name, String email) {}\n\n    public static void main(String[] args) {\n        Optional<User> user = Optional.of(new User(\"سارا\", \"sara@example.com\"));\n        String domain = user.map(User::email)\n                .filter(email -> email.contains(\"@\"))\n                .map(email -> email.substring(email.indexOf('@') + 1))\n                .orElse(\"نامشخص\");\n        System.out.println(\"دامنه: \" + domain);\n\n        String name = Optional.ofNullable((String) null)\n                .orElseGet(() -> \"کاربر مهمان\");\n        System.out.println(\"نام: \" + name);\n\n        try {\n            Optional.<String>empty().orElseThrow(() -> new IllegalStateException(\"مقداری وجود ندارد\"));\n        } catch (IllegalStateException error) {\n            System.out.println(\"خطا: \" + error.getMessage());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "Optional را به‌عنوان نوع بازگشتی متدهایی که ممکن است نتیجه نداشته باشند به کار ببرید و از orElseGet وقتی محاسبهٔ مقدار پیش‌فرض هزینه دارد استفاده کنید.",
        "num": "85",
        "title": "Java Optional",
        "group": "Advanced Java"
    },
    {
        "id": "java-advanced-sorting",
        "summary": "مرتب‌سازی پیشرفته با ترکیب Comparatorها انجام می‌شود: comparing، comparingInt/Double، thenComparing، reversed، nullsFirst/nullsLast و naturalOrder. این ابزارها مرتب‌سازی چندسطحی و خوانا را بدون کلاس‌های Comparator دستی ممکن می‌کنند.",
        "points": [
            "Comparator ترکیبی: Comparator.comparing(keyExtractor) یک کلید می‌سازد، thenComparing برای شکستن تساوی و reversed برای معکوس کردن ترتیب به کار می‌رود.",
            "اعداد و null: comparingInt/comparingDouble از boxing جلوگیری می‌کنند؛ nullsFirst/nullsLast رفتار با مقدار null را مشخص می‌کنند.",
            "Comparable در برابر Comparator: Comparable ترتیب طبیعی کلاس را تعیین می‌کند (compareTo) اما Comparator ترتیب بیرونی و قابل تغییر است؛ برای چندین ترتیب مختلف Comparator بهتر است.",
            "کاربرد: List.sort، Collections.sort، Arrays.sort و Stream.sorted همه Comparator می‌پذیرند؛ sort پایدار است و ترتیب عناصر مساوی را حفظ می‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "comparing",
                    "کلید مرتب‌سازی",
                    "Comparator.comparing(Function)"
                ],
                [
                    "thenComparing",
                    "شکستن تساوی",
                    "چند سطح"
                ],
                [
                    "reversed",
                    "ترتیب معکوس",
                    "بعد از کلید"
                ],
                [
                    "nullsFirst / nullsLast",
                    "مدیریت null",
                    "Comparator.nullsFirst(...)"
                ],
                [
                    "Comparable",
                    "ترتیب طبیعی",
                    "compareTo در خود کلاس"
                ]
            ]
        },
        "code": {
            "caption": "مرتب‌سازی چندسطحی اشیاء با Comparator",
            "source": "import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    record Employee(String name, String department, double salary) {}\n\n    public static void main(String[] args) {\n        List<Employee> employees = new ArrayList<>(List.of(\n                new Employee(\"سارا\", \"فنی\", 85_000_000),\n                new Employee(\"علی\", \"فروش\", 70_000_000),\n                new Employee(\"مریم\", \"فنی\", 92_000_000),\n                new Employee(\"رضا\", \"فروش\", 70_000_000),\n                new Employee(\"نگار\", \"فنی\", 92_000_000)));\n\n        Comparator<Employee> byDepartmentThenSalary =\n                Comparator.comparing(Employee::department)\n                        .thenComparing(Comparator.comparingDouble(Employee::salary).reversed())\n                        .thenComparing(Employee::name);\n        employees.sort(byDepartmentThenSalary);\n        employees.forEach(System.out::println);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "مدیریت null و مرتب‌سازی نزولی",
            "source": "import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>();\n        names.add(\"سارا\");\n        names.add(null);\n        names.add(\"علی\");\n        names.add(null);\n        names.add(\"مریم\");\n\n        names.sort(Comparator.nullsLast(Comparator.naturalOrder()));\n        System.out.println(\"null در پایان: \" + names);\n\n        names.sort(Comparator.nullsFirst(Comparator.reverseOrder()));\n        System.out.println(\"null در ابتدا و نزولی: \" + names);\n\n        List<Integer> scores = new ArrayList<>(List.of(18, 20, 15, 20, 17));\n        scores.sort(Comparator.reverseOrder());\n        System.out.println(\"نمرات نزولی: \" + scores);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای مرتب‌سازی چندکلیدی Comparatorها را با thenComparing زنجیره کنید و reversed را دقیقاً روی همان سطحی که باید معکوس شود اعمال کنید.",
        "num": "86",
        "title": "Java Advanced Sorting",
        "group": "Advanced Java"
    }
]
);
