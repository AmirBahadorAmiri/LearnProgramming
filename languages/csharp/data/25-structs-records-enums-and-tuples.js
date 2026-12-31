(function () {
    const add = csharpGroup("25. Structs, Records, Enums and Tuples");

    add(530,
        "Introduction to Structs",
        "در این درس «Introduction to Structs» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Introduction to Structs: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Introduction to Structs: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar s = new PointStruct(1, 2);\nvar r = new PointRecord(1, 2);\nConsole.WriteLine($\"{s.X},{s.Y} {r}\");\nstruct PointStruct { public int X { get; } public int Y { get; } public PointStruct(int x, int y) { X = x; Y = y; } }\nrecord PointRecord(int X, int Y);",
        "1,2 PointRecord { X = 1, Y = 2 }",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(531,
        "Defining Structs",
        "در این درس «Defining Structs» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Defining Structs: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Defining Structs: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Defining Structs\nusing System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine($\"{p.X},{p.Y}\");\nstruct Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "3,4",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(532,
        "Value Types and Structs",
        "در این درس «Value Types and Structs» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Value Types and Structs: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Value Types and Structs: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Value Types and Structs\nusing System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine($\"{p.X},{p.Y}\");\nstruct Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "3,4",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(533,
        "Struct Constructors",
        "در این درس «Struct Constructors» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Struct Constructors: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Struct Constructors: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar size = new Size(5);\nConsole.WriteLine(size.Value);\nstruct Size { public int Value { get; } public Size(int value) => Value = value; }",
        "5",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(534,
        "Struct Initialization",
        "در این درس «Struct Initialization» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Struct Initialization: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Struct Initialization: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Struct Initialization\nusing System;\n\nvar p = new Point(3, 4);\nConsole.WriteLine($\"{p.X},{p.Y}\");\nstruct Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "3,4",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(535,
        "Readonly Structs",
        "در این درس «Readonly Structs» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Readonly Structs: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Readonly Structs: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar p = new Point(2, 3);\nConsole.WriteLine(p.X + p.Y);\nreadonly struct Point { public int X { get; } public int Y { get; } public Point(int x, int y) { X = x; Y = y; } }",
        "5",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(536,
        "Ref Structs",
        "در این درس «Ref Structs» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Ref Structs: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Ref Structs: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nSpan<int> span = stackalloc int[] { 1, 2, 3 };\nConsole.WriteLine(span.Length);",
        "3",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(537,
        "Record Types",
        "در این درس «Record Types» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Record Types: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Record Types: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar p1 = new Person(\"Ali\", 30);\nvar p2 = p1 with { Age = 31 };\nConsole.WriteLine($\"{p1} | {p2}\");\nrecord Person(string Name, int Age);",
        "Person { Name = Ali, Age = 30 } | Person { Name = Ali, Age = 31 }",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(538,
        "Record Classes",
        "در این درس «Record Classes» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Record Classes: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Record Classes: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Record Classes\nusing System;\n\nvar p1 = new Person(\"Ali\", 30);\nvar p2 = p1 with { Age = 31 };\nConsole.WriteLine($\"{p1} | {p2}\");\nrecord Person(string Name, int Age);",
        "Person { Name = Ali, Age = 30 } | Person { Name = Ali, Age = 31 }",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(539,
        "Record Structs",
        "در این درس «Record Structs» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Record Structs: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Record Structs: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar p = new Point(1, 2);\nConsole.WriteLine(p);\nrecord struct Point(int X, int Y);",
        "Point { X = 1, Y = 2 }",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(540,
        "Positional Records",
        "در این درس «Positional Records» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Positional Records: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Positional Records: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar p = new Person(\"Sara\", 22);\nvar (name, age) = p;\nConsole.WriteLine($\"{name}:{age}\");\nrecord Person(string Name, int Age);",
        "Sara:22",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(541,
        "Record Inheritance",
        "در این درس «Record Inheritance» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Record Inheritance: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Record Inheritance: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nPerson p = new Student(\"Ali\", 20, \"CS\");\nConsole.WriteLine(p);\nrecord Person(string Name, int Age);\nrecord Student(string Name, int Age, string Major) : Person(Name, Age);",
        "Student { Name = Ali, Age = 20, Major = CS }",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(542,
        "Value-Based Equality",
        "در این درس «Value-Based Equality» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Value-Based Equality: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Value-Based Equality: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar a = new Point(1, 2); var b = new Point(1, 2);\nConsole.WriteLine(a == b);\nrecord Point(int X, int Y);",
        "True",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(543,
        "with Expressions",
        "در این درس «with Expressions» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["with Expressions: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "with Expressions: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar p1 = new Point(1, 2);\nvar p2 = p1 with { Y = 9 };\nConsole.WriteLine($\"{p1.Y}->{p2.Y}\");\nrecord Point(int X, int Y);",
        "2->9",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(544,
        "Deconstructing Records",
        "در این درس «Deconstructing Records» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Deconstructing Records: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Deconstructing Records: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Deconstructing Records\nusing System;\n\nvar p = new Person(\"Sara\", 22);\nvar (name, age) = p;\nConsole.WriteLine($\"{name}:{age}\");\nrecord Person(string Name, int Age);",
        "Sara:22",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(545,
        "Enums",
        "در این درس «Enums» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Enums: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Enums: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Enums\nusing System;\n\nConsole.WriteLine((int)Day.Wednesday + \" \" + Day.Wednesday);\nenum Day { Monday, Tuesday, Wednesday }",
        "2 Wednesday",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(546,
        "Defining Enums",
        "در این درس «Defining Enums» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Defining Enums: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Defining Enums: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Defining Enums\nusing System;\n\nConsole.WriteLine((int)Day.Wednesday + \" \" + Day.Wednesday);\nenum Day { Monday, Tuesday, Wednesday }",
        "2 Wednesday",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(547,
        "Enum Values",
        "در این درس «Enum Values» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Enum Values: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Enum Values: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Enum Values\nusing System;\n\nConsole.WriteLine((int)Day.Wednesday + \" \" + Day.Wednesday);\nenum Day { Monday, Tuesday, Wednesday }",
        "2 Wednesday",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(548,
        "Enum Underlying Types",
        "در این درس «Enum Underlying Types» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Enum Underlying Types: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Enum Underlying Types: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nConsole.WriteLine((byte)Status.Active);\nenum Status : byte { Inactive = 0, Active = 1 }",
        "1",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(549,
        "Flags Enums",
        "در این درس «Flags Enums» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Flags Enums: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Flags Enums: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar permissions = Permissions.Read | Permissions.Write;\nConsole.WriteLine(permissions);\n[Flags] enum Permissions { None = 0, Read = 1, Write = 2 }",
        "Read, Write",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(550,
        "Enum Methods",
        "در این درس «Enum Methods» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Enum Methods: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Enum Methods: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Enum.Parse<Color>(\"Red\"));\nConsole.WriteLine(Enum.GetNames<Color>().Length);\nenum Color { Red, Green, Blue }",
        "Red\n3",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(551,
        "Tuples",
        "در این درس «Tuples» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Tuples: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Tuples: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar point = (X: 3, Y: 4);\nConsole.WriteLine($\"{point.X},{point.Y}\");",
        "3,4",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(552,
        "ValueTuple",
        "در این درس «ValueTuple» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["ValueTuple: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "ValueTuple: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\n(int, string) pair = (1, \"one\");\nConsole.WriteLine(pair.Item1 + \"=\" + pair.Item2);",
        "1=one",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(553,
        "Tuple Types",
        "در این درس «Tuple Types» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Tuple Types: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Tuple Types: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Tuple Types\nusing System;\n\nvar point = (X: 3, Y: 4);\nConsole.WriteLine($\"{point.X},{point.Y}\");",
        "3,4",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(554,
        "Named Tuple Elements",
        "در این درس «Named Tuple Elements» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Named Tuple Elements: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Named Tuple Elements: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar user = (Name: \"Ali\", Age: 30);\nConsole.WriteLine($\"{user.Name}:{user.Age}\");",
        "Ali:30",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(555,
        "Tuple Assignment",
        "در این درس «Tuple Assignment» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Tuple Assignment: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Tuple Assignment: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nint a = 1, b = 2;\n(a, b) = (b, a);\nConsole.WriteLine($\"{a},{b}\");",
        "2,1",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(556,
        "Tuple Deconstruction",
        "در این درس «Tuple Deconstruction» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Tuple Deconstruction: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Tuple Deconstruction: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "using System;\n\nvar (sum, product) = (3, 4);\nConsole.WriteLine($\"{sum + product}\");",
        "7",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

    add(557,
        "Struct vs Class vs Record",
        "در این درس «Struct vs Class vs Record» را بررسی می‌کنیم؛ ساختارها، رکوردها، enumها و tupleها نوع‌های سبک و معنادار می‌سازند.",
        ["Struct vs Class vs Record: struct نوع مقداری است و record برابری مقداری و with را فراهم می‌کند.", "Struct vs Class vs Record: enum مجموعه‌ای از ثابت‌های نام‌دار و tuple گروهی از مقادیر است.", "کاربرد عملی: برای دادهٔ کوتاه‌عمر و تغییرناپذیر record یا readonly struct انتخاب کنید."],
        "// Focus: Struct vs Class vs Record\nusing System;\n\nvar s = new PointStruct(1, 2);\nvar r = new PointRecord(1, 2);\nConsole.WriteLine($\"{s.X},{s.Y} {r}\");\nstruct PointStruct { public int X { get; } public int Y { get; } public PointStruct(int x, int y) { X = x; Y = y; } }\nrecord PointRecord(int X, int Y);",
        "1,2 PointRecord { X = 1, Y = 2 }",
        "Flags enum را با توان‌های دو تعریف کنید.",
        "csharp");

})();
