(function () {
    const add = typescriptGroup("46. TypeScript Design Patterns");

    add(995,
        "Introduction to Design Patterns",
        "Introduction to Design Patterns: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Introduction to Design Patterns: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Introduction to Design Patterns: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Design Patterns\nconsole.log(\"Creational patterns manage object creation\");",
        "Creational patterns manage object creation",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Introduction to Design Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(996,
        "Creational Patterns",
        "Creational Patterns: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Creational Patterns: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Creational Patterns: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creational Patterns\nconsole.log(\"Creational patterns manage object creation\");",
        "Creational patterns manage object creation",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Creational Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(997,
        "Factory Pattern",
        "Factory Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Factory Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Factory Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Factory Pattern\ninterface Shape { area(): number; }\nclass Square implements Shape {\n  constructor(private size: number) {}\n  area(): number { return this.size * this.size; }\n}\nfunction createShape(kind: \"square\", size: number): Shape {\n  return new Square(size);\n}\nconsole.log(createShape(\"square\", 3).area());",
        "9",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Factory Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(998,
        "Singleton Pattern",
        "Singleton Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Singleton Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Singleton Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Singleton Pattern\nclass AppConfig {\n  private static instance: AppConfig;\n  private constructor() {}\n  static getInstance(): AppConfig {\n    return AppConfig.instance ??= new AppConfig();\n  }\n}\nconsole.log(AppConfig.getInstance() === AppConfig.getInstance());",
        "true",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Singleton Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(999,
        "Builder Pattern",
        "Builder Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Builder Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Builder Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Builder Pattern\nclass QueryBuilder {\n  private parts: string[] = [];\n  select(field: string): this { this.parts.push(field); return this; }\n  from(table: string): this { this.parts.push(table); return this; }\n  build(): string { return this.parts.join(\" \"); }\n}\nconsole.log(new QueryBuilder().select(\"name\").from(\"users\").build());",
        "name users",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Builder Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1000,
        "Structural Patterns",
        "Structural Patterns: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Structural Patterns: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Structural Patterns: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Structural Patterns\nconsole.log(\"Structural patterns compose objects and interfaces\");",
        "Structural patterns compose objects and interfaces",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Structural Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1001,
        "Adapter Pattern",
        "Adapter Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Adapter Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Adapter Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Adapter Pattern\nclass OldLogger { write(message: string): string { return message.toUpperCase(); } }\nclass LoggerAdapter {\n  constructor(private old: OldLogger) {}\n  log(message: string): string { return this.old.write(message); }\n}\nconsole.log(new LoggerAdapter(new OldLogger()).log(\"hello\"));",
        "HELLO",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Adapter Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1002,
        "Decorator Pattern",
        "Decorator Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Decorator Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Decorator Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Decorator Pattern\ninterface Coffee { cost(): number; }\nclass SimpleCoffee implements Coffee { cost(): number { return 5; } }\nclass MilkDecorator implements Coffee {\n  constructor(private coffee: Coffee) {}\n  cost(): number { return this.coffee.cost() + 2; }\n}\nconsole.log(new MilkDecorator(new SimpleCoffee()).cost());",
        "7",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Decorator Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1003,
        "Facade Pattern",
        "Facade Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Facade Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Facade Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Facade Pattern\nclass Subsystem { run(): string { return \"subsystem\"; } }\nclass Facade { execute(): string { return new Subsystem().run(); } }\nconsole.log(new Facade().execute());",
        "subsystem",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Facade Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1004,
        "Proxy Pattern",
        "Proxy Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Proxy Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Proxy Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Proxy Pattern\ninterface Service { fetch(id: number): string; }\nclass RealService implements Service { fetch(id: number): string { return \"data-\" + id; } }\nclass CachedProxy implements Service {\n  private cache = new Map<number, string>();\n  constructor(private service: Service) {}\n  fetch(id: number): string {\n    if (!this.cache.has(id)) this.cache.set(id, this.service.fetch(id));\n    return this.cache.get(id)!;\n  }\n}\nconsole.log(new CachedProxy(new RealService()).fetch(1));",
        "data-1",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Proxy Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1005,
        "Behavioral Patterns",
        "Behavioral Patterns: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Behavioral Patterns: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Behavioral Patterns: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Behavioral Patterns\ntype Listener = (value: string) => void;\nclass Subject {\n  private listeners: Listener[] = [];\n  subscribe(listener: Listener): void { this.listeners.push(listener); }\n  notify(value: string): void { this.listeners.forEach(listener => listener(value)); }\n}\nconst subject = new Subject();\nsubject.subscribe(value => console.log(\"received\", value));\nsubject.notify(\"event\");",
        "received event",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Behavioral Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1006,
        "Observer Pattern",
        "Observer Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Observer Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Observer Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Observer Pattern\ntype Listener = (value: string) => void;\nclass Subject {\n  private listeners: Listener[] = [];\n  subscribe(listener: Listener): void { this.listeners.push(listener); }\n  notify(value: string): void { this.listeners.forEach(listener => listener(value)); }\n}\nconst subject = new Subject();\nsubject.subscribe(value => console.log(\"received\", value));\nsubject.notify(\"event\");",
        "received event",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Observer Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1007,
        "Strategy Pattern",
        "Strategy Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Strategy Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Strategy Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Strategy Pattern\ntype Strategy = (value: number) => number;\nconst addTen: Strategy = value => value + 10;\nconst double: Strategy = value => value * 2;\nfunction calculate(value: number, strategy: Strategy): number { return strategy(value); }\nconsole.log(calculate(100, addTen));",
        "110",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Strategy Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1008,
        "Command Pattern",
        "Command Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Command Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Command Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Command Pattern\ninterface Command { execute(): string; }\nclass SaveCommand implements Command { execute(): string { return \"saved\"; } }\nclass Button {\n  constructor(private command: Command) {}\n  click(): string { return this.command.execute(); }\n}\nconsole.log(new Button(new SaveCommand()).click());",
        "saved",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Command Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1009,
        "Repository Pattern",
        "Repository Pattern: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Repository Pattern: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Repository Pattern: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Repository Pattern\ninterface User { id: number; name: string; }\nclass InMemoryUserRepository {\n  private users: User[] = [];\n  save(user: User): void { this.users.push(user); }\n  findById(id: number): User | undefined { return this.users.find(user => user.id === id); }\n}\nconst repo = new InMemoryUserRepository();\nrepo.save({ id: 1, name: \"Ali\" });\nconsole.log(repo.findById(1)?.name);",
        "Ali",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Repository Pattern» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1010,
        "Dependency Injection",
        "Dependency Injection: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Dependency Injection: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Dependency Injection: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dependency Injection\ninterface Logger { log(message: string): void; }\nclass ConsoleLogger implements Logger { log(message: string) { console.log(message); } }\nclass UserService {\n  constructor(private logger: Logger) {}\n  create(name: string): void { this.logger.log(\"created \" + name); }\n}\nnew UserService(new ConsoleLogger()).create(\"Ali\");",
        "created Ali",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Dependency Injection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1011,
        "Functional Programming Patterns",
        "Functional Programming Patterns: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Functional Programming Patterns: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Functional Programming Patterns: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Functional Programming Patterns\nconst add = (a: number) => (b: number) => a + b;\nconst addFive = add(5);\nconsole.log(addFive(3));",
        "8",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Functional Programming Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1012,
        "Composition over Inheritance",
        "Composition over Inheritance: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Composition over Inheritance: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Composition over Inheritance: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Composition over Inheritance\ninterface Flyable { fly(): string; }\nconst canFly: Flyable = { fly: () => \"flying\" };\nclass Bird {\n  constructor(private ability: Flyable) {}\n  move(): string { return this.ability.fly(); }\n}\nconsole.log(new Bird(canFly).move());",
        "flying",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Composition over Inheritance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1013,
        "Design Pattern Best Practices",
        "Design Pattern Best Practices: الگوهای طراحی در TypeScript ساختارهای قابل استفادهٔ مجدد برای ایجاد، ترکیب و تعامل اشیاء فراهم می‌کنند.",
        ["Design Pattern Best Practices: الگوهای Creational مانند Factory، Singleton و Builder ساخت اشیاء را کنترل می‌کنند و الگوهای Structural مانند Adapter، Decorator، Facade و Proxy ترکیب و دسترسی را ساده می‌کنند.", "Design Pattern Best Practices: الگوهای Behavioral مانند Observer، Strategy و Command رفتار را سازمان می‌دهند؛ Repository، Dependency Injection و الگوهای تابعی مرزها را تمیز نگه می‌دارند.", "این درس بخشی از «46. TypeScript Design Patterns» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Design Pattern Best Practices\nconsole.log(\"Choose patterns based on the problem, not habit\");",
        "Choose patterns based on the problem, not habit",
        "الگو را فقط وقتی به کار ببر که مشکل واقعی را ساده می‌کند؛ اغلب composition و توابع ساده کافی‌اند. (تمرین «Design Pattern Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
