(function () {
    const add = typescriptGroup("30. Advanced Types");

    add(608,
        "Introduction to Advanced Types",
        "Introduction to Advanced Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Introduction to Advanced Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Introduction to Advanced Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Advanced Types\ntype Answer = \"yes\";\ntype One = 1;\ntype Truthy = true;\nconst answer: Answer = \"yes\";\nconst one: One = 1;\nconst truthy: Truthy = true;\nconsole.log(answer, one, truthy);",
        "yes 1 true",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Introduction to Advanced Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(609,
        "Literal Types",
        "Literal Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Literal Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Literal Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Literal Types\ntype Answer = \"yes\";\ntype One = 1;\ntype Truthy = true;\nconst answer: Answer = \"yes\";\nconst one: One = 1;\nconst truthy: Truthy = true;\nconsole.log(answer, one, truthy);",
        "yes 1 true",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(610,
        "String Literal Types",
        "String Literal Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["String Literal Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "String Literal Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// String Literal Types\ntype Answer = \"yes\";\ntype One = 1;\ntype Truthy = true;\nconst answer: Answer = \"yes\";\nconst one: One = 1;\nconst truthy: Truthy = true;\nconsole.log(answer, one, truthy);",
        "yes 1 true",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «String Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(611,
        "Numeric Literal Types",
        "Numeric Literal Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Numeric Literal Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Numeric Literal Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Numeric Literal Types\ntype Answer = \"yes\";\ntype One = 1;\ntype Truthy = true;\nconst answer: Answer = \"yes\";\nconst one: One = 1;\nconst truthy: Truthy = true;\nconsole.log(answer, one, truthy);",
        "yes 1 true",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Numeric Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(612,
        "Boolean Literal Types",
        "Boolean Literal Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Boolean Literal Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Boolean Literal Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Boolean Literal Types\ntype Answer = \"yes\";\ntype One = 1;\ntype Truthy = true;\nconst answer: Answer = \"yes\";\nconst one: One = 1;\nconst truthy: Truthy = true;\nconsole.log(answer, one, truthy);",
        "yes 1 true",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Boolean Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(613,
        "Template Literal Types",
        "Template Literal Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Template Literal Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Template Literal Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Template Literal Types\ntype Size = \"sm\" | \"md\";\ntype ClassName = \"btn-\" + Size;\nconst className: ClassName = \"btn-md\";\nconsole.log(className);",
        "btn-md",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Template Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(614,
        "Union and Intersection Composition",
        "Union and Intersection Composition: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Union and Intersection Composition: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Union and Intersection Composition: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union and Intersection Composition\ntype A = { a: number };\ntype B = { b: number };\nconst value: A & B = { a: 1, b: 2 };\nconsole.log(value.a + value.b);",
        "3",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Union and Intersection Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(615,
        "Discriminated Unions",
        "Discriminated Unions: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Discriminated Unions: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Discriminated Unions: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Discriminated Unions\ntype Result = { ok: true; value: number } | { ok: false; error: string };\nfunction render(result: Result): string {\n  return result.ok ? String(result.value) : result.error;\n}\nconsole.log(render({ ok: true, value: 7 }));",
        "7",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Discriminated Unions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(616,
        "Branded Types",
        "Branded Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Branded Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Branded Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Branded Types\ntype UserId = string & { readonly __brand: \"UserId\" };\nfunction toUserId(value: string): UserId { return value as UserId; }\nconst id = toUserId(\"u1\");\nconsole.log(id);",
        "u1",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Branded Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(617,
        "Nominal Typing Patterns",
        "Nominal Typing Patterns: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Nominal Typing Patterns: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Nominal Typing Patterns: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nominal Typing Patterns\ntype UserId = string & { readonly __brand: \"UserId\" };\nfunction toUserId(value: string): UserId { return value as UserId; }\nconst id = toUserId(\"u1\");\nconsole.log(id);",
        "u1",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Nominal Typing Patterns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(618,
        "Recursive Types",
        "Recursive Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Recursive Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Recursive Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Types\ninterface TreeNode {\n  value: number;\n  children: TreeNode[];\n}\nconst tree: TreeNode = { value: 1, children: [{ value: 2, children: [] }] };\nconsole.log(tree.children[0].value);",
        "2",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Recursive Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(619,
        "Recursive Interfaces",
        "Recursive Interfaces: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Recursive Interfaces: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Recursive Interfaces: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Interfaces\ninterface TreeNode {\n  value: number;\n  children: TreeNode[];\n}\nconst tree: TreeNode = { value: 1, children: [{ value: 2, children: [] }] };\nconsole.log(tree.children[0].value);",
        "2",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Recursive Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(620,
        "Recursive Type Aliases",
        "Recursive Type Aliases: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Recursive Type Aliases: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Recursive Type Aliases: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Type Aliases\ninterface TreeNode {\n  value: number;\n  children: TreeNode[];\n}\nconst tree: TreeNode = { value: 1, children: [{ value: 2, children: [] }] };\nconsole.log(tree.children[0].value);",
        "2",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Recursive Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(621,
        "Conditional Types",
        "Conditional Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Conditional Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Conditional Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Types\ntype IsNumber<T> = T extends number ? \"yes\" : \"no\";\nconst flag: IsNumber<number> = \"yes\";\nconsole.log(flag);",
        "yes",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Conditional Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(622,
        "Mapped Types",
        "Mapped Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Mapped Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Mapped Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mapped Types\ntype ReadonlyFlags<T> = { readonly [K in keyof T]: boolean };\nconst flags: ReadonlyFlags<{ a: number; b: string }> = { a: true, b: false };\nconsole.log(flags.a);",
        "true",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Mapped Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(623,
        "Indexed Access Types",
        "Indexed Access Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Indexed Access Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Indexed Access Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Indexed Access Types\ntype User = { id: number; name: string };\ntype Key = keyof User;\ntype Getters = { [K in keyof User as \"get\" + Capitalize<K & string>]: () => User[K] };\nconst key: Key = \"name\";\nconst getters: Getters = { getId: () => 1, getName: () => \"Ali\" };\nconsole.log(key, getters.getName());",
        "name Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Indexed Access Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(624,
        "Key Remapping",
        "Key Remapping: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Key Remapping: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Key Remapping: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Key Remapping\ntype User = { id: number; name: string };\ntype Key = keyof User;\ntype Getters = { [K in keyof User as \"get\" + Capitalize<K & string>]: () => User[K] };\nconst key: Key = \"name\";\nconst getters: Getters = { getId: () => 1, getName: () => \"Ali\" };\nconsole.log(key, getters.getName());",
        "name Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Key Remapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(625,
        "Variadic Tuple Types",
        "Variadic Tuple Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Variadic Tuple Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Variadic Tuple Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variadic Tuple Types\ntype Prepend<T extends unknown[], V> = [V, ...T];\nconst value: Prepend<[number, string], boolean> = [true, 1, \"a\"];\nconsole.log(value.join(\",\"));",
        "true,1,a",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Variadic Tuple Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(626,
        "Readonly Types",
        "Readonly Types: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Readonly Types: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Readonly Types: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Readonly Types\ntype ReadonlyUser = Readonly<{ id: number; name: string }>;\nconst user: ReadonlyUser = { id: 1, name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Readonly Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(627,
        "Type Predicates",
        "Type Predicates: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Type Predicates: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Type Predicates: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Predicates\nfunction isString(value: unknown): value is string {\n  return typeof value === \"string\";\n}\nfunction assertNumber(value: unknown): asserts value is number {\n  if (typeof value !== \"number\") throw new Error(\"not number\");\n}\nconst value: unknown = 5;\nassertNumber(value);\nconsole.log(isString(value), value.toFixed(1));",
        "false 5.0",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Type Predicates» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(628,
        "Assertion Signatures",
        "Assertion Signatures: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Assertion Signatures: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Assertion Signatures: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Assertion Signatures\nfunction isString(value: unknown): value is string {\n  return typeof value === \"string\";\n}\nfunction assertNumber(value: unknown): asserts value is number {\n  if (typeof value !== \"number\") throw new Error(\"not number\");\n}\nconst value: unknown = 5;\nassertNumber(value);\nconsole.log(isString(value), value.toFixed(1));",
        "false 5.0",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Assertion Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(629,
        "Type Compatibility",
        "Type Compatibility: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Type Compatibility: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Type Compatibility: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Compatibility\ninterface User { name: string; }\nconst person = { name: \"Ali\", age: 20 };\nconst compatible: User = person;\ninterface Options { title?: string; color?: string; }\nfunction configure(options: Options): number { return Object.keys(options).length; }\n// configure({ width: 10 }); is rejected by excess property checks\nconsole.log(compatible.name, configure({ title: \"demo\" }));",
        "Ali 1",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(630,
        "Type Variance",
        "Type Variance: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Type Variance: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Type Variance: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Variance\ninterface Producer<out T> { get(): T; }\ninterface Consumer<in T> { accept(value: T): void; }\nconst producer: Producer<string> = { get: () => \"Ali\" };\nconst consumer: Consumer<string> = { accept: value => console.log(value) };\nconsumer.accept(producer.get());",
        "Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Type Variance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(631,
        "Covariance",
        "Covariance: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Covariance: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Covariance: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Covariance\ninterface Producer<out T> { get(): T; }\ninterface Consumer<in T> { accept(value: T): void; }\nconst producer: Producer<string> = { get: () => \"Ali\" };\nconst consumer: Consumer<string> = { accept: value => console.log(value) };\nconsumer.accept(producer.get());",
        "Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Covariance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(632,
        "Contravariance",
        "Contravariance: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Contravariance: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Contravariance: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Contravariance\ninterface Producer<out T> { get(): T; }\ninterface Consumer<in T> { accept(value: T): void; }\nconst producer: Producer<string> = { get: () => \"Ali\" };\nconst consumer: Consumer<string> = { accept: value => console.log(value) };\nconsumer.accept(producer.get());",
        "Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Contravariance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(633,
        "Bivariance",
        "Bivariance: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Bivariance: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Bivariance: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Bivariance\ninterface Producer<out T> { get(): T; }\ninterface Consumer<in T> { accept(value: T): void; }\nconst producer: Producer<string> = { get: () => \"Ali\" };\nconst consumer: Consumer<string> = { accept: value => console.log(value) };\nconsumer.accept(producer.get());",
        "Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Bivariance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(634,
        "Invariance",
        "Invariance: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Invariance: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Invariance: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Invariance\ninterface Producer<out T> { get(): T; }\ninterface Consumer<in T> { accept(value: T): void; }\nconst producer: Producer<string> = { get: () => \"Ali\" };\nconst consumer: Consumer<string> = { accept: value => console.log(value) };\nconsumer.accept(producer.get());",
        "Ali",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Invariance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(635,
        "Structural Type System",
        "Structural Type System: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Structural Type System: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Structural Type System: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Structural Type System\ntype UserId = string & { readonly __brand: \"UserId\" };\nfunction toUserId(value: string): UserId { return value as UserId; }\nconst id = toUserId(\"u1\");\nconsole.log(id);",
        "u1",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Structural Type System» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(636,
        "Excess Property Checks",
        "Excess Property Checks: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Excess Property Checks: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Excess Property Checks: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Excess Property Checks\ninterface User { name: string; }\nconst person = { name: \"Ali\", age: 20 };\nconst compatible: User = person;\ninterface Options { title?: string; color?: string; }\nfunction configure(options: Options): number { return Object.keys(options).length; }\n// configure({ width: 10 }); is rejected by excess property checks\nconsole.log(compatible.name, configure({ title: \"demo\" }));",
        "Ali 1",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Excess Property Checks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(637,
        "Weak Type Detection",
        "Weak Type Detection: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Weak Type Detection: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Weak Type Detection: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Weak Type Detection\ninterface User { name: string; }\nconst person = { name: \"Ali\", age: 20 };\nconst compatible: User = person;\ninterface Options { title?: string; color?: string; }\nfunction configure(options: Options): number { return Object.keys(options).length; }\n// configure({ width: 10 }); is rejected by excess property checks\nconsole.log(compatible.name, configure({ title: \"demo\" }));",
        "Ali 1",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Weak Type Detection» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(638,
        "Type Widening and Narrowing",
        "Type Widening and Narrowing: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Type Widening and Narrowing: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Type Widening and Narrowing: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Widening and Narrowing\nlet value = \"hello\";\nvalue = \"world\";\nconst upper = [1, 2].map(number => number.toString());\nconsole.log(value, upper.join(\",\"));",
        "world 1,2",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Type Widening and Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(639,
        "Type Inference",
        "Type Inference: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Type Inference: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Type Inference: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Inference\nlet value = \"hello\";\nvalue = \"world\";\nconst upper = [1, 2].map(number => number.toString());\nconsole.log(value, upper.join(\",\"));",
        "world 1,2",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(640,
        "Contextual Typing",
        "Contextual Typing: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Contextual Typing: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Contextual Typing: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Contextual Typing\nlet value = \"hello\";\nvalue = \"world\";\nconst upper = [1, 2].map(number => number.toString());\nconsole.log(value, upper.join(\",\"));",
        "world 1,2",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Contextual Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(641,
        "Advanced Type Best Practices",
        "Advanced Type Best Practices: انواع پیشرفته ترکیب literal typeها، نوع‌های شرطی، mapped type، recursive type و قواعد variance را برای مدل‌سازی دقیق فراهم می‌کنند.",
        ["Advanced Type Best Practices: Literal type و template literal type مقادیر محدود می‌سازند؛ union، intersection، discriminated union و branded type مدل‌های قدرتمند ایجاد می‌کنند.", "Advanced Type Best Practices: Conditional و mapped type نوع‌ها را بازسازی می‌کنند و variance، structural typing و نوع‌های recursive رفتار پیچیدهٔ سیستم نوع را توضیح می‌دهند.", "این درس بخشی از «30. Advanced Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Type Best Practices\nlet value = \"hello\";\nvalue = \"world\";\nconst upper = [1, 2].map(number => number.toString());\nconsole.log(value, upper.join(\",\"));",
        "world 1,2",
        "هر نوع پیشرفته را با نام معنادار و کامنت کوتاه مستند کن و پیچیدگی را فقط در جایی که ارزش واقعی دارد به کار ببر. (تمرین «Advanced Type Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
