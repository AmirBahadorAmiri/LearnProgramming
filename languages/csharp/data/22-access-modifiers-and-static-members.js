(function () {
    const add = csharpGroup("22. Access Modifiers and Static Members");

    add(466,
        "Access Modifiers",
        "در این درس «Access Modifiers» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Access Modifiers: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Access Modifiers: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Access Modifiers\nusing System;\n\nvar p = new Person(\"Sara\");\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Sara",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(467,
        "public",
        "در این درس «public» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["public: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "public: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: public\nusing System;\n\nvar p = new Person(\"Ali\");\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; } public Person(string name) => Name = name; }",
        "Ali",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(468,
        "private",
        "در این درس «private» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["private: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "private: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar counter = new Counter();\ncounter.Increment();\nConsole.WriteLine(counter.Value);\nclass Counter { private int _value; public int Value => _value; public void Increment() => _value++; }",
        "1",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(469,
        "protected",
        "در این درس «protected» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["protected: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "protected: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar dog = new Dog();\nConsole.WriteLine(dog.Describe());\nclass Animal { protected string Type => \"animal\"; }\nclass Dog : Animal { public string Describe() => Type + \" via protected\"; }",
        "animal via protected",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(470,
        "internal",
        "در این درس «internal» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["internal: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "internal: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar service = new Service();\nConsole.WriteLine(service.Message());\nclass Service { internal string Message() => \"internal member\"; }",
        "internal member",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(471,
        "protected internal",
        "در این درس «protected internal» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["protected internal: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "protected internal: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar item = new Derived();\nConsole.WriteLine(item.Reveal());\nclass Base { protected internal string Info => \"protected internal\"; }\nclass Derived : Base { public string Reveal() => Info; }",
        "protected internal",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(472,
        "private protected",
        "در این درس «private protected» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["private protected: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "private protected: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar item = new Derived();\nConsole.WriteLine(item.Reveal());\nclass Base { private protected string Info => \"private protected\"; }\nclass Derived : Base { public string Reveal() => Info; }",
        "private protected",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(473,
        "File-Local Types",
        "در این درس «File-Local Types» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["File-Local Types: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "File-Local Types: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar item = new FileLocal();\nConsole.WriteLine(item.Value);\nfile class FileLocal { public int Value => 7; }",
        "7",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(474,
        "Accessing Class Members",
        "در این درس «Accessing Class Members» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Accessing Class Members: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Accessing Class Members: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar p = new Person(); p.Name = \"Ali\";\nConsole.WriteLine(p.Name);\nclass Person { public string Name { get; set; } = \"\"; }",
        "Ali",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(475,
        "Static Members",
        "در این درس «Static Members» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static Members: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static Members: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(Counter.Next()); Console.WriteLine(Counter.Next());\nclass Counter { private static int _value; public static int Next() => ++_value; }",
        "1\n2",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(476,
        "Static Fields",
        "در این درس «Static Fields» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static Fields: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static Fields: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Static Fields\nusing System;\n\nConsole.WriteLine(Counter.Next()); Console.WriteLine(Counter.Next());\nclass Counter { private static int _value; public static int Next() => ++_value; }",
        "1\n2",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(477,
        "Static Methods",
        "در این درس «Static Methods» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static Methods: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static Methods: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Static Methods\nusing System;\n\nConsole.WriteLine(Counter.Next()); Console.WriteLine(Counter.Next());\nclass Counter { private static int _value; public static int Next() => ++_value; }",
        "1\n2",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(478,
        "Static Properties",
        "در این درس «Static Properties» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static Properties: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static Properties: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Static Properties\nusing System;\n\nConsole.WriteLine(Counter.Next()); Console.WriteLine(Counter.Next());\nclass Counter { private static int _value; public static int Next() => ++_value; }",
        "1\n2",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(479,
        "Static Constructors",
        "در این درس «Static Constructors» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static Constructors: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static Constructors: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Static Constructors\nusing System;\n\nConsole.WriteLine(Config.Version);\nclass Config { public static string Version { get; } static Config() { Version = \"1.0\"; } }",
        "1.0",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(480,
        "Static Classes",
        "در این درس «Static Classes» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static Classes: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static Classes: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Static Classes\nusing System;\n\nConsole.WriteLine(MathHelper.Double(4));\nstatic class MathHelper { public static int Double(int n) => n * 2; }",
        "8",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(481,
        "Static Using Directives",
        "در این درس «Static Using Directives» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static Using Directives: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static Using Directives: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nusing static System.Math;\nConsole.WriteLine(Sqrt(16));",
        "4",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(482,
        "Global Using Directives",
        "در این درس «Global Using Directives» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Global Using Directives: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Global Using Directives: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(\"Global usings are declared once per project.\");",
        "Global usings are declared once per project.",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(483,
        "Accessibility Levels",
        "در این درس «Accessibility Levels» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Accessibility Levels: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Accessibility Levels: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "using System;\n\nvar account = new Account(); account.Deposit(10);\nConsole.WriteLine(account.Balance);\nclass Account { public int Balance { get; private set; } public void Deposit(int amount) => Balance += amount; }",
        "10",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(484,
        "Encapsulation with Access Modifiers",
        "در این درس «Encapsulation with Access Modifiers» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Encapsulation with Access Modifiers: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Encapsulation with Access Modifiers: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Encapsulation with Access Modifiers\nusing System;\n\nvar account = new Account(); account.Deposit(10);\nConsole.WriteLine(account.Balance);\nclass Account { public int Balance { get; private set; } public void Deposit(int amount) => Balance += amount; }",
        "10",
        "از static mutable global state پرهیز کنید.",
        "csharp");

    add(485,
        "Static vs Instance Members",
        "در این درس «Static vs Instance Members» را بررسی می‌کنیم؛ سطح دسترسی و اعضای static مرز کپسوله‌سازی و اشتراک داده را تعیین می‌کنند.",
        ["Static vs Instance Members: public، private، protected، internal و ترکیب‌های آن‌ها دسترسی را کنترل می‌کنند.", "Static vs Instance Members: اعضای static به نوع تعلق دارند نه به نمونه.", "کاربرد عملی: سطح دسترسی را تا حد ممکن محدود انتخاب کنید."],
        "// Focus: Static vs Instance Members\nusing System;\n\nConsole.WriteLine(Counter.Next()); Console.WriteLine(Counter.Next());\nclass Counter { private static int _value; public static int Next() => ++_value; }",
        "1\n2",
        "از static mutable global state پرهیز کنید.",
        "csharp");

})();
