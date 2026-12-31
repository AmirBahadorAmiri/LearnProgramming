(function () {
    const add = csharpGroup("24. Interfaces and Abstraction");

    add(510,
        "Introduction to Interfaces",
        "در این درس «Introduction to Interfaces» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Introduction to Interfaces: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Introduction to Interfaces: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nIMessageSender sender = new EmailSender();\nvar service = new Notifier(sender);\nConsole.WriteLine(service.Notify(\"hello\"));\ninterface IMessageSender { string Send(string text); }\nclass EmailSender : IMessageSender { public string Send(string text) => \"sent:\" + text; }\nclass Notifier { private readonly IMessageSender _sender; public Notifier(IMessageSender sender) => _sender = sender; public string Notify(string text) => _sender.Send(text); }",
        "sent:hello",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(511,
        "Defining Interfaces",
        "در این درس «Defining Interfaces» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Defining Interfaces: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Defining Interfaces: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nIShape shape = new Square(4);\nConsole.WriteLine(shape.Area());\ninterface IShape { int Area(); }\nclass Square : IShape { private readonly int _side; public Square(int s) => _side = s; public int Area() => _side * _side; }",
        "16",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(512,
        "Implementing Interfaces",
        "در این درس «Implementing Interfaces» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Implementing Interfaces: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Implementing Interfaces: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "// Focus: Implementing Interfaces\nusing System;\n\nIShape shape = new Square(4);\nConsole.WriteLine(shape.Area());\ninterface IShape { int Area(); }\nclass Square : IShape { private readonly int _side; public Square(int s) => _side = s; public int Area() => _side * _side; }",
        "16",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(513,
        "Multiple Interface Implementation",
        "در این درس «Multiple Interface Implementation» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Multiple Interface Implementation: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Multiple Interface Implementation: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nvar c = new ConsoleLogger();\nConsole.WriteLine(((IMessageWriter)c).Write(\"hi\") + \" \" + ((ILogger)c).Log(\"ok\"));\ninterface IMessageWriter { string Write(string m); }\ninterface ILogger { string Log(string m); }\nclass ConsoleLogger : IMessageWriter, ILogger { public string Write(string m) => \"W:\" + m; public string Log(string m) => \"L:\" + m; }",
        "W:hi L:ok",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(514,
        "Interface Inheritance",
        "در این درس «Interface Inheritance» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Interface Inheritance: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Interface Inheritance: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nIConsoleDevice device = new Machine();\nConsole.WriteLine(device.Print() + \" \" + ((IScanner)device).Scan());\ninterface IPrinter { string Print(); }\ninterface IScanner { string Scan(); }\ninterface IConsoleDevice : IPrinter, IScanner { }\nclass Machine : IConsoleDevice { public string Print() => \"printed\"; public string Scan() => \"scanned\"; }",
        "printed scanned",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(515,
        "Interface Members",
        "در این درس «Interface Members» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Interface Members: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Interface Members: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nvar p = new Product();\nConsole.WriteLine(p.Title);\ninterface IProduct { string Title { get; } }\nclass Product : IProduct { public string Title => \"Book\"; }",
        "Book",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(516,
        "Interface Properties",
        "در این درس «Interface Properties» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Interface Properties: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Interface Properties: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nINamed item = new Person();\nConsole.WriteLine(item.Name);\ninterface INamed { string Name { get; } }\nclass Person : INamed { public string Name => \"Ali\"; }",
        "Ali",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(517,
        "Interface Methods",
        "در این درس «Interface Methods» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Interface Methods: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Interface Methods: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nICalculator calc = new SimpleCalculator();\nConsole.WriteLine(calc.Add(2, 3));\ninterface ICalculator { int Add(int a, int b); }\nclass SimpleCalculator : ICalculator { public int Add(int a, int b) => a + b; }",
        "5",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(518,
        "Default Interface Methods",
        "در این درس «Default Interface Methods» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Default Interface Methods: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Default Interface Methods: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nIGreeter g = new Greeter();\nConsole.WriteLine(g.Greet());\ninterface IGreeter { string Greet() => \"hello from interface\"; }\nclass Greeter : IGreeter { }",
        "hello from interface",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(519,
        "Static Abstract Interface Members",
        "در این درس «Static Abstract Interface Members» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Static Abstract Interface Members: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Static Abstract Interface Members: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nConsole.WriteLine(Read<Counter>());\nstatic int Read<T>() where T : ICounter => T.Create().Value;\ninterface ICounter { static abstract ICounter Create(); int Value { get; } }\nclass Counter : ICounter { public int Value => 5; public static ICounter Create() => new Counter(); }",
        "5",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(520,
        "Explicit Interface Implementation",
        "در این درس «Explicit Interface Implementation» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Explicit Interface Implementation: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Explicit Interface Implementation: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nIReader reader = new Device();\nConsole.WriteLine(reader.Read());\ninterface IReader { string Read(); }\nclass Device : IReader { string IReader.Read() => \"data\"; }",
        "data",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(521,
        "Interface Segregation",
        "در این درس «Interface Segregation» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Interface Segregation: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Interface Segregation: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nIDocument doc = new Document();\nConsole.WriteLine(doc.Save());\ninterface IDocument { string Save(); }\nclass Document : IDocument { public string Save() => \"saved\"; }",
        "saved",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(522,
        "Abstract Classes",
        "در این درس «Abstract Classes» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Abstract Classes: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Abstract Classes: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "// Focus: Abstract Classes\nusing System;\n\nShape shape = new Circle(2);\nConsole.WriteLine(shape.Area().ToString(\"F2\"));\nabstract class Shape { public abstract double Area(); }\nclass Circle : Shape { private readonly double _r; public Circle(double r) => _r = r; public override double Area() => Math.PI * _r * _r; }",
        "12.57",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(523,
        "Abstract Members",
        "در این درس «Abstract Members» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Abstract Members: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Abstract Members: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nvar d = new Dog();\nConsole.WriteLine(d.Sound());\nabstract class Animal { public abstract string Sound(); }\nclass Dog : Animal { public override string Sound() => \"woof\"; }",
        "woof",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(524,
        "Abstract Properties",
        "در این درس «Abstract Properties» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Abstract Properties: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Abstract Properties: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nvar c = new Circle();\nConsole.WriteLine(c.Area);\nabstract class Shape { public abstract double Area { get; } }\nclass Circle : Shape { public override double Area => 3.14; }",
        "3.14",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(525,
        "Abstract Methods",
        "در این درس «Abstract Methods» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Abstract Methods: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Abstract Methods: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "using System;\n\nShape s = new Circle();\nConsole.WriteLine(s.Area().ToString(\"F2\"));\nabstract class Shape { public abstract double Area(); }\nclass Circle : Shape { public override double Area() => Math.PI * 4; }",
        "12.57",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(526,
        "Abstract Class vs Interface",
        "در این درس «Abstract Class vs Interface» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Abstract Class vs Interface: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Abstract Class vs Interface: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "// Focus: Abstract Class vs Interface\nusing System;\n\nShape s = new Circle();\nConsole.WriteLine(s.Area().ToString(\"F2\"));\nabstract class Shape { public abstract double Area(); }\nclass Circle : Shape { public override double Area() => Math.PI * 4; }",
        "12.57",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(527,
        "Dependency Inversion",
        "در این درس «Dependency Inversion» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Dependency Inversion: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Dependency Inversion: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "// Focus: Dependency Inversion\nusing System;\n\nIMessageSender sender = new EmailSender();\nvar service = new Notifier(sender);\nConsole.WriteLine(service.Notify(\"hello\"));\ninterface IMessageSender { string Send(string text); }\nclass EmailSender : IMessageSender { public string Send(string text) => \"sent:\" + text; }\nclass Notifier { private readonly IMessageSender _sender; public Notifier(IMessageSender sender) => _sender = sender; public string Notify(string text) => _sender.Send(text); }",
        "sent:hello",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(528,
        "Interface-Based Design",
        "در این درس «Interface-Based Design» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Interface-Based Design: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Interface-Based Design: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "// Focus: Interface-Based Design\nusing System;\n\nIMessageSender sender = new EmailSender();\nvar service = new Notifier(sender);\nConsole.WriteLine(service.Notify(\"hello\"));\ninterface IMessageSender { string Send(string text); }\nclass EmailSender : IMessageSender { public string Send(string text) => \"sent:\" + text; }\nclass Notifier { private readonly IMessageSender _sender; public Notifier(IMessageSender sender) => _sender = sender; public string Notify(string text) => _sender.Send(text); }",
        "sent:hello",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

    add(529,
        "Interface Best Practices",
        "در این درس «Interface Best Practices» را بررسی می‌کنیم؛ رابط‌ها قرارداد رفتاری تعریف می‌کنند و برنامه را از پیاده‌سازی جدا می‌سازند.",
        ["Interface Best Practices: یک کلاس می‌تواند چند interface را پیاده‌سازی کند.", "Interface Best Practices: اعضای پیش‌فرض، static abstract و explicit implementation انعطاف می‌دهند.", "کاربرد عملی: رابط‌ها را کوچک و متمرکز نگه دارید."],
        "// Focus: Interface Best Practices\nusing System;\n\nIMessageSender sender = new EmailSender();\nvar service = new Notifier(sender);\nConsole.WriteLine(service.Notify(\"hello\"));\ninterface IMessageSender { string Send(string text); }\nclass EmailSender : IMessageSender { public string Send(string text) => \"sent:\" + text; }\nclass Notifier { private readonly IMessageSender _sender; public Notifier(IMessageSender sender) => _sender = sender; public string Notify(string text) => _sender.Send(text); }",
        "sent:hello",
        "به جای وراثت پیاده‌سازی، به قراردادها وابسته شوید.",
        "csharp");

})();
