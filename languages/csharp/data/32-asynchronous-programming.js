(function () {
    const add = csharpGroup("32. Asynchronous Programming");

    add(699,
        "Introduction to Asynchronous Programming",
        "در این درس «Introduction to Asynchronous Programming» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Introduction to Asynchronous Programming: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Introduction to Asynchronous Programming: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(1);\nConsole.WriteLine(\"await keeps the app responsive\");",
        "await keeps the app responsive",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(700,
        "Synchronous vs Asynchronous Code",
        "در این درس «Synchronous vs Asynchronous Code» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Synchronous vs Asynchronous Code: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Synchronous vs Asynchronous Code: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(1);\nConsole.WriteLine(\"async work finished\");",
        "async work finished",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(701,
        "async Keyword",
        "در این درس «async Keyword» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["async Keyword: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "async Keyword: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nasync Task<string> Load() { await Task.Yield(); return \"loaded\"; }\nConsole.WriteLine(await Load());",
        "loaded",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(702,
        "await Keyword",
        "در این درس «await Keyword» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["await Keyword: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "await Keyword: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nint value = await Task.FromResult(42);\nConsole.WriteLine(value);",
        "42",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(703,
        "Task",
        "در این درس «Task» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Task: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Task: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nTask task = Task.CompletedTask;\nConsole.WriteLine(task.IsCompleted);",
        "True",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(704,
        "Task<T>",
        "در این درس «Task<T>» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Task<T>: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Task<T>: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nTask<int> task = Task.FromResult(7);\nConsole.WriteLine(await task);",
        "7",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(705,
        "ValueTask",
        "در این درس «ValueTask» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["ValueTask: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "ValueTask: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nValueTask<int> value = new ValueTask<int>(5);\nConsole.WriteLine(await value);",
        "5",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(706,
        "Task-Based Asynchronous Pattern",
        "در این درس «Task-Based Asynchronous Pattern» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Task-Based Asynchronous Pattern: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Task-Based Asynchronous Pattern: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nasync Task<int> GetValueAsync() { await Task.Delay(1); return 10; }\nConsole.WriteLine(await GetValueAsync());",
        "10",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(707,
        "Async Methods",
        "در این درس «Async Methods» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Async Methods: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Async Methods: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "// Focus: Async Methods\nusing System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(1);\nConsole.WriteLine(\"async method completed\");",
        "async method completed",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(708,
        "Async Return Types",
        "در این درس «Async Return Types» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Async Return Types: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Async Return Types: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nasync Task RunAsync() { await Task.Delay(1); Console.WriteLine(\"done\"); }\nawait RunAsync();",
        "done",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(709,
        "Async Main",
        "در این درس «Async Main» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Async Main: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Async Main: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nConsole.WriteLine(\"Top-level statements support await directly.\");\nawait Task.Delay(1);",
        "Top-level statements support await directly.",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(710,
        "Await Expressions",
        "در این درس «Await Expressions» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Await Expressions: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Await Expressions: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Linq;\nusing System.Threading.Tasks;\n\nvar results = await Task.WhenAll(Task.FromResult(1), Task.FromResult(2));\nConsole.WriteLine(results.Sum());",
        "3",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(711,
        "Multiple Asynchronous Operations",
        "در این درس «Multiple Asynchronous Operations» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Multiple Asynchronous Operations: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Multiple Asynchronous Operations: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "// Focus: Multiple Asynchronous Operations\nusing System;\nusing System.Linq;\nusing System.Threading.Tasks;\n\nvar results = await Task.WhenAll(Task.FromResult(1), Task.FromResult(2));\nConsole.WriteLine(results.Sum());",
        "3",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(712,
        "Task.WhenAll()",
        "در این درس «Task.WhenAll()» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Task.WhenAll(): async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Task.WhenAll(): CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nvar all = await Task.WhenAll(Task.FromResult(2), Task.FromResult(3));\nConsole.WriteLine(string.Join(\",\", all));",
        "2,3",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(713,
        "Task.WhenAny()",
        "در این درس «Task.WhenAny()» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Task.WhenAny(): async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Task.WhenAny(): CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nTask<int> first = Task.FromResult(1);\nTask<int> second = Task.Delay(50).ContinueWith(_ => 2);\nvar winner = await Task.WhenAny(first, second);\nConsole.WriteLine(await winner);",
        "1",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(714,
        "Task.Run()",
        "در این درس «Task.Run()» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Task.Run(): async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Task.Run(): CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nint value = await Task.Run(() => 6 * 7);\nConsole.WriteLine(value);",
        "42",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(715,
        "Task.Delay()",
        "در این درس «Task.Delay()» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Task.Delay(): async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Task.Delay(): CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(10);\nConsole.WriteLine(\"delay complete\");",
        "delay complete",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(716,
        "CancellationToken",
        "در این درس «CancellationToken» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["CancellationToken: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "CancellationToken: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading;\n\nusing var cts = new CancellationTokenSource();\nConsole.WriteLine(cts.Token.CanBeCanceled);",
        "True",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(717,
        "CancellationTokenSource",
        "در این درس «CancellationTokenSource» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["CancellationTokenSource: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "CancellationTokenSource: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading;\n\nusing var cts = new CancellationTokenSource();\ncts.Cancel();\nConsole.WriteLine(cts.IsCancellationRequested);",
        "True",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(718,
        "Cooperative Cancellation",
        "در این درس «Cooperative Cancellation» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Cooperative Cancellation: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Cooperative Cancellation: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading;\n\nusing var cts = new CancellationTokenSource();\ncts.Cancel();\nConsole.WriteLine(cts.Token.IsCancellationRequested ? \"cancelled\" : \"running\");",
        "cancelled",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(719,
        "Async Exception Handling",
        "در این درس «Async Exception Handling» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Async Exception Handling: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Async Exception Handling: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "// Focus: Async Exception Handling\nusing System;\nusing System.Threading.Tasks;\n\nasync Task Work() { await Task.Delay(1); throw new InvalidOperationException(\"async\"); }\ntry { await Work(); } catch (InvalidOperationException ex) { Console.WriteLine(ex.Message); }",
        "async",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(720,
        "Async Streams",
        "در این درس «Async Streams» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Async Streams: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Async Streams: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Threading.Tasks;\n\nstatic async IAsyncEnumerable<int> Numbers() { yield return 1; await Task.Yield(); yield return 2; }\nawait foreach (int n in Numbers()) Console.Write(n);",
        "12",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(721,
        "IAsyncEnumerable<T>",
        "در این درس «IAsyncEnumerable<T>» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["IAsyncEnumerable<T>: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "IAsyncEnumerable<T>: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "// Focus: IAsyncEnumerable<T>\nusing System;\nusing System.Collections.Generic;\nusing System.Threading.Tasks;\n\nstatic async IAsyncEnumerable<int> Numbers() { yield return 1; await Task.Yield(); yield return 2; }\nawait foreach (int n in Numbers()) Console.Write(n);",
        "12",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(722,
        "await foreach",
        "در این درس «await foreach» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["await foreach: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "await foreach: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "// Focus: await foreach\nusing System;\nusing System.Collections.Generic;\nusing System.Threading.Tasks;\n\nstatic async IAsyncEnumerable<int> Numbers() { yield return 1; await Task.Yield(); yield return 2; }\nawait foreach (int n in Numbers()) Console.Write(n);",
        "12",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(723,
        "ConfigureAwait()",
        "در این درس «ConfigureAwait()» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["ConfigureAwait(): async/await روی Task، Task<T> و ValueTask کار می‌کند.", "ConfigureAwait(): CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(1).ConfigureAwait(false);\nConsole.WriteLine(\"configured\");",
        "configured",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(724,
        "Synchronization Context",
        "در این درس «Synchronization Context» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Synchronization Context: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Synchronization Context: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "using System;\nusing System.Threading;\n\nConsole.WriteLine(SynchronizationContext.Current is null ? \"no context\" : \"context present\");",
        "no context",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

    add(725,
        "Async Best Practices",
        "در این درس «Async Best Practices» را بررسی می‌کنیم؛ برنامه‌نویسی async کارهای I/O را بدون قفل کردن thread مدیریت می‌کند.",
        ["Async Best Practices: async/await روی Task، Task<T> و ValueTask کار می‌کند.", "Async Best Practices: CancellationToken لغو همکارانه و WhenAll/WhenAny اجرای موازی را ممکن می‌سازد.", "کاربرد عملی: از async streams برای جریان دادهٔ تدریجی استفاده کنید."],
        "// Focus: Async Best Practices\nusing System;\nusing System.Threading.Tasks;\n\nawait Task.Delay(1);\nConsole.WriteLine(\"await keeps the app responsive\");",
        "await keeps the app responsive",
        "در کتابخانه‌ها از ConfigureAwait(false) استفاده کنید.",
        "csharp");

})();
