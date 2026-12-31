(function () {
    const add = csharpGroup("11. Input and Output");

    add(225,
        "Console Input and Output",
        "در این درس «Console Input and Output» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console Input and Output: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console Input and Output: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.Write(\"Enter name: \");\nstring name = \"Sara\";\nConsole.WriteLine($\"Welcome, {name}!\");",
        "Enter name: Welcome, Sara!",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(226,
        "Console.Write()",
        "در این درس «Console.Write()» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console.Write(): Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console.Write(): Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.Write(\"Hello \");\nConsole.Write(\"World\");",
        "Hello World",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(227,
        "Console.WriteLine()",
        "در این درس «Console.WriteLine()» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console.WriteLine(): Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console.WriteLine(): Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine(\"Hello\");\nConsole.WriteLine(\"C#\");",
        "Hello\nC#",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(228,
        "Console.Read()",
        "در این درس «Console.Read()» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console.Read(): Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console.Read(): Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine(\"Read returns the next character code.\");",
        "Read returns the next character code.",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(229,
        "Console.ReadLine()",
        "در این درس «Console.ReadLine()» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console.ReadLine(): Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console.ReadLine(): Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.Write(\"Name: \");\nstring name = \"Ali\";\nConsole.WriteLine($\"Hello {name}\");",
        "Name: Hello Ali",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(230,
        "Console.ReadKey()",
        "در این درس «Console.ReadKey()» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console.ReadKey(): Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console.ReadKey(): Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine(\"ReadKey waits for a single key press.\");",
        "ReadKey waits for a single key press.",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(231,
        "Console.Error",
        "در این درس «Console.Error» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console.Error: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console.Error: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\nusing System.IO;\n\nvar originalError = Console.Error;\nusing var captured = new StringWriter();\nConsole.SetError(captured);\nConsole.Error.WriteLine(\"Error: invalid operation\");\nConsole.SetError(originalError);\nConsole.Write(captured.ToString());\nConsole.WriteLine(\"done\");",
        "Error: invalid operation\ndone",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(232,
        "Console Formatting",
        "در این درس «Console Formatting» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console Formatting: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console Formatting: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine(\"Total: {0:F2}\", 12.5);\nConsole.WriteLine(\"{0,-5}|\", \"C#\");",
        "Total: 12.50\nC#   |",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(233,
        "Format Specifiers",
        "در این درس «Format Specifiers» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Format Specifiers: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Format Specifiers: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine($\"{42:D4} {3.14159:F2} {255:X}\");",
        "0042 3.14 FF",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(234,
        "String Interpolation in Output",
        "در این درس «String Interpolation in Output» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["String Interpolation in Output: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "String Interpolation in Output: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nstring name = \"C#\";\nint year = 2000;\nConsole.WriteLine($\"{name} was released in {year}\");",
        "C# was released in 2000",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(235,
        "Reading Numeric Input",
        "در این درس «Reading Numeric Input» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Reading Numeric Input: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Reading Numeric Input: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nstring input = \"42\";\nint number = int.Parse(input);\nConsole.WriteLine(number + 8);",
        "50",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(236,
        "Validating User Input",
        "در این درس «Validating User Input» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Validating User Input: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Validating User Input: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nstring input = \"abc\";\nbool ok = int.TryParse(input, out int value);\nConsole.WriteLine($\"valid={ok} value={value}\");",
        "valid=False value=0",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(237,
        "Console Colors",
        "در این درس «Console Colors» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console Colors: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console Colors: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine(\"Console colors are configured with Console.ForegroundColor.\");",
        "Console colors are configured with Console.ForegroundColor.",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(238,
        "Console Cursor and Window",
        "در این درس «Console Cursor and Window» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console Cursor and Window: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console Cursor and Window: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine(\"Console cursor and window APIs control position and size.\");",
        "Console cursor and window APIs control position and size.",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(239,
        "Command-Line Arguments",
        "در این درس «Command-Line Arguments» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Command-Line Arguments: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Command-Line Arguments: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nstring[] cliArgs = { \"input.txt\", \"--verbose\" };\nConsole.WriteLine($\"argc={cliArgs.Length} first={cliArgs[0]}\");",
        "argc=2 first=input.txt",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(240,
        "Standard Input",
        "در این درس «Standard Input» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Standard Input: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Standard Input: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\nusing System.IO;\n\nvar originalIn = Console.In;\nConsole.SetIn(new StringReader(\"42\\nhello\\n\"));\nstring? first = Console.ReadLine();\nConsole.WriteLine($\"read: {first}\");\nConsole.SetIn(originalIn);",
        "read: 42",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(241,
        "Standard Output",
        "در این درس «Standard Output» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Standard Output: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Standard Output: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\n\nConsole.WriteLine(\"stdout carries normal output\");",
        "stdout carries normal output",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(242,
        "Standard Error",
        "در این درس «Standard Error» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Standard Error: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Standard Error: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "using System;\nusing System.IO;\n\nvar originalError = Console.Error;\nusing var captured = new StringWriter();\nConsole.SetError(captured);\nConsole.Error.WriteLine(\"stderr carries errors\");\nConsole.SetError(originalError);\nConsole.Write(captured.ToString());",
        "stderr carries errors",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

    add(243,
        "Console Application Best Practices",
        "در این درس «Console Application Best Practices» را بررسی می‌کنیم؛ ورودی و خروجی کنسول از طریق Console و جریان‌های استاندارد انجام می‌شود.",
        ["Console Application Best Practices: Console.WriteLine و Console.Write خروجی متنی می‌سازند.", "Console Application Best Practices: Console.ReadLine، ReadKey و Error برای تعامل و خطا کاربرد دارند.", "کاربرد عملی: ورودی کاربر را همیشه اعتبارسنجی و با TryParse تبدیل کنید."],
        "// Focus: Console Application Best Practices\nusing System;\n\nConsole.Write(\"Enter name: \");\nstring name = \"Sara\";\nConsole.WriteLine($\"Welcome, {name}!\");",
        "Enter name: Welcome, Sara!",
        "خروجی خطا را به stderr بفرستید تا از خروجی داده جدا باشد.",
        "csharp");

})();
