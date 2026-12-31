(function () {
    const add = csharpGroup("15. Arrays");

    add(302,
        "Introduction to Arrays",
        "در این درس «Introduction to Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Introduction to Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Introduction to Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 2, 4, 6 };\nConsole.WriteLine(string.Join(\"|\", values));",
        "2|4|6",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(303,
        "Declaring Arrays",
        "در این درس «Declaring Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Declaring Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Declaring Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] numbers = new int[3];\nnumbers[0] = 10;\nConsole.WriteLine(numbers[0]);",
        "10",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(304,
        "Creating Arrays",
        "در این درس «Creating Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Creating Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Creating Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "// Focus: Creating Arrays\nusing System;\n\nint[] numbers = new int[3];\nnumbers[0] = 10;\nConsole.WriteLine(numbers[0]);",
        "10",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(305,
        "Initializing Arrays",
        "در این درس «Initializing Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Initializing Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Initializing Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 3, 1, 4 };\nConsole.WriteLine(values.Length);",
        "3",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(306,
        "Array Elements",
        "در این درس «Array Elements» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array Elements: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array Elements: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "// Focus: Array Elements\nusing System;\n\nint[] values = { 3, 1, 4 };\nConsole.WriteLine(values.Length);",
        "3",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(307,
        "Array Indexing",
        "در این درس «Array Indexing» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array Indexing: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array Indexing: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nstring[] names = { \"Ali\", \"Sara\", \"Reza\" };\nConsole.WriteLine(names[1]);",
        "Sara",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(308,
        "Array Length",
        "در این درس «Array Length» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array Length: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array Length: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = new int[5];\nConsole.WriteLine(values.Length);",
        "5",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(309,
        "Accessing Array Elements",
        "در این درس «Accessing Array Elements» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Accessing Array Elements: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Accessing Array Elements: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "// Focus: Accessing Array Elements\nusing System;\n\nstring[] names = { \"Ali\", \"Sara\", \"Reza\" };\nConsole.WriteLine(names[1]);",
        "Sara",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(310,
        "Updating Array Elements",
        "در این درس «Updating Array Elements» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Updating Array Elements: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Updating Array Elements: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 1, 2, 3 };\nvalues[1] = 20;\nConsole.WriteLine(values[1]);",
        "20",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(311,
        "Looping Through Arrays",
        "در این درس «Looping Through Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Looping Through Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Looping Through Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "// Focus: Looping Through Arrays\nusing System;\n\nint[] values = { 2, 4, 6 };\nforeach (int value in values) Console.Write(value);",
        "246",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(312,
        "Sorting Arrays",
        "در این درس «Sorting Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Sorting Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Sorting Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 4, 1, 3, 2 };\nArray.Sort(values);\nConsole.WriteLine(string.Join(\",\", values));",
        "1,2,3,4",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(313,
        "Searching Arrays",
        "در این درس «Searching Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Searching Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Searching Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 4, 1, 3 };\nConsole.WriteLine(Array.IndexOf(values, 3));",
        "2",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(314,
        "Array.Copy()",
        "در این درس «Array.Copy()» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array.Copy(): C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array.Copy(): کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] source = { 1, 2, 3 };\nint[] target = new int[3];\nArray.Copy(source, target, 3);\nConsole.WriteLine(string.Join(\",\", target));",
        "1,2,3",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(315,
        "Array.Clone()",
        "در این درس «Array.Clone()» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array.Clone(): C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array.Clone(): کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] source = { 1, 2, 3 };\nint[] copy = (int[])source.Clone();\ncopy[0] = 9;\nConsole.WriteLine($\"{source[0]},{copy[0]}\");",
        "1,9",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(316,
        "Array.Clear()",
        "در این درس «Array.Clear()» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array.Clear(): C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array.Clear(): کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 1, 2, 3 };\nArray.Clear(values, 0, 2);\nConsole.WriteLine(string.Join(\",\", values));",
        "0,0,3",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(317,
        "Array.Resize()",
        "در این درس «Array.Resize()» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array.Resize(): C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array.Resize(): کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 1, 2 };\nArray.Resize(ref values, 4);\nConsole.WriteLine(values.Length);",
        "4",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(318,
        "Array.IndexOf()",
        "در این درس «Array.IndexOf()» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array.IndexOf(): C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array.IndexOf(): کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nstring[] names = { \"a\", \"b\", \"c\" };\nConsole.WriteLine(Array.IndexOf(names, \"b\"));",
        "1",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(319,
        "Array.Reverse()",
        "در این درس «Array.Reverse()» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Array.Reverse(): C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Array.Reverse(): کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[] values = { 1, 2, 3 };\nArray.Reverse(values);\nConsole.WriteLine(string.Join(\",\", values));",
        "3,2,1",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(320,
        "Multidimensional Arrays",
        "در این درس «Multidimensional Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Multidimensional Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Multidimensional Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[,] grid = { { 1, 2 }, { 3, 4 } };\nConsole.WriteLine($\"{grid[1, 0]} {grid.GetLength(0)}x{grid.GetLength(1)}\");",
        "3 2x2",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(321,
        "Two-Dimensional Arrays",
        "در این درس «Two-Dimensional Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Two-Dimensional Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Two-Dimensional Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "// Focus: Two-Dimensional Arrays\nusing System;\n\nint[,] grid = { { 1, 2 }, { 3, 4 } };\nConsole.WriteLine($\"{grid[1, 0]} {grid.GetLength(0)}x{grid.GetLength(1)}\");",
        "3 2x2",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

    add(322,
        "Jagged Arrays",
        "در این درس «Jagged Arrays» را بررسی می‌کنیم؛ آرایه‌ها مجموعه‌ای با اندازهٔ ثابت و نمایه‌گذاری صفرپایه هستند.",
        ["Jagged Arrays: C# آرایه‌های یک‌بعدی، چندبعدی و jagged را پشتیبانی می‌کند.", "Jagged Arrays: کلاس Array متدهای Copy، Clear، Resize، Sort و Reverse دارد.", "کاربرد عملی: مرزهای آرایه را بررسی کنید تا IndexOutOfRangeException رخ ندهد."],
        "using System;\n\nint[][] rows = { new[] { 1, 2 }, new[] { 3 } };\nConsole.WriteLine($\"{rows[0][1]} {rows[1][0]}\");",
        "2 3",
        "برای اندازه‌های پویا List<T> گزینهٔ منعطف‌تری است.",
        "csharp");

})();
