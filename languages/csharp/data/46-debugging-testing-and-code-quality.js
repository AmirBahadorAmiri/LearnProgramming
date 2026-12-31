(function () {
    const add = csharpGroup("46. Debugging, Testing and Code Quality");

    add(1021,
        "Debugging C# Applications",
        "در این درس «Debugging C# Applications» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Debugging C# Applications: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Debugging C# Applications: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\nusing System.Diagnostics;\n\nint total = Add(2, 3);\nDebug.Assert(total == 5, \"Unexpected sum\");\nConsole.WriteLine($\"total={total}\");\nstatic int Add(int a, int b) => a + b;",
        "total=5",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1022,
        "Breakpoints",
        "در این درس «Breakpoints» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Breakpoints: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Breakpoints: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nint value = 10;\nConsole.WriteLine($\"Breakpoint lets you pause before value={value}\");",
        "Breakpoint lets you pause before value=10",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1023,
        "Conditional Breakpoints",
        "در این درس «Conditional Breakpoints» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Conditional Breakpoints: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Conditional Breakpoints: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "// Focus: Conditional Breakpoints\nusing System;\n\nint value = 7;\nbool ok = value > 5;\nConsole.WriteLine(ok ? \"yes\" : \"no\");",
        "yes",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1024,
        "Step Into and Step Over",
        "در این درس «Step Into and Step Over» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Step Into and Step Over: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Step Into and Step Over: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nint result = Outer(2);\nConsole.WriteLine(result);\nstatic int Outer(int x) => Inner(x) + 1;\nstatic int Inner(int x) => x * 10;",
        "21",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1025,
        "Watch Windows",
        "در این درس «Watch Windows» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Watch Windows: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Watch Windows: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\nusing System.Linq;\n\nvar items = new[] { 2, 4, 6 };\nvar sum = items.Sum();\nConsole.WriteLine($\"watch sum={sum} count={items.Length}\");",
        "watch sum=12 count=3",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1026,
        "Call Stack",
        "در این درس «Call Stack» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Call Stack: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Call Stack: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nvoid A() => B();\nvoid B() => Console.WriteLine(\"Call stack: Main -> A -> B\");\nA();",
        "Call stack: Main -> A -> B",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1027,
        "Exception Debugging",
        "در این درس «Exception Debugging» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Exception Debugging: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Exception Debugging: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\ntry { int.Parse(\"abc\"); }\ncatch (FormatException ex) { Console.WriteLine($\"{ex.GetType().Name}: {ex.Message}\"); }",
        "FormatException: The input string 'abc' was not in a correct format.",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1028,
        "Logging and Diagnostics",
        "در این درس «Logging and Diagnostics» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Logging and Diagnostics: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Logging and Diagnostics: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\nusing System.Diagnostics;\n\nDebug.WriteLine(\"debug trace\");\nTrace.WriteLine(\"trace message\");\nConsole.WriteLine(\"diagnostics written\");",
        "diagnostics written",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1029,
        "Unit Testing",
        "در این درس «Unit Testing» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Unit Testing: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Unit Testing: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nConsole.WriteLine(Add(2, 3) == 5);\nstatic int Add(int a, int b) => a + b;",
        "True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1030,
        "Integration Testing",
        "در این درس «Integration Testing» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Integration Testing: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Integration Testing: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\nusing System.Collections.Generic;\n\nvar repo = new InMemoryRepo();\nrepo.Add(\"item\");\nConsole.WriteLine(repo.Count == 1);\nclass InMemoryRepo { private readonly List<string> _items = new(); public void Add(string s) => _items.Add(s); public int Count => _items.Count; }",
        "True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1031,
        "End-to-End Testing",
        "در این درس «End-to-End Testing» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["End-to-End Testing: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "End-to-End Testing: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\n// E2E tests exercise the full flow: UI -> API -> database.\nConsole.WriteLine(\"Flow completed: login -> create order -> verify\");",
        "Flow completed: login -> create order -> verify",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1032,
        "Load Testing",
        "در این درس «Load Testing» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Load Testing: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Load Testing: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\nusing System.Linq;\nusing System.Threading.Tasks;\n\nvar tasks = Enumerable.Range(0, 10).Select(_ => Task.CompletedTask);\nTask.WaitAll(tasks.ToArray());\nConsole.WriteLine(\"10 simulated requests completed\");",
        "10 simulated requests completed",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1033,
        "Test-Driven Development",
        "در این درس «Test-Driven Development» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Test-Driven Development: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Test-Driven Development: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "// Focus: Test-Driven Development\nusing System;\n\nConsole.WriteLine(Add(2, 3) == 5);\nstatic int Add(int a, int b) => a + b;",
        "True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1034,
        "MSTest",
        "در این درس «MSTest» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["MSTest: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "MSTest: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\n// [TestClass] public class MathTests { [TestMethod] public void Add_Test() { Assert.AreEqual(5, Add(2, 3)); } }\nConsole.WriteLine(Add(2, 3) == 5);\nstatic int Add(int a, int b) => a + b;",
        "True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1035,
        "xUnit",
        "در این درس «xUnit» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["xUnit: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "xUnit: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\n// public class MathTests { [Fact] public void Add_Test() => Assert.Equal(5, Add(2, 3)); }\nConsole.WriteLine(Add(2, 3) == 5);\nstatic int Add(int a, int b) => a + b;",
        "True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1036,
        "NUnit",
        "در این درس «NUnit» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["NUnit: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "NUnit: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\n// [TestFixture] public class MathTests { [Test] public void Add_Test() => Assert.That(Add(2, 3), Is.EqualTo(5)); }\nConsole.WriteLine(Add(2, 3) == 5);\nstatic int Add(int a, int b) => a + b;",
        "True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1037,
        "Test Fixtures",
        "در این درس «Test Fixtures» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Test Fixtures: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Test Fixtures: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nvar fixture = new TestFixture();\nfixture.Setup();\nConsole.WriteLine(fixture.Ready);\nclass TestFixture { public bool Ready { get; private set; } public void Setup() => Ready = true; }",
        "True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1038,
        "Assertions",
        "در این درس «Assertions» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Assertions: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Assertions: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nstatic void AssertEqual(int expected, int actual)\n{\n    if (expected != actual) throw new Exception($\"Expected {expected}, got {actual}\");\n}\nAssertEqual(4, 2 + 2);\nConsole.WriteLine(\"assertion passed\");",
        "assertion passed",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1039,
        "Mocking and Fakes",
        "در این درس «Mocking and Fakes» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Mocking and Fakes: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Mocking and Fakes: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nvar service = new OrderService(new FakePayment());\nConsole.WriteLine(service.Pay(100));\ninterface IPayment { string Charge(decimal amount); }\nclass FakePayment : IPayment { public string Charge(decimal amount) => $\"paid {amount}\"; }\nclass OrderService { private readonly IPayment _payment; public OrderService(IPayment p) => _payment = p; public string Pay(decimal a) => _payment.Charge(a); }",
        "paid 100",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1040,
        "Code Coverage",
        "در این درس «Code Coverage» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Code Coverage: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Code Coverage: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\n// Cover every branch with tests and measure line/branch coverage.\nConsole.WriteLine(\"Coverage target: 80% or higher for critical code.\");",
        "Coverage target: 80% or higher for critical code.",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1041,
        "Benchmarking",
        "در این درس «Benchmarking» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Benchmarking: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Benchmarking: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\nusing System.Diagnostics;\n\nvar sw = Stopwatch.StartNew();\nint sum = 0;\nfor (int i = 0; i < 1000; i++) sum += i;\nsw.Stop();\nConsole.WriteLine($\"sum={sum} elapsed={sw.Elapsed >= TimeSpan.Zero}\");",
        "sum=499500 elapsed=True",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1042,
        "Static Code Analysis",
        "در این درس «Static Code Analysis» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Static Code Analysis: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Static Code Analysis: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\n// Analyzers inspect code for bugs, style, and security issues at build time.\nConsole.WriteLine(\"Enable analyzers in the SDK-style project.\");",
        "Enable analyzers in the SDK-style project.",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1043,
        "Roslyn Analyzers",
        "در این درس «Roslyn Analyzers» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Roslyn Analyzers: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Roslyn Analyzers: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\n// Add analyzers as NuGet packages or project references to enforce rules.\nConsole.WriteLine(\"Roslyn analyzers report diagnostics while you code.\");",
        "Roslyn analyzers report diagnostics while you code.",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

    add(1044,
        "Formatting with dotnet format",
        "در این درس «Formatting with dotnet format» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Formatting with dotnet format: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Formatting with dotnet format: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "dotnet format --verify-no-changes",
        "Formatted code check completed with no changes needed.",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "bash");

    add(1045,
        "Code Quality Best Practices",
        "در این درس «Code Quality Best Practices» را بررسی می‌کنیم؛ تست و ابزارهای تحلیل کیفیت کد قابل اعتماد و قابل نگهداری می‌سازند.",
        ["Code Quality Best Practices: xUnit، NUnit و MSTest چارچوب‌های تست رایج .NET هستند.", "Code Quality Best Practices: Debugger، logging، analyzers و code coverage کیفیت را می‌سنجند.", "کاربرد عملی: هر باگ را با یک تست regression پوشش دهید."],
        "using System;\n\nConsole.WriteLine(\"Small methods, clear names, tests, and analyzers improve quality.\");",
        "Small methods, clear names, tests, and analyzers improve quality.",
        "تست‌ها را مستقل، سریع و قابل تکرار نگه دارید.",
        "csharp");

})();
