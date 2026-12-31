(function () {
    const add = csharpGroup("14. Loops and Jump Statements");

    add(282,
        "Introduction to Loops",
        "در این درس «Introduction to Loops» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Introduction to Loops: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Introduction to Loops: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nfor (int i = 1; i <= 3; i++) Console.WriteLine($\"iteration {i}\");",
        "iteration 1\niteration 2\niteration 3",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(283,
        "while Loop",
        "در این درس «while Loop» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["while Loop: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "while Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint i = 0;\nwhile (i < 3) { Console.Write(i); i++; }",
        "012",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(284,
        "do...while Loop",
        "در این درس «do...while Loop» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["do...while Loop: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "do...while Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint count = 0;\ndo { Console.WriteLine(\"runs once\"); } while (count > 0);",
        "runs once",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(285,
        "for Loop",
        "در این درس «for Loop» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["for Loop: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "for Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint sum = 0;\nfor (int i = 1; i <= 5; i++) sum += i;\nConsole.WriteLine(sum);",
        "15",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(286,
        "foreach Loop",
        "در این درس «foreach Loop» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["foreach Loop: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "foreach Loop: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nstring[] fruits = { \"apple\", \"pear\", \"plum\" };\nforeach (string fruit in fruits) Console.WriteLine(fruit);",
        "apple\npear\nplum",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(287,
        "Nested Loops",
        "در این درس «Nested Loops» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Nested Loops: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Nested Loops: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nfor (int i = 1; i <= 2; i++)\n    for (int j = 1; j <= 2; j++)\n        Console.Write($\"{i}{j} \");",
        "11 12 21 22 ",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(288,
        "Loop Initialization",
        "در این درس «Loop Initialization» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Loop Initialization: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Loop Initialization: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint i = 0;\nfor (; i < 3; i++) Console.Write(i);",
        "012",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(289,
        "Loop Conditions",
        "در این درس «Loop Conditions» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Loop Conditions: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Loop Conditions: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nfor (int i = 5; i > 0; i--) Console.Write(i);",
        "54321",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(290,
        "Loop Iteration",
        "در این درس «Loop Iteration» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Loop Iteration: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Loop Iteration: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nfor (int i = 0; i < 10; i += 2) Console.Write(i + \" \");",
        "0 2 4 6 8 ",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(291,
        "break Statement",
        "در این درس «break Statement» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["break Statement: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "break Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "// Focus: break Statement\nusing System;\n\nfor (int i = 0; i < 5; i++) { if (i == 3) break; Console.Write(i); }",
        "012",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(292,
        "continue Statement",
        "در این درس «continue Statement» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["continue Statement: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "continue Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nfor (int i = 0; i < 5; i++) { if (i == 2) continue; Console.Write(i); }",
        "0134",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(293,
        "return Statement",
        "در این درس «return Statement» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["return Statement: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "return Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint Double(int x) { return x * 2; }\nConsole.WriteLine(Double(6));",
        "12",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(294,
        "goto Statement",
        "در این درس «goto Statement» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["goto Statement: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "goto Statement: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint i = 0;\nstart:\nConsole.Write(i);\ni++;\nif (i < 3) goto start;",
        "012",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(295,
        "Infinite Loops",
        "در این درس «Infinite Loops» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Infinite Loops: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Infinite Loops: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint i = 0;\nwhile (true) { Console.Write(i); if (++i == 3) break; }",
        "012",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(296,
        "Looping Through Arrays",
        "در این درس «Looping Through Arrays» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Looping Through Arrays: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Looping Through Arrays: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint[] values = { 2, 4, 6 };\nforeach (int value in values) Console.Write(value);",
        "246",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(297,
        "Looping Through Collections",
        "در این درس «Looping Through Collections» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Looping Through Collections: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Looping Through Collections: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "// Focus: Looping Through Collections\nusing System;\n\nint[] values = { 2, 4, 6 };\nforeach (int value in values) Console.Write(value);",
        "246",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(298,
        "Looping Through Dictionaries",
        "در این درس «Looping Through Dictionaries» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Looping Through Dictionaries: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Looping Through Dictionaries: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\nusing System.Collections.Generic;\n\nvar ages = new Dictionary<string, int> { [\"Ali\"] = 20, [\"Sara\"] = 22 };\nforeach (var pair in ages) Console.WriteLine($\"{pair.Key}:{pair.Value}\");",
        "Ali:20\nSara:22",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(299,
        "Labeled break and continue in C# 15",
        "در این درس «Labeled break and continue in C# 15» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Labeled break and continue in C# 15: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Labeled break and continue in C# 15: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nfor (int i = 0; i < 3; i++) Console.Write(i);\nConsole.WriteLine();\nConsole.WriteLine(\"labeled loops target outer loops in C# 15\");",
        "012\nlabeled loops target outer loops in C# 15",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(300,
        "Loop Performance",
        "در این درس «Loop Performance» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Loop Performance: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Loop Performance: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "using System;\n\nint[] items = { 1, 2, 3, 4 };\nint sum = 0;\nforeach (int item in items) sum += item;\nConsole.WriteLine(sum);",
        "10",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

    add(301,
        "Loop Best Practices",
        "در این درس «Loop Best Practices» را بررسی می‌کنیم؛ حلقه‌ها اجرای تکراری کد و دستورهای پرش جریان برنامه را کنترل می‌کنند.",
        ["Loop Best Practices: while، do، for و foreach هر کدام برای سناریوی خاصی مناسب‌اند.", "Loop Best Practices: break، continue، return و goto جریان اجرا را تغییر می‌دهند.", "کاربرد عملی: شرط پایان حلقه را روشن و تغییرپذیر نگه دارید."],
        "// Focus: Loop Best Practices\nusing System;\n\nint[] items = { 1, 2, 3, 4 };\nint sum = 0;\nforeach (int item in items) sum += item;\nConsole.WriteLine(sum);",
        "10",
        "در حلقه‌های تودرتو از توابع کمکی برای ساده‌سازی استفاده کنید.",
        "csharp");

})();
