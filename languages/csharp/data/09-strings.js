(function () {
    const add = csharpGroup("09. Strings");

    add(179,
        "Introduction to Strings",
        "در این درس «Introduction to Strings» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Introduction to Strings: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Introduction to Strings: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring first = \"Hello\";\nstring second = \"C#\";\nConsole.WriteLine(first + \", \" + second + \"!\");",
        "Hello, C#!",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(180,
        "Creating Strings",
        "در این درس «Creating Strings» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Creating Strings: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Creating Strings: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "// Focus: Creating Strings\nusing System;\n\nstring first = \"Hello\";\nstring second = \"C#\";\nConsole.WriteLine(first + \", \" + second + \"!\");",
        "Hello, C#!",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(181,
        "String Literals",
        "در این درس «String Literals» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Literals: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Literals: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "// Focus: String Literals\nusing System;\n\nstring first = \"Hello\";\nstring second = \"C#\";\nConsole.WriteLine(first + \", \" + second + \"!\");",
        "Hello, C#!",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(182,
        "String Immutability",
        "در این درس «String Immutability» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Immutability: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Immutability: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring original = \"C#\";\nstring changed = original.Replace(\"C#\", \"F#\");\nConsole.WriteLine($\"{original} {changed}\");",
        "C# F#",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(183,
        "String Concatenation",
        "در این درس «String Concatenation» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Concatenation: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Concatenation: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "// Focus: String Concatenation\nusing System;\n\nstring first = \"Hello\";\nstring second = \"C#\";\nConsole.WriteLine(first + \", \" + second + \"!\");",
        "Hello, C#!",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(184,
        "String Interpolation",
        "در این درس «String Interpolation» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Interpolation: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Interpolation: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring name = \"Sara\";\nint age = 21;\nConsole.WriteLine($\"{name} is {age} years old\");",
        "Sara is 21 years old",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(185,
        "Composite Formatting",
        "در این درس «Composite Formatting» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Composite Formatting: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Composite Formatting: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "// Focus: Composite Formatting\nusing System;\n\nstring name = \"Sara\";\nint age = 21;\nConsole.WriteLine($\"{name} is {age} years old\");",
        "Sara is 21 years old",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(186,
        "String.Format()",
        "در این درس «String.Format()» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String.Format(): StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String.Format(): interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring text = string.Format(\"{0} + {1} = {2}\", 2, 3, 5);\nConsole.WriteLine(text);",
        "2 + 3 = 5",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(187,
        "StringBuilder",
        "در این درس «StringBuilder» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["StringBuilder: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "StringBuilder: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nvar sb = new System.Text.StringBuilder();\nsb.Append(\"C#\");\nsb.Append(\" \");\nsb.Append(\"rocks\");\nConsole.WriteLine(sb.ToString());",
        "C# rocks",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(188,
        "Accessing Characters",
        "در این درس «Accessing Characters» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Accessing Characters: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Accessing Characters: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring word = \"code\";\nConsole.WriteLine($\"{word.Length}:{word[0]}{word[^1]}\");",
        "4:ce",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(189,
        "String Length",
        "در این درس «String Length» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Length: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Length: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "// Focus: String Length\nusing System;\n\nstring word = \"code\";\nConsole.WriteLine($\"{word.Length}:{word[0]}{word[^1]}\");",
        "4:ce",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(190,
        "Special Characters",
        "در این درس «Special Characters» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Special Characters: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Special Characters: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"Line1\\nLine2\\tTabbed\");",
        "Line1\nLine2\tTabbed",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(191,
        "Escape Sequences",
        "در این درس «Escape Sequences» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Escape Sequences: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Escape Sequences: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "// Focus: Escape Sequences\nusing System;\n\nConsole.WriteLine(\"Line1\\nLine2\\tTabbed\");",
        "Line1\nLine2\tTabbed",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(192,
        "Verbatim String Literals",
        "در این درس «Verbatim String Literals» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Verbatim String Literals: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Verbatim String Literals: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring path = @\"C:\\temp\\notes.txt\";\nConsole.WriteLine(path);",
        "C:\\temp\\notes.txt",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(193,
        "Raw String Literals",
        "در این درس «Raw String Literals» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Raw String Literals: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Raw String Literals: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring json = \"\"\"\n{\"name\":\"C#\"}\n\"\"\";\nConsole.WriteLine(json);",
        "{\"name\":\"C#\"}",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(194,
        "UTF-8 String Literals",
        "در این درس «UTF-8 String Literals» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["UTF-8 String Literals: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "UTF-8 String Literals: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nReadOnlySpan<byte> bytes = \"C#\"u8;\nConsole.WriteLine(bytes.Length);",
        "2",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(195,
        "Multiline Strings",
        "در این درس «Multiline Strings» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["Multiline Strings: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "Multiline Strings: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring text = \"line1\\nline2\";\nConsole.WriteLine(text);",
        "line1\nline2",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(196,
        "String Comparison",
        "در این درس «String Comparison» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Comparison: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Comparison: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nConsole.WriteLine(string.Equals(\"C#\", \"c#\", StringComparison.OrdinalIgnoreCase));",
        "True",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(197,
        "String Searching",
        "در این درس «String Searching» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Searching: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Searching: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring text = \"learn C# today\";\nConsole.WriteLine(text.Contains(\"C#\") + \" \" + text.IndexOf(\"C#\"));",
        "True 6",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(198,
        "String Replacement",
        "در این درس «String Replacement» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Replacement: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Replacement: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring text = \"I like Java\";\nConsole.WriteLine(text.Replace(\"Java\", \"C#\"));",
        "I like C#",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(199,
        "String Splitting",
        "در این درس «String Splitting» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Splitting: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Splitting: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring[] parts = \"red,green,blue\".Split(',');\nConsole.WriteLine(parts.Length + \" \" + parts[1]);",
        "3 green",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(200,
        "String Joining",
        "در این درس «String Joining» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Joining: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Joining: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring joined = string.Join(\"-\", new[] { \"a\", \"b\", \"c\" });\nConsole.WriteLine(joined);",
        "a-b-c",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(201,
        "String Trimming",
        "در این درس «String Trimming» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Trimming: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Trimming: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring text = \"  padded  \";\nConsole.WriteLine($\"[{text.Trim()}]\");",
        "[padded]",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(202,
        "String Case Conversion",
        "در این درس «String Case Conversion» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Case Conversion: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Case Conversion: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring text = \"CSharp\";\nConsole.WriteLine(text.ToUpper() + \" \" + text.ToLower());",
        "CSHARP csharp",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(203,
        "String Padding",
        "در این درس «String Padding» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Padding: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Padding: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"7\".PadLeft(3, '0'));\nConsole.WriteLine(\"ok\".PadRight(4, '.'));",
        "007\nok..",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

    add(204,
        "String Best Practices",
        "در این درس «String Best Practices» را بررسی می‌کنیم؛ رشته‌ها در C# تغییرناپذیرند و ابزارهای غنی برای ساخت و پردازش متن دارند.",
        ["String Best Practices: StringBuilder برای الحاق‌های زیاد مناسب‌تر از + است.", "String Best Practices: interpolation، raw literals و format specifiers خوانایی را بالا می‌برند.", "کاربرد عملی: برای مقایسهٔ درست از StringComparison استفاده کنید."],
        "using System;\n\nstring message = \"Readable text\";\nConsole.WriteLine(message);",
        "Readable text",
        "در حلقه‌ها از ساخت مکرر رشته پرهیز کنید.",
        "csharp");

})();
