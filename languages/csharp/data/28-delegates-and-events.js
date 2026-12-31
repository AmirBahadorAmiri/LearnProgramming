(function () {
    const add = csharpGroup("28. Delegates and Events");

    add(600,
        "Introduction to Delegates",
        "در این درس «Introduction to Delegates» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Introduction to Delegates: Action، Func و Predicate delegateهای آماده هستند.", "Introduction to Delegates: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nFunc<int, int> doubleIt = x => x * 2;\nConsole.WriteLine(doubleIt(7));",
        "14",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(601,
        "Delegate Types",
        "در این درس «Delegate Types» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Delegate Types: Action، Func و Predicate delegateهای آماده هستند.", "Delegate Types: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nOperation add = (a, b) => a + b;\nConsole.WriteLine(add(2, 3));\ndelegate int Operation(int a, int b);",
        "5",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(602,
        "Declaring Delegates",
        "در این درس «Declaring Delegates» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Declaring Delegates: Action، Func و Predicate delegateهای آماده هستند.", "Declaring Delegates: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "// Focus: Declaring Delegates\nusing System;\n\nOperation add = (a, b) => a + b;\nConsole.WriteLine(add(2, 3));\ndelegate int Operation(int a, int b);",
        "5",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(603,
        "Creating Delegate Instances",
        "در این درس «Creating Delegate Instances» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Creating Delegate Instances: Action، Func و Predicate delegateهای آماده هستند.", "Creating Delegate Instances: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nFunc<int, int> square = x => x * x;\nConsole.WriteLine(square(5));",
        "25",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(604,
        "Invoking Delegates",
        "در این درس «Invoking Delegates» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Invoking Delegates: Action، Func و Predicate delegateهای آماده هستند.", "Invoking Delegates: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "// Focus: Invoking Delegates\nusing System;\n\nFunc<int, int> square = x => x * x;\nConsole.WriteLine(square(5));",
        "25",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(605,
        "Passing Delegates as Parameters",
        "در این درس «Passing Delegates as Parameters» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Passing Delegates as Parameters: Action، Func و Predicate delegateهای آماده هستند.", "Passing Delegates as Parameters: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nint Apply(Func<int, int> f, int x) => f(x);\nConsole.WriteLine(Apply(n => n + 1, 4));",
        "5",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(606,
        "Returning Delegates",
        "در این درس «Returning Delegates» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Returning Delegates: Action، Func و Predicate delegateهای آماده هستند.", "Returning Delegates: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nFunc<int, int> MakeAdder(int k) => x => x + k;\nvar addFive = MakeAdder(5);\nConsole.WriteLine(addFive(3));",
        "8",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(607,
        "Multicast Delegates",
        "در این درس «Multicast Delegates» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Multicast Delegates: Action، Func و Predicate delegateهای آماده هستند.", "Multicast Delegates: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nAction act = () => Console.Write(\"A\");\nact += () => Console.Write(\"B\");\nact();",
        "AB",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(608,
        "Delegate Invocation Lists",
        "در این درس «Delegate Invocation Lists» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Delegate Invocation Lists: Action، Func و Predicate delegateهای آماده هستند.", "Delegate Invocation Lists: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nAction act = () => Console.Write(\"1\");\nact += () => Console.Write(\"2\");\nConsole.WriteLine(act.GetInvocationList().Length);",
        "2",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(609,
        "Action Delegate",
        "در این درس «Action Delegate» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Action Delegate: Action، Func و Predicate delegateهای آماده هستند.", "Action Delegate: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nAction<string> print = text => Console.WriteLine(text);\nprint(\"action\");",
        "action",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(610,
        "Func Delegate",
        "در این درس «Func Delegate» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Func Delegate: Action، Func و Predicate delegateهای آماده هستند.", "Func Delegate: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nFunc<int, int, int> add = (a, b) => a + b;\nConsole.WriteLine(add(4, 6));",
        "10",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(611,
        "Predicate Delegate",
        "در این درس «Predicate Delegate» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Predicate Delegate: Action، Func و Predicate delegateهای آماده هستند.", "Predicate Delegate: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nPredicate<int> isEven = n => n % 2 == 0;\nConsole.WriteLine(isEven(8));",
        "True",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(612,
        "Anonymous Methods",
        "در این درس «Anonymous Methods» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Anonymous Methods: Action، Func و Predicate delegateهای آماده هستند.", "Anonymous Methods: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nFunc<int, int> square = delegate (int x) { return x * x; };\nConsole.WriteLine(square(4));",
        "16",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(613,
        "Introduction to Events",
        "در این درس «Introduction to Events» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Introduction to Events: Action، Func و Predicate delegateهای آماده هستند.", "Introduction to Events: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nvar button = new Button();\nbutton.Clicked += () => Console.WriteLine(\"event fired\");\nbutton.Click();\nclass Button { public event Action? Clicked; public void Click() => Clicked?.Invoke(); }",
        "event fired",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(614,
        "Declaring Events",
        "در این درس «Declaring Events» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Declaring Events: Action، Func و Predicate delegateهای آماده هستند.", "Declaring Events: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "// Focus: Declaring Events\nusing System;\n\nvar button = new Button();\nbutton.Clicked += () => Console.WriteLine(\"event fired\");\nbutton.Click();\nclass Button { public event Action? Clicked; public void Click() => Clicked?.Invoke(); }",
        "event fired",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(615,
        "Event Publishers",
        "در این درس «Event Publishers» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Event Publishers: Action، Func و Predicate delegateهای آماده هستند.", "Event Publishers: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nvar publisher = new Publisher();\npublisher.Message += text => Console.WriteLine($\"got: {text}\");\npublisher.Publish(\"hi\");\nclass Publisher { public event Action<string>? Message; public void Publish(string text) => Message?.Invoke(text); }",
        "got: hi",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(616,
        "Event Subscribers",
        "در این درس «Event Subscribers» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Event Subscribers: Action، Func و Predicate delegateهای آماده هستند.", "Event Subscribers: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "// Focus: Event Subscribers\nusing System;\n\nvar publisher = new Publisher();\npublisher.Message += text => Console.WriteLine($\"got: {text}\");\npublisher.Publish(\"hi\");\nclass Publisher { public event Action<string>? Message; public void Publish(string text) => Message?.Invoke(text); }",
        "got: hi",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(617,
        "Event Handlers",
        "در این درس «Event Handlers» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Event Handlers: Action، Func و Predicate delegateهای آماده هستند.", "Event Handlers: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "// Focus: Event Handlers\nusing System;\n\nvar publisher = new Publisher();\npublisher.Message += text => Console.WriteLine($\"got: {text}\");\npublisher.Publish(\"hi\");\nclass Publisher { public event Action<string>? Message; public void Publish(string text) => Message?.Invoke(text); }",
        "got: hi",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(618,
        "EventHandler Delegate",
        "در این درس «EventHandler Delegate» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["EventHandler Delegate: Action، Func و Predicate delegateهای آماده هستند.", "EventHandler Delegate: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nvar timer = new Timer();\ntimer.Tick += (sender, e) => Console.WriteLine(\"tick\");\ntimer.Raise();\nclass Timer { public event EventHandler? Tick; public void Raise() => Tick?.Invoke(this, EventArgs.Empty); }",
        "tick",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(619,
        "Custom Event Arguments",
        "در این درس «Custom Event Arguments» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Custom Event Arguments: Action، Func و Predicate delegateهای آماده هستند.", "Custom Event Arguments: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nvar stock = new Stock();\nstock.PriceChanged += (s, e) => Console.WriteLine(e.NewPrice);\nstock.Update(42);\nclass PriceEventArgs : EventArgs { public decimal NewPrice { get; } public PriceEventArgs(decimal p) => NewPrice = p; }\nclass Stock { public event EventHandler<PriceEventArgs>? PriceChanged; public void Update(decimal p) => PriceChanged?.Invoke(this, new PriceEventArgs(p)); }",
        "42",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(620,
        "Raising Events",
        "در این درس «Raising Events» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Raising Events: Action، Func و Predicate delegateهای آماده هستند.", "Raising Events: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nvar notifier = new Notifier();\nnotifier.Changed += () => Console.WriteLine(\"changed\");\nnotifier.Trigger();\nclass Notifier { public event Action? Changed; public void Trigger() => Changed?.Invoke(); }",
        "changed",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(621,
        "Subscribing and Unsubscribing",
        "در این درس «Subscribing and Unsubscribing» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Subscribing and Unsubscribing: Action، Func و Predicate delegateهای آماده هستند.", "Subscribing and Unsubscribing: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nvar source = new Source();\nAction handler = () => Console.WriteLine(\"handled\");\nsource.Invoke += handler;\nsource.Invoke -= handler;\nsource.Fire();\nConsole.WriteLine(\"handler removed\");\nclass Source { public event Action? Invoke; public void Fire() => Invoke?.Invoke(); }",
        "handler removed",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

    add(622,
        "Custom Event Accessors",
        "در این درس «Custom Event Accessors» را بررسی می‌کنیم؛ delegateها ارجاع به متد و eventها اعلان رخداد را ممکن می‌کنند.",
        ["Custom Event Accessors: Action، Func و Predicate delegateهای آماده هستند.", "Custom Event Accessors: event الگوی publisher/subscriber را با ایمنی بیشتر فراهم می‌کند.", "کاربرد عملی: دستگیره‌های رویداد را لغو اشتراک کنید تا نشت حافظه رخ ندهد."],
        "using System;\n\nvar control = new Control();\ncontrol.Changed += () => Console.WriteLine(\"changed\");\ncontrol.Trigger();\nclass Control { private Action? _changed; public event Action Changed { add => _changed += value; remove => _changed -= value; } public void Trigger() => _changed?.Invoke(); }",
        "changed",
        "قبل از فراخوانی event از null بودن آن مطمئن شوید.",
        "csharp");

})();
