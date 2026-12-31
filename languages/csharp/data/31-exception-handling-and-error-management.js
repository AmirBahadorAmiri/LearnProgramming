(function () {
    const add = csharpGroup("31. Exception Handling and Error Management");

    add(679,
        "Introduction to Exceptions",
        "در این درس «Introduction to Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Introduction to Exceptions: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Introduction to Exceptions: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\nint result = 10 / 2;\nConsole.WriteLine($\"safe result: {result}\");",
        "safe result: 5",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(680,
        "Compile-Time Errors",
        "در این درس «Compile-Time Errors» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Compile-Time Errors: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Compile-Time Errors: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "// Focus: Compile-Time Errors\nusing System;\n\nint result = 10 / 2;\nConsole.WriteLine($\"safe result: {result}\");",
        "safe result: 5",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(681,
        "Runtime Errors",
        "در این درس «Runtime Errors» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Runtime Errors: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Runtime Errors: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "// Focus: Runtime Errors\nusing System;\n\nint result = 10 / 2;\nConsole.WriteLine($\"safe result: {result}\");",
        "safe result: 5",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(682,
        "Logical Errors",
        "در این درس «Logical Errors» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Logical Errors: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Logical Errors: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "// Focus: Logical Errors\nusing System;\n\nint result = 10 / 2;\nConsole.WriteLine($\"safe result: {result}\");",
        "safe result: 5",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(683,
        "Exception Types",
        "در این درس «Exception Types» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Exception Types: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Exception Types: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\nobject error = new FormatException();\nConsole.WriteLine(error is Exception);",
        "True",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(684,
        "System.Exception",
        "در این درس «System.Exception» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["System.Exception: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "System.Exception: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\nException ex = new InvalidOperationException(\"message\");\nConsole.WriteLine(ex.Message);",
        "message",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(685,
        "try Block",
        "در این درس «try Block» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["try Block: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "try Block: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { int.Parse(\"abc\"); }\ncatch (FormatException) { Console.WriteLine(\"invalid number\"); }",
        "invalid number",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(686,
        "catch Block",
        "در این درس «catch Block» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["catch Block: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "catch Block: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "// Focus: catch Block\nusing System;\n\ntry { int.Parse(\"abc\"); }\ncatch (FormatException) { Console.WriteLine(\"invalid number\"); }",
        "invalid number",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(687,
        "finally Block",
        "در این درس «finally Block» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["finally Block: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "finally Block: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { Console.WriteLine(\"work\"); }\nfinally { Console.WriteLine(\"cleanup\"); }",
        "work\ncleanup",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(688,
        "throw Statement",
        "در این درس «throw Statement» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["throw Statement: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "throw Statement: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\nvoid Validate(int age) { if (age < 0) throw new ArgumentOutOfRangeException(nameof(age)); }\ntry { Validate(-1); } catch (ArgumentOutOfRangeException) { Console.WriteLine(\"caught\"); }",
        "caught",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(689,
        "Rethrowing Exceptions",
        "در این درس «Rethrowing Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Rethrowing Exceptions: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Rethrowing Exceptions: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { try { throw new InvalidOperationException(\"boom\"); } catch { throw; } } catch (InvalidOperationException ex) { Console.WriteLine(ex.Message); }",
        "boom",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(690,
        "Exception Filters",
        "در این درس «Exception Filters» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Exception Filters: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Exception Filters: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { throw new InvalidOperationException(\"code 42\"); } catch (InvalidOperationException ex) when (ex.Message.Contains(\"42\")) { Console.WriteLine(\"filtered\"); }",
        "filtered",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(691,
        "Multiple catch Blocks",
        "در این درس «Multiple catch Blocks» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Multiple catch Blocks: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Multiple catch Blocks: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { int.Parse(\"x\"); }\ncatch (FormatException) { Console.WriteLine(\"format\"); }\ncatch (Exception) { Console.WriteLine(\"other\"); }",
        "format",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(692,
        "Custom Exceptions",
        "در این درس «Custom Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Custom Exceptions: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Custom Exceptions: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { throw new PaymentException(\"declined\"); } catch (PaymentException ex) { Console.WriteLine(ex.Message); }\nclass PaymentException : Exception { public PaymentException(string message) : base(message) { } }",
        "declined",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(693,
        "Inner Exceptions",
        "در این درس «Inner Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Inner Exceptions: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Inner Exceptions: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { throw new InvalidOperationException(\"outer\", new ArgumentException(\"inner\")); } catch (Exception ex) { Console.WriteLine(ex.InnerException!.Message); }",
        "inner",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(694,
        "AggregateException",
        "در این درس «AggregateException» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["AggregateException: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "AggregateException: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\nvar ex = new AggregateException(new InvalidOperationException(\"a\"), new ArgumentException(\"b\"));\nConsole.WriteLine(ex.InnerExceptions.Count);",
        "2",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(695,
        "Exception Handling in Async Code",
        "در این درس «Exception Handling in Async Code» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Exception Handling in Async Code: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Exception Handling in Async Code: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nasync Task Work() { await Task.Delay(1); throw new InvalidOperationException(\"async\"); }\ntry { await Work(); } catch (InvalidOperationException ex) { Console.WriteLine(ex.Message); }",
        "async",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(696,
        "Global Exception Handling",
        "در این درس «Global Exception Handling» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Global Exception Handling: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Global Exception Handling: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\nConsole.WriteLine(\"Use AppDomain.UnhandledException and middleware for global handling.\");",
        "Use AppDomain.UnhandledException and middleware for global handling.",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(697,
        "Logging Exceptions",
        "در این درس «Logging Exceptions» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Logging Exceptions: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Logging Exceptions: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "using System;\n\ntry { throw new Exception(\"failure\"); } catch (Exception ex) { Console.WriteLine($\"logged: {ex.Message}\"); }",
        "logged: failure",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

    add(698,
        "Error Handling Best Practices",
        "در این درس «Error Handling Best Practices» را بررسی می‌کنیم؛ استثناها خطاهای غیرمنتظره را مدیریت و جریان عادی برنامه را حفظ می‌کنند.",
        ["Error Handling Best Practices: try/catch/finally و using پاک‌سازی منابع را تضمین می‌کنند.", "Error Handling Best Practices: throw، rethrow، فیلترها و استثناهای سفارشی کنترل دقیق می‌دهند.", "کاربرد عملی: فقط خطاهای قابل بازیابی را catch کنید."],
        "// Focus: Error Handling Best Practices\nusing System;\n\nint result = 10 / 2;\nConsole.WriteLine($\"safe result: {result}\");",
        "safe result: 5",
        "پیام استثنا را بدون افشای جزئیات حساس ثبت کنید.",
        "csharp");

})();
