(function () {
    const add = csharpGroup("02. Getting Started and Development Environment");

    add(16,
        "Installing the .NET SDK",
        "در این درس «Installing the .NET SDK» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Installing the .NET SDK: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Installing the .NET SDK: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "winget install Microsoft.DotNet.SDK.8\ndotnet --list-sdks",
        "8.0.404 [C:\\Program Files\\dotnet\\sdk]",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(17,
        "Installing the .NET Runtime",
        "در این درس «Installing the .NET Runtime» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Installing the .NET Runtime: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Installing the .NET Runtime: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "winget install Microsoft.DotNet.Runtime.8\ndotnet --list-runtimes",
        "Microsoft.NETCore.App 8.0.8 [C:\\Program Files\\dotnet\\shared\\Microsoft.NETCore.App]",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(18,
        "Installing Visual Studio",
        "در این درس «Installing Visual Studio» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Installing Visual Studio: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Installing Visual Studio: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "winget install Microsoft.VisualStudio.2022.Community",
        "Successfully installed Visual Studio 2022 Community",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(19,
        "Installing Visual Studio Code",
        "در این درس «Installing Visual Studio Code» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Installing Visual Studio Code: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Installing Visual Studio Code: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "winget install Microsoft.VisualStudioCode\ncode --version",
        "1.95.0",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(20,
        "C# Dev Kit",
        "در این درس «C# Dev Kit» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["C# Dev Kit: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "C# Dev Kit: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "code --install-extension ms-dotnettools.csdevkit",
        "Extension 'ms-dotnettools.csdevkit' installed",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(21,
        "JetBrains Rider",
        "در این درس «JetBrains Rider» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["JetBrains Rider: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "JetBrains Rider: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "winget install JetBrains.Rider",
        "Successfully installed JetBrains Rider",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(22,
        "Online C# Compilers",
        "در این درس «Online C# Compilers» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Online C# Compilers: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Online C# Compilers: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "using System;\n\nConsole.WriteLine(\"Use .NET Fiddle, SharpLab, or OneCompiler for quick browser experiments.\");",
        "Use .NET Fiddle, SharpLab, or OneCompiler for quick browser experiments.",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "csharp");

    add(23,
        "Creating a C# Project",
        "در این درس «Creating a C# Project» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Creating a C# Project: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Creating a C# Project: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet new console -n MyApp\ncd MyApp\nls",
        "MyApp.csproj\nProgram.cs",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(24,
        "Creating a Console Application",
        "در این درس «Creating a Console Application» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Creating a Console Application: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Creating a Console Application: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet new console -n ConsoleDemo\ndotnet run --project ConsoleDemo",
        "Hello, World!",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(25,
        "Creating a Class Library",
        "در این درس «Creating a Class Library» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Creating a Class Library: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Creating a Class Library: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet new classlib -n MathLib\nls MathLib",
        "Class1.cs\nMathLib.csproj",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(26,
        "Creating a Solution",
        "در این درس «Creating a Solution» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Creating a Solution: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Creating a Solution: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet new sln -n Demo\ndotnet sln Demo.sln add App/App.csproj",
        "Project `App/App.csproj` added to the solution.",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(27,
        ".NET CLI",
        "در این درس «.NET CLI» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        [".NET CLI: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", ".NET CLI: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet --help\ndotnet new --list | head -n 3",
        "new              Create a new project or file\nbuild            Build a project or solution",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(28,
        "Checking the .NET Version",
        "در این درس «Checking the .NET Version» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Checking the .NET Version: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Checking the .NET Version: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet --version\ndotnet --list-sdks",
        "8.0.404\n8.0.404 [C:\\Program Files\\dotnet\\sdk]",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(29,
        "Checking the C# Compiler Version",
        "در این درس «Checking the C# Compiler Version» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Checking the C# Compiler Version: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Checking the C# Compiler Version: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "csc -version",
        "4.11.0 (Visual Studio 2022)",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(30,
        "C# Project Files",
        "در این درس «C# Project Files» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["C# Project Files: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "C# Project Files: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "using System;\n\nstring[] files = { \"MyApp.csproj\", \"Program.cs\", \"obj/\", \"bin/\" };\nConsole.WriteLine(string.Join(\", \", files));",
        "MyApp.csproj, Program.cs, obj/, bin/",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "csharp");

    add(31,
        ".cs File Extension",
        "در این درس «.cs File Extension» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        [".cs File Extension: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", ".cs File Extension: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "using System;\n\nConsole.WriteLine(\"Program.cs contains C# source code\");",
        "Program.cs contains C# source code",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "csharp");

    add(32,
        ".csproj File",
        "در این درس «.csproj File» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        [".csproj File: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", ".csproj File: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <OutputType>Exe</OutputType>\n    <TargetFramework>net8.0</TargetFramework>\n    <Nullable>enable</Nullable>\n  </PropertyGroup>\n</Project>",
        "Project Sdk=\"Microsoft.NET.Sdk\" | TargetFramework=net8.0",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "xml");

    add(33,
        ".sln and .slnx Files",
        "در این درس «.sln and .slnx Files» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        [".sln and .slnx Files: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", ".sln and .slnx Files: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet new sln -n Demo\ndotnet sln list",
        "Project(s)\n----------\nApp\\App.csproj\nLib\\Lib.csproj",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(34,
        "NuGet Package Manager",
        "در این درس «NuGet Package Manager» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["NuGet Package Manager: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "NuGet Package Manager: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet add package Newtonsoft.Json\ndotnet list package",
        "info : PackageReference for package 'Newtonsoft.Json' version '13.0.3' added",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

    add(35,
        "First C# Program",
        "در این درس «First C# Program» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["First C# Program: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "First C# Program: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "using System;\n\nConsole.WriteLine(\"Hello, C#!\");",
        "Hello, C#!",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "csharp");

    add(36,
        "Running a C# Application",
        "در این درس «Running a C# Application» را بررسی می‌کنیم؛ برای نوشتن و اجرای C# به SDK، ویرایشگر و ابزارهای .NET نیاز دارید.",
        ["Running a C# Application: .NET SDK شامل کامپایلر، CLI و کتابخانه‌های پایه است.", "Running a C# Application: Visual Studio، VS Code و Rider محیط‌های توسعه محبوب C# هستند.", "کاربرد عملی: با dotnet new پروژه بسازید و با dotnet run اجرا کنید."],
        "dotnet run",
        "Hello, C#!",
        "نسخهٔ SDK را با dotnet --info بررسی کنید.",
        "bash");

})();
