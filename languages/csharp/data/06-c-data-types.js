(function () {
    const add = csharpGroup("06. C# Data Types");

    add(99,
        "Introduction to Data Types",
        "در این درس «Introduction to Data Types» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Introduction to Data Types: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Introduction to Data Types: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(100,
        "Value Types",
        "در این درس «Value Types» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Value Types: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Value Types: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nint a = 10; int b = a; b++;\nstring s1 = \"C#\"; string s2 = s1;\nConsole.WriteLine($\"value={a}/{b} ref={s1}/{s2}\");",
        "value=10/11 ref=C#/C#",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(101,
        "Reference Types",
        "در این درس «Reference Types» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Reference Types: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Reference Types: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Reference Types\nusing System;\n\nint a = 10; int b = a; b++;\nstring s1 = \"C#\"; string s2 = s1;\nConsole.WriteLine($\"value={a}/{b} ref={s1}/{s2}\");",
        "value=10/11 ref=C#/C#",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(102,
        "Built-in Types",
        "در این درس «Built-in Types» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Built-in Types: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Built-in Types: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Built-in Types\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(103,
        "Integer Types",
        "در این درس «Integer Types» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Integer Types: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Integer Types: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Integer Types\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(104,
        "byte",
        "در این درس «byte» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["byte: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "byte: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nbyte value = 255;\nConsole.WriteLine($\"byte: {value} range 0..255\");",
        "byte: 255 range 0..255",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(105,
        "sbyte",
        "در این درس «sbyte» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["sbyte: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "sbyte: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nsbyte value = -128;\nConsole.WriteLine($\"sbyte: {value} range -128..127\");",
        "sbyte: -128 range -128..127",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(106,
        "short",
        "در این درس «short» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["short: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "short: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nshort value = -32000;\nConsole.WriteLine($\"short: {value}\");",
        "short: -32000",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(107,
        "ushort",
        "در این درس «ushort» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["ushort: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "ushort: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nushort value = 65000;\nConsole.WriteLine($\"ushort: {value}\");",
        "ushort: 65000",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(108,
        "int",
        "در این درس «int» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["int: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "int: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nint value = 2_000_000_000;\nConsole.WriteLine($\"int: {value}\");",
        "int: 2000000000",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(109,
        "uint",
        "در این درس «uint» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["uint: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "uint: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nuint value = 4_000_000_000u;\nConsole.WriteLine($\"uint: {value}\");",
        "uint: 4000000000",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(110,
        "long",
        "در این درس «long» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["long: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "long: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nlong value = 9_000_000_000L;\nConsole.WriteLine($\"long: {value}\");",
        "long: 9000000000",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(111,
        "ulong",
        "در این درس «ulong» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["ulong: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "ulong: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nulong value = 18_000_000_000UL;\nConsole.WriteLine($\"ulong: {value}\");",
        "ulong: 18000000000",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(112,
        "nint and nuint",
        "در این درس «nint and nuint» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["nint and nuint: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "nint and nuint: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nnint signed = -5;\nnuint unsigned = 5;\nConsole.WriteLine($\"nint={signed} nuint={unsigned}\");",
        "nint=-5 nuint=5",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(113,
        "Floating-Point Types",
        "در این درس «Floating-Point Types» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Floating-Point Types: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Floating-Point Types: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Floating-Point Types\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(114,
        "float",
        "در این درس «float» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["float: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "float: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nfloat value = 3.5f;\nConsole.WriteLine($\"float: {value:F1}\");",
        "float: 3.5",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(115,
        "double",
        "در این درس «double» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["double: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "double: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\ndouble value = 3.14159265358979;\nConsole.WriteLine($\"double: {value:F2}\");",
        "double: 3.14",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(116,
        "decimal",
        "در این درس «decimal» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["decimal: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "decimal: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\ndecimal price = 19.99m;\nConsole.WriteLine($\"decimal: {price:F2}\");",
        "decimal: 19.99",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(117,
        "Boolean Type",
        "در این درس «Boolean Type» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Boolean Type: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Boolean Type: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Boolean Type\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(118,
        "bool",
        "در این درس «bool» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["bool: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "bool: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nbool ready = true;\nConsole.WriteLine($\"bool: {ready}\");",
        "bool: True",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(119,
        "Character Type",
        "در این درس «Character Type» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Character Type: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Character Type: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Character Type\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(120,
        "char",
        "در این درس «char» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["char: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "char: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nchar letter = 'A';\nConsole.WriteLine($\"char: {letter} code {(int)letter}\");",
        "char: A code 65",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(121,
        "String Type",
        "در این درس «String Type» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["String Type: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "String Type: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: String Type\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(122,
        "string",
        "در این درس «string» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["string: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "string: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nstring name = \"C#\";\nConsole.WriteLine($\"string: {name} length {name.Length}\");",
        "string: C# length 2",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(123,
        "Object Type",
        "در این درس «Object Type» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Object Type: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Object Type: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Object Type\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(124,
        "object",
        "در این درس «object» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["object: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "object: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nobject value = 42;\nConsole.WriteLine($\"object: {value}\");",
        "object: 42",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(125,
        "Dynamic Type",
        "در این درس «Dynamic Type» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Dynamic Type: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Dynamic Type: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Dynamic Type\nusing System;\n\ndynamic value = 5;\nvalue = \"now a string\";\nConsole.WriteLine(value);",
        "now a string",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(126,
        "dynamic",
        "در این درس «dynamic» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["dynamic: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "dynamic: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\ndynamic value = \"dynamic\";\nConsole.WriteLine($\"dynamic: {value}\");",
        "dynamic: dynamic",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(127,
        "Void Type",
        "در این درس «Void Type» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Void Type: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Void Type: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Void Type\nusing System;\n\nint i = 1; double d = 1.5; bool b = true; char c = 'A'; string s = \"text\";\nConsole.WriteLine($\"{i} {d} {b} {c} {s}\");",
        "1 1.5 True A text",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(128,
        "Type Aliases",
        "در این درس «Type Aliases» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Type Aliases: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Type Aliases: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nusing Score = System.Int32;\nScore value = 20;\nConsole.WriteLine($\"alias: {value}\");",
        "alias: 20",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(129,
        "Default Values",
        "در این درس «Default Values» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Default Values: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Default Values: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "using System;\n\nint number = default;\nstring? text = default;\nConsole.WriteLine($\"int={number} string={text ?? \"null\"}\");",
        "int=0 string=null",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(130,
        "Type System",
        "در این درس «Type System» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Type System: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Type System: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Type System\nusing System;\n\nint a = 10; int b = a; b++;\nstring s1 = \"C#\"; string s2 = s1;\nConsole.WriteLine($\"value={a}/{b} ref={s1}/{s2}\");",
        "value=10/11 ref=C#/C#",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

    add(131,
        "Type Safety",
        "در این درس «Type Safety» را بررسی می‌کنیم؛ C# مجموعه‌ای غنی از انواع مقداری، مرجع و نوع‌های پایه ارائه می‌دهد.",
        ["Type Safety: انواع مقداری مثل int و struct مستقیماً مقدار را نگه می‌دارند.", "Type Safety: انواع مرجع مثل class و string به شیء روی heap اشاره می‌کنند.", "کاربرد عملی: انتخاب نوع مناسب به دقت عددی، حافظه و معنای داده بستگی دارد."],
        "// Focus: Type Safety\nusing System;\n\nint a = 10; int b = a; b++;\nstring s1 = \"C#\"; string s2 = s1;\nConsole.WriteLine($\"value={a}/{b} ref={s1}/{s2}\");",
        "value=10/11 ref=C#/C#",
        "برای پول و محاسبات دقیق از decimal استفاده کنید.",
        "csharp");

})();
