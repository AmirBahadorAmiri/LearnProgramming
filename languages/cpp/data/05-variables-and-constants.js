(function () {
    const add = cppGroup("05. Variables and Constants");

    add(86,
        "Variables",
        "در این درس «Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int age = 20;\n    std::cout << age;\n}\n",
        "20",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(87,
        "Declaring Variables",
        "در این درس «Declaring Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Declaring Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Declaring Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int count;\n    count = 4;\n    std::cout << count;\n}\n",
        "4",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(88,
        "Defining Variables",
        "در این درس «Defining Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Defining Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Defining Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int count = 4;\n    std::cout << count;\n}\n",
        "4",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(89,
        "Variable Initialization",
        "در این درس «Variable Initialization» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Variable Initialization: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Variable Initialization: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int x = 10;\n    int y(20);\n    int z{30};\n    std::cout << x + y + z;\n}\n",
        "60",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(90,
        "Copy Initialization",
        "در این درس «Copy Initialization» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Copy Initialization: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Copy Initialization: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int a = 5;\n    std::cout << a;\n}\n",
        "5",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(91,
        "Direct Initialization",
        "در این درس «Direct Initialization» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Direct Initialization: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Direct Initialization: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int a(5);\n    std::cout << a;\n}\n",
        "5",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(92,
        "Brace Initialization",
        "در این درس «Brace Initialization» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Brace Initialization: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Brace Initialization: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int a{5};\n    std::cout << a;\n}\n",
        "5",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(93,
        "Uniform Initialization",
        "در این درس «Uniform Initialization» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Uniform Initialization: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Uniform Initialization: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <string>\n#include <iostream>\n\nint main() {\n    int a{5};\n    std::string s{\"text\"};\n    std::cout << a << \" \" << s;\n}\n",
        "5 text",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(94,
        "List Initialization",
        "در این درس «List Initialization» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["List Initialization: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "List Initialization: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n#include <initializer_list>\n\nint main() {\n    std::initializer_list<int> nums{1, 2, 3};\n    std::cout << nums.size();\n}\n",
        "3",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(95,
        "Variable Assignment",
        "در این درس «Variable Assignment» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Variable Assignment: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Variable Assignment: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int x = 1;\n    x = 9;\n    std::cout << x;\n}\n",
        "9",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(96,
        "Multiple Variable Declarations",
        "در این درس «Multiple Variable Declarations» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Multiple Variable Declarations: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Multiple Variable Declarations: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int a = 1, b = 2, c = 3;\n    std::cout << a + b + c;\n}\n",
        "6",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(97,
        "Variable Naming Rules",
        "در این درس «Variable Naming Rules» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Variable Naming Rules: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Variable Naming Rules: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int user_count = 2;\n    std::cout << user_count;\n}\n",
        "2",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(98,
        "Local Variables",
        "در این درس «Local Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Local Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Local Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int x = 3;\n    std::cout << x;\n}\n",
        "3",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(99,
        "Global Variables",
        "در این درس «Global Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Global Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Global Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint counter = 10;\nint main() { std::cout << counter; }\n",
        "10",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(100,
        "Automatic Variables",
        "در این درس «Automatic Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Automatic Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Automatic Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int x = 1;\n    std::cout << x;\n}\n",
        "1",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(101,
        "Constants",
        "در این درس «Constants» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Constants: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Constants: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    const int days = 7;\n    std::cout << days;\n}\n",
        "7",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(102,
        "const Keyword",
        "در این درس «const Keyword» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["const Keyword: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "const Keyword: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    const double pi = 3.14159;\n    std::cout << pi;\n}\n",
        "3.14159",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(103,
        "constexpr Variables",
        "در این درس «constexpr Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["constexpr Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "constexpr Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    constexpr int size = 8;\n    std::cout << size * 2;\n}\n",
        "16",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(104,
        "consteval and constinit Overview",
        "در این درس «consteval and constinit Overview» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["consteval and constinit Overview: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "consteval and constinit Overview: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nconsteval int square(int x) { return x * x; }\nconstinit int globalValue = 7;\nint main() { std::cout << square(5) << \" \" << globalValue; }\n",
        "25 7",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(105,
        "Static Variables",
        "در این درس «Static Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Static Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Static Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint nextId() { static int id = 0; return ++id; }\nint main() { std::cout << nextId() << \" \" << nextId(); }\n",
        "1 2",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(106,
        "Variable Scope",
        "در این درس «Variable Scope» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Variable Scope: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Variable Scope: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int x = 1;\n    { int x = 2; std::cout << x << \" \"; }\n    std::cout << x;\n}\n",
        "2 1",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(107,
        "Variable Lifetime",
        "در این درس «Variable Lifetime» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Variable Lifetime: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Variable Lifetime: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int x = 10;\n    {\n        int y = 20;\n        std::cout << x + y;\n    }\n}\n",
        "30",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(108,
        "Definite Initialization",
        "در این درس «Definite Initialization» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Definite Initialization: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Definite Initialization: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int value{};\n    std::cout << value;\n}\n",
        "0",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(109,
        "Uninitialized Variables",
        "در این درس «Uninitialized Variables» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Uninitialized Variables: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Uninitialized Variables: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    int value{}; // always initialize\n    std::cout << value;\n}\n",
        "0",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

    add(110,
        "Variable Best Practices",
        "در این درس «Variable Best Practices» را بررسی می‌کنیم؛ متغیرها داده‌های قابل تغییر و ثابت‌ها داده‌های تغییرناپذیر را نگه می‌دارند.",
        ["Variable Best Practices: C++ چند شکل مقداردهی دارد: کپی، مستقیم، آکولادی و list initialization.", "Variable Best Practices: const در زمان اجرا و constexpr در زمان کامپایل مقدار ثابت می‌سازد.", "کاربرد عملی: دامنه و طول عمر متغیرها را کوچک نگه دارید و متغیرهای بدون استفاده را حذف کنید."],
        "#include <iostream>\n\nint main() {\n    constexpr int maxItems = 100;\n    std::cout << maxItems;\n}\n",
        "100",
        "برای جلوگیری از تبدیل‌های باریک‌کننده از مقداردهی آکولادی استفاده کنید.",
        "cpp");

})();
