(function () {
    const add = csharpGroup("08. Operators");

    add(150,
        "Operators Overview",
        "در این درس «Operators Overview» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Operators Overview: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Operators Overview: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint total = 2 + 3 * 4;\nConsole.WriteLine($\"result={total}\");",
        "result=14",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(151,
        "Arithmetic Operators",
        "در این درس «Arithmetic Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Arithmetic Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Arithmetic Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint add = 7 + 5, sub = 7 - 5, mul = 7 * 5, div = 7 / 2, mod = 7 % 3;\nConsole.WriteLine($\"{add} {sub} {mul} {div} {mod}\");",
        "12 2 35 3 1",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(152,
        "Addition",
        "در این درس «Addition» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Addition: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Addition: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint result = 7 + 5;\nConsole.WriteLine(result);",
        "12",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(153,
        "Subtraction",
        "در این درس «Subtraction» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Subtraction: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Subtraction: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint result = 7 - 5;\nConsole.WriteLine(result);",
        "2",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(154,
        "Multiplication",
        "در این درس «Multiplication» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Multiplication: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Multiplication: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint result = 7 * 5;\nConsole.WriteLine(result);",
        "35",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(155,
        "Division",
        "در این درس «Division» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Division: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Division: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint result = 7 / 2;\ndouble exact = 7 / 2.0;\nConsole.WriteLine($\"{result} {exact}\");",
        "3 3.5",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(156,
        "Modulus",
        "در این درس «Modulus» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Modulus: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Modulus: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint result = 7 % 3;\nConsole.WriteLine(result);",
        "1",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(157,
        "Increment Operator",
        "در این درس «Increment Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Increment Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Increment Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint x = 5;\nint y = x++;\nConsole.WriteLine($\"x={x} y={y}\");",
        "x=6 y=5",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(158,
        "Decrement Operator",
        "در این درس «Decrement Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Decrement Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Decrement Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint x = 5;\nint y = --x;\nConsole.WriteLine($\"x={x} y={y}\");",
        "x=4 y=4",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(159,
        "Assignment Operators",
        "در این درس «Assignment Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Assignment Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Assignment Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint value = 5;\nvalue = 9;\nConsole.WriteLine(value);",
        "9",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(160,
        "Compound Assignment Operators",
        "در این درس «Compound Assignment Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Compound Assignment Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Compound Assignment Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint total = 10;\ntotal += 5;\ntotal *= 2;\nConsole.WriteLine(total);",
        "30",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(161,
        "Comparison Operators",
        "در این درس «Comparison Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Comparison Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Comparison Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nConsole.WriteLine($\"5 > 3: {5 > 3}\");\nConsole.WriteLine($\"2 <= 2: {2 <= 2}\");",
        "5 > 3: True\n2 <= 2: True",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(162,
        "Equality Operators",
        "در این درس «Equality Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Equality Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Equality Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nConsole.WriteLine($\"3 == 3: {3 == 3}\");\nConsole.WriteLine($\"3 != 4: {3 != 4}\");",
        "3 == 3: True\n3 != 4: True",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(163,
        "Logical Operators",
        "در این درس «Logical Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Logical Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Logical Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nbool a = true, b = false;\nConsole.WriteLine($\"AND={a && b} OR={a || b} NOT={!a}\");",
        "AND=False OR=True NOT=False",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(164,
        "Conditional Logical Operators",
        "در این درس «Conditional Logical Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Conditional Logical Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Conditional Logical Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint zero = 0;\nbool ok = false && (10 / zero == 0);\nConsole.WriteLine($\"short-circuit: {ok}\");",
        "short-circuit: False",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(165,
        "Bitwise Operators",
        "در این درس «Bitwise Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Bitwise Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Bitwise Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint a = 6, b = 3;\nConsole.WriteLine($\"AND={a & b} OR={a | b} XOR={a ^ b}\");",
        "AND=2 OR=7 XOR=5",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(166,
        "Shift Operators",
        "در این درس «Shift Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Shift Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Shift Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint value = 1 << 3;\nint back = value >> 2;\nConsole.WriteLine($\"{value} {back}\");",
        "8 2",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(167,
        "Conditional Operator",
        "در این درس «Conditional Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Conditional Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Conditional Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint age = 20;\nstring status = age >= 18 ? \"adult\" : \"minor\";\nConsole.WriteLine(status);",
        "adult",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(168,
        "Null-Coalescing Operator",
        "در این درس «Null-Coalescing Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Null-Coalescing Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Null-Coalescing Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nstring? name = null;\nstring display = name ?? \"guest\";\nConsole.WriteLine(display);",
        "guest",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(169,
        "Null-Coalescing Assignment",
        "در این درس «Null-Coalescing Assignment» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Null-Coalescing Assignment: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Null-Coalescing Assignment: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nstring? name = null;\nname ??= \"guest\";\nConsole.WriteLine(name);",
        "guest",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(170,
        "Null-Conditional Operators",
        "در این درس «Null-Conditional Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Null-Conditional Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Null-Conditional Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nstring? name = null;\nConsole.WriteLine(name?.Length ?? 0);",
        "0",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(171,
        "typeof Operator",
        "در این درس «typeof Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["typeof Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "typeof Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nConsole.WriteLine(typeof(int).Name);",
        "Int32",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(172,
        "sizeof Operator",
        "در این درس «sizeof Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["sizeof Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "sizeof Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nunsafe { Console.WriteLine(sizeof(int)); }",
        "4",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(173,
        "is Operator",
        "در این درس «is Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["is Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "is Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nobject value = \"text\";\nConsole.WriteLine(value is string);",
        "True",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(174,
        "as Operator",
        "در این درس «as Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["as Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "as Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nobject value = \"text\";\nstring? text = value as string;\nConsole.WriteLine(text ?? \"null\");",
        "text",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(175,
        "nameof Operator",
        "در این درس «nameof Operator» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["nameof Operator: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "nameof Operator: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nstring name = nameof(Console);\nConsole.WriteLine(name);",
        "Console",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(176,
        "checked and unchecked Operators",
        "در این درس «checked and unchecked Operators» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["checked and unchecked Operators: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "checked and unchecked Operators: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "// Focus: checked and unchecked Operators\nusing System;\n\nint max = int.MaxValue;\nunchecked { int wrapped = max + 1; Console.WriteLine($\"unchecked: {wrapped}\"); }",
        "unchecked: -2147483648",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(177,
        "Operator Precedence",
        "در این درس «Operator Precedence» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Operator Precedence: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Operator Precedence: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint result = 2 + 3 * 4;\nConsole.WriteLine(result);",
        "14",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

    add(178,
        "Operator Associativity",
        "در این درس «Operator Associativity» را بررسی می‌کنیم؛ عملگرها در C# محاسبات، مقایسه، منطق، بیت‌ها و دسترسی امن را پوشش می‌دهند.",
        ["Operator Associativity: عملگرهای شرطی و null-coalescing کد را کوتاه و خوانا می‌کنند.", "Operator Associativity: اولویت و انجمنی بودن عملگرها ترتیب ارزیابی را تعیین می‌کند.", "کاربرد عملی: برای جلوگیری از ابهام از پرانتز استفاده کنید."],
        "using System;\n\nint result = 20 - 5 - 3;\nConsole.WriteLine(result);",
        "12",
        "از عملگرهای شرطی برای محاسبهٔ مقدار ساده بهره ببرید.",
        "csharp");

})();
