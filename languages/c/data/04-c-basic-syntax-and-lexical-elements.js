(function () {
    const add = cGroup("04. C Basic Syntax and Lexical Elements");

    add(53,
        "C Syntax",
        "در این درس «C Syntax» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["C Syntax: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "C Syntax: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int value = 42;\n    printf(\"Syntax combines keywords, identifiers, and punctuation: %d\\n\", value);\n    return 0;\n}",
        "Syntax combines keywords, identifiers, and punctuation: 42",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(54,
        "Statements",
        "در این درس «Statements» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Statements: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Statements: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int x = 1;\n    x = x + 2;\n    printf(\"Statements execute in order: %d\\n\", x);\n    return 0;\n}",
        "Statements execute in order: 3",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(55,
        "Expressions",
        "در این درس «Expressions» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Expressions: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Expressions: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int result = (4 + 5) * 2;\n    printf(\"An expression computes a value: %d\\n\", result);\n    return 0;\n}",
        "An expression computes a value: 18",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(56,
        "Blocks and Compound Statements",
        "در این درس «Blocks and Compound Statements» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Blocks and Compound Statements: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Blocks and Compound Statements: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    {\n        int inner = 7;\n        printf(\"A block scopes declarations: %d\\n\", inner);\n    }\n    return 0;\n}",
        "A block scopes declarations: 7",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(57,
        "Declarations and Definitions",
        "در این درس «Declarations and Definitions» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Declarations and Definitions: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Declarations and Definitions: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int shared_value = 5;\n    printf(\"Declaration introduces a name; definition creates storage: %d\\n\", shared_value);\n    return 0;\n}",
        "Declaration introduces a name; definition creates storage: 5",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(58,
        "Identifiers",
        "در این درس «Identifiers» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Identifiers: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Identifiers: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int user_age2 = 20;\n    printf(\"Identifiers may contain letters, digits, and underscores: %d\\n\", user_age2);\n    return 0;\n}",
        "Identifiers may contain letters, digits, and underscores: 20",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(59,
        "Keywords and Reserved Identifiers",
        "در این درس «Keywords and Reserved Identifiers» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Keywords and Reserved Identifiers: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Keywords and Reserved Identifiers: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Keywords like int, return, and if are reserved identifiers.\\n\");\n    return 0;\n}",
        "Keywords like int, return, and if are reserved identifiers.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(60,
        "Tokens",
        "در این درس «Tokens» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Tokens: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Tokens: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int token_count = 3 + 4;\n    printf(\"Tokens are the smallest lexical units: %d\\n\", token_count);\n    return 0;\n}",
        "Tokens are the smallest lexical units: 7",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(61,
        "Whitespace",
        "در این درس «Whitespace» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Whitespace: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Whitespace: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int   spaced   =   9;\n    printf(\"Whitespace separates tokens and is otherwise insignificant: %d\\n\", spaced);\n    return 0;\n}",
        "Whitespace separates tokens and is otherwise insignificant: 9",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(62,
        "Semicolons",
        "در این درس «Semicolons» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Semicolons: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Semicolons: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int semicolon_test = 1;\n    printf(\"Semicolons terminate statements: %d\\n\", semicolon_test);\n    return 0;\n}",
        "Semicolons terminate statements: 1",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(63,
        "Braces and Parentheses",
        "در این درس «Braces and Parentheses» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Braces and Parentheses: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Braces and Parentheses: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    if (1) { printf(\"Braces group statements; parentheses group expressions.\\n\"); }\n    return 0;\n}",
        "Braces group statements; parentheses group expressions.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(64,
        "Escape Sequences",
        "در این درس «Escape Sequences» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Escape Sequences: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Escape Sequences: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Tab:\\tQuote:\\\" Backslash:\\\\ Newline next\\n\");\n    return 0;\n}",
        "Tab:\tQuote:\" Backslash:\\ Newline next",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(65,
        "Comments",
        "در این درس «Comments» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Comments: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Comments: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    /* comments document intent */\n    printf(\"Comments are removed before compilation.\\n\");\n    return 0;\n}",
        "Comments are removed before compilation.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(66,
        "Single-Line Comments",
        "در این درس «Single-Line Comments» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Single-Line Comments: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Single-Line Comments: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    // single-line comment\n    int single = 1;\n    printf(\"Single-line comments end at newline: %d\\n\", single);\n    return 0;\n}",
        "Single-line comments end at newline: 1",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(67,
        "Multi-Line Comments",
        "در این درس «Multi-Line Comments» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Multi-Line Comments: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Multi-Line Comments: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    /* multi-line\n       comment */\n    printf(\"Multi-line comments use slash-star.\\n\");\n    return 0;\n}",
        "Multi-line comments use slash-star.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(68,
        "Nested Comment Limitations",
        "در این درس «Nested Comment Limitations» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Nested Comment Limitations: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Nested Comment Limitations: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    /* outer /* inner */\n    printf(\"Nested comments are not supported; inner */ already closed it.\\n\");\n    return 0;\n}",
        "Nested comments are not supported; inner */ already closed it.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(69,
        "Source Character Set",
        "در این درس «Source Character Set» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Source Character Set: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Source Character Set: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Basic source characters include letters, digits, and punctuation.\\n\");\n    return 0;\n}",
        "Basic source characters include letters, digits, and punctuation.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(70,
        "Character Encoding Basics",
        "در این درس «Character Encoding Basics» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Character Encoding Basics: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Character Encoding Basics: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    printf(\"Character encoding maps source bytes to characters; UTF-8 is common.\\n\");\n    return 0;\n}",
        "Character encoding maps source bytes to characters; UTF-8 is common.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(71,
        "Line Splicing",
        "در این درس «Line Splicing» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Line Splicing: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Line Splicing: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int spliced = 4 + \\\n    5;\n    printf(\"Backslash-newline joins physical lines: %d\\n\", spliced);\n    return 0;\n}",
        "Backslash-newline joins physical lines: 9",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

    add(72,
        "Formatting and Indentation",
        "در این درس «Formatting and Indentation» را بررسی می‌کنیم؛ این درس عناصر واژگانی و قواعد نگارشی پایهٔ زبان C را معرفی می‌کند.",
        ["Formatting and Indentation: برنامهٔ C از توکن‌هایی مانند شناسه‌ها، کلیدواژه‌ها، ثابت‌ها، عملگرها و نشانه‌گذاری‌ها ساخته می‌شود.", "Formatting and Indentation: فاصله‌ها، کامنت‌ها، سمی‌کالن‌ها و آکولادها ساختار دستوری برنامه را مشخص می‌کنند.", "کاربرد عملی: می‌توانید کد معتبر را از نظر توکن‌بندی، کامنت‌گذاری و قالب‌بندی بررسی و تصحیح کنید."],
        "#include <stdio.h>\n\nint main(void)\n{\n    int well_formatted = 10;\n    if (well_formatted > 5) {\n        printf(\"Consistent indentation improves readability.\\n\");\n    }\n    return 0;\n}",
        "Consistent indentation improves readability.",
        "کامنت‌ها تودرتو نمی‌شوند و خط ادامه‌دار پیش از پیش‌پردازش اعمال می‌شود؛ این دو نکته منبع خطاهای عجیب‌اند.",
        "c");

})();
