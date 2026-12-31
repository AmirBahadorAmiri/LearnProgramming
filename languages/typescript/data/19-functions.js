(function () {
    const add = typescriptGroup("19. Functions");

    add(345,
        "Introduction to Functions",
        "Introduction to Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Introduction to Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Introduction to Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Functions\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Introduction to Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(346,
        "Function Declarations",
        "Function Declarations: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Declarations: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Declarations: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Declarations\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(347,
        "Function Expressions",
        "Function Expressions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Expressions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Expressions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Expressions\nconst multiply = function (a: number, b: number): number {\n  return a * b;\n};\nconsole.log(multiply(4, 5));",
        "20",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(348,
        "Arrow Functions",
        "Arrow Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Arrow Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Arrow Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Arrow Functions\nconst square = (value: number): number => value * value;\nconsole.log(square(6));",
        "36",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Arrow Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(349,
        "Anonymous Functions",
        "Anonymous Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Anonymous Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Anonymous Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Anonymous Functions\nconst multiply = function (a: number, b: number): number {\n  return a * b;\n};\nconsole.log(multiply(4, 5));",
        "20",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Anonymous Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(350,
        "Named Functions",
        "Named Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Named Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Named Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Named Functions\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Named Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(351,
        "Function Parameters",
        "Function Parameters: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Parameters: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Parameters: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Parameters\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(352,
        "Parameter Type Annotations",
        "Parameter Type Annotations: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Parameter Type Annotations: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Parameter Type Annotations: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parameter Type Annotations\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Parameter Type Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(353,
        "Optional Parameters",
        "Optional Parameters: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Optional Parameters: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Optional Parameters: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Parameters\nfunction greet(name: string, title = \"Mr.\", ...tags: string[]): string {\n  return title + \" \" + name + \" [\" + tags.join(\",\") + \"]\";\n}\nconsole.log(greet(\"Ali\", \"Dr.\", \"ts\", \"web\"));",
        "Dr. Ali [ts,web]",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Optional Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(354,
        "Default Parameters",
        "Default Parameters: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Default Parameters: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Default Parameters: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Default Parameters\nfunction greet(name: string, title = \"Mr.\", ...tags: string[]): string {\n  return title + \" \" + name + \" [\" + tags.join(\",\") + \"]\";\n}\nconsole.log(greet(\"Ali\", \"Dr.\", \"ts\", \"web\"));",
        "Dr. Ali [ts,web]",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Default Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(355,
        "Rest Parameters",
        "Rest Parameters: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Rest Parameters: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Rest Parameters: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Rest Parameters\nfunction greet(name: string, title = \"Mr.\", ...tags: string[]): string {\n  return title + \" \" + name + \" [\" + tags.join(\",\") + \"]\";\n}\nconsole.log(greet(\"Ali\", \"Dr.\", \"ts\", \"web\"));",
        "Dr. Ali [ts,web]",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Rest Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(356,
        "Function Return Types",
        "Function Return Types: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Return Types: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Return Types: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Return Types\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Return Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(357,
        "Void Return Type",
        "Void Return Type: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Void Return Type: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Void Return Type: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Void Return Type\nfunction logMessage(message: string): void {\n  console.log(message);\n}\nlogMessage(\"saved\");",
        "saved",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Void Return Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(358,
        "Never Return Type",
        "Never Return Type: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Never Return Type: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Never Return Type: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Never Return Type\nfunction fail(message: string): never {\n  throw new Error(message);\n}\ntry {\n  fail(\"boom\");\n} catch (error) {\n  console.log((error as Error).message);\n}",
        "boom",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Never Return Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(359,
        "Function Type Expressions",
        "Function Type Expressions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Type Expressions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Type Expressions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Type Expressions\ntype BinaryOperation = (a: number, b: number) => number;\nconst add: BinaryOperation = (a, b) => a + b;\nconsole.log(add(3, 4));",
        "7",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Type Expressions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(360,
        "Function Type Aliases",
        "Function Type Aliases: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Type Aliases: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Type Aliases: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Type Aliases\ntype BinaryOperation = (a: number, b: number) => number;\nconst add: BinaryOperation = (a, b) => a + b;\nconsole.log(add(3, 4));",
        "7",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(361,
        "Call Signatures",
        "Call Signatures: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Call Signatures: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Call Signatures: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Call Signatures\ninterface Calculator { (a: number, b: number): number; }\nconst add: Calculator = (a, b) => a + b;\nconsole.log(add(5, 6));",
        "11",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Call Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(362,
        "Construct Signatures",
        "Construct Signatures: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Construct Signatures: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Construct Signatures: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Construct Signatures\ninterface BoxConstructor { new (value: string): { value: string }; }\nconst Box: BoxConstructor = class { constructor(public value: string) {} };\nconsole.log(new Box(\"ts\").value);",
        "ts",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Construct Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(363,
        "Function Overloads",
        "Function Overloads: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Overloads: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Overloads: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Overloads\nfunction parse(value: string): string;\nfunction parse(value: number): number;\nfunction parse(value: string | number): string | number {\n  return value;\n}\nconsole.log(parse(5));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Overloads» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(364,
        "Overload Signatures",
        "Overload Signatures: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Overload Signatures: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Overload Signatures: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Overload Signatures\nfunction parse(value: string): string;\nfunction parse(value: number): number;\nfunction parse(value: string | number): string | number {\n  return value;\n}\nconsole.log(parse(5));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Overload Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(365,
        "Implementation Signatures",
        "Implementation Signatures: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Implementation Signatures: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Implementation Signatures: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Implementation Signatures\nfunction parse(value: string): string;\nfunction parse(value: number): number;\nfunction parse(value: string | number): string | number {\n  return value;\n}\nconsole.log(parse(5));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Implementation Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(366,
        "Generic Functions",
        "Generic Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Generic Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Generic Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Functions\nfunction first<T>(items: T[]): T | undefined {\n  return items[0];\n}\nconsole.log(first([1, 2, 3]));",
        "1",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Generic Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(367,
        "Function Compatibility",
        "Function Compatibility: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Compatibility: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Compatibility: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Compatibility\ntype Getter = () => string | number;\nconst getter: Getter = () => \"ok\";\nconsole.log(getter());",
        "ok",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(368,
        "Parameter Compatibility",
        "Parameter Compatibility: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Parameter Compatibility: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Parameter Compatibility: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parameter Compatibility\ntype Binary = (a: number, b: number) => number;\nconst double = (a: number) => a * 2;\nconst fn: Binary = double;\nconsole.log(fn(2, 100));",
        "4",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Parameter Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(369,
        "Return Type Compatibility",
        "Return Type Compatibility: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Return Type Compatibility: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Return Type Compatibility: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Return Type Compatibility\ntype Getter = () => string | number;\nconst getter: Getter = () => \"ok\";\nconsole.log(getter());",
        "ok",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Return Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(370,
        "This Parameters",
        "This Parameters: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["This Parameters: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "This Parameters: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// This Parameters\nfunction label(this: { name: string }): string {\n  return this.name;\n}\nconst item = { name: \"Ali\", label };\nconsole.log(item.label());",
        "Ali",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «This Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(371,
        "Typing this in Functions",
        "Typing this in Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Typing this in Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Typing this in Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Typing this in Functions\nfunction label(this: { name: string }): string {\n  return this.name;\n}\nconst item = { name: \"Ali\", label };\nconsole.log(item.label());",
        "Ali",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Typing this in Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(372,
        "Function Contextual Typing",
        "Function Contextual Typing: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Contextual Typing: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Contextual Typing: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Contextual Typing\nconst names = [\"a\", \"b\"].map(name => name.toUpperCase());\nconsole.log(names.join(\",\"));",
        "A,B",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Contextual Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(373,
        "Function Type Inference",
        "Function Type Inference: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Type Inference: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Type Inference: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Type Inference\nfunction add(a: number, b: number): number {\n  return a + b;\n}\nconsole.log(add(2, 3));",
        "5",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(374,
        "Higher-Order Functions",
        "Higher-Order Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Higher-Order Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Higher-Order Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Higher-Order Functions\nfunction apply(value: number, fn: (n: number) => number): number {\n  return fn(value);\n}\nconst double = (n: number) => n * 2;\nconst increment = (n: number) => n + 1;\nconst composed = (n: number) => double(increment(n));\nconsole.log(apply(3, composed));",
        "8",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Higher-Order Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(375,
        "Callback Functions",
        "Callback Functions: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Callback Functions: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Callback Functions: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Callback Functions\nfunction apply(value: number, fn: (n: number) => number): number {\n  return fn(value);\n}\nconst double = (n: number) => n * 2;\nconst increment = (n: number) => n + 1;\nconst composed = (n: number) => double(increment(n));\nconsole.log(apply(3, composed));",
        "8",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Callback Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(376,
        "Function Composition",
        "Function Composition: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Composition: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Composition: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Composition\nfunction apply(value: number, fn: (n: number) => number): number {\n  return fn(value);\n}\nconst double = (n: number) => n * 2;\nconst increment = (n: number) => n + 1;\nconst composed = (n: number) => double(increment(n));\nconsole.log(apply(3, composed));",
        "8",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(377,
        "Function Best Practices",
        "Function Best Practices: توابع واحدهای اصلی سازمان‌دهی کد هستند و TypeScript نوع پارامترها، خروجی، overloadها و callbackها را دقیق توصیف می‌کند.",
        ["Function Best Practices: توابع می‌توانند declaration، expression، arrow یا anonymous باشند؛ پارامترها می‌توانند optional، default یا rest باشند.", "Function Best Practices: Function type، call signature، construct signature، overload و generic function قراردادهای تابعی پیچیده را بدون تکرار کد بیان می‌کنند.", "این درس بخشی از «19. Functions» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Function Best Practices\ntype Handler = (event: string) => void;\nconst handle: Handler = event => console.log(\"handled\", event);\nhandle(\"save\");",
        "handled save",
        "نوع پارامترها و خروجی توابع عمومی را صریح بنویس و برای callbackها نوع تابع جداگانه تعریف کن. (تمرین «Function Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
