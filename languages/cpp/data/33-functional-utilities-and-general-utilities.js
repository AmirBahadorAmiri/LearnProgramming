(function () {
    const add = cppGroup("33. Functional Utilities and General Utilities");

    add(900,
        "Function Objects",
        "در این درس «Function Objects» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["Function Objects: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "Function Objects: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "// Focus: Function Objects\n#include <iostream>\n\nint main() {\n    struct Square { int operator()(int x) const { return x * x; } };\nstd::cout << Square{}(5);\n}\n",
        "25",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(901,
        "Function Object Types",
        "در این درس «Function Object Types» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["Function Object Types: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "Function Object Types: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <functional>\n\nint main() {\n    std::greater<int> cmp;\n    std::cout << std::boolalpha << cmp(5, 2);\n}\n",
        "true",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(902,
        "std::function",
        "در این درس «std::function» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::function: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::function: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "// Focus: std::function\n#include <iostream>\n#include <functional>\n\nint main() {\n    std::function<int(int)> square = [](int x) { return x * x; };\n    std::cout << square(5);\n}\n",
        "25",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(903,
        "std::move_only_function",
        "در این درس «std::move_only_function» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::move_only_function: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::move_only_function: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <functional>\n#include <iostream>\nint main() {\n    std::move_only_function<int(int)> f = [](int x) { return x + 1; };\n    std::cout << f(4);\n}\n",
        "5",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(904,
        "std::bind",
        "در این درس «std::bind» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::bind: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::bind: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <functional>\n\nint main() {\n    auto add10 = std::bind(std::plus<int>(), std::placeholders::_1, 10);\n    std::cout << add10(5);\n}\n",
        "15",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(905,
        "std::invoke",
        "در این درس «std::invoke» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::invoke: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::invoke: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <functional>\n\nint main() {\n    auto square = [](int x) { return x * x; };\n    std::cout << std::invoke(square, 6);\n}\n",
        "36",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(906,
        "std::reference_wrapper",
        "در این درس «std::reference_wrapper» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::reference_wrapper: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::reference_wrapper: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <functional>\n\nint main() {\n    int value = 5;\n    std::reference_wrapper<int> ref = std::ref(value);\n    ref.get() = 9;\n    std::cout << value;\n}\n",
        "9",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(907,
        "std::mem_fn",
        "در این درس «std::mem_fn» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::mem_fn: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::mem_fn: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <functional>\nstruct Box { int value = 7; int get() const { return value; } };\nint main() { auto fn = std::mem_fn(&Box::get); Box b; std::cout << fn(b); }\n",
        "7",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(908,
        "std::hash",
        "در این درس «std::hash» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::hash: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::hash: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <functional>\n\nint main() {\n    std::hash<int> h;\n    std::cout << (h(42) == h(42));\n}\n",
        "1",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(909,
        "std::optional",
        "در این درس «std::optional» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::optional: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::optional: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <optional>\n\nint main() {\n    std::optional<int> value = 5;\n    std::cout << value.value_or(0);\n}\n",
        "5",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(910,
        "std::variant",
        "در این درس «std::variant» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::variant: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::variant: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <variant>\n#include <string>\n\nint main() {\n    std::variant<int, std::string> v = 7;\n    std::cout << std::get<int>(v);\n}\n",
        "7",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(911,
        "std::any",
        "در این درس «std::any» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::any: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::any: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <any>\n\nint main() {\n    std::any value = 42;\n    std::cout << std::any_cast<int>(value);\n}\n",
        "42",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(912,
        "std::expected",
        "در این درس «std::expected» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::expected: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::expected: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <expected>\n#include <iostream>\nint main() {\n    std::expected<int, const char*> result = 9;\n    std::cout << result.value();\n}\n",
        "9",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(913,
        "std::tuple",
        "در این درس «std::tuple» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::tuple: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::tuple: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <tuple>\n#include <string>\n\nint main() {\n    std::tuple<int, std::string> t{3, \"C++\"};\n    std::cout << std::get<0>(t) << \" \" << std::get<1>(t);\n}\n",
        "3 C++",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(914,
        "std::pair",
        "در این درس «std::pair» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::pair: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::pair: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "// Focus: std::pair\n#include <iostream>\n#include <utility>\n\nint main() {\n    std::pair<int, int> p{3, 4};\nstd::cout << p.first + p.second;\n}\n",
        "7",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(915,
        "std::tie",
        "در این درس «std::tie» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::tie: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::tie: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <tuple>\n#include <utility>\n\nint main() {\n    int a = 0, b = 0;\n    std::tie(a, b) = std::make_pair(2, 5);\n    std::cout << a + b;\n}\n",
        "7",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(916,
        "std::ignore",
        "در این درس «std::ignore» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::ignore: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::ignore: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <tuple>\n#include <utility>\n\nint main() {\n    int a = 0;\n    std::tie(a, std::ignore) = std::make_pair(4, 9);\n    std::cout << a;\n}\n",
        "4",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(917,
        "std::apply",
        "در این درس «std::apply» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::apply: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::apply: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <tuple>\n#include <utility>\n\nint main() {\n    auto add = [](int a, int b) { return a + b; };\n    std::cout << std::apply(add, std::make_tuple(3, 4));\n}\n",
        "7",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(918,
        "std::visit",
        "در این درس «std::visit» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::visit: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::visit: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <variant>\n#include <string>\nstruct Visitor { std::string operator()(int x) const { return std::to_string(x); } std::string operator()(const std::string& s) const { return s; } };\nint main() { std::variant<int, std::string> v = std::string(\"hi\"); std::cout << std::visit(Visitor{}, v); }\n",
        "hi",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(919,
        "std::monostate",
        "در این درس «std::monostate» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::monostate: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::monostate: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <variant>\n\nint main() {\n    std::variant<std::monostate, int> v;\n    std::cout << std::holds_alternative<std::monostate>(v);\n}\n",
        "1",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(920,
        "std::swap",
        "در این درس «std::swap» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::swap: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::swap: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <utility>\n\nint main() {\n    int a = 1, b = 2;\n    std::swap(a, b);\n    std::cout << a << b;\n}\n",
        "21",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(921,
        "std::exchange",
        "در این درس «std::exchange» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::exchange: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::exchange: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <utility>\n\nint main() {\n    int value = 1;\n    int old = std::exchange(value, 5);\n    std::cout << old << \" \" << value;\n}\n",
        "1 5",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(922,
        "std::forward",
        "در این درس «std::forward» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::forward: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::forward: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\nvoid show(int&) { std::cout << \"lvalue\"; }\nvoid show(int&&) { std::cout << \"rvalue\"; }\ntemplate <typename T> void relay(T&& value) { show(std::forward<T>(value)); }\nint main() { int x = 1; relay(x); }\n",
        "lvalue",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(923,
        "std::move",
        "در این درس «std::move» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::move: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::move: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\n#include <string>\nint main() { std::string a = \"moved\"; std::string b = std::move(a); std::cout << b; }\n",
        "moved",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(924,
        "Perfect Forwarding",
        "در این درس «Perfect Forwarding» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["Perfect Forwarding: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "Perfect Forwarding: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\nvoid take(int&) { std::cout << \"left\"; }\nvoid take(int&&) { std::cout << \"right\"; }\ntemplate <typename T> void forwardTo(T&& v) { take(std::forward<T>(v)); }\nint main() { forwardTo(5); }\n",
        "right",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(925,
        "std::initializer_list",
        "در این درس «std::initializer_list» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::initializer_list: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::initializer_list: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <initializer_list>\n\nint main() {\n    auto sum = [](std::initializer_list<int> values) { int total = 0; for (int v : values) total += v; return total; };\n    std::cout << sum({1, 2, 3});\n}\n",
        "6",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(926,
        "std::source_location",
        "در این درس «std::source_location» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::source_location: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::source_location: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <source_location>\nint main() { auto loc = std::source_location::current(); std::cout << (loc.line() > 0); }\n",
        "1",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(927,
        "std::bit_cast",
        "در این درس «std::bit_cast» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::bit_cast: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::bit_cast: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <bit>\nint main() { float value = std::bit_cast<float>(0x3f800000u); std::cout << value; }\n",
        "1",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(928,
        "std::to_underlying",
        "در این درس «std::to_underlying» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::to_underlying: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::to_underlying: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\nenum class Mode { Read = 2 };\nint main() { std::cout << std::to_underlying(Mode::Read); }\n",
        "2",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(929,
        "std::cmp_equal and Integer Comparisons",
        "در این درس «std::cmp_equal and Integer Comparisons» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::cmp_equal and Integer Comparisons: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::cmp_equal and Integer Comparisons: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\nint main() { std::cout << std::boolalpha << std::cmp_equal(2, 2); }\n",
        "true",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(930,
        "std::in_range",
        "در این درس «std::in_range» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::in_range: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::in_range: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n\n#include <utility>\nint main() { std::cout << std::boolalpha << std::in_range<int>(5); }\n",
        "true",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(931,
        "std::format",
        "در این درس «std::format» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::format: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::format: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <format>\n#include <string>\n\nint main() {\n    std::string text = std::format(\"{} + {} = {}\", 2, 3, 5);\n    std::cout << text;\n}\n",
        "2 + 3 = 5",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(932,
        "std::print and std::println",
        "در این درس «std::print and std::println» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::print and std::println: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::print and std::println: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <print>\nint main() {\n    std::println(\"hello {}\", 5);\n}\n",
        "hello 5",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(933,
        "std::stacktrace",
        "در این درس «std::stacktrace» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::stacktrace: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::stacktrace: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <stacktrace>\n#include <iostream>\nint main() {\n    auto trace = std::stacktrace::current();\n    std::cout << (trace.size() > 0);\n}\n",
        "1",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

    add(934,
        "std::utility Best Practices",
        "در این درس «std::utility Best Practices» را بررسی می‌کنیم؛ ابزارهای تابعی و عمومی C++ کد را کوتاه‌تر، امن‌تر و گویاتر می‌کنند.",
        ["std::utility Best Practices: std::function، lambda، optional، variant، any، tuple و expected انواع پرکاربردند.", "std::utility Best Practices: std::format، std::print، source_location و bit_cast امکانات جدیدتر استاندارد هستند.", "کاربرد عملی: از optional به‌جای اشاره‌گر خام برای مقدار اختیاری و از variant برای نوع‌های محدود استفاده کنید."],
        "#include <iostream>\n#include <utility>\n\nint main() {\n    int value = 5;\n    int&& ref = std::move(value);\n    std::cout << ref;\n}\n",
        "5",
        "از std::move در جایی که واقعاً انتقال لازم است استفاده کنید.",
        "cpp");

})();
