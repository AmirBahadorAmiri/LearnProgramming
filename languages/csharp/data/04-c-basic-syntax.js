(function () {
    const add = csharpGroup("04. C# Basic Syntax");

    add(55,
        "C# Syntax",
        "در این درس «C# Syntax» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["C# Syntax: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "C# Syntax: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint number = 42;\nConsole.WriteLine($\"number={number}\");",
        "number=42",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(56,
        "Statements",
        "در این درس «Statements» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Statements: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Statements: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint a = 5;\nint b = 7;\nConsole.WriteLine(a + b);",
        "12",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(57,
        "Expressions",
        "در این درس «Expressions» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Expressions: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Expressions: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint result = (2 + 3) * 4;\nConsole.WriteLine(result);",
        "20",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(58,
        "Code Blocks",
        "در این درس «Code Blocks» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Code Blocks: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Code Blocks: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\n{\n    int local = 9;\n    Console.WriteLine(local);\n}",
        "9",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(59,
        "Statement Terminators",
        "در این درس «Statement Terminators» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Statement Terminators: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Statement Terminators: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nConsole.WriteLine(\"Each statement ends with a semicolon.\");",
        "Each statement ends with a semicolon.",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(60,
        "Semicolons",
        "در این درس «Semicolons» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Semicolons: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Semicolons: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint x = 1; int y = 2; Console.WriteLine(x + y);",
        "3",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(61,
        "Curly Braces",
        "در این درس «Curly Braces» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Curly Braces: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Curly Braces: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nif (true)\n{\n    Console.WriteLine(\"block delimited by braces\");\n}",
        "block delimited by braces",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(62,
        "Parentheses and Brackets",
        "در این درس «Parentheses and Brackets» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Parentheses and Brackets: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Parentheses and Brackets: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint[] values = { 10, 20 };\nConsole.WriteLine((1 + 2) * values[1]);",
        "60",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(63,
        "Identifiers",
        "در این درس «Identifiers» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Identifiers: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Identifiers: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint studentAge = 20;\nstring fullName = \"Sara\";\nConsole.WriteLine($\"{fullName}:{studentAge}\");",
        "Sara:20",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(64,
        "Keywords",
        "در این درس «Keywords» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Keywords: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Keywords: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nConsole.WriteLine(\"Keywords include int, class, if, for, return, and new.\");",
        "Keywords include int, class, if, for, return, and new.",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(65,
        "Contextual Keywords",
        "در این درس «Contextual Keywords» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Contextual Keywords: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Contextual Keywords: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nConsole.WriteLine(\"Contextual keywords include var, async, await, value, and record.\");",
        "Contextual keywords include var, async, await, value, and record.",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(66,
        "Reserved Words",
        "در این درس «Reserved Words» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Reserved Words: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Reserved Words: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nConsole.WriteLine(\"Reserved words cannot be used as identifiers without the @ prefix.\");",
        "Reserved words cannot be used as identifiers without the @ prefix.",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(67,
        "Naming Conventions",
        "در این درس «Naming Conventions» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Naming Conventions: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Naming Conventions: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nstring userName = \"Ali\";\nint MaxRetries = 3;\nConsole.WriteLine($\"{userName}:{MaxRetries}\");",
        "Ali:3",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(68,
        "Case Sensitivity",
        "در این درس «Case Sensitivity» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Case Sensitivity: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Case Sensitivity: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint value = 1;\nint Value = 2;\nConsole.WriteLine($\"{value} {Value}\");",
        "1 2",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(69,
        "Whitespace and Formatting",
        "در این درس «Whitespace and Formatting» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Whitespace and Formatting: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Whitespace and Formatting: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nint total=1+2;\nConsole.WriteLine($\"formatted {total}\");",
        "formatted 3",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(70,
        "Indentation",
        "در این درس «Indentation» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Indentation: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Indentation: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nif (true)\n{\n    Console.WriteLine(\"indented block\");\n}",
        "indented block",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(71,
        "Comments",
        "در این درس «Comments» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Comments: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Comments: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\n// This is a comment\nConsole.WriteLine(\"comments explain intent\"); // inline comment",
        "comments explain intent",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(72,
        "Single-Line Comments",
        "در این درس «Single-Line Comments» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Single-Line Comments: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Single-Line Comments: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\n// single-line comment\nConsole.WriteLine(\"ignored by the compiler\");",
        "ignored by the compiler",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(73,
        "Multi-Line Comments",
        "در این درس «Multi-Line Comments» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Multi-Line Comments: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Multi-Line Comments: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\n/* multi-line\n   comment */\nConsole.WriteLine(\"comment block skipped\");",
        "comment block skipped",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(74,
        "XML Documentation Comments",
        "در این درس «XML Documentation Comments» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["XML Documentation Comments: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "XML Documentation Comments: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nConsole.WriteLine(new Greeter().Hello());\n/// <summary>Returns a greeting.</summary>\nclass Greeter { public string Hello() => \"hello\"; }",
        "hello",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(75,
        "Preprocessor Directives",
        "در این درس «Preprocessor Directives» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Preprocessor Directives: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Preprocessor Directives: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\n#if DEBUG\nConsole.WriteLine(\"Debug build\");\n#else\nConsole.WriteLine(\"Release build\");\n#endif",
        "Release build",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(76,
        "Code Formatting",
        "در این درس «Code Formatting» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["Code Formatting: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "Code Formatting: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nConsole.WriteLine(\"Consistent spacing and braces make code easier to read.\");",
        "Consistent spacing and braces make code easier to read.",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

    add(77,
        "C# Coding Conventions",
        "در این درس «C# Coding Conventions» را بررسی می‌کنیم؛ نحو پایهٔ C# با بلوک‌ها، دستورها، شناسه‌ها و قواعد قالب‌بندی مشخص می‌شود.",
        ["C# Coding Conventions: هر دستور معمولاً با سمیکالن پایان می‌یابد و بلوک‌ها با آکولاد مشخص می‌شوند.", "C# Coding Conventions: C# به حروف بزرگ و کوچک حساس است و قواعد نام‌گذاری مشخصی دارد.", "کاربرد عملی: کامنت‌ها و XML documentation خوانایی کد را افزایش می‌دهند."],
        "using System;\n\nConsole.WriteLine(\"Use PascalCase for types, camelCase for locals, and braces on new lines.\");",
        "Use PascalCase for types, camelCase for locals, and braces on new lines.",
        "از dotnet format برای یکپارچگی سبک کد استفاده کنید.",
        "csharp");

})();
