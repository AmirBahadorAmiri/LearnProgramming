(function () {
    const add = csharpGroup("17. Methods");

    add(354,
        "Introduction to Methods",
        "در این درس «Introduction to Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Introduction to Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Introduction to Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nint Sum(int a, int b) => a + b;\nConsole.WriteLine($\"sum={Sum(4, 5)}\");",
        "sum=9",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(355,
        "Defining Methods",
        "در این درس «Defining Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Defining Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Defining Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nint Add(int a, int b) => a + b;\nConsole.WriteLine(Add(3, 4));",
        "7",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(356,
        "Calling Methods",
        "در این درس «Calling Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Calling Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Calling Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "// Focus: Calling Methods\nusing System;\n\nint Add(int a, int b) => a + b;\nConsole.WriteLine(Add(3, 4));",
        "7",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(357,
        "Method Signatures",
        "در این درس «Method Signatures» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Signatures: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Signatures: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nstring Format(string name, int age) => $\"{name}:{age}\";\nConsole.WriteLine(Format(\"Ali\", 30));",
        "Ali:30",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(358,
        "Method Return Types",
        "در این درس «Method Return Types» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Return Types: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Return Types: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\ndouble Half(double value) => value / 2;\nConsole.WriteLine(Half(9));",
        "4.5",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(359,
        "void Methods",
        "در این درس «void Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["void Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "void Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nvoid Greet() => Console.WriteLine(\"Hello\");\nGreet();",
        "Hello",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(360,
        "Returning Values",
        "در این درس «Returning Values» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Returning Values: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Returning Values: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nbool IsEven(int n) => n % 2 == 0;\nConsole.WriteLine(IsEven(8));",
        "True",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(361,
        "Method Parameters",
        "در این درس «Method Parameters» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Parameters: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Parameters: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nint Multiply(int x, int y) => x * y;\nConsole.WriteLine(Multiply(6, 7));",
        "42",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(362,
        "Method Arguments",
        "در این درس «Method Arguments» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Arguments: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Arguments: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "// Focus: Method Arguments\nusing System;\n\nint Multiply(int x, int y) => x * y;\nConsole.WriteLine(Multiply(6, 7));",
        "42",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(363,
        "Default Parameters",
        "در این درس «Default Parameters» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Default Parameters: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Default Parameters: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nstring Greet(string name = \"guest\") => $\"Hello {name}\";\nConsole.WriteLine(Greet());",
        "Hello guest",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(364,
        "Named Arguments",
        "در این درس «Named Arguments» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Named Arguments: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Named Arguments: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nstring Make(string city, string country) => $\"{city}, {country}\";\nConsole.WriteLine(Make(country: \"Iran\", city: \"Tehran\"));",
        "Tehran, Iran",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(365,
        "Optional Parameters",
        "در این درس «Optional Parameters» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Optional Parameters: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Optional Parameters: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "// Focus: Optional Parameters\nusing System;\n\nstring Greet(string name = \"guest\") => $\"Hello {name}\";\nConsole.WriteLine(Greet());",
        "Hello guest",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(366,
        "Method Overloading",
        "در این درس «Method Overloading» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Overloading: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Overloading: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nvar calc = new AreaCalculator();\nConsole.WriteLine($\"{calc.Area(3)} {calc.Area(2, 4)}\");\nclass AreaCalculator { public int Area(int side) => side * side; public int Area(int w, int h) => w * h; }",
        "9 8",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(367,
        "Method Overload Resolution",
        "در این درس «Method Overload Resolution» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Overload Resolution: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Overload Resolution: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nvar printer = new Printer();\nprinter.Show(5);\nprinter.Show(2.5);\nclass Printer { public void Show(int x) => Console.WriteLine($\"int {x}\"); public void Show(double x) => Console.WriteLine($\"double {x}\"); }",
        "int 5\ndouble 2.5",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(368,
        "Expression-Bodied Methods",
        "در این درس «Expression-Bodied Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Expression-Bodied Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Expression-Bodied Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nint Square(int n) => n * n;\nConsole.WriteLine(Square(6));",
        "36",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(369,
        "Local Functions",
        "در این درس «Local Functions» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Local Functions: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Local Functions: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nint Cube(int n) { return n * n * n; }\nConsole.WriteLine(Cube(3));",
        "27",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(370,
        "Static Local Functions",
        "در این درس «Static Local Functions» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Static Local Functions: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Static Local Functions: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nstatic int Double(int n) => n * 2;\nConsole.WriteLine(Double(11));",
        "22",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(371,
        "Recursive Methods",
        "در این درس «Recursive Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Recursive Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Recursive Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nint Fact(int n) => n <= 1 ? 1 : n * Fact(n - 1);\nConsole.WriteLine(Fact(5));",
        "120",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(372,
        "Extension Methods",
        "در این درس «Extension Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Extension Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Extension Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nConsole.WriteLine(\"hello\".Shout());\nstatic class TextExtensions { public static string Shout(this string s) => s.ToUpper() + \"!\"; }",
        "HELLO!",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(373,
        "Generic Methods",
        "در این درس «Generic Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Generic Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Generic Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nT Identity<T>(T value) => value;\nConsole.WriteLine(Identity(42));",
        "42",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(374,
        "Partial Methods",
        "در این درس «Partial Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Partial Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Partial Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nvar p = new Widget();\nConsole.WriteLine(p.Name);\npartial class Widget { public string Name => \"Widget\"; }",
        "Widget",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(375,
        "Async Methods",
        "در این درس «Async Methods» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Async Methods: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Async Methods: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(1);\nConsole.WriteLine(\"async method completed\");",
        "async method completed",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(376,
        "Method Documentation",
        "در این درس «Method Documentation» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Documentation: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Documentation: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\n/// <summary>Adds two numbers.</summary>\nint Add(int a, int b) => a + b;\nConsole.WriteLine(Add(2, 5));",
        "7",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(377,
        "Method Scope",
        "در این درس «Method Scope» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Scope: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Scope: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "using System;\n\nConsole.WriteLine(Demo.Value());\nclass Demo { private static int Secret() => 7; public static int Value() => Secret(); }",
        "7",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(378,
        "Method Visibility",
        "در این درس «Method Visibility» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Visibility: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Visibility: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "// Focus: Method Visibility\nusing System;\n\nConsole.WriteLine(Demo.Value());\nclass Demo { private static int Secret() => 7; public static int Value() => Secret(); }",
        "7",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

    add(379,
        "Method Best Practices",
        "در این درس «Method Best Practices» را بررسی می‌کنیم؛ متدها واحدهای منطقی کد را تعریف، فراخوانی و دوباره استفاده می‌کنند.",
        ["Method Best Practices: امضای متد شامل نام، نوع بازگشتی و پارامترهاست.", "Method Best Practices: overloading، پارامترهای اختیاری، متدهای محلی و extension methods انعطاف می‌دهند.", "کاربرد عملی: هر متد را روی یک مسئلهٔ مشخص متمرکز کنید."],
        "// Focus: Method Best Practices\nusing System;\n\nint Sum(int a, int b) => a + b;\nConsole.WriteLine($\"sum={Sum(4, 5)}\");",
        "sum=9",
        "متدهای کوتاه با نام روشن بهتر از متدهای بزرگ هستند.",
        "csharp");

})();
