COURSE_LESSONS.push(...
[
    {
        "id": "java-data-structures",
        "summary": "چارچوب مجموعه‌های جاوا (Java Collections Framework) ساختارهای دادهٔ آمادهٔ List، Set، Queue/Deque و Map را همراه پیاده‌سازی‌ها و الگوریتم‌های کمکی فراهم می‌کند. انتخاب ساختار مناسب بر سرعت، ترتیب و یکتایی داده‌ها اثر مستقیم دارد.",
        "points": [
            "چارچوب Collections شامل رابط‌های Collection، List، Set، Queue/Deque و Map به همراه پیاده‌سازی‌های ArrayList، LinkedList، HashSet، TreeSet، LinkedHashSet، HashMap، TreeMap و LinkedHashMap است.",
            "Collection والد List/Set/Queue است اما Map زیرمجموعهٔ Collection نیست؛ با این حال keySet، values و entrySet آن نمای Collection برمی‌گردانند.",
            "انتخاب ساختار: برای دسترسی اندیسی ArrayList، برای صف/پشته LinkedList یا ArrayDeque، برای عضویت سریع HashSet، برای ترتیب درج LinkedHashSet، برای ترتیب مرتب TreeSet و برای کلید-مقدار Map مناسب است.",
            "جدول پیچیدگی: دسترسی آرایه‌ای/هش به‌طور میانگین O(1)، درخت متوازن O(log n) و جست‌وجوی خطی O(n) است؛ همیشه بر اساس عملیات غالب تصمیم بگیرید."
        ],
        "table": {
            "headers": [
                "ساختار",
                "ترتیب",
                "تکراری",
                "عملکرد/کاربرد"
            ],
            "rows": [
                [
                    "ArrayList",
                    "ترتیب درج + اندیس",
                    "مجاز",
                    "دسترسی O(1)، خواندن زیاد"
                ],
                [
                    "LinkedList",
                    "ترتیب درج + اندیس",
                    "مجاز",
                    "Deque، تغییر در دو سر O(1)"
                ],
                [
                    "HashSet",
                    "بدون ترتیب",
                    "ممنوع",
                    "عضویت O(1)"
                ],
                [
                    "LinkedHashSet",
                    "ترتیب درج",
                    "ممنوع",
                    "عضویت O(1) + ترتیب"
                ],
                [
                    "TreeSet",
                    "مرتب",
                    "ممنوع",
                    "عملیات O(log n)، range queries"
                ],
                [
                    "HashMap",
                    "بدون ترتیب",
                    "کلید یکتا",
                    "کلید-مقدار O(1)"
                ],
                [
                    "LinkedHashMap",
                    "ترتیب درج/دسترسی",
                    "کلید یکتا",
                    "کش LRU، حفظ ترتیب"
                ],
                [
                    "TreeMap",
                    "مرتب بر اساس کلید",
                    "کلید یکتا",
                    "کلید-مقدار مرتب O(log n)"
                ],
                [
                    "Iterator",
                    "وابسته به مجموعه",
                    "—",
                    "پیمایش و حذف امن"
                ],
                [
                    "Collections",
                    "—",
                    "—",
                    "sort/reverse/max/binarySearch"
                ]
            ]
        },
        "code": {
            "caption": "List، ArrayList، LinkedList و مرتب‌سازی",
            "lang": "java",
            "source": "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.Comparator;\nimport java.util.LinkedList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Java List + Java ArrayList\n        List<String> arrayList = new ArrayList<>();\n        arrayList.add(\"جاوا\");\n        arrayList.add(\"پایتون\");\n        arrayList.add(1, \"سی‌پلاس‌پلاس\");\n        System.out.println(\"ArrayList: \" + arrayList);\n        System.out.println(\"عنصر 0: \" + arrayList.get(0));\n        System.out.println(\"شامل پایتون؟ \" + arrayList.contains(\"پایتون\"));\n        arrayList.set(0, \"Java\");\n        arrayList.remove(\"پایتون\");\n        System.out.println(\"پس از تغییر: \" + arrayList + \" | طول: \" + arrayList.size());\n\n        // Java LinkedList به عنوان List و Deque\n        LinkedList<String> linkedList = new LinkedList<>();\n        linkedList.add(\"وسط1\");\n        linkedList.addFirst(\"اول\");\n        linkedList.addLast(\"آخر\");\n        linkedList.add(1, \"دوم\");\n        System.out.println(\"LinkedList: \" + linkedList);\n        System.out.println(\"اول: \" + linkedList.getFirst() + \" | آخر: \" + linkedList.getLast());\n        linkedList.removeFirst();\n        System.out.println(\"پس از حذف اول: \" + linkedList);\n\n        // Java List Sorting\n        List<Integer> numbers = new ArrayList<>(List.of(42, 7, 19, 3, 25, 11));\n        Collections.sort(numbers);\n        System.out.println(\"صعودی: \" + numbers);\n\n        numbers.sort(Comparator.reverseOrder());\n        System.out.println(\"نزولی: \" + numbers);\n\n        List<String> names = new ArrayList<>(List.of(\"مریم\", \"علی\", \"سارا\", \"رضا\"));\n        names.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(\"مرتب بر اساس طول سپس الفبا: \" + names);\n\n        List<String> sub = arrayList.subList(0, 1);\n        System.out.println(\"subList: \" + sub);\n    }\n}"
        },
        "extra": {
            "caption": "Set، Map، Iterator و الگوریتم‌های Collections",
            "lang": "java",
            "source": "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.HashMap;\nimport java.util.HashSet;\nimport java.util.Iterator;\nimport java.util.LinkedHashMap;\nimport java.util.LinkedHashSet;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.Random;\nimport java.util.Set;\nimport java.util.TreeMap;\nimport java.util.TreeSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        // Java Set: HashSet، LinkedHashSet، TreeSet\n        HashSet<String> hashSet = new HashSet<>(List.of(\"سیب\", \"موز\", \"پرتقال\", \"سیب\"));\n        LinkedHashSet<String> linkedHashSet = new LinkedHashSet<>(List.of(\"سیب\", \"موز\", \"پرتقال\", \"سیب\"));\n        TreeSet<Integer> treeSet = new TreeSet<>(List.of(30, 10, 20, 10, 50));\n\n        System.out.println(\"HashSet (بدون ترتیب): \" + hashSet);\n        System.out.println(\"LinkedHashSet (ترتیب درج): \" + linkedHashSet);\n        System.out.println(\"TreeSet (مرتب): \" + treeSet);\n        System.out.println(\"کمینه/بیشینه: \" + treeSet.first() + \" / \" + treeSet.last());\n        System.out.println(\"بزرگ‌تر یا مساوی 25: \" + treeSet.ceiling(25));\n        System.out.println(\"زیرمجموعه < 30: \" + treeSet.headSet(30));\n\n        // Java Map: HashMap، LinkedHashMap، TreeMap\n        HashMap<String, Integer> hashMap = new HashMap<>();\n        hashMap.put(\"سارا\", 22);\n        hashMap.put(\"علی\", 25);\n        hashMap.put(\"مریم\", 20);\n        hashMap.put(\"علی\", 26);\n        System.out.println(\"HashMap: \" + hashMap);\n        System.out.println(\"سن سارا: \" + hashMap.get(\"سارا\"));\n        System.out.println(\"سن رضا: \" + hashMap.getOrDefault(\"رضا\", 0));\n        System.out.println(\"دارای کلید علی؟ \" + hashMap.containsKey(\"علی\"));\n\n        LinkedHashMap<String, String> linkedHashMap = new LinkedHashMap<>();\n        linkedHashMap.put(\"first\", \"یک\");\n        linkedHashMap.put(\"second\", \"دو\");\n        linkedHashMap.put(\"third\", \"سه\");\n        System.out.println(\"LinkedHashMap (ترتیب درج): \" + linkedHashMap);\n\n        TreeMap<String, Integer> treeMap = new TreeMap<>();\n        treeMap.put(\"مریم\", 20);\n        treeMap.put(\"علی\", 25);\n        treeMap.put(\"سارا\", 22);\n        System.out.println(\"TreeMap (مرتب بر اساس کلید): \" + treeMap);\n        System.out.println(\"اولین کلید: \" + treeMap.firstKey());\n\n        // Java Iterator (حذف امن در حین پیمایش)\n        List<String> tasks = new ArrayList<>(List.of(\"خرید\", \"مطالعه\", \"ورزش\", \"خرید\"));\n        Iterator<String> iterator = tasks.iterator();\n        while (iterator.hasNext()) {\n            String task = iterator.next();\n            if (task.equals(\"خرید\")) {\n                iterator.remove();\n            }\n        }\n        System.out.println(\"پس از حذف با Iterator: \" + tasks);\n\n        // Java Algorithms\n        List<Integer> values = new ArrayList<>(List.of(45, 12, 78, 12, 5, 33));\n        Collections.sort(values);\n        System.out.println(\"مرتب: \" + values);\n        System.out.println(\"بیشینه: \" + Collections.max(values));\n        System.out.println(\"کمینه: \" + Collections.min(values));\n        System.out.println(\"تعداد 12: \" + Collections.frequency(values, 12));\n        System.out.println(\"index 33: \" + Collections.binarySearch(values, 33));\n        Collections.reverse(values);\n        System.out.println(\"معکوس: \" + values);\n        Collections.swap(values, 0, values.size() - 1);\n        System.out.println(\"جابه‌جایی اول و آخر: \" + values);\n        Collections.shuffle(values, new Random(7));\n        System.out.println(\"بعد از shuffle با seed: \" + values);\n\n        List<Integer> readOnly = Collections.unmodifiableList(values);\n        System.out.println(\"لیست فقط‌خواندنی: \" + readOnly);\n\n        Map<String, Integer> scores = new HashMap<>(Map.of(\"ریاضی\", 18, \"فیزیک\", 15));\n        scores.forEach((lesson, score) -> System.out.println(lesson + \" -> \" + score));\n    }\n}"
        },
        "tip": "برای انتخاب ساختار داده اول بپرسید: ترتیب مهم است؟ یکتایی؟ دسترسی با اندیس یا کلید؟ و بعد پیاده‌سازی مناسب را انتخاب کنید.",
        "num": "63",
        "title": "Java Data Structures",
        "group": "Data Structures"
    },
    {
        "id": "java-collections",
        "summary": "رابط Collection پایهٔ مشترک List، Set و Queue است و متدهای اصلی افزودن، حذف، بررسی عضویت و پیمایش را تعریف می‌کند. کلاس کمکی Collections نیز متدهای استاتیک برای مرتب‌سازی و تبدیل به مجموعهٔ فقط‌خواندنی دارد.",
        "points": [
            "متدهای Collection: add، addAll، remove، removeAll، retainAll، contains، containsAll، isEmpty، size، clear، iterator و toArray.",
            "سلسله‌مراتب: List و Set و Queue از Collection ارث می‌برند؛ Map جدا است اما keySet/values/entrySet آن Collection هستند.",
            "کلاس Collections: متدهای استاتیک sort، reverse، shuffle، max، min، frequency، binarySearch، unmodifiableList/Set/Map و synchronizedList را دارد.",
            "نکته: متدهای Collection روی رابط کار می‌کنند؛ کد را تا حد امکان به Collection/List/Set/Map وابسته کنید نه به پیاده‌سازی مشخص تا تغییر آسان‌تر باشد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Collection",
                    "والد List/Set/Queue",
                    "add، remove، contains، iterator"
                ],
                [
                    "List / Set / Queue",
                    "زیررابط‌ها",
                    "رفتار ترتیب و یکتایی متفاوت"
                ],
                [
                    "Map",
                    "جدا از Collection",
                    "keySet/values/entrySet"
                ],
                [
                    "Collections",
                    "متدهای کمکی استاتیک",
                    "sort، reverse، unmodifiable..."
                ]
            ]
        },
        "code": {
            "caption": "کار با رابط Collection و پیمایش آن",
            "source": "import java.util.ArrayList;\nimport java.util.Collection;\nimport java.util.Iterator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        Collection<String> items = new ArrayList<>();\n        items.add(\"Java\");\n        items.add(\"Python\");\n        items.add(\"Go\");\n        System.out.println(\"اندازه: \" + items.size());\n        System.out.println(\"شامل Java؟ \" + items.contains(\"Java\"));\n\n        items.remove(\"Python\");\n        items.addAll(List.of(\"Rust\", \"Kotlin\"));\n        System.out.println(\"اعضا: \" + items);\n\n        Iterator<String> iterator = items.iterator();\n        while (iterator.hasNext()) {\n            String item = iterator.next();\n            if (item.length() > 3) {\n                System.out.println(\"طولانی: \" + item);\n            }\n        }\n        System.out.println(\"خالی است؟ \" + items.isEmpty());\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "مجموعه‌های تغییرناپذیر و متدهای کارخانه‌ای",
            "source": "import java.util.ArrayList;\nimport java.util.Collection;\nimport java.util.List;\nimport java.util.Map;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = List.of(\"الف\", \"ب\", \"ج\");\n        Set<Integer> set = Set.of(1, 2, 3);\n        Map<String, Integer> map = Map.of(\"ریاضی\", 18, \"فیزیک\", 15);\n        System.out.println(list + \" | \" + set + \" | \" + map);\n\n        Collection<String> readOnly = java.util.Collections.unmodifiableCollection(\n                new ArrayList<>(list));\n        System.out.println(\"فقط‌خواندنی: \" + readOnly);\n        try {\n            readOnly.add(\"د\");\n        } catch (UnsupportedOperationException error) {\n            System.out.println(\"تغییر مجاز نیست: \" + error.getClass().getSimpleName());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "کد را روی رابط‌ها بنویسید و از List.of/Set.of/Map.of برای داده‌های ثابت استفاده کنید؛ برای داده‌های قابل تغییر یک کپی جدید بسازید.",
        "num": "64",
        "title": "Java Collections",
        "group": "Data Structures"
    },
    {
        "id": "java-list",
        "summary": "List یک دنبالهٔ مرتب و اندیس‌دار است که عناصر تکراری را مجاز می‌داند. ArrayList و LinkedList دو پیاده‌سازی اصلی آن‌اند و List API غنی‌تری از Collection برای دسترسی بر اساس اندیس و زیرلیست ارائه می‌دهد.",
        "points": [
            "ویژگی‌ها: ترتیب درج حفظ می‌شود، عناصر تکراری مجازند و هر عنصر اندیس صفر-پایه دارد.",
            "متدهای اندیسی: get(index)، set(index, e)، add(index, e)، remove(index)، indexOf، lastIndexOf و subList(from, to).",
            "متدهای مجموعه‌ای: contains، containsAll، removeIf، sort، replaceAll، toArray و iterator.",
            "انتخاب پیاده‌سازی: ArrayList برای دسترسی تصادفی سریع و LinkedList برای درج/حذف مکرر در دو سر (به‌عنوان Deque) مناسب است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "add(index, e)",
                    "درج در اندیس",
                    "عناصر بعدی جابه‌جا می‌شوند"
                ],
                [
                    "get / set",
                    "خواندن/تغییر اندیس",
                    "O(1) در ArrayList"
                ],
                [
                    "indexOf",
                    "یافتن اندیس",
                    "اولین/آخرین ظهور"
                ],
                [
                    "subList",
                    "نمای بخشی از لیست",
                    "وابسته به لیست اصلی"
                ],
                [
                    "sort",
                    "مرتب‌سازی",
                    "با Comparator یا ترتیب طبیعی"
                ]
            ]
        },
        "code": {
            "caption": "عملیات اصلی List با ArrayList",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> languages = new ArrayList<>();\n        languages.add(\"Java\");\n        languages.add(\"Python\");\n        languages.add(\"Go\");\n        languages.add(1, \"C++\");\n        System.out.println(\"لیست: \" + languages);\n        System.out.println(\"اندیس Go: \" + languages.indexOf(\"Go\"));\n        System.out.println(\"عنصر 2: \" + languages.get(2));\n\n        languages.set(2, \"C#\");\n        languages.remove(\"Python\");\n        System.out.println(\"پس از تغییر: \" + languages + \" | اندازه: \" + languages.size());\n        System.out.println(\"شامل Java؟ \" + languages.contains(\"Java\"));\n        System.out.println(\"زیرلیست 0..2: \" + languages.subList(0, 2));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "حذف شرطی و به‌روزرسانی عناصر",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = new ArrayList<>(List.of(12, 7, 20, 3, 15, 8));\n        numbers.removeIf(number -> number % 2 != 0);\n        System.out.println(\"زوج‌ها: \" + numbers);\n\n        numbers.replaceAll(number -> number * 2);\n        System.out.println(\"دو برابر: \" + numbers);\n\n        List<String> names = new ArrayList<>(List.of(\"علی\", \"سارا\", \"مریم\"));\n        names.sort(java.util.Comparator.comparing(String::length).thenComparing(s -> s));\n        System.out.println(\"مرتب‌شده: \" + names);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای دسترسی اندیسی و خواندن زیاد ArrayList را انتخاب کنید و برای تغییرات زیاد در ابتدا/انتهای لیست LinkedList یا ArrayDeque را در نظر بگیرید.",
        "num": "65",
        "title": "Java List",
        "group": "Data Structures"
    },
    {
        "id": "java-arraylist",
        "summary": "ArrayList آرایه‌ای پویا است که با رشد خودکار ظرفیت، ArrayList API کامل List را پیاده می‌کند. دسترسی تصادفی و افزودن در انتها سریع است اما درج یا حذف در میانه به دلیل جابه‌جایی عناصر هزینه دارد.",
        "points": [
            "ساختار: ArrayList یک آرایهٔ پشتیبان با ظرفیت (capacity) دارد؛ وقتی پر شود ظرفیت به‌طور خودکار افزایش می‌یابد (به‌طور معمول حدود ۱٫۵ برابر).",
            "پیچیدگی: get/set در O(1)، add در انتها آمورتایز O(1)، add/remove در میانه O(n)، contains/indexOf خطی O(n).",
            "متدهای ویژه: ensureCapacity، trimToSize، removeIf، replaceAll، toArray و containsAll؛ ArrayList همگام‌سازی‌شده نیست.",
            "تبدیل: Arrays.asList آرایه را به لیست با طول ثابت تبدیل می‌کند؛ new ArrayList<>(Arrays.asList(...)) یک لیست قابل تغییر می‌سازد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "get / set",
                    "O(1)",
                    "دسترسی تصادفی"
                ],
                [
                    "add در انتها",
                    "آمورتایز O(1)",
                    "سریع"
                ],
                [
                    "add / remove در میانه",
                    "O(n)",
                    "جابه‌جایی عناصر"
                ],
                [
                    "contains / indexOf",
                    "O(n)",
                    "جست‌وجوی خطی"
                ],
                [
                    "trimToSize",
                    "کاهش ظرفیت اضافه",
                    "آزادسازی حافظه"
                ]
            ]
        },
        "code": {
            "caption": "افزودن، دسترسی و حذف در ArrayList",
            "source": "import java.util.ArrayList;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        ArrayList<Integer> scores = new ArrayList<>(List.of(18, 14, 20));\n        scores.add(17);\n        scores.add(0, 10);\n        System.out.println(\"نمرات: \" + scores + \" | اندازه: \" + scores.size());\n        System.out.println(\"بیشترین در اندیس 2: \" + scores.get(2));\n        scores.set(1, 19);\n        int removed = scores.remove(0);\n        System.out.println(\"حذف‌شده: \" + removed + \" | باقی: \" + scores);\n        System.out.println(\"شامل 20؟ \" + scores.contains(20));\n        System.out.println(\"اندیس 17: \" + scores.indexOf(17));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "تبدیل آرایه و لیست با هم",
            "source": "import java.util.ArrayList;\nimport java.util.Arrays;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] array = {\"Java\", \"Python\", \"Go\"};\n        List<String> fixed = Arrays.asList(array);\n        System.out.println(\"Arrays.asList: \" + fixed);\n        try {\n            fixed.add(\"Rust\");\n        } catch (UnsupportedOperationException error) {\n            System.out.println(\"لیست با طول ثابت است\");\n        }\n\n        List<String> mutable = new ArrayList<>(fixed);\n        mutable.add(\"Rust\");\n        System.out.println(\"ArrayList: \" + mutable);\n\n        String[] back = mutable.toArray(new String[0]);\n        System.out.println(\"آرایه: \" + Arrays.toString(back));\n    }\n}",
            "lang": "java"
        },
        "tip": "در ArrayList برای حذف یک عدد از متد remove(int index) و برای حذف مقدار از remove(Object) استفاده کنید؛ مراقب تفاوت remove(2) و remove(Integer.valueOf(2)) باشید.",
        "num": "66",
        "title": "Java ArrayList",
        "group": "Data Structures"
    },
    {
        "id": "java-linkedlist",
        "summary": "LinkedList یک فهرست دوپیوندی است که افزودن و حذف در دو سر آن O(1) است و Deque را نیز پیاده‌سازی می‌کند. دسترسی به عنصر با اندیس O(n) است چون باید گره‌ها پیمایش شوند.",
        "points": [
            "ساختار: هر گره مقدار و اشاره‌گر به گرهٔ قبلی و بعدی دارد؛ حافظهٔ بیشتری از ArrayList مصرف می‌کند اما درج/حذف در دو سر سریع است.",
            "پیاده‌سازی List و Deque: می‌توان از متدهای List و هم متدهای صف/پشته مانند addFirst، addLast، removeFirst، removeLast، peek، poll و push استفاده کرد.",
            "پیچیدگی: addFirst/addLast/removeFirst/removeLast/peek در O(1)، get(index) و contains در O(n).",
            "کاربرد: صف (FIFO)، پشته (LIFO)، حلقهٔ چرخشی یا جایی که تغییرات در دو سر زیاد است؛ برای دسترسی تصادفی ArrayList بهتر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "addFirst / addLast",
                    "O(1)",
                    "درج در دو سر"
                ],
                [
                    "removeFirst / removeLast",
                    "O(1)",
                    "حذف از دو سر"
                ],
                [
                    "get(index)",
                    "O(n)",
                    "پیمایش از سر نزدیک‌تر"
                ],
                [
                    "Deque",
                    "پیاده‌سازی‌شده",
                    "صف و پشته"
                ],
                [
                    "ArrayList",
                    "مقایسه",
                    "دسترسی تصادفی بهتر"
                ]
            ]
        },
        "code": {
            "caption": "استفاده از LinkedList به‌عنوان List و Deque",
            "source": "import java.util.LinkedList;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<String> queue = new LinkedList<>();\n        queue.addLast(\"اول\");\n        queue.addLast(\"دوم\");\n        queue.addLast(\"سوم\");\n        System.out.println(\"صف: \" + queue);\n        System.out.println(\"اول صف: \" + queue.getFirst());\n        System.out.println(\"حذف اول: \" + queue.removeFirst());\n        System.out.println(\"باقی: \" + queue);\n\n        LinkedList<String> stack = new LinkedList<>();\n        stack.push(\"زیر\");\n        stack.push(\"رو\");\n        System.out.println(\"پشته: \" + stack);\n        System.out.println(\"برداشتن: \" + stack.pop());\n        System.out.println(\"بعد از pop: \" + stack);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "درج در میانه و پیمایش LinkedList",
            "source": "import java.util.LinkedList;\nimport java.util.ListIterator;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedList<Integer> numbers = new LinkedList<>();\n        numbers.add(10);\n        numbers.add(30);\n        numbers.add(1, 20);\n        numbers.addFirst(5);\n        numbers.addLast(40);\n        System.out.println(numbers);\n        System.out.println(\"اندیس 2: \" + numbers.get(2));\n        System.out.println(\"آخرین: \" + numbers.getLast());\n\n        ListIterator<Integer> iterator = numbers.listIterator();\n        int sum = 0;\n        while (iterator.hasNext()) {\n            sum += iterator.next();\n        }\n        System.out.println(\"جمع: \" + sum);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای صف/پشته در کد جدید ArrayDeque معمولاً سریع‌تر و کم‌حافظه‌تر از LinkedList است؛ LinkedList را وقتی انتخاب کنید که API کامل List و Deque را با هم می‌خواهید.",
        "num": "67",
        "title": "Java LinkedList",
        "group": "Data Structures"
    },
    {
        "id": "java-list-sorting",
        "summary": "مرتب‌سازی لیست در جاوا با Collections.sort یا متد List.sort انجام می‌شود. Comparator امکان تعریف ترتیب دلخواه بر اساس یک یا چند کلید و ترتیب صعودی/نزولی را فراهم می‌کند.",
        "points": [
            "ترتیب طبیعی: Collections.sort(list) یا list.sort(null) عناصر Comparable را صعودی مرتب می‌کند؛ برای رشته‌ها و اعداد ترتیب طبیعی الفبا/عددی است.",
            "Comparator: list.sort(Comparator.reverseOrder()) نزولی می‌کند؛ Comparator.comparing(keyExtractor) بر اساس کلید و thenComparing برای چند سطح عمل می‌کند.",
            "پایداری و تغییرپذیری: sort درجا و پایدار (Stable) است؛ عناصر مساوی ترتیب نسبی خود را حفظ می‌کنند. List.of تغییرناپذیر است، پس ابتدا آن را در ArrayList کپی کنید.",
            "آرایه‌ها: Arrays.sort(array) و Arrays.parallelSort(array) برای آرایه‌ها استفاده می‌شوند؛ Stream.sorted نسخهٔ برگشتی جدید می‌سازد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "Collections.sort",
                    "مرتب‌سازی لیست",
                    "درجا و پایدار"
                ],
                [
                    "List.sort",
                    "نسخهٔ متد روی List",
                    "list.sort(comparator)"
                ],
                [
                    "reverseOrder",
                    "نزولی",
                    "Comparator.reverseOrder()"
                ],
                [
                    "comparing / thenComparing",
                    "کلید و چند سطح",
                    "Comparator.comparing(...)"
                ],
                [
                    "Arrays.sort",
                    "آرایه‌ها",
                    "برای آرایه‌های اولیه"
                ]
            ]
        },
        "code": {
            "caption": "مرتب‌سازی لیست با Comparator",
            "source": "import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> numbers = new ArrayList<>(List.of(42, 7, 19, 3, 25, 11));\n        numbers.sort(null);\n        System.out.println(\"صعودی: \" + numbers);\n        numbers.sort(Comparator.reverseOrder());\n        System.out.println(\"نزولی: \" + numbers);\n\n        List<String> names = new ArrayList<>(List.of(\"مریم\", \"علی\", \"سارا\", \"رضا\", \"پارسا\"));\n        names.sort(Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder()));\n        System.out.println(\"طول سپس الفبا: \" + names);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "مرتب‌سازی اشیاء با کلید و ترتیب معکوس",
            "source": "import java.util.ArrayList;\nimport java.util.Comparator;\nimport java.util.List;\n\npublic class Main {\n    record Student(String name, double grade) {}\n\n    public static void main(String[] args) {\n        List<Student> students = new ArrayList<>(List.of(\n                new Student(\"علی\", 18.5),\n                new Student(\"سارا\", 19.25),\n                new Student(\"مریم\", 18.5),\n                new Student(\"رضا\", 16.0)));\n\n        Comparator<Student> byGradeDescThenName =\n                Comparator.comparingDouble(Student::grade).reversed()\n                        .thenComparing(Student::name);\n        students.sort(byGradeDescThenName);\n        students.forEach(student -> System.out.println(\n                student.name() + \" -> \" + student.grade()));\n    }\n}",
            "lang": "java"
        },
        "tip": "از Comparator.comparing با Method Reference استفاده کنید تا کد مرتب‌سازی خوانا بماند و برای ترتیب نزولی reversed() را بعد از کلید مرتب‌سازی قرار دهید.",
        "num": "68",
        "title": "Java List Sorting",
        "group": "Data Structures"
    },
    {
        "id": "java-set",
        "summary": "Set مجموعه‌ای از عناصر یکتاست و عنصر تکراری را نمی‌پذیرد. این رابط برای حذف تکراری‌ها، بررسی سریع عضویت و عملیات مجموعه‌ای مثل اجتماع، اشتراک و تفاضل استفاده می‌شود.",
        "points": [
            "یکتایی: add(element) اگر عنصر جدید باشد true و اگر از قبل وجود داشته باشد false برمی‌گرداند و مجموعه تغییر نمی‌کند.",
            "عملیات مجموعه‌ای: addAll (اجتماع)، retainAll (اشتراک)، removeAll (تفاضل) و containsAll (زیرمجموعه) روی Setها قابل استفاده‌اند.",
            "ترتیب و پیاده‌سازی: HashSet بدون ترتیب، LinkedHashSet با ترتیب درج و TreeSet با ترتیب مرتب؛ Set تغییرناپذیر با Set.of ساخته می‌شود.",
            "نکته: برای اشیای سفارشی، درستی Set به in پیاده‌سازی سازگار equals و hashCode بستگی دارد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "add",
                    "افزودن در صورت جدید بودن",
                    "false یعنی تکراری"
                ],
                [
                    "contains",
                    "بررسی عضویت",
                    "میانگین O(1) در HashSet"
                ],
                [
                    "addAll / retainAll / removeAll",
                    "اجتماع/اشتراک/تفاضل",
                    "Set Operations"
                ],
                [
                    "Set.of",
                    "مجموعهٔ تغییرناپذیر",
                    "بدون عنصر تکراری"
                ],
                [
                    "HashSet / TreeSet / LinkedHashSet",
                    "پیاده‌سازی‌ها",
                    "بدون ترتیب / مرتب / ترتیب درج"
                ]
            ]
        },
        "code": {
            "caption": "عملیات پایهٔ Set و حذف تکراری",
            "source": "import java.util.LinkedHashSet;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<String> fruits = new LinkedHashSet<>();\n        System.out.println(\"افزودن سیب: \" + fruits.add(\"سیب\"));\n        System.out.println(\"افزودن موز: \" + fruits.add(\"موز\"));\n        System.out.println(\"افزودن دوبارهٔ سیب: \" + fruits.add(\"سیب\"));\n        System.out.println(\"مجموعه: \" + fruits);\n        System.out.println(\"شامل موز؟ \" + fruits.contains(\"موز\"));\n\n        List<String> duplicates = List.of(\"a\", \"b\", \"a\", \"c\", \"b\");\n        Set<String> unique = new LinkedHashSet<>(duplicates);\n        System.out.println(\"یکتا: \" + unique);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "اجتماع، اشتراک و تفاضل دو Set",
            "source": "import java.util.HashSet;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        Set<Integer> first = new HashSet<>(Set.of(1, 2, 3, 4));\n        Set<Integer> second = new HashSet<>(Set.of(3, 4, 5, 6));\n\n        Set<Integer> union = new HashSet<>(first);\n        union.addAll(second);\n        Set<Integer> intersection = new HashSet<>(first);\n        intersection.retainAll(second);\n        Set<Integer> difference = new HashSet<>(first);\n        difference.removeAll(second);\n\n        System.out.println(\"اجتماع: \" + union);\n        System.out.println(\"اشتراک: \" + intersection);\n        System.out.println(\"تفاضل: \" + difference);\n    }\n}",
            "lang": "java"
        },
        "tip": "Set را برای حذف تکراری‌ها و بررسی عضویت انتخاب کنید؛ اگر ترتیب درج یا ترتیب مرتب مهم است به‌جای HashSet از LinkedHashSet یا TreeSet استفاده کنید.",
        "num": "69",
        "title": "Java Set",
        "group": "Data Structures"
    },
    {
        "id": "java-hashset",
        "summary": "HashSet پیاده‌سازی Set با جدول هش است که افزودن، حذف و بررسی عضویت را به‌طور میانگین در O(1) انجام می‌دهد. این کلاس هیچ ترتیبی را تضمین نمی‌کند و یک عنصر null را می‌پذیرد.",
        "points": [
            "مکانیزم: بر اساس hashCode در سبد (bucket) ذخیره می‌شود و در صورت برخورد با equals مقایسه می‌کند؛ بنابراین دو شیء برابر باید hashCode یکسان داشته باشند.",
            "کارایی: add/contains/remove میانگین O(1) و بدترین حالت O(n) است؛ ظرفیت اولیه و load factor بر کارایی اثر دارند.",
            "ویژگی‌ها: ترتیب تضمین‌شده ندارد، یک null می‌پذیرد و همگام‌سازی‌شده نیست؛ برای ترتیب درج LinkedHashSet و برای ترتیب مرتب TreeSet را انتخاب کنید.",
            "نکته: کلیدهای تغییرپذیر (Mutable) را بعد از افزودن تغییر ندهید چون hashCode تغییر می‌کند و مجموعه دیگر عنصر را پیدا نمی‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "ساختار",
                    "جدول هش",
                    "برخورد با equals حل می‌شود"
                ],
                [
                    "add / contains / remove",
                    "میانگین O(1)",
                    "بدترین حالت O(n)"
                ],
                [
                    "ترتیب",
                    "بدون تضمین",
                    "برای ترتیب LinkedHashSet"
                ],
                [
                    "null",
                    "یک عنصر",
                    "مجاز است"
                ],
                [
                    "equals / hashCode",
                    "باید سازگار باشند",
                    "برای کلاس‌های سفارشی"
                ]
            ]
        },
        "code": {
            "caption": "حذف تکراری‌ها و بررسی عضویت با HashSet",
            "source": "import java.util.HashSet;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashSet<String> set = new HashSet<>(List.of(\"Java\", \"Python\", \"Go\", \"Java\"));\n        System.out.println(\"مجموعه: \" + set);\n        System.out.println(\"اندازه: \" + set.size());\n        System.out.println(\"شامل Go؟ \" + set.contains(\"Go\"));\n        System.out.println(\"حذف Python: \" + set.remove(\"Python\"));\n        System.out.println(\"حذف دوباره: \" + set.remove(\"Python\"));\n        set.add(null);\n        System.out.println(\"بعد از تغییر: \" + set);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "کلاس سفارشی با equals و hashCode",
            "source": "import java.util.HashSet;\nimport java.util.Objects;\nimport java.util.Set;\n\npublic class Main {\n    static final class User {\n        final int id;\n        final String name;\n\n        User(int id, String name) {\n            this.id = id;\n            this.name = name;\n        }\n\n        @Override\n        public boolean equals(Object other) {\n            if (this == other) return true;\n            if (!(other instanceof User user)) return false;\n            return id == user.id && Objects.equals(name, user.name);\n        }\n\n        @Override\n        public int hashCode() {\n            return Objects.hash(id, name);\n        }\n    }\n\n    public static void main(String[] args) {\n        Set<User> users = new HashSet<>();\n        System.out.println(users.add(new User(1, \"علی\")));\n        System.out.println(users.add(new User(1, \"علی\")));\n        System.out.println(users.add(new User(2, \"سارا\")));\n        System.out.println(\"تعداد کاربران: \" + users.size());\n    }\n}",
            "lang": "java"
        },
        "tip": "برای کلاس‌های سفارشی که در HashSet/HashMap قرار می‌گیرند همیشه equals و hashCode را با هم و بر اساس همان فیلدها پیاده کنید.",
        "num": "70",
        "title": "Java HashSet",
        "group": "Data Structures"
    },
    {
        "id": "java-treeset",
        "summary": "TreeSet پیاده‌سازی Set بر پایهٔ درخت قرمز-سیاه است که عناصر را بر اساس ترتیب طبیعی (Comparable) یا Comparator نگه می‌دارد. عملیات اصلی آن O(log n) است و متدهای ناوبری مانند first، last، headSet و ceiling را دارد.",
        "points": [
            "ترتیب: عناصر به‌صورت مرتب نگهداری می‌شوند؛ یا کلاس باید Comparable باشد یا در سازنده Comparator بدهید وگرنه ClassCastException رخ می‌دهد.",
            "پیچیدگی: add/remove/contains در O(log n) و پیمایش مرتب O(n) است؛ از HashSet برای عضویت سریع‌تر استفاده کنید.",
            "متدهای NavigableSet: first، last، lower، floor، ceiling، higher، headSet، tailSet، subSet و descendingSet.",
            "محدودیت: null را نمی‌پذیرد (NullPointerException) و برای عناصر سفارشی مقایسهٔ سازگار با equals ضروری است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "first / last",
                    "کمینه/بیشینه",
                    "O(log n)"
                ],
                [
                    "ceiling / floor",
                    "نزدیک‌ترین بزرگ‌تر/کوچک‌تر یا مساوی",
                    "بازگشت null در صورت نبود"
                ],
                [
                    "headSet / tailSet / subSet",
                    "بازه‌ها",
                    "نمای وابسته به مجموعه"
                ],
                [
                    "null",
                    "پذیرفته نمی‌شود",
                    "NullPointerException"
                ],
                [
                    "Comparator",
                    "ترتیب سفارشی",
                    "new TreeSet<>(comparator)"
                ]
            ]
        },
        "code": {
            "caption": "مرتب‌سازی خودکار و متدهای ناوبری TreeSet",
            "source": "import java.util.TreeSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<Integer> numbers = new TreeSet<>();\n        for (int n : new int[]{30, 10, 20, 10, 50}) {\n            numbers.add(n);\n        }\n        System.out.println(\"TreeSet: \" + numbers);\n        System.out.println(\"کمینه: \" + numbers.first() + \" | بیشینه: \" + numbers.last());\n        System.out.println(\"floor(25): \" + numbers.floor(25));\n        System.out.println(\"ceiling(25): \" + numbers.ceiling(25));\n        System.out.println(\"کمتر از 30: \" + numbers.headSet(30));\n        System.out.println(\"از 20 به بعد: \" + numbers.tailSet(20));\n        System.out.println(\"بازهٔ [10, 30): \" + numbers.subSet(10, 30));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "TreeSet با Comparator نزولی",
            "source": "import java.util.Comparator;\nimport java.util.List;\nimport java.util.TreeSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeSet<String> names = new TreeSet<>(Comparator.reverseOrder());\n        names.addAll(List.of(\"سارا\", \"علی\", \"مریم\", \"رضا\"));\n        System.out.println(\"نزولی: \" + names);\n        System.out.println(\"اول: \" + names.first() + \" | آخر: \" + names.last());\n\n        TreeSet<Integer> scores = new TreeSet<>(List.of(85, 92, 70, 100));\n        System.out.println(\"نمرات مرتب: \" + scores);\n        System.out.println(\"شمارش >= 85: \" + scores.tailSet(85).size());\n    }\n}",
            "lang": "java"
        },
        "tip": "TreeSet را وقتی انتخاب کنید که پیمایش مرتب و پرس‌وجوهای بازه‌ای لازم است؛ در غیر این صورت HashSet سریع‌تر است و LinkedHashSet ترتیب درج را با هزینهٔ کمتر حفظ می‌کند.",
        "num": "71",
        "title": "Java TreeSet",
        "group": "Data Structures"
    },
    {
        "id": "java-linkedhashset",
        "summary": "LinkedHashSet نسخه‌ای از HashSet است که ترتیب درج عناصر را با یک لیست پیوندی داخلی حفظ می‌کند. عملیات آن به‌طور میانگین O(1) است و ترکیبی از یکتایی و پیش‌بینی‌پذیری ترتیب را می‌دهد.",
        "points": [
            "ترتیب: عناصر به همان ترتیبی که اضافه شده‌اند پیمایش می‌شوند؛ درج دوبارهٔ یک عنصر موجود ترتیب آن را تغییر نمی‌دهد.",
            "کارایی: add/contains/remove میانگین O(1) است و حافظهٔ کمی بیشتری از HashSet برای نگهداری لیست پیوندی مصرف می‌کند.",
            "کاربرد: حذف تکراری‌ها با حفظ ترتیب اولین ظهور، ساخت مجموعهٔ یکتا از ورودی کاربر و نتیجهٔ پیش‌بینی‌پذیر در تست‌ها.",
            "سازنده‌ها: می‌توان از یک Collection دیگر (مثل List) برای حذف تکراری‌ها با حفظ ترتیب استفاده کرد."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "ترتیب",
                    "ترتیب درج",
                    "برخلاف HashSet"
                ],
                [
                    "عملکرد",
                    "میانگین O(1)",
                    "کمی حافظهٔ بیشتر"
                ],
                [
                    "add تکراری",
                    "false و بدون تغییر ترتیب",
                    "یکتایی"
                ],
                [
                    "کاربرد",
                    "حذف تکراری با حفظ ترتیب",
                    "new LinkedHashSet<>(list)"
                ]
            ]
        },
        "code": {
            "caption": "حفظ ترتیب درج هنگام حذف تکراری‌ها",
            "source": "import java.util.ArrayList;\nimport java.util.LinkedHashSet;\nimport java.util.List;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> input = List.of(\"Java\", \"Python\", \"Java\", \"Go\", \"Python\", \"Rust\");\n        Set<String> unique = new LinkedHashSet<>(input);\n        System.out.println(\"ورودی: \" + input);\n        System.out.println(\"یکتای مرتب: \" + unique);\n        System.out.println(\"چیدمان مجدد: \" + new ArrayList<>(unique));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "مقایسهٔ ترتیب HashSet و LinkedHashSet",
            "source": "import java.util.HashSet;\nimport java.util.LinkedHashSet;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> values = List.of(50, 10, 40, 20, 30, 10);\n        System.out.println(\"HashSet: \" + new HashSet<>(values));\n        System.out.println(\"LinkedHashSet: \" + new LinkedHashSet<>(values));\n\n        LinkedHashSet<String> seen = new LinkedHashSet<>();\n        for (String word : new String[]{\"b\", \"a\", \"b\", \"c\"}) {\n            boolean added = seen.add(word);\n            System.out.println(word + \" اضافه شد؟ \" + added);\n        }\n        System.out.println(\"نتیجه: \" + seen);\n    }\n}",
            "lang": "java"
        },
        "tip": "اگر ترتیب نمایش برای کاربر یا تست مهم است LinkedHashSet انتخاب بهتری از HashSet است؛ اگر ترتیب مرتب می‌خواهید TreeSet را انتخاب کنید.",
        "num": "72",
        "title": "Java LinkedHashSet",
        "group": "Data Structures"
    },
    {
        "id": "java-map",
        "summary": "Map ساختاری کلید-مقدار است که کلیدها در آن یکتا هستند و هر کلید به یک مقدار نگاشت می‌شود. Map از Collection ارث نمی‌برد اما نماهای keySet، values و entrySet آن را ارائه می‌دهد.",
        "points": [
            "متدهای اصلی: put، get، getOrDefault، putIfAbsent، remove، containsKey، containsValue، size و clear.",
            "متدهای جدید: compute، computeIfPresent، computeIfAbsent و merge برای به‌روزرسانی اتمی مقدار بر اساس کلید.",
            "نماها: keySet() مجموعهٔ کلیدها، values() مجموعهٔ مقادیر و entrySet() مجموعهٔ زوج‌های کلید-مقدار را برمی‌گرداند؛ تغییر در نما روی Map اثر می‌گذارد.",
            "پیاده‌سازی‌ها: HashMap بدون ترتیب، LinkedHashMap با ترتیب درج/دسترسی و TreeMap مرتب بر اساس کلید؛ Map.of و Map.entry برای نقشه‌های کوچک ثابت مناسب‌اند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "put / get",
                    "ذخیره و خواندن",
                    "get در صورت نبود null می‌دهد"
                ],
                [
                    "getOrDefault",
                    "مقدار پیش‌فرض",
                    "جلوگیری از null"
                ],
                [
                    "putIfAbsent",
                    "افزودن فقط اگر نبود",
                    "مقدار موجود را تغییر نمی‌دهد"
                ],
                [
                    "merge / compute",
                    "به‌روزرسانی بر اساس کلید",
                    "شمارش و جمع"
                ],
                [
                    "entrySet",
                    "زوج‌های کلید-مقدار",
                    "پیمایش کامل"
                ]
            ]
        },
        "code": {
            "caption": "ذخیره و به‌روزرسانی کلید-مقدار در Map",
            "source": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> scores = new HashMap<>();\n        scores.put(\"ریاضی\", 18);\n        scores.put(\"فیزیک\", 15);\n        System.out.println(\"نمرهٔ ریاضی: \" + scores.get(\"ریاضی\"));\n        System.out.println(\"نمرهٔ شیمی: \" + scores.getOrDefault(\"شیمی\", 0));\n        scores.putIfAbsent(\"فیزیک\", 20);\n        scores.put(\"شیمی\", 17);\n        scores.merge(\"ریاضی\", 1, Integer::sum);\n        System.out.println(\"نقشه: \" + scores);\n        System.out.println(\"کلیدها: \" + scores.keySet());\n        System.out.println(\"مقادیر: \" + scores.values());\n        System.out.println(\"شامل فیزیک؟ \" + scores.containsKey(\"فیزیک\"));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "پیمایش Map با entrySet و forEach",
            "source": "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> ages = new LinkedHashMap<>();\n        ages.put(\"سارا\", 24);\n        ages.put(\"علی\", 30);\n        ages.put(\"مریم\", 21);\n\n        for (Map.Entry<String, Integer> entry : ages.entrySet()) {\n            System.out.println(entry.getKey() + \" -> \" + entry.getValue());\n        }\n        ages.forEach((name, age) -> System.out.println(name + \": \" + age));\n        System.out.println(\"حذف علی: \" + ages.remove(\"علی\"));\n        System.out.println(\"باقی: \" + ages);\n    }\n}",
            "lang": "java"
        },
        "tip": "وقتی هم کلید و هم مقدار را نیاز دارید entrySet را پیمایش کنید نه keySet + get؛ برای شمارش از merge و برای مقدار پیش‌فرض از getOrDefault استفاده کنید.",
        "num": "73",
        "title": "Java Map",
        "group": "Data Structures"
    },
    {
        "id": "java-hashmap",
        "summary": "HashMap پیاده‌سازی Map با جدول هش است که دسترسی به کلیدها را به‌طور میانگین در O(1) فراهم می‌کند. این کلاس ترتیب مشخصی ندارد، یک کلید null و چند مقدار null را می‌پذیرد و برای کلیدهای سفارشی به equals/hashCode درست نیاز دارد.",
        "points": [
            "ساختار: آرایه‌ای از سبدها (bucket) که با hashCode کلید انتخاب می‌شوند؛ در برخورد، کلیدها با equals مقایسه می‌شوند.",
            "پیچیدگی: put/get/remove/containsKey میانگین O(1) و بدترین حالت O(n) (در صورت هش ضعیف یا برخورد زیاد) است؛ از Java 8 در برخوردهای زیاد ساختار درخت هم استفاده می‌شود.",
            "null و ترتیب: یک کلید null مجاز است و ترتیب پیمایش تضمین‌شده نیست؛ برای ترتیب درج LinkedHashMap و برای ترتیب کلید TreeMap را انتخاب کنید.",
            "ویژگی‌ها: همگام‌سازی‌شده نیست، ظرفیت اولیه و load factor قابل تنظیم است و تغییر کلید پس از افزودن آن را غیرقابل‌یابی می‌کند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "put / get",
                    "میانگین O(1)",
                    "بر اساس hashCode/equals"
                ],
                [
                    "کلید null",
                    "یک مورد مجاز",
                    "get(null) امکان‌پذیر است"
                ],
                [
                    "ترتیب",
                    "بدون تضمین",
                    "LinkedHashMap / TreeMap"
                ],
                [
                    "برخورد",
                    "equals + hashCode",
                    "پیاده‌سازی درست برای کلید سفارشی"
                ],
                [
                    "load factor",
                    "پیش‌فرض 0.75",
                    "تنظیم برای حجم مشخص"
                ]
            ]
        },
        "code": {
            "caption": "شمارش فراوانی با HashMap",
            "source": "import java.util.HashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] words = {\"جاوا\", \"پایتون\", \"جاوا\", \"گو\", \"جاوا\", \"پایتون\"};\n        Map<String, Integer> counts = new HashMap<>();\n        for (String word : words) {\n            counts.put(word, counts.getOrDefault(word, 0) + 1);\n        }\n        System.out.println(\"شمارش: \" + counts);\n        System.out.println(\"تعداد جاوا: \" + counts.get(\"جاوا\"));\n        System.out.println(\"حذف گو: \" + counts.remove(\"گو\"));\n        System.out.println(\"حاضر است؟ \" + counts.containsKey(\"پایتون\"));\n        System.out.println(\"اندازه: \" + counts.size());\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "استفاده از merge و computeIfAbsent در HashMap",
            "source": "import java.util.ArrayList;\nimport java.util.HashMap;\nimport java.util.List;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, List<String>> groups = new HashMap<>();\n        groups.computeIfAbsent(\"فنی\", key -> new ArrayList<>()).add(\"سارا\");\n        groups.computeIfAbsent(\"فروش\", key -> new ArrayList<>()).add(\"علی\");\n        groups.computeIfAbsent(\"فنی\", key -> new ArrayList<>()).add(\"مریم\");\n        System.out.println(groups);\n\n        Map<Character, Integer> freq = new HashMap<>();\n        for (char c : \"banana\".toCharArray()) {\n            freq.merge(c, 1, Integer::sum);\n        }\n        System.out.println(\"فراوانی banana: \" + freq);\n    }\n}",
            "lang": "java"
        },
        "tip": "برای کلیدهای سفارشی در HashMap حتماً equals و hashCode را بر اساس فیلدهای تغییرناپذیر پیاده کنید و از تغییر کلید پس از افزودن به Map بپرهیزید.",
        "num": "74",
        "title": "Java HashMap",
        "group": "Data Structures"
    },
    {
        "id": "java-treemap",
        "summary": "TreeMap پیاده‌سازی Map بر پایهٔ درخت قرمز-سیاه است که کلیدها را مرتب نگه می‌دارد. این کلاس NavigableMap را پیاده می‌کند و عملیات اصلی و پرس‌وجوهای بازه‌ای را در O(log n) انجام می‌دهد.",
        "points": [
            "ترتیب: کلیدها طبق ترتیب طبیعی (Comparable) یا Comparator داده‌شده مرتب می‌شوند؛ null به‌عنوان کلید مجاز نیست.",
            "متدهای ناوبری: firstKey، lastKey، lowerKey، floorKey، ceilingKey، higherKey، headMap، tailMap و subMap.",
            "پیچیدگی: put/get/remove/containsKey در O(log n) است؛ پیمایش مرتب O(n) است و برای داده‌های حجیم با کلیدهای مرتب گزینهٔ مناسبی است.",
            "کاربرد: گزارش‌های مرتب بر اساس کلید، جست‌وجوی نزدیک‌ترین کلید (ceiling/floor) و بازه‌های زمانی یا عددی."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "firstKey / lastKey",
                    "کمینه/بیشینه کلید",
                    "O(log n)"
                ],
                [
                    "ceilingKey / floorKey",
                    "نزدیک‌ترین کلید بزرگ‌تر/کوچک‌تر",
                    "null در صورت نبود"
                ],
                [
                    "headMap / tailMap / subMap",
                    "نمای بازه",
                    "وابسته به نقشه"
                ],
                [
                    "null",
                    "به‌عنوان کلید ممنوع",
                    "NullPointerException"
                ],
                [
                    "Comparator",
                    "ترتیب سفارشی کلیدها",
                    "new TreeMap<>(comparator)"
                ]
            ]
        },
        "code": {
            "caption": "مرتب‌سازی کلیدها و پرس‌وجوی بازه در TreeMap",
            "source": "import java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<Integer, String> students = new TreeMap<>();\n        students.put(103, \"سارا\");\n        students.put(101, \"علی\");\n        students.put(105, \"مریم\");\n        students.put(102, \"رضا\");\n        System.out.println(\"TreeMap: \" + students);\n        System.out.println(\"اولین: \" + students.firstKey() + \" | آخرین: \" + students.lastKey());\n        System.out.println(\"ceiling(104): \" + students.ceilingKey(104));\n        System.out.println(\"floor(104): \" + students.floorKey(104));\n        System.out.println(\"کمتر از 103: \" + students.headMap(103));\n        System.out.println(\"از 103 به بعد: \" + students.tailMap(103));\n        System.out.println(\"بازهٔ [101, 103): \" + students.subMap(101, 103));\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "TreeMap نزولی و شمارش مرتب کلمات",
            "source": "import java.util.Comparator;\nimport java.util.Map;\nimport java.util.TreeMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        TreeMap<String, Integer> scores = new TreeMap<>(Comparator.reverseOrder());\n        scores.put(\"مریم\", 20);\n        scores.put(\"علی\", 18);\n        scores.put(\"سارا\", 19);\n        System.out.println(\"نزولی بر اساس نام: \" + scores);\n\n        String[] words = {\"go\", \"java\", \"go\", \"rust\", \"java\", \"go\"};\n        TreeMap<String, Integer> counts = new TreeMap<>();\n        for (String word : words) {\n            counts.merge(word, 1, Integer::sum);\n        }\n        for (Map.Entry<String, Integer> entry : counts.entrySet()) {\n            System.out.println(entry.getKey() + \" -> \" + entry.getValue());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "TreeMap را وقتی انتخاب کنید که کلیدها باید مرتب بمانند یا بازه‌ای از کلیدها را می‌خواهید؛ برای دسترسی سریع‌تر بدون ترتیب HashMap سبک‌تر است.",
        "num": "75",
        "title": "Java TreeMap",
        "group": "Data Structures"
    },
    {
        "id": "java-linkedhashmap",
        "summary": "LinkedHashMap از HashMap ارث می‌برد و ترتیب درج یا ترتیب دسترسی اخیر را حفظ می‌کند. به همین دلیل برای کش سادهٔ LRU و گزارش‌های با ترتیب پایدار بسیار مناسب است.",
        "points": [
            "ترتیب: به‌طور پیش‌فرض ترتیب درج (Insertion Order) را حفظ می‌کند؛ در ساخت با accessOrder=true ترتیب بر اساس آخرین دسترسی (Access Order) خواهد بود.",
            "پیچیدگی: put/get/remove میانگین O(1) است و پیمایش به ترتیب نگهداری‌شده O(n).",
            "کش LRU: با Override متد protected boolean removeEldestEntry(Map.Entry<K,V> eldest) و برگرداندن true وقتی size از ظرفیت بیشتر شد، قدیمی‌ترین ورودی حذف می‌شود.",
            "نکته: get روی عنصر موجود در حالت accessOrder ترتیب آن را تغییر می‌دهد؛ اگر نیاز به ترتیب درج پایدار دارید این گزینه را فعال نکنید."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "ترتیب درج",
                    "پیش‌فرض",
                    "حفظ ترتیب put"
                ],
                [
                    "accessOrder=true",
                    "ترتیب دسترسی",
                    "مناسب LRU"
                ],
                [
                    "removeEldestEntry",
                    "حذف قدیمی‌ترین",
                    "پیاده‌سازی کش"
                ],
                [
                    "عملکرد",
                    "میانگین O(1)",
                    "کمی حافظهٔ بیشتر از HashMap"
                ]
            ]
        },
        "code": {
            "caption": "حفظ ترتیب درج با LinkedHashMap",
            "source": "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    public static void main(String[] args) {\n        LinkedHashMap<String, Integer> ages = new LinkedHashMap<>();\n        ages.put(\"سارا\", 24);\n        ages.put(\"علی\", 30);\n        ages.put(\"مریم\", 21);\n        ages.put(\"سارا\", 25);\n        System.out.println(\"LinkedHashMap: \" + ages);\n        for (Map.Entry<String, Integer> entry : ages.entrySet()) {\n            System.out.println(entry.getKey() + \": \" + entry.getValue());\n        }\n        System.out.println(\"حذف علی: \" + ages.remove(\"علی\"));\n        System.out.println(\"باقی: \" + ages);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "کش سادهٔ LRU با LinkedHashMap",
            "source": "import java.util.LinkedHashMap;\nimport java.util.Map;\n\npublic class Main {\n    static class LruCache<K, V> extends LinkedHashMap<K, V> {\n        private final int capacity;\n\n        LruCache(int capacity) {\n            super(capacity, 0.75f, true);\n            this.capacity = capacity;\n        }\n\n        @Override\n        protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {\n            return size() > capacity;\n        }\n    }\n\n    public static void main(String[] args) {\n        LruCache<String, Integer> cache = new LruCache<>(2);\n        cache.put(\"a\", 1);\n        cache.put(\"b\", 2);\n        System.out.println(\"get a: \" + cache.get(\"a\"));\n        cache.put(\"c\", 3);\n        System.out.println(\"کش: \" + cache);\n        System.out.println(\"شامل b؟ \" + cache.containsKey(\"b\"));\n    }\n}",
            "lang": "java"
        },
        "tip": "اگر ترتیب نمایش مهم است LinkedHashMap را جایگزین HashMap کنید؛ برای کش LRU حالت accessOrder را true کنید و removeEldestEntry را با دقت پیاده کنید.",
        "num": "76",
        "title": "Java LinkedHashMap",
        "group": "Data Structures"
    },
    {
        "id": "java-iterator",
        "summary": "Iterator ابزار استاندارد پیمایش مجموعه‌ها به‌صورت امن است. این درس متدهای hasNext، next و remove، خطای ConcurrentModificationException، ListIterator و متد removeIf را آموزش می‌دهد.",
        "points": [
            "متدهای Iterator: hasNext() بررسی وجود عنصر بعدی، next() برگرداندن آن و remove() حذف آخرین عنصر برگشتی از مجموعه.",
            "حذف امن: حذف عنصر در حین for-each باعث ConcurrentModificationException می‌شود؛ هنگام نیاز به حذف از iterator.remove() یا collection.removeIf استفاده کنید.",
            "ListIterator: فقط برای Listها موجود است و امکان پیمایش دوطرفه (previous/hasPrevious)، افزودن (add) و تغییر (set) را فراهم می‌کند.",
            "نکته: Iterator روی Map با entrySet().iterator() یا keySet().iterator() به دست می‌آید؛ برای پیمایش ساده for-each خواناتر است."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "hasNext / next",
                    "پیمایش",
                    "روش استاندارد"
                ],
                [
                    "remove",
                    "حذف امن",
                    "بعد از next"
                ],
                [
                    "ConcurrentModificationException",
                    "تغییر مجموعه حین for-each",
                    "با Iterator رفع می‌شود"
                ],
                [
                    "ListIterator",
                    "دوطرفه + add/set",
                    "مخصوص List"
                ],
                [
                    "removeIf",
                    "حذف شرطی کوتاه",
                    "روش مدرن"
                ]
            ]
        },
        "code": {
            "caption": "حذف امن عناصر با Iterator",
            "source": "import java.util.ArrayList;\nimport java.util.Iterator;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> tasks = new ArrayList<>(List.of(\"خرید\", \"مطالعه\", \"ورزش\", \"خرید\", \"کار\"));\n        Iterator<String> iterator = tasks.iterator();\n        while (iterator.hasNext()) {\n            String task = iterator.next();\n            if (task.equals(\"خرید\")) {\n                iterator.remove();\n            }\n        }\n        System.out.println(\"بعد از حذف: \" + tasks);\n        System.out.println(\"اندازه: \" + tasks.size());\n\n        tasks.removeIf(task -> task.length() > 4);\n        System.out.println(\"بعد از removeIf: \" + tasks);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "پیمایش دوطرفه با ListIterator",
            "source": "import java.util.ArrayList;\nimport java.util.List;\nimport java.util.ListIterator;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> names = new ArrayList<>(List.of(\"علی\", \"سارا\", \"مریم\"));\n        ListIterator<String> iterator = names.listIterator();\n        while (iterator.hasNext()) {\n            int index = iterator.nextIndex();\n            String name = iterator.next();\n            if (name.equals(\"سارا\")) {\n                iterator.set(\"سارا کریمی\");\n            }\n            System.out.println(index + \": \" + name);\n        }\n        System.out.println(\"لیست: \" + names);\n        while (iterator.hasPrevious()) {\n            System.out.println(\"برگشت: \" + iterator.previous());\n        }\n    }\n}",
            "lang": "java"
        },
        "tip": "در حین پیمایش مجموعه‌ها فقط با Iterator حذف کنید؛ برای شرط‌های ساده removeIf و برای پیمایش ساده for-each خواناتر است.",
        "num": "77",
        "title": "Java Iterator",
        "group": "Data Structures"
    },
    {
        "id": "java-algorithms",
        "summary": "کلاس Collections مجموعه‌ای از الگوریتم‌های آماده برای لیست‌ها و مجموعه‌ها مانند sort، reverse، shuffle، max، min، frequency و binarySearch را فراهم می‌کند. کلاس Arrays نیز عملیات مشابه را برای آرایه‌ها ارائه می‌دهد.",
        "points": [
            "Collections: sort، reverse، shuffle، swap، fill، copy، max، min، frequency، binarySearch و nCopies برای لیست‌ها به کار می‌روند.",
            " فقط‌خواندنی و ایمنی: unmodifiableList/Set/Map/Collection و synchronizedList/Map برای محافظت از داده‌ها در برابر تغییر یا دسترسی هم‌زمان استفاده می‌شوند.",
            "Arrays: sort، parallelSort، binarySearch، fill، copyOf، equals، asList و toString برای آرایه‌ها؛ binarySearch فقط روی ورودی مرتب معنا دارد.",
            "پیچیدگی: sort معمولاً O(n log n)، binarySearch روی آرایه/لیست مرتب O(log n)، reverse/shuffle O(n) و max/min/frequency O(n) هستند."
        ],
        "table": {
            "headers": [
                "موضوع",
                "توضیح",
                "نکته"
            ],
            "rows": [
                [
                    "sort / shuffle / reverse",
                    "عملیات لیست",
                    "O(n log n) / O(n)"
                ],
                [
                    "max / min / frequency",
                    "پرس‌وجو",
                    "O(n)"
                ],
                [
                    "binarySearch",
                    "جست‌وجوی دودویی",
                    "فقط روی داده مرتب"
                ],
                [
                    "unmodifiableList",
                    "نمای فقط‌خواندنی",
                    "تغییر خطای UnsupportedOperation"
                ],
                [
                    "Arrays.sort/copyOf/equals",
                    "عملیات آرایه",
                    "کلاس Arrays"
                ]
            ]
        },
        "code": {
            "caption": "الگوریتم‌های Collections روی لیست",
            "source": "import java.util.ArrayList;\nimport java.util.Collections;\nimport java.util.List;\nimport java.util.Random;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> values = new ArrayList<>(List.of(45, 12, 78, 12, 5, 33));\n        Collections.sort(values);\n        System.out.println(\"مرتب: \" + values);\n        System.out.println(\"بیشینه: \" + Collections.max(values));\n        System.out.println(\"کمینه: \" + Collections.min(values));\n        System.out.println(\"تعداد 12: \" + Collections.frequency(values, 12));\n        System.out.println(\"اندیس 33: \" + Collections.binarySearch(values, 33));\n        Collections.reverse(values);\n        System.out.println(\"معکوس: \" + values);\n        Collections.swap(values, 0, values.size() - 1);\n        System.out.println(\"جابه‌جایی: \" + values);\n        Collections.shuffle(values, new Random(7));\n        System.out.println(\"shuffle با seed: \" + values);\n    }\n}",
            "lang": "java"
        },
        "extra": {
            "caption": "عملیات آرایه‌ها با Arrays",
            "source": "import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {5, 2, 9, 1, 7};\n        int[] copy = Arrays.copyOf(numbers, numbers.length);\n        Arrays.sort(copy);\n        System.out.println(\"مرتب: \" + Arrays.toString(copy));\n        System.out.println(\"اندیس 7: \" + Arrays.binarySearch(copy, 7));\n        System.out.println(\"برابر است؟ \" + Arrays.equals(numbers, copy));\n\n        int[] filled = new int[4];\n        Arrays.fill(filled, 3);\n        System.out.println(\"پر شده: \" + Arrays.toString(filled));\n        System.out.println(\"نسخهٔ لیستی: \" + Arrays.asList(\"Java\", \"Go\"));\n    }\n}",
            "lang": "java"
        },
        "tip": "قبل از استفاده از binarySearch داده را مرتب کنید و برای جلوگیری از تغییر ناخواسته از unmodifiableList یا کپی آرایه استفاده کنید.",
        "num": "78",
        "title": "Java Algorithms",
        "group": "Data Structures"
    }
]
);
