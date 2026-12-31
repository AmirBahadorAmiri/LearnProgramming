(function () {
    const add = csharpGroup("18. Parameters, References and Scope");

    add(380,
        "Value Parameters",
        "در این درس «Value Parameters» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Value Parameters: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Value Parameters: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nvoid Change(int x) { x = 99; }\nint value = 5; Change(value);\nConsole.WriteLine(value);",
        "5",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(381,
        "ref Parameters",
        "در این درس «ref Parameters» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["ref Parameters: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "ref Parameters: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nvoid Increment(ref int x) { x++; }\nint value = 5; Increment(ref value);\nConsole.WriteLine(value);",
        "6",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(382,
        "out Parameters",
        "در این درس «out Parameters» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["out Parameters: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "out Parameters: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nbool TryHalf(int n, out int result) { result = n / 2; return n % 2 == 0; }\nConsole.WriteLine(TryHalf(8, out int value) + \" \" + value);",
        "True 4",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(383,
        "in Parameters",
        "در این درس «in Parameters» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["in Parameters: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "in Parameters: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint Magnitude(in int value) => Math.Abs(value);\nConsole.WriteLine(Magnitude(-7));",
        "7",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(384,
        "params Parameters",
        "در این درس «params Parameters» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["params Parameters: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "params Parameters: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\nusing System.Linq;\n\nint Sum(params int[] values) => values.Sum();\nConsole.WriteLine(Sum(1, 2, 3, 4));",
        "10",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(385,
        "params Arrays",
        "در این درس «params Arrays» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["params Arrays: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "params Arrays: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "// Focus: params Arrays\nusing System;\nusing System.Linq;\n\nint Sum(params int[] values) => values.Sum();\nConsole.WriteLine(Sum(1, 2, 3, 4));",
        "10",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(386,
        "params Collections",
        "در این درس «params Collections» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["params Collections: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "params Collections: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\n// C# 13 extends params to collections such as ReadOnlySpan<T>.\n// int Count(params ReadOnlySpan<int> values) => values.Length;\nint Count(params int[] values) => values.Length;\nConsole.WriteLine(Count(1, 2, 3));",
        "3",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(387,
        "Named Arguments",
        "در این درس «Named Arguments» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Named Arguments: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Named Arguments: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "// Focus: Named Arguments\nusing System;\n\nstring Make(string city, string country) => $\"{city}, {country}\";\nConsole.WriteLine(Make(country: \"Iran\", city: \"Tehran\"));",
        "Tehran, Iran",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(388,
        "Optional Arguments",
        "در این درس «Optional Arguments» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Optional Arguments: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Optional Arguments: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint Power(int value, int exponent = 2) => (int)Math.Pow(value, exponent);\nConsole.WriteLine(Power(3));",
        "9",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(389,
        "Default Parameter Values",
        "در این درس «Default Parameter Values» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Default Parameter Values: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Default Parameter Values: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "// Focus: Default Parameter Values\nusing System;\n\nstring Greet(string name = \"guest\") => $\"Hello {name}\";\nConsole.WriteLine(Greet());",
        "Hello guest",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(390,
        "Ref Returns",
        "در این درس «Ref Returns» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Ref Returns: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Ref Returns: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint[] values = { 1, 2, 3 };\nref int slot = ref values[1];\nslot = 20;\nConsole.WriteLine(values[1]);",
        "20",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(391,
        "Ref Locals",
        "در این درس «Ref Locals» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Ref Locals: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Ref Locals: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint value = 5;\nref int alias = ref value;\nalias = 9;\nConsole.WriteLine(value);",
        "9",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(392,
        "Ref Readonly",
        "در این درس «Ref Readonly» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Ref Readonly: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Ref Readonly: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint Read(in int value) => value;\nint number = 42;\nConsole.WriteLine(Read(in number));",
        "42",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(393,
        "ref readonly Parameters",
        "در این درس «ref readonly Parameters» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["ref readonly Parameters: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "ref readonly Parameters: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "// Focus: ref readonly Parameters\nusing System;\n\nint Read(in int value) => value;\nint number = 42;\nConsole.WriteLine(Read(in number));",
        "42",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(394,
        "Scoped References",
        "در این درس «Scoped References» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Scoped References: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Scoped References: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nSpan<int> values = stackalloc int[] { 1, 2, 3 };\nConsole.WriteLine(values.Length);",
        "3",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(395,
        "Variable Scope",
        "در این درس «Variable Scope» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Variable Scope: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Variable Scope: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "// Focus: Variable Scope\nusing System;\n\nint outer = 1;\n{\n    int inner = 2;\n    Console.WriteLine(outer + inner);\n}",
        "3",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(396,
        "Block Scope",
        "در این درس «Block Scope» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Block Scope: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Block Scope: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint x = 1;\n{ int y = 2; Console.WriteLine(x + y); }",
        "3",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(397,
        "Class Scope",
        "در این درس «Class Scope» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Class Scope: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Class Scope: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nvar c = new Counter(); c.Increment(); c.Increment();\nConsole.WriteLine(c.Value);\nclass Counter { public int Value { get; private set; } public void Increment() => Value++; }",
        "2",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(398,
        "Namespace Scope",
        "در این درس «Namespace Scope» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Namespace Scope: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Namespace Scope: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nConsole.WriteLine(\"Types in a namespace are accessed with using or qualification.\");",
        "Types in a namespace are accessed with using or qualification.",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(399,
        "Static Local Variables and Closures",
        "در این درس «Static Local Variables and Closures» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Static Local Variables and Closures: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Static Local Variables and Closures: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint MakeCounter() { int n = 0; return ++n; }\nConsole.WriteLine(MakeCounter());",
        "1",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(400,
        "Definite Assignment Rules",
        "در این درس «Definite Assignment Rules» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Definite Assignment Rules: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Definite Assignment Rules: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nint value;\nvalue = 10;\nConsole.WriteLine(value);",
        "10",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

    add(401,
        "Parameter Passing Best Practices",
        "در این درس «Parameter Passing Best Practices» را بررسی می‌کنیم؛ پارامترها نحوهٔ انتقال داده به متد و دامنهٔ متغیرها را تعیین می‌کنند.",
        ["Parameter Passing Best Practices: پارامترهای ref و out ارجاعی هستند و in برای ورودی فقط‌خواندنی بهینه است.", "Parameter Passing Best Practices: params ورودی متغیر و ref return دسترسی مرجع به مقدار می‌دهد.", "کاربرد عملی: خروجی چندگانه را با tuple یا out شفاف کنید."],
        "using System;\n\nvoid Print(in int value) => Console.WriteLine(value);\nint number = 7; Print(in number);",
        "7",
        "از ref و out فقط وقتی لازم است استفاده کنید.",
        "csharp");

})();
