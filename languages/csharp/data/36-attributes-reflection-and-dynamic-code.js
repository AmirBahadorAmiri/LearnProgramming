(function () {
    const add = csharpGroup("36. Attributes, Reflection and Dynamic Code");

    add(802,
        "Introduction to Attributes",
        "در این درس «Introduction to Attributes» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Introduction to Attributes: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Introduction to Attributes: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nConsole.WriteLine(typeof(Sample).GetCustomAttributes(false).Length);\nclass Sample { }",
        "0",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(803,
        "Built-in Attributes",
        "در این درس «Built-in Attributes» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Built-in Attributes: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Built-in Attributes: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\n#pragma warning disable CS0618\nConsole.WriteLine(new OldApi().Value);\nclass OldApi { [Obsolete(\"use NewApi\")] public int Value => 7; }",
        "7",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(804,
        "Creating Custom Attributes",
        "در این درس «Creating Custom Attributes» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Creating Custom Attributes: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Creating Custom Attributes: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar info = typeof(Sample).GetCustomAttributes(typeof(TagAttribute), false);\nConsole.WriteLine(info.Length);\n[AttributeUsage(AttributeTargets.Class)]\nclass TagAttribute : Attribute { }\n[Tag] class Sample { }",
        "1",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(805,
        "Attribute Targets",
        "در این درس «Attribute Targets» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Attribute Targets: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Attribute Targets: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: Attribute Targets\nusing System;\n\nvar info = typeof(Sample).GetCustomAttributes(typeof(TagAttribute), false);\nConsole.WriteLine(info.Length);\n[AttributeUsage(AttributeTargets.Class)]\nclass TagAttribute : Attribute { }\n[Tag] class Sample { }",
        "1",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(806,
        "AttributeUsage",
        "در این درس «AttributeUsage» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["AttributeUsage: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "AttributeUsage: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: AttributeUsage\nusing System;\n\nvar info = typeof(Sample).GetCustomAttributes(typeof(TagAttribute), false);\nConsole.WriteLine(info.Length);\n[AttributeUsage(AttributeTargets.Class)]\nclass TagAttribute : Attribute { }\n[Tag] class Sample { }",
        "1",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(807,
        "Conditional Attributes",
        "در این درس «Conditional Attributes» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Conditional Attributes: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Conditional Attributes: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: Conditional Attributes\nusing System;\n\nint value = 7;\nbool ok = value > 5;\nConsole.WriteLine(ok ? \"yes\" : \"no\");",
        "yes",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(808,
        "Obsolete Attribute",
        "در این درس «Obsolete Attribute» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Obsolete Attribute: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Obsolete Attribute: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: Obsolete Attribute\nusing System;\n\n#pragma warning disable CS0618\nConsole.WriteLine(new OldApi().Value);\nclass OldApi { [Obsolete(\"use NewApi\")] public int Value => 7; }",
        "7",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(809,
        "Caller Information Attributes",
        "در این درس «Caller Information Attributes» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Caller Information Attributes: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Caller Information Attributes: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar logger = new Logger();\nlogger.Run();\nclass Logger { public void Run() => Log(\"hello\"); public void Log(string message, [System.Runtime.CompilerServices.CallerMemberName] string caller = \"\") => Console.WriteLine($\"{caller}: {message}\"); }",
        "Run: hello",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(810,
        "Attributes on Generic Types",
        "در این درس «Attributes on Generic Types» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Attributes on Generic Types: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Attributes on Generic Types: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nConsole.WriteLine(typeof(Box<int>).Name);\nclass Box<T> { }",
        "Box`1",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(811,
        "Generic Attributes",
        "در این درس «Generic Attributes» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Generic Attributes: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Generic Attributes: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: Generic Attributes\nusing System;\n\nConsole.WriteLine(typeof(Box<int>).Name);\nclass Box<T> { }",
        "Box`1",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(812,
        "Reflection",
        "در این درس «Reflection» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Reflection: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Reflection: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nType type = typeof(string);\nConsole.WriteLine(type.Name);",
        "String",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(813,
        "System.Type",
        "در این درس «System.Type» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["System.Type: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "System.Type: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: System.Type\nusing System;\n\nType type = typeof(string);\nConsole.WriteLine(type.Name);",
        "String",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(814,
        "Assembly Metadata",
        "در این درس «Assembly Metadata» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Assembly Metadata: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Assembly Metadata: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar asm = typeof(Program).Assembly;\nConsole.WriteLine(asm.GetTypes().Length > 0);",
        "True",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(815,
        "Inspecting Types",
        "در این درس «Inspecting Types» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Inspecting Types: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Inspecting Types: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: Inspecting Types\nusing System;\n\nvar asm = typeof(Program).Assembly;\nConsole.WriteLine(asm.GetTypes().Length > 0);",
        "True",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(816,
        "Inspecting Members",
        "در این درس «Inspecting Members» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Inspecting Members: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Inspecting Members: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar members = typeof(DateTime).GetMembers();\nConsole.WriteLine(members.Length > 0);",
        "True",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(817,
        "Inspecting Methods",
        "در این درس «Inspecting Methods» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Inspecting Methods: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Inspecting Methods: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar methods = typeof(string).GetMethods();\nConsole.WriteLine(methods.Length > 0);",
        "True",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(818,
        "Inspecting Properties",
        "در این درس «Inspecting Properties» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Inspecting Properties: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Inspecting Properties: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar props = typeof(DateTime).GetProperties();\nConsole.WriteLine(props.Length > 0);",
        "True",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(819,
        "Creating Objects with Reflection",
        "در این درس «Creating Objects with Reflection» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Creating Objects with Reflection: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Creating Objects with Reflection: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar obj = Activator.CreateInstance(typeof(System.Text.StringBuilder));\nConsole.WriteLine(obj is System.Text.StringBuilder);",
        "True",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(820,
        "Invoking Methods Dynamically",
        "در این درس «Invoking Methods Dynamically» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Invoking Methods Dynamically: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Invoking Methods Dynamically: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nvar result = typeof(Math).GetMethod(\"Abs\", new[] { typeof(int) })!.Invoke(null, new object[] { -5 });\nConsole.WriteLine(result);",
        "5",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(821,
        "Reflection Performance",
        "در این درس «Reflection Performance» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Reflection Performance: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Reflection Performance: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\nConsole.WriteLine(\"Cache reflection results for hot paths.\");",
        "Cache reflection results for hot paths.",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(822,
        "Dynamic Language Runtime",
        "در این درس «Dynamic Language Runtime» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["Dynamic Language Runtime: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "Dynamic Language Runtime: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\ndynamic value = \"text\";\nConsole.WriteLine(value.Length);",
        "4",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(823,
        "dynamic Keyword",
        "در این درس «dynamic Keyword» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["dynamic Keyword: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "dynamic Keyword: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "// Focus: dynamic Keyword\nusing System;\n\ndynamic value = \"text\";\nConsole.WriteLine(value.Length);",
        "4",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

    add(824,
        "ExpandoObject",
        "در این درس «ExpandoObject» را بررسی می‌کنیم؛ Attributeها فراداده و Reflection امکان بازرسی و ساخت پویا را فراهم می‌کند.",
        ["ExpandoObject: Attributeها رفتار، مستندسازی و اطلاعات زمان اجرا به کد اضافه می‌کنند.", "ExpandoObject: System.Type و Reflection دسترسی به اعضا و فراخوانی متدها را ممکن می‌سازد.", "کاربرد عملی: Reflection قدرتمند اما کند است؛ نتیجه را cache کنید."],
        "using System;\n\ndynamic obj = new System.Dynamic.ExpandoObject();\nobj.Name = \"Ali\";\nConsole.WriteLine(obj.Name);",
        "Ali",
        "در مسیرهای داغ برنامه از Reflection زیاد استفاده نکنید.",
        "csharp");

})();
