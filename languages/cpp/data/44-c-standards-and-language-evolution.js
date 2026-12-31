(function () {
    const add = cppGroup("44. C++ Standards and Language Evolution");

    add(1226,
        "C++ Standardization Process",
        "در این درس «C++ Standardization Process» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++ Standardization Process: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++ Standardization Process: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"WG21 drafts and publishes ISO C++ standards through committee papers.\";\n}\n",
        "WG21 drafts and publishes ISO C++ standards through committee papers.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1227,
        "ISO C++ Standards",
        "در این درس «ISO C++ Standards» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["ISO C++ Standards: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "ISO C++ Standards: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"ISO standards include C++98, C++03, C++11, C++14, C++17, C++20, and C++23.\";\n}\n",
        "ISO standards include C++98, C++03, C++11, C++14, C++17, C++20, and C++23.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1228,
        "C++98",
        "در این درس «C++98» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++98: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++98: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++98 standardized templates, exceptions, and the STL.\";\n}\n",
        "C++98 standardized templates, exceptions, and the STL.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1229,
        "C++03",
        "در این درس «C++03» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++03: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++03: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++03 was a bug-fix revision of C++98.\";\n}\n",
        "C++03 was a bug-fix revision of C++98.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1230,
        "C++11",
        "در این درس «C++11» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++11: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++11: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    auto value = 11;\n    std::cout << value;\n}\n",
        "11",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1231,
        "C++14",
        "در این درس «C++14» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++14: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++14: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nconstexpr int square(int x) { return x * x; }\nint main() { auto f = [](auto v) { return v + 1; }; std::cout << square(3) << \" \" << f(4); }\n",
        "9 5",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1232,
        "C++17",
        "در این درس «C++17» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++17: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++17: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <optional>\nint main() { std::optional<int> value = 17; std::cout << *value; }\n",
        "17",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1233,
        "C++20",
        "در این درس «C++20» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++20: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++20: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <std::integral T> T id(T v) { return v; }\nint main() { std::cout << id(20); }\n",
        "20",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1234,
        "C++23",
        "در این درس «C++23» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++23: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++23: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <expected>\n#include <iostream>\nint main() { std::expected<int, int> value = 23; std::cout << *value; }\n",
        "23",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1235,
        "C++26 Draft",
        "در این درس «C++26 Draft» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++26 Draft: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++26 Draft: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++26 draft adds reflection, contracts, and library improvements.\";\n}\n",
        "C++26 draft adds reflection, contracts, and library improvements.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1236,
        "C++29 Working Draft",
        "در این درس «C++29 Working Draft» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++29 Working Draft: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++29 Working Draft: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"The C++29 working draft is under active evolution by WG21.\";\n}\n",
        "The C++29 working draft is under active evolution by WG21.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1237,
        "C++11 Move Semantics",
        "در این درس «C++11 Move Semantics» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++11 Move Semantics: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++11 Move Semantics: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n#include <string>\n#include <utility>\n\nint main() {\n    std::string a = \"move me\";\n    std::string b = std::move(a);\n    std::cout << b;\n}\n",
        "move me",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1238,
        "C++11 Lambda Expressions",
        "در این درس «C++11 Lambda Expressions» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++11 Lambda Expressions: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++11 Lambda Expressions: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "// Focus: C++11 Lambda Expressions\n#include <iostream>\n\nint main() {\n    auto add = [](int a, int b) { return a + b; };\n    std::cout << add(3, 4);\n}\n",
        "7",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1239,
        "C++11 Smart Pointers",
        "در این درس «C++11 Smart Pointers» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++11 Smart Pointers: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++11 Smart Pointers: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n#include <memory>\n\nint main() {\n    auto p = std::make_unique<int>(11);\n    std::cout << *p;\n}\n",
        "11",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1240,
        "C++11 Range-Based for",
        "در این درس «C++11 Range-Based for» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++11 Range-Based for: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++11 Range-Based for: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    int values[] = {1, 2, 3};\n    for (int v : values) std::cout << v;\n}\n",
        "123",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1241,
        "C++11 Concurrency",
        "در این درس «C++11 Concurrency» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++11 Concurrency: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++11 Concurrency: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <thread>\nint main() { std::thread t([]{ std::cout << \"thread\"; }); t.join(); }\n",
        "thread",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1242,
        "C++14 Generic Lambdas",
        "در این درس «C++14 Generic Lambdas» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++14 Generic Lambdas: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++14 Generic Lambdas: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    auto twice = [](auto v) { return v + v; };\n    std::cout << twice(4) << \" \" << twice(1.5);\n}\n",
        "8 3",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1243,
        "C++14 Variable Templates",
        "در این درس «C++14 Variable Templates» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++14 Variable Templates: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++14 Variable Templates: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\ntemplate <typename T> constexpr T zero = T(0);\nint main() { std::cout << zero<int>; }\n",
        "0",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1244,
        "C++17 Structured Bindings",
        "در این درس «C++17 Structured Bindings» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++17 Structured Bindings: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++17 Structured Bindings: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <utility>\nint main() { auto [a, b] = std::make_pair(2, 5); std::cout << a + b; }\n",
        "7",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1245,
        "C++17 if constexpr",
        "در این درس «C++17 if constexpr» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++17 if constexpr: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++17 if constexpr: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <type_traits>\ntemplate <typename T> const char* kind() { if constexpr (std::is_integral_v<T>) return \"int\"; else return \"other\"; }\nint main() { std::cout << kind<int>(); }\n",
        "int",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1246,
        "C++17 std::optional and std::variant",
        "در این درس «C++17 std::optional and std::variant» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++17 std::optional and std::variant: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++17 std::optional and std::variant: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <optional>\n#include <variant>\nint main() { std::optional<int> o = 4; std::variant<int, double> v = 2.5; std::cout << *o << \" \" << std::get<double>(v); }\n",
        "4 2.5",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1247,
        "C++17 Filesystem Library",
        "در این درس «C++17 Filesystem Library» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++17 Filesystem Library: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++17 Filesystem Library: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "// Focus: C++17 Filesystem Library\n#include <iostream>\n#include <filesystem>\n#include <string>\n\nint main() {\n    std::filesystem::path p = std::filesystem::path(\"dir\") / \"file.txt\";\n    std::cout << p.filename().string();\n}\n",
        "file.txt",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1248,
        "C++20 Concepts",
        "در این درس «C++20 Concepts» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++20 Concepts: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++20 Concepts: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <concepts>\ntemplate <std::integral T> T twice(T v) { return v + v; }\nint main() { std::cout << twice(10); }\n",
        "20",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1249,
        "C++20 Ranges",
        "در این درس «C++20 Ranges» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++20 Ranges: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++20 Ranges: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n#include <vector>\n#include <ranges>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\n    for (int x : v | std::views::take(2)) std::cout << x;\n}\n",
        "12",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1250,
        "C++20 Coroutines",
        "در این درس «C++20 Coroutines» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++20 Coroutines: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++20 Coroutines: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++20 coroutines support co_await, co_yield, and co_return.\";\n}\n",
        "C++20 coroutines support co_await, co_yield, and co_return.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1251,
        "C++20 Modules",
        "در این درس «C++20 Modules» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++20 Modules: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++20 Modules: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++20 modules export and import declarations instead of textual includes.\";\n}\n",
        "C++20 modules export and import declarations instead of textual includes.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1252,
        "C++20 Three-Way Comparison",
        "در این درس «C++20 Three-Way Comparison» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++20 Three-Way Comparison: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++20 Three-Way Comparison: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\n#include <compare>\nstruct Num { int v; auto operator<=>(const Num&) const = default; };\nint main() { std::cout << std::boolalpha << (Num{2} < Num{3}); }\n",
        "true",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1253,
        "C++23 std::expected",
        "در این درس «C++23 std::expected» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++23 std::expected: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++23 std::expected: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <expected>\n#include <iostream>\nint main() { std::expected<int, const char*> r = 23; std::cout << *r; }\n",
        "23",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1254,
        "C++23 std::print",
        "در این درس «C++23 std::print» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++23 std::print: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++23 std::print: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <print>\nint main() { std::print(\"C++{}\", 23); }\n",
        "C++23",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1255,
        "C++23 Deducing this",
        "در این درس «C++23 Deducing this» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++23 Deducing this: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++23 Deducing this: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\nstruct Box { int value = 7; int get(this const Box& self) { return self.value; } };\nint main() { Box b; std::cout << b.get(); }\n",
        "7",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1256,
        "C++23 Multidimensional Subscript Operator",
        "در این درس «C++23 Multidimensional Subscript Operator» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++23 Multidimensional Subscript Operator: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++23 Multidimensional Subscript Operator: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\nstruct Grid { int data[2][2] = {{1, 2}, {3, 4}}; int& operator[](int r, int c) { return data[r][c]; } };\nint main() { Grid g; std::cout << g[1, 0]; }\n",
        "3",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1257,
        "C++23 Ranges Improvements",
        "در این درس «C++23 Ranges Improvements» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++23 Ranges Improvements: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++23 Ranges Improvements: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n#include <vector>\n#include <ranges>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4};\n    for (int x : v | std::views::filter([](int n) { return n % 2 == 0; })) std::cout << x;\n}\n",
        "24",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1258,
        "C++26 Draft Language Features",
        "در این درس «C++26 Draft Language Features» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++26 Draft Language Features: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++26 Draft Language Features: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++26 draft includes reflection, contracts, and pattern matching proposals.\";\n}\n",
        "C++26 draft includes reflection, contracts, and pattern matching proposals.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1259,
        "C++26 Draft Standard Library Features",
        "در این درس «C++26 Draft Standard Library Features» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["C++26 Draft Standard Library Features: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "C++26 Draft Standard Library Features: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"C++26 library work includes hazard pointers, RCU, and text encoding.\";\n}\n",
        "C++26 library work includes hazard pointers, RCU, and text encoding.",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

    add(1260,
        "Feature-Test Macros and Compiler Support",
        "در این درس «Feature-Test Macros and Compiler Support» را بررسی می‌کنیم؛ استانداردهای C++ از C++98 تا C++23 و پیش‌نویس‌های C++26/C++29 تکامل یافته‌اند.",
        ["Feature-Test Macros and Compiler Support: هر نسخه قابلیت‌های زبانی و کتابخانه‌ای جدیدی مانند move، lambda، concepts و coroutines افزوده است.", "Feature-Test Macros and Compiler Support: feature-test macros و جدول‌های پشتیبانی کامپایلر امکان تشخیص قابلیت‌ها را می‌دهند.", "کاربرد عملی: نسخهٔ استاندارد پروژه را در ابزار ساخت تعیین کنید و از قابلیت‌ها به‌صورت قابل‌حمل استفاده نمایید."],
        "#include <iostream>\n\nint main() {\n    #ifdef __cpp_lib_optional\n    std::cout << \"optional supported\";\n    #else\n    std::cout << \"optional unsupported\";\n    #endif\n}\n",
        "optional supported",
        "قبل از استفاده از قابلیت جدید، پشتیبانی کامپایلر هدف را بررسی کنید.",
        "cpp");

})();
