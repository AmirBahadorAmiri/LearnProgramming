(function () {
    const add = cppGroup("11. Input and Output");

    add(261,
        "C++ Input and Output",
        "در این درس «C++ Input and Output» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["C++ Input and Output: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "C++ Input and Output: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++ uses streams for input and output\";\n}\n",
        "C++ uses streams for input and output",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(262,
        "Standard Input",
        "در این درس «Standard Input» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Standard Input: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Standard Input: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    // std::cin reads from standard input\n    std::cout << \"standard input stream is std::cin\";\n}\n",
        "standard input stream is std::cin",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(263,
        "Standard Output",
        "در این درس «Standard Output» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Standard Output: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Standard Output: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"standard output stream is std::cout\";\n}\n",
        "standard output stream is std::cout",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(264,
        "Standard Error",
        "در این درس «Standard Error» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Standard Error: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Standard Error: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cerr << \"standard error stream is std::cerr\\n\";\n}\n",
        "standard error stream is std::cerr",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(265,
        "std::cin",
        "در این درس «std::cin» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::cin: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::cin: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    int value = 42; // imagine std::cin >> value;\n    std::cout << value;\n}\n",
        "42",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(266,
        "std::cout",
        "در این درس «std::cout» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::cout: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::cout: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"hello cout\";\n}\n",
        "hello cout",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(267,
        "std::cerr",
        "در این درس «std::cerr» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::cerr: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::cerr: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cerr << \"error message\";\n}\n",
        "error message",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(268,
        "std::clog",
        "در این درس «std::clog» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::clog: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::clog: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::clog << \"log message\";\n}\n",
        "log message",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(269,
        "std::endl",
        "در این درس «std::endl» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::endl: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::endl: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"line\" << std::endl;\n}\n",
        "line",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(270,
        "Newline Character",
        "در این درس «Newline Character» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Newline Character: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Newline Character: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"a\\nb\\n\";\n}\n",
        "a\nb",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(271,
        "Reading User Input",
        "در این درس «Reading User Input» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Reading User Input: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Reading User Input: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    // std::cin >> name reads one word; std::getline reads a full line.\n    std::cout << \"read user input safely\";\n}\n",
        "read user input safely",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(272,
        "Reading Multiple Values",
        "در این درس «Reading Multiple Values» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Reading Multiple Values: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Reading Multiple Values: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    // std::cin >> width >> height;\n    std::cout << \"read multiple values in sequence\";\n}\n",
        "read multiple values in sequence",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(273,
        "std::getline()",
        "در این درس «std::getline()» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::getline(): cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::getline(): مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string line = \"hello world\";\n    std::cout << line;\n}\n",
        "hello world",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(274,
        "Input Validation",
        "در این درس «Input Validation» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Input Validation: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Input Validation: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    int value = 5;\n    std::cout << (value > 0 ? \"valid\" : \"invalid\");\n}\n",
        "valid",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(275,
        "Input Stream States",
        "در این درس «Input Stream States» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Input Stream States: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Input Stream States: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << std::boolalpha << std::cin.good();\n}\n",
        "true",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(276,
        "Stream Error Handling",
        "در این درس «Stream Error Handling» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Stream Error Handling: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Stream Error Handling: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << std::boolalpha << std::cin.fail();\n}\n",
        "false",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(277,
        "Stream Formatting",
        "در این درس «Stream Formatting» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Stream Formatting: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Stream Formatting: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << 42 << \" \" << 3.5;\n}\n",
        "42 3.5",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(278,
        "Field Width and Precision",
        "در این درس «Field Width and Precision» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Field Width and Precision: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Field Width and Precision: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::setw(5) << 42;\n}\n",
        "   42",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(279,
        "Number Formatting",
        "در این درس «Number Formatting» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Number Formatting: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Number Formatting: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::fixed << std::setprecision(2) << 3.14159;\n}\n",
        "3.14",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(280,
        "Manipulators",
        "در این درس «Manipulators» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["Manipulators: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "Manipulators: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::boolalpha << true << \" \" << std::hex << 255;\n}\n",
        "true ff",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(281,
        "std::fixed",
        "در این درس «std::fixed» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::fixed: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::fixed: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::fixed << 2.5;\n}\n",
        "2.500000",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(282,
        "std::setprecision",
        "در این درس «std::setprecision» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::setprecision: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::setprecision: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::setprecision(4) << 3.14159;\n}\n",
        "3.142",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(283,
        "std::setw",
        "در این درس «std::setw» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::setw: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::setw: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::setw(4) << 7;\n}\n",
        "   7",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(284,
        "std::setfill",
        "در این درس «std::setfill» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::setfill: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::setfill: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::setfill('0') << std::setw(4) << 7;\n}\n",
        "0007",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(285,
        "std::boolalpha",
        "در این درس «std::boolalpha» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["std::boolalpha: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "std::boolalpha: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << std::boolalpha << true;\n}\n",
        "true",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

    add(286,
        "C++ Input and Output Best Practices",
        "در این درس «C++ Input and Output Best Practices» را بررسی می‌کنیم؛ ورودی و خروجی C++ بر اساس جریان‌ها و کلاس‌های ios طراحی شده است.",
        ["C++ Input and Output Best Practices: cin، cout، cerr و clog جریان‌های استاندارد ورودی و خروجی هستند.", "C++ Input and Output Best Practices: مانیپولاتورها قالب‌بندی اعداد، عرض فیلد و دقت را کنترل می‌کنند.", "کاربرد عملی: ورودی را اعتبارسنجی کنید و خطاها را به cerr گزارش دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Check stream state after input and report errors to cerr.\";\n}\n",
        "Check stream state after input and report errors to cerr.",
        "برای کارایی بیشتر در برنامه‌های رقابتی یا حجیم، همگام‌سازی iostream را مدیریت کنید.",
        "cpp");

})();
