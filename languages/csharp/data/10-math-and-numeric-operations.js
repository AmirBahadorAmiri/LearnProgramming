(function () {
    const add = csharpGroup("10. Math and Numeric Operations");

    add(205,
        "Math Class",
        "در این درس «Math Class» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math Class: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math Class: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine($\"round={Math.Round(2.5, MidpointRounding.AwayFromZero)} max={Math.Max(3, 8)}\");",
        "round=3 max=8",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(206,
        "Math Constants",
        "در این درس «Math Constants» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math Constants: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math Constants: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine($\"PI={Math.PI:F2} E={Math.E:F2}\");",
        "PI=3.14 E=2.72",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(207,
        "Math.Abs()",
        "در این درس «Math.Abs()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Abs(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Abs(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Abs(-12));",
        "12",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(208,
        "Math.Round()",
        "در این درس «Math.Round()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Round(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Round(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Round(3.6));",
        "4",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(209,
        "Math.Ceiling()",
        "در این درس «Math.Ceiling()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Ceiling(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Ceiling(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Ceiling(3.1));",
        "4",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(210,
        "Math.Floor()",
        "در این درس «Math.Floor()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Floor(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Floor(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Floor(3.9));",
        "3",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(211,
        "Math.Sqrt()",
        "در این درس «Math.Sqrt()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Sqrt(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Sqrt(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Sqrt(81));",
        "9",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(212,
        "Math.Pow()",
        "در این درس «Math.Pow()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Pow(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Pow(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Pow(2, 5));",
        "32",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(213,
        "Math.Max()",
        "در این درس «Math.Max()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Max(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Max(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Max(7, 12));",
        "12",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(214,
        "Math.Min()",
        "در این درس «Math.Min()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Min(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Min(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Min(7, 12));",
        "7",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(215,
        "Math.Clamp()",
        "در این درس «Math.Clamp()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Clamp(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Clamp(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Clamp(150, 0, 100));",
        "100",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(216,
        "Math.Sign()",
        "در این درس «Math.Sign()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Sign(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Sign(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Math.Sign(-8));",
        "-1",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(217,
        "Math.Exp() and Math.Log()",
        "در این درس «Math.Exp() and Math.Log()» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Math.Exp() and Math.Log(): Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Math.Exp() and Math.Log(): Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine($\"exp(0)={Math.Exp(0)} log(1)={Math.Log(1)}\");",
        "exp(0)=1 log(1)=0",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(218,
        "Trigonometric Functions",
        "در این درس «Trigonometric Functions» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Trigonometric Functions: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Trigonometric Functions: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine($\"sin(0)={Math.Sin(0)} cos(0)={Math.Cos(0)}\");",
        "sin(0)=0 cos(0)=1",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(219,
        "Random Class",
        "در این درس «Random Class» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Random Class: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Random Class: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nvar random = new Random(42);\nConsole.WriteLine($\"seeded random in range: {random.Next(1, 100) is >= 1 and < 100}\");",
        "seeded random in range: True",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(220,
        "Random Number Generation",
        "در این درس «Random Number Generation» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Random Number Generation: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Random Number Generation: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nvar random = new Random(7);\nint value = random.Next(10);\nConsole.WriteLine($\"range check: {value >= 0 && value < 10}\");",
        "range check: True",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(221,
        "Random Number Ranges",
        "در این درس «Random Number Ranges» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Random Number Ranges: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Random Number Ranges: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nvar random = new Random(1);\nint value = random.Next(10, 20);\nConsole.WriteLine($\"range check: {value >= 10 && value < 20}\");",
        "range check: True",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(222,
        "Numeric Precision",
        "در این درس «Numeric Precision» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Numeric Precision: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Numeric Precision: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\nConsole.WriteLine($\"double={1.0 / 3.0:F6} decimal={1.0m / 3.0m:F6}\");",
        "double=0.333333 decimal=0.333333",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(223,
        "Floating-Point Precision",
        "در این درس «Floating-Point Precision» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Floating-Point Precision: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Floating-Point Precision: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\ndouble value = 0.1 + 0.2;\nConsole.WriteLine(Math.Abs(value - 0.3) < 1e-9);",
        "True",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

    add(224,
        "Decimal Arithmetic",
        "در این درس «Decimal Arithmetic» را بررسی می‌کنیم؛ کلاس Math، Random و انواع عددی ابزارهای محاسبات عددی C# هستند.",
        ["Decimal Arithmetic: Math توابع رایج مانند Round، Sqrt و Pow را فراهم می‌کند.", "Decimal Arithmetic: Random اعداد شبه‌تصادفی تولید می‌کند و برای امنیت از RandomNumberGenerator استفاده می‌شود.", "کاربرد عملی: دقت double، float و decimal را متناسب با کار انتخاب کنید."],
        "using System;\n\ndecimal total = 0.1m + 0.2m;\nConsole.WriteLine(total == 0.3m);",
        "True",
        "برای مقایسهٔ اعداد اعشاری از خطای گرد کردن آگاه باشید.",
        "csharp");

})();
