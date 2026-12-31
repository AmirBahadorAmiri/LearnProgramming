(function () {
    const add = csharpGroup("21. Constructors, Properties and Object Initialization");

    add(442,
        "Default Constructors",
        "در این درس «Default Constructors» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Default Constructors: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Default Constructors: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person();\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; set; } = \"unknown\"; }",
        "unknown",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(443,
        "Parameterized Constructors",
        "در این درس «Parameterized Constructors» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Parameterized Constructors: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Parameterized Constructors: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person(\"Sara\", 25);\nConsole.WriteLine($\"{p.Name} {p.Age}\");\nclass Person { public string Name { get; } public int Age { get; } public Person(string name, int age) { Name = name; Age = age; } }",
        "Sara 25",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(444,
        "Constructor Overloading",
        "در این درس «Constructor Overloading» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Constructor Overloading: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Constructor Overloading: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar a = new Point(); var b = new Point(3, 4);\nConsole.WriteLine($\"{a.X},{a.Y} {b.X},{b.Y}\");\nclass Point { public int X { get; } public int Y { get; } public Point() : this(0, 0) { } public Point(int x, int y) { X = x; Y = y; } }",
        "0,0 3,4",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(445,
        "Static Constructors",
        "در این درس «Static Constructors» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Static Constructors: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Static Constructors: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nConsole.WriteLine(Config.Version);\nclass Config { public static string Version { get; } static Config() { Version = \"1.0\"; } }",
        "1.0",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(446,
        "Private Constructors",
        "در این درس «Private Constructors» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Private Constructors: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Private Constructors: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nConsole.WriteLine(Factory.Create().Name);\nclass Factory { public string Name { get; } private Factory() => Name = \"made\"; public static Factory Create() => new Factory(); }",
        "made",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(447,
        "Primary Constructors",
        "در این درس «Primary Constructors» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Primary Constructors: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Primary Constructors: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person(\"Ali\", 30);\nConsole.WriteLine(p.Introduce());\nclass Person(string name, int age) { public string Introduce() => $\"{name} is {age}\"; }",
        "Ali is 30",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(448,
        "Constructor Chaining",
        "در این درس «Constructor Chaining» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Constructor Chaining: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Constructor Chaining: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person();\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; } public Person() : this(\"guest\") { } public Person(string name) => Name = name; }",
        "guest",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(449,
        "Base Class Constructors",
        "در این درس «Base Class Constructors» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Base Class Constructors: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Base Class Constructors: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar d = new Dog(\"Rex\");\nConsole.WriteLine(d.Name);\nclass Animal { public string Name { get; } public Animal(string name) => Name = name; }\nclass Dog : Animal { public Dog(string name) : base(name) { } }",
        "Rex",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(450,
        "this Constructor Initializer",
        "در این درس «this Constructor Initializer» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["this Constructor Initializer: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "this Constructor Initializer: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "// Focus: this Constructor Initializer\nusing System;\n\nvar p = new Person();\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; } public Person() : this(\"guest\") { } public Person(string name) => Name = name; }",
        "guest",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(451,
        "base Constructor Initializer",
        "در این درس «base Constructor Initializer» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["base Constructor Initializer: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "base Constructor Initializer: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "// Focus: base Constructor Initializer\nusing System;\n\nvar d = new Dog(\"Rex\");\nConsole.WriteLine(d.Name);\nclass Animal { public string Name { get; } public Animal(string name) => Name = name; }\nclass Dog : Animal { public Dog(string name) : base(name) { } }",
        "Rex",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(452,
        "Properties",
        "در این درس «Properties» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Properties: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Properties: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "// Focus: Properties\nusing System;\n\nvar user = new User(); user.Name = \"Sara\";\nConsole.WriteLine(user.Name);\nclass User { public string Name { get; set; } = \"\"; }",
        "Sara",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(453,
        "Auto-Implemented Properties",
        "در این درس «Auto-Implemented Properties» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Auto-Implemented Properties: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Auto-Implemented Properties: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar user = new User { Name = \"Ali\" };\nConsole.WriteLine(user.Name);\nclass User { public string Name { get; set; } = \"\"; }",
        "Ali",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(454,
        "Property Getters",
        "در این درس «Property Getters» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Property Getters: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Property Getters: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Product();\nConsole.WriteLine(p.Price);\nclass Product { public decimal Price => 19.5m; }",
        "19.5",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(455,
        "Property Setters",
        "در این درس «Property Setters» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Property Setters: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Property Setters: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Product(); p.Price = 20m;\nConsole.WriteLine(p.Price);\nclass Product { public decimal Price { get; set; } }",
        "20",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(456,
        "Init-Only Properties",
        "در این درس «Init-Only Properties» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Init-Only Properties: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Init-Only Properties: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person { Name = \"Sara\" };\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; init; } = \"\"; }",
        "Sara",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(457,
        "Required Members",
        "در این درس «Required Members» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Required Members: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Required Members: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person { Name = \"Ali\" };\nConsole.WriteLine(p.Name);\nclass Person { public required string Name { get; set; } }",
        "Ali",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(458,
        "Read-Only Properties",
        "در این درس «Read-Only Properties» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Read-Only Properties: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Read-Only Properties: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person(\"Sara\");\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Sara",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(459,
        "Computed Properties",
        "در این درس «Computed Properties» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Computed Properties: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Computed Properties: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar r = new Rectangle(3, 4);\nConsole.WriteLine(r.Area);\nclass Rectangle { public int Width { get; } public int Height { get; } public int Area => Width * Height; public Rectangle(int w, int h) { Width = w; Height = h; } }",
        "12",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(460,
        "Expression-Bodied Properties",
        "در این درس «Expression-Bodied Properties» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Expression-Bodied Properties: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Expression-Bodied Properties: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person(\"Ali\");\nConsole.WriteLine(p.Upper);\nclass Person { private readonly string _name; public Person(string name) => _name = name; public string Upper => _name.ToUpper(); }",
        "ALI",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(461,
        "Indexers",
        "در این درس «Indexers» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Indexers: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Indexers: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar bag = new Bag(); bag[0] = 10; bag[1] = 20;\nConsole.WriteLine(bag[1]);\nclass Bag { private readonly int[] _items = new int[3]; public int this[int i] { get => _items[i]; set => _items[i] = value; } }",
        "20",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(462,
        "Object Initializers",
        "در این درس «Object Initializers» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Object Initializers: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Object Initializers: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "// // Focus: Object Initializers\nusing System;\n\nvar p = new Person { Name = \"Reza\", Age = 28 };\nConsole.WriteLine($\"{p.Name} {p.Age}\");\nclass Person { public string Name { get; set; } = \"\"; public int Age { get; set; } }",
        "Reza 28",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(463,
        "Field-Backed Properties",
        "در این درس «Field-Backed Properties» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Field-Backed Properties: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Field-Backed Properties: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "using System;\n\nvar p = new Person { Name = \"Ali\", Age = 30 };\nConsole.WriteLine($\"{p.Name} {p.Age}\");\nclass Person { public string Name { get; set; } = \"\"; public int Age { get; set; } }",
        "Ali 30",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(464,
        "Property Validation",
        "در این درس «Property Validation» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Property Validation: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Property Validation: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "// Focus: Property Validation\nusing System;\n\nvar p = new Person { Name = \"Ali\", Age = 30 };\nConsole.WriteLine($\"{p.Name} {p.Age}\");\nclass Person { public string Name { get; set; } = \"\"; public int Age { get; set; } }",
        "Ali 30",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

    add(465,
        "Object Initialization Best Practices",
        "در این درس «Object Initialization Best Practices» را بررسی می‌کنیم؛ سازنده‌ها وضعیت اولیهٔ شیء و ویژگی‌ها دسترسی کنترل‌شده به داده را فراهم می‌کنند.",
        ["Object Initialization Best Practices: سازنده‌ها می‌توانند overload، chain و primary constructor باشند.", "Object Initialization Best Practices: ویژگی‌ها می‌توانند auto-implemented، init-only، required یا محاسباتی باشند.", "کاربرد عملی: اعتبارسنجی را در سازنده یا setter انجام دهید."],
        "// Focus: Object Initialization Best Practices\nusing System;\n\nvar p = new Person { Name = \"Ali\", Age = 30 };\nConsole.WriteLine($\"{p.Name} {p.Age}\");\nclass Person { public string Name { get; set; } = \"\"; public int Age { get; set; } }",
        "Ali 30",
        "برای تغییرناپذیری از init و required استفاده کنید.",
        "csharp");

})();
