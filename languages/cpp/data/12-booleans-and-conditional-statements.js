(function () {
    const add = cppGroup("12. Booleans and Conditional Statements");

    add(287,
        "Boolean Values",
        "در این درس «Boolean Values» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Boolean Values: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Boolean Values: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << std::boolalpha << true << \" \" << false;\n}\n",
        "true false",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(288,
        "Boolean Variables",
        "در این درس «Boolean Variables» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Boolean Variables: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Boolean Variables: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "// Focus: Boolean Variables\n#include <iostream>\n\nint main() {\n    bool ready = true;\n    std::cout << std::boolalpha << ready;\n}\n",
        "true",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(289,
        "Boolean Expressions",
        "در این درس «Boolean Expressions» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Boolean Expressions: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Boolean Expressions: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int age = 18;\n    std::cout << std::boolalpha << (age >= 18);\n}\n",
        "true",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(290,
        "Boolean Comparisons",
        "در این درس «Boolean Comparisons» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Boolean Comparisons: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Boolean Comparisons: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << std::boolalpha << (5 == 5) << \" \" << (5 != 5);\n}\n",
        "true false",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(291,
        "if Statement",
        "در این درس «if Statement» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["if Statement: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "if Statement: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    if (5 > 2) std::cout << \"yes\";\n}\n",
        "yes",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(292,
        "if...else Statement",
        "در این درس «if...else Statement» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["if...else Statement: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "if...else Statement: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int n = 0;\n    if (n > 0) std::cout << \"positive\";\n    else std::cout << \"not positive\";\n}\n",
        "not positive",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(293,
        "else if Statement",
        "در این درس «else if Statement» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["else if Statement: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "else if Statement: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int score = 75;\n    if (score >= 90) std::cout << \"A\";\n    else if (score >= 70) std::cout << \"B\";\n    else std::cout << \"C\";\n}\n",
        "B",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(294,
        "Nested if Statements",
        "در این درس «Nested if Statements» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Nested if Statements: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Nested if Statements: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int age = 20;\n    bool member = true;\n    if (age >= 18) { if (member) std::cout << \"adult member\"; }\n}\n",
        "adult member",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(295,
        "Logical Conditions",
        "در این درس «Logical Conditions» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Logical Conditions: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Logical Conditions: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    bool ready = true, valid = true;\n    std::cout << std::boolalpha << (ready && valid);\n}\n",
        "true",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(296,
        "Conditional Operator",
        "در این درس «Conditional Operator» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Conditional Operator: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Conditional Operator: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "// Focus: Conditional Operator\n#include <iostream>\n\nint main() {\n    int age = 20;\n    std::cout << (age >= 18 ? \"adult\" : \"minor\");\n}\n",
        "adult",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(297,
        "Ternary Operator",
        "در این درس «Ternary Operator» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Ternary Operator: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Ternary Operator: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int n = 7;\n    std::cout << (n % 2 == 0 ? \"even\" : \"odd\");\n}\n",
        "odd",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(298,
        "switch Statement",
        "در این درس «switch Statement» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["switch Statement: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "switch Statement: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int day = 2;\n    switch (day) { case 2: std::cout << \"Tuesday\"; break; default: std::cout << \"Other\"; }\n}\n",
        "Tuesday",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(299,
        "case Labels",
        "در این درس «case Labels» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["case Labels: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "case Labels: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int choice = 1;\n    switch (choice) { case 1: std::cout << \"one\"; break; default: std::cout << \"other\"; }\n}\n",
        "one",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(300,
        "default Label",
        "در این درس «default Label» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["default Label: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "default Label: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int choice = 9;\n    switch (choice) { case 1: std::cout << \"one\"; break; default: std::cout << \"default\"; }\n}\n",
        "default",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(301,
        "break in switch",
        "در این درس «break in switch» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["break in switch: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "break in switch: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    switch (2) { case 1: std::cout << \"one\"; break; case 2: std::cout << \"two\"; break; }\n}\n",
        "two",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(302,
        "Fallthrough Behavior",
        "در این درس «Fallthrough Behavior» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Fallthrough Behavior: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Fallthrough Behavior: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int n = 1;\n    switch (n) { case 1: std::cout << \"1\"; [[fallthrough]]; case 2: std::cout << \"2\"; break; }\n}\n",
        "12",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(303,
        "Nested switch Statements",
        "در این درس «Nested switch Statements» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Nested switch Statements: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Nested switch Statements: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    int a = 1, b = 2;\n    switch (a) { case 1: switch (b) { case 2: std::cout << \"1-2\"; break; } break; }\n}\n",
        "1-2",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(304,
        "switch with Enumerations",
        "در این درس «switch with Enumerations» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["switch with Enumerations: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "switch with Enumerations: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nenum class Color { Red, Green, Blue };\nint main() { Color c = Color::Green; switch (c) { case Color::Red: std::cout << \"red\"; break; case Color::Green: std::cout << \"green\"; break; default: std::cout << \"blue\"; } }\n",
        "green",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(305,
        "Pattern Matching Concepts",
        "در این درس «Pattern Matching Concepts» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Pattern Matching Concepts: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Pattern Matching Concepts: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <variant>\n#include <iostream>\n\nint main() {\n    // C++ uses switch, if, and std::visit instead of built-in pattern matching.\n    std::cout << \"pattern matching style with control flow\";\n}\n",
        "pattern matching style with control flow",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(306,
        "if constexpr",
        "در این درس «if constexpr» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["if constexpr: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "if constexpr: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n#include <type_traits>\n\ntemplate <typename T>\nvoid show(T v) { if constexpr (std::is_integral_v<T>) std::cout << \"integer\"; else std::cout << \"other\"; }\nint main() { show(5); }\n",
        "integer",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(307,
        "if consteval",
        "در این درس «if consteval» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["if consteval: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "if consteval: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nconstexpr int value(bool runtime) {\n    if consteval { return 42; }\n    else { return runtime ? 7 : 0; }\n}\nint main() { std::cout << value(true); }\n",
        "42",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

    add(308,
        "Conditional Best Practices",
        "در این درس «Conditional Best Practices» را بررسی می‌کنیم؛ شرط‌ها و بولی‌ها تصمیم‌گیری در برنامه را ممکن می‌کنند.",
        ["Conditional Best Practices: if، else if، switch و عملگر شرطی مسیر اجرای برنامه را انتخاب می‌کنند.", "Conditional Best Practices: مقایسه‌ها، عملگرهای منطقی و ارزیابی کوتاه‌مدت پایهٔ شرط‌ها هستند.", "کاربرد عملی: شرط‌ها را ساده نگه دارید و حالت پیش‌فرض switch را فراموش نکنید."],
        "#include <iostream>\n\nint main() {\n    bool valid = true;\n    std::cout << (valid ? \"proceed\" : \"stop\");\n}\n",
        "proceed",
        "مراقب fallthrough ناخواسته در switch باشید.",
        "cpp");

})();
