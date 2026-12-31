(function () {
    const add = cppGroup("13. Loops and Jump Statements");

    add(309,
        "Introduction to Loops",
        "در این درس «Introduction to Loops» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Introduction to Loops: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Introduction to Loops: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 3; ++i) std::cout << i;\n}\n",
        "123",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(310,
        "while Loop",
        "در این درس «while Loop» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["while Loop: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "while Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 0;\n    while (i < 3) { std::cout << i; ++i; }\n}\n",
        "012",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(311,
        "do...while Loop",
        "در این درس «do...while Loop» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["do...while Loop: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "do...while Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 0;\n    do { std::cout << i; ++i; } while (i < 3);\n}\n",
        "012",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(312,
        "for Loop",
        "در این درس «for Loop» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["for Loop: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "for Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    for (int i = 0; i < 3; ++i) std::cout << i;\n}\n",
        "012",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(313,
        "Range-Based for Loop",
        "در این درس «Range-Based for Loop» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Range-Based for Loop: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Range-Based for Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int nums[] = {2, 4, 6};\n    for (int n : nums) std::cout << n << \" \";\n}\n",
        "2 4 6 ",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(314,
        "Nested Loops",
        "در این درس «Nested Loops» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Nested Loops: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Nested Loops: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 2; ++i) for (int j = 1; j <= 2; ++j) std::cout << i * 10 + j << \" \";\n}\n",
        "11 12 21 22 ",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(315,
        "Loop Initialization",
        "در این درس «Loop Initialization» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Loop Initialization: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Loop Initialization: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    for (int i = 5; i < 7; ++i) std::cout << i;\n}\n",
        "56",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(316,
        "Loop Conditions",
        "در این درس «Loop Conditions» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Loop Conditions: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Loop Conditions: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 0;\n    while (i < 2) { std::cout << i; ++i; }\n}\n",
        "01",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(317,
        "Loop Updates",
        "در این درس «Loop Updates» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Loop Updates: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Loop Updates: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    for (int i = 0; i < 6; i += 2) std::cout << i;\n}\n",
        "024",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(318,
        "Looping Through Arrays",
        "در این درس «Looping Through Arrays» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Looping Through Arrays: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Looping Through Arrays: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int arr[3] = {1, 2, 3};\n    for (int i = 0; i < 3; ++i) std::cout << arr[i];\n}\n",
        "123",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(319,
        "Looping Through Strings",
        "در این درس «Looping Through Strings» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Looping Through Strings: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Looping Through Strings: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n#include <string>\n\nint main() {\n    std::string s = \"abc\";\n    for (char c : s) std::cout << c << \".\";\n}\n",
        "a.b.c.",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(320,
        "Looping Through Containers",
        "در این درس «Looping Through Containers» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Looping Through Containers: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Looping Through Containers: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> nums{1, 2, 3};\n    for (int n : nums) std::cout << n;\n}\n",
        "123",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(321,
        "break Statement",
        "در این درس «break Statement» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["break Statement: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "break Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    for (int i = 0; i < 5; ++i) { if (i == 2) break; std::cout << i; }\n}\n",
        "01",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(322,
        "continue Statement",
        "در این درس «continue Statement» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["continue Statement: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "continue Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    for (int i = 0; i < 4; ++i) { if (i == 2) continue; std::cout << i; }\n}\n",
        "013",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(323,
        "return Statement",
        "در این درس «return Statement» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["return Statement: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "return Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    std::cout << \"before return\";\n    return 0;\n    std::cout << \"unreachable\";\n}\n",
        "before return",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(324,
        "goto Statement",
        "در این درس «goto Statement» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["goto Statement: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "goto Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 0;\n    label:\n    std::cout << i;\n    if (++i < 3) goto label;\n}\n",
        "012",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(325,
        "Infinite Loops",
        "در این درس «Infinite Loops» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Infinite Loops: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Infinite Loops: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int i = 0;\n    while (true) { std::cout << i; if (++i == 3) break; }\n}\n",
        "012",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(326,
        "Range-Based Loop with auto",
        "در این درس «Range-Based Loop with auto» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Range-Based Loop with auto: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Range-Based Loop with auto: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int nums[] = {2, 3};\n    for (auto n : nums) std::cout << n + 1;\n}\n",
        "34",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(327,
        "Range-Based Loop with References",
        "در این درس «Range-Based Loop with References» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Range-Based Loop with References: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Range-Based Loop with References: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n\nint main() {\n    int nums[] = {1, 2};\n    for (int& n : nums) n *= 2;\n    for (int n : nums) std::cout << n;\n}\n",
        "24",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

    add(328,
        "Loop Best Practices",
        "در این درس «Loop Best Practices» را بررسی می‌کنیم؛ حلقه‌ها و دستورهای پرش، اجرای تکراری و تغییر مسیر برنامه را کنترل می‌کنند.",
        ["Loop Best Practices: while، do-while، for و range-based for برای پیمایش و تکرار کاربرد دارند.", "Loop Best Practices: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید و از کپی‌های غیرضروری در حلقه پرهیز کنید."],
        "#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> v{1, 2, 3};\n    for (const auto& n : v) std::cout << n;\n}\n",
        "123",
        "در پیمایش فقط‌خواندنی از const auto& استفاده کنید.",
        "cpp");

})();
