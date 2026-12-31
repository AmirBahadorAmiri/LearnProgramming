(function () {
    const add = typescriptGroup("01. TypeScript Introduction");

    add(1,
        "What is TypeScript?",
        "What is TypeScript?: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["What is TypeScript?: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "What is TypeScript?: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// What is TypeScript?\ninterface User { id: number; name: string; }\nconst user: User = { id: 1, name: \"Ali\" };\nconsole.log(\"TypeScript:\", user.name, user.id);",
        "TypeScript: Ali 1",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «What is TypeScript?» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(2,
        "History of TypeScript",
        "History of TypeScript: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["History of TypeScript: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "History of TypeScript: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// History of TypeScript\nconst year = 2012;\nconst company = \"Microsoft\";\nconsole.log(\"TypeScript\", year, \"by\", company);",
        "TypeScript 2012 by Microsoft",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «History of TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(3,
        "TypeScript and Microsoft",
        "TypeScript and Microsoft: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript and Microsoft: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript and Microsoft: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript and Microsoft\nconst year = 2012;\nconst company = \"Microsoft\";\nconsole.log(\"TypeScript\", year, \"by\", company);",
        "TypeScript 2012 by Microsoft",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript and Microsoft» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(4,
        "TypeScript Features",
        "TypeScript Features: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript Features: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript Features: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Features\nfunction double(value: number): number {\n  return value * 2;\n}\nconsole.log(double(21));",
        "42",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript Features» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(5,
        "TypeScript Advantages",
        "TypeScript Advantages: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript Advantages: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript Advantages: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Advantages\nfunction double(value: number): number {\n  return value * 2;\n}\nconsole.log(double(21));",
        "42",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript Advantages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(6,
        "TypeScript Disadvantages",
        "TypeScript Disadvantages: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript Disadvantages: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript Disadvantages: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Disadvantages\n// TypeScript needs a compile step before JavaScript runs\nconst message: string = \"Compile step required\";\nconsole.log(message);",
        "Compile step required",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript Disadvantages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(7,
        "TypeScript vs JavaScript",
        "TypeScript vs JavaScript: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript vs JavaScript: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript vs JavaScript: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript vs JavaScript\ninterface User { id: number; name: string; }\nconst user: User = { id: 1, name: \"Ali\" };\nconsole.log(\"TypeScript:\", user.name, user.id);",
        "TypeScript: Ali 1",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript vs JavaScript» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(8,
        "TypeScript vs Other Programming Languages",
        "TypeScript vs Other Programming Languages: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript vs Other Programming Languages: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript vs Other Programming Languages: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript vs Other Programming Languages\ninterface User { id: number; name: string; }\nconst user: User = { id: 1, name: \"Ali\" };\nconsole.log(\"TypeScript:\", user.name, user.id);",
        "TypeScript: Ali 1",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript vs Other Programming Languages» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(9,
        "Static Typing",
        "Static Typing: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["Static Typing: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "Static Typing: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Static Typing\nlet typed: number = 5;\nlet dynamicValue: any = 5;\ndynamicValue = \"text\";\nconsole.log(typed + 1, dynamicValue);",
        "6 text",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «Static Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(10,
        "Dynamic Typing",
        "Dynamic Typing: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["Dynamic Typing: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "Dynamic Typing: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dynamic Typing\nlet typed: number = 5;\nlet dynamicValue: any = 5;\ndynamicValue = \"text\";\nconsole.log(typed + 1, dynamicValue);",
        "6 text",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «Dynamic Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(11,
        "Type Checking",
        "Type Checking: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["Type Checking: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "Type Checking: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Checking\n// Compile-time: const n: number = \"x\" is rejected\nconst n: number = 10;\nconsole.log(\"Runtime value:\", n);",
        "Runtime value: 10",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «Type Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(12,
        "Compile-Time and Runtime",
        "Compile-Time and Runtime: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["Compile-Time and Runtime: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "Compile-Time and Runtime: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Compile-Time and Runtime\n// Compile-time: const n: number = \"x\" is rejected\nconst n: number = 10;\nconsole.log(\"Runtime value:\", n);",
        "Runtime value: 10",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «Compile-Time and Runtime» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(13,
        "TypeScript Use Cases",
        "TypeScript Use Cases: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript Use Cases: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript Use Cases: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Use Cases\ntype Page = \"home\" | \"about\";\nconst page: Page = \"home\";\nconsole.log(\"Page:\", page);",
        "Page: home",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript Use Cases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(14,
        "TypeScript Ecosystem",
        "TypeScript Ecosystem: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript Ecosystem: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript Ecosystem: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Ecosystem\ninterface User { id: number; name: string; }\nconst user: User = { id: 1, name: \"Ali\" };\nconsole.log(\"TypeScript:\", user.name, user.id);",
        "TypeScript: Ali 1",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript Ecosystem» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(15,
        "TypeScript Learning Path",
        "TypeScript Learning Path: TypeScript یک سوپرست نوع‌دار برای جاوااسکریپت است که خطاها را پیش از اجرا پیدا می‌کند و در نهایت به جاوااسکریپت کامپایل می‌شود.",
        ["TypeScript Learning Path: TypeScript توسط مایکروسافت توسعه یافته و در پروژه‌های بزرگ به خوانایی، ابزار دقیق‌تر و نگهداری بهتر کمک می‌کند.", "TypeScript Learning Path: این زبان به‌جای جایگزینی جاوااسکریپت، روی آن نوع‌ها و قابلیت‌های مدرن اضافه می‌کند و در مرورگر، Node.js و فریم‌ورک‌ها استفاده می‌شود.", "این درس بخشی از «01. TypeScript Introduction» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Learning Path\ninterface User { id: number; name: string; }\nconst user: User = { id: 1, name: \"Ali\" };\nconsole.log(\"TypeScript:\", user.name, user.id);",
        "TypeScript: Ali 1",
        "هر مفهوم را با یک قطعه‌کد کوچک TypeScript بنویس و خروجی JavaScript کامپایل‌شده را با دقت بررسی کن. (تمرین «TypeScript Learning Path» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
