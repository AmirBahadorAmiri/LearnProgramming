(function () {
    const add = cppGroup("07. Literals, Constants and Type Deduction");

    add(146,
        "Integer Literals",
        "در این درس «Integer Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Integer Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Integer Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "// Focus: Integer Literals\n#include <iostream>\n\nint main() {\n    int value = 42;\n    std::cout << value;\n}\n",
        "42",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(147,
        "Decimal Literals",
        "در این درس «Decimal Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Decimal Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Decimal Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 123;\n    std::cout << value;\n}\n",
        "123",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(148,
        "Octal Literals",
        "در این درس «Octal Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Octal Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Octal Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 0123;\n    std::cout << value;\n}\n",
        "83",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(149,
        "Hexadecimal Literals",
        "در این درس «Hexadecimal Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Hexadecimal Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Hexadecimal Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 0xFF;\n    std::cout << value;\n}\n",
        "255",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(150,
        "Binary Literals",
        "در این درس «Binary Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Binary Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Binary Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 0b1010;\n    std::cout << value;\n}\n",
        "10",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(151,
        "Integer Literal Suffixes",
        "در این درس «Integer Literal Suffixes» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Integer Literal Suffixes: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Integer Literal Suffixes: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    unsigned u = 10U;\n    long long big = 100LL;\n    std::cout << u + big;\n}\n",
        "110",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(152,
        "Floating-Point Literals",
        "در این درس «Floating-Point Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Floating-Point Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Floating-Point Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    double a = 3.14;\n    float b = 1.5f;\n    long double c = 2.0L;\n    std::cout << a + b + c;\n}\n",
        "6.64",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(153,
        "Character Literals",
        "در این درس «Character Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Character Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Character Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    char letter = 'Z';\n    std::cout << letter;\n}\n",
        "Z",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(154,
        "String Literals",
        "در این درس «String Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["String Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "String Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    const char* text = \"hello\";\n    std::cout << text;\n}\n",
        "hello",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(155,
        "Boolean Literals",
        "در این درس «Boolean Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Boolean Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Boolean Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    bool yes = true, no = false;\n    std::cout << std::boolalpha << yes << \" \" << no;\n}\n",
        "true false",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(156,
        "nullptr Literal",
        "در این درس «nullptr Literal» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["nullptr Literal: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "nullptr Literal: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int* ptr = nullptr;\n    std::cout << std::boolalpha << (ptr == nullptr);\n}\n",
        "true",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(157,
        "Digit Separators",
        "در این درس «Digit Separators» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Digit Separators: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Digit Separators: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int million = 1'000'000;\n    std::cout << million;\n}\n",
        "1000000",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(158,
        "Escape Sequences in Literals",
        "در این درس «Escape Sequences in Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Escape Sequences in Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Escape Sequences in Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"a\\tb\\nnext\";\n}\n",
        "a\tb\nnext",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(159,
        "Raw String Literals",
        "در این درس «Raw String Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Raw String Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Raw String Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    const char* path = R\"(C:\\temp\\file)\";\n    std::cout << path;\n}\n",
        "C:\\temp\\file",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(160,
        "User-Defined Literals",
        "در این درس «User-Defined Literals» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["User-Defined Literals: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "User-Defined Literals: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nlong double operator\"\"_km(long double v) { return v * 1000.0L; }\nint main() { std::cout << 2.5_km; }\n",
        "2500",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(161,
        "Literal Operators",
        "در این درس «Literal Operators» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Literal Operators: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Literal Operators: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nconstexpr long long operator\"\"_k(unsigned long long v) { return static_cast<long long>(v) * 1000; }\nint main() { std::cout << 3_k; }\n",
        "3000",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(162,
        "const Expressions",
        "در این درس «const Expressions» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["const Expressions: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "const Expressions: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    constexpr int a = 2;\n    constexpr int b = 3;\n    std::cout << a + b;\n}\n",
        "5",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(163,
        "Constant Expressions",
        "در این درس «Constant Expressions» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Constant Expressions: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Constant Expressions: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nconstexpr int square(int x) { return x * x; }\nint main() { std::cout << square(4); }\n",
        "16",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(164,
        "constexpr",
        "در این درس «constexpr» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["constexpr: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "constexpr: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nconstexpr int factorial(int n) { return n <= 1 ? 1 : n * factorial(n - 1); }\nint main() { std::cout << factorial(5); }\n",
        "120",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(165,
        "consteval",
        "در این درس «consteval» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["consteval: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "consteval: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nconsteval int doubleIt(int x) { return x * 2; }\nint main() { std::cout << doubleIt(21); }\n",
        "42",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(166,
        "constinit",
        "در این درس «constinit» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["constinit: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "constinit: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nconstinit int counter = 10;\nint main() { std::cout << counter; }\n",
        "10",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(167,
        "auto Type Deduction",
        "در این درس «auto Type Deduction» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["auto Type Deduction: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "auto Type Deduction: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    auto value = 42;\n    std::cout << value;\n}\n",
        "42",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(168,
        "decltype",
        "در این درس «decltype» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["decltype: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "decltype: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    int value = 5;\n    decltype(value) copy = value + 1;\n    std::cout << copy;\n}\n",
        "6",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(169,
        "decltype(auto)",
        "در این درس «decltype(auto)» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["decltype(auto): لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "decltype(auto): auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint value = 9;\ndecltype(auto) get() { return value; }\nint main() { std::cout << get(); }\n",
        "9",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

    add(170,
        "Type Deduction Best Practices",
        "در این درس «Type Deduction Best Practices» را بررسی می‌کنیم؛ لیترال‌ها مقادیر ثابت در کد و ابزارهای استنتاج نوع، نوشتن کد را کوتاه‌تر می‌کنند.",
        ["Type Deduction Best Practices: لیترال‌های صحیح، اعشاری، کاراکتری و رشته‌ای با پسوند و جداکننده قابل تنظیم‌اند.", "Type Deduction Best Practices: auto و decltype نوع را از عبارت استنتاج می‌کنند و constexpr محاسبات زمان کامپایل می‌سازد.", "کاربرد عملی: برای مقادیر جادویی از ثابت‌های نام‌دار و constexpr استفاده کنید."],
        "#include <iostream>\n\nint main() {\n    auto count = 3;\n    std::cout << count;\n}\n",
        "3",
        "از auto در جاهایی که نوع صریح خوانایی را بیشتر می‌کند پرهیز کنید.",
        "cpp");

})();
