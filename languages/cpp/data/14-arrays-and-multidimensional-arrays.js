(function () {
    const add = cppGroup("14. Arrays and Multidimensional Arrays");

    add(329,
        "Introduction to Arrays",
        "در این درس «Introduction to Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Introduction to Arrays: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Introduction to Arrays: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {1, 2, 3};\n    std::cout << arr[1];\n}\n",
        "2",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(330,
        "Declaring Arrays",
        "در این درس «Declaring Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Declaring Arrays: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Declaring Arrays: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[4];\n    arr[0] = 7;\n    std::cout << arr[0];\n}\n",
        "7",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(331,
        "Initializing Arrays",
        "در این درس «Initializing Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Initializing Arrays: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Initializing Arrays: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {1, 2, 3};\n    std::cout << arr[0] + arr[2];\n}\n",
        "4",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(332,
        "Array Elements",
        "در این درس «Array Elements» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Array Elements: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Array Elements: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {4, 5, 6};\n    std::cout << arr[2];\n}\n",
        "6",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(333,
        "Array Indexing",
        "در این درس «Array Indexing» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Array Indexing: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Array Indexing: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {10, 20, 30};\n    std::cout << arr[1];\n}\n",
        "20",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(334,
        "Array Size",
        "در این درس «Array Size» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Array Size: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Array Size: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n#include <iterator>\n\nint main() {\n    int arr[5] = {};\n    std::cout << std::size(arr);\n}\n",
        "5",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(335,
        "Array Traversal",
        "در این درس «Array Traversal» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Array Traversal: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Array Traversal: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {1, 2, 3};\n    for (int x : arr) std::cout << x;\n}\n",
        "123",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(336,
        "Updating Array Elements",
        "در این درس «Updating Array Elements» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Updating Array Elements: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Updating Array Elements: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[2] = {1, 2};\n    arr[1] = 9;\n    std::cout << arr[1];\n}\n",
        "9",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(337,
        "Array Bounds",
        "در این درس «Array Bounds» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Array Bounds: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Array Bounds: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {1, 2, 3};\n    std::cout << arr[2]; // last valid index\n}\n",
        "3",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(338,
        "C-Style Arrays",
        "در این درس «C-Style Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["C-Style Arrays: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "C-Style Arrays: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[] = {2, 4, 6};\n    std::cout << sizeof(arr) / sizeof(arr[0]);\n}\n",
        "3",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(339,
        "Multidimensional Arrays",
        "در این درس «Multidimensional Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Multidimensional Arrays: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Multidimensional Arrays: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int grid[2][2] = {{1, 2}, {3, 4}};\n    std::cout << grid[1][0];\n}\n",
        "3",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(340,
        "Two-Dimensional Arrays",
        "در این درس «Two-Dimensional Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Two-Dimensional Arrays: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Two-Dimensional Arrays: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int matrix[2][2] = {{1, 2}, {3, 4}};\n    std::cout << matrix[0][1] + matrix[1][1];\n}\n",
        "6",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(341,
        "Three-Dimensional Arrays",
        "در این درس «Three-Dimensional Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Three-Dimensional Arrays: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Three-Dimensional Arrays: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int cube[2][1][1] = {{{7}}, {{8}}};\n    std::cout << cube[1][0][0];\n}\n",
        "8",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(342,
        "Arrays of Characters",
        "در این درس «Arrays of Characters» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Arrays of Characters: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Arrays of Characters: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    char name[] = \"C++\";\n    std::cout << name;\n}\n",
        "C++",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(343,
        "Arrays of Strings",
        "در این درس «Arrays of Strings» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Arrays of Strings: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Arrays of Strings: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string names[2] = {\"Ali\", \"Sara\"};\n    std::cout << names[1];\n}\n",
        "Sara",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(344,
        "Arrays of Structures",
        "در این درس «Arrays of Structures» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Arrays of Structures: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Arrays of Structures: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nstruct Point { int x; int y; };\nint main() { Point pts[2] = {{1, 2}, {3, 4}}; std::cout << pts[1].x; }\n",
        "3",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(345,
        "Arrays of Pointers",
        "در این درس «Arrays of Pointers» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Arrays of Pointers: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Arrays of Pointers: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int a = 1, b = 2;\n    int* ptrs[2] = {&a, &b};\n    std::cout << *ptrs[1];\n}\n",
        "2",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(346,
        "Arrays and Functions",
        "در این درس «Arrays and Functions» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Arrays and Functions: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Arrays and Functions: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint sum(const int arr[], int n) { int s = 0; for (int i = 0; i < n; ++i) s += arr[i]; return s; }\nint main() { int a[3] = {1, 2, 3}; std::cout << sum(a, 3); }\n",
        "6",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(347,
        "Passing Arrays to Functions",
        "در این درس «Passing Arrays to Functions» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Passing Arrays to Functions: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Passing Arrays to Functions: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nvoid print(int arr[], int n) { for (int i = 0; i < n; ++i) std::cout << arr[i]; }\nint main() { int a[2] = {4, 5}; print(a, 2); }\n",
        "45",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(348,
        "Array-to-Pointer Conversion",
        "در این درس «Array-to-Pointer Conversion» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Array-to-Pointer Conversion: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Array-to-Pointer Conversion: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {5, 6, 7};\n    int* p = arr;\n    std::cout << p[2];\n}\n",
        "7",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(349,
        "Pointer to Array",
        "در این درس «Pointer to Array» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Pointer to Array: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Pointer to Array: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {1, 2, 3};\n    int (*p)[3] = &arr;\n    std::cout << (*p)[1];\n}\n",
        "2",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(350,
        "std::array",
        "در این درس «std::array» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["std::array: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "std::array: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n#include <array>\n\nint main() {\n    std::array<int, 3> a{1, 2, 3};\n    std::cout << a[2];\n}\n",
        "3",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(351,
        "std::array Initialization",
        "در این درس «std::array Initialization» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["std::array Initialization: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "std::array Initialization: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n#include <array>\n\nint main() {\n    std::array<int, 3> a{{4, 5, 6}};\n    std::cout << a[0] + a[2];\n}\n",
        "10",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(352,
        "std::array Methods",
        "در این درس «std::array Methods» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["std::array Methods: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "std::array Methods: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n#include <array>\n\nint main() {\n    std::array<int, 3> a{1, 2, 3};\n    std::cout << a.size() << \" \" << a.front();\n}\n",
        "3 1",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

    add(353,
        "Array Best Practices",
        "در این درس «Array Best Practices» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای پیوسته از عناصر هم‌نوع با اندازهٔ ثابت هستند.",
        ["Array Best Practices: آرایه‌های C-style، آرایه‌های چندبعدی و std::array اشکال رایج آرایه در C++ هستند.", "Array Best Practices: نام آرایه در بسیاری از عبارات به اشاره‌گر به اولین عنصر تبدیل می‌شود.", "کاربرد عملی: مرزهای آرایه را بررسی کنید و در توابع از اندازه یا std::span استفاده کنید."],
        "#include <iostream>\n#include <array>\n\nint main() {\n    std::array<int, 3> a{1, 2, 3};\n    std::cout << a.at(1);\n}\n",
        "2",
        "برای اندازه‌های پویا std::vector را به آرایهٔ خام ترجیح دهید.",
        "cpp");

})();
