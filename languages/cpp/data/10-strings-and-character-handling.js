(function () {
    const add = cppGroup("10. Strings and Character Handling");

    add(232,
        "Introduction to Strings",
        "در این درس «Introduction to Strings» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Introduction to Strings: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Introduction to Strings: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string text = \"Hello\";\n    std::cout << text;\n}\n",
        "Hello",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(233,
        "C-Style Strings",
        "در این درس «C-Style Strings» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["C-Style Strings: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "C-Style Strings: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    const char* text = \"C string\";\n    std::cout << text;\n}\n",
        "C string",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(234,
        "Character Arrays",
        "در این درس «Character Arrays» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Character Arrays: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Character Arrays: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    char letters[4] = {'C', '+', '+', '\\0'};\n    std::cout << letters;\n}\n",
        "C++",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(235,
        "Null-Terminated Strings",
        "در این درس «Null-Terminated Strings» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Null-Terminated Strings: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Null-Terminated Strings: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    const char text[] = \"hi\";\n    std::cout << text << \" \" << text[2];\n}\n",
        "hi 0",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(236,
        "String Literals",
        "در این درس «String Literals» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Literals: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Literals: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "// Focus: String Literals\n#include <iostream>\n\nint main() {\n    const char* text = \"hello\";\n    std::cout << text;\n}\n",
        "hello",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(237,
        "std::string",
        "در این درس «std::string» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["std::string: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "std::string: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = \"C++\";\n    std::cout << name;\n}\n",
        "C++",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(238,
        "Creating String Objects",
        "در این درس «Creating String Objects» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Creating String Objects: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Creating String Objects: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string a = \"hello\";\n    std::string b(a);\n    std::string c(3, 'x');\n    std::cout << a << \" \" << b << \" \" << c;\n}\n",
        "hello hello xxx",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(239,
        "String Assignment",
        "در این درس «String Assignment» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Assignment: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Assignment: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"old\";\n    s = \"new\";\n    std::cout << s;\n}\n",
        "new",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(240,
        "String Concatenation",
        "در این درس «String Concatenation» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Concatenation: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Concatenation: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string a = \"Hello\", b = \" C++\";\n    std::cout << a + b;\n}\n",
        "Hello C++",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(241,
        "String Length",
        "در این درس «String Length» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Length: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Length: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"hello\";\n    std::cout << s.length();\n}\n",
        "5",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(242,
        "Accessing String Characters",
        "در این درس «Accessing String Characters» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Accessing String Characters: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Accessing String Characters: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"cat\";\n    s[0] = 'b';\n    std::cout << s;\n}\n",
        "bat",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(243,
        "String Indexing",
        "در این درس «String Indexing» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Indexing: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Indexing: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"code\";\n    std::cout << s[1] << s.at(3);\n}\n",
        "oe",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(244,
        "String Comparison",
        "در این درس «String Comparison» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Comparison: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Comparison: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string a = \"apple\", b = \"banana\";\n    std::cout << std::boolalpha << (a < b);\n}\n",
        "true",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(245,
        "String Searching",
        "در این درس «String Searching» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Searching: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Searching: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"find the needle\";\n    std::cout << s.find(\"needle\");\n}\n",
        "9",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(246,
        "String Replacement",
        "در این درس «String Replacement» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Replacement: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Replacement: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"hello world\";\n    s.replace(6, 5, \"C++\");\n    std::cout << s;\n}\n",
        "hello C++",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(247,
        "String Insertion",
        "در این درس «String Insertion» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Insertion: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Insertion: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"Hello!\";\n    s.insert(5, \" C++\");\n    std::cout << s;\n}\n",
        "Hello C++!",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(248,
        "String Erasing",
        "در این درس «String Erasing» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Erasing: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Erasing: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"abcdef\";\n    s.erase(2, 3);\n    std::cout << s;\n}\n",
        "abf",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(249,
        "String Substrings",
        "در این درس «String Substrings» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Substrings: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Substrings: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"programming\";\n    std::cout << s.substr(0, 7);\n}\n",
        "program",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(250,
        "String Iteration",
        "در این درس «String Iteration» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Iteration: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Iteration: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"abc\";\n    for (char c : s) std::cout << c << '-';\n}\n",
        "a-b-c-",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(251,
        "String Conversion",
        "در این درس «String Conversion» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Conversion: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Conversion: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    int n = std::stoi(\"42\");\n    std::string s = std::to_string(n + 8);\n    std::cout << s;\n}\n",
        "50",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(252,
        "String Formatting",
        "در این درس «String Formatting» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Formatting: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Formatting: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = \"C++\";\n    std::cout << name << \" \" << 20 << \" \" << 23;\n}\n",
        "C++ 20 23",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(253,
        "std::string_view",
        "در این درس «std::string_view» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["std::string_view: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "std::string_view: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n#include <string_view>\n\nint main() {\n    std::string_view view = \"readonly text\";\n    std::cout << view.substr(0, 8);\n}\n",
        "readonly",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(254,
        "Raw String Literals",
        "در این درس «Raw String Literals» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Raw String Literals: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Raw String Literals: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "// Focus: Raw String Literals\n#include <iostream>\n\nint main() {\n    const char* path = R\"(C:\\temp\\file)\";\n    std::cout << path;\n}\n",
        "C:\\temp\\file",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(255,
        "Wide Strings",
        "در این درس «Wide Strings» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Wide Strings: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Wide Strings: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::wstring text = L\"wide\";\n    std::wcout << text;\n}\n",
        "wide",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(256,
        "UTF-8 and Unicode Basics",
        "در این درس «UTF-8 and Unicode Basics» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["UTF-8 and Unicode Basics: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "UTF-8 and Unicode Basics: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::u8string utf8 = u8\"سلام\";\n    std::cout << utf8.size();\n}\n",
        "8",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(257,
        "Character Classification",
        "در این درس «Character Classification» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Character Classification: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Character Classification: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <cctype>\n\nint main() {\n    std::cout << std::boolalpha << (std::isalpha('A') != 0);\n}\n",
        "true",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(258,
        "Character Conversion",
        "در این درس «Character Conversion» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["Character Conversion: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "Character Conversion: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <cctype>\n\nint main() {\n    char lower = static_cast<char>(std::tolower('A'));\n    std::cout << lower;\n}\n",
        "a",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(259,
        "std::cctype",
        "در این درس «std::cctype» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["std::cctype: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "std::cctype: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <cctype>\n\nint main() {\n    std::cout << std::boolalpha << (std::isalpha('x') != 0) << \" \" << (std::isdigit('7') != 0);\n}\n",
        "true true",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

    add(260,
        "String Best Practices",
        "در این درس «String Best Practices» را بررسی می‌کنیم؛ رشته‌ها و نویسه‌ها در C++ هم به شکل C-style و هم با std::string پشتیبانی می‌شوند.",
        ["String Best Practices: std::string مالک حافظه است و عملیات جستجو، جایگزینی، الحاق و زیررشته دارد.", "String Best Practices: string_view نمایی بدون مالکیت و سبک از رشته فراهم می‌کند.", "کاربرد عملی: برای متن‌های پویا از std::string و برای پارامترهای فقط‌خواندنی از std::string_view استفاده کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"safe and clear\";\n    std::cout << s;\n}\n",
        "safe and clear",
        "مراقب عمر شیء پایهٔ string_view باشید.",
        "cpp");

})();
