(function () {
    const add = javaGroup("14. Java Arrays");

    add(444,
        "Java Arrays",
        "در این درس «Java Arrays» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Java Arrays: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Java Arrays: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30};\n        System.out.println(numbers.length);\n        System.out.println(numbers[1]);\n    }\n}\n// Java lesson 444: Java Arrays",
        "خروجی نمونه:\n3\n20\nتوضیح: آرایه‌ها در درس «Java Arrays».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(445,
        "Array Declaration",
        "در این درس «Array Declaration» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Declaration: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Declaration: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers;\n        String[] names;\n        System.out.println(\"آرایه اعلام شد\");\n    }\n}\n// Java lesson 445: Array Declaration",
        "خروجی نمونه:\nآرایه اعلام شد\nتوضیح: آرایه‌ها در درس «Array Declaration».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(446,
        "Array Initialization",
        "در این درس «Array Initialization» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Initialization: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Initialization: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = new int[3];\n        numbers[0] = 5;\n        numbers[1] = 10;\n        System.out.println(Arrays.toString(numbers));\n    }\n}\n// Java lesson 446: Array Initialization",
        "خروجی نمونه:\n[5, 10, 0]\nتوضیح: آرایه‌ها در درس «Array Initialization».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(447,
        "Array Creation",
        "در این درس «Array Creation» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Creation: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Creation: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = new int[3];\n        System.out.println(numbers.length);\n    }\n}\n// Java lesson 447: Array Creation",
        "خروجی نمونه:\n3\nتوضیح: آرایه‌ها در درس «Array Creation».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(448,
        "Array Literals",
        "در این درس «Array Literals» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Literals: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Literals: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] colors = {\"red\", \"green\", \"blue\"};\n        System.out.println(colors[2]);\n    }\n}\n// Java lesson 448: Array Literals",
        "خروجی نمونه:\nblue\nتوضیح: آرایه‌ها در درس «Array Literals».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(449,
        "Array Length",
        "در این درس «Array Length» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Length: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Length: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3, 4};\n        System.out.println(numbers.length);\n    }\n}\n// Java lesson 449: Array Length",
        "خروجی نمونه:\n4\nتوضیح: آرایه‌ها در درس «Array Length».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(450,
        "Array Indexing",
        "در این درس «Array Indexing» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Indexing: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Indexing: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30};\n        System.out.println(numbers[0]);\n        System.out.println(numbers[2]);\n    }\n}\n// Java lesson 450: Array Indexing",
        "خروجی نمونه:\n10\n30\nتوضیح: آرایه‌ها در درس «Array Indexing».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(451,
        "Array Access",
        "در این درس «Array Access» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Access: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Access: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {4, 8, 12};\n        for (int i = 0; i < numbers.length; i++) {\n            System.out.println(numbers[i]);\n        }\n    }\n}\n// Java lesson 451: Array Access",
        "خروجی نمونه:\n4\n8\n12\nتوضیح: آرایه‌ها در درس «Array Access».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(452,
        "Array Modification",
        "در این درس «Array Modification» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Modification: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Modification: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3};\n        numbers[1] = 20;\n        System.out.println(Arrays.toString(numbers));\n    }\n}\n// Java lesson 452: Array Modification",
        "خروجی نمونه:\n[1, 20, 3]\nتوضیح: آرایه‌ها در درس «Array Modification».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(453,
        "Array Traversal",
        "در این درس «Array Traversal» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Traversal: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Traversal: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] names = {\"Ali\", \"Sara\"};\n        for (String name : names) {\n            System.out.println(name);\n        }\n    }\n}\n// Java lesson 453: Array Traversal",
        "خروجی نمونه:\nAli\nSara\nتوضیح: آرایه‌ها در درس «Array Traversal».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(454,
        "Array Copying",
        "در این درس «Array Copying» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Copying: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Copying: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] original = {1, 2, 3};\n        int[] copy = new int[original.length];\n        System.arraycopy(original, 0, copy, 0, original.length);\n        System.out.println(Arrays.toString(copy));\n    }\n}\n// Java lesson 454: Array Copying",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: آرایه‌ها در درس «Array Copying».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(455,
        "Array Cloning",
        "در این درس «Array Cloning» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Cloning: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Cloning: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] original = {1, 2, 3};\n        int[] copy = original.clone();\n        copy[0] = 9;\n        System.out.println(Arrays.toString(original));\n        System.out.println(Arrays.toString(copy));\n    }\n}\n// Java lesson 455: Array Cloning",
        "خروجی نمونه:\n[1, 2, 3]\n[9, 2, 3]\nتوضیح: آرایه‌ها در درس «Array Cloning».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(456,
        "Array References",
        "در این درس «Array References» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array References: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array References: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2};\n        int[] b = a;\n        b[0] = 7;\n        System.out.println(Arrays.toString(a));\n    }\n}\n// Java lesson 456: Array References",
        "خروجی نمونه:\n[7, 2]\nتوضیح: آرایه‌ها در درس «Array References».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(457,
        "Array Default Values",
        "در این درس «Array Default Values» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Default Values: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Default Values: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = new int[3];\n        boolean[] flags = new boolean[2];\n        System.out.println(Arrays.toString(numbers));\n        System.out.println(Arrays.toString(flags));\n    }\n}\n// Java lesson 457: Array Default Values",
        "خروجی نمونه:\n[0, 0, 0]\n[false, false]\nتوضیح: آرایه‌ها در درس «Array Default Values».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(458,
        "Single-Dimensional Arrays",
        "در این درس «Single-Dimensional Arrays» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Single-Dimensional Arrays: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Single-Dimensional Arrays: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] values = new int[4];\n        values[2] = 8;\n        System.out.println(Arrays.toString(values));\n    }\n}\n// Java lesson 458: Single-Dimensional Arrays",
        "خروجی نمونه:\n[0, 0, 8, 0]\nتوضیح: آرایه‌ها در درس «Single-Dimensional Arrays».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(459,
        "Multidimensional Arrays",
        "در این درس «Multidimensional Arrays» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Multidimensional Arrays: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Multidimensional Arrays: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] matrix = {{1, 2}, {3, 4}};\n        System.out.println(matrix[1][0]);\n    }\n}\n// Java lesson 459: Multidimensional Arrays",
        "خروجی نمونه:\n3\nتوضیح: آرایه‌ها در درس «Multidimensional Arrays».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(460,
        "Two-Dimensional Arrays",
        "در این درس «Two-Dimensional Arrays» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Two-Dimensional Arrays: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Two-Dimensional Arrays: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] grid = new int[2][3];\n        grid[1][2] = 6;\n        System.out.println(Arrays.deepToString(grid));\n    }\n}\n// Java lesson 460: Two-Dimensional Arrays",
        "خروجی نمونه:\n[[0, 0, 0], [0, 0, 6]]\nتوضیح: آرایه‌ها در درس «Two-Dimensional Arrays».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(461,
        "Three-Dimensional Arrays",
        "در این درس «Three-Dimensional Arrays» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Three-Dimensional Arrays: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Three-Dimensional Arrays: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][][] cube = new int[2][2][2];\n        cube[1][1][1] = 5;\n        System.out.println(cube[1][1][1]);\n    }\n}\n// Java lesson 461: Three-Dimensional Arrays",
        "خروجی نمونه:\n5\nتوضیح: آرایه‌ها در درس «Three-Dimensional Arrays».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(462,
        "Jagged Arrays",
        "در این درس «Jagged Arrays» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Jagged Arrays: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Jagged Arrays: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] rows = {{1, 2}, {3}, {4, 5, 6}};\n        for (int[] row : rows) System.out.println(row.length);\n    }\n}\n// Java lesson 462: Jagged Arrays",
        "خروجی نمونه:\n2\n1\n3\nتوضیح: آرایه‌ها در درس «Jagged Arrays».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(463,
        "Nested Arrays",
        "در این درس «Nested Arrays» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Nested Arrays: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Nested Arrays: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] matrix = {{1, 2}, {3, 4}};\n        int sum = 0;\n        for (int[] row : matrix) for (int n : row) sum += n;\n        System.out.println(sum);\n    }\n}\n// Java lesson 463: Nested Arrays",
        "خروجی نمونه:\n10\nتوضیح: آرایه‌ها در درس «Nested Arrays».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(464,
        "Arrays of Objects",
        "در این درس «Arrays of Objects» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays of Objects: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays of Objects: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    static class Person { String name; Person(String name) { this.name = name; } }\n\n    public static void main(String[] args) {\n        Person[] people = {new Person(\"Ali\"), new Person(\"Sara\")};\n        System.out.println(people[0].name);\n    }\n}\n// Java lesson 464: Arrays of Objects",
        "خروجی نمونه:\nAli\nتوضیح: آرایه‌ها در درس «Arrays of Objects».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(465,
        "Arrays of Strings",
        "در این درس «Arrays of Strings» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays of Strings: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays of Strings: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] words = {\"java\", \"code\"};\n        System.out.println(words[1].toUpperCase());\n    }\n}\n// Java lesson 465: Arrays of Strings",
        "خروجی نمونه:\nCODE\nتوضیح: آرایه‌ها در درس «Arrays of Strings».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(466,
        "Arrays of Primitive Types",
        "در این درس «Arrays of Primitive Types» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays of Primitive Types: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays of Primitive Types: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        double[] prices = {1.5, 2.5, 3.0};\n        System.out.println(prices.length);\n    }\n}\n// Java lesson 466: Arrays of Primitive Types",
        "خروجی نمونه:\n3\nتوضیح: آرایه‌ها در درس «Arrays of Primitive Types».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(467,
        "Array Sorting",
        "در این درس «Array Sorting» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Sorting: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Sorting: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {5, 2, 8, 1};\n        Arrays.sort(numbers);\n        System.out.println(Arrays.toString(numbers));\n    }\n}\n// Java lesson 467: Array Sorting",
        "خروجی نمونه:\n[1, 2, 5, 8]\nتوضیح: آرایه‌ها در درس «Array Sorting».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(468,
        "Array Searching",
        "در این درس «Array Searching» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Searching: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Searching: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 3, 5, 7};\n        int index = Arrays.binarySearch(numbers, 5);\n        System.out.println(index);\n    }\n}\n// Java lesson 468: Array Searching",
        "خروجی نمونه:\n2\nتوضیح: آرایه‌ها در درس «Array Searching».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(469,
        "Array Comparison",
        "در این درس «Array Comparison» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Comparison: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Comparison: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2};\n        int[] b = {1, 2};\n        System.out.println(Arrays.equals(a, b));\n    }\n}\n// Java lesson 469: Array Comparison",
        "خروجی نمونه:\ntrue\nتوضیح: آرایه‌ها در درس «Array Comparison».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(470,
        "Array Equality",
        "در این درس «Array Equality» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Equality: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Equality: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] a = {1, 2};\n        int[] b = a.clone();\n        System.out.println(a == b);\n        System.out.println(Arrays.equals(a, b));\n    }\n}\n// Java lesson 470: Array Equality",
        "خروجی نمونه:\nfalse\ntrue\nتوضیح: آرایه‌ها در درس «Array Equality».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(471,
        "Arrays.equals()",
        "در این درس «Arrays.equals()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.equals(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.equals(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Arrays.equals(new int[]{1, 2}, new int[]{1, 2}));\n    }\n}\n// Java lesson 471: Arrays.equals()",
        "خروجی نمونه:\ntrue\nتوضیح: آرایه‌ها در درس «Arrays.equals()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(472,
        "Arrays.deepEquals()",
        "در این درس «Arrays.deepEquals()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.deepEquals(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.deepEquals(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] a = {{1}, {2}};\n        int[][] b = {{1}, {2}};\n        System.out.println(Arrays.deepEquals(a, b));\n    }\n}\n// Java lesson 472: Arrays.deepEquals()",
        "خروجی نمونه:\ntrue\nتوضیح: آرایه‌ها در درس «Arrays.deepEquals()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(473,
        "Arrays.copyOf()",
        "در این درس «Arrays.copyOf()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.copyOf(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.copyOf(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] original = {1, 2, 3};\n        int[] copy = Arrays.copyOf(original, 5);\n        System.out.println(Arrays.toString(copy));\n    }\n}\n// Java lesson 473: Arrays.copyOf()",
        "خروجی نمونه:\n[1, 2, 3, 0, 0]\nتوضیح: آرایه‌ها در درس «Arrays.copyOf()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(474,
        "Arrays.copyOfRange()",
        "در این درس «Arrays.copyOfRange()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.copyOfRange(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.copyOfRange(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30, 40};\n        System.out.println(Arrays.toString(Arrays.copyOfRange(numbers, 1, 3)));\n    }\n}\n// Java lesson 474: Arrays.copyOfRange()",
        "خروجی نمونه:\n[20, 30]\nتوضیح: آرایه‌ها در درس «Arrays.copyOfRange()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(475,
        "Arrays.sort()",
        "در این درس «Arrays.sort()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.sort(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.sort(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        String[] names = {\"Sara\", \"Ali\", \"Reza\"};\n        Arrays.sort(names);\n        System.out.println(Arrays.toString(names));\n    }\n}\n// Java lesson 475: Arrays.sort()",
        "خروجی نمونه:\n[Ali, Reza, Sara]\nتوضیح: آرایه‌ها در درس «Arrays.sort()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(476,
        "Arrays.parallelSort()",
        "در این درس «Arrays.parallelSort()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.parallelSort(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.parallelSort(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {9, 3, 7, 1};\n        Arrays.parallelSort(numbers);\n        System.out.println(Arrays.toString(numbers));\n    }\n}\n// Java lesson 476: Arrays.parallelSort()",
        "خروجی نمونه:\n[1, 3, 7, 9]\nتوضیح: آرایه‌ها در درس «Arrays.parallelSort()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(477,
        "Arrays.binarySearch()",
        "در این درس «Arrays.binarySearch()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.binarySearch(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.binarySearch(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3, 4, 5};\n        System.out.println(Arrays.binarySearch(numbers, 4));\n        System.out.println(Arrays.binarySearch(numbers, 9));\n    }\n}\n// Java lesson 477: Arrays.binarySearch()",
        "خروجی نمونه:\n3\n-6\nتوضیح: آرایه‌ها در درس «Arrays.binarySearch()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(478,
        "Arrays.fill()",
        "در این درس «Arrays.fill()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.fill(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.fill(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = new int[4];\n        Arrays.fill(numbers, 7);\n        System.out.println(Arrays.toString(numbers));\n    }\n}\n// Java lesson 478: Arrays.fill()",
        "خروجی نمونه:\n[7, 7, 7, 7]\nتوضیح: آرایه‌ها در درس «Arrays.fill()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(479,
        "Arrays.toString()",
        "در این درس «Arrays.toString()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.toString(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.toString(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3};\n        System.out.println(Arrays.toString(numbers));\n    }\n}\n// Java lesson 479: Arrays.toString()",
        "خروجی نمونه:\n[1, 2, 3]\nتوضیح: آرایه‌ها در درس «Arrays.toString()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(480,
        "Arrays.deepToString()",
        "در این درس «Arrays.deepToString()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.deepToString(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.deepToString(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] matrix = {{1, 2}, {3, 4}};\n        System.out.println(Arrays.deepToString(matrix));\n    }\n}\n// Java lesson 480: Arrays.deepToString()",
        "خروجی نمونه:\n[[1, 2], [3, 4]]\nتوضیح: آرایه‌ها در درس «Arrays.deepToString()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(481,
        "Arrays.asList()",
        "در این درس «Arrays.asList()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.asList(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.asList(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> list = Arrays.asList(\"a\", \"b\", \"c\");\n        System.out.println(list);\n    }\n}\n// Java lesson 481: Arrays.asList()",
        "خروجی نمونه:\n[a, b, c]\nتوضیح: آرایه‌ها در درس «Arrays.asList()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(482,
        "Arrays.stream()",
        "در این درس «Arrays.stream()» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Arrays.stream(): آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Arrays.stream(): کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int sum = Arrays.stream(new int[]{1, 2, 3}).sum();\n        System.out.println(sum);\n    }\n}\n// Java lesson 482: Arrays.stream()",
        "خروجی نمونه:\n6\nتوضیح: آرایه‌ها در درس «Arrays.stream()».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(483,
        "Array Utilities",
        "در این درس «Array Utilities» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Utilities: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Utilities: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {3, 1, 2};\n        System.out.println(Arrays.stream(numbers).max().getAsInt());\n        System.out.println(Arrays.toString(Arrays.copyOf(numbers, 4)));\n    }\n}\n// Java lesson 483: Array Utilities",
        "خروجی نمونه:\n3\n[3, 1, 2, 0]\nتوضیح: آرایه‌ها در درس «Array Utilities».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(484,
        "Array Bounds",
        "در این درس «Array Bounds» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Bounds: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Bounds: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3};\n        System.out.println(numbers.length);\n        System.out.println(\"شاخص معتبر: 0 تا 2\");\n    }\n}\n// Java lesson 484: Array Bounds",
        "خروجی نمونه:\n3\nشاخص معتبر: 0 تا 2\nتوضیح: آرایه‌ها در درس «Array Bounds».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(485,
        "ArrayIndexOutOfBoundsException",
        "در این درس «ArrayIndexOutOfBoundsException» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["ArrayIndexOutOfBoundsException: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "ArrayIndexOutOfBoundsException: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {1, 2, 3};\n        try {\n            System.out.println(numbers[3]);\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.println(\"شاخص خارج از محدوده است\");\n        }\n    }\n}\n// Java lesson 485: ArrayIndexOutOfBoundsException",
        "خروجی نمونه:\nشاخص خارج از محدوده است\nتوضیح: آرایه‌ها در درس «ArrayIndexOutOfBoundsException».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

    add(486,
        "Array Best Practices",
        "در این درس «Array Best Practices» را بررسی می‌کنیم. این بخش به آرایه‌ها اختصاص دارد تا کاربرد و قواعد آن را در برنامه‌های واقعی Java بشناسید.",
        ["Array Best Practices: آرایه‌ها: تعریف، هدف و جایگاه این مبحث در زبان Java.", "Array Best Practices: کاربرد آرایه‌ها در سناریوهای واقعی و ارتباط آن با سایر قابلیت‌های Java.", "کاربرد عملی: تمرین آرایه‌ها با مثال‌های کوتاه، اجرای کد و بررسی حالت‌های مرزی."],
        "import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] numbers = {5, 2, 9, 1};\n        Arrays.sort(numbers);\n        int index = Arrays.binarySearch(numbers, 9);\n        System.out.println(index);\n    }\n}\n// Java lesson 486: Array Best Practices",
        "خروجی نمونه:\n3\nتوضیح: آرایه‌ها در درس «Array Best Practices».",
        "کد این بخش را خودتان اجرا کنید، خروجی را تغییر دهید و رفتار آرایه‌ها را با ورودی‌های مختلف بسنجید.",
        "java");

})();
