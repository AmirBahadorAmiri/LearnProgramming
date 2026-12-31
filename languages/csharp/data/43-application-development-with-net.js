(function () {
    const add = csharpGroup("43. Application Development with .NET");

    add(953,
        "C# Application Types",
        "در این درس «C# Application Types» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["C# Application Types: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "C# Application Types: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(\"Console applications run in a terminal.\");",
        "Console applications run in a terminal.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(954,
        "Console Applications",
        "در این درس «Console Applications» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Console Applications: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Console Applications: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "// Focus: Console Applications\nusing System;\n\nConsole.WriteLine(\"Console applications run in a terminal.\");",
        "Console applications run in a terminal.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(955,
        "Class Libraries",
        "در این درس «Class Libraries» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Class Libraries: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Class Libraries: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\nvar math = new MathLibrary();\nConsole.WriteLine(math.Add(2, 3));\nclass MathLibrary { public int Add(int a, int b) => a + b; }",
        "5",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(956,
        "Windows Forms",
        "در این درس «Windows Forms» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Windows Forms: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Windows Forms: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Windows Forms is a Windows desktop UI framework.\n// Create a project with: dotnet new winforms  (or dotnet new wpf)\nConsole.WriteLine(\"Desktop applications use event-driven UI frameworks.\");",
        "Desktop applications use event-driven UI frameworks.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(957,
        "Windows Presentation Foundation (WPF)",
        "در این درس «Windows Presentation Foundation (WPF)» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Windows Presentation Foundation (WPF): ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Windows Presentation Foundation (WPF): WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Windows Presentation Foundation (WPF) is a Windows desktop UI framework.\n// Create a project with: dotnet new winforms  (or dotnet new wpf)\nConsole.WriteLine(\"Desktop applications use event-driven UI frameworks.\");",
        "Desktop applications use event-driven UI frameworks.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(958,
        "Windows Desktop Development",
        "در این درس «Windows Desktop Development» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Windows Desktop Development: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Windows Desktop Development: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Windows Desktop Development is a Windows desktop UI framework.\n// Create a project with: dotnet new winforms  (or dotnet new wpf)\nConsole.WriteLine(\"Desktop applications use event-driven UI frameworks.\");",
        "Desktop applications use event-driven UI frameworks.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(959,
        "ASP.NET Core",
        "در این درس «ASP.NET Core» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["ASP.NET Core: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "ASP.NET Core: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Create a web project with: dotnet new web\n// app.MapGet(\"/\", () => \"Hello from ASP.NET Core\");\nConsole.WriteLine(\"ASP.NET Core hosts web apps and APIs.\");",
        "ASP.NET Core hosts web apps and APIs.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(960,
        "ASP.NET Core MVC",
        "در این درس «ASP.NET Core MVC» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["ASP.NET Core MVC: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "ASP.NET Core MVC: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// MVC separates Models, Views, and Controllers.\nConsole.WriteLine(\"Controllers receive requests and return action results.\");",
        "Controllers receive requests and return action results.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(961,
        "Razor Pages",
        "در این درس «Razor Pages» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Razor Pages: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Razor Pages: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Razor Pages group a page view and its handler in one .cshtml file.\nConsole.WriteLine(\"Razor combines C# and HTML in .cshtml files.\");",
        "Razor combines C# and HTML in .cshtml files.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(962,
        "Minimal APIs",
        "در این درس «Minimal APIs» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Minimal APIs: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Minimal APIs: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// var app = WebApplication.CreateBuilder(args).Build();\n// app.MapGet(\"/hello\", () => \"Hello\");\n// app.Run();\nConsole.WriteLine(\"Minimal APIs map routes with lambda expressions.\");",
        "Minimal APIs map routes with lambda expressions.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(963,
        "Web API Development",
        "در این درس «Web API Development» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Web API Development: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Web API Development: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\nusing System.Text.Json;\n\nvar api = new[] { new { Id = 1, Name = \"Book\" } };\nConsole.WriteLine(JsonSerializer.Serialize(api));",
        "[{\"Id\":1,\"Name\":\"Book\"}]",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(964,
        "Dependency Injection in ASP.NET Core",
        "در این درس «Dependency Injection in ASP.NET Core» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Dependency Injection in ASP.NET Core: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Dependency Injection in ASP.NET Core: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\nvar service = new GreetingService();\nvar controller = new HomeController(service);\nConsole.WriteLine(controller.Index());\ninterface IGreeting { string Message(); }\nclass GreetingService : IGreeting { public string Message() => \"hello\"; }\nclass HomeController { private readonly IGreeting _g; public HomeController(IGreeting g) => _g = g; public string Index() => _g.Message(); }",
        "hello",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(965,
        "Middleware",
        "در این درس «Middleware» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Middleware: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Middleware: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar pipeline = new List<Func<string, string>> { s => \"log:\" + s, s => s.ToUpper() };\nstring result = \"request\";\nforeach (var step in pipeline) result = step(result);\nConsole.WriteLine(result);",
        "LOG:REQUEST",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(966,
        "Routing",
        "در این درس «Routing» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Routing: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Routing: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar routes = new Dictionary<string, string> { [\"/\"] = \"Home\", [\"/about\"] = \"About\" };\nConsole.WriteLine(routes.TryGetValue(\"/about\", out var page) ? page : \"404\");",
        "About",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(967,
        "Model Binding and Validation",
        "در این درس «Model Binding and Validation» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Model Binding and Validation: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Model Binding and Validation: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\nvar input = new UserInput { Name = \"Ali\", Age = 20 };\nbool valid = !string.IsNullOrWhiteSpace(input.Name) && input.Age >= 18;\nConsole.WriteLine(valid);\nclass UserInput { public string Name { get; set; } = \"\"; public int Age { get; set; } }",
        "True",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(968,
        "Authentication in ASP.NET Core",
        "در این درس «Authentication in ASP.NET Core» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Authentication in ASP.NET Core: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Authentication in ASP.NET Core: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Authentication answers who the user is.\n// builder.Services.AddAuthentication().AddCookie();\nConsole.WriteLine(\"Authentication verifies identity.\");",
        "Authentication verifies identity.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(969,
        "Authorization in ASP.NET Core",
        "در این درس «Authorization in ASP.NET Core» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Authorization in ASP.NET Core: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Authorization in ASP.NET Core: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Authorization answers what an authenticated user may do.\n// [Authorize(Roles = \"Admin\")]\nConsole.WriteLine(\"Authorization enforces permissions.\");",
        "Authorization enforces permissions.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(970,
        "Blazor",
        "در این درس «Blazor» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Blazor: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Blazor: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Blazor builds interactive web UIs with C# components.\nConsole.WriteLine(\"Blazor runs C# in the browser or on the server.\");",
        "Blazor runs C# in the browser or on the server.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(971,
        "Blazor Components",
        "در این درس «Blazor Components» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Blazor Components: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Blazor Components: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// A component combines markup and C# logic in a .razor file.\nConsole.WriteLine(\"Components are reusable UI building blocks.\");",
        "Components are reusable UI building blocks.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(972,
        "Blazor WebAssembly",
        "در این درس «Blazor WebAssembly» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Blazor WebAssembly: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Blazor WebAssembly: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Blazor WebAssembly downloads .NET and runs the app in the browser.\nConsole.WriteLine(\"Blazor WebAssembly runs client-side in the browser.\");",
        "Blazor WebAssembly runs client-side in the browser.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(973,
        "Blazor Server",
        "در این درس «Blazor Server» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Blazor Server: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Blazor Server: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Blazor Server runs components on the server over a SignalR connection.\nConsole.WriteLine(\"Blazor Server keeps UI state on the server.\");",
        "Blazor Server keeps UI state on the server.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(974,
        ".NET MAUI",
        "در این درس «.NET MAUI» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        [".NET MAUI: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", ".NET MAUI: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// .NET MAUI builds native mobile and desktop apps from one C# codebase.\nConsole.WriteLine(\"Create a project with: dotnet new maui\");",
        "Create a project with: dotnet new maui",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(975,
        "Cross-Platform App Development",
        "در این درس «Cross-Platform App Development» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Cross-Platform App Development: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Cross-Platform App Development: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(\"Runs on Windows, Linux, and macOS with .NET.\");\nConsole.WriteLine(\"Use RuntimeInformation.IsOSPlatform to detect the current OS.\");",
        "Runs on Windows, Linux, and macOS with .NET.\nUse RuntimeInformation.IsOSPlatform to detect the current OS.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(976,
        "Unity and C#",
        "در این درس «Unity and C#» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Unity and C#: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Unity and C#: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// Unity scripts inherit from MonoBehaviour and use lifecycle methods.\n// void Update() { transform.Rotate(0, 1, 0); }\nConsole.WriteLine(\"Unity uses C# for gameplay scripts.\");",
        "Unity uses C# for gameplay scripts.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(977,
        "Game Development with C#",
        "در این درس «Game Development with C#» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Game Development with C#: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Game Development with C#: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\nvar player = new Player { Health = 100 };\nplayer.Health -= 25;\nConsole.WriteLine(player.Health);\nclass Player { public int Health { get; set; } }",
        "75",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

    add(978,
        "Background Services",
        "در این درس «Background Services» را بررسی می‌کنیم؛ C# برای ساخت انواع برنامه‌های کنسول، وب، دسکتاپ، موبایل و بازی استفاده می‌شود.",
        ["Background Services: ASP.NET Core وب‌سرویس و اپلیکیشن وب می‌سازد و Blazor UI وب را ممکن می‌کند.", "Background Services: WPF، WinForms، MAUI و Unity هر کدام حوزهٔ خاصی را پوشش می‌دهند.", "کاربرد عملی: نوع برنامه را بر اساس نیاز کاربر و پلتفرم هدف انتخاب کنید."],
        "using System;\n\n// ASP.NET Core background services implement IHostedService or inherit BackgroundService.\nConsole.WriteLine(\"Background services run outside request handling.\");",
        "Background services run outside request handling.",
        "برای شروع، معماری را ساده و ماژولار نگه دارید.",
        "csharp");

})();
