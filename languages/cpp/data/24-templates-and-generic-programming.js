(function () {
    const add = cppGroup("24. Templates and Generic Programming");

    add(619,
        "Introduction to Templates",
        "در این درس «Introduction to Templates» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Introduction to Templates: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Introduction to Templates: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> T identity(T value) { return value; }\nint main() { std::cout << identity(7) << \" \" << identity(1.5); }\n",
        "7 1.5",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(620,
        "Function Templates",
        "در این درس «Function Templates» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Function Templates: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Function Templates: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "// Focus: Function Templates\n#include <iostream>\n\ntemplate <typename T> T twice(T v) { return v + v; }\nint main() { std::cout << twice(4) << \" \" << twice(1.5); }\n",
        "8 3",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(621,
        "Class Templates",
        "در این درس «Class Templates» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Class Templates: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Class Templates: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> class Box { public: explicit Box(T v) : value(v) {} T get() const { return value; } private: T value; };\nint main() { Box<int> b(9); std::cout << b.get(); }\n",
        "9",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(622,
        "Variable Templates",
        "در این درس «Variable Templates» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Variable Templates: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Variable Templates: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> constexpr T pi = T(3.14159);\nint main() { std::cout << pi<double>; }\n",
        "3.14159",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(623,
        "Alias Templates",
        "در این درس «Alias Templates» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Alias Templates: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Alias Templates: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\ntemplate <typename T> using Pair = std::pair<T, T>;\nint main() { Pair<int> p{2, 3}; std::cout << p.first + p.second; }\n",
        "5",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(624,
        "Template Parameters",
        "در این درس «Template Parameters» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Parameters: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Parameters: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T, int N> T addN(T v) { return v + N; }\nint main() { std::cout << addN<int, 3>(4); }\n",
        "7",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(625,
        "Type Template Parameters",
        "در این درس «Type Template Parameters» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Type Template Parameters: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Type Template Parameters: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> T zero() { return T{}; }\nint main() { std::cout << zero<int>() << \" \" << zero<double>(); }\n",
        "0 0",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(626,
        "Non-Type Template Parameters",
        "در این درس «Non-Type Template Parameters» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Non-Type Template Parameters: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Non-Type Template Parameters: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <int N> int square() { return N * N; }\nint main() { std::cout << square<6>(); }\n",
        "36",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(627,
        "Template Template Parameters",
        "در این درس «Template Template Parameters» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Template Parameters: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Template Parameters: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <memory>\n#include <iostream>\n\n#include <vector>\ntemplate <template <typename, typename> class Container, typename T> class Wrapper { public: Container<T, std::allocator<T>> data; int size() const { return static_cast<int>(data.size()); } };\nint main() { Wrapper<std::vector, int> w; w.data.push_back(1); std::cout << w.size(); }\n",
        "1",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(628,
        "Multiple Template Parameters",
        "در این درس «Multiple Template Parameters» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Multiple Template Parameters: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Multiple Template Parameters: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename A, typename B> struct Pair { A first; B second; };\nint main() { Pair<int, double> p{2, 3.5}; std::cout << p.first + p.second; }\n",
        "5.5",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(629,
        "Default Template Arguments",
        "در این درس «Default Template Arguments» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Default Template Arguments: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Default Template Arguments: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T = int, int N = 3> T repeat() { return T(N); }\nint main() { std::cout << repeat(); }\n",
        "3",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(630,
        "Template Argument Deduction",
        "در این درس «Template Argument Deduction» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Argument Deduction: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Argument Deduction: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> T maxOf(T a, T b) { return a > b ? a : b; }\nint main() { std::cout << maxOf(3, 8); }\n",
        "8",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(631,
        "Explicit Template Arguments",
        "در این درس «Explicit Template Arguments» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Explicit Template Arguments: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Explicit Template Arguments: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> T castFrom(double v) { return static_cast<T>(v); }\nint main() { std::cout << castFrom<int>(3.9); }\n",
        "3",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(632,
        "Template Specialization",
        "در این درس «Template Specialization» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Specialization: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Specialization: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> struct Describe { static const char* text() { return \"general\"; } };\ntemplate <> struct Describe<int> { static const char* text() { return \"integer\"; } };\nint main() { std::cout << Describe<double>::text() << \" \" << Describe<int>::text(); }\n",
        "general integer",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(633,
        "Full Specialization",
        "در این درس «Full Specialization» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Full Specialization: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Full Specialization: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> struct Tag { static int id() { return 0; } };\ntemplate <> struct Tag<char> { static int id() { return 1; } };\nint main() { std::cout << Tag<char>::id(); }\n",
        "1",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(634,
        "Partial Specialization",
        "در این درس «Partial Specialization» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Partial Specialization: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Partial Specialization: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T, typename U> struct PairInfo { static int count() { return 2; } };\ntemplate <typename T> struct PairInfo<T, T> { static int count() { return 1; } };\nint main() { std::cout << PairInfo<int, double>::count() << \" \" << PairInfo<int, int>::count(); }\n",
        "2 1",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(635,
        "Member Template Functions",
        "در این درس «Member Template Functions» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Member Template Functions: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Member Template Functions: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\nstruct Printer { template <typename T> void show(T v) const { std::cout << v; } };\nint main() { Printer p; p.show(5); }\n",
        "5",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(636,
        "Member Class Templates",
        "در این درس «Member Class Templates» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Member Class Templates: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Member Class Templates: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\nstruct Outer { template <typename T> struct Inner { T value; }; };\nint main() { Outer::Inner<int> i{7}; std::cout << i.value; }\n",
        "7",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(637,
        "Template Inheritance",
        "در این درس «Template Inheritance» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Inheritance: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Inheritance: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> class Base { public: T value; };\nclass Derived : public Base<int> { public: Derived() { value = 6; } };\nint main() { Derived d; std::cout << d.value; }\n",
        "6",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(638,
        "Template Instantiation",
        "در این درس «Template Instantiation» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Instantiation: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Instantiation: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> T add(T a, T b) { return a + b; }\nint main() { std::cout << add(2, 3) << \" \" << add(1.5, 2.5); }\n",
        "5 4",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(639,
        "Implicit Instantiation",
        "در این درس «Implicit Instantiation» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Implicit Instantiation: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Implicit Instantiation: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> T triple(T v) { return v * 3; }\nint main() { std::cout << triple(4); }\n",
        "12",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(640,
        "Explicit Instantiation",
        "در این درس «Explicit Instantiation» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Explicit Instantiation: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Explicit Instantiation: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> T quad(T v) { return v * 4; }\ntemplate int quad<int>(int);\nint main() { std::cout << quad(3); }\n",
        "12",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(641,
        "Explicit Specialization",
        "در این درس «Explicit Specialization» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Explicit Specialization: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Explicit Specialization: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\ntemplate <typename T> struct SizeOf { static int bytes() { return static_cast<int>(sizeof(T)); } };\ntemplate <> struct SizeOf<char> { static int bytes() { return 1; } };\nint main() { std::cout << SizeOf<int>::bytes() << \" \" << SizeOf<char>::bytes(); }\n",
        "4 1",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(642,
        "Template Argument Substitution",
        "در این درس «Template Argument Substitution» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Argument Substitution: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Argument Substitution: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n#include <vector>\n\ntemplate <typename T> using Vector = std::vector<T>;\nint main() { Vector<int> v{1, 2, 3}; std::cout << v.size(); }\n",
        "3",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(643,
        "Dependent Names",
        "در این درس «Dependent Names» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Dependent Names: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Dependent Names: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n#include <vector>\n\ntemplate <typename T> struct Access { using Type = typename T::value_type; };\nint main() { Access<std::vector<int>>::Type n = 5; std::cout << n; }\n",
        "5",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(644,
        "typename Keyword",
        "در این درس «typename Keyword» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["typename Keyword: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "typename Keyword: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n#include <vector>\n\ntemplate <typename T> struct Extract { using Type = typename T::value_type; };\nint main() { Extract<std::vector<int>>::Type x = 3; std::cout << x; }\n",
        "3",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(645,
        "Template Keyword",
        "در این درس «Template Keyword» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Keyword: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Keyword: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\nstruct Holder { template <typename T> T get() const { return T(7); } };\ntemplate <typename T> T read(const Holder& h) { return h.template get<T>(); }\nint main() { Holder h; std::cout << read<int>(h); }\n",
        "7",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(646,
        "Two-Phase Name Lookup",
        "در این درس «Two-Phase Name Lookup» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Two-Phase Name Lookup: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Two-Phase Name Lookup: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Names are checked at template definition and instantiation time.\";\n}\n",
        "Names are checked at template definition and instantiation time.",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(647,
        "Variadic Templates",
        "در این درس «Variadic Templates» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Variadic Templates: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Variadic Templates: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "// Focus: Variadic Templates\n#include <iostream>\n\ntemplate <typename... Args> int countArgs(Args... args) { return sizeof...(args); }\nint main() { std::cout << countArgs(1, 2, 3); }\n",
        "3",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(648,
        "Parameter Packs",
        "در این درس «Parameter Packs» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Parameter Packs: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Parameter Packs: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "// Focus: Parameter Packs\n#include <iostream>\n\ntemplate <typename... Values> void printAll(Values... values) { (std::cout << ... << values); }\nint main() { printAll(1, 2, 3); }\n",
        "123",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(649,
        "Pack Expansion",
        "در این درس «Pack Expansion» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Pack Expansion: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Pack Expansion: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "// Focus: Pack Expansion\n#include <iostream>\n\ntemplate <typename... Values> int sum(Values... values) { return (values + ... + 0); }\nint main() { std::cout << sum(1, 2, 3, 4); }\n",
        "10",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(650,
        "Fold Expressions",
        "در این درس «Fold Expressions» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Fold Expressions: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Fold Expressions: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "// Focus: Fold Expressions\n#include <iostream>\n\ntemplate <typename... Values> int sum(Values... values) { return (values + ... + 0); }\nint main() { std::cout << sum(1, 2, 3, 4); }\n",
        "10",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(651,
        "Generic Programming",
        "در این درس «Generic Programming» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Generic Programming: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Generic Programming: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "// Focus: Generic Programming\n#include <iostream>\n\ntemplate <typename T>\nT twice(T value) { return value + value; }\nint main() {\n    std::cout << twice(5) << ' ' << twice(2.5);\n}\n",
        "10 5",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

    add(652,
        "Template Best Practices",
        "در این درس «Template Best Practices» را بررسی می‌کنیم؛ قالب‌ها (template) برنامه‌نویسی جنریک و کد بدون وابستگی به نوع مشخص را ممکن می‌کنند.",
        ["Template Best Practices: قالب‌های تابع، کلاس، متغیر و alias با پارامترهای نوعی و غیرنوعی تعریف می‌شوند.", "Template Best Practices: استنتاج آرگومان، تخصص‌دهی و instantiation قواعد اصلی قالب‌ها هستند.", "کاربرد عملی: از template برای الگوریتم‌ها و ساختارهای دادهٔ عمومی استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Keep templates readable and constrain them with clear requirements.\";\n}\n",
        "Keep templates readable and constrain them with clear requirements.",
        "کد قالبی را در سرآیندها تعریف کنید و از تکرار منطق پرهیز نمایید.",
        "cpp");

})();
