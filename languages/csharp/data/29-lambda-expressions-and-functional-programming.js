(function () {
    const add = csharpGroup("29. Lambda Expressions and Functional Programming");

    add(623,
        "Introduction to Lambda Expressions",
        "در این درس «Introduction to Lambda Expressions» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Introduction to Lambda Expressions: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Introduction to Lambda Expressions: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> pure = x => x * x;\nConsole.WriteLine(pure(7));",
        "49",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(624,
        "Lambda Syntax",
        "در این درس «Lambda Syntax» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Lambda Syntax: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Lambda Syntax: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> square = x => x * x;\nConsole.WriteLine(square(6));",
        "36",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(625,
        "Expression Lambdas",
        "در این درس «Expression Lambdas» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Expression Lambdas: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Expression Lambdas: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "// Focus: Expression Lambdas\nusing System;\n\nFunc<int, int> square = x => x * x;\nConsole.WriteLine(square(6));",
        "36",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(626,
        "Statement Lambdas",
        "در این درس «Statement Lambdas» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Statement Lambdas: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Statement Lambdas: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> addOne = x => { int result = x + 1; return result; };\nConsole.WriteLine(addOne(9));",
        "10",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(627,
        "Lambda Parameters",
        "در این درس «Lambda Parameters» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Lambda Parameters: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Lambda Parameters: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int, int> multiply = (a, b) => a * b;\nConsole.WriteLine(multiply(3, 4));",
        "12",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(628,
        "Lambda Return Values",
        "در این درس «Lambda Return Values» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Lambda Return Values: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Lambda Return Values: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, string> label = n => n > 0 ? \"positive\" : \"other\";\nConsole.WriteLine(label(2));",
        "positive",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(629,
        "Captured Variables",
        "در این درس «Captured Variables» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Captured Variables: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Captured Variables: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nint factor = 3;\nFunc<int, int> scale = x => x * factor;\nConsole.WriteLine(scale(5));",
        "15",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(630,
        "Closures",
        "در این درس «Closures» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Closures: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Closures: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "// Focus: Closures\nusing System;\n\nint factor = 3;\nFunc<int, int> scale = x => x * factor;\nConsole.WriteLine(scale(5));",
        "15",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(631,
        "Anonymous Functions",
        "در این درس «Anonymous Functions» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Anonymous Functions: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Anonymous Functions: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> f = delegate (int x) { return x + 2; };\nConsole.WriteLine(f(3));",
        "5",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(632,
        "Expression-Bodied Members",
        "در این درس «Expression-Bodied Members» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Expression-Bodied Members: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Expression-Bodied Members: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nvar p = new Person(\"Ali\");\nConsole.WriteLine(p.Label);\nclass Person { private readonly string _name; public Person(string n) => _name = n; public string Label => $\"Name: {_name}\"; }",
        "Name: Ali",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(633,
        "Func and Action Lambdas",
        "در این درس «Func and Action Lambdas» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Func and Action Lambdas: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Func and Action Lambdas: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> square = x => x * x;\nAction<string> print = s => Console.WriteLine(s);\nprint(square(4).ToString());",
        "16",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(634,
        "Static Lambdas",
        "در این درس «Static Lambdas» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Static Lambdas: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Static Lambdas: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> twice = static x => x * 2;\nConsole.WriteLine(twice(8));",
        "16",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(635,
        "Lambda Type Inference",
        "در این درس «Lambda Type Inference» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Lambda Type Inference: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Lambda Type Inference: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nvar add = (int a, int b) => a + b;\nConsole.WriteLine(add(2, 2));",
        "4",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(636,
        "Natural Function Types",
        "در این درس «Natural Function Types» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Natural Function Types: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Natural Function Types: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nvar greet = (string name) => $\"Hi {name}\";\nConsole.WriteLine(greet(\"Ali\"));",
        "Hi Ali",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(637,
        "Simple Lambda Parameters with Modifiers",
        "در این درس «Simple Lambda Parameters with Modifiers» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Simple Lambda Parameters with Modifiers: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Simple Lambda Parameters with Modifiers: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> negate = (int x) => -x;\nConsole.WriteLine(negate(5));",
        "-5",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(638,
        "Method Groups",
        "در این درس «Method Groups» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Method Groups: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Method Groups: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nFunc<int, int> f = Double;\nConsole.WriteLine(f(4));\nstatic int Double(int n) => n * 2;",
        "8",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(639,
        "Local Functions vs Lambdas",
        "در این درس «Local Functions vs Lambdas» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Local Functions vs Lambdas: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Local Functions vs Lambdas: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "using System;\n\nint Local(int x) => x + 1;\nFunc<int, int> lambda = x => x + 1;\nConsole.WriteLine($\"{Local(2)} {lambda(2)}\");",
        "3 3",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(640,
        "Functional Programming Concepts",
        "در این درس «Functional Programming Concepts» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Functional Programming Concepts: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Functional Programming Concepts: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "// Focus: Functional Programming Concepts\nusing System;\n\nFunc<int, int> pure = x => x * x;\nConsole.WriteLine(pure(7));",
        "49",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(641,
        "Immutability",
        "در این درس «Immutability» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Immutability: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Immutability: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "// Focus: Immutability\nusing System;\n\nFunc<int, int> pure = x => x * x;\nConsole.WriteLine(pure(7));",
        "49",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

    add(642,
        "Pure Functions",
        "در این درس «Pure Functions» را بررسی می‌کنیم؛ عبارات لامبدا توابع کوتاه و inline می‌سازند و پایهٔ برنامه‌نویسی تابعی‌اند.",
        ["Pure Functions: لامبدا می‌تواند expression یا statement و متغیرهای بیرونی را capture کند.", "Pure Functions: توابع pure و immutable داده را قابل پیش‌بینی‌تر می‌کنند.", "کاربرد عملی: از لامبدا در LINQ، رویدادها و callbackها استفاده کنید."],
        "// Focus: Pure Functions\nusing System;\n\nFunc<int, int> pure = x => x * x;\nConsole.WriteLine(pure(7));",
        "49",
        "در لامبداهای static از capture ناخواسته پرهیز کنید.",
        "csharp");

})();
