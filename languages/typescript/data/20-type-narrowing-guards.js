(function () {
    const add = typescriptGroup("20. Type Narrowing and Type Guards");

    add(378,
        "Introduction to Type Narrowing",
        "Introduction to Type Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Introduction to Type Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Introduction to Type Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Type Narrowing\nfunction format(value: string | number): string {\n  if (typeof value === \"string\") return value.trim();\n  return value.toFixed(1);\n}\nconsole.log(format(\" hi \"));",
        "hi",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Introduction to Type Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(379,
        "typeof Type Guards",
        "typeof Type Guards: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["typeof Type Guards: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "typeof Type Guards: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// typeof Type Guards\nfunction format(value: string | number): string {\n  if (typeof value === \"string\") return value.trim();\n  return value.toFixed(1);\n}\nconsole.log(format(\" hi \"));",
        "hi",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «typeof Type Guards» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(380,
        "Equality Narrowing",
        "Equality Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Equality Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Equality Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Equality Narrowing\nfunction text(value: string | null | undefined): string {\n  if (value) return value;\n  return \"empty\";\n}\nconsole.log(text(\"\"));",
        "empty",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Equality Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(381,
        "Truthiness Narrowing",
        "Truthiness Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Truthiness Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Truthiness Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Truthiness Narrowing\nfunction text(value: string | null | undefined): string {\n  if (value) return value;\n  return \"empty\";\n}\nconsole.log(text(\"\"));",
        "empty",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Truthiness Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(382,
        "in Operator Narrowing",
        "in Operator Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["in Operator Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "in Operator Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// in Operator Narrowing\ntype Cat = { meow: () => string };\ntype Dog = { bark: () => string };\nfunction speak(animal: Cat | Dog): string {\n  if (\"meow\" in animal) return animal.meow();\n  return animal.bark();\n}\nconsole.log(speak({ bark: () => \"woof\" }));",
        "woof",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «in Operator Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(383,
        "instanceof Narrowing",
        "instanceof Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["instanceof Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "instanceof Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// instanceof Narrowing\nclass ApiError extends Error {}\nfunction message(error: Error | ApiError): string {\n  if (error instanceof ApiError) return \"api: \" + error.message;\n  return \"general: \" + error.message;\n}\nconsole.log(message(new ApiError(\"failed\")));",
        "api: failed",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «instanceof Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(384,
        "Assignment Narrowing",
        "Assignment Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Assignment Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Assignment Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Assignment Narrowing\nlet value: string | number = \"text\";\nvalue = 10;\nconsole.log(value.toFixed(0));",
        "10",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Assignment Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(385,
        "Control Flow Narrowing",
        "Control Flow Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Control Flow Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Control Flow Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Control Flow Narrowing\nfunction length(value: string | string[]): number {\n  if (typeof value === \"string\") return value.length;\n  return value.length;\n}\nconsole.log(length([\"a\", \"b\"]));",
        "2",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Control Flow Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(386,
        "Discriminated Union Narrowing",
        "Discriminated Union Narrowing: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Discriminated Union Narrowing: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Discriminated Union Narrowing: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Discriminated Union Narrowing\ntype Shape = { kind: \"circle\"; radius: number } | { kind: \"square\"; size: number };\nfunction area(shape: Shape): number {\n  return shape.kind === \"circle\" ? 3 * shape.radius * shape.radius : shape.size * shape.size;\n}\nconsole.log(area({ kind: \"circle\", radius: 2 }));",
        "12",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Discriminated Union Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(387,
        "Type Predicates",
        "Type Predicates: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Type Predicates: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Type Predicates: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Predicates\ntype Fish = { swim: () => void };\ntype Bird = { fly: () => void };\nfunction isFish(pet: Fish | Bird): pet is Fish {\n  return \"swim\" in pet;\n}\nconst pet: Fish = { swim: () => {} };\nconsole.log(isFish(pet));",
        "true",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Type Predicates» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(388,
        "User-Defined Type Guards",
        "User-Defined Type Guards: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["User-Defined Type Guards: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "User-Defined Type Guards: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// User-Defined Type Guards\ntype Fish = { swim: () => void };\ntype Bird = { fly: () => void };\nfunction isFish(pet: Fish | Bird): pet is Fish {\n  return \"swim\" in pet;\n}\nconst pet: Fish = { swim: () => {} };\nconsole.log(isFish(pet));",
        "true",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «User-Defined Type Guards» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(389,
        "Assertion Functions",
        "Assertion Functions: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Assertion Functions: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Assertion Functions: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Assertion Functions\nfunction assertString(value: unknown): asserts value is string {\n  if (typeof value !== \"string\") throw new Error(\"Not a string\");\n}\nconst input: unknown = \"ok\";\nassertString(input);\nconsole.log(input.toUpperCase());",
        "OK",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Assertion Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(390,
        "Assertion Signatures",
        "Assertion Signatures: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Assertion Signatures: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Assertion Signatures: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Assertion Signatures\nfunction assertString(value: unknown): asserts value is string {\n  if (typeof value !== \"string\") throw new Error(\"Not a string\");\n}\nconst input: unknown = \"ok\";\nassertString(input);\nconsole.log(input.toUpperCase());",
        "OK",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Assertion Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(391,
        "Exhaustiveness Checking",
        "Exhaustiveness Checking: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Exhaustiveness Checking: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Exhaustiveness Checking: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exhaustiveness Checking\ntype Action = { type: \"save\" } | { type: \"cancel\" };\nfunction assertNever(value: never): never {\n  throw new Error(\"Unexpected: \" + value);\n}\nfunction run(action: Action): string {\n  if (action.type === \"save\") return \"saved\";\n  if (action.type === \"cancel\") return \"cancelled\";\n  return assertNever(action);\n}\nconsole.log(run({ type: \"save\" }));",
        "saved",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Exhaustiveness Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(392,
        "never-Based Type Checking",
        "never-Based Type Checking: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["never-Based Type Checking: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "never-Based Type Checking: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// never-Based Type Checking\ntype Action = { type: \"save\" } | { type: \"cancel\" };\nfunction assertNever(value: never): never {\n  throw new Error(\"Unexpected: \" + value);\n}\nfunction run(action: Action): string {\n  if (action.type === \"save\") return \"saved\";\n  if (action.type === \"cancel\") return \"cancelled\";\n  return assertNever(action);\n}\nconsole.log(run({ type: \"save\" }));",
        "saved",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «never-Based Type Checking» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(393,
        "Narrowing with Optional Properties",
        "Narrowing with Optional Properties: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Narrowing with Optional Properties: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Narrowing with Optional Properties: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Narrowing with Optional Properties\nfunction display(user: { name?: string }): string {\n  return user.name ?? \"anonymous\";\n}\nconsole.log(display({}));",
        "anonymous",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Narrowing with Optional Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(394,
        "Narrowing with Generics",
        "Narrowing with Generics: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Narrowing with Generics: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Narrowing with Generics: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Narrowing with Generics\nfunction firstString<T>(items: T[]): string | undefined {\n  const first = items[0];\n  return typeof first === \"string\" ? first : undefined;\n}\nconsole.log(firstString([\"a\", \"b\"]));",
        "a",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Narrowing with Generics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(395,
        "Narrowing Best Practices",
        "Narrowing Best Practices: Type narrowing نوع متغیرهای union را در شاخه‌های کد دقیق می‌کند و type guardها این کار را برای منطق سفارشی ممکن می‌سازند.",
        ["Narrowing Best Practices: از typeof، instanceof، in، مقایسهٔ برابری، truthiness و بررسی discriminant برای محدودکردن نوع استفاده می‌شود.", "Narrowing Best Practices: Type predicate با عبارت value is Type، assertion function با asserts value is Type و بررسی exhaustive با never ایمنی کنترل جریان را تکمیل می‌کنند.", "این درس بخشی از «20. Type Narrowing and Type Guards» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Narrowing Best Practices\nfunction isDefined<T>(value: T | null | undefined): value is T {\n  return value !== null && value !== undefined;\n}\nconsole.log(isDefined(\"ready\"));",
        "true",
        "برای guardهای سفارشی همیشه نوع برگشتی را به‌صورت type predicate بنویس و شرط را با دادهٔ واقعی تست کن. (تمرین «Narrowing Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
