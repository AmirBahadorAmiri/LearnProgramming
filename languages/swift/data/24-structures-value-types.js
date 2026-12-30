(function () {
    const add = swiftGroup("24. Swift Structures and Value Types");

    add(809,
        "Swift Structures",
        "Swift Structures: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Swift Structures: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Swift Structures: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Structures\nstruct Point {\n    var x: Int\n    var y: Int\n}\nlet point = Point(x: 1, y: 2)\nprint(point.x, point.y)",
        "1 2",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Swift Structures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(810,
        "Defining Structs",
        "Defining Structs: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Defining Structs: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Defining Structs: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Defining Structs\nstruct Point {\n    var x: Int\n    var y: Int\n}\nlet point = Point(x: 1, y: 2)\nprint(point.x, point.y)",
        "1 2",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Defining Structs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(811,
        "Creating Struct Instances",
        "Creating Struct Instances: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Creating Struct Instances: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Creating Struct Instances: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Struct Instances\nstruct Point {\n    var x: Int\n    var y: Int\n}\nlet point = Point(x: 1, y: 2)\nprint(point.x, point.y)",
        "1 2",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Creating Struct Instances» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(812,
        "Struct Properties",
        "Struct Properties: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Properties: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Properties: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Properties\nstruct Point {\n    var x: Int\n    var y: Int\n}\nlet point = Point(x: 1, y: 2)\nprint(point.x, point.y)",
        "1 2",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(813,
        "Stored Properties",
        "Stored Properties: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Stored Properties: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Stored Properties: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Stored Properties\nstruct Point {\n    var x: Int\n    var y: Int\n}\nlet point = Point(x: 1, y: 2)\nprint(point.x, point.y)",
        "1 2",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Stored Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(814,
        "Computed Properties",
        "Computed Properties: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Computed Properties: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Computed Properties: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Computed Properties\nstruct Rectangle {\n    var width: Int\n    var height: Int\n    var area: Int { width * height }\n}\nprint(Rectangle(width: 3, height: 4).area)",
        "12",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Computed Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(815,
        "Property Observers",
        "Property Observers: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Property Observers: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Property Observers: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Observers\nstruct Step {\n    var count = 0 {\n        didSet { print(\"changed\", count) }\n    }\n}\nvar step = Step()\nstep.count = 4",
        "changed 4",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Property Observers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(816,
        "Type Properties",
        "Type Properties: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Type Properties: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Type Properties: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Properties\nstruct Config {\n    static let name = \"App\"\n    static func version() -> Int { 1 }\n}\nprint(Config.name, Config.version())",
        "App 1",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Type Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(817,
        "Instance Methods",
        "Instance Methods: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Instance Methods: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Instance Methods: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Instance Methods\nstruct Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Greeter(name: \"Ali\").greet())",
        "Hello, Ali",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Instance Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(818,
        "Type Methods",
        "Type Methods: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Type Methods: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Type Methods: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Methods\nstruct Config {\n    static let name = \"App\"\n    static func version() -> Int { 1 }\n}\nprint(Config.name, Config.version())",
        "App 1",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Type Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(819,
        "Mutating Methods",
        "Mutating Methods: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Mutating Methods: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Mutating Methods: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mutating Methods\nstruct Counter {\n    var value = 0\n    mutating func increment() { value += 1 }\n}\nvar counter = Counter()\ncounter.increment()\nprint(counter.value)",
        "1",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Mutating Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(820,
        "mutating Keyword",
        "mutating Keyword: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["mutating Keyword: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "mutating Keyword: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// mutating Keyword\nstruct Counter {\n    var value = 0\n    mutating func increment() { value += 1 }\n}\nvar counter = Counter()\ncounter.increment()\nprint(counter.value)",
        "1",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «mutating Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(821,
        "Struct Initializers",
        "Struct Initializers: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Initializers: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Initializers: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Initializers\nstruct Size {\n    var width: Int\n    var height: Int\n}\nlet size = Size(width: 10, height: 5)\nprint(size.width * size.height)",
        "50",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(822,
        "Memberwise Initializers",
        "Memberwise Initializers: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Memberwise Initializers: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Memberwise Initializers: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Memberwise Initializers\nstruct Size {\n    var width: Int\n    var height: Int\n}\nlet size = Size(width: 10, height: 5)\nprint(size.width * size.height)",
        "50",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Memberwise Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(823,
        "Custom Initializers",
        "Custom Initializers: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Custom Initializers: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Custom Initializers: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Initializers\nstruct User {\n    let name: String\n    init(name: String) {\n        self.name = name\n    }\n}\nprint(User(name: \"Sara\").name)",
        "Sara",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Custom Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(824,
        "Struct Inheritance Limitations",
        "Struct Inheritance Limitations: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Inheritance Limitations: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Inheritance Limitations: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Inheritance Limitations\nstruct Point2 { var x = 1 }\nprint(\"structs use protocols instead of inheritance\")",
        "structs use protocols instead of inheritance",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Inheritance Limitations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(825,
        "Nested Structures",
        "Nested Structures: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Nested Structures: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Nested Structures: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nested Structures\nstruct Outer {\n    struct Inner { let value = 1 }\n}\nprint(Outer.Inner().value)",
        "1",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Nested Structures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(826,
        "Struct Methods",
        "Struct Methods: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Methods: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Methods: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Methods\nstruct Greeter {\n    let name: String\n    func greet() -> String { \"Hello, \\(name)\" }\n}\nprint(Greeter(name: \"Ali\").greet())",
        "Hello, Ali",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(827,
        "Struct Extensions",
        "Struct Extensions: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Extensions: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Extensions: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Extensions\nstruct Square {\n    var side: Int\n}\nextension Square {\n    var area: Int { side * side }\n}\nprint(Square(side: 4).area)",
        "16",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(828,
        "Struct Protocol Conformance",
        "Struct Protocol Conformance: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Protocol Conformance: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Protocol Conformance: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Protocol Conformance\nprotocol Describable {\n    var description: String { get }\n}\nstruct Book: Describable {\n    let title: String\n    var description: String { title }\n}\nprint(Book(title: \"Swift\").description)",
        "Swift",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Protocol Conformance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(829,
        "Struct Copying",
        "Struct Copying: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Copying: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Copying: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Copying\nstruct Point3 { var x = 1 }\nvar first = Point3()\nvar second = first\nsecond.x = 5\nprint(first.x, second.x)",
        "1 5",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Copying» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(830,
        "Value Semantics",
        "Value Semantics: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Value Semantics: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Value Semantics: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Value Semantics\nstruct Point3 { var x = 1 }\nvar first = Point3()\nvar second = first\nsecond.x = 5\nprint(first.x, second.x)",
        "1 5",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Value Semantics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(831,
        "Copy-on-Write",
        "Copy-on-Write: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Copy-on-Write: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Copy-on-Write: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Copy-on-Write\nvar first = [1, 2, 3]\nvar second = first\nsecond.append(4)\nprint(first.count, second.count)",
        "3 4",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Copy-on-Write» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(832,
        "Struct vs Class",
        "Struct vs Class: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct vs Class: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct vs Class: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct vs Class\nstruct Point3 { var x = 1 }\nvar first = Point3()\nvar second = first\nsecond.x = 5\nprint(first.x, second.x)",
        "1 5",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct vs Class» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(833,
        "Struct Best Practices",
        "Struct Best Practices: Struct نوع مقدار سبک و امنی است که کپی آن مستقل است و برای مدل‌سازی داده‌های ارزشی و thread-safety ترجیح داده می‌شود.",
        ["Struct Best Practices: Structها stored/computed property، متد، متد mutating، initializer عضو‌به‌عضو و type property دارند و از protocolها پشتیبانی می‌کنند.", "Struct Best Practices: Structها ارث‌بری کلاسی ندارند اما extension و protocol conformance دارند؛ آرایه‌ها و stringها با Copy-on-Write کپی کم‌هزینه انجام می‌دهند.", "این درس بخشی از «24. Swift Structures and Value Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Struct Best Practices\nvar first = [1, 2, 3]\nvar second = first\nsecond.append(4)\nprint(first.count, second.count)",
        "3 4",
        "اگر نوع هویت مستقل ندارد و کپی ارزشی معنا دارد struct بساز و برای تغییر متدها از mutating استفاده کن. (تمرین «Struct Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
