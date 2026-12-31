(function () {
    const add = csharpGroup("33. Iterators, Yield and Parallel Programming");

    add(726,
        "Iterators",
        "در این درس «Iterators» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Iterators: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Iterators: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nforeach (int n in Numbers()) Console.Write(n);\nIEnumerable<int> Numbers() { yield return 1; yield return 2; }",
        "12",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(727,
        "IEnumerable<T>",
        "در این درس «IEnumerable<T>» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["IEnumerable<T>: yield return و yield break پیمایشگر سفارشی می‌سازند.", "IEnumerable<T>: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nIEnumerable<string> names = new[] { \"a\", \"b\" };\nforeach (string n in names) Console.Write(n);",
        "ab",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(728,
        "IEnumerator<T>",
        "در این درس «IEnumerator<T>» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["IEnumerator<T>: yield return و yield break پیمایشگر سفارشی می‌سازند.", "IEnumerator<T>: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar enumerator = new List<int> { 1, 2 }.GetEnumerator();\nwhile (enumerator.MoveNext()) Console.Write(enumerator.Current);",
        "12",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(729,
        "GetEnumerator()",
        "در این درس «GetEnumerator()» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["GetEnumerator(): yield return و yield break پیمایشگر سفارشی می‌سازند.", "GetEnumerator(): PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar list = new List<int> { 3, 4 };\nvar e = list.GetEnumerator();\ne.MoveNext();\nConsole.WriteLine(e.Current);",
        "3",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(730,
        "MoveNext()",
        "در این درس «MoveNext()» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["MoveNext(): yield return و yield break پیمایشگر سفارشی می‌سازند.", "MoveNext(): PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar e = new[] { 5 }.GetEnumerator();\nConsole.WriteLine(e.MoveNext());",
        "True",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(731,
        "Current",
        "در این درس «Current» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Current: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Current: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar e = new[] { 8 }.GetEnumerator();\ne.MoveNext();\nConsole.WriteLine(e.Current);",
        "8",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(732,
        "yield return",
        "در این درس «yield return» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["yield return: yield return و yield break پیمایشگر سفارشی می‌سازند.", "yield return: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nforeach (int n in Even()) Console.Write(n);\nIEnumerable<int> Even() { yield return 2; yield return 4; }",
        "24",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(733,
        "yield break",
        "در این درس «yield break» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["yield break: yield return و yield break پیمایشگر سفارشی می‌سازند.", "yield break: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nforeach (int n in TakeTwo()) Console.Write(n);\nIEnumerable<int> TakeTwo() { yield return 1; yield return 2; yield break; }",
        "12",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(734,
        "Iterator Methods",
        "در این درس «Iterator Methods» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Iterator Methods: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Iterator Methods: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "// Focus: Iterator Methods\nusing System;\nusing System.Collections.Generic;\n\nforeach (int n in Numbers()) Console.Write(n);\nIEnumerable<int> Numbers() { yield return 1; yield return 2; }",
        "12",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(735,
        "Lazy Evaluation",
        "در این درس «Lazy Evaluation» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Lazy Evaluation: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Lazy Evaluation: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\n\nIEnumerable<int> Lazy() { Console.Write(\"eval \"); yield return 1; }\nvar seq = Lazy();\nConsole.WriteLine(\"created\");\nforeach (int n in seq) Console.Write(n);",
        "created\neval 1",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(736,
        "Custom Iterators",
        "در این درس «Custom Iterators» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Custom Iterators: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Custom Iterators: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "// Focus: Custom Iterators\nusing System;\nusing System.Collections.Generic;\n\nforeach (int n in Numbers()) Console.Write(n);\nIEnumerable<int> Numbers() { yield return 1; yield return 2; }",
        "12",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(737,
        "Async Iterators",
        "در این درس «Async Iterators» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Async Iterators: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Async Iterators: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Threading.Tasks;\n\nstatic async IAsyncEnumerable<int> Values() { yield return 1; await Task.Yield(); yield return 2; }\nawait foreach (int n in Values()) Console.Write(n);",
        "12",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(738,
        "Parallel Programming",
        "در این درس «Parallel Programming» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Parallel Programming: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Parallel Programming: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nParallel.For(0, 4, i => { });\nConsole.WriteLine(\"parallel loop completed\");",
        "parallel loop completed",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(739,
        "Parallel Class",
        "در این درس «Parallel Class» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Parallel Class: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Parallel Class: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "// Focus: Parallel Class\nusing System;\nusing System.Threading.Tasks;\n\nParallel.For(0, 4, i => { });\nConsole.WriteLine(\"parallel loop completed\");",
        "parallel loop completed",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(740,
        "Parallel.For()",
        "در این درس «Parallel.For()» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Parallel.For(): yield return و yield break پیمایشگر سفارشی می‌سازند.", "Parallel.For(): PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nint total = 0;\nParallel.For(0, 5, i => { Interlocked.Add(ref total, i); });\nConsole.WriteLine(total);",
        "10",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(741,
        "Parallel.ForEach()",
        "در این درس «Parallel.ForEach()» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Parallel.ForEach(): yield return و yield break پیمایشگر سفارشی می‌سازند.", "Parallel.ForEach(): PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nint count = 0;\nParallel.ForEach(new[] { 1, 2, 3 }, item => { Interlocked.Increment(ref count); });\nConsole.WriteLine(count);",
        "3",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(742,
        "Parallel LINQ (PLINQ)",
        "در این درس «Parallel LINQ (PLINQ)» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Parallel LINQ (PLINQ): yield return و yield break پیمایشگر سفارشی می‌سازند.", "Parallel LINQ (PLINQ): PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar result = new[] { 1, 2, 3, 4 }.AsParallel().Where(n => n % 2 == 0).ToList();\nresult.Sort();\nConsole.WriteLine(string.Join(\",\", result));",
        "2,4",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(743,
        "Thread Class",
        "در این درس «Thread Class» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Thread Class: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Thread Class: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Threading;\n\nvar thread = new Thread(() => Console.WriteLine(\"worker\"));\nthread.Start();\nthread.Join();",
        "worker",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(744,
        "ThreadPool",
        "در این درس «ThreadPool» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["ThreadPool: yield return و yield break پیمایشگر سفارشی می‌سازند.", "ThreadPool: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Threading;\nusing System.Threading.Tasks;\n\nThreadPool.QueueUserWorkItem(_ => Console.WriteLine(\"pooled\"));\nawait Task.Delay(20);",
        "pooled",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(745,
        "Task Parallel Library",
        "در این درس «Task Parallel Library» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Task Parallel Library: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Task Parallel Library: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\nusing System.Threading.Tasks;\n\nvar task = Task.Run(() => 21 * 2);\nConsole.WriteLine(await task);",
        "42",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

    add(746,
        "Synchronization Primitives",
        "در این درس «Synchronization Primitives» را بررسی می‌کنیم؛ iteratorها تولید داده‌های تنبل و موازی‌سازی کارها را ممکن می‌کنند.",
        ["Synchronization Primitives: yield return و yield break پیمایشگر سفارشی می‌سازند.", "Synchronization Primitives: PLINQ، Parallel و ThreadPool اجرای موازی را ساده می‌کنند.", "کاربرد عملی: هنگام موازی‌سازی، دسترسی همزمان به دادهٔ مشترک را همگام کنید."],
        "using System;\n\nobject gate = new object();\nint value = 0;\nlock (gate) { value++; }\nConsole.WriteLine(value);",
        "1",
        "برای جریان‌های I/O از async iterator و برای CPU از Parallel استفاده کنید.",
        "csharp");

})();
