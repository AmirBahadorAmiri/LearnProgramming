(function () {
    const add = csharpGroup("44. Configuration, Logging and Application Management");

    add(979,
        "Application Configuration",
        "در این درس «Application Configuration» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Application Configuration: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Application Configuration: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar config = new Dictionary<string, string> { [\"App:Name\"] = \"Demo\", [\"App:Port\"] = \"5000\" };\nConsole.WriteLine($\"{config[\"App:Name\"]}:{config[\"App:Port\"]}\");",
        "Demo:5000",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(980,
        "appsettings.json",
        "در این درس «appsettings.json» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["appsettings.json: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "appsettings.json: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nstring json = \"{ \\\"App\\\": { \\\"Name\\\": \\\"Demo\\\", \\\"Port\\\": 5000 } }\";\nusing var doc = JsonDocument.Parse(json);\nConsole.WriteLine($\"{doc.RootElement.GetProperty(\"App\").GetProperty(\"Name\").GetString()}:{doc.RootElement.GetProperty(\"App\").GetProperty(\"Port\").GetInt32()}\");",
        "Demo:5000",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(981,
        "Environment Variables",
        "در این درس «Environment Variables» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Environment Variables: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Environment Variables: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nstring env = Environment.GetEnvironmentVariable(\"APP_ENV\") ?? \"Development\";\nConsole.WriteLine(env);",
        "Development",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(982,
        "Configuration Providers",
        "در این درس «Configuration Providers» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Configuration Providers: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Configuration Providers: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\n// .NET configuration can read appsettings.json, environment variables, and command-line args.\nConsole.WriteLine(\"Providers are layered in priority order.\");",
        "Providers are layered in priority order.",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(983,
        "Options Pattern",
        "در این درس «Options Pattern» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Options Pattern: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Options Pattern: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nvar options = new AppOptions { Name = \"Demo\", Port = 5000 };\nConsole.WriteLine($\"{options.Name}:{options.Port}\");\nclass AppOptions { public string Name { get; set; } = \"\"; public int Port { get; set; } }",
        "Demo:5000",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(984,
        "Dependency Injection",
        "در این درس «Dependency Injection» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Dependency Injection: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Dependency Injection: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nvar notifier = new Notifier(new EmailSender());\nConsole.WriteLine(notifier.Send(\"hello\"));\ninterface IMessageSender { string Send(string text); }\nclass EmailSender : IMessageSender { public string Send(string text) => \"email:\" + text; }\nclass Notifier { private readonly IMessageSender _sender; public Notifier(IMessageSender sender) => _sender = sender; public string Send(string text) => _sender.Send(text); }",
        "email:hello",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(985,
        "Service Lifetimes",
        "در این درس «Service Lifetimes» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Service Lifetimes: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Service Lifetimes: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nvar singleton = new Counter();\nConsole.WriteLine($\"{singleton.Next()} {singleton.Next()}\");\n// Singleton: one instance; Scoped: one per request; Transient: every resolution.\nclass Counter { private int _value; public int Next() => ++_value; }",
        "1 2",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(986,
        "Logging in .NET",
        "در این درس «Logging in .NET» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Logging in .NET: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Logging in .NET: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\n// Microsoft.Extensions.Logging supports Console, Debug, EventSource, and other providers.\nvoid Log(string level, string message) => Console.WriteLine($\"[{level}] {message}\");\nLog(\"Information\", \"Application started\");",
        "[Information] Application started",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(987,
        "ILogger",
        "در این درس «ILogger» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["ILogger: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "ILogger: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\n// Inject ILogger<T> through the constructor and call LogInformation.\nConsole.WriteLine(\"[Information] ILogger<T> writes structured log entries.\");",
        "[Information] ILogger<T> writes structured log entries.",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(988,
        "Logging Providers",
        "در این درس «Logging Providers» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Logging Providers: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Logging Providers: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "// Focus: Logging Providers\nusing System;\n\n// Microsoft.Extensions.Logging supports Console, Debug, EventSource, and other providers.\nvoid Log(string level, string message) => Console.WriteLine($\"[{level}] {message}\");\nLog(\"Information\", \"Application started\");",
        "[Information] Application started",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(989,
        "Structured Logging",
        "در این درس «Structured Logging» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Structured Logging: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Structured Logging: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nvar log = new { Level = \"Information\", Message = \"User logged in\", UserId = 42 };\nConsole.WriteLine(JsonSerializer.Serialize(log));",
        "{\"Level\":\"Information\",\"Message\":\"User logged in\",\"UserId\":42}",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(990,
        "Diagnostic Logging",
        "در این درس «Diagnostic Logging» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Diagnostic Logging: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Diagnostic Logging: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nvar timestamp = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc);\nConsole.WriteLine($\"{timestamp:O} [Diagnostic] Health check completed\");",
        "2026-01-01T00:00:00.0000000Z [Diagnostic] Health check completed",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(991,
        "Environment-Specific Settings",
        "در این درس «Environment-Specific Settings» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Environment-Specific Settings: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Environment-Specific Settings: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nstring env = Environment.GetEnvironmentVariable(\"DOTNET_ENVIRONMENT\") ?? \"Production\";\nstring file = $\"appsettings.{env}.json\";\nConsole.WriteLine(file);",
        "appsettings.Production.json",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(992,
        "Secrets Management",
        "در این درس «Secrets Management» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Secrets Management: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Secrets Management: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\n// Use Secret Manager in development and environment variables or a vault in production.\nstring? secret = Environment.GetEnvironmentVariable(\"API_KEY\");\nConsole.WriteLine(secret is null ? \"secret not configured\" : \"secret loaded\");",
        "secret not configured",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(993,
        "Application Startup and Shutdown",
        "در این درس «Application Startup and Shutdown» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Application Startup and Shutdown: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Application Startup and Shutdown: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"Starting application...\");\nConsole.WriteLine(\"Application ready.\");\nConsole.WriteLine(\"Shutting down cleanly.\");",
        "Starting application...\nApplication ready.\nShutting down cleanly.",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(994,
        "Hosted Services",
        "در این درس «Hosted Services» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Hosted Services: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Hosted Services: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\nusing System.Threading;\n\nusing var cts = new CancellationTokenSource();\nConsole.WriteLine(\"Hosted service started\");\ncts.Cancel();\nConsole.WriteLine(\"Hosted service stopped\");",
        "Hosted service started\nHosted service stopped",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(995,
        "Health Checks",
        "در این درس «Health Checks» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Health Checks: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Health Checks: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\nusing System.Text.Json;\n\nvar health = new { Status = \"Healthy\", Database = \"ok\", Cache = \"ok\" };\nConsole.WriteLine(JsonSerializer.Serialize(health));",
        "{\"Status\":\"Healthy\",\"Database\":\"ok\",\"Cache\":\"ok\"}",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

    add(996,
        "Application Monitoring",
        "در این درس «Application Monitoring» را بررسی می‌کنیم؛ پیکربندی، لاگ‌گیری و DI ستون‌های برنامه‌های قابل نگهداری .NET هستند.",
        ["Application Monitoring: appsettings.json و providers پیکربندی را از کد جدا می‌کنند.", "Application Monitoring: Options pattern و service lifetimes مدیریت وابستگی‌ها را کنترل می‌کنند.", "کاربرد عملی: از ILogger و structured logging برای مشاهده‌پذیری استفاده کنید."],
        "using System;\n\nConsole.WriteLine($\"uptime=00:00:05 requests=3 errors=0\");",
        "uptime=00:00:05 requests=3 errors=0",
        "رازها را در کد یا appsettings عمومی قرار ندهید.",
        "csharp");

})();
