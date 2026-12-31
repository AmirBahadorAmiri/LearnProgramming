(function () {
    const add = csharpGroup("19. Object-Oriented Programming");

    add(402,
        "Introduction to OOP",
        "در این درس «Introduction to OOP» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Introduction to OOP: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Introduction to OOP: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "using System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(403,
        "Object-Oriented Programming Concepts",
        "در این درس «Object-Oriented Programming Concepts» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Object-Oriented Programming Concepts: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Object-Oriented Programming Concepts: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Object-Oriented Programming Concepts\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(404,
        "Classes and Objects",
        "در این درس «Classes and Objects» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Classes and Objects: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Classes and Objects: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "using System;\n\nvar a = new Person(\"Ali\"); var b = new Person(\"Sara\");\nConsole.WriteLine($\"{a.Name} {b.Name} same={ReferenceEquals(a, b)}\");\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Ali Sara same=False",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(405,
        "Encapsulation",
        "در این درس «Encapsulation» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Encapsulation: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Encapsulation: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Encapsulation\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(406,
        "Inheritance",
        "در این درس «Inheritance» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Inheritance: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Inheritance: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Inheritance\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(407,
        "Polymorphism",
        "در این درس «Polymorphism» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Polymorphism: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Polymorphism: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Polymorphism\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(408,
        "Abstraction",
        "در این درس «Abstraction» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Abstraction: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Abstraction: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Abstraction\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(409,
        "Object Identity",
        "در این درس «Object Identity» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Object Identity: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Object Identity: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Object Identity\nusing System;\n\nvar a = new Person(\"Ali\"); var b = new Person(\"Sara\");\nConsole.WriteLine($\"{a.Name} {b.Name} same={ReferenceEquals(a, b)}\");\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Ali Sara same=False",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(410,
        "Object State and Behavior",
        "در این درس «Object State and Behavior» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Object State and Behavior: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Object State and Behavior: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Object State and Behavior\nusing System;\n\nvar a = new Person(\"Ali\"); var b = new Person(\"Sara\");\nConsole.WriteLine($\"{a.Name} {b.Name} same={ReferenceEquals(a, b)}\");\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Ali Sara same=False",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(411,
        "Composition",
        "در این درس «Composition» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Composition: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Composition: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "using System;\n\nvar engine = new Engine();\nvar car = new Car(engine);\nConsole.WriteLine(car.Start());\nclass Engine { public string Start() => \"engine started\"; }\nclass Car { private readonly Engine _engine; public Car(Engine e) => _engine = e; public string Start() => _engine.Start(); }",
        "engine started",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(412,
        "Association",
        "در این درس «Association» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Association: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Association: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Association\nusing System;\n\nvar engine = new Engine();\nvar car = new Car(engine);\nConsole.WriteLine(car.Start());\nclass Engine { public string Start() => \"engine started\"; }\nclass Car { private readonly Engine _engine; public Car(Engine e) => _engine = e; public string Start() => _engine.Start(); }",
        "engine started",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(413,
        "Aggregation",
        "در این درس «Aggregation» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Aggregation: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Aggregation: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Aggregation\nusing System;\n\nvar engine = new Engine();\nvar car = new Car(engine);\nConsole.WriteLine(car.Start());\nclass Engine { public string Start() => \"engine started\"; }\nclass Car { private readonly Engine _engine; public Car(Engine e) => _engine = e; public string Start() => _engine.Start(); }",
        "engine started",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(414,
        "Dependency",
        "در این درس «Dependency» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Dependency: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Dependency: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Dependency\nusing System;\n\nvar engine = new Engine();\nvar car = new Car(engine);\nConsole.WriteLine(car.Start());\nclass Engine { public string Start() => \"engine started\"; }\nclass Car { private readonly Engine _engine; public Car(Engine e) => _engine = e; public string Start() => _engine.Start(); }",
        "engine started",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(415,
        "Object Lifecycle",
        "در این درس «Object Lifecycle» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Object Lifecycle: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Object Lifecycle: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Object Lifecycle\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(416,
        "OOP Design Principles",
        "در این درس «OOP Design Principles» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["OOP Design Principles: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "OOP Design Principles: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: OOP Design Principles\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(417,
        "OOP Best Practices",
        "در این درس «OOP Best Practices» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["OOP Best Practices: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "OOP Best Practices: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: OOP Best Practices\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

    add(418,
        "Procedural vs Object-Oriented Programming",
        "در این درس «Procedural vs Object-Oriented Programming» را بررسی می‌کنیم؛ برنامه‌نویسی شیءگرا نرم‌افزار را حول اشیاء، مسئولیت‌ها و تعامل آن‌ها سازمان می‌دهد.",
        ["Procedural vs Object-Oriented Programming: کپسوله‌سازی، وراثت، چندریختی و انتزاع مفاهیم اصلی OOP هستند.", "Procedural vs Object-Oriented Programming: ترکیب و وابستگی معمولاً از وراثت انعطاف‌پذیرترند.", "کاربرد عملی: مسئولیت‌ها را طوری تقسیم کنید که تغییرات محلی بمانند."],
        "// Focus: Procedural vs Object-Oriented Programming\nusing System;\n\nvar account = new Account(100);\naccount.Deposit(50);\nConsole.WriteLine(account.Balance);\nclass Account { public decimal Balance { get; private set; } public Account(decimal b) => Balance = b; public void Deposit(decimal a) => Balance += a; }",
        "150",
        "ترکیب را بر وراثت ترجیح دهید مگر رابطهٔ is-a واقعی باشد.",
        "csharp");

})();
