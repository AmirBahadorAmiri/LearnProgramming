(function () {
    const add = jsGroup("16. JavaScript Object-Oriented Programming");

    add(526,
        "Introduction to OOP",
        "این درس به موضوع «Introduction to OOP» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Introduction to OOP: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to OOP: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nconsole.log(new Animal('Cat').speak());\n// JavaScript lesson 526: Introduction to OOP",
        "خروجی نمونه:\nCat makes a sound\nنکته: خروجی مثال درس «Introduction to OOP» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(527,
        "Objects and Classes",
        "این درس به موضوع «Objects and Classes» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Objects and Classes: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Objects and Classes: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class User {\n  constructor(name) { this.name = name; }\n}\nconst user = new User('Sara');\nconsole.log(user instanceof User, user.name);\n// JavaScript lesson 527: Objects and Classes",
        "خروجی نمونه:\ntrue Sara\nنکته: خروجی مثال درس «Objects and Classes» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(528,
        "Constructor Functions",
        "این درس به موضوع «Constructor Functions» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Constructor Functions: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Constructor Functions: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Person(name, age) {\n  this.name = name;\n  this.age = age;\n}\nconst p = new Person('Ali', 30);\nconsole.log(p.name, p.age, p instanceof Person);\n// JavaScript lesson 528: Constructor Functions",
        "خروجی نمونه:\nAli 30 true\nنکته: خروجی مثال درس «Constructor Functions» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(529,
        "Creating Objects with Constructors",
        "این درس به موضوع «Creating Objects with Constructors» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Creating Objects with Constructors: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Creating Objects with Constructors: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Person(name, age) {\n  this.name = name;\n  this.age = age;\n}\nconst p = new Person('Ali', 30);\nconsole.log(p.name, p.age, p instanceof Person);\n// JavaScript lesson 529: Creating Objects with Constructors",
        "خروجی نمونه:\nAli 30 true\nنکته: خروجی مثال درس «Creating Objects with Constructors» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(530,
        "new Operator",
        "این درس به موضوع «new Operator» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["new Operator: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "new Operator: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Box(value) {\n  this.value = value;\n}\nconst box = new Box(42);\nconsole.log(box.value, box instanceof Box);\n// JavaScript lesson 530: new Operator",
        "خروجی نمونه:\n42 true\nنکته: خروجی مثال درس «new Operator» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(531,
        "Constructor Parameters",
        "این درس به موضوع «Constructor Parameters» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Constructor Parameters: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Constructor Parameters: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Person(name, age) {\n  this.name = name;\n  this.age = age;\n}\nconst p = new Person('Ali', 30);\nconsole.log(p.name, p.age, p instanceof Person);\n// JavaScript lesson 531: Constructor Parameters",
        "خروجی نمونه:\nAli 30 true\nنکته: خروجی مثال درس «Constructor Parameters» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(532,
        "Constructor Properties",
        "این درس به موضوع «Constructor Properties» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Constructor Properties: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Constructor Properties: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Person(name, age) {\n  this.name = name;\n  this.age = age;\n}\nconst p = new Person('Ali', 30);\nconsole.log(p.name, p.age, p instanceof Person);\n// JavaScript lesson 532: Constructor Properties",
        "خروجی نمونه:\nAli 30 true\nنکته: خروجی مثال درس «Constructor Properties» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(533,
        "Prototype",
        "این درس به موضوع «Prototype» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Prototype: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Prototype: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Person(name) { this.name = name; }\nPerson.prototype.greet = function () { return 'Hi ' + this.name; };\nconst user = new Person('Sara');\nconsole.log(user.greet());\nconsole.log(Object.getPrototypeOf(user) === Person.prototype);\n// JavaScript lesson 533: Prototype",
        "خروجی نمونه:\nHi Sara\ntrue\nنکته: خروجی مثال درس «Prototype» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(534,
        "Prototype Chain",
        "این درس به موضوع «Prototype Chain» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Prototype Chain: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Prototype Chain: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Person(name) { this.name = name; }\nPerson.prototype.greet = function () { return 'Hi ' + this.name; };\nconst user = new Person('Sara');\nconsole.log(user.greet());\nconsole.log(Object.getPrototypeOf(user) === Person.prototype);\n// JavaScript lesson 534: Prototype Chain",
        "خروجی نمونه:\nHi Sara\ntrue\nنکته: خروجی مثال درس «Prototype Chain» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(535,
        "Object Prototypes",
        "این درس به موضوع «Object Prototypes» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Object Prototypes: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Prototypes: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Person(name) { this.name = name; }\nPerson.prototype.greet = function () { return 'Hi ' + this.name; };\nconst user = new Person('Sara');\nconsole.log(user.greet());\nconsole.log(Object.getPrototypeOf(user) === Person.prototype);\n// JavaScript lesson 535: Object Prototypes",
        "خروجی نمونه:\nHi Sara\ntrue\nنکته: خروجی مثال درس «Object Prototypes» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(536,
        "Prototype Inheritance",
        "این درس به موضوع «Prototype Inheritance» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Prototype Inheritance: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Prototype Inheritance: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const base = { greet() { return 'hello'; } };\nconst derived = Object.create(base);\nderived.name = 'child';\nconsole.log(derived.greet(), derived.name);\n// JavaScript lesson 536: Prototype Inheritance",
        "خروجی نمونه:\nhello child\nنکته: خروجی مثال درس «Prototype Inheritance» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(537,
        "Object.create()",
        "این درس به موضوع «Object.create()» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Object.create(): مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object.create(): زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const parent = { role: 'user' };\nconst child = Object.create(parent, { name: { value: 'Sara', enumerable: true } });\nconsole.log(child.name, child.role);\n// JavaScript lesson 537: Object.create()",
        "خروجی نمونه:\nSara user\nنکته: خروجی مثال درس «Object.create()» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(538,
        "Property Inheritance",
        "این درس به موضوع «Property Inheritance» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Property Inheritance: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Property Inheritance: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const base = { greet() { return 'hello'; } };\nconst derived = Object.create(base);\nderived.name = 'child';\nconsole.log(derived.greet(), derived.name);\n// JavaScript lesson 538: Property Inheritance",
        "خروجی نمونه:\nhello child\nنکته: خروجی مثال درس «Property Inheritance» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(539,
        "Method Inheritance",
        "این درس به موضوع «Method Inheritance» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Method Inheritance: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Method Inheritance: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const base = { greet() { return 'hello'; } };\nconst derived = Object.create(base);\nderived.name = 'child';\nconsole.log(derived.greet(), derived.name);\n// JavaScript lesson 539: Method Inheritance",
        "خروجی نمونه:\nhello child\nنکته: خروجی مثال درس «Method Inheritance» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(540,
        "Prototype Methods",
        "این درس به موضوع «Prototype Methods» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Prototype Methods: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Prototype Methods: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const base = { greet() { return 'hello'; } };\nconst derived = Object.create(base);\nderived.name = 'child';\nconsole.log(derived.greet(), derived.name);\n// JavaScript lesson 540: Prototype Methods",
        "خروجی نمونه:\nhello child\nنکته: خروجی مثال درس «Prototype Methods» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(541,
        "Constructor Property",
        "این درس به موضوع «Constructor Property» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Constructor Property: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Constructor Property: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "function Car() {}\nconst car = new Car();\nconsole.log(car.constructor === Car);\nconsole.log(Car.prototype.constructor === Car);\n// JavaScript lesson 541: Constructor Property",
        "خروجی نمونه:\ntrue\ntrue\nنکته: خروجی مثال درس «Constructor Property» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(542,
        "Object Delegation",
        "این درس به موضوع «Object Delegation» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Object Delegation: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Delegation: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const base = { greet() { return 'hello'; } };\nconst derived = Object.create(base);\nderived.name = 'child';\nconsole.log(derived.greet(), derived.name);\n// JavaScript lesson 542: Object Delegation",
        "خروجی نمونه:\nhello child\nنکته: خروجی مثال درس «Object Delegation» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(543,
        "Classes",
        "این درس به موضوع «Classes» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Classes: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Classes: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Book {\n  constructor(title) {\n    this.title = title;\n  }\n}\nconst book = new Book('JavaScript');\nconsole.log(book.title);\n// JavaScript lesson 543: Classes",
        "خروجی نمونه:\nJavaScript\nنکته: خروجی مثال درس «Classes» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(544,
        "Class Declarations",
        "این درس به موضوع «Class Declarations» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Declarations: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Declarations: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Book {\n  constructor(title) {\n    this.title = title;\n  }\n}\nconst book = new Book('JavaScript');\nconsole.log(book.title);\n// JavaScript lesson 544: Class Declarations",
        "خروجی نمونه:\nJavaScript\nنکته: خروجی مثال درس «Class Declarations» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(545,
        "Class Expressions",
        "این درس به موضوع «Class Expressions» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Expressions: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Expressions: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const Greeter = class {\n  greet(name) { return 'Hello ' + name; }\n};\nconsole.log(new Greeter().greet('Sara'));\n// JavaScript lesson 545: Class Expressions",
        "خروجی نمونه:\nHello Sara\nنکته: خروجی مثال درس «Class Expressions» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(546,
        "Class Constructors",
        "این درس به موضوع «Class Constructors» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Constructors: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Constructors: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Product {\n  constructor(name, price) {\n    this.name = name;\n    this.price = price;\n  }\n}\nconsole.log(new Product('Pen', 5));\n// JavaScript lesson 546: Class Constructors",
        "خروجی نمونه:\nProduct { name: 'Pen', price: 5 }\nنکته: خروجی مثال درس «Class Constructors» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(547,
        "Class Methods",
        "این درس به موضوع «Class Methods» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Methods: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Methods: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Counter {\n  constructor() { this.count = 0; }\n  increment() { this.count++; return this.count; }\n}\nconst c = new Counter();\nconsole.log(c.increment(), c.increment());\n// JavaScript lesson 547: Class Methods",
        "خروجی نمونه:\n1 2\nنکته: خروجی مثال درس «Class Methods» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(548,
        "Instance Methods",
        "این درس به موضوع «Instance Methods» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Instance Methods: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Instance Methods: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Counter {\n  constructor() { this.count = 0; }\n  increment() { this.count++; return this.count; }\n}\nconst c = new Counter();\nconsole.log(c.increment(), c.increment());\n// JavaScript lesson 548: Instance Methods",
        "خروجی نمونه:\n1 2\nنکته: خروجی مثال درس «Instance Methods» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(549,
        "Static Methods",
        "این درس به موضوع «Static Methods» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Static Methods: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Static Methods: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class MathUtil {\n  static version = '1.0';\n  static double(n) { return n * 2; }\n  static { this.loaded = true; }\n}\nconsole.log(MathUtil.double(5), MathUtil.version, MathUtil.loaded);\n// JavaScript lesson 549: Static Methods",
        "خروجی نمونه:\n10 1.0 true\nنکته: خروجی مثال درس «Static Methods» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(550,
        "Static Properties",
        "این درس به موضوع «Static Properties» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Static Properties: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Static Properties: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class MathUtil {\n  static version = '1.0';\n  static double(n) { return n * 2; }\n  static { this.loaded = true; }\n}\nconsole.log(MathUtil.double(5), MathUtil.version, MathUtil.loaded);\n// JavaScript lesson 550: Static Properties",
        "خروجی نمونه:\n10 1.0 true\nنکته: خروجی مثال درس «Static Properties» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(551,
        "Private Fields",
        "این درس به موضوع «Private Fields» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Private Fields: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Private Fields: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Counter {\n  #count = 0;\n  #step() { return this.#count++; }\n  next() { return this.#step(); }\n}\nconst c = new Counter();\nconsole.log(c.next(), c.next());\n// JavaScript lesson 551: Private Fields",
        "خروجی نمونه:\n0 1\nنکته: خروجی مثال درس «Private Fields» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(552,
        "Private Methods",
        "این درس به موضوع «Private Methods» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Private Methods: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Private Methods: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Counter {\n  #count = 0;\n  #step() { return this.#count++; }\n  next() { return this.#step(); }\n}\nconst c = new Counter();\nconsole.log(c.next(), c.next());\n// JavaScript lesson 552: Private Methods",
        "خروجی نمونه:\n0 1\nنکته: خروجی مثال درس «Private Methods» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(553,
        "Public Fields",
        "این درس به موضوع «Public Fields» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Public Fields: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Public Fields: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class User {\n  name = 'Guest';\n  active = true;\n}\nconst user = new User();\nconsole.log(user.name, user.active);\n// JavaScript lesson 553: Public Fields",
        "خروجی نمونه:\nGuest true\nنکته: خروجی مثال درس «Public Fields» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(554,
        "Getters and Setters in Classes",
        "این درس به موضوع «Getters and Setters in Classes» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Getters and Setters in Classes: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Getters and Setters in Classes: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Book {\n  constructor(title) {\n    this.title = title;\n  }\n}\nconst book = new Book('JavaScript');\nconsole.log(book.title);\n// JavaScript lesson 554: Getters and Setters in Classes",
        "خروجی نمونه:\nJavaScript\nنکته: خروجی مثال درس «Getters and Setters in Classes» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(555,
        "Class Inheritance",
        "این درس به موضوع «Class Inheritance» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Inheritance: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Inheritance: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nclass Dog extends Animal {\n  speak() { return super.speak() + ' (woof)'; }\n}\nconsole.log(new Dog('Rex').speak());\n// JavaScript lesson 555: Class Inheritance",
        "خروجی نمونه:\nRex makes a sound (woof)\nنکته: خروجی مثال درس «Class Inheritance» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(556,
        "extends Keyword",
        "این درس به موضوع «extends Keyword» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["extends Keyword: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "extends Keyword: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nclass Dog extends Animal {\n  speak() { return super.speak() + ' (woof)'; }\n}\nconsole.log(new Dog('Rex').speak());\n// JavaScript lesson 556: extends Keyword",
        "خروجی نمونه:\nRex makes a sound (woof)\nنکته: خروجی مثال درس «extends Keyword» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(557,
        "super Keyword",
        "این درس به موضوع «super Keyword» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["super Keyword: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "super Keyword: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nclass Dog extends Animal {\n  speak() { return super.speak() + ' (woof)'; }\n}\nconsole.log(new Dog('Rex').speak());\n// JavaScript lesson 557: super Keyword",
        "خروجی نمونه:\nRex makes a sound (woof)\nنکته: خروجی مثال درس «super Keyword» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(558,
        "Method Overriding",
        "این درس به موضوع «Method Overriding» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Method Overriding: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Method Overriding: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nclass Dog extends Animal {\n  speak() { return super.speak() + ' (woof)'; }\n}\nconsole.log(new Dog('Rex').speak());\n// JavaScript lesson 558: Method Overriding",
        "خروجی نمونه:\nRex makes a sound (woof)\nنکته: خروجی مثال درس «Method Overriding» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(559,
        "Inheritance Chains",
        "این درس به موضوع «Inheritance Chains» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Inheritance Chains: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Inheritance Chains: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nclass Dog extends Animal {\n  speak() { return super.speak() + ' (woof)'; }\n}\nconsole.log(new Dog('Rex').speak());\n// JavaScript lesson 559: Inheritance Chains",
        "خروجی نمونه:\nRex makes a sound (woof)\nنکته: خروجی مثال درس «Inheritance Chains» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(560,
        "Encapsulation",
        "این درس به موضوع «Encapsulation» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Encapsulation: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Encapsulation: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Account {\n  #balance = 0;\n  deposit(amount) { this.#balance += amount; }\n  get balance() { return this.#balance; }\n}\nconst account = new Account();\naccount.deposit(100);\nconsole.log(account.balance);\n// JavaScript lesson 560: Encapsulation",
        "خروجی نمونه:\n100\nنکته: خروجی مثال درس «Encapsulation» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(561,
        "Abstraction",
        "این درس به موضوع «Abstraction» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Abstraction: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Abstraction: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class CoffeeMachine {\n  #brew() { return 'coffee'; }\n  make() { return 'Making ' + this.#brew(); }\n}\nconsole.log(new CoffeeMachine().make());\n// JavaScript lesson 561: Abstraction",
        "خروجی نمونه:\nMaking coffee\nنکته: خروجی مثال درس «Abstraction» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(562,
        "Polymorphism",
        "این درس به موضوع «Polymorphism» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Polymorphism: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Polymorphism: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Shape { area() { return 0; } }\nclass Circle extends Shape {\n  constructor(r) { super(); this.r = r; }\n  area() { return Math.PI * this.r ** 2; }\n}\nconst shapes = [new Shape(), new Circle(2)];\nconsole.log(shapes.map(s => s.area()));\n// JavaScript lesson 562: Polymorphism",
        "خروجی نمونه:\n[ 0, 12.566370614359172 ]\nنکته: خروجی مثال درس «Polymorphism» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(563,
        "Composition",
        "این درس به موضوع «Composition» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Composition: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Composition: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const canFly = Base => class extends Base {\n  fly() { return 'flying'; }\n};\nclass Bird { speak() { return 'tweet'; } }\nclass FlyingBird extends canFly(Bird) {}\nconst b = new FlyingBird();\nconsole.log(b.speak(), b.fly());\n// JavaScript lesson 563: Composition",
        "خروجی نمونه:\ntweet flying\nنکته: خروجی مثال درس «Composition» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(564,
        "Mixins",
        "این درس به موضوع «Mixins» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Mixins: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Mixins: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "const canFly = Base => class extends Base {\n  fly() { return 'flying'; }\n};\nclass Bird { speak() { return 'tweet'; } }\nclass FlyingBird extends canFly(Bird) {}\nconst b = new FlyingBird();\nconsole.log(b.speak(), b.fly());\n// JavaScript lesson 564: Mixins",
        "خروجی نمونه:\ntweet flying\nنکته: خروجی مثال درس «Mixins» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(565,
        "Built-in Class Inheritance",
        "این درس به موضوع «Built-in Class Inheritance» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Built-in Class Inheritance: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Built-in Class Inheritance: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' makes a sound'; }\n}\nclass Dog extends Animal {\n  speak() { return super.speak() + ' (woof)'; }\n}\nconsole.log(new Dog('Rex').speak());\n// JavaScript lesson 565: Built-in Class Inheritance",
        "خروجی نمونه:\nRex makes a sound (woof)\nنکته: خروجی مثال درس «Built-in Class Inheritance» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(566,
        "instanceof Operator",
        "این درس به موضوع «instanceof Operator» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["instanceof Operator: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "instanceof Operator: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Parent {}\nclass Child extends Parent {}\nconst child = new Child();\nconsole.log(child instanceof Child, child instanceof Parent, child instanceof Object);\n// JavaScript lesson 566: instanceof Operator",
        "خروجی نمونه:\ntrue true true\nنکته: خروجی مثال درس «instanceof Operator» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(567,
        "Class Initialization",
        "این درس به موضوع «Class Initialization» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Initialization: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Initialization: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class Config {\n  constructor(options = {}) {\n    this.options = options;\n  }\n}\nconsole.log(new Config({ debug: true }));\n// JavaScript lesson 567: Class Initialization",
        "خروجی نمونه:\nConfig { options: { debug: true } }\nنکته: خروجی مثال درس «Class Initialization» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(568,
        "Class Static Initialization Blocks",
        "این درس به موضوع «Class Static Initialization Blocks» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Static Initialization Blocks: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Static Initialization Blocks: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class MathUtil {\n  static version = '1.0';\n  static double(n) { return n * 2; }\n  static { this.loaded = true; }\n}\nconsole.log(MathUtil.double(5), MathUtil.version, MathUtil.loaded);\n// JavaScript lesson 568: Class Static Initialization Blocks",
        "خروجی نمونه:\n10 1.0 true\nنکته: خروجی مثال درس «Class Static Initialization Blocks» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(569,
        "Class Fields",
        "این درس به موضوع «Class Fields» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["Class Fields: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "Class Fields: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class User {\n  name = 'Guest';\n  active = true;\n}\nconst user = new User();\nconsole.log(user.name, user.active);\n// JavaScript lesson 569: Class Fields",
        "خروجی نمونه:\nGuest true\nنکته: خروجی مثال درس «Class Fields» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

    add(570,
        "OOP Design Principles",
        "این درس به موضوع «OOP Design Principles» در بخش برنامه‌نویسی شیءگرا می‌پردازد. مفاهیم کلاس، سازنده، پروتوتایپ، ارث‌بری، متدها، فیلدهای خصوصی و اصول طراحی شیءگرا را تمرین می‌کنید.",
        ["OOP Design Principles: مفهوم شیءگرای موردنظر را در یک کلاس یا سازنده پیاده‌سازی کنید. در قالب مثال درس جاری تمرین می‌شود.", "OOP Design Principles: زنجیره پروتوتایپ و رفتار super و this را دقیق دنبال کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک سلسله‌مراتب کلاسی کوچک بسازید و متد بازنویسی‌شده را آزمایش کنید."],
        "class UserRepository {\n  constructor(users = []) { this.users = users; }\n  add(user) { this.users.push(user); }\n  findByEmail(email) { return this.users.find(u => u.email === email); }\n}\nconst repo = new UserRepository();\nrepo.add({ name: 'Sara', email: 's@example.com' });\nconsole.log(repo.findByEmail('s@example.com').name);\n// JavaScript lesson 570: OOP Design Principles",
        "خروجی نمونه:\nSara\nنکته: خروجی مثال درس «OOP Design Principles» را با مفهوم آن مقایسه کنید.",
        "ترکیب (composition) را بر ارث‌بری عمیق ترجیح دهید و جزئیات داخلی را با فیلد خصوصی محدود کنید.",
        "javascript");

})();
