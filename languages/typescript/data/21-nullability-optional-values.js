(function () {
    const add = typescriptGroup("21. Nullability and Optional Values");

    add(396,
        "Introduction to Nullability",
        "Introduction to Nullability: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Introduction to Nullability: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Introduction to Nullability: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Nullability\nconst empty: null = null;\nconst missing: undefined = undefined;\nconsole.log(String(empty), String(missing));",
        "null undefined",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Introduction to Nullability» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(397,
        "null and undefined",
        "null and undefined: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["null and undefined: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "null and undefined: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// null and undefined\nconst empty: null = null;\nconst missing: undefined = undefined;\nconsole.log(String(empty), String(missing));",
        "null undefined",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «null and undefined» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(398,
        "Strict Null Checks",
        "Strict Null Checks: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Strict Null Checks: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Strict Null Checks: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Strict Null Checks\n// strictNullChecks separates null and undefined from other types\nconst name: string | null = null;\nconsole.log(name ?? \"no name\");",
        "no name",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Strict Null Checks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(399,
        "strictNullChecks",
        "strictNullChecks: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["strictNullChecks: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "strictNullChecks: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// strictNullChecks\n// strictNullChecks separates null and undefined from other types\nconst name: string | null = null;\nconsole.log(name ?? \"no name\");",
        "no name",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «strictNullChecks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(400,
        "Optional Properties",
        "Optional Properties: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Optional Properties: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Optional Properties: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Properties\ninterface User { name?: string; }\nfunction greet(name?: string): string | undefined {\n  return name;\n}\nconst user: User = {};\nconsole.log(greet(user.name));",
        "undefined",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Optional Properties» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(401,
        "Optional Parameters",
        "Optional Parameters: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Optional Parameters: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Optional Parameters: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Parameters\ninterface User { name?: string; }\nfunction greet(name?: string): string | undefined {\n  return name;\n}\nconst user: User = {};\nconsole.log(greet(user.name));",
        "undefined",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Optional Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(402,
        "Optional Function Returns",
        "Optional Function Returns: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Optional Function Returns: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Optional Function Returns: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Function Returns\ninterface User { name?: string; }\nfunction greet(name?: string): string | undefined {\n  return name;\n}\nconst user: User = {};\nconsole.log(greet(user.name));",
        "undefined",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Optional Function Returns» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(403,
        "Non-Null Assertion",
        "Non-Null Assertion: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Non-Null Assertion: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Non-Null Assertion: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Non-Null Assertion\nconst users: string[] = [\"Ali\"];\nconsole.log(users[0]!.length);",
        "3",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Non-Null Assertion» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(404,
        "Optional Chaining",
        "Optional Chaining: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Optional Chaining: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Optional Chaining: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Optional Chaining\nconst user: { profile?: { name: string } } = {};\nconsole.log(user.profile?.name);",
        "undefined",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Optional Chaining» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(405,
        "Nullish Coalescing",
        "Nullish Coalescing: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Nullish Coalescing: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Nullish Coalescing: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nullish Coalescing\nlet nickname: string | null = null;\nnickname ??= \"Guest\";\nconsole.log(nickname);",
        "Guest",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Nullish Coalescing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(406,
        "Nullish Coalescing Assignment",
        "Nullish Coalescing Assignment: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Nullish Coalescing Assignment: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Nullish Coalescing Assignment: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Nullish Coalescing Assignment\nlet nickname: string | null = null;\nnickname ??= \"Guest\";\nconsole.log(nickname);",
        "Guest",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Nullish Coalescing Assignment» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(407,
        "Null and Undefined Narrowing",
        "Null and Undefined Narrowing: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Null and Undefined Narrowing: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Null and Undefined Narrowing: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Null and Undefined Narrowing\nfunction upper(value: string | null): string {\n  return value === null ? \"none\" : value.toUpperCase();\n}\nconsole.log(upper(null));",
        "none",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Null and Undefined Narrowing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(408,
        "Definite Assignment Assertions",
        "Definite Assignment Assertions: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Definite Assignment Assertions: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Definite Assignment Assertions: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Definite Assignment Assertions\nlet value!: string;\nvalue = \"assigned\";\nconsole.log(value);",
        "assigned",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Definite Assignment Assertions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(409,
        "Exact Optional Property Types",
        "Exact Optional Property Types: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Exact Optional Property Types: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Exact Optional Property Types: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exact Optional Property Types\ninterface Config { name?: string; }\nconst config: Config = {};\nconsole.log(\"name\" in config);",
        "false",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Exact Optional Property Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(410,
        "Null Safety Best Practices",
        "Null Safety Best Practices: Nullability مدیریت مقادیر null و undefined را با strictNullChecks، نوع‌های union و عملگرهای ایمن ممکن می‌کند.",
        ["Null Safety Best Practices: با strictNullChecks، null و undefined نوع‌های جداگانه‌اند و باید با narrowing، optional chaining یا nullish coalescing مدیریت شوند.", "Null Safety Best Practices: ویژگی و پارامتر اختیاری، perhaps مقدار برگشتی اختیاری و definite assignment assertion با ! کنترل بیشتری روی مقدارهای ممکن می‌دهند.", "این درس بخشی از «21. Nullability and Optional Values» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Null Safety Best Practices\nfunction safeLength(value?: string): number {\n  return value?.length ?? 0;\n}\nconsole.log(safeLength());",
        "0",
        "به‌جای non-null assertion مکرر، نوع را دقیق مدل کن و در ورودی‌های بیرونی مقدار null را صریح بررسی کن. (تمرین «Null Safety Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
