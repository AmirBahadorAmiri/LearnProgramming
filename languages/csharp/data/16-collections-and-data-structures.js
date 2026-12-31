(function () {
    const add = csharpGroup("16. Collections and Data Structures");

    add(323,
        "Introduction to Collections",
        "در این درس «Introduction to Collections» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Introduction to Collections: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Introduction to Collections: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar list = new List<int> { 1, 2, 3 };\nConsole.WriteLine($\"count={list.Count}\");",
        "count=3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(324,
        "Collection Interfaces",
        "در این درس «Collection Interfaces» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Collection Interfaces: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Collection Interfaces: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nIEnumerable<int> items = new List<int> { 1, 2, 3 };\nConsole.WriteLine(items.Count());",
        "3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(325,
        "IEnumerable",
        "در این درس «IEnumerable» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["IEnumerable: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "IEnumerable: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nIEnumerable<int> items = new[] { 1, 2, 3 };\nforeach (int x in items) Console.Write(x);",
        "123",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(326,
        "ICollection",
        "در این درس «ICollection» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["ICollection: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "ICollection: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nICollection<int> items = new List<int> { 1, 2 };\nConsole.WriteLine(items.Count);",
        "2",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(327,
        "IList",
        "در این درس «IList» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["IList: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "IList: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nIList<string> items = new List<string> { \"a\", \"b\" };\nConsole.WriteLine(items[1]);",
        "b",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(328,
        "IDictionary",
        "در این درس «IDictionary» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["IDictionary: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "IDictionary: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nIDictionary<string, int> map = new Dictionary<string, int> { [\"x\"] = 1 };\nConsole.WriteLine(map[\"x\"]);",
        "1",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(329,
        "Generic Collections",
        "در این درس «Generic Collections» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Generic Collections: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Generic Collections: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "// Focus: Generic Collections\nusing System;\nusing System.Collections.Generic;\n\nvar list = new List<int> { 1, 2, 3 };\nConsole.WriteLine($\"count={list.Count}\");",
        "count=3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(330,
        "Non-Generic Collections",
        "در این درس «Non-Generic Collections» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Non-Generic Collections: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Non-Generic Collections: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\n\nvar list = new System.Collections.ArrayList { 1, \"two\" };\nConsole.WriteLine(list.Count);",
        "2",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(331,
        "List<T>",
        "در این درس «List<T>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["List<T>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "List<T>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar items = new List<string> { \"a\", \"b\" };\nitems.Add(\"c\");\nConsole.WriteLine(string.Join(\",\", items));",
        "a,b,c",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(332,
        "Adding and Removing List Items",
        "در این درس «Adding and Removing List Items» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Adding and Removing List Items: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Adding and Removing List Items: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar items = new List<int> { 1, 2, 3 };\nitems.Add(4);\nitems.Remove(2);\nConsole.WriteLine(string.Join(\",\", items));",
        "1,3,4",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(333,
        "Searching and Sorting Lists",
        "در این درس «Searching and Sorting Lists» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Searching and Sorting Lists: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Searching and Sorting Lists: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar items = new List<int> { 3, 1, 2 };\nitems.Sort();\nConsole.WriteLine(string.Join(\",\", items));",
        "1,2,3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(334,
        "Dictionary<TKey, TValue>",
        "در این درس «Dictionary<TKey, TValue>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Dictionary<TKey, TValue>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Dictionary<TKey, TValue>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar ages = new Dictionary<string, int> { [\"Ali\"] = 20, [\"Sara\"] = 22 };\nConsole.WriteLine($\"{ages[\"Ali\"]} keys={ages.Count}\");",
        "20 keys=2",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(335,
        "Dictionary Keys and Values",
        "در این درس «Dictionary Keys and Values» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Dictionary Keys and Values: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Dictionary Keys and Values: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "// Focus: Dictionary Keys and Values\nusing System;\nusing System.Collections.Generic;\n\nvar ages = new Dictionary<string, int> { [\"Ali\"] = 20, [\"Sara\"] = 22 };\nConsole.WriteLine($\"{ages[\"Ali\"]} keys={ages.Count}\");",
        "20 keys=2",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(336,
        "HashSet<T>",
        "در این درس «HashSet<T>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["HashSet<T>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "HashSet<T>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar set = new HashSet<int> { 1, 2, 2, 3 };\nConsole.WriteLine(string.Join(\",\", set));",
        "1,2,3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(337,
        "SortedSet<T>",
        "در این درس «SortedSet<T>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["SortedSet<T>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "SortedSet<T>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar set = new SortedSet<int> { 3, 1, 2 };\nConsole.WriteLine(string.Join(\",\", set));",
        "1,2,3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(338,
        "Stack<T>",
        "در این درس «Stack<T>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Stack<T>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Stack<T>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar stack = new Stack<int>();\nstack.Push(1); stack.Push(2);\nConsole.WriteLine(stack.Pop());",
        "2",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(339,
        "Queue<T>",
        "در این درس «Queue<T>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Queue<T>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Queue<T>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar queue = new Queue<string>();\nqueue.Enqueue(\"first\"); queue.Enqueue(\"second\");\nConsole.WriteLine(queue.Dequeue());",
        "first",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(340,
        "LinkedList<T>",
        "در این درس «LinkedList<T>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["LinkedList<T>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "LinkedList<T>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar list = new LinkedList<int>();\nlist.AddLast(1); list.AddLast(2);\nConsole.WriteLine(list.First!.Value);",
        "1",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(341,
        "SortedList<TKey, TValue>",
        "در این درس «SortedList<TKey, TValue>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["SortedList<TKey, TValue>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "SortedList<TKey, TValue>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar map = new SortedList<string, int> { [\"b\"] = 2, [\"a\"] = 1 };\nConsole.WriteLine(string.Join(\",\", map.Keys));",
        "a,b",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(342,
        "Collection Initializers",
        "در این درس «Collection Initializers» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Collection Initializers: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Collection Initializers: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar values = new List<int> { 1, 2, 3 };\nConsole.WriteLine(string.Join(\",\", values));",
        "1,2,3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(343,
        "Collection Expressions",
        "در این درس «Collection Expressions» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Collection Expressions: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Collection Expressions: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "// Focus: Collection Expressions\nusing System;\nusing System.Collections.Generic;\n\nvar values = new List<int> { 1, 2, 3 };\nConsole.WriteLine(string.Join(\",\", values));",
        "1,2,3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(344,
        "Collection Expressions in C# 12",
        "در این درس «Collection Expressions in C# 12» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Collection Expressions in C# 12: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Collection Expressions in C# 12: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Linq;\n\nint[] values = [1, 2, 3];\nConsole.WriteLine(string.Join(\",\", values));",
        "1,2,3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(345,
        "Collection Expression Arguments in C# 15",
        "در این درس «Collection Expression Arguments in C# 15» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Collection Expression Arguments in C# 15: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Collection Expression Arguments in C# 15: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\n\n// C# 15 supports arguments in collection expressions for advanced construction scenarios.\nConsole.WriteLine(\"Collection expression arguments extend collection initialization.\");",
        "Collection expression arguments extend collection initialization.",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(346,
        "ReadOnlyCollection<T>",
        "در این درس «ReadOnlyCollection<T>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["ReadOnlyCollection<T>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "ReadOnlyCollection<T>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar list = new List<int> { 1, 2 };\nvar readOnly = new System.Collections.ObjectModel.ReadOnlyCollection<int>(list);\nConsole.WriteLine(readOnly.Count);",
        "2",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(347,
        "Immutable Collections",
        "در این درس «Immutable Collections» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Immutable Collections: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Immutable Collections: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\n\nConsole.WriteLine(\"Immutable collections return new instances on every change.\");",
        "Immutable collections return new instances on every change.",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(348,
        "Concurrent Collections",
        "در این درس «Concurrent Collections» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Concurrent Collections: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Concurrent Collections: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\n\nvar bag = new System.Collections.Concurrent.ConcurrentBag<int>();\nbag.Add(5);\nConsole.WriteLine(bag.Count);",
        "1",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(349,
        "KeyValuePair<TKey, TValue>",
        "در این درس «KeyValuePair<TKey, TValue>» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["KeyValuePair<TKey, TValue>: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "KeyValuePair<TKey, TValue>: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar pair = new KeyValuePair<string, int>(\"age\", 30);\nConsole.WriteLine($\"{pair.Key}={pair.Value}\");",
        "age=30",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(350,
        "Comparers and Equality Comparers",
        "در این درس «Comparers and Equality Comparers» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Comparers and Equality Comparers: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Comparers and Equality Comparers: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\n\nvar words = new[] { \"bb\", \"a\", \"ccc\" };\nArray.Sort(words, (x, y) => x.Length.CompareTo(y.Length));\nConsole.WriteLine(string.Join(\",\", words));",
        "a,bb,ccc",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(351,
        "Choosing the Right Collection",
        "در این درس «Choosing the Right Collection» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Choosing the Right Collection: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Choosing the Right Collection: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "// Focus: Choosing the Right Collection\nusing System;\nusing System.Collections.Generic;\n\nvar list = new List<int> { 1, 2, 3 };\nConsole.WriteLine($\"count={list.Count}\");",
        "count=3",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(352,
        "Collection Performance",
        "در این درس «Collection Performance» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Collection Performance: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Collection Performance: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "using System;\nusing System.Collections.Generic;\n\nvar set = new HashSet<int> { 1, 2, 3 };\nConsole.WriteLine(set.Contains(2));",
        "True",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

    add(353,
        "Collection Best Practices",
        "در این درس «Collection Best Practices» را بررسی می‌کنیم؛ مجموعه‌ها ساختمان‌های دادهٔ آماده برای ذخیره، جست‌وجو و ترتیب داده‌ها هستند.",
        ["Collection Best Practices: List، Dictionary، HashSet، Stack و Queue از مجموعه‌های پرکاربرد generic هستند.", "Collection Best Practices: رابط‌هایی مثل IEnumerable و ICollection انتزاع لازم را فراهم می‌کنند.", "کاربرد عملی: بر اساس عملیات غالب و نیاز به ترتیب یا یکتایی مجموعه انتخاب کنید."],
        "// Focus: Collection Best Practices\nusing System;\nusing System.Collections.Generic;\n\nvar set = new HashSet<int> { 1, 2, 3 };\nConsole.WriteLine(set.Contains(2));",
        "True",
        "برای داده‌های فقط‌خواندنی از immutable یا read-only استفاده کنید.",
        "csharp");

})();
