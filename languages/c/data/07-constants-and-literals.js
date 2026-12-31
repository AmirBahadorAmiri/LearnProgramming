(function () {
    const add = cGroup("07. Constants and Literals");

    add(116,
        "Constants",
        "در این درس «Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const int constant = 10;\n    printf(\"Named constant: %d\\n\", constant);\n    return 0;\n}",
        "Named constant: 10",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(117,
        "Integer Constants",
        "در این درس «Integer Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Integer Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Integer Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int number = 42;\n    printf(\"Integer literal: %d\\n\", number);\n    return 0;\n}",
        "Integer literal: 42",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(118,
        "Decimal Integer Constants",
        "در این درس «Decimal Integer Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Decimal Integer Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Decimal Integer Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int dec = 123;\n    printf(\"decimal=%d\\n\", dec);\n    return 0;\n}",
        "decimal=123",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(119,
        "Octal Integer Constants",
        "در این درس «Octal Integer Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Octal Integer Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Octal Integer Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int oct = 075;\n    printf(\"octal 075 = %d\\n\", oct);\n    return 0;\n}",
        "octal 075 = 61",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(120,
        "Hexadecimal Integer Constants",
        "در این درس «Hexadecimal Integer Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Hexadecimal Integer Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Hexadecimal Integer Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int hex = 0x2A;\n    printf(\"hex 0x2A = %d\\n\", hex);\n    return 0;\n}",
        "hex 0x2A = 42",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(121,
        "Binary Constants",
        "در این درس «Binary Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Binary Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Binary Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int bin = 0b101010;\n    printf(\"binary 0b101010 = %d\\n\", bin);\n    return 0;\n}",
        "binary 0b101010 = 42",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(122,
        "Integer Suffixes",
        "در این درس «Integer Suffixes» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Integer Suffixes: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Integer Suffixes: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    unsigned long long big = 42ULL;\n    printf(\"suffix ULL: %llu\\n\", big);\n    return 0;\n}",
        "suffix ULL: 42",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(123,
        "Floating-Point Constants",
        "در این درس «Floating-Point Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Floating-Point Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Floating-Point Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    double pi = 3.14159;\n    float half = 0.5f;\n    printf(\"floating literals: %.5f %.1f\\n\", pi, (double)half);\n    return 0;\n}",
        "floating literals: 3.14159 0.5",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(124,
        "Character Constants",
        "در این درس «Character Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Character Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Character Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    char ch = 'Z';\n    printf(\"character constant: %c\\n\", ch);\n    return 0;\n}",
        "character constant: Z",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(125,
        "String Literals",
        "در این درس «String Literals» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["String Literals: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "String Literals: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *message = \"hello literal\";\n    printf(\"%s\\n\", message);\n    return 0;\n}",
        "hello literal",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(126,
        "Escape Sequences in Literals",
        "در این درس «Escape Sequences in Literals» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Escape Sequences in Literals: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Escape Sequences in Literals: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"newline\\n tab\\t hex\\x41 octal\\101\\n\");\n    return 0;\n}",
        "newline\n tab\t hexA octalA",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(127,
        "Adjacent String Literal Concatenation",
        "در این درس «Adjacent String Literal Concatenation» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Adjacent String Literal Concatenation: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Adjacent String Literal Concatenation: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const char *joined = \"hello \" \"world\";\n    printf(\"%s\\n\", joined);\n    return 0;\n}",
        "hello world",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(128,
        "Enumeration Constants",
        "در این درس «Enumeration Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Enumeration Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Enumeration Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum Color { RED, GREEN, BLUE };\n    printf(\"enum constant GREEN = %d\\n\", GREEN);\n    return 0;\n}",
        "enum constant GREEN = 1",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(129,
        "const Type Qualifier",
        "در این درس «const Type Qualifier» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["const Type Qualifier: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "const Type Qualifier: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    const int limit = 100;\n    printf(\"const value: %d\\n\", limit);\n    return 0;\n}",
        "const value: 100",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(130,
        "Constant Expressions",
        "در این درس «Constant Expressions» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Constant Expressions: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Constant Expressions: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int size = 2 * 4 + 1;\n    printf(\"constant expression: %d\\n\", size);\n    return 0;\n}",
        "constant expression: 9",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(131,
        "Compile-Time Constants",
        "در این درس «Compile-Time Constants» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Compile-Time Constants: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Compile-Time Constants: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    enum { BUFFER_SIZE = 64 };\n    printf(\"compile-time constant: %d\\n\", BUFFER_SIZE);\n    return 0;\n}",
        "compile-time constant: 64",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(132,
        "Compound Literals",
        "در این درس «Compound Literals» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["Compound Literals: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "Compound Literals: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int *values = (int[2]){7, 8};\n    printf(\"compound literal: %d\\n\", values[1]);\n    return 0;\n}",
        "compound literal: 8",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

    add(133,
        "const vs #define",
        "در این درس «const vs #define» را بررسی می‌کنیم؛ این درس ثابت‌ها، لیترال‌ها، شمارشی‌ها و تفاوت const و ماکرو را توضیح می‌دهد.",
        ["const vs #define: لیترال‌ها شکل نوشتاری مقدارهای ثابت هستند و پسوند و پیشوند آن‌ها نوع و مبنای عدد را مشخص می‌کند.", "const vs #define: const یک شیء فقط‌خواندنی می‌سازد، در حالی که #define جایگزینی متنی پیش‌پردازنده است.", "کاربرد عملی: می‌توانید ثابت‌های عددی، کاراکتری و رشته‌ای را درست بنویسید و بین const و ماکرو انتخاب کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"const has a type and scope; #define is textual replacement.\\n\");\n    return 0;\n}",
        "const has a type and scope; #define is textual replacement.",
        "برای ثابت‌های نوع‌دار `const` یا `enum` را ترجیح دهید و برای ماکروها همیشه پرانتز بگذارید.",
        "c");

})();
