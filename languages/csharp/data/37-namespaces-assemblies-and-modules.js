(function () {
    const add = csharpGroup("37. Namespaces, Assemblies and Modules");

    add(825,
        "Introduction to Namespaces",
        "در این درس «Introduction to Namespaces» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Introduction to Namespaces: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Introduction to Namespaces: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nvar p = new Person(); p.First = \"Ali\"; p.Last = \"Karimi\";\nConsole.WriteLine(p.FullName);\npartial class Person { public string First { get; set; } = \"\"; public string Last { get; set; } = \"\"; public string FullName => First + \" \" + Last; }",
        "Ali Karimi",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(826,
        "Declaring Namespaces",
        "در این درس «Declaring Namespaces» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Declaring Namespaces: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Declaring Namespaces: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nnamespace Demo.Space\n{\n    public class Item { public string Name => \"item\"; }\n    public static class Program { public static void Main() => System.Console.WriteLine(new Item().Name); }\n}",
        "item",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(827,
        "File-Scoped Namespaces",
        "در این درس «File-Scoped Namespaces» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["File-Scoped Namespaces: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "File-Scoped Namespaces: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nnamespace Demo;\npublic static class Program { public static void Main() => System.Console.WriteLine(new Item().Name); }\npublic class Item { public string Name => \"file-scoped\"; }",
        "file-scoped",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(828,
        "Nested Namespaces",
        "در این درس «Nested Namespaces» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Nested Namespaces: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Nested Namespaces: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nnamespace Demo\n{\n    namespace Space\n    {\n        public class Item { public string Name => \"item\"; }\n    }\n    public static class Program { public static void Main() => System.Console.WriteLine(new Space.Item().Name); }\n}",
        "item",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(829,
        "Namespace Aliases",
        "در این درس «Namespace Aliases» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Namespace Aliases: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Namespace Aliases: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nusing IO = System.IO;\nConsole.WriteLine(IO.Path.GetFileName(\"/tmp/file.txt\"));",
        "file.txt",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(830,
        "using Directive",
        "در این درس «using Directive» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["using Directive: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "using Directive: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nusing static System.Console;\nWriteLine(\"using static\");",
        "using static",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(831,
        "using Static",
        "در این درس «using Static» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["using Static: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "using Static: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nusing static System.Console;\nWriteLine(\"static using imports Console members\");",
        "static using imports Console members",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(832,
        "Global Using Directives",
        "در این درس «Global Using Directives» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Global Using Directives: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Global Using Directives: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Global Using Directives\nusing System;\n\nConsole.WriteLine(\"Global usings are declared once per project.\");",
        "Global usings are declared once per project.",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(833,
        "Extern Alias",
        "در این درس «Extern Alias» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Extern Alias: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Extern Alias: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Extern Alias\nusing System;\n\nusing IO = System.IO;\nConsole.WriteLine(IO.Path.GetFileName(\"/tmp/file.txt\"));",
        "file.txt",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(834,
        "Assemblies",
        "در این درس «Assemblies» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Assemblies: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Assemblies: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "using System;\n\nvar name = typeof(string).Assembly.GetName().Name;\nConsole.WriteLine(name);",
        "System.Private.CoreLib",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(835,
        "Assembly Metadata",
        "در این درس «Assembly Metadata» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Assembly Metadata: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Assembly Metadata: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Assembly Metadata\nusing System;\n\nvar asm = typeof(Program).Assembly;\nConsole.WriteLine(asm.GetTypes().Length > 0);",
        "True",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(836,
        "Assembly References",
        "در این درس «Assembly References» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Assembly References: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Assembly References: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Assembly References\nusing System;\n\nvar name = typeof(string).Assembly.GetName().Name;\nConsole.WriteLine(name);",
        "System.Private.CoreLib",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(837,
        "Strong-Named Assemblies",
        "در این درس «Strong-Named Assemblies» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Strong-Named Assemblies: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Strong-Named Assemblies: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Strong-Named Assemblies\nusing System;\n\nvar name = typeof(string).Assembly.GetName().Name;\nConsole.WriteLine(name);",
        "System.Private.CoreLib",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(838,
        "Assembly Loading",
        "در این درس «Assembly Loading» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Assembly Loading: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Assembly Loading: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Assembly Loading\nusing System;\n\nvar name = typeof(string).Assembly.GetName().Name;\nConsole.WriteLine(name);",
        "System.Private.CoreLib",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(839,
        "Load Contexts",
        "در این درس «Load Contexts» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Load Contexts: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Load Contexts: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Load Contexts\nusing System;\n\nvar name = typeof(string).Assembly.GetName().Name;\nConsole.WriteLine(name);",
        "System.Private.CoreLib",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(840,
        "Modules and Projects",
        "در این درس «Modules and Projects» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Modules and Projects: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Modules and Projects: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Modules and Projects\nusing System;\n\nvar p = new Person(); p.First = \"Ali\"; p.Last = \"Karimi\";\nConsole.WriteLine(p.FullName);\npartial class Person { public string First { get; set; } = \"\"; public string Last { get; set; } = \"\"; public string FullName => First + \" \" + Last; }",
        "Ali Karimi",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(841,
        "Partial Types",
        "در این درس «Partial Types» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Partial Types: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Partial Types: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Partial Types\nusing System;\n\nvar p = new Person(); p.First = \"Ali\"; p.Last = \"Karimi\";\nConsole.WriteLine(p.FullName);\npartial class Person { public string First { get; set; } = \"\"; public string Last { get; set; } = \"\"; public string FullName => First + \" \" + Last; }",
        "Ali Karimi",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(842,
        "Partial Methods",
        "در این درس «Partial Methods» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Partial Methods: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Partial Methods: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Partial Methods\nusing System;\n\nvar p = new Widget();\nConsole.WriteLine(p.Name);\npartial class Widget { public string Name => \"Widget\"; }",
        "Widget",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(843,
        "File-Local Types",
        "در این درس «File-Local Types» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["File-Local Types: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "File-Local Types: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: File-Local Types\nusing System;\n\nvar item = new FileLocal();\nConsole.WriteLine(item.Value);\nfile class FileLocal { public int Value => 7; }",
        "7",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

    add(844,
        "Code Organization Best Practices",
        "در این درس «Code Organization Best Practices» را بررسی می‌کنیم؛ namespace، assembly و project کد را سازمان‌دهی و بسته‌بندی می‌کنند.",
        ["Code Organization Best Practices: namespace از تداخل نام‌ها جلوگیری می‌کند و using دسترسی را کوتاه می‌سازد.", "Code Organization Best Practices: Assembly واحد توزیع و بارگذاری کد در .NET است.", "کاربرد عملی: سازمان‌دهی پوشه و namespace را با دامنهٔ مسئولیت هماهنگ کنید."],
        "// Focus: Code Organization Best Practices\nusing System;\n\nvar p = new Person(); p.First = \"Ali\"; p.Last = \"Karimi\";\nConsole.WriteLine(p.FullName);\npartial class Person { public string First { get; set; } = \"\"; public string Last { get; set; } = \"\"; public string FullName => First + \" \" + Last; }",
        "Ali Karimi",
        "از global using برای usingهای رایج پروژه استفاده کنید.",
        "csharp");

})();
