(function () {
    const add = swiftGroup("29. Swift Access Control");

    add(957,
        "Swift Access Control",
        "Swift Access Control: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Swift Access Control: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Swift Access Control: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Swift Access Control\nstruct Demo {\n    private var secret = 1\n    fileprivate var local = 2\n    internal var shared = 3\n    func total() -> Int { secret + local + shared }\n}\nprint(Demo().total())",
        "6",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Swift Access Control» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(958,
        "Access Levels",
        "Access Levels: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Levels: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Levels: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Levels\nstruct Demo {\n    private var secret = 1\n    fileprivate var local = 2\n    internal var shared = 3\n    func total() -> Int { secret + local + shared }\n}\nprint(Demo().total())",
        "6",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Levels» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(959,
        "open Access Level",
        "open Access Level: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["open Access Level: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "open Access Level: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// open Access Level\nopen class OpenBase {\n    open func value() -> Int { 1 }\n}\nfinal class Derived: OpenBase {\n    override func value() -> Int { 2 }\n}\nprint(Derived().value())",
        "2",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «open Access Level» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(960,
        "public Access Level",
        "public Access Level: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["public Access Level: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "public Access Level: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// public Access Level\nopen class OpenBase {\n    open func value() -> Int { 1 }\n}\nfinal class Derived: OpenBase {\n    override func value() -> Int { 2 }\n}\nprint(Derived().value())",
        "2",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «public Access Level» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(961,
        "package Access Level",
        "package Access Level: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["package Access Level: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "package Access Level: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// package Access Level\npackage struct PackageItem {\n    package var name = \"item\"\n}\nprint(PackageItem().name)",
        "item",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «package Access Level» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(962,
        "internal Access Level",
        "internal Access Level: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["internal Access Level: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "internal Access Level: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// internal Access Level\nstruct Demo {\n    private var secret = 1\n    fileprivate var local = 2\n    internal var shared = 3\n    func total() -> Int { secret + local + shared }\n}\nprint(Demo().total())",
        "6",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «internal Access Level» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(963,
        "fileprivate Access Level",
        "fileprivate Access Level: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["fileprivate Access Level: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "fileprivate Access Level: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// fileprivate Access Level\nstruct Demo {\n    private var secret = 1\n    fileprivate var local = 2\n    internal var shared = 3\n    func total() -> Int { secret + local + shared }\n}\nprint(Demo().total())",
        "6",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «fileprivate Access Level» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(964,
        "private Access Level",
        "private Access Level: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["private Access Level: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "private Access Level: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// private Access Level\nstruct Demo {\n    private var secret = 1\n    fileprivate var local = 2\n    internal var shared = 3\n    func total() -> Int { secret + local + shared }\n}\nprint(Demo().total())",
        "6",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «private Access Level» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(965,
        "Default Access Level",
        "Default Access Level: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Default Access Level: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Default Access Level: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Default Access Level\nstruct Demo {\n    private var secret = 1\n    fileprivate var local = 2\n    internal var shared = 3\n    func total() -> Int { secret + local + shared }\n}\nprint(Demo().total())",
        "6",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Default Access Level» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(966,
        "Access Control for Types",
        "Access Control for Types: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control for Types: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control for Types: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control for Types\npublic struct PublicAPI {\n    public let name: String\n    public init(name: String) { self.name = name }\n    public func ping() -> String { \"pong\" }\n}\nprint(PublicAPI(name: \"demo\").ping())",
        "pong",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control for Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(967,
        "Access Control for Properties",
        "Access Control for Properties: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control for Properties: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control for Properties: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control for Properties\npublic struct PublicAPI {\n    public let name: String\n    public init(name: String) { self.name = name }\n    public func ping() -> String { \"pong\" }\n}\nprint(PublicAPI(name: \"demo\").ping())",
        "pong",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control for Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(968,
        "Access Control for Methods",
        "Access Control for Methods: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control for Methods: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control for Methods: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control for Methods\npublic struct PublicAPI {\n    public let name: String\n    public init(name: String) { self.name = name }\n    public func ping() -> String { \"pong\" }\n}\nprint(PublicAPI(name: \"demo\").ping())",
        "pong",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control for Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(969,
        "Access Control for Initializers",
        "Access Control for Initializers: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control for Initializers: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control for Initializers: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control for Initializers\npublic struct Token {\n    public let value: String\n    public init(value: String) { self.value = value }\n}\nprint(Token(value: \"abc\").value)",
        "abc",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control for Initializers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(970,
        "Access Control for Extensions",
        "Access Control for Extensions: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control for Extensions: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control for Extensions: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control for Extensions\nstruct Counter {\n    var value = 0\n}\nextension Counter {\n    mutating func increment() { value += 1 }\n}\nvar counter = Counter()\ncounter.increment()\nprint(counter.value)",
        "1",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control for Extensions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(971,
        "Access Control for Protocols",
        "Access Control for Protocols: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control for Protocols: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control for Protocols: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control for Protocols\npublic protocol IdentifiableItem {\n    var id: Int { get }\n}\npublic struct Item: IdentifiableItem {\n    public let id: Int\n    public init(id: Int) { self.id = id }\n}\nprint(Item(id: 3).id)",
        "3",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control for Protocols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(972,
        "Access Control for Subscripts",
        "Access Control for Subscripts: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control for Subscripts: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control for Subscripts: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control for Subscripts\npublic protocol IdentifiableItem {\n    var id: Int { get }\n}\npublic struct Item: IdentifiableItem {\n    public let id: Int\n    public init(id: Int) { self.id = id }\n}\nprint(Item(id: 3).id)",
        "3",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control for Subscripts» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(973,
        "Getter and Setter Access Control",
        "Getter and Setter Access Control: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Getter and Setter Access Control: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Getter and Setter Access Control: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Getter and Setter Access Control\nstruct Account {\n    private(set) var balance = 0\n    mutating func deposit(_ amount: Int) { balance += amount }\n}\nvar account = Account()\naccount.deposit(10)\nprint(account.balance)",
        "10",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Getter and Setter Access Control» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(974,
        "private(set)",
        "private(set): Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["private(set): سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "private(set): برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// private(set)\nstruct Account {\n    private(set) var balance = 0\n    mutating func deposit(_ amount: Int) { balance += amount }\n}\nvar account = Account()\naccount.deposit(10)\nprint(account.balance)",
        "10",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «private(set)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(975,
        "fileprivate(set)",
        "fileprivate(set): Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["fileprivate(set): سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "fileprivate(set): برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// fileprivate(set)\npublic struct Counter2 {\n    public internal(set) var value = 0\n}\nvar counter2 = Counter2()\ncounter2.value = 5\nprint(counter2.value)",
        "5",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «fileprivate(set)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(976,
        "internal(set)",
        "internal(set): Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["internal(set): سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "internal(set): برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// internal(set)\npublic struct Counter2 {\n    public internal(set) var value = 0\n}\nvar counter2 = Counter2()\ncounter2.value = 5\nprint(counter2.value)",
        "5",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «internal(set)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(977,
        "public(set)",
        "public(set): Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["public(set): سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "public(set): برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// public(set)\npublic struct Counter2 {\n    public internal(set) var value = 0\n}\nvar counter2 = Counter2()\ncounter2.value = 5\nprint(counter2.value)",
        "5",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «public(set)» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(978,
        "open vs public",
        "open vs public: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["open vs public: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "open vs public: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// open vs public\nopen class OpenBase {\n    open func value() -> Int { 1 }\n}\nfinal class Derived: OpenBase {\n    override func value() -> Int { 2 }\n}\nprint(Derived().value())",
        "2",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «open vs public» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(979,
        "Access Control in Modules",
        "Access Control in Modules: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control in Modules: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control in Modules: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control in Modules\npublic struct ModuleAPI {\n    public init() {}\n    public func version() -> Int { 1 }\n}\nprint(ModuleAPI().version())",
        "1",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control in Modules» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(980,
        "Access Control in Packages",
        "Access Control in Packages: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control in Packages: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control in Packages: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control in Packages\npackage struct PackageItem {\n    package var name = \"item\"\n}\nprint(PackageItem().name)",
        "item",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control in Packages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(981,
        "Access Control Best Practices",
        "Access Control Best Practices: Access Control در Swift با سطوح open، public، package، internal، fileprivate و private مشخص می‌کند چه کدی به یک اعلان دسترسی دارد.",
        ["Access Control Best Practices: سطح پیش‌فرض internal است؛ open فقط برای classها و متدهای قابل override بین ماژول‌ها به کار می‌رود و private محدود به محدودهٔ اعلان است.", "Access Control Best Practices: برای propertyها می‌توان getter و setter را جدا کنترل کرد؛ مثلاً private(set) اجازهٔ خواندن عمومی و تغییر داخلی می‌دهد.", "این درس بخشی از «29. Swift Access Control» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Control Best Practices\npublic struct ModuleAPI {\n    public init() {}\n    public func version() -> Int { 1 }\n}\nprint(ModuleAPI().version())",
        "1",
        "کوچک‌ترین سطح دسترسی لازم را انتخاب کن و API عمومی را با public یا open آگاهانه طراحی کن. (تمرین «Access Control Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
