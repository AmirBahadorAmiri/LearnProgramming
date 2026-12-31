(function () {
    const add = csharpGroup("49. Design Patterns, Architecture and Best Practices");

    add(1099,
        "Software Design Principles",
        "در این درس «Software Design Principles» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Software Design Principles: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Software Design Principles: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\n// KISS: keep the solution simple. DRY: avoid duplicated logic. YAGNI: build only what is needed.\nConsole.WriteLine(\"Simple, focused code is easier to change.\");",
        "Simple, focused code is easier to change.",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1100,
        "SOLID Principles",
        "در این درس «SOLID Principles» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["SOLID Principles: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "SOLID Principles: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\n// S: single responsibility, O: open/closed, L: Liskov, I: interface segregation, D: dependency inversion.\nConsole.WriteLine(\"SOLID guides maintainable object-oriented design.\");",
        "SOLID guides maintainable object-oriented design.",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1101,
        "Single Responsibility Principle",
        "در این درس «Single Responsibility Principle» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Single Responsibility Principle: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Single Responsibility Principle: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar repo = new UserRepository();\nvar mailer = new EmailService();\nConsole.WriteLine($\"{repo.Save(\"Ali\")} {mailer.Send(\"Ali\")}\");\nclass UserRepository { public string Save(string name) => \"saved:\" + name; }\nclass EmailService { public string Send(string name) => \"mailed:\" + name; }",
        "saved:Ali mailed:Ali",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1102,
        "Open-Closed Principle",
        "در این درس «Open-Closed Principle» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Open-Closed Principle: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Open-Closed Principle: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\nusing System.Linq;\n\nShape[] shapes = { new Circle(2), new Rectangle(3, 4) };\nConsole.WriteLine(shapes.Sum(s => s.Area()).ToString(\"F2\"));\nabstract class Shape { public abstract double Area(); }\nclass Circle : Shape { private readonly double _r; public Circle(double r) => _r = r; public override double Area() => Math.PI * _r * _r; }\nclass Rectangle : Shape { private readonly double _w, _h; public Rectangle(double w, double h) { _w = w; _h = h; } public override double Area() => _w * _h; }",
        "24.57",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1103,
        "Liskov Substitution Principle",
        "در این درس «Liskov Substitution Principle» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Liskov Substitution Principle: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Liskov Substitution Principle: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nNotificationSender[] senders = { new EmailSender(), new SmsSender() };\nforeach (var sender in senders) Console.WriteLine(sender.Send(\"hello\"));\nabstract class NotificationSender { public abstract string Send(string message); }\nclass EmailSender : NotificationSender { public override string Send(string message) => \"email:\" + message; }\nclass SmsSender : NotificationSender { public override string Send(string message) => \"sms:\" + message; }",
        "email:hello\nsms:hello",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1104,
        "Interface Segregation Principle",
        "در این درس «Interface Segregation Principle» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Interface Segregation Principle: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Interface Segregation Principle: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar printer = new SimplePrinter();\nConsole.WriteLine(printer.Print(\"page\"));\ninterface IPrinter { string Print(string text); }\ninterface IScanner { string Scan(); }\nclass SimplePrinter : IPrinter { public string Print(string text) => \"printed:\" + text; }",
        "printed:page",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1105,
        "Dependency Inversion Principle",
        "در این درس «Dependency Inversion Principle» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Dependency Inversion Principle: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Dependency Inversion Principle: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar service = new OrderService(new CardGateway());\nConsole.WriteLine(service.Checkout(100));\ninterface IPaymentGateway { string Pay(decimal amount); }\nclass CardGateway : IPaymentGateway { public string Pay(decimal amount) => $\"card:{amount}\"; }\nclass OrderService { private readonly IPaymentGateway _gateway; public OrderService(IPaymentGateway gateway) => _gateway = gateway; public string Checkout(decimal amount) => _gateway.Pay(amount); }",
        "card:100",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1106,
        "Composition over Inheritance",
        "در این درس «Composition over Inheritance» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Composition over Inheritance: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Composition over Inheritance: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar car = new Car(new Engine());\nConsole.WriteLine(car.Start());\nclass Engine { public string Start() => \"engine started\"; }\nclass Car { private readonly Engine _engine; public Car(Engine engine) => _engine = engine; public string Start() => _engine.Start(); }",
        "engine started",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1107,
        "Dependency Injection",
        "در این درس «Dependency Injection» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Dependency Injection: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Dependency Injection: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "// Focus: Dependency Injection\nusing System;\n\nvar notifier = new Notifier(new EmailSender());\nConsole.WriteLine(notifier.Send(\"hello\"));\ninterface IMessageSender { string Send(string text); }\nclass EmailSender : IMessageSender { public string Send(string text) => \"email:\" + text; }\nclass Notifier { private readonly IMessageSender _sender; public Notifier(IMessageSender sender) => _sender = sender; public string Send(string text) => _sender.Send(text); }",
        "email:hello",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1108,
        "Factory Pattern",
        "در این درس «Factory Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Factory Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Factory Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar product = ProductFactory.Create(\"book\");\nConsole.WriteLine(product.Describe());\ninterface IProduct { string Describe(); }\nclass Book : IProduct { public string Describe() => \"book\"; }\nclass Pen : IProduct { public string Describe() => \"pen\"; }\nstatic class ProductFactory { public static IProduct Create(string kind) => kind == \"book\" ? new Book() : new Pen(); }",
        "book",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1109,
        "Abstract Factory Pattern",
        "در این درس «Abstract Factory Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Abstract Factory Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Abstract Factory Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nIGuiFactory factory = new WindowsFactory();\nvar button = factory.CreateButton();\nvar checkbox = factory.CreateCheckbox();\nConsole.WriteLine($\"{button.Render()} {checkbox.Render()}\");\ninterface IButton { string Render(); }\ninterface ICheckbox { string Render(); }\ninterface IGuiFactory { IButton CreateButton(); ICheckbox CreateCheckbox(); }\nclass WinButton : IButton { public string Render() => \"win-button\"; }\nclass WinCheckbox : ICheckbox { public string Render() => \"win-checkbox\"; }\nclass WindowsFactory : IGuiFactory { public IButton CreateButton() => new WinButton(); public ICheckbox CreateCheckbox() => new WinCheckbox(); }",
        "win-button win-checkbox",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1110,
        "Singleton Pattern",
        "در این درس «Singleton Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Singleton Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Singleton Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar first = AppConfig.Instance;\nvar second = AppConfig.Instance;\nConsole.WriteLine($\"{first.Name} same={ReferenceEquals(first, second)}\");\nsealed class AppConfig { private static readonly AppConfig _instance = new(); public static AppConfig Instance => _instance; public string Name => \"config\"; private AppConfig() { } }",
        "config same=True",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1111,
        "Builder Pattern",
        "در این درس «Builder Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Builder Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Builder Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\nusing System.Collections.Generic;\n\nvar pizza = new PizzaBuilder().AddTopping(\"cheese\").AddTopping(\"olive\").Build();\nConsole.WriteLine(pizza);\nclass PizzaBuilder { private readonly List<string> _toppings = new(); public PizzaBuilder AddTopping(string topping) { _toppings.Add(topping); return this; } public string Build() => string.Join(\",\", _toppings); }",
        "cheese,olive",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1112,
        "Adapter Pattern",
        "در این درس «Adapter Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Adapter Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Adapter Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nITarget target = new Adapter(new Adaptee());\nConsole.WriteLine(target.Request());\ninterface ITarget { string Request(); }\nclass Adaptee { public string SpecificRequest() => \"adaptee\"; }\nclass Adapter : ITarget { private readonly Adaptee _adaptee; public Adapter(Adaptee adaptee) => _adaptee = adaptee; public string Request() => \"adapted:\" + _adaptee.SpecificRequest(); }",
        "adapted:adaptee",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1113,
        "Decorator Pattern",
        "در این درس «Decorator Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Decorator Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Decorator Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nICoffee coffee = new MilkDecorator(new SimpleCoffee());\nConsole.WriteLine($\"{coffee.Description()} {coffee.Cost()}\");\ninterface ICoffee { string Description(); decimal Cost(); }\nclass SimpleCoffee : ICoffee { public string Description() => \"coffee\"; public decimal Cost() => 2m; }\nclass MilkDecorator : ICoffee { private readonly ICoffee _inner; public MilkDecorator(ICoffee inner) => _inner = inner; public string Description() => _inner.Description() + \"+milk\"; public decimal Cost() => _inner.Cost() + 1m; }",
        "coffee+milk 3",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1114,
        "Facade Pattern",
        "در این درس «Facade Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Facade Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Facade Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar facade = new HomeTheaterFacade();\nConsole.WriteLine(facade.StartMovie());\nclass DvdPlayer { public string On() => \"dvd on\"; }\nclass Projector { public string On() => \"projector on\"; }\nclass HomeTheaterFacade { private readonly DvdPlayer _dvd = new(); private readonly Projector _projector = new(); public string StartMovie() => $\"{_dvd.On()}, {_projector.On()}\"; }",
        "dvd on, projector on",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1115,
        "Proxy Pattern",
        "در این درس «Proxy Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Proxy Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Proxy Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nIImage image = new ProxyImage(\"photo.jpg\");\nConsole.WriteLine(image.Display());\nConsole.WriteLine(image.Display());\ninterface IImage { string Display(); }\nclass RealImage : IImage { private readonly string _file; public RealImage(string file) => _file = file; public string Display() => \"loaded:\" + _file; }\nclass ProxyImage : IImage { private readonly string _file; private RealImage? _real; public ProxyImage(string file) => _file = file; public string Display() => (_real ??= new RealImage(_file)).Display(); }",
        "loaded:photo.jpg\nloaded:photo.jpg",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1116,
        "Observer Pattern",
        "در این درس «Observer Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Observer Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Observer Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar stock = new Stock();\nstock.PriceChanged += price => Console.WriteLine($\"price={price}\");\nstock.Update(42);\nclass Stock { public event Action<decimal>? PriceChanged; public void Update(decimal price) => PriceChanged?.Invoke(price); }",
        "price=42",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1117,
        "Strategy Pattern",
        "در این درس «Strategy Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Strategy Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Strategy Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar checkout = new Checkout(new CardPayment());\nConsole.WriteLine(checkout.Pay(50));\ncheckout.SetStrategy(new CashPayment());\nConsole.WriteLine(checkout.Pay(50));\ninterface IPayment { string Pay(decimal amount); }\nclass CardPayment : IPayment { public string Pay(decimal amount) => $\"card:{amount}\"; }\nclass CashPayment : IPayment { public string Pay(decimal amount) => $\"cash:{amount}\"; }\nclass Checkout { private IPayment _payment; public Checkout(IPayment payment) => _payment = payment; public void SetStrategy(IPayment payment) => _payment = payment; public string Pay(decimal amount) => _payment.Pay(amount); }",
        "card:50\ncash:50",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1118,
        "Command Pattern",
        "در این درس «Command Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Command Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Command Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar remote = new RemoteControl();\nremote.Execute(new LightOnCommand(new Light()));\ninterface ICommand { void Execute(); }\nclass Light { public void On() => Console.WriteLine(\"light on\"); }\nclass LightOnCommand : ICommand { private readonly Light _light; public LightOnCommand(Light light) => _light = light; public void Execute() => _light.On(); }\nclass RemoteControl { public void Execute(ICommand command) => command.Execute(); }",
        "light on",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1119,
        "Repository Pattern",
        "در این درس «Repository Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Repository Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Repository Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\nusing System.Collections.Generic;\n\nIUserRepository repo = new InMemoryUserRepository();\nrepo.Add(\"Ali\");\nConsole.WriteLine(repo.Get(\"Ali\"));\ninterface IUserRepository { void Add(string name); string? Get(string name); }\nclass InMemoryUserRepository : IUserRepository { private readonly List<string> _users = new(); public void Add(string name) => _users.Add(name); public string? Get(string name) => _users.Find(u => u == name); }",
        "Ali",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1120,
        "Unit of Work Pattern",
        "در این درس «Unit of Work Pattern» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Unit of Work Pattern: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Unit of Work Pattern: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\nusing System.Collections.Generic;\n\nusing var uow = new UnitOfWork();\nuow.Users.Add(\"Ali\");\nuow.Commit();\nConsole.WriteLine(uow.Committed);\nclass UnitOfWork : IDisposable { public List<string> Users { get; } = new(); public bool Committed { get; private set; } public void Commit() => Committed = true; public void Dispose() { } }",
        "True",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1121,
        "CQRS Concepts",
        "در این درس «CQRS Concepts» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["CQRS Concepts: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "CQRS Concepts: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\nusing System.Collections.Generic;\n\nvar handler = new OrderHandler();\nvar id = handler.Handle(new CreateOrder(\"Book\"));\nConsole.WriteLine(handler.Query(new GetOrder(id)));\nrecord CreateOrder(string Product);\nrecord GetOrder(int Id);\nclass OrderHandler { private readonly Dictionary<int, string> _orders = new(); private int _next; public int Handle(CreateOrder command) { _orders[++_next] = command.Product; return _next; } public string Query(GetOrder query) => _orders[query.Id]; }",
        "Book",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1122,
        "Clean Architecture",
        "در این درس «Clean Architecture» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Clean Architecture: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Clean Architecture: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar useCase = new CreateUser(new InMemoryUserGateway());\nConsole.WriteLine(useCase.Execute(\"Sara\"));\ninterface IUserGateway { string Save(string name); }\nclass InMemoryUserGateway : IUserGateway { public string Save(string name) => \"saved:\" + name; }\nclass CreateUser { private readonly IUserGateway _gateway; public CreateUser(IUserGateway gateway) => _gateway = gateway; public string Execute(string name) => _gateway.Save(name); }",
        "saved:Sara",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1123,
        "Layered Architecture",
        "در این درس «Layered Architecture» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Layered Architecture: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Layered Architecture: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\n\nvar controller = new UserController(new UserService(new UserRepository()));\nConsole.WriteLine(controller.Get(\"Ali\"));\nclass UserRepository { public string Find(string name) => \"db:\" + name; }\nclass UserService { private readonly UserRepository _repo; public UserService(UserRepository repo) => _repo = repo; public string Get(string name) => _repo.Find(name); }\nclass UserController { private readonly UserService _service; public UserController(UserService service) => _service = service; public string Get(string name) => _service.Get(name); }",
        "db:Ali",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1124,
        "Domain-Driven Design Basics",
        "در این درس «Domain-Driven Design Basics» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Domain-Driven Design Basics: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Domain-Driven Design Basics: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\nusing System.Collections.Generic;\nusing System.Linq;\n\nvar order = new Order(new CustomerId(\"C1\"));\norder.AddItem(new Money(12.5m));\nConsole.WriteLine($\"{order.Customer.Value} total={order.Total.Amount}\");\nrecord CustomerId(string Value);\nrecord Money(decimal Amount);\nclass Order { private readonly List<Money> _items = new(); public CustomerId Customer { get; } public Order(CustomerId customer) => Customer = customer; public void AddItem(Money price) => _items.Add(price); public Money Total => new(_items.Sum(i => i.Amount)); }",
        "C1 total=12.5",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

    add(1125,
        "Maintainable Code and Refactoring",
        "در این درس «Maintainable Code and Refactoring» را بررسی می‌کنیم؛ الگوهای طراحی و معماری راه‌حل‌های آزموده‌شده برای مسائل رایج نرم‌افزارند.",
        ["Maintainable Code and Refactoring: اصول SOLID و ترکیب بر وراثت کد را منعطف و قابل تست می‌کنند.", "Maintainable Code and Refactoring: الگوهای Creational، Structural و Behavioral مسئولیت‌ها را سازمان می‌دهند.", "کاربرد عملی: معماری لایه‌ای، Clean Architecture و DDD برای سیستم‌های بزرگ به کار می‌آیند."],
        "using System;\nusing System.Linq;\n\nConsole.WriteLine(CalculateTotal(new[] { 10, 20, 30 }));\nstatic int CalculateTotal(int[] prices) => prices.Sum();",
        "60",
        "الگو را فقط وقتی به کار ببرید که پیچیدگی را کاهش دهد.",
        "csharp");

})();
