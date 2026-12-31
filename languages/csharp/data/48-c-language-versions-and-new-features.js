(function () {
    const add = csharpGroup("48. C# Language Versions and New Features");

    add(1071,
        "C# Language Versioning",
        "در این درس «C# Language Versioning» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# Language Versioning: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# Language Versioning: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// The project file chooses the language version:\n// <LangVersion>12.0</LangVersion>\nConsole.WriteLine(\"LangVersion controls which C# features compile.\");",
        "LangVersion controls which C# features compile.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1072,
        "C# 1.0 and Early Language Features",
        "در این درس «C# 1.0 and Early Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 1.0 and Early Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 1.0 and Early Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\nvar person = new Person(\"Ali\");\nConsole.WriteLine(person.Name);\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Ali",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1073,
        "C# 2.0 and Generics",
        "در این درس «C# 2.0 and Generics» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 2.0 and Generics: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 2.0 and Generics: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\nusing System.Collections.Generic;\n\nvar numbers = new List<int> { 1, 2, 3 };\nConsole.WriteLine(numbers.Count);",
        "3",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1074,
        "C# 3.0 and LINQ",
        "در این درس «C# 3.0 and LINQ» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 3.0 and LINQ: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 3.0 and LINQ: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\nusing System.Linq;\n\nint[] numbers = { 1, 2, 3, 4 };\nvar squares = from n in numbers where n % 2 == 0 select n * n;\nConsole.WriteLine(string.Join(\",\", squares));",
        "4,16",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1075,
        "C# 4.0 and Dynamic",
        "در این درس «C# 4.0 and Dynamic» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 4.0 and Dynamic: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 4.0 and Dynamic: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\ndynamic value = \"C#\";\nConsole.WriteLine(value.Length);",
        "2",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1076,
        "C# 5.0 and Async/Await",
        "در این درس «C# 5.0 and Async/Await» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 5.0 and Async/Await: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 5.0 and Async/Await: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(1);\nConsole.WriteLine(\"async/await introduced in C# 5\");",
        "async/await introduced in C# 5",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1077,
        "C# 6.0 Language Features",
        "در این درس «C# 6.0 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 6.0 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 6.0 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\nstring? name = null;\nstring display = name ?? \"guest\";\nConsole.WriteLine($\"{nameof(display)}={display}\");",
        "display=guest",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1078,
        "C# 7.x Language Features",
        "در این درس «C# 7.x Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 7.x Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 7.x Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\nvar point = (X: 2, Y: 3);\nif (point is (2, 3)) Console.WriteLine(\"tuple pattern matched\");\nint Square(int x) => x * x;\nConsole.WriteLine(Square(4));",
        "tuple pattern matched\n16",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1079,
        "C# 8.0 Language Features",
        "در این درس «C# 8.0 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 8.0 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 8.0 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\nusing System.Linq;\n\nint[] values = { 1, 2, 3, 4 };\nvar middle = values[1..^1];\nstring label = values.Length switch { 4 => \"four\", _ => \"other\" };\nConsole.WriteLine($\"{label}:{string.Join(\",\", middle)}\");",
        "four:2,3",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1080,
        "C# 9.0 Language Features",
        "در این درس «C# 9.0 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 9.0 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 9.0 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\nvar person = new Person(\"Sara\", 22);\nvar copy = person with { Age = 23 };\nConsole.WriteLine($\"{person.Age}->{copy.Age}\");\nrecord Person(string Name, int Age);",
        "22->23",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1081,
        "C# 10 Language Features",
        "در این درس «C# 10 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 10 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 10 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\nvar point = new Point(3, 4);\nConsole.WriteLine($\"{point} {point.X}\");\nrecord struct Point(int X, int Y);",
        "Point { X = 3, Y = 4 } 3",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1082,
        "C# 11 Language Features",
        "در این درس «C# 11 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 11 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 11 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\nstring json = \"\"\"{\"name\":\"C#\"}\"\"\";\nint[] values = { 1, 2, 3 };\nConsole.WriteLine(values is [1, .., 3]);\nConsole.WriteLine(json);",
        "True\n{\"name\":\"C#\"}",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1083,
        "C# 12 Language Features",
        "در این درس «C# 12 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 12 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 12 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\nint[] values = [1, 2, 3];\nvar p = new Person(\"Ali\");\nConsole.WriteLine($\"{p.Name}:{values.Length}\");\nclass Person(string name) { public string Name => name; }",
        "Ali:3",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1084,
        "C# 13 Language Features",
        "در این درس «C# 13 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 13 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 13 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// C# 13 adds params collections and improved ref/unsafe scenarios.\n// In C# 13: int Count(params ReadOnlySpan<int> values) => values.Length;\nint Count(params int[] values) => values.Length;\nConsole.WriteLine(Count(1, 2, 3));",
        "3",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1085,
        "C# 14 Language Features",
        "در این درس «C# 14 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 14 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 14 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// C# 14 introduces extension members and further performance improvements.\nConsole.WriteLine(\"C# 14 continues modern language evolution.\");",
        "C# 14 continues modern language evolution.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1086,
        "C# 15 Language Features",
        "در این درس «C# 15 Language Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# 15 Language Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# 15 Language Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// C# 15 focuses on union types, closed hierarchies, and advanced extension scenarios.\nConsole.WriteLine(\"C# 15 adds stronger modeling features.\");",
        "C# 15 adds stronger modeling features.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1087,
        "Collection Expressions",
        "در این درس «Collection Expressions» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Collection Expressions: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Collection Expressions: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "// // Focus: Collection Expressions\nusing System;\nusing System.Collections.Generic;\n\nvar values = new List<int> { 1, 2, 3 };\nConsole.WriteLine(string.Join(\",\", values));",
        "1,2,3",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1088,
        "Primary Constructors",
        "در این درس «Primary Constructors» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Primary Constructors: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Primary Constructors: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "// Focus: Primary Constructors\nusing System;\n\nvar p = new Person(\"Ali\", 30);\nConsole.WriteLine(p.Introduce());\nclass Person(string name, int age) { public string Introduce() => $\"{name} is {age}\"; }",
        "Ali is 30",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1089,
        "Required Members",
        "در این درس «Required Members» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Required Members: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Required Members: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "// Focus: Required Members\nusing System;\n\nvar p = new Person { Name = \"Ali\" };\nConsole.WriteLine(p.Name);\nclass Person { public required string Name { get; set; } }",
        "Ali",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1090,
        "Raw String Literals",
        "در این درس «Raw String Literals» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Raw String Literals: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Raw String Literals: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "// Focus: Raw String Literals\nusing System;\n\nstring json = \"\"\"\n{\"name\":\"C#\"}\n\"\"\";\nConsole.WriteLine(json);",
        "{\"name\":\"C#\"}",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1091,
        "Extension Members",
        "در این درس «Extension Members» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Extension Members: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Extension Members: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// C# 14 extension blocks allow static and instance members beyond classic extension methods.\nConsole.WriteLine(\"Extension members add behavior without modifying a type.\");",
        "Extension members add behavior without modifying a type.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1092,
        "Union Types",
        "در این درس «Union Types» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Union Types: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Union Types: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// C# 15 union types describe a value that can be one of a closed set of types.\nConsole.WriteLine(\"Union types improve type-safe alternatives to object.\");",
        "Union types improve type-safe alternatives to object.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1093,
        "Closed Type Hierarchies",
        "در این درس «Closed Type Hierarchies» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Closed Type Hierarchies: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Closed Type Hierarchies: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// Closed hierarchies restrict which types may implement or derive from a base type.\nConsole.WriteLine(\"Closed hierarchies help make pattern matching exhaustive.\");",
        "Closed hierarchies help make pattern matching exhaustive.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1094,
        "Extension Indexers",
        "در این درس «Extension Indexers» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Extension Indexers: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Extension Indexers: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// C# 15 extension indexers allow indexing support to be added to existing types.\nConsole.WriteLine(\"Extension indexers extend indexing syntax.\");",
        "Extension indexers extend indexing syntax.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1095,
        "Collection Expression Arguments",
        "در این درس «Collection Expression Arguments» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Collection Expression Arguments: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Collection Expression Arguments: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// C# 15 lets collection expressions receive arguments for custom builder scenarios.\nConsole.WriteLine(\"Collection expression arguments support advanced collection construction.\");",
        "Collection expression arguments support advanced collection construction.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1096,
        "Breaking Changes and Migration",
        "در این درس «Breaking Changes and Migration» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Breaking Changes and Migration: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Breaking Changes and Migration: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// Update TargetFramework, LangVersion, and dependencies, then run tests after each step.\nConsole.WriteLine(\"Migrate incrementally and verify with automated tests.\");",
        "Migrate incrementally and verify with automated tests.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

    add(1097,
        "Preview Features",
        "در این درس «Preview Features» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["Preview Features: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "Preview Features: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "dotnet build -p:LangVersion=preview",
        "Build succeeded. Preview language features enabled.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "bash");

    add(1098,
        "C# Language Specification",
        "در این درس «C# Language Specification» را بررسی می‌کنیم؛ C# به‌طور پیوسته تکامل یافته و هر نسخه قابلیت‌های جدیدی افزوده است.",
        ["C# Language Specification: از C# 1.0 تا نسخه‌های جدید، generics، LINQ، async، records و pattern matching اضافه شده‌اند.", "C# Language Specification: زبان نسخه‌بندی مشخص دارد و قابلیت‌های preview قابل آزمایش‌اند.", "کاربرد عملی: نسخهٔ زبان را در csproj تنظیم کنید و تغییرات شکستن‌دهنده را در ارتقا مدیریت نمایید."],
        "using System;\n\n// The C# specification is the authoritative description of the language.\nConsole.WriteLine(\"Read the specification alongside Microsoft Learn docs.\");",
        "Read the specification alongside Microsoft Learn docs.",
        "قابلیت‌های جدید را فقط وقتی استفاده کنید که ارزش واقعی داشته باشند.",
        "csharp");

})();
