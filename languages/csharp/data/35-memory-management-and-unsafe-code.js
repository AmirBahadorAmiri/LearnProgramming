(function () {
    const add = csharpGroup("35. Memory Management and Unsafe Code");

    add(774,
        "Memory Management in .NET",
        "در این درس «Memory Management in .NET» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Memory Management in .NET: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Memory Management in .NET: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nobject value = new object();\nConsole.WriteLine(GC.GetTotalMemory(false) > 0);",
        "True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(775,
        "Managed Memory",
        "در این درس «Managed Memory» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Managed Memory: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Managed Memory: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "// Focus: Managed Memory\nusing System;\n\nobject value = new object();\nConsole.WriteLine(GC.GetTotalMemory(false) > 0);",
        "True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(776,
        "Garbage Collection",
        "در این درس «Garbage Collection» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Garbage Collection: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Garbage Collection: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nConsole.WriteLine($\"Gen0 collections: {GC.CollectionCount(0) >= 0}\");",
        "Gen0 collections: True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(777,
        "Generations in Garbage Collection",
        "در این درس «Generations in Garbage Collection» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Generations in Garbage Collection: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Generations in Garbage Collection: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "// Focus: Generations in Garbage Collection\nusing System;\n\nConsole.WriteLine($\"Gen0 collections: {GC.CollectionCount(0) >= 0}\");",
        "Gen0 collections: True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(778,
        "Garbage Collector",
        "در این درس «Garbage Collector» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Garbage Collector: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Garbage Collector: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "// Focus: Garbage Collector\nusing System;\n\nConsole.WriteLine($\"Gen0 collections: {GC.CollectionCount(0) >= 0}\");",
        "Gen0 collections: True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(779,
        "GC Class",
        "در این درس «GC Class» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["GC Class: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "GC Class: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nint before = GC.MaxGeneration;\nConsole.WriteLine($\"max generation >= 0: {before >= 0}\");",
        "max generation >= 0: True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(780,
        "Finalization",
        "در این درس «Finalization» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Finalization: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Finalization: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nvar obj = new Finalizable();\nConsole.WriteLine(\"finalizer scheduled\");\nclass Finalizable { ~Finalizable() { } }",
        "finalizer scheduled",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(781,
        "IDisposable",
        "در این درس «IDisposable» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["IDisposable: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "IDisposable: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nusing (var resource = new Resource()) { Console.WriteLine(\"using\"); }\nclass Resource : IDisposable { public void Dispose() { } }",
        "using",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(782,
        "Dispose Pattern",
        "در این درس «Dispose Pattern» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Dispose Pattern: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Dispose Pattern: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nvar holder = new Holder(); holder.Dispose();\nConsole.WriteLine(\"disposed\");\nclass Holder : IDisposable { public void Dispose() { } }",
        "disposed",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(783,
        "using Statement",
        "در این درس «using Statement» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["using Statement: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "using Statement: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing (var stream = new MemoryStream()) { stream.WriteByte(1); Console.WriteLine(stream.Length); }",
        "1",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(784,
        "using Declaration",
        "در این درس «using Declaration» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["using Declaration: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "using Declaration: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\nusing System.IO;\n\nusing var stream = new MemoryStream();\nstream.WriteByte(7);\nConsole.WriteLine(stream.Length);",
        "1",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(785,
        "IAsyncDisposable",
        "در این درس «IAsyncDisposable» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["IAsyncDisposable: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "IAsyncDisposable: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nvar resource = new AsyncResource();\nawait resource.DisposeAsync();\nConsole.WriteLine(\"async disposed\");\nclass AsyncResource : IAsyncDisposable { public ValueTask DisposeAsync() => ValueTask.CompletedTask; }",
        "async disposed",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(786,
        "await using",
        "در این درس «await using» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["await using: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "await using: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nawait using var resource = new AsyncResource();\nConsole.WriteLine(\"await using ready\");\nclass AsyncResource : IAsyncDisposable { public ValueTask DisposeAsync() => ValueTask.CompletedTask; }",
        "await using ready",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(787,
        "Memory Leaks in Managed Code",
        "در این درس «Memory Leaks in Managed Code» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Memory Leaks in Managed Code: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Memory Leaks in Managed Code: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"Event subscriptions can keep objects alive until unsubscribed.\");",
        "Event subscriptions can keep objects alive until unsubscribed.",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(788,
        "WeakReference",
        "در این درس «WeakReference» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["WeakReference: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "WeakReference: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nvar obj = new object();\nvar weak = new WeakReference<object>(obj);\nConsole.WriteLine(weak.TryGetTarget(out _));",
        "True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(789,
        "Span<T>",
        "در این درس «Span<T>» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Span<T>: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Span<T>: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nSpan<int> span = stackalloc int[] { 1, 2, 3 };\nConsole.WriteLine(span[1]);",
        "2",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(790,
        "ReadOnlySpan<T>",
        "در این درس «ReadOnlySpan<T>» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["ReadOnlySpan<T>: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "ReadOnlySpan<T>: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nReadOnlySpan<char> text = \"hello\";\nConsole.WriteLine(text.Length);",
        "5",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(791,
        "Memory<T>",
        "در این درس «Memory<T>» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Memory<T>: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Memory<T>: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nMemory<byte> memory = new byte[4];\nConsole.WriteLine(memory.Length);",
        "4",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(792,
        "ReadOnlyMemory<T>",
        "در این درس «ReadOnlyMemory<T>» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["ReadOnlyMemory<T>: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "ReadOnlyMemory<T>: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nReadOnlyMemory<char> memory = \"C#\".AsMemory();\nConsole.WriteLine(memory.Length);",
        "2",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(793,
        "ArrayPool<T>",
        "در این درس «ArrayPool<T>» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["ArrayPool<T>: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "ArrayPool<T>: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nvar pool = System.Buffers.ArrayPool<int>.Shared;\nint[] buffer = pool.Rent(4);\nConsole.WriteLine(buffer.Length >= 4);\npool.Return(buffer);",
        "True",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(794,
        "Unsafe Code",
        "در این درس «Unsafe Code» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Unsafe Code: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Unsafe Code: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nunsafe { int value = 42; int* ptr = &value; Console.WriteLine(*ptr); }",
        "42",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(795,
        "unsafe Keyword",
        "در این درس «unsafe Keyword» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["unsafe Keyword: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "unsafe Keyword: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "// Focus: unsafe Keyword\nusing System;\n\nunsafe { int value = 42; int* ptr = &value; Console.WriteLine(*ptr); }",
        "42",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(796,
        "Pointer Types",
        "در این درس «Pointer Types» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Pointer Types: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Pointer Types: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nunsafe { int value = 5; int* p = &value; Console.WriteLine(*p); }",
        "5",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(797,
        "Pointer Arithmetic",
        "در این درس «Pointer Arithmetic» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Pointer Arithmetic: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Pointer Arithmetic: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nunsafe { int[] values = { 10, 20 }; fixed (int* p = values) Console.WriteLine(*(p + 1)); }",
        "20",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(798,
        "fixed Statement",
        "در این درس «fixed Statement» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["fixed Statement: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "fixed Statement: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nunsafe { int[] values = { 7 }; fixed (int* p = values) Console.WriteLine(*p); }",
        "7",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(799,
        "stackalloc",
        "در این درس «stackalloc» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["stackalloc: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "stackalloc: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nSpan<int> values = stackalloc int[3];\nvalues[0] = 5;\nConsole.WriteLine(values[0]);",
        "5",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(800,
        "ref struct",
        "در این درس «ref struct» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["ref struct: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "ref struct: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nvar cursor = new Cursor(3);\nConsole.WriteLine(cursor.Position);\nref struct Cursor { public int Position { get; } public Cursor(int p) => Position = p; }",
        "3",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

    add(801,
        "Memory Safety Features in C# 15",
        "در این درس «Memory Safety Features in C# 15» را بررسی می‌کنیم؛ مدیریت حافظه در .NET عمدتاً خودکار است اما کنترل دقیق نیز ممکن است.",
        ["Memory Safety Features in C# 15: GC اشیاء managed را جمع‌آوری می‌کند و IDisposable منابع غیرمدیریت‌شده را آزاد می‌کند.", "Memory Safety Features in C# 15: Span، Memory و ArrayPool تخصیص حافظه را کاهش می‌دهند.", "کاربرد عملی: برای منابع محدود از using و Dispose صحیح استفاده کنید."],
        "using System;\n\nConsole.WriteLine(\"C# 15 continues to strengthen span and ref safety diagnostics.\");",
        "C# 15 continues to strengthen span and ref safety diagnostics.",
        "کد unsafe را فقط با دلیل روشن و بررسی دقیق بنویسید.",
        "csharp");

})();
