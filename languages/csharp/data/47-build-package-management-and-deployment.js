(function () {
    const add = csharpGroup("47. Build, Package Management and Deployment");

    add(1046,
        ".NET CLI",
        "در این درس «.NET CLI» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        [".NET CLI: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", ".NET CLI: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "// Focus: .NET CLI\ndotnet --help\ndotnet new --list | head -n 3",
        "new              Create a new project or file\nbuild            Build a project or solution",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1047,
        "dotnet new",
        "در این درس «dotnet new» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet new: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet new: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet new console -n DemoApp\ncd DemoApp\ndotnet run",
        "Hello, World!",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1048,
        "dotnet restore",
        "در این درس «dotnet restore» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet restore: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet restore: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet restore",
        "Restored DemoApp/DemoApp.csproj (in 120 ms).",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1049,
        "dotnet build",
        "در این درس «dotnet build» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet build: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet build: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet build -c Release",
        "Build succeeded.\n    0 Warning(s)\n    0 Error(s)",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1050,
        "dotnet run",
        "در این درس «dotnet run» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet run: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet run: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet run --project DemoApp",
        "Hello, World!",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1051,
        "dotnet test",
        "در این درس «dotnet test» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet test: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet test: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet test --no-build",
        "Passed! - Failed: 0, Passed: 12, Skipped: 0, Total: 12",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1052,
        "dotnet publish",
        "در این درس «dotnet publish» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet publish: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet publish: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet publish -c Release -o ./publish",
        "DemoApp -> ./publish/DemoApp.dll",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1053,
        "dotnet pack",
        "در این درس «dotnet pack» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet pack: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet pack: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet pack -c Release",
        "Successfully created package DemoLib.1.0.0.nupkg.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1054,
        "dotnet clean",
        "در این درس «dotnet clean» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["dotnet clean: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "dotnet clean: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet clean",
        "Build succeeded.\n    0 Warning(s)\n    0 Error(s)",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1055,
        "MSBuild",
        "در این درس «MSBuild» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["MSBuild: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "MSBuild: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet msbuild DemoApp.csproj -t:Build -p:Configuration=Release",
        "Build succeeded.\n    0 Warning(s)\n    0 Error(s)",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1056,
        "Build Configurations",
        "در این درس «Build Configurations» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Build Configurations: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Build Configurations: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "using System;\n\n#if DEBUG\nConsole.WriteLine(\"Debug configuration (DEBUG is defined)\");\n#else\nConsole.WriteLine(\"Release configuration (DEBUG is not defined)\");\n#endif",
        "Release configuration (DEBUG is not defined)",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "csharp");

    add(1057,
        "Debug and Release",
        "در این درس «Debug and Release» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Debug and Release: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Debug and Release: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet build -c Debug\ndotnet build -c Release",
        "Debug build succeeded (symbols included).\nRelease build succeeded (optimized).",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1058,
        "Project References",
        "در این درس «Project References» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Project References: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Project References: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "<Project Sdk=\"Microsoft.NET.Sdk\">\n  <PropertyGroup>\n    <TargetFramework>net8.0</TargetFramework>\n  </PropertyGroup>\n  <ItemGroup>\n    <ProjectReference Include=\"..\\MyLib\\MyLib.csproj\" />\n  </ItemGroup>\n</Project>",
        "ProjectReference ..\\MyLib\\MyLib.csproj",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "xml");

    add(1059,
        "NuGet Packages",
        "در این درس «NuGet Packages» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["NuGet Packages: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "NuGet Packages: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "// Focus: NuGet Packages\ndotnet add package Newtonsoft.Json\ndotnet list package",
        "PackageReference for package 'Newtonsoft.Json' version '13.0.3' added.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1060,
        "Package References",
        "در این درس «Package References» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Package References: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Package References: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "<ItemGroup>\n  <PackageReference Include=\"Newtonsoft.Json\" Version=\"13.0.3\" />\n</ItemGroup>",
        "PackageReference Newtonsoft.Json 13.0.3",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "xml");

    add(1061,
        "Package Versioning",
        "در این درس «Package Versioning» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Package Versioning: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Package Versioning: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "using System;\n\n// Semantic versioning: MAJOR.MINOR.PATCH\nConsole.WriteLine(\"Version 2.4.1 = major 2, minor 4, patch 1\");",
        "Version 2.4.1 = major 2, minor 4, patch 1",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "csharp");

    add(1062,
        "Creating NuGet Packages",
        "در این درس «Creating NuGet Packages» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Creating NuGet Packages: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Creating NuGet Packages: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet pack -c Release -p:PackageId=MyLib -p:Version=1.2.0",
        "Successfully created package MyLib.1.2.0.nupkg.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1063,
        "Publishing Packages",
        "در این درس «Publishing Packages» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Publishing Packages: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Publishing Packages: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet nuget push MyLib.1.2.0.nupkg --source https://api.nuget.org/v3/index.json --api-key $NUGET_API_KEY",
        "Your package was pushed.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1064,
        "Runtime Identifiers",
        "در این درس «Runtime Identifiers» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Runtime Identifiers: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Runtime Identifiers: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet publish -c Release -r win-x64 --self-contained false",
        "Published DemoApp for win-x64.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1065,
        "Framework-Dependent Deployment",
        "در این درس «Framework-Dependent Deployment» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Framework-Dependent Deployment: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Framework-Dependent Deployment: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet publish -c Release --self-contained false",
        "Publish output requires the .NET runtime on the target machine.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1066,
        "Self-Contained Deployment",
        "در این درس «Self-Contained Deployment» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Self-Contained Deployment: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Self-Contained Deployment: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet publish -c Release -r linux-x64 --self-contained true",
        "Publish output includes the .NET runtime.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1067,
        "Single-File Deployment",
        "در این درس «Single-File Deployment» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Single-File Deployment: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Single-File Deployment: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet publish -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true",
        "DemoApp.exe (single-file publish)",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1068,
        "Native AOT Deployment",
        "در این درس «Native AOT Deployment» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Native AOT Deployment: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Native AOT Deployment: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet publish -c Release -r win-x64 -p:PublishAot=true",
        "Native AOT executable generated for win-x64.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1069,
        "Docker and Containers",
        "در این درس «Docker and Containers» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["Docker and Containers: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "Docker and Containers: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "docker build -t demoapp:1.0 .\ndocker run --rm demoapp:1.0",
        "Hello from container!",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

    add(1070,
        "CI/CD for .NET Projects",
        "در این درس «CI/CD for .NET Projects» را بررسی می‌کنیم؛ ساخت، بسته‌بندی و انتشار برنامه‌های .NET با ابزارهای CLI و MSBuild انجام می‌شود.",
        ["CI/CD for .NET Projects: dotnet build/run/test/publish/pack چرخهٔ ساخت را پوشش می‌دهند.", "CI/CD for .NET Projects: NuGet مدیریت بسته و Runtime Identifier تنظیم خروجی را ممکن می‌کند.", "کاربرد عملی: برای استقرار از CI/CD و Docker استفاده کنید."],
        "dotnet restore\ndotnet build --no-restore -c Release\ndotnet test --no-build -c Release\ndotnet publish --no-build -c Release",
        "CI pipeline completed successfully.",
        "قبل از انتشار، پیکربندی Release و تست‌ها را بررسی کنید.",
        "bash");

})();
