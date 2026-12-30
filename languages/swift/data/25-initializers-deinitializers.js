(function () {
    const add = swiftGroup("25. Swift Initializers and Deinitializers");

    add(834,
        "Swift Initialization",
        "Swift Initialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Swift Initialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Swift Initialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Initialization\nstruct Empty {}\nlet empty = Empty()\nprint(type(of: empty))",
        "Empty",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Swift Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(835,
        "Initializers",
        "Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initializers\nstruct Empty {}\nlet empty = Empty()\nprint(type(of: empty))",
        "Empty",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(836,
        "init()",
        "init(): Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["init(): Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "init(): برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// init()\nstruct Token {\n    let value: String\n    init!(_ value: String) { self.value = value }\n}\nprint(Token(\"abc\").value)",
        "abc",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «init()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(837,
        "Default Initializers",
        "Default Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Default Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Default Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Default Initializers\nstruct Empty {}\nlet empty = Empty()\nprint(type(of: empty))",
        "Empty",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Default Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(838,
        "Memberwise Initializers",
        "Memberwise Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Memberwise Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Memberwise Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memberwise Initializers\nstruct Point {\n    var x: Int\n    var y: Int\n}\nprint(Point(x: 1, y: 2).y)",
        "2",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Memberwise Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(839,
        "Custom Initializers",
        "Custom Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Custom Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Custom Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Initializers\nstruct User {\n    let name: String\n    init(name: String) {\n        self.name = name\n    }\n}\nprint(User(name: \"Ali\").name)",
        "Ali",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Custom Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(840,
        "Designated Initializers",
        "Designated Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Designated Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Designated Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Designated Initializers\nclass Person {\n    let name: String\n    init(name: String) { self.name = name }\n    convenience init() { self.init(name: \"Anonymous\") }\n}\nprint(Person().name)",
        "Anonymous",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Designated Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(841,
        "Convenience Initializers",
        "Convenience Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Convenience Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Convenience Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Convenience Initializers\nclass Person {\n    let name: String\n    init(name: String) { self.name = name }\n    convenience init() { self.init(name: \"Anonymous\") }\n}\nprint(Person().name)",
        "Anonymous",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Convenience Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(842,
        "Required Initializers",
        "Required Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Required Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Required Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Required Initializers\nclass Base {\n    required init() {}\n}\nclass Child: Base {\n    required init() { super.init() }\n}\nprint(type(of: Child()))",
        "Child",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Required Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(843,
        "Failable Initializers",
        "Failable Initializers: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Failable Initializers: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Failable Initializers: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Failable Initializers\nstruct User2 {\n    let name: String\n    init?(name: String) {\n        if name.isEmpty { return nil }\n        self.name = name\n    }\n}\nprint(User2(name: \"Ali\")?.name ?? \"none\", User2(name: \"\") == nil)",
        "Ali true",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Failable Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(844,
        "init?",
        "init?: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["init?: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "init?: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// init?\nstruct Token {\n    let value: String\n    init!(_ value: String) { self.value = value }\n}\nprint(Token(\"abc\").value)",
        "abc",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «init?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(845,
        "init!",
        "init!: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["init!: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "init!: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// init!\nstruct Token {\n    let value: String\n    init!(_ value: String) { self.value = value }\n}\nprint(Token(\"abc\").value)",
        "abc",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «init!» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(846,
        "Optional Initialization",
        "Optional Initialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Optional Initialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Optional Initialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Initialization\nstruct Token {\n    let value: String\n    init!(_ value: String) { self.value = value }\n}\nprint(Token(\"abc\").value)",
        "abc",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Optional Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(847,
        "Initializer Delegation",
        "Initializer Delegation: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Initializer Delegation: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Initializer Delegation: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initializer Delegation\nclass Person {\n    let name: String\n    init(name: String) { self.name = name }\n    convenience init() { self.init(name: \"Anonymous\") }\n}\nprint(Person().name)",
        "Anonymous",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Initializer Delegation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(848,
        "Value Type Initialization",
        "Value Type Initialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Value Type Initialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Value Type Initialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Value Type Initialization\nstruct Size {\n    let width: Int\n    init(width: Int) { self.width = width }\n    init(square: Int) { self.init(width: square) }\n}\nprint(Size(square: 4).width)",
        "4",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Value Type Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(849,
        "Class Initialization",
        "Class Initialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Class Initialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Class Initialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Initialization\nclass Animal {\n    let name: String\n    init(name: String) { self.name = name }\n}\nclass Dog: Animal {\n    let breed: String\n    init(name: String, breed: String) {\n        self.breed = breed\n        super.init(name: name)\n        print(\"initialized\")\n    }\n}\nprint(Dog(name: \"Rex\", breed: \"Lab\").breed)",
        "initialized\nLab",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Class Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(850,
        "Two-Phase Initialization",
        "Two-Phase Initialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Two-Phase Initialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Two-Phase Initialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Two-Phase Initialization\nclass Animal {\n    let name: String\n    init(name: String) { self.name = name }\n}\nclass Dog: Animal {\n    let breed: String\n    init(name: String, breed: String) {\n        self.breed = breed\n        super.init(name: name)\n        print(\"initialized\")\n    }\n}\nprint(Dog(name: \"Rex\", breed: \"Lab\").breed)",
        "initialized\nLab",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Two-Phase Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(851,
        "Initialization Inheritance",
        "Initialization Inheritance: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Initialization Inheritance: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Initialization Inheritance: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initialization Inheritance\nclass Animal {\n    let name: String\n    init(name: String) { self.name = name }\n}\nclass Dog: Animal {\n    let breed: String\n    init(name: String, breed: String) {\n        self.breed = breed\n        super.init(name: name)\n        print(\"initialized\")\n    }\n}\nprint(Dog(name: \"Rex\", breed: \"Lab\").breed)",
        "initialized\nLab",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Initialization Inheritance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(852,
        "Initializer Overriding",
        "Initializer Overriding: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Initializer Overriding: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Initializer Overriding: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initializer Overriding\nclass Parent {\n    init() {}\n}\nclass Child2: Parent {\n    override init() {\n        super.init()\n        print(\"child init\")\n    }\n}\n_ = Child2()",
        "child init",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Initializer Overriding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(853,
        "Required init",
        "Required init: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Required init: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Required init: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Required init\nclass Base {\n    required init() {}\n}\nclass Child: Base {\n    required init() { super.init() }\n}\nprint(type(of: Child()))",
        "Child",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Required init» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(854,
        "Default Property Values",
        "Default Property Values: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Default Property Values: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Default Property Values: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Default Property Values\nstruct Settings {\n    var theme = \"light\"\n    var notifications = true\n}\nprint(Settings().theme)",
        "light",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Default Property Values» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(855,
        "Property Initialization",
        "Property Initialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Property Initialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Property Initialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Initialization\nstruct Settings {\n    var theme = \"light\"\n    var notifications = true\n}\nprint(Settings().theme)",
        "light",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Property Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(856,
        "Lazy Property Initialization",
        "Lazy Property Initialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Lazy Property Initialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Lazy Property Initialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Lazy Property Initialization\nclass Loader {\n    lazy var value: Int = {\n        print(\"computed\")\n        return 42\n    }()\n}\nlet loader = Loader()\nprint(loader.value)",
        "computed\n42",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Lazy Property Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(857,
        "Initialization Failure",
        "Initialization Failure: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Initialization Failure: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Initialization Failure: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initialization Failure\nstruct User2 {\n    let name: String\n    init?(name: String) {\n        if name.isEmpty { return nil }\n        self.name = name\n    }\n}\nprint(User2(name: \"Ali\")?.name ?? \"none\", User2(name: \"\") == nil)",
        "Ali true",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Initialization Failure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(858,
        "Deinitialization",
        "Deinitialization: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Deinitialization: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Deinitialization: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Deinitialization\nclass Resource {\n    deinit { print(\"released\") }\n}\nfunc useResource() {\n    let resource = Resource()\n    print(\"using\")\n    _ = resource\n}\nuseResource()\nprint(\"done\")",
        "using\nreleased\ndone",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Deinitialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(859,
        "deinit",
        "deinit: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["deinit: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "deinit: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// deinit\nclass Resource {\n    deinit { print(\"released\") }\n}\nfunc useResource() {\n    let resource = Resource()\n    print(\"using\")\n    _ = resource\n}\nuseResource()\nprint(\"done\")",
        "using\nreleased\ndone",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «deinit» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(860,
        "Deinitializer Execution",
        "Deinitializer Execution: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Deinitializer Execution: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Deinitializer Execution: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Deinitializer Execution\nclass Resource {\n    deinit { print(\"released\") }\n}\nfunc useResource() {\n    let resource = Resource()\n    print(\"using\")\n    _ = resource\n}\nuseResource()\nprint(\"done\")",
        "using\nreleased\ndone",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Deinitializer Execution» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(861,
        "Deinitialization and Memory",
        "Deinitialization and Memory: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Deinitialization and Memory: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Deinitialization and Memory: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Deinitialization and Memory\nclass Resource {\n    deinit { print(\"released\") }\n}\nfunc useResource() {\n    let resource = Resource()\n    print(\"using\")\n    _ = resource\n}\nuseResource()\nprint(\"done\")",
        "using\nreleased\ndone",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Deinitialization and Memory» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(862,
        "Initialization Best Practices",
        "Initialization Best Practices: Initializerها مقداردهی امن نمونه‌ها را تضمین می‌کنند و deinitializerها هنگام آزادسازی نمونهٔ کلاس منابع را پاک می‌کنند.",
        ["Initialization Best Practices: Swift بین init پیش‌فرض، memberwise، designated، convenience، required و failable تمایز می‌گذارد و مقداردهی دو مرحله‌ای را بررسی می‌کند.", "Initialization Best Practices: برای structها initializer می‌تواند به init دیگر delegate کند؛ در classها initializer ارث‌بری می‌شود و override و required قواعد خاص دارند.", "این درس بخشی از «25. Swift Initializers and Deinitializers» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Initialization Best Practices\nstruct Account {\n    let id: Int\n    init?(id: Int) {\n        guard id > 0 else { return nil }\n        self.id = id\n    }\n}\nprint(Account(id: 7)?.id ?? 0)",
        "7",
        "همهٔ propertyها را در init مقدار بده و برای مقدارهای سنگین یا وابسته از lazy استفاده کن. (تمرین «Initialization Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
