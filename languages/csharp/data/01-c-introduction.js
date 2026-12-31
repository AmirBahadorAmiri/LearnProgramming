(function () {
    const add = csharpGroup("01. C# Introduction");

    add(1,
        "What is C#?",
        "در این درس «What is C#?» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["What is C#?: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "What is C#?: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"C# is a modern, object-oriented language that runs on .NET.\");",
        "C# is a modern, object-oriented language that runs on .NET.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(2,
        "History of C#",
        "در این درس «History of C#» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["History of C#: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "History of C#: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"C# was designed by Anders Hejlsberg and introduced by Microsoft in 2000.\");",
        "C# was designed by Anders Hejlsberg and introduced by Microsoft in 2000.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(3,
        "Evolution of C#",
        "در این درس «Evolution of C#» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["Evolution of C#: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "Evolution of C#: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nstring[] versions = { \"C# 1.0\", \"C# 2.0 generics\", \"C# 3.0 LINQ\", \"C# 5.0 async\", \"C# 12\" };\nConsole.WriteLine(string.Join(\" -> \", versions));",
        "C# 1.0 -> C# 2.0 generics -> C# 3.0 LINQ -> C# 5.0 async -> C# 12",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(4,
        "C# and Microsoft",
        "در این درس «C# and Microsoft» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# and Microsoft: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# and Microsoft: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"C# and .NET are developed and supported by Microsoft.\");",
        "C# and .NET are developed and supported by Microsoft.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(5,
        "C# Language Features",
        "در این درس «C# Language Features» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# Language Features: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# Language Features: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"Classes, generics, LINQ, async/await, pattern matching, records, and null safety.\");",
        "Classes, generics, LINQ, async/await, pattern matching, records, and null safety.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(6,
        "Advantages of C#",
        "در این درس «Advantages of C#» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["Advantages of C#: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "Advantages of C#: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"Type safety, rich library, cross-platform runtime, great tooling, and strong community.\");",
        "Type safety, rich library, cross-platform runtime, great tooling, and strong community.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(7,
        "Limitations of C#",
        "در این درس «Limitations of C#» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["Limitations of C#: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "Limitations of C#: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"Requires .NET runtime, some startup overhead, and GC pause considerations.\");",
        "Requires .NET runtime, some startup overhead, and GC pause considerations.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(8,
        "C# vs C++",
        "در این درس «C# vs C++» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# vs C++: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# vs C++: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"C#: managed memory and GC. C++: manual memory and closer to hardware.\");",
        "C#: managed memory and GC. C++: manual memory and closer to hardware.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(9,
        "C# vs Java",
        "در این درس «C# vs Java» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# vs Java: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# vs Java: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"Both use managed runtimes; C# has LINQ, properties, async/await, and structs.\");",
        "Both use managed runtimes; C# has LINQ, properties, async/await, and structs.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(10,
        "C# vs Python",
        "در این درس «C# vs Python» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# vs Python: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# vs Python: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"C# is statically typed and compiled; Python is dynamically typed and interpreted.\");",
        "C# is statically typed and compiled; Python is dynamically typed and interpreted.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(11,
        "C# vs JavaScript",
        "در این درس «C# vs JavaScript» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# vs JavaScript: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# vs JavaScript: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"C# is statically typed for .NET; JavaScript runs mainly in browsers and Node.js.\");",
        "C# is statically typed for .NET; JavaScript runs mainly in browsers and Node.js.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(12,
        "What is .NET?",
        "در این درس «What is .NET?» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["What is .NET?: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "What is .NET?: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\".NET is a cross-platform runtime, class library, and SDK.\");",
        ".NET is a cross-platform runtime, class library, and SDK.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(13,
        "C# and .NET Relationship",
        "در این درس «C# and .NET Relationship» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# and .NET Relationship: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# and .NET Relationship: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\"C# code compiles to IL and runs on the .NET runtime.\");",
        "C# code compiles to IL and runs on the .NET runtime.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(14,
        "Common Uses of C#",
        "در این درس «Common Uses of C#» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["Common Uses of C#: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "Common Uses of C#: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nstring[] uses = { \"web APIs\", \"desktop apps\", \"games\", \"mobile apps\", \"cloud services\" };\nConsole.WriteLine(string.Join(\", \", uses));",
        "web APIs, desktop apps, games, mobile apps, cloud services",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

    add(15,
        "C# Ecosystem",
        "در این درس «C# Ecosystem» را بررسی می‌کنیم؛ C# زبانی مدرن، شیءگرا و type-safe روی پلتفرم .NET است.",
        ["C# Ecosystem: C# توسط مایکروسافت توسعه یافته و روی CLR اجرا می‌شود.", "C# Ecosystem: ترکیبی از راحتی زبان‌های سطح بالا و قدرت زبان‌های سیستمی ارائه می‌دهد.", "کاربرد عملی: برای ساخت برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود."],
        "using System;\n\nConsole.WriteLine(\".NET, NuGet, ASP.NET Core, Blazor, MAUI, Entity Framework Core, Unity, and Roslyn.\");",
        ".NET, NuGet, ASP.NET Core, Blazor, MAUI, Entity Framework Core, Unity, and Roslyn.",
        "C# را همراه با .NET یاد بگیرید تا تصویر کامل‌تری داشته باشید.",
        "csharp");

})();
