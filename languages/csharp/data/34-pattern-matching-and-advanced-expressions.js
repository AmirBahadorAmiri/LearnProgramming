(function () {
    const add = csharpGroup("34. Pattern Matching and Advanced Expressions");

    add(747,
        "Introduction to Pattern Matching",
        "در این درس «Introduction to Pattern Matching» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Introduction to Pattern Matching: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Introduction to Pattern Matching: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Introduction to Pattern Matching\nusing System;\n\nobject value = 42;\nConsole.WriteLine(value is int);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(748,
        "Constant Patterns",
        "در این درس «Constant Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Constant Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Constant Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Constant Patterns\nusing System;\n\nint n = 5;\nConsole.WriteLine(n is 5);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(749,
        "Type Patterns",
        "در این درس «Type Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Type Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Type Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Type Patterns\nusing System;\n\nobject value = 42;\nConsole.WriteLine(value is int);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(750,
        "Declaration Patterns",
        "در این درس «Declaration Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Declaration Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Declaration Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nobject value = \"hello\";\nif (value is string text) Console.WriteLine(text.Length);",
        "5",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(751,
        "Var Patterns",
        "در این درس «Var Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Var Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Var Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nint value = 10;\nConsole.WriteLine(value is var number && number > 5);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(752,
        "Discard Patterns",
        "در این درس «Discard Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Discard Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Discard Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nvar (_, age) = (\"Ali\", 30);\nConsole.WriteLine(age);",
        "30",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(753,
        "Relational Patterns",
        "در این درس «Relational Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Relational Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Relational Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Relational Patterns\nusing System;\n\nint n = 15;\nConsole.WriteLine(n is >= 10 and < 20);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(754,
        "Logical Patterns",
        "در این درس «Logical Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Logical Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Logical Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Logical Patterns\nusing System;\n\nint n = 6;\nConsole.WriteLine(n is > 0 and not 7);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(755,
        "Property Patterns",
        "در این درس «Property Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Property Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Property Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Property Patterns\nusing System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine(p is { X: 3, Y: 4 });\nrecord Point(int X, int Y);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(756,
        "Positional Patterns",
        "در این درس «Positional Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Positional Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Positional Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nvar p = new Point(2, 3);\nConsole.WriteLine(p is (2, 3));\nrecord Point(int X, int Y);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(757,
        "Tuple Patterns",
        "در این درس «Tuple Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Tuple Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Tuple Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Tuple Patterns\nusing System;\n\nint x = 1, y = 2;\nstring result = (x, y) switch { (0, 0) => \"origin\", (1, 2) => \"match\", _ => \"other\" };\nConsole.WriteLine(result);",
        "match",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(758,
        "List Patterns",
        "در این درس «List Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["List Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "List Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nint[] values = { 1, 2, 3 };\nConsole.WriteLine(values is [1, _, 3]);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(759,
        "Slice Patterns",
        "در این درس «Slice Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Slice Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Slice Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nint[] values = { 1, 2, 3, 4 };\nConsole.WriteLine(values is [1, .., 4]);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(760,
        "Recursive Patterns",
        "در این درس «Recursive Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Recursive Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Recursive Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nvar p = new Point(1, 2);\nConsole.WriteLine(p is { X: > 0, Y: > 0 });\nrecord Point(int X, int Y);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(761,
        "Pattern Combinators",
        "در این درس «Pattern Combinators» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Pattern Combinators: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Pattern Combinators: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nint n = 4;\nConsole.WriteLine(n is > 0 and < 10 or -1);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(762,
        "is Pattern Expressions",
        "در این درس «is Pattern Expressions» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["is Pattern Expressions: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "is Pattern Expressions: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nobject value = 42;\nConsole.WriteLine(value is int number && number > 10);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(763,
        "switch Expressions",
        "در این درس «switch Expressions» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["switch Expressions: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "switch Expressions: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: switch Expressions\nusing System;\n\nint day = 3;\nstring name = day switch { 1 => \"Mon\", 2 => \"Tue\", 3 => \"Wed\", _ => \"Other\" };\nConsole.WriteLine(name);",
        "Wed",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(764,
        "when Guards",
        "در این درس «when Guards» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["when Guards: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "when Guards: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: when Guards\nusing System;\n\nint n = 12;\nstring result = n switch { int x when x % 2 == 0 => \"even\", _ => \"odd\" };\nConsole.WriteLine(result);",
        "even",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(765,
        "Exhaustive Pattern Matching",
        "در این درس «Exhaustive Pattern Matching» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Exhaustive Pattern Matching: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Exhaustive Pattern Matching: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nint value = 2;\nstring label = value switch { 1 => \"one\", 2 => \"two\", _ => \"many\" };\nConsole.WriteLine(label);",
        "two",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(766,
        "Deconstruction Patterns",
        "در این درس «Deconstruction Patterns» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Deconstruction Patterns: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Deconstruction Patterns: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Deconstruction Patterns\nusing System;\n\nvar p = new Point(2, 3);\nConsole.WriteLine(p is (2, 3));\nrecord Point(int X, int Y);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(767,
        "Pattern Matching Best Practices",
        "در این درس «Pattern Matching Best Practices» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Pattern Matching Best Practices: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Pattern Matching Best Practices: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Pattern Matching Best Practices\nusing System;\n\nobject value = 42;\nConsole.WriteLine(value is int);",
        "True",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(768,
        "Union Types in C# 15",
        "در این درس «Union Types in C# 15» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Union Types in C# 15: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Union Types in C# 15: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"C# 15 union types describe closed choices between types.\");",
        "C# 15 union types describe closed choices between types.",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(769,
        "Closed Hierarchies in C# 15",
        "در این درس «Closed Hierarchies in C# 15» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Closed Hierarchies in C# 15: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Closed Hierarchies in C# 15: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"Closed hierarchies restrict who can implement a type.\");",
        "Closed hierarchies restrict who can implement a type.",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(770,
        "Extension Indexers in C# 15",
        "در این درس «Extension Indexers in C# 15» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Extension Indexers in C# 15: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Extension Indexers in C# 15: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"Extension indexers add indexing support without changing a type.\");",
        "Extension indexers add indexing support without changing a type.",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(771,
        "Labeled break and continue in C# 15",
        "در این درس «Labeled break and continue in C# 15» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Labeled break and continue in C# 15: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Labeled break and continue in C# 15: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Labeled break and continue in C# 15\nusing System;\n\nfor (int i = 0; i < 3; i++) Console.Write(i);\nConsole.WriteLine();\nConsole.WriteLine(\"labeled loops target outer loops in C# 15\");",
        "012\nlabeled loops target outer loops in C# 15",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(772,
        "Collection Expression Arguments in C# 15",
        "در این درس «Collection Expression Arguments in C# 15» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Collection Expression Arguments in C# 15: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Collection Expression Arguments in C# 15: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "// Focus: Collection Expression Arguments in C# 15\nusing System;\n\n// C# 15 supports arguments in collection expressions for advanced construction scenarios.\nConsole.WriteLine(\"Collection expression arguments extend collection initialization.\");",
        "Collection expression arguments extend collection initialization.",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

    add(773,
        "Advanced Expression Design",
        "در این درس «Advanced Expression Design» را بررسی می‌کنیم؛ Pattern matching عبارت‌ها را کوتاه‌تر، ایمن‌تر و خواناتر می‌کند.",
        ["Advanced Expression Design: الگوهای ثابت، نوع، رابطه، ویژگی، tuple، list و slice قابل ترکیب‌اند.", "Advanced Expression Design: switch expression و when guard منطق پیچیده را مرتب می‌کنند.", "کاربرد عملی: از الگوها برای تصمیم‌گیری روی نوع و شکل داده استفاده کنید."],
        "using System;\n\nint Sum(int[] values) => values.Length == 0 ? 0 : values[0] + Sum(values[1..]);\nConsole.WriteLine(Sum(new[] { 1, 2, 3 }));",
        "6",
        "الگوها را از حالت‌های خاص به عام مرتب کنید.",
        "csharp");

})();
