(function () {
    const add = csharpGroup("03. C# Program Structure");

    add(37,
        "Structure of a C# Program",
        "در این درس «Structure of a C# Program» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Structure of a C# Program: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Structure of a C# Program: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine(\"using directives -> namespace -> types -> entry point\");",
        "using directives -> namespace -> types -> entry point",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(38,
        "Source Files",
        "در این درس «Source Files» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Source Files: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Source Files: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine(\"C# source files use the .cs extension and contain types and statements.\");",
        "C# source files use the .cs extension and contain types and statements.",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(39,
        "Namespaces",
        "در این درس «Namespaces» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Namespaces: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Namespaces: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine(new Demo.Item().Name);\nnamespace Demo { public class Item { public string Name => \"item from namespace\"; } }",
        "item from namespace",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(40,
        "Classes",
        "در این درس «Classes» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Classes: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Classes: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nvar p = new Person(\"Ali\");\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Ali",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(41,
        "Structs",
        "در این درس «Structs» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Structs: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Structs: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine($\"{p.X},{p.Y}\");\nstruct Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "3,4",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(42,
        "Interfaces",
        "در این درس «Interfaces» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Interfaces: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Interfaces: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nIShape shape = new Square(4);\nConsole.WriteLine(shape.Area());\ninterface IShape { int Area(); }\nclass Square : IShape { private readonly int _side; public Square(int side) => _side = side; public int Area() => _side * _side; }",
        "16",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(43,
        "Records",
        "در این درس «Records» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Records: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Records: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine(p);\nrecord Point(int X, int Y);",
        "Point { X = 3, Y = 4 }",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(44,
        "Enums",
        "در این درس «Enums» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Enums: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Enums: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine((int)Day.Wednesday + \" \" + Day.Wednesday);\nenum Day { Monday, Tuesday, Wednesday }",
        "2 Wednesday",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(45,
        "Delegates",
        "در این درس «Delegates» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Delegates: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Delegates: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nOperation add = (a, b) => a + b;\nConsole.WriteLine(add(4, 5));\ndelegate int Operation(int a, int b);",
        "9",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(46,
        "Entry Point",
        "در این درس «Entry Point» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Entry Point: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Entry Point: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine(\"Execution starts at Main or at top-level statements.\");",
        "Execution starts at Main or at top-level statements.",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(47,
        "Main Method",
        "در این درس «Main Method» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Main Method: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Main Method: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\n// static void Main() { Console.WriteLine(\"Hello\"); }\nConsole.WriteLine(\"Main runs when the application starts.\");",
        "Main runs when the application starts.",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(48,
        "Main Method Parameters",
        "در این درس «Main Method Parameters» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Main Method Parameters: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Main Method Parameters: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nstring[] cliArgs = { \"input.txt\", \"--verbose\" };\nConsole.WriteLine($\"args={cliArgs.Length} first={cliArgs[0]}\");",
        "args=2 first=input.txt",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(49,
        "Main Method Return Types",
        "در این درس «Main Method Return Types» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Main Method Return Types: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Main Method Return Types: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\n// Main can return void, int, Task, or Task<int>.\nConsole.WriteLine(\"An int Main return value becomes the process exit code.\");",
        "An int Main return value becomes the process exit code.",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(50,
        "Top-Level Statements",
        "در این درس «Top-Level Statements» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Top-Level Statements: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Top-Level Statements: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine(\"Top-level statements remove boilerplate.\");\nConsole.WriteLine(\"They run as the program entry point.\");",
        "Top-level statements remove boilerplate.\nThey run as the program entry point.",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(51,
        "File-Based Applications",
        "در این درس «File-Based Applications» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["File-Based Applications: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "File-Based Applications: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "dotnet run app.cs",
        "Hello from a file-based C# app",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "bash");

    add(52,
        "Statements and Expressions",
        "در این درس «Statements and Expressions» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Statements and Expressions: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Statements and Expressions: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nint result = 2 + 3 * 4;\nConsole.WriteLine($\"statement stores expression result: {result}\");",
        "statement stores expression result: 14",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(53,
        "Program Execution Flow",
        "در این درس «Program Execution Flow» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Program Execution Flow: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Program Execution Flow: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine(\"1. start\");\nConsole.WriteLine(\"2. run statements\");\nConsole.WriteLine(\"3. exit\");",
        "1. start\n2. run statements\n3. exit",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

    add(54,
        "Compilation and Execution",
        "در این درس «Compilation and Execution» را بررسی می‌کنیم؛ هر برنامهٔ C# از فایل‌های منبع، فضای نام، نوع‌ها و نقطهٔ ورود تشکیل می‌شود.",
        ["Compilation and Execution: کلاس‌ها، ساختارها، رکوردها و رابط‌ها بلوک‌های اصلی ساخت برنامه‌اند.", "Compilation and Execution: نقطهٔ ورود برنامه معمولاً متد Main یا top-level statements است.", "کاربرد عملی: ساختار فایل‌ها را بر اساس مسئولیت‌ها مرتب کنید."],
        "using System;\n\nConsole.WriteLine(\"C# source -> IL -> JIT/AOT -> native execution\");",
        "C# source -> IL -> JIT/AOT -> native execution",
        "نام فایل را با نام نوع اصلی هماهنگ نگه دارید.",
        "csharp");

})();
