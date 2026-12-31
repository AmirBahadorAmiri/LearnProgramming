(function () {
    const add = csharpGroup("27. Nullable Types and Null Safety");

    add(581,
        "Introduction to Nullability",
        "در این درس «Introduction to Nullability» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Introduction to Nullability: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Introduction to Nullability: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nstring? input = null;\nConsole.WriteLine(input ?? \"safe default\");",
        "safe default",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(582,
        "Nullable Value Types",
        "در این درس «Nullable Value Types» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Nullable Value Types: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Nullable Value Types: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nint? age = null;\nConsole.WriteLine(age ?? -1);",
        "-1",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(583,
        "Nullable Reference Types",
        "در این درس «Nullable Reference Types» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Nullable Reference Types: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Nullable Reference Types: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nstring? name = null;\nConsole.WriteLine(name ?? \"unknown\");",
        "unknown",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(584,
        "Nullable Value Type Syntax",
        "در این درس «Nullable Value Type Syntax» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Nullable Value Type Syntax: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Nullable Value Type Syntax: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "// Focus: Nullable Value Type Syntax\nusing System;\n\nint? age = null;\nConsole.WriteLine(age ?? -1);",
        "-1",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(585,
        "Nullable Reference Type Annotations",
        "در این درس «Nullable Reference Type Annotations» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Nullable Reference Type Annotations: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Nullable Reference Type Annotations: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\n#nullable enable\nstring? name = null;\nConsole.WriteLine(name is null ? \"null\" : name);",
        "null",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(586,
        "Nullable Context",
        "در این درس «Nullable Context» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Nullable Context: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Nullable Context: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "// Focus: Nullable Context\nusing System;\n\n#nullable enable\nstring? name = null;\nConsole.WriteLine(name is null ? \"null\" : name);",
        "null",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(587,
        "Nullable Warnings",
        "در این درس «Nullable Warnings» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Nullable Warnings: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Nullable Warnings: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\n#nullable enable\nstring? name = null;\nConsole.WriteLine(name?.Length ?? 0);",
        "0",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(588,
        "Null Checks",
        "در این درس «Null Checks» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Null Checks: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Null Checks: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nstring? name = null;\nif (name is null) Console.WriteLine(\"missing\");",
        "missing",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(589,
        "Null-Coalescing Operator",
        "در این درس «Null-Coalescing Operator» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Null-Coalescing Operator: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Null-Coalescing Operator: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "// Focus: Null-Coalescing Operator\nusing System;\n\nstring? name = null;\nstring display = name ?? \"guest\";\nConsole.WriteLine(display);",
        "guest",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(590,
        "Null-Coalescing Assignment",
        "در این درس «Null-Coalescing Assignment» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Null-Coalescing Assignment: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Null-Coalescing Assignment: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "// Focus: Null-Coalescing Assignment\nusing System;\n\nstring? name = null;\nname ??= \"guest\";\nConsole.WriteLine(name);",
        "guest",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(591,
        "Null-Conditional Operator",
        "در این درس «Null-Conditional Operator» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Null-Conditional Operator: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Null-Conditional Operator: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nstring? name = null;\nConsole.WriteLine(name?.Length ?? -1);",
        "-1",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(592,
        "Null Forgiving Operator",
        "در این درس «Null Forgiving Operator» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Null Forgiving Operator: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Null Forgiving Operator: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nstring? name = \"C#\";\nConsole.WriteLine(name!.Length);",
        "2",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(593,
        "Nullable Value Type Members",
        "در این درس «Nullable Value Type Members» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Nullable Value Type Members: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Nullable Value Type Members: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nint? value = 5;\nConsole.WriteLine($\"{value.HasValue} {value.Value}\");",
        "True 5",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(594,
        "HasValue and Value",
        "در این درس «HasValue and Value» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["HasValue and Value: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "HasValue and Value: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "// Focus: HasValue and Value\nusing System;\n\nint? value = 5;\nConsole.WriteLine($\"{value.HasValue} {value.Value}\");",
        "True 5",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(595,
        "GetValueOrDefault()",
        "در این درس «GetValueOrDefault()» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["GetValueOrDefault(): برای انواع مقداری T? مقدار null را ممکن می‌کند.", "GetValueOrDefault(): Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nint? value = null;\nConsole.WriteLine(value.GetValueOrDefault(10));",
        "10",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(596,
        "Pattern Matching for Null",
        "در این درس «Pattern Matching for Null» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Pattern Matching for Null: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Pattern Matching for Null: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nstring? name = null;\nConsole.WriteLine(name is null ? \"none\" : name);",
        "none",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(597,
        "Null State Analysis",
        "در این درس «Null State Analysis» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Null State Analysis: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Null State Analysis: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\n#nullable enable\nstring? name = \"Ali\";\nif (name is not null) Console.WriteLine(name.Length);",
        "3",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(598,
        "Required Members and Nullability",
        "در این درس «Required Members and Nullability» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Required Members and Nullability: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Required Members and Nullability: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "using System;\n\nvar user = new User { Name = \"Sara\" };\nConsole.WriteLine(user.Name);\nclass User { public required string Name { get; set; } }",
        "Sara",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

    add(599,
        "Null-Safety Best Practices",
        "در این درس «Null-Safety Best Practices» را بررسی می‌کنیم؛ C# با nullable types و تحلیلگر nullable خطاهای null را کاهش می‌دهد.",
        ["Null-Safety Best Practices: برای انواع مقداری T? مقدار null را ممکن می‌کند.", "Null-Safety Best Practices: Nullable reference types هشدارهای ایستا دربارهٔ null می‌دهند.", "کاربرد عملی: از ?. و ?? برای دسترسی و مقدار پیش‌فرض امن استفاده کنید."],
        "// Focus: Null-Safety Best Practices\nusing System;\n\nstring? input = null;\nConsole.WriteLine(input ?? \"safe default\");",
        "safe default",
        "هشدارهای nullable را جدی بگیرید و با ! پنهان نکنید.",
        "csharp");

})();
