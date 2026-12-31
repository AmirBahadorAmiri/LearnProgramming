(function () {
    const add = cppGroup("26. Exception Handling");

    add(691,
        "Introduction to Exceptions",
        "در این درس «Introduction to Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Introduction to Exceptions: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Introduction to Exceptions: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { try { throw 5; } catch (int e) { std::cout << e; } }\n",
        "5",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(692,
        "Exception Handling Concepts",
        "در این درس «Exception Handling Concepts» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Exception Handling Concepts: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Exception Handling Concepts: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <exception>\n#include <iostream>\n#include <stdexcept>\n\nint main() { try { throw std::runtime_error(\"problem\"); } catch (const std::exception& e) { std::cout << e.what(); } }\n",
        "problem",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(693,
        "try Block",
        "در این درس «try Block» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["try Block: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "try Block: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { try { std::cout << \"inside try\"; } catch (...) { } }\n",
        "inside try",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(694,
        "catch Block",
        "در این درس «catch Block» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["catch Block: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "catch Block: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { try { throw 3; } catch (int value) { std::cout << \"caught \" << value; } }\n",
        "caught 3",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(695,
        "throw Expression",
        "در این درس «throw Expression» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["throw Expression: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "throw Expression: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { try { throw \"error\"; } catch (const char* e) { std::cout << e; } }\n",
        "error",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(696,
        "Standard Exception Classes",
        "در این درس «Standard Exception Classes» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Standard Exception Classes: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Standard Exception Classes: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <exception>\n#include <iostream>\n\n#include <stdexcept>\nint main() { try { throw std::runtime_error(\"standard\"); } catch (const std::exception& e) { std::cout << e.what(); } }\n",
        "standard",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(697,
        "std::exception",
        "در این درس «std::exception» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["std::exception: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "std::exception: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\n#include <exception>\nint main() { try { throw std::exception(); } catch (const std::exception&) { std::cout << \"std::exception\"; } }\n",
        "std::exception",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(698,
        "std::runtime_error",
        "در این درس «std::runtime_error» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["std::runtime_error: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "std::runtime_error: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\n#include <stdexcept>\nint main() { try { throw std::runtime_error(\"runtime\"); } catch (const std::runtime_error& e) { std::cout << e.what(); } }\n",
        "runtime",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(699,
        "std::logic_error",
        "در این درس «std::logic_error» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["std::logic_error: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "std::logic_error: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\n#include <stdexcept>\nint main() { try { throw std::logic_error(\"logic\"); } catch (const std::logic_error& e) { std::cout << e.what(); } }\n",
        "logic",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(700,
        "std::out_of_range",
        "در این درس «std::out_of_range» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["std::out_of_range: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "std::out_of_range: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\n#include <stdexcept>\nint main() { try { throw std::out_of_range(\"out\"); } catch (const std::out_of_range& e) { std::cout << e.what(); } }\n",
        "out",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(701,
        "std::invalid_argument",
        "در این درس «std::invalid_argument» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["std::invalid_argument: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "std::invalid_argument: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\n#include <stdexcept>\nint main() { try { throw std::invalid_argument(\"bad\"); } catch (const std::invalid_argument& e) { std::cout << e.what(); } }\n",
        "bad",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(702,
        "Multiple catch Blocks",
        "در این درس «Multiple catch Blocks» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Multiple catch Blocks: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Multiple catch Blocks: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { try { throw 2; } catch (const char*) { std::cout << \"text\"; } catch (int v) { std::cout << \"int \" << v; } }\n",
        "int 2",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(703,
        "Catch-All Handler",
        "در این درس «Catch-All Handler» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Catch-All Handler: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Catch-All Handler: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { try { throw 3.5; } catch (...) { std::cout << \"caught all\"; } }\n",
        "caught all",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(704,
        "Rethrowing Exceptions",
        "در این درس «Rethrowing Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Rethrowing Exceptions: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Rethrowing Exceptions: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { try { try { throw 1; } catch (...) { throw; } } catch (int v) { std::cout << v; } }\n",
        "1",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(705,
        "Nested Exceptions",
        "در این درس «Nested Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Nested Exceptions: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Nested Exceptions: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <stdexcept>\n#include <iostream>\n\n#include <exception>\nint main() { try { std::throw_with_nested(std::runtime_error(\"outer\")); } catch (const std::exception& e) { std::cout << e.what(); } }\n",
        "outer",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(706,
        "std::nested_exception",
        "در این درس «std::nested_exception» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["std::nested_exception: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "std::nested_exception: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\n#include <exception>\nstruct MyError : std::nested_exception {};\nint main() { try { throw MyError(); } catch (const std::nested_exception&) { std::cout << \"nested\"; } }\n",
        "nested",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(707,
        "Exception Specifications",
        "در این درس «Exception Specifications» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Exception Specifications: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Exception Specifications: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nvoid safe() noexcept { }\nint main() { safe(); std::cout << \"noexcept function\"; }\n",
        "noexcept function",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(708,
        "noexcept",
        "در این درس «noexcept» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["noexcept: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "noexcept: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint add(int a, int b) noexcept { return a + b; }\nint main() { std::cout << add(2, 3); }\n",
        "5",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(709,
        "noexcept Operator",
        "در این درس «noexcept Operator» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["noexcept Operator: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "noexcept Operator: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint add(int a, int b) noexcept { return a + b; }\nint main() { std::cout << std::boolalpha << noexcept(add(1, 2)); }\n",
        "true",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(710,
        "Exception Safety Guarantees",
        "در این درس «Exception Safety Guarantees» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Exception Safety Guarantees: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Exception Safety Guarantees: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Choose basic, strong, or no-throw guarantees for each operation.\";\n}\n",
        "Choose basic, strong, or no-throw guarantees for each operation.",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(711,
        "Basic Guarantee",
        "در این درس «Basic Guarantee» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Basic Guarantee: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Basic Guarantee: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Basic guarantee: program stays valid after an exception.\";\n}\n",
        "Basic guarantee: program stays valid after an exception.",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(712,
        "Strong Guarantee",
        "در این درس «Strong Guarantee» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Strong Guarantee: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Strong Guarantee: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint main() { int value = 5; try { int next = value + 1; value = next; } catch (...) { } std::cout << value; }\n",
        "6",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(713,
        "No-Throw Guarantee",
        "در این درس «No-Throw Guarantee» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["No-Throw Guarantee: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "No-Throw Guarantee: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nint value() noexcept { return 42; }\nint main() { std::cout << value(); }\n",
        "42",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(714,
        "Stack Unwinding",
        "در این درس «Stack Unwinding» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["Stack Unwinding: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "Stack Unwinding: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nstruct Guard { ~Guard() { std::cout << \"unwound\"; } };\nvoid fail() { Guard g; throw 1; }\nint main() { try { fail(); } catch (...) { } }\n",
        "unwound",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

    add(715,
        "RAII and Exceptions",
        "در این درس «RAII and Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و مسیر عادی برنامه را از خطا جدا می‌کنند.",
        ["RAII and Exceptions: try، catch و throw سازوکار اصلی هستند و کلاس‌های استاندارد استثنا در <stdexcept> هستند.", "RAII and Exceptions: noexcept، stack unwinding و تضمین‌های ایمنی استثنا رفتار منابع را کنترل می‌کنند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید و در سازنده‌ها/تخریب‌کننده‌ها از throw پرهیز نمایید."],
        "#include <iostream>\n\nstruct Lock { Lock() { std::cout << \"acquire \"; } ~Lock() { std::cout << \"release\"; } };\nint main() { try { Lock l; throw 1; } catch (...) { } }\n",
        "acquire release",
        "با RAII تضمین کنید منابع هنگام بازگشت یا استثنا آزاد شوند.",
        "cpp");

})();
