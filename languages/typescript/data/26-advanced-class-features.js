(function () {
    const add = typescriptGroup("26. Advanced Class Features");

    add(517,
        "Generic Classes",
        "Generic Classes: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Generic Classes: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Generic Classes: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Classes\nclass Repository<T> {\n  protected items: T[] = [];\n  add(item: T): void { this.items.push(item); }\n  all(): T[] { return this.items; }\n}\nclass UserRepository extends Repository<{ name: string }> {\n  find(name: string) { return this.items.find(user => user.name === name); }\n}\nconst repo = new UserRepository();\nrepo.add({ name: \"Ali\" });\nconsole.log(repo.find(\"Ali\")?.name);",
        "Ali",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Generic Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(518,
        "Generic Class Inheritance",
        "Generic Class Inheritance: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Generic Class Inheritance: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Generic Class Inheritance: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Class Inheritance\nclass Repository<T> {\n  protected items: T[] = [];\n  add(item: T): void { this.items.push(item); }\n  all(): T[] { return this.items; }\n}\nclass UserRepository extends Repository<{ name: string }> {\n  find(name: string) { return this.items.find(user => user.name === name); }\n}\nconst repo = new UserRepository();\nrepo.add({ name: \"Ali\" });\nconsole.log(repo.find(\"Ali\")?.name);",
        "Ali",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Generic Class Inheritance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(519,
        "Generic Class Methods",
        "Generic Class Methods: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Generic Class Methods: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Generic Class Methods: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Class Methods\nclass Repository<T> {\n  protected items: T[] = [];\n  add(item: T): void { this.items.push(item); }\n  all(): T[] { return this.items; }\n}\nclass UserRepository extends Repository<{ name: string }> {\n  find(name: string) { return this.items.find(user => user.name === name); }\n}\nconst repo = new UserRepository();\nrepo.add({ name: \"Ali\" });\nconsole.log(repo.find(\"Ali\")?.name);",
        "Ali",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Generic Class Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(520,
        "Class Types",
        "Class Types: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Class Types: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Class Types: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Types\ntype UserConstructor = new (name: string) => { name: string };\nconst User: UserConstructor = class {\n  constructor(public name: string) {}\n};\nconst user: InstanceType<typeof User> = new User(\"Ali\");\nconsole.log(user.name);",
        "Ali",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Class Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(521,
        "Constructor Types",
        "Constructor Types: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Constructor Types: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Constructor Types: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Constructor Types\ntype UserConstructor = new (name: string) => { name: string };\nconst User: UserConstructor = class {\n  constructor(public name: string) {}\n};\nconst user: InstanceType<typeof User> = new User(\"Ali\");\nconsole.log(user.name);",
        "Ali",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Constructor Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(522,
        "Instance Types",
        "Instance Types: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Instance Types: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Instance Types: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Instance Types\ntype UserConstructor = new (name: string) => { name: string };\nconst User: UserConstructor = class {\n  constructor(public name: string) {}\n};\nconst user: InstanceType<typeof User> = new User(\"Ali\");\nconsole.log(user.name);",
        "Ali",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Instance Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(523,
        "Static Members",
        "Static Members: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Static Members: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Static Members: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Members\nclass Counter {\n  static total = 0;\n  static increment(): number { return ++Counter.total; }\n}\nconsole.log(Counter.increment(), Counter.total);",
        "1 1",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Static Members» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(524,
        "Private Identifiers",
        "Private Identifiers: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Private Identifiers: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Private Identifiers: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Private Identifiers\nclass Secret {\n  #value = 42;\n  reveal(): number { return this.#value; }\n}\nconsole.log(new Secret().reveal());",
        "42",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Private Identifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(525,
        "ECMAScript Private Fields",
        "ECMAScript Private Fields: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["ECMAScript Private Fields: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "ECMAScript Private Fields: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ECMAScript Private Fields\nclass Secret {\n  #value = 42;\n  reveal(): number { return this.#value; }\n}\nconsole.log(new Secret().reveal());",
        "42",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «ECMAScript Private Fields» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(526,
        "TypeScript private vs JavaScript #",
        "TypeScript private vs JavaScript #: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["TypeScript private vs JavaScript #: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "TypeScript private vs JavaScript #: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript private vs JavaScript #\nclass Secret {\n  #value = 42;\n  reveal(): number { return this.#value; }\n}\nconsole.log(new Secret().reveal());",
        "42",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «TypeScript private vs JavaScript #» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(527,
        "Class Initialization",
        "Class Initialization: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Class Initialization: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Class Initialization: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Initialization\nclass User {\n  name: string;\n  nickname!: string;\n  constructor(name: string) { this.name = name; }\n}\nconst user = new User(\"Ali\");\nuser.nickname = \"A\";\nconsole.log(user.name, user.nickname);",
        "Ali A",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Class Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(528,
        "Strict Property Initialization",
        "Strict Property Initialization: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Strict Property Initialization: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Strict Property Initialization: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Strict Property Initialization\nclass User {\n  name: string;\n  nickname!: string;\n  constructor(name: string) { this.name = name; }\n}\nconst user = new User(\"Ali\");\nuser.nickname = \"A\";\nconsole.log(user.name, user.nickname);",
        "Ali A",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Strict Property Initialization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(529,
        "Definite Assignment",
        "Definite Assignment: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Definite Assignment: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Definite Assignment: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Definite Assignment\nclass User {\n  name: string;\n  nickname!: string;\n  constructor(name: string) { this.name = name; }\n}\nconst user = new User(\"Ali\");\nuser.nickname = \"A\";\nconsole.log(user.name, user.nickname);",
        "Ali A",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Definite Assignment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(530,
        "Abstract Constructors",
        "Abstract Constructors: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Abstract Constructors: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Abstract Constructors: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Abstract Constructors\ntype ShapeConstructor = abstract new (size: number) => { area(): number };\nfunction describe(ctor: ShapeConstructor, size: number): string {\n  return ctor.name + \":\" + size;\n}\nabstract class Shape {\n  constructor(protected size: number) {}\n  abstract area(): number;\n}\nconsole.log(describe(Shape, 2));",
        "Shape:2",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Abstract Constructors» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(531,
        "Class Heritage",
        "Class Heritage: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Class Heritage: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Class Heritage: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Heritage\nclass Base {\n  kind = \"base\";\n}\nclass Child extends Base {\n  role = \"child\";\n}\nconst child = new Child();\nconsole.log(child.kind, child.role);",
        "base child",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Class Heritage» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(532,
        "Class Expressions and Mixins",
        "Class Expressions and Mixins: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Class Expressions and Mixins: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Class Expressions and Mixins: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Expressions and Mixins\ntype Ctor = new (...args: any[]) => {};\nfunction Tagged<T extends Ctor>(Base: T) {\n  return class extends Base { tag = \"tagged\"; };\n}\nconst TaggedPoint = Tagged(class { x = 1; });\nconst point = new TaggedPoint();\nconsole.log(point.x, point.tag);",
        "1 tagged",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Class Expressions and Mixins» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(533,
        "Class Design Patterns",
        "Class Design Patterns: ویژگی‌های پیشرفتهٔ کلاس‌ها شامل generic class، اعضای private واقعی، مقداردهی قطعی و قراردادهای abstract است.",
        ["Class Design Patterns: کلاس‌های generic و ارث‌بری آن‌ها کدهای قابل استفادهٔ مجدد می‌سازند و typeهای constructor و instance شکل سازنده و نمونه را توصیف می‌کنند.", "Class Design Patterns: فیلد #private در زمان اجرا واقعاً خصوصی است، definite assignment با ! مقداردهی خارج از constructor را ممکن می‌کند و abstract constructor نوع سازندهٔ انتزاعی را مدل می‌کند.", "این درس بخشی از «26. Advanced Class Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Class Design Patterns\nclass AppConfig {\n  private static instance: AppConfig;\n  private constructor() {}\n  static getInstance(): AppConfig {\n    return AppConfig.instance ??= new AppConfig();\n  }\n}\nconsole.log(AppConfig.getInstance() === AppConfig.getInstance());",
        "true",
        "برای وضعیت داخلی از #private و برای وابستگی‌ها از composition و تزریق وابستگی استفاده کن. (تمرین «Class Design Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
