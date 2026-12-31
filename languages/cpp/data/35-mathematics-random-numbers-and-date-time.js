(function () {
    const add = cppGroup("35. Mathematics, Random Numbers and Date/Time");

    add(956,
        "C++ Mathematics",
        "در این درس «C++ Mathematics» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["C++ Mathematics: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "C++ Mathematics: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::sqrt(16.0);\n}\n",
        "4",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(957,
        "<cmath> Header",
        "در این درس «<cmath> Header» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["<cmath> Header: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "<cmath> Header: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::ceil(2.1);\n}\n",
        "3",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(958,
        "Mathematical Constants",
        "در این درس «Mathematical Constants» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Mathematical Constants: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Mathematical Constants: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <numbers>\n\nint main() {\n    std::cout << std::numbers::pi;\n}\n",
        "3.14159",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(959,
        "std::abs",
        "در این درس «std::abs» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::abs: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::abs: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::abs(-7.5);\n}\n",
        "7.5",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(960,
        "std::sqrt",
        "در این درس «std::sqrt» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::sqrt: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::sqrt: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::sqrt(81.0);\n}\n",
        "9",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(961,
        "std::pow",
        "در این درس «std::pow» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::pow: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::pow: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::pow(2.0, 5.0);\n}\n",
        "32",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(962,
        "std::floor",
        "در این درس «std::floor» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::floor: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::floor: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::floor(3.9);\n}\n",
        "3",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(963,
        "std::ceil",
        "در این درس «std::ceil» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::ceil: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::ceil: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::ceil(3.1);\n}\n",
        "4",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(964,
        "std::round",
        "در این درس «std::round» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::round: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::round: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::round(3.6);\n}\n",
        "4",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(965,
        "std::sin and std::cos",
        "در این درس «std::sin and std::cos» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::sin and std::cos: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::sin and std::cos: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::sin(0.0) << \" \" << std::cos(0.0);\n}\n",
        "0 1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(966,
        "std::tan",
        "در این درس «std::tan» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::tan: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::tan: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::tan(0.0);\n}\n",
        "0",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(967,
        "std::log and std::exp",
        "در این درس «std::log and std::exp» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::log and std::exp: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::log and std::exp: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <cmath>\n\nint main() {\n    std::cout << std::log(1.0) << \" \" << std::exp(0.0);\n}\n",
        "0 1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(968,
        "Floating-Point Precision",
        "در این درس «Floating-Point Precision» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Floating-Point Precision: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Floating-Point Precision: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <iomanip>\n\nint main() {\n    std::cout << std::fixed << std::setprecision(3) << 3.14159;\n}\n",
        "3.142",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(969,
        "Numerical Limits",
        "در این درس «Numerical Limits» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Numerical Limits: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Numerical Limits: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "// Focus: Numerical Limits\n#include <iostream>\n#include <limits>\n\nint main() {\n    std::cout << std::numeric_limits<int>::max();\n}\n",
        "2147483647",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(970,
        "Complex Numbers",
        "در این درس «Complex Numbers» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Complex Numbers: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Complex Numbers: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <complex>\n#include <cmath>\n\nint main() {\n    std::complex<double> z(3.0, 4.0);\n    std::cout << std::abs(z);\n}\n",
        "5",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(971,
        "std::complex",
        "در این درس «std::complex» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::complex: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::complex: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <complex>\n\nint main() {\n    std::complex<double> z(2.0, 3.0);\n    std::cout << z.real() + z.imag();\n}\n",
        "5",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(972,
        "Random Number Generation",
        "در این درس «Random Number Generation» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Random Number Generation: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Random Number Generation: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <random>\n\nint main() {\n    std::mt19937 gen(42);\n    auto value = gen() % 100;\n    std::cout << (value < 100);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(973,
        "<random> Header",
        "در این درس «<random> Header» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["<random> Header: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "<random> Header: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <random>\n\nint main() {\n    std::mt19937 gen(1);\n    std::cout << (gen.min() < gen.max());\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(974,
        "Random Engines",
        "در این درس «Random Engines» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Random Engines: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Random Engines: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <random>\n\nint main() {\n    std::mt19937 gen(7);\n    std::cout << (gen() != 0);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(975,
        "Random Number Distributions",
        "در این درس «Random Number Distributions» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Random Number Distributions: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Random Number Distributions: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <random>\n\nint main() {\n    std::mt19937 gen(42);\n    std::uniform_int_distribution<int> dist(1, 6);\n    int roll = dist(gen);\n    std::cout << (roll >= 1 && roll <= 6);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(976,
        "Uniform Distributions",
        "در این درس «Uniform Distributions» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Uniform Distributions: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Uniform Distributions: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <random>\n\nint main() {\n    std::mt19937 gen(3);\n    std::uniform_real_distribution<double> dist(0.0, 1.0);\n    double x = dist(gen);\n    std::cout << (x >= 0.0 && x < 1.0);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(977,
        "Normal Distributions",
        "در این درس «Normal Distributions» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Normal Distributions: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Normal Distributions: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <random>\n\nint main() {\n    std::mt19937 gen(5);\n    std::normal_distribution<double> dist(0.0, 1.0);\n    double x = dist(gen);\n    std::cout << (x > -10.0 && x < 10.0);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(978,
        "Random Seed Generation",
        "در این درس «Random Seed Generation» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Random Seed Generation: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Random Seed Generation: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <random>\n\nint main() {\n    std::random_device rd;\n    std::mt19937 gen(rd());\n    std::uniform_int_distribution<int> dist(1, 6);\n    int roll = dist(gen);\n    std::cout << (roll >= 1 && roll <= 6);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(979,
        "Chrono Library",
        "در این درس «Chrono Library» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Chrono Library: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Chrono Library: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    auto duration = std::chrono::seconds(5);\n    std::cout << duration.count();\n}\n",
        "5",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(980,
        "std::chrono",
        "در این درس «std::chrono» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["std::chrono: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "std::chrono: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    auto time = std::chrono::milliseconds(1500);\n    std::cout << time.count();\n}\n",
        "1500",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(981,
        "Durations",
        "در این درس «Durations» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Durations: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Durations: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    std::chrono::minutes m(2);\n    auto seconds = std::chrono::duration_cast<std::chrono::seconds>(m);\n    std::cout << seconds.count();\n}\n",
        "120",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(982,
        "Time Points",
        "در این درس «Time Points» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Time Points: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Time Points: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    std::chrono::system_clock::time_point epoch;\n    std::cout << epoch.time_since_epoch().count();\n}\n",
        "0",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(983,
        "Clocks",
        "در این درس «Clocks» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Clocks: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Clocks: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    auto now = std::chrono::steady_clock::now();\n    std::cout << (now.time_since_epoch().count() >= 0);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(984,
        "System Clock",
        "در این درس «System Clock» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["System Clock: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "System Clock: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    auto now = std::chrono::system_clock::now();\n    std::cout << (now.time_since_epoch().count() > 0);\n}\n",
        "1",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(985,
        "Steady Clock",
        "در این درس «Steady Clock» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Steady Clock: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Steady Clock: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    std::chrono::steady_clock::duration d = std::chrono::seconds(3);\n    std::cout << std::chrono::duration_cast<std::chrono::seconds>(d).count();\n}\n",
        "3",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(986,
        "Calendar and Time-Zone Support",
        "در این درس «Calendar and Time-Zone Support» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Calendar and Time-Zone Support: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Calendar and Time-Zone Support: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n\nint main() {\n    std::chrono::year_month_day date{std::chrono::year{2024}, std::chrono::January, std::chrono::day{15}};\n    std::cout << static_cast<int>(date.year());\n}\n",
        "2024",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

    add(987,
        "Formatting Dates and Times",
        "در این درس «Formatting Dates and Times» را بررسی می‌کنیم؛ کتابخانهٔ ریاضی، اعداد تصادفی و chrono محاسبات و زمان‌بندی را پوشش می‌دهند.",
        ["Formatting Dates and Times: cmath توابع ریاضی و complex اعداد مختلط را فراهم می‌کند.", "Formatting Dates and Times: random موتورها و توزیع‌ها و chrono مدت‌زمان، نقطهٔ زمانی و ساعت‌ها را مدل می‌کند.", "کاربرد عملی: برای اعداد تصادفی از seed با کیفیت و توزیع مناسب استفاده کنید."],
        "#include <iostream>\n#include <chrono>\n#include <format>\n\nint main() {\n    std::chrono::year_month_day date{std::chrono::year{2024}, std::chrono::January, std::chrono::day{15}};\n    std::cout << std::format(\"{:%Y-%m-%d}\", date);\n}\n",
        "2024-01-15",
        "از clockهای steady برای اندازه‌گیری زمان و system_clock برای زمان تقویمی استفاده کنید.",
        "cpp");

})();
