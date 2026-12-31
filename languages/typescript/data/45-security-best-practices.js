(function () {
    const add = typescriptGroup("45. Security and Best Practices");

    add(974,
        "Type Safety Best Practices",
        "Type Safety Best Practices: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Type Safety Best Practices: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Type Safety Best Practices: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Safety Best Practices\nfunction format(value: unknown): string {\n  if (typeof value === \"string\") return value.trim();\n  return \"invalid\";\n}\nconsole.log(format(\" hello \"), format(42));",
        "hello invalid",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Type Safety Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(975,
        "Avoiding any",
        "Avoiding any: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Avoiding any: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Avoiding any: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Avoiding any\nfunction format(value: unknown): string {\n  if (typeof value === \"string\") return value.trim();\n  return \"invalid\";\n}\nconsole.log(format(\" hello \"), format(42));",
        "hello invalid",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Avoiding any» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(976,
        "Using unknown Safely",
        "Using unknown Safely: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Using unknown Safely: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Using unknown Safely: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Using unknown Safely\nfunction format(value: unknown): string {\n  if (typeof value === \"string\") return value.trim();\n  return \"invalid\";\n}\nconsole.log(format(\" hello \"), format(42));",
        "hello invalid",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Using unknown Safely» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(977,
        "Strict Compiler Settings",
        "Strict Compiler Settings: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Strict Compiler Settings: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Strict Compiler Settings: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Strict Compiler Settings\n// tsconfig: \"strict\": true, \"noUncheckedIndexedAccess\": true\nconsole.log(\"strict mode enabled\");",
        "strict mode enabled",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Strict Compiler Settings» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(978,
        "Input Validation",
        "Input Validation: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Input Validation: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Input Validation: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Input Validation\nfunction parseUser(input: unknown): { name: string } {\n  if (\n    typeof input !== \"object\" ||\n    input === null ||\n    !(\"name\" in input) ||\n    typeof (input as { name: unknown }).name !== \"string\"\n  ) {\n    throw new Error(\"Invalid user\");\n  }\n  return { name: (input as { name: string }).name };\n}\nconsole.log(parseUser({ name: \"Ali\" }).name);",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Input Validation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(979,
        "Runtime Type Validation",
        "Runtime Type Validation: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Runtime Type Validation: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Runtime Type Validation: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Runtime Type Validation\nfunction parseUser(input: unknown): { name: string } {\n  if (\n    typeof input !== \"object\" ||\n    input === null ||\n    !(\"name\" in input) ||\n    typeof (input as { name: unknown }).name !== \"string\"\n  ) {\n    throw new Error(\"Invalid user\");\n  }\n  return { name: (input as { name: string }).name };\n}\nconsole.log(parseUser({ name: \"Ali\" }).name);",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Runtime Type Validation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(980,
        "TypeScript and Security",
        "TypeScript and Security: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["TypeScript and Security: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "TypeScript and Security: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript and Security\nconst raw: unknown = { role: \"user\" };\nif (typeof raw === \"object\" && raw !== null && \"role\" in raw) {\n  console.log((raw as { role: string }).role);\n}",
        "user",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «TypeScript and Security» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(981,
        "Preventing Unsafe Type Assertions",
        "Preventing Unsafe Type Assertions: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Preventing Unsafe Type Assertions: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Preventing Unsafe Type Assertions: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Preventing Unsafe Type Assertions\nconst raw: unknown = { role: \"user\" };\nif (typeof raw === \"object\" && raw !== null && \"role\" in raw) {\n  console.log((raw as { role: string }).role);\n}",
        "user",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Preventing Unsafe Type Assertions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(982,
        "Handling External Data",
        "Handling External Data: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Handling External Data: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Handling External Data: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Handling External Data\nfunction parseUser(input: unknown): { name: string } {\n  if (\n    typeof input !== \"object\" ||\n    input === null ||\n    !(\"name\" in input) ||\n    typeof (input as { name: unknown }).name !== \"string\"\n  ) {\n    throw new Error(\"Invalid user\");\n  }\n  return { name: (input as { name: string }).name };\n}\nconsole.log(parseUser({ name: \"Ali\" }).name);",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Handling External Data» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(983,
        "API Response Validation",
        "API Response Validation: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["API Response Validation: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "API Response Validation: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// API Response Validation\ninterface ApiUser { id: number; name: string; }\nfunction isApiUser(value: unknown): value is ApiUser {\n  return typeof value === \"object\" && value !== null && \"id\" in value && \"name\" in value;\n}\nconst response: unknown = { id: 1, name: \"Ali\" };\nconsole.log(isApiUser(response));",
        "true",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «API Response Validation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(984,
        "Dependency Security",
        "Dependency Security: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Dependency Security: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Dependency Security: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Dependency Security\n// npm audit --audit-level=high\nconsole.log(\"dependencies audited\");",
        "dependencies audited",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Dependency Security» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(985,
        "Secure Configuration",
        "Secure Configuration: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Secure Configuration: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Secure Configuration: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Secure Configuration\nconst secure = { debug: false, secretsInCode: false };\nconsole.log(secure.debug, secure.secretsInCode);",
        "false false",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Secure Configuration» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(986,
        "Error Information Management",
        "Error Information Management: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Error Information Management: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Error Information Management: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Error Information Management\nfunction publicError(error: unknown): string {\n  return error instanceof Error ? \"Request failed\" : \"Unknown error\";\n}\nconsole.log(publicError(new Error(\"database password leaked\")));",
        "Request failed",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Error Information Management» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(987,
        "Code Organization",
        "Code Organization: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Code Organization: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Code Organization: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Code Organization\ntype UserId = string;\ninterface User { id: UserId; name: string; }\nfunction displayName(user: User): string { return user.name; }\nconsole.log(displayName({ id: \"u1\", name: \"Ali\" }));",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Code Organization» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(988,
        "Naming Conventions",
        "Naming Conventions: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Naming Conventions: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Naming Conventions: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Naming Conventions\ntype UserId = string;\ninterface User { id: UserId; name: string; }\nfunction displayName(user: User): string { return user.name; }\nconsole.log(displayName({ id: \"u1\", name: \"Ali\" }));",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Naming Conventions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(989,
        "Reusable Types",
        "Reusable Types: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Reusable Types: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Reusable Types: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Reusable Types\ntype UserId = string;\ninterface User { id: UserId; name: string; }\nfunction displayName(user: User): string { return user.name; }\nconsole.log(displayName({ id: \"u1\", name: \"Ali\" }));",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Reusable Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(990,
        "Maintainable Type Definitions",
        "Maintainable Type Definitions: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Maintainable Type Definitions: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Maintainable Type Definitions: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Maintainable Type Definitions\ntype UserId = string;\ninterface User { id: UserId; name: string; }\nfunction displayName(user: User): string { return user.name; }\nconsole.log(displayName({ id: \"u1\", name: \"Ali\" }));",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Maintainable Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(991,
        "Performance Best Practices",
        "Performance Best Practices: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Performance Best Practices: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Performance Best Practices: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Performance Best Practices\nconst users = new Map<string, number>([[\"Ali\", 20]]);\nconsole.log(users.get(\"Ali\"));",
        "20",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Performance Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(992,
        "Clean Code",
        "Clean Code: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Clean Code: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Clean Code: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Clean Code\ntype UserId = string;\ninterface User { id: UserId; name: string; }\nfunction displayName(user: User): string { return user.name; }\nconsole.log(displayName({ id: \"u1\", name: \"Ali\" }));",
        "Ali",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Clean Code» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(993,
        "Common Mistakes",
        "Common Mistakes: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Common Mistakes: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Common Mistakes: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Common Mistakes\n// Avoid any, non-null assertions without checks and duplicated types\nconsole.log(\"review types before merge\");",
        "review types before merge",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Common Mistakes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(994,
        "Code Review Guidelines",
        "Code Review Guidelines: امنیت و بهترین روش‌ها در TypeScript بر جلوگیری از any، اعتبارسنجی ورودی، نوع‌های دقیق و مدیریت ایمن خطا تمرکز دارد.",
        ["Code Review Guidelines: Strict compiler options، runtime validation و پرهیز از assertionهای ناامن از دادهٔ بیرونی محافظت می‌کنند.", "Code Review Guidelines: کد تمیز، نام‌گذاری منظم، نوع‌های قابل استفادهٔ مجدد و مدیریت امن پیام خطا نگهداری و امنیت پروژه را بالا می‌برد.", "این درس بخشی از «45. Security and Best Practices» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Code Review Guidelines\n// Avoid any, non-null assertions without checks and duplicated types\nconsole.log(\"review types before merge\");",
        "review types before merge",
        "ورودی‌های بیرونی را در زمان اجرا اعتبارسنجی کن؛ نوع TypeScript به‌تنهایی امنیت runtime ایجاد نمی‌کند. (تمرین «Code Review Guidelines» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
