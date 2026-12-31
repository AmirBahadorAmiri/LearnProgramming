(function () {
    const add = csharpGroup("38. .NET Platform and Runtime Fundamentals");

    add(845,
        "Introduction to .NET",
        "در این درس «Introduction to .NET» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Introduction to .NET: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Introduction to .NET: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "using System;\n\nConsole.WriteLine(\"C# compiles to IL and the CLR executes it with JIT.\");",
        "C# compiles to IL and the CLR executes it with JIT.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(846,
        ".NET Runtime",
        "در این درس «.NET Runtime» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        [".NET Runtime: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", ".NET Runtime: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: .NET Runtime\nusing System;\n\nConsole.WriteLine(\"C# compiles to IL and the CLR executes it with JIT.\");",
        "C# compiles to IL and the CLR executes it with JIT.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(847,
        "Common Language Runtime (CLR)",
        "در این درس «Common Language Runtime (CLR)» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Common Language Runtime (CLR): CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Common Language Runtime (CLR): Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Common Language Runtime (CLR)\nusing System;\n\nConsole.WriteLine(\"C# compiles to IL and the CLR executes it with JIT.\");",
        "C# compiles to IL and the CLR executes it with JIT.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(848,
        "Common Type System (CTS)",
        "در این درس «Common Type System (CTS)» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Common Type System (CTS): CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Common Type System (CTS): Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Common Type System (CTS)\nusing System;\n\nConsole.WriteLine(\"C# compiles to IL and the CLR executes it with JIT.\");",
        "C# compiles to IL and the CLR executes it with JIT.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(849,
        "Common Language Specification (CLS)",
        "در این درس «Common Language Specification (CLS)» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Common Language Specification (CLS): CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Common Language Specification (CLS): Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Common Language Specification (CLS)\nusing System;\n\nConsole.WriteLine(\"C# compiles to IL and the CLR executes it with JIT.\");",
        "C# compiles to IL and the CLR executes it with JIT.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(850,
        "Intermediate Language (IL)",
        "در این درس «Intermediate Language (IL)» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Intermediate Language (IL): CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Intermediate Language (IL): Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Intermediate Language (IL)\nusing System;\n\nConsole.WriteLine(\"C# compiles to IL and the CLR executes it with JIT.\");",
        "C# compiles to IL and the CLR executes it with JIT.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(851,
        "Common Intermediate Language (CIL)",
        "در این درس «Common Intermediate Language (CIL)» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Common Intermediate Language (CIL): CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Common Intermediate Language (CIL): Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Common Intermediate Language (CIL)\nusing System;\n\nConsole.WriteLine(\"C# compiles to IL and the CLR executes it with JIT.\");",
        "C# compiles to IL and the CLR executes it with JIT.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(852,
        "Just-In-Time Compilation",
        "در این درس «Just-In-Time Compilation» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Just-In-Time Compilation: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Just-In-Time Compilation: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "using System;\n\nConsole.WriteLine(\"JIT compiles IL at runtime; Native AOT compiles ahead of time.\");",
        "JIT compiles IL at runtime; Native AOT compiles ahead of time.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(853,
        "Ahead-of-Time Compilation",
        "در این درس «Ahead-of-Time Compilation» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Ahead-of-Time Compilation: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Ahead-of-Time Compilation: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Ahead-of-Time Compilation\nusing System;\n\nConsole.WriteLine(\"JIT compiles IL at runtime; Native AOT compiles ahead of time.\");",
        "JIT compiles IL at runtime; Native AOT compiles ahead of time.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(854,
        "Native AOT",
        "در این درس «Native AOT» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Native AOT: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Native AOT: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Native AOT\nusing System;\n\nConsole.WriteLine(\"JIT compiles IL at runtime; Native AOT compiles ahead of time.\");",
        "JIT compiles IL at runtime; Native AOT compiles ahead of time.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(855,
        "Garbage Collection",
        "در این درس «Garbage Collection» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Garbage Collection: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Garbage Collection: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Garbage Collection\nusing System;\n\nConsole.WriteLine($\"Gen0 collections: {GC.CollectionCount(0) >= 0}\");",
        "Gen0 collections: True",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(856,
        "Base Class Library",
        "در این درس «Base Class Library» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Base Class Library: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Base Class Library: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "using System;\n\nConsole.WriteLine(\"The .NET SDK includes the runtime, CLI, templates, and build tools.\");",
        "The .NET SDK includes the runtime, CLI, templates, and build tools.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(857,
        "Framework Class Library",
        "در این درس «Framework Class Library» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Framework Class Library: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Framework Class Library: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Framework Class Library\nusing System;\n\nConsole.WriteLine(\"The .NET SDK includes the runtime, CLI, templates, and build tools.\");",
        "The .NET SDK includes the runtime, CLI, templates, and build tools.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(858,
        ".NET SDK",
        "در این درس «.NET SDK» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        [".NET SDK: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", ".NET SDK: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: .NET SDK\nusing System;\n\nConsole.WriteLine(\"The .NET SDK includes the runtime, CLI, templates, and build tools.\");",
        "The .NET SDK includes the runtime, CLI, templates, and build tools.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(859,
        ".NET Runtime vs SDK",
        "در این درس «.NET Runtime vs SDK» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        [".NET Runtime vs SDK: CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", ".NET Runtime vs SDK: Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: .NET Runtime vs SDK\nusing System;\n\nConsole.WriteLine(\"The .NET SDK includes the runtime, CLI, templates, and build tools.\");",
        "The .NET SDK includes the runtime, CLI, templates, and build tools.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

    add(860,
        "Target Framework Moniker (TFM)",
        "در این درس «Target Framework Moniker (TFM)» را بررسی می‌کنیم؛ .NET پلتفرم یکپارچه با runtime، کتابخانه و SDK است.",
        ["Target Framework Moniker (TFM): CLR کد IL را JIT یا AOT اجرا می‌کند و CTS/CLS یکپارچگی نوع‌ها را تأمین می‌کند.", "Target Framework Moniker (TFM): Base Class Library و SDK ابزارهای لازم را فراهم می‌کنند.", "کاربرد عملی: Target Framework Moniker نسخهٔ هدف را مشخص می‌کند."],
        "// Focus: Target Framework Moniker (TFM)\nusing System;\n\nConsole.WriteLine(\"The .NET SDK includes the runtime, CLI, templates, and build tools.\");",
        "The .NET SDK includes the runtime, CLI, templates, and build tools.",
        "برای برنامه‌های کوچک و استارتاپی Native AOT را ارزیابی کنید.",
        "csharp");

})();
