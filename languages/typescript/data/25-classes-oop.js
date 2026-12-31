(function () {
    const add = typescriptGroup("25. Classes and Object-Oriented Programming");

    add(479,
        "Introduction to Classes",
        "Introduction to Classes: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Introduction to Classes: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Introduction to Classes: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Classes\nclass User {\n  name: string = \"Ali\";\n  age: number = 20;\n}\nconst user = new User();\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Introduction to Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(480,
        "Class Declaration",
        "Class Declaration: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Declaration: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Declaration: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Declaration\nclass User {\n  name: string = \"Ali\";\n  age: number = 20;\n}\nconst user = new User();\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(481,
        "Class Expressions",
        "Class Expressions: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Expressions: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Expressions: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Expressions\nconst Person = class {\n  name = \"Sara\";\n};\nconst person = new Person();\nconsole.log(person.name);",
        "Sara",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(482,
        "Creating Objects",
        "Creating Objects: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Creating Objects: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Creating Objects: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Objects\nclass User {\n  name: string = \"Ali\";\n  age: number = 20;\n}\nconst user = new User();\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Creating Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(483,
        "Class Properties",
        "Class Properties: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Properties: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Properties: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Properties\nclass User {\n  name: string = \"Ali\";\n  age: number = 20;\n}\nconst user = new User();\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(484,
        "Property Type Annotations",
        "Property Type Annotations: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Property Type Annotations: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Property Type Annotations: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Property Type Annotations\nclass User {\n  name: string = \"Ali\";\n  age: number = 20;\n}\nconst user = new User();\nconsole.log(user.name, user.age);",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Property Type Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(485,
        "Class Methods",
        "Class Methods: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Methods: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Methods: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Methods\nclass Calculator {\n  add(a: number, b: number): number { return a + b; }\n}\nconsole.log(new Calculator().add(2, 3));",
        "5",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(486,
        "Constructors",
        "Constructors: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Constructors: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Constructors: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Constructors\nclass User {\n  constructor(public name: string, private age: number) {}\n  info(): string { return this.name + \" \" + this.age; }\n}\nconsole.log(new User(\"Ali\", 20).info());",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Constructors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(487,
        "Constructor Parameters",
        "Constructor Parameters: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Constructor Parameters: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Constructor Parameters: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Constructor Parameters\nclass User {\n  constructor(public name: string, private age: number) {}\n  info(): string { return this.name + \" \" + this.age; }\n}\nconsole.log(new User(\"Ali\", 20).info());",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Constructor Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(488,
        "Parameter Properties",
        "Parameter Properties: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Parameter Properties: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Parameter Properties: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parameter Properties\nclass User {\n  constructor(public name: string, private age: number) {}\n  info(): string { return this.name + \" \" + this.age; }\n}\nconsole.log(new User(\"Ali\", 20).info());",
        "Ali 20",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Parameter Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(489,
        "Access Modifiers",
        "Access Modifiers: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Access Modifiers: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Access Modifiers: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Access Modifiers\nclass Account {\n  private balance = 100;\n  public deposit(amount: number): void { this.balance += amount; }\n  public getBalance(): number { return this.balance; }\n}\nconst account = new Account();\naccount.deposit(50);\nconsole.log(account.getBalance());",
        "150",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Access Modifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(490,
        "public",
        "public: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["public: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "public: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// public\nclass Account {\n  private balance = 100;\n  public deposit(amount: number): void { this.balance += amount; }\n  public getBalance(): number { return this.balance; }\n}\nconst account = new Account();\naccount.deposit(50);\nconsole.log(account.getBalance());",
        "150",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «public» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(491,
        "private",
        "private: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["private: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "private: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// private\nclass Account {\n  private balance = 100;\n  public deposit(amount: number): void { this.balance += amount; }\n  public getBalance(): number { return this.balance; }\n}\nconst account = new Account();\naccount.deposit(50);\nconsole.log(account.getBalance());",
        "150",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «private» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(492,
        "protected",
        "protected: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["protected: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "protected: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// protected\nclass Base {\n  protected id = 7;\n}\nclass Child extends Base {\n  show(): number { return this.id; }\n}\nconsole.log(new Child().show());",
        "7",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «protected» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(493,
        "readonly Properties",
        "readonly Properties: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["readonly Properties: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "readonly Properties: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// readonly Properties\nclass Config {\n  readonly host = \"localhost\";\n}\nconsole.log(new Config().host);",
        "localhost",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «readonly Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(494,
        "Static Properties",
        "Static Properties: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Static Properties: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Static Properties: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Properties\nclass MathUtil {\n  static readonly name = \"MathUtil\";\n  static double(value: number): number { return value * 2; }\n}\nconsole.log(MathUtil.name, MathUtil.double(4));",
        "MathUtil 8",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Static Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(495,
        "Static Methods",
        "Static Methods: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Static Methods: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Static Methods: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Methods\nclass MathUtil {\n  static readonly name = \"MathUtil\";\n  static double(value: number): number { return value * 2; }\n}\nconsole.log(MathUtil.name, MathUtil.double(4));",
        "MathUtil 8",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Static Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(496,
        "Static Blocks",
        "Static Blocks: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Static Blocks: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Static Blocks: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Blocks\nclass Config {\n  static value: string;\n  static {\n    Config.value = \"initialized\";\n  }\n}\nconsole.log(Config.value);",
        "initialized",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Static Blocks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(497,
        "Getters",
        "Getters: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Getters: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Getters: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Getters\nclass User {\n  private firstName = \"Ali\";\n  get name(): string { return this.firstName; }\n}\nconsole.log(new User().name);",
        "Ali",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Getters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(498,
        "Setters",
        "Setters: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Setters: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Setters: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Setters\nclass Temperature {\n  private celsius = 0;\n  set fahrenheit(value: number) { this.celsius = (value - 32) * 5 / 9; }\n  get fahrenheit(): number { return this.celsius * 9 / 5 + 32; }\n}\nconst temperature = new Temperature();\ntemperature.fahrenheit = 212;\nconsole.log(temperature.fahrenheit);",
        "212",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Setters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(499,
        "Inheritance",
        "Inheritance: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Inheritance: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Inheritance: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Inheritance\nclass Animal {\n  speak(): string { return \"...\"; }\n}\nclass Dog extends Animal {\n  speak(): string { return \"woof\"; }\n}\nconst animal: Animal = new Dog();\nconsole.log(animal.speak());",
        "woof",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Inheritance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(500,
        "extends Keyword",
        "extends Keyword: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["extends Keyword: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "extends Keyword: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// extends Keyword\nclass Animal {\n  speak(): string { return \"...\"; }\n}\nclass Dog extends Animal {\n  speak(): string { return \"woof\"; }\n}\nconst animal: Animal = new Dog();\nconsole.log(animal.speak());",
        "woof",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «extends Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(501,
        "super Keyword",
        "super Keyword: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["super Keyword: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "super Keyword: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// super Keyword\nclass Base {\n  greet(): string { return \"Hello\"; }\n}\nclass Child extends Base {\n  greet(): string { return super.greet() + \" child\"; }\n}\nconsole.log(new Child().greet());",
        "Hello child",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «super Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(502,
        "Method Overriding",
        "Method Overriding: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Method Overriding: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Method Overriding: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Method Overriding\nclass Animal {\n  speak(): string { return \"...\"; }\n}\nclass Dog extends Animal {\n  speak(): string { return \"woof\"; }\n}\nconst animal: Animal = new Dog();\nconsole.log(animal.speak());",
        "woof",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Method Overriding» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(503,
        "Abstract Classes",
        "Abstract Classes: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Abstract Classes: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Abstract Classes: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Abstract Classes\nabstract class Shape {\n  abstract readonly name: string;\n  abstract area(): number;\n  describe(): string { return this.name + \": \" + this.area(); }\n}\nclass Square extends Shape {\n  readonly name = \"square\";\n  constructor(private size: number) { super(); }\n  area(): number { return this.size * this.size; }\n}\nconsole.log(new Square(3).describe());",
        "square: 9",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Abstract Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(504,
        "Abstract Methods",
        "Abstract Methods: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Abstract Methods: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Abstract Methods: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Abstract Methods\nabstract class Shape {\n  abstract readonly name: string;\n  abstract area(): number;\n  describe(): string { return this.name + \": \" + this.area(); }\n}\nclass Square extends Shape {\n  readonly name = \"square\";\n  constructor(private size: number) { super(); }\n  area(): number { return this.size * this.size; }\n}\nconsole.log(new Square(3).describe());",
        "square: 9",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Abstract Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(505,
        "Abstract Properties",
        "Abstract Properties: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Abstract Properties: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Abstract Properties: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Abstract Properties\nabstract class Shape {\n  abstract readonly name: string;\n  abstract area(): number;\n  describe(): string { return this.name + \": \" + this.area(); }\n}\nclass Square extends Shape {\n  readonly name = \"square\";\n  constructor(private size: number) { super(); }\n  area(): number { return this.size * this.size; }\n}\nconsole.log(new Square(3).describe());",
        "square: 9",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Abstract Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(506,
        "Implementing Interfaces",
        "Implementing Interfaces: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Implementing Interfaces: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Implementing Interfaces: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Implementing Interfaces\ninterface Printable {\n  print(): string;\n}\nclass Report implements Printable {\n  print(): string { return \"report\"; }\n}\nconsole.log(new Report().print());",
        "report",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Implementing Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(507,
        "Class Type Compatibility",
        "Class Type Compatibility: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Type Compatibility: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Type Compatibility: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Type Compatibility\nclass Point {\n  constructor(public x: number, public y: number) {}\n}\nconst shape: { x: number; y: number } = new Point(1, 2);\nconsole.log(shape.x, shape.y);",
        "1 2",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(508,
        "Class Expressions",
        "Class Expressions: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Expressions: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Expressions: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Expressions\nconst Person = class {\n  name = \"Sara\";\n};\nconst person = new Person();\nconsole.log(person.name);",
        "Sara",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(509,
        "this in Classes",
        "this in Classes: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["this in Classes: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "this in Classes: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// this in Classes\nclass Builder {\n  value = \"\";\n  add(text: string): this {\n    this.value += text;\n    return this;\n  }\n}\nconsole.log(new Builder().add(\"A\").add(\"B\").value);",
        "AB",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «this in Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(510,
        "this-Based Type Guards",
        "this-Based Type Guards: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["this-Based Type Guards: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "this-Based Type Guards: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// this-Based Type Guards\nclass File {\n  isDirectory(): this is Directory { return this instanceof Directory; }\n}\nclass Directory extends File {\n  list(): string { return \"files\"; }\n}\nconst entry: File = new Directory();\nif (entry.isDirectory()) console.log(entry.list());",
        "files",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «this-Based Type Guards» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(511,
        "Polymorphism",
        "Polymorphism: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Polymorphism: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Polymorphism: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Polymorphism\nclass Animal {\n  speak(): string { return \"...\"; }\n}\nclass Dog extends Animal {\n  speak(): string { return \"woof\"; }\n}\nconst animal: Animal = new Dog();\nconsole.log(animal.speak());",
        "woof",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Polymorphism» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(512,
        "Encapsulation",
        "Encapsulation: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Encapsulation: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Encapsulation: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Encapsulation\nclass Account {\n  private balance = 100;\n  public deposit(amount: number): void { this.balance += amount; }\n  public getBalance(): number { return this.balance; }\n}\nconst account = new Account();\naccount.deposit(50);\nconsole.log(account.getBalance());",
        "150",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Encapsulation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(513,
        "Composition",
        "Composition: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Composition: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Composition: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Composition\nclass Engine {\n  start(): string { return \"vroom\"; }\n}\nclass Car {\n  constructor(private engine: Engine) {}\n  start(): string { return this.engine.start(); }\n}\nconsole.log(new Car(new Engine()).start());",
        "vroom",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(514,
        "Mixins",
        "Mixins: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Mixins: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Mixins: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mixins\ntype Constructor = new (...args: any[]) => {};\nfunction Timestamped<T extends Constructor>(Base: T) {\n  return class extends Base {\n    timestamp = 123;\n  };\n}\nclass Message { text = \"hello\"; }\nconst TimestampedMessage = Timestamped(Message);\nconst item = new TimestampedMessage();\nconsole.log(item.text, item.timestamp);",
        "hello 123",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Mixins» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(515,
        "Class Decorators",
        "Class Decorators: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Decorators: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Decorators: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Decorators\nfunction logged(value: Function, context: ClassDecoratorContext) {\n  console.log(\"decorated\", context.name);\n}\n@logged\nclass Service {}\nconsole.log(new Service() instanceof Service);",
        "decorated Service\ntrue",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Decorators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(516,
        "Class Best Practices",
        "Class Best Practices: کلاس‌ها در TypeScript مدل‌سازی شیءگرا با نوع‌های دقیق، access modifierها، ارث‌بری و قراردادهای interface را فراهم می‌کنند.",
        ["Class Best Practices: هر کلاس می‌تواند ویژگی، متد، constructor، getter/setter، عضو static و modifierهایی مانند public، private، protected و readonly داشته باشد.", "Class Best Practices: ارث‌بری با extends و super، کلاس‌های abstract، پیاده‌سازی interface، composition و mixin الگوهای طراحی شیءگرا را کامل می‌کنند.", "این درس بخشی از «25. Classes and Object-Oriented Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Best Practices\nclass User {\n  constructor(public readonly id: number, public name: string) {}\n}\nconsole.log(new User(1, \"Ali\").name);",
        "Ali",
        "برای پنهان‌سازی وضعیت داخلی از private استفاده کن و به‌جای سلسله‌مراتب عمیق ارث‌بری، composition را ترجیح بده. (تمرین «Class Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
