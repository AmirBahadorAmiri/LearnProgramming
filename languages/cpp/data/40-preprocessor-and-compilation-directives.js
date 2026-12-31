(function () {
    const add = cppGroup("40. Preprocessor and Compilation Directives");

    add(1101,
        "C++ Preprocessor",
        "در این درس «C++ Preprocessor» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["C++ Preprocessor: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "C++ Preprocessor: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define VALUE 7\n    std::cout << VALUE;\n}\n",
        "7",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1102,
        "#include",
        "در این درس «#include» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#include: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#include: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\nint main() { std::cout << \"included\"; }\n",
        "included",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1103,
        "System Header Files",
        "در این درس «System Header Files» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["System Header Files: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "System Header Files: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\nint main() { std::cout << \"system header\"; }\n",
        "system header",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1104,
        "User-Defined Header Files",
        "در این درس «User-Defined Header Files» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["User-Defined Header Files: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "User-Defined Header Files: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "// config.h\n#define APP_NAME \"demo\"\n\n// main.cpp\n#include \"config.h\"\n#include <iostream>\nint main() { std::cout << APP_NAME; }\n",
        "demo",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1105,
        "Header Search Paths",
        "در این درس «Header Search Paths» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Header Search Paths: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Header Search Paths: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "g++ -Iinclude main.cpp -o app",
        "(searches include/ for user headers)",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "bash");

    add(1106,
        "#define",
        "در این درس «#define» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#define: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#define: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define ANSWER 42\n    std::cout << ANSWER;\n}\n",
        "42",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1107,
        "Object-Like Macros",
        "در این درس «Object-Like Macros» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Object-Like Macros: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Object-Like Macros: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define PI 3.14\n    std::cout << PI * 2;\n}\n",
        "6.28",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1108,
        "Function-Like Macros",
        "در این درس «Function-Like Macros» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Function-Like Macros: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Function-Like Macros: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define SQUARE(x) ((x) * (x))\n    std::cout << SQUARE(5);\n}\n",
        "25",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1109,
        "Macro Parameters",
        "در این درس «Macro Parameters» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Macro Parameters: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Macro Parameters: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define ADD(a, b) ((a) + (b))\n    std::cout << ADD(3, 4);\n}\n",
        "7",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1110,
        "Variadic Macros",
        "در این درس «Variadic Macros» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Variadic Macros: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Variadic Macros: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define PRINT_ALL(...) std::cout << #__VA_ARGS__\n    PRINT_ALL(1, 2, 3);\n}\n",
        "1, 2, 3",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1111,
        "Stringification Operator",
        "در این درس «Stringification Operator» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Stringification Operator: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Stringification Operator: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define TO_STRING(x) #x\n    std::cout << TO_STRING(hello);\n}\n",
        "hello",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1112,
        "Token-Pasting Operator",
        "در این درس «Token-Pasting Operator» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Token-Pasting Operator: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Token-Pasting Operator: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define CONCAT(a, b) a##b\n    int value12 = 7;\n    std::cout << CONCAT(value, 12);\n}\n",
        "7",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1113,
        "#undef",
        "در این درس «#undef» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#undef: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#undef: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define FLAG 1\n    #undef FLAG\n    #ifdef FLAG\n    std::cout << \"defined\";\n    #else\n    std::cout << \"undefined\";\n    #endif\n}\n",
        "undefined",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1114,
        "Conditional Compilation",
        "در این درس «Conditional Compilation» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Conditional Compilation: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Conditional Compilation: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define USE_FAST 1\n    #if USE_FAST\n    std::cout << \"fast\";\n    #else\n    std::cout << \"safe\";\n    #endif\n}\n",
        "fast",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1115,
        "#if",
        "در این درس «#if» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#if: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#if: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #if 2 + 2 == 4\n    std::cout << \"true branch\";\n    #endif\n}\n",
        "true branch",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1116,
        "#ifdef",
        "در این درس «#ifdef» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#ifdef: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#ifdef: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #define FEATURE 1\n    #ifdef FEATURE\n    std::cout << \"feature on\";\n    #endif\n}\n",
        "feature on",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1117,
        "#ifndef",
        "در این درس «#ifndef» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#ifndef: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#ifndef: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #ifndef MISSING\n    std::cout << \"not defined\";\n    #endif\n}\n",
        "not defined",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1118,
        "#elif",
        "در این درس «#elif» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#elif: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#elif: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #if 0\n    std::cout << \"zero\";\n    #elif 1\n    std::cout << \"one\";\n    #else\n    std::cout << \"other\";\n    #endif\n}\n",
        "one",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1119,
        "#else",
        "در این درس «#else» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#else: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#else: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #if 0\n    std::cout << \"yes\";\n    #else\n    std::cout << \"no\";\n    #endif\n}\n",
        "no",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1120,
        "#endif",
        "در این درس «#endif» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#endif: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#endif: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #if 1\n    std::cout << \"closed\";\n    #endif\n}\n",
        "closed",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1121,
        "#pragma",
        "در این درس «#pragma» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#pragma: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#pragma: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#pragma once\n// header guard via pragma\n",
        "implementation-defined optimization/hint",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1122,
        "#line",
        "در این درس «#line» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#line: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#line: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n#line 100\nint main() { std::cout << __LINE__; }\n",
        "100",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1123,
        "#error",
        "در این درس «#error» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#error: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#error: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #if 0\n    #error \"disabled compile-time error\"\n    #endif\n    std::cout << \"error directive skipped\";\n}\n",
        "error directive skipped",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1124,
        "#warning",
        "در این درس «#warning» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#warning: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#warning: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #if 0\n    #warning \"disabled compile-time warning\"\n    #endif\n    std::cout << \"warning directive skipped\";\n}\n",
        "warning directive skipped",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1125,
        "Predefined Macros",
        "در این درس «Predefined Macros» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Predefined Macros: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Predefined Macros: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << (__cplusplus >= 201103L);\n}\n",
        "1",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1126,
        "Include Guards",
        "در این درس «Include Guards» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Include Guards: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Include Guards: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "// widget.h\n#ifndef WIDGET_H\n#define WIDGET_H\nint widgetVersion();\n#endif\n",
        "prevents multiple inclusion",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1127,
        "#pragma once",
        "در این درس «#pragma once» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["#pragma once: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "#pragma once: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "// widget.h\n#pragma once\nint widgetVersion();\n",
        "prevents multiple inclusion",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1128,
        "Feature-Test Macros",
        "در این درس «Feature-Test Macros» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Feature-Test Macros: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Feature-Test Macros: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    #ifdef __cpp_constexpr\n    std::cout << (__cpp_constexpr >= 201603L);\n    #else\n    std::cout << 0;\n    #endif\n}\n",
        "1",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

    add(1129,
        "Preprocessor Best Practices",
        "در این درس «Preprocessor Best Practices» را بررسی می‌کنیم؛ پیش‌پردازندهٔ C++ متن کد را قبل از کامپایل پردازش می‌کند و امکانات شرطی و ماکرو دارد.",
        ["Preprocessor Best Practices: #include، #define، #if/#ifdef و #pragma دستورهای پرکاربرد پیش‌پردازنده هستند.", "Preprocessor Best Practices: include guard و #pragma once از ورود چندبارهٔ سرآیند جلوگیری می‌کنند.", "کاربرد عملی: از ماکروها فقط در موارد لازم استفاده کنید و به‌جای آن‌ها constexpr و inline را ترجیح دهید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"Prefer constexpr and inline over macros; parenthesize macro arguments.\";\n}\n",
        "Prefer constexpr and inline over macros; parenthesize macro arguments.",
        "نام ماکروها را یکتا و واضح انتخاب کنید و پرانتزگذاری را فراموش نکنید.",
        "cpp");

})();
