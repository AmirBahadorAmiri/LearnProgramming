(function () {
    const add = cGroup("42. Testing and Code Quality");

    add(847,
        "Testing C Programs",
        "در این درس «Testing C Programs» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Testing C Programs: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Testing C Programs: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Testing compares actual behavior with expected behavior\\n\");\n    return 0;\n}",
        "Testing compares actual behavior with expected behavior",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(848,
        "Unit Testing",
        "در این درس «Unit Testing» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Unit Testing: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Unit Testing: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\n\nint main(void)\n{\n    int result = add(2, 3);\n    if (result == 5) printf(\"unit test passed\\n\");\n    return 0;\n}",
        "unit test passed",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(849,
        "Integration Testing",
        "در این درس «Integration Testing» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Integration Testing: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Integration Testing: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint parse(void) { return 1; }\nint ui(void) { return 1; }\n\nint main(void)\n{\n    printf(\"integration modules agree: %d\\n\", parse() + ui());\n    return 0;\n}",
        "integration modules agree: 2",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(850,
        "System Testing",
        "در این درس «System Testing» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["System Testing: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "System Testing: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"system tests exercise the complete program flow\\n\");\n    return 0;\n}",
        "system tests exercise the complete program flow",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(851,
        "Test-Driven Development",
        "در این درس «Test-Driven Development» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Test-Driven Development: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Test-Driven Development: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"TDD writes a failing test before the implementation\\n\");\n    return 0;\n}",
        "TDD writes a failing test before the implementation",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(852,
        "Assertions in Tests",
        "در این درس «Assertions in Tests» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Assertions in Tests: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Assertions in Tests: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n#include <assert.h>\n\nint main(void)\n{\n    int value = 5;\n    assert(value > 0);\n    printf(\"test assertion passed\\n\");\n    return 0;\n}",
        "test assertion passed",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(853,
        "Test Fixtures",
        "در این درس «Test Fixtures» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Test Fixtures: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Test Fixtures: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\ntypedef struct { int count; } Fixture;\nFixture make_fixture(void) { Fixture f = {3}; return f; }\n\nint main(void)\n{\n    Fixture f = make_fixture();\n    printf(\"fixture count: %d\\n\", f.count);\n    return 0;\n}",
        "fixture count: 3",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(854,
        "Mocking C Dependencies",
        "در این درس «Mocking C Dependencies» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Mocking C Dependencies: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Mocking C Dependencies: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint fake_reader(void) { return 42; }\n\nint main(void)\n{\n    printf(\"mock dependency returned: %d\\n\", fake_reader());\n    return 0;\n}",
        "mock dependency returned: 42",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(855,
        "Property-Based Testing Concepts",
        "در این درس «Property-Based Testing Concepts» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Property-Based Testing Concepts: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Property-Based Testing Concepts: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Property-based tests check rules over many inputs\\n\");\n    return 0;\n}",
        "Property-based tests check rules over many inputs",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(856,
        "Fuzz Testing",
        "در این درس «Fuzz Testing» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Fuzz Testing: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Fuzz Testing: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Fuzz testing feeds random inputs to find crashes\\n\");\n    return 0;\n}",
        "Fuzz testing feeds random inputs to find crashes",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(857,
        "Coverage Analysis",
        "در این درس «Coverage Analysis» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Coverage Analysis: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Coverage Analysis: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int covered = 8, total = 10;\n    printf(\"coverage: %d/%d lines\\n\", covered, total);\n    return 0;\n}",
        "coverage: 8/10 lines",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(858,
        "Code Review",
        "در این درس «Code Review» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Code Review: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Code Review: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Code review checks clarity, correctness, and maintainability\\n\");\n    return 0;\n}",
        "Code review checks clarity, correctness, and maintainability",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(859,
        "Linting and Formatting",
        "در این درس «Linting and Formatting» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Linting and Formatting: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Linting and Formatting: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Formatting tools enforce a consistent source style\\n\");\n    return 0;\n}",
        "Formatting tools enforce a consistent source style",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(860,
        "clang-tidy for C",
        "در این درس «clang-tidy for C» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["clang-tidy for C: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "clang-tidy for C: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "clang-tidy main.c --checks='*,readability-*' -- -std=c17",
        "# clang-tidy findings listed",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "bash");

    add(861,
        "Static Analyzers",
        "در این درس «Static Analyzers» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Static Analyzers: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Static Analyzers: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Static analyzers find bugs without executing the code\\n\");\n    return 0;\n}",
        "Static analyzers find bugs without executing the code",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(862,
        "Continuous Integration",
        "در این درس «Continuous Integration» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Continuous Integration: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Continuous Integration: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "cmake -S . -B build && cmake --build build && ctest --test-dir build",
        "# CI configures, builds, and tests",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "bash");

    add(863,
        "Regression Testing",
        "در این درس «Regression Testing» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Regression Testing: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Regression Testing: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int expected = 7, actual = 7;\n    printf(\"regression test result: %s\\n\", expected == actual ? \"pass\" : \"fail\");\n    return 0;\n}",
        "regression test result: pass",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

    add(864,
        "Test Automation Best Practices",
        "در این درس «Test Automation Best Practices» را بررسی می‌کنیم؛ این درس تست، کیفیت کد، ابزارهای فرمت‌دهی و یکپارچه‌سازی پیوسته در C را آموزش می‌دهد.",
        ["Test Automation Best Practices: تست واحد، یکپارچگی و سیستم رفتار را در سطوح مختلف بررسی می‌کنند و TDD طراحی را از نیاز آغاز می‌کند.", "Test Automation Best Practices: assert، fixture، mock، fuzz، coverage، clang-tidy و CI کیفیت را به‌صورت خودکار و تکرارپذیر تضمین می‌کنند.", "کاربرد عملی: می‌توانید برای یک تابع تست بنویسید، خطا را شبیه‌سازی کنید و مجموعه تست را در CI اجرا نمایید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Automation makes tests repeatable and fast\\n\");\n    return 0;\n}",
        "Automation makes tests repeatable and fast",
        "تست‌ها را برای حالت‌های مرزی و مسیرهای خطا هم بنویسید، نه فقط مسیر موفق.",
        "c");

})();
