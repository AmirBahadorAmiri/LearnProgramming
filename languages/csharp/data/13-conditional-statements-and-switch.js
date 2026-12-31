(function () {
    const add = csharpGroup("13. Conditional Statements and Switch");

    add(260,
        "Decision Making",
        "در این درس «Decision Making» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Decision Making: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Decision Making: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint value = 7;\nbool ok = value > 5;\nConsole.WriteLine(ok ? \"yes\" : \"no\");",
        "yes",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(261,
        "if Statement",
        "در این درس «if Statement» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["if Statement: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "if Statement: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint temperature = 30;\nif (temperature > 25) Console.WriteLine(\"It is hot\");",
        "It is hot",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(262,
        "if...else Statement",
        "در این درس «if...else Statement» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["if...else Statement: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "if...else Statement: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint number = 3;\nif (number % 2 == 0) Console.WriteLine(\"even\");\nelse Console.WriteLine(\"odd\");",
        "odd",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(263,
        "else if Statement",
        "در این درس «else if Statement» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["else if Statement: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "else if Statement: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint score = 85;\nif (score >= 90) Console.WriteLine(\"A\");\nelse if (score >= 80) Console.WriteLine(\"B\");\nelse Console.WriteLine(\"C\");",
        "B",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(264,
        "Nested if Statements",
        "در این درس «Nested if Statements» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Nested if Statements: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Nested if Statements: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nbool loggedIn = true;\nbool admin = true;\nif (loggedIn) { if (admin) Console.WriteLine(\"admin panel\"); }",
        "admin panel",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(265,
        "Conditional Expressions",
        "در این درس «Conditional Expressions» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Conditional Expressions: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Conditional Expressions: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint age = 17;\nConsole.WriteLine(age >= 18 ? \"adult\" : \"minor\");",
        "minor",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(266,
        "Ternary Operator",
        "در این درس «Ternary Operator» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Ternary Operator: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Ternary Operator: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "// Focus: Ternary Operator\nusing System;\n\nint age = 17;\nConsole.WriteLine(age >= 18 ? \"adult\" : \"minor\");",
        "minor",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(267,
        "switch Statement",
        "در این درس «switch Statement» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["switch Statement: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "switch Statement: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint day = 2;\nswitch (day)\n{\n    case 1: Console.WriteLine(\"Monday\"); break;\n    case 2: Console.WriteLine(\"Tuesday\"); break;\n    default: Console.WriteLine(\"Other\"); break;\n}",
        "Tuesday",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(268,
        "switch Cases",
        "در این درس «switch Cases» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["switch Cases: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "switch Cases: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "// Focus: switch Cases\nusing System;\n\nint day = 2;\nswitch (day)\n{\n    case 1: Console.WriteLine(\"Monday\"); break;\n    case 2: Console.WriteLine(\"Tuesday\"); break;\n    default: Console.WriteLine(\"Other\"); break;\n}",
        "Tuesday",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(269,
        "default Case",
        "در این درس «default Case» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["default Case: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "default Case: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint code = 9;\nswitch (code)\n{\n    case 1: Console.WriteLine(\"one\"); break;\n    default: Console.WriteLine(\"unknown\"); break;\n}",
        "unknown",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(270,
        "break Statement",
        "در این درس «break Statement» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["break Statement: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "break Statement: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nfor (int i = 0; i < 5; i++) { if (i == 3) break; Console.Write(i); }",
        "012",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(271,
        "switch Expressions",
        "در این درس «switch Expressions» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["switch Expressions: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "switch Expressions: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint day = 3;\nstring name = day switch { 1 => \"Mon\", 2 => \"Tue\", 3 => \"Wed\", _ => \"Other\" };\nConsole.WriteLine(name);",
        "Wed",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(272,
        "Switch Expression Arms",
        "در این درس «Switch Expression Arms» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Switch Expression Arms: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Switch Expression Arms: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint n = 0;\nstring kind = n switch { 0 => \"zero\", > 0 => \"positive\", _ => \"negative\" };\nConsole.WriteLine(kind);",
        "zero",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(273,
        "when Guards",
        "در این درس «when Guards» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["when Guards: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "when Guards: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint n = 12;\nstring result = n switch { int x when x % 2 == 0 => \"even\", _ => \"odd\" };\nConsole.WriteLine(result);",
        "even",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(274,
        "Pattern Matching in switch",
        "در این درس «Pattern Matching in switch» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Pattern Matching in switch: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Pattern Matching in switch: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nobject value = \"hello\";\nstring kind = value switch { string => \"text\", int => \"number\", _ => \"other\" };\nConsole.WriteLine(kind);",
        "text",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(275,
        "Relational Patterns",
        "در این درس «Relational Patterns» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Relational Patterns: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Relational Patterns: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint n = 15;\nConsole.WriteLine(n is >= 10 and < 20);",
        "True",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(276,
        "Logical Patterns",
        "در این درس «Logical Patterns» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Logical Patterns: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Logical Patterns: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint n = 6;\nConsole.WriteLine(n is > 0 and not 7);",
        "True",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(277,
        "Constant Patterns",
        "در این درس «Constant Patterns» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Constant Patterns: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Constant Patterns: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint n = 5;\nConsole.WriteLine(n is 5);",
        "True",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(278,
        "Type Patterns",
        "در این درس «Type Patterns» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Type Patterns: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Type Patterns: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nobject value = 42;\nConsole.WriteLine(value is int);",
        "True",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(279,
        "Property Patterns",
        "در این درس «Property Patterns» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Property Patterns: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Property Patterns: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine(p is { X: 3, Y: 4 });\nrecord Point(int X, int Y);",
        "True",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(280,
        "Tuple Patterns",
        "در این درس «Tuple Patterns» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Tuple Patterns: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Tuple Patterns: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nint x = 1, y = 2;\nstring result = (x, y) switch { (0, 0) => \"origin\", (1, 2) => \"match\", _ => \"other\" };\nConsole.WriteLine(result);",
        "match",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

    add(281,
        "Exhaustive Switch Expressions",
        "در این درس «Exhaustive Switch Expressions» را بررسی می‌کنیم؛ C# با if، switch و pattern matching تصمیم‌گیری‌های خوانا می‌سازد.",
        ["Exhaustive Switch Expressions: switch expression نتیجه را مستقیم برمی‌گرداند و exhaustive است.", "Exhaustive Switch Expressions: الگوها می‌توانند نوع، مقدار، ویژگی، رابطه و ترکیب منطقی را بررسی کنند.", "کاربرد عملی: برای حالت‌های چندگانه از switch expression استفاده کنید."],
        "using System;\n\nbool? flag = null;\nstring text = flag switch { true => \"yes\", false => \"no\", null => \"unknown\" };\nConsole.WriteLine(text);",
        "unknown",
        "همیشه حالت پیش‌فرض یا پوشش کامل را در نظر بگیرید.",
        "csharp");

})();
