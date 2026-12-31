(function () {
    const add = typescriptGroup("22. Type Manipulation");

    add(411,
        "Introduction to Type Manipulation",
        "Introduction to Type Manipulation: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Introduction to Type Manipulation: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Introduction to Type Manipulation: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Type Manipulation\ntype User = { id: number; name: string };\ntype UserSummary = Pick<User, \"name\">;\nconst summary: UserSummary = { name: \"Ali\" };\nconsole.log(summary.name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Introduction to Type Manipulation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(412,
        "Creating Types from Types",
        "Creating Types from Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Creating Types from Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Creating Types from Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Types from Types\ntype User = { id: number; name: string };\ntype UserSummary = Pick<User, \"name\">;\nconst summary: UserSummary = { name: \"Ali\" };\nconsole.log(summary.name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Creating Types from Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(413,
        "Type Aliases and Type Composition",
        "Type Aliases and Type Composition: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Type Aliases and Type Composition: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Type Aliases and Type Composition: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Aliases and Type Composition\ntype User = { id: number; name: string };\ntype UserSummary = Pick<User, \"name\">;\nconst summary: UserSummary = { name: \"Ali\" };\nconsole.log(summary.name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Type Aliases and Type Composition» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(414,
        "Indexed Access Types",
        "Indexed Access Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Indexed Access Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Indexed Access Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Indexed Access Types\ntype User = { id: number; name: string };\ntype UserName = User[\"name\"];\nconst name: UserName = \"Ali\";\nconsole.log(name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Indexed Access Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(415,
        "keyof Type Operator",
        "keyof Type Operator: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["keyof Type Operator: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "keyof Type Operator: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// keyof Type Operator\nconst config = { host: \"localhost\", port: 3000 };\ntype Config = typeof config;\ntype ConfigKey = keyof Config;\nconst key: ConfigKey = \"port\";\nconsole.log(key, config[key]);",
        "port 3000",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «keyof Type Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(416,
        "typeof Type Operator",
        "typeof Type Operator: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["typeof Type Operator: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "typeof Type Operator: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// typeof Type Operator\nconst config = { host: \"localhost\", port: 3000 };\ntype Config = typeof config;\ntype ConfigKey = keyof Config;\nconst key: ConfigKey = \"port\";\nconsole.log(key, config[key]);",
        "port 3000",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «typeof Type Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(417,
        "Type Queries",
        "Type Queries: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Type Queries: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Type Queries: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Queries\nconst config = { host: \"localhost\", port: 3000 };\ntype Config = typeof config;\ntype ConfigKey = keyof Config;\nconst key: ConfigKey = \"port\";\nconsole.log(key, config[key]);",
        "port 3000",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Type Queries» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(418,
        "Type Lookup",
        "Type Lookup: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Type Lookup: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Type Lookup: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Lookup\ntype User = { id: number; name: string };\ntype UserName = User[\"name\"];\nconst name: UserName = \"Ali\";\nconsole.log(name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Type Lookup» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(419,
        "Generic Type Constraints",
        "Generic Type Constraints: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Generic Type Constraints: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Generic Type Constraints: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Type Constraints\nfunction getValue<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconsole.log(getValue({ name: \"Ali\" }, \"name\"));",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Generic Type Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(420,
        "Conditional Types",
        "Conditional Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Conditional Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Conditional Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Types\ntype IsString<T> = T extends string ? true : false;\nconst flag: IsString<\"a\"> = true;\nconsole.log(flag);",
        "true",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Conditional Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(421,
        "Conditional Type Syntax",
        "Conditional Type Syntax: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Conditional Type Syntax: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Conditional Type Syntax: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Type Syntax\ntype IsString<T> = T extends string ? true : false;\nconst flag: IsString<\"a\"> = true;\nconsole.log(flag);",
        "true",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Conditional Type Syntax» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(422,
        "Conditional Type Inference",
        "Conditional Type Inference: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Conditional Type Inference: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Conditional Type Inference: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Conditional Type Inference\ntype IsString<T> = T extends string ? true : false;\nconst flag: IsString<\"a\"> = true;\nconsole.log(flag);",
        "true",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Conditional Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(423,
        "infer Keyword",
        "infer Keyword: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["infer Keyword: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "infer Keyword: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// infer Keyword\ntype ElementType<T> = T extends (infer U)[] ? U : never;\nconst value: ElementType<string[]> = \"ok\";\nconsole.log(value);",
        "ok",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «infer Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(424,
        "Distributive Conditional Types",
        "Distributive Conditional Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Distributive Conditional Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Distributive Conditional Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Distributive Conditional Types\ntype ToArray<T> = T extends unknown ? T[] : never;\ntype Result = ToArray<string | number>;\nconst value: Result = [\"a\"];\nconsole.log(value[0]);",
        "a",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Distributive Conditional Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(425,
        "Mapped Types",
        "Mapped Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Mapped Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Mapped Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mapped Types\ntype Flags<T> = { readonly [K in keyof T]?: boolean };\nconst flags: Flags<{ a: number; b: string }> = { a: true };\nconsole.log(flags.a);",
        "true",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Mapped Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(426,
        "Mapping Modifiers",
        "Mapping Modifiers: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Mapping Modifiers: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Mapping Modifiers: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Mapping Modifiers\ntype Flags<T> = { readonly [K in keyof T]?: boolean };\nconst flags: Flags<{ a: number; b: string }> = { a: true };\nconsole.log(flags.a);",
        "true",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Mapping Modifiers» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(427,
        "Key Remapping",
        "Key Remapping: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Key Remapping: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Key Remapping: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Key Remapping\ntype Getters<T> = { [K in keyof T as \"get\" + Capitalize<string & K>]: () => T[K] };\ntype User = { name: string };\nconst getters: Getters<User> = { getName: () => \"Ali\" };\nconsole.log(getters.getName());",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Key Remapping» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(428,
        "Template Literal Types",
        "Template Literal Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Template Literal Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Template Literal Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Template Literal Types\ntype Role = \"admin\" | \"user\";\ntype Event = \"on\" + Capitalize<Role>;\nconst event: Event = \"onAdmin\";\nconsole.log(event);",
        "onAdmin",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Template Literal Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(429,
        "Recursive Conditional Types",
        "Recursive Conditional Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Recursive Conditional Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Recursive Conditional Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Conditional Types\ntype DeepReadonly<T> = { readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K] };\ntype Data = { user: { name: string } };\nconst data: DeepReadonly<Data> = { user: { name: \"Ali\" } };\nconsole.log(data.user.name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Recursive Conditional Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(430,
        "Recursive Mapped Types",
        "Recursive Mapped Types: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Recursive Mapped Types: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Recursive Mapped Types: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Mapped Types\ntype DeepReadonly<T> = { readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K] };\ntype Data = { user: { name: string } };\nconst data: DeepReadonly<Data> = { user: { name: \"Ali\" } };\nconsole.log(data.user.name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Recursive Mapped Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(431,
        "Type-Level Programming",
        "Type-Level Programming: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Type-Level Programming: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Type-Level Programming: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type-Level Programming\ntype Length<T extends readonly unknown[]> = T[\"length\"];\nconst count: Length<[1, 2, 3]> = 3;\nconsole.log(count);",
        "3",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Type-Level Programming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(432,
        "Type Manipulation Best Practices",
        "Type Manipulation Best Practices: Type manipulation با ساخت نوع‌های جدید از نوع‌های موجود، سیستم نوع TypeScript را به یک زبان برنامه‌نویسی در سطح نوع تبدیل می‌کند.",
        ["Type Manipulation Best Practices: Indexed access، keyof، typeof، conditional type، infer و mapped type نوع‌ها را بازخوانی، فیلتر و بازسازی می‌کنند.", "Type Manipulation Best Practices: Key remapping، template literal type، recursive type و mapped modifierها الگوهای پیچیدهٔ سطح نوع را بدون تکرار کد ممکن می‌سازند.", "این درس بخشی از «22. Type Manipulation» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Manipulation Best Practices\ntype Nullable<T> = T | null;\ntype MaybeName = Nullable<string>;\nconst name: MaybeName = \"Ali\";\nconsole.log(name);",
        "Ali",
        "نوع‌های کمکی را کوچک و قابل خواندن نگه دار و هر نوع پیچیده را با یک نام معنادار مستند کن. (تمرین «Type Manipulation Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
