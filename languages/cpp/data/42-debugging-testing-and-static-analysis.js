(function () {
    const add = cppGroup("42. Debugging, Testing and Static Analysis");

    add(1161,
        "Debugging C++ Applications",
        "در این درس «Debugging C++ Applications» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Debugging C++ Applications: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Debugging C++ Applications: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app",
        "GNU gdb (GDB) 14.2\nReading symbols from ./app...",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1162,
        "Compiler Diagnostics",
        "در این درس «Compiler Diagnostics» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Compiler Diagnostics: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Compiler Diagnostics: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "// Focus: Compiler Diagnostics\ng++ -Wall main.cpp",
        "main.cpp:5:9: warning: unused variable 'x' [-Wunused-variable]",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1163,
        "Warning Levels",
        "در این درس «Warning Levels» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Warning Levels: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Warning Levels: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "g++ -Wall -Wextra -Wpedantic -Werror main.cpp",
        "(treats all enabled warnings as errors)",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1164,
        "Debug Builds",
        "در این درس «Debug Builds» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Debug Builds: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Debug Builds: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "cmake -S . -B build -DCMAKE_BUILD_TYPE=Debug && cmake --build build",
        "[100%] Built target app",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1165,
        "GDB",
        "در این درس «GDB» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["GDB: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "GDB: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb -q ./app -ex \"break main\" -ex run -ex next -ex quit",
        "Breakpoint 1 at main\nProgram received signal SIGTRAP",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1166,
        "LLDB",
        "در این درس «LLDB» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["LLDB: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "LLDB: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "lldb ./app -o \"breakpoint set -n main\" -o run -o quit",
        "(lldb) breakpoint set -n main\n(lldb) run",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1167,
        "Visual Studio Debugger",
        "در این درس «Visual Studio Debugger» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Visual Studio Debugger: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Visual Studio Debugger: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Visual Studio debugger attaches to MSVC debug builds with F5.\";\n}\n",
        "Visual Studio debugger attaches to MSVC debug builds with F5.",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1168,
        "Breakpoints",
        "در این درس «Breakpoints» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Breakpoints: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Breakpoints: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app -ex \"break main\" -ex run",
        "Breakpoint 1 at main",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1169,
        "Conditional Breakpoints",
        "در این درس «Conditional Breakpoints» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Conditional Breakpoints: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Conditional Breakpoints: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app -ex \"break main if i == 5\" -ex run",
        "Breakpoint 1 at main: condition i == 5",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1170,
        "Stepping Through Code",
        "در این درس «Stepping Through Code» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Stepping Through Code: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Stepping Through Code: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app -ex \"break main\" -ex run -ex next -ex step",
        "(steps line by line and into functions)",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1171,
        "Inspecting Variables",
        "در این درس «Inspecting Variables» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Inspecting Variables: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Inspecting Variables: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app -ex \"break main\" -ex run -ex \"print value\"",
        "$1 = 42",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1172,
        "Call Stack Inspection",
        "در این درس «Call Stack Inspection» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Call Stack Inspection: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Call Stack Inspection: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app -ex run -ex bt",
        "#0  main () at main.cpp:5\n#1  0x00007f... in __libc_start_main",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1173,
        "Watch Expressions",
        "در این درس «Watch Expressions» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Watch Expressions: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Watch Expressions: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app -ex \"watch value\" -ex continue",
        "Hardware watchpoint 2: value\nOld value = 0\nNew value = 42",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1174,
        "Core Dumps",
        "در این درس «Core Dumps» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Core Dumps: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Core Dumps: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "gdb ./app core",
        "Core was generated by ./app.\nProgram terminated with signal SIGSEGV",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1175,
        "Assertions",
        "در این درس «Assertions» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Assertions: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Assertions: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n#include <cassert>\n\nint main() {\n    assert(2 + 2 == 4);\n    std::cout << \"assertion passed\";\n}\n",
        "assertion passed",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1176,
        "static_assert",
        "در این درس «static_assert» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["static_assert: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "static_assert: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    static_assert(sizeof(int) >= 2, \"int too small\");\n    std::cout << \"compile-time check passed\";\n}\n",
        "compile-time check passed",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1177,
        "Unit Testing",
        "در این درس «Unit Testing» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Unit Testing: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Unit Testing: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <cassert>\nint add(int a, int b) { return a + b; }\nint main() { assert(add(2, 3) == 5); }\n",
        "all tests passed",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1178,
        "Integration Testing",
        "در این درس «Integration Testing» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Integration Testing: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Integration Testing: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Integration tests exercise multiple components together.\";\n}\n",
        "Integration tests exercise multiple components together.",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1179,
        "System Testing",
        "در این درس «System Testing» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["System Testing: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "System Testing: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"System tests verify the complete application behavior.\";\n}\n",
        "System tests verify the complete application behavior.",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1180,
        "Test-Driven Development",
        "در این درس «Test-Driven Development» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Test-Driven Development: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Test-Driven Development: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    // Red, green, refactor: write a failing test before the implementation.\n    std::cout << \"TDD cycle: red -> green -> refactor\";\n}\n",
        "TDD cycle: red -> green -> refactor",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1181,
        "GoogleTest",
        "در این درس «GoogleTest» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["GoogleTest: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "GoogleTest: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <gtest/gtest.h>\nint add(int a, int b) { return a + b; }\nTEST(MathTest, Add) { EXPECT_EQ(add(2, 3), 5); }\n",
        "[  PASSED  ] 1 test.",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1182,
        "Catch2",
        "در این درس «Catch2» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Catch2: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Catch2: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <catch2/catch_test_macros.hpp>\nint add(int a, int b) { return a + b; }\nTEST_CASE(\"add\") { REQUIRE(add(2, 3) == 5); }\n",
        "All tests passed (1 assertion in 1 test case)",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1183,
        "doctest",
        "در این درس «doctest» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["doctest: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "doctest: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#define DOCTEST_CONFIG_IMPLEMENT_WITH_MAIN\n#include <doctest/doctest.h>\nint add(int a, int b) { return a + b; }\nTEST_CASE(\"add\") { CHECK(add(2, 3) == 5); }\n",
        "test cases: 1 | 1 passed",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1184,
        "Test Fixtures",
        "در این درس «Test Fixtures» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Test Fixtures: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Test Fixtures: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <cassert>\nstruct Calculator { int value = 0; int add(int x) { return value += x; } };\nint main() { Calculator c; assert(c.add(2) == 2); assert(c.add(3) == 5); }\n",
        "fixture checks passed",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1185,
        "Mocking",
        "در این درس «Mocking» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Mocking: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Mocking: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Mocks replace external dependencies with controlled test doubles.\";\n}\n",
        "Mocks replace external dependencies with controlled test doubles.",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1186,
        "Code Coverage",
        "در این درس «Code Coverage» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Code Coverage: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Code Coverage: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "g++ --coverage main.cpp -o app && ./app && gcov main.cpp",
        "File 'main.cpp'\nLines executed:100.00% of 10",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1187,
        "Static Analysis",
        "در این درس «Static Analysis» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Static Analysis: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Static Analysis: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "clang-tidy main.cpp -- -std=c++20",
        "main.cpp:3:5: warning: variable is unused [clang-diagnostic-unused-variable]",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1188,
        "clang-tidy",
        "در این درس «clang-tidy» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["clang-tidy: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "clang-tidy: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "clang-tidy main.cpp --checks=bugprone-*,modernize-* -- -std=c++20",
        "Suppressed 0 warnings (0 in non-user code)",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1189,
        "Cppcheck",
        "در این درس «Cppcheck» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Cppcheck: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Cppcheck: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "cppcheck --enable=warning,style main.cpp",
        "Checking main.cpp ...\n1/1 files checked 100% done",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1190,
        "AddressSanitizer",
        "در این درس «AddressSanitizer» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["AddressSanitizer: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "AddressSanitizer: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "g++ -fsanitize=address -g main.cpp -o app && ./app",
        "ERROR: AddressSanitizer: heap-buffer-overflow",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1191,
        "UndefinedBehaviorSanitizer",
        "در این درس «UndefinedBehaviorSanitizer» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["UndefinedBehaviorSanitizer: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "UndefinedBehaviorSanitizer: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "g++ -fsanitize=undefined -g main.cpp -o app && ./app",
        "runtime error: signed integer overflow: 2147483647 + 1",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1192,
        "ThreadSanitizer",
        "در این درس «ThreadSanitizer» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["ThreadSanitizer: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "ThreadSanitizer: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "g++ -fsanitize=thread -g main.cpp -o app && ./app",
        "WARNING: ThreadSanitizer: data race",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1193,
        "MemorySanitizer",
        "در این درس «MemorySanitizer» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["MemorySanitizer: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "MemorySanitizer: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "clang++ -fsanitize=memory -g main.cpp -o app && ./app",
        "WARNING: MemorySanitizer: use-of-uninitialized-value",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1194,
        "Valgrind",
        "در این درس «Valgrind» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Valgrind: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Valgrind: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "valgrind --leak-check=full ./app",
        "HEAP SUMMARY:\n  in use at exit: 0 bytes in 0 blocks",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "bash");

    add(1195,
        "Fuzz Testing",
        "در این درس «Fuzz Testing» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Fuzz Testing: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Fuzz Testing: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Fuzzers feed malformed inputs to find crashes and hangs.\";\n}\n",
        "Fuzzers feed malformed inputs to find crashes and hangs.",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

    add(1196,
        "Benchmarking and Testing Best Practices",
        "در این درس «Benchmarking and Testing Best Practices» را بررسی می‌کنیم؛ اشکال‌زدایی، تست و تحلیل ایستا کیفیت و پایداری نرم‌افزار C++ را تضمین می‌کنند.",
        ["Benchmarking and Testing Best Practices: GDB، LLDB و دیباگر Visual Studio اجرای برنامه را کنترل و متغیرها/پشته را بررسی می‌کنند.", "Benchmarking and Testing Best Practices: GoogleTest، Catch2، doctest و sanitizerها تست و تشخیص خطا را پوشش می‌دهند.", "کاربرد عملی: با warningهای سخت‌گیرانه، تست‌های خودکار و sanitizerها خطاها را زود کشف کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Test edge cases, measure before optimizing, and keep sanitizers in CI.\";\n}\n",
        "Test edge cases, measure before optimizing, and keep sanitizers in CI.",
        "هر باگ را با یک تست بازتولیدکننده و سپس رفع ریشه‌ای مدیریت کنید.",
        "cpp");

})();
