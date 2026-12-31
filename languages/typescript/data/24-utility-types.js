(function () {
    const add = typescriptGroup("24. Utility Types");

    add(456,
        "Introduction to Utility Types",
        "Introduction to Utility Types: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Introduction to Utility Types: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Introduction to Utility Types: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Utility Types\ninterface User { id: number; name: string; }\nconst patch: Partial<User> = { name: \"Ali\" };\nconsole.log(patch.name ?? \"none\");",
        "Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Introduction to Utility Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(457,
        "Partial<T>",
        "Partial<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Partial<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Partial<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Partial<T>\ninterface User { id: number; name: string; }\nconst patch: Partial<User> = { name: \"Ali\" };\nconsole.log(patch.name ?? \"none\");",
        "Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Partial<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(458,
        "Required<T>",
        "Required<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Required<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Required<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Required<T>\ninterface Config { host?: string; port?: number; }\nconst config: Required<Config> = { host: \"localhost\", port: 3000 };\nconsole.log(config.port);",
        "3000",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Required<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(459,
        "Readonly<T>",
        "Readonly<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Readonly<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Readonly<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Readonly<T>\ninterface Todo { title: string; }\nconst todo: Readonly<Todo> = { title: \"Learn\" };\nconsole.log(todo.title);",
        "Learn",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Readonly<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(460,
        "Record<K, T>",
        "Record<K, T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Record<K, T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Record<K, T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Record<K, T>\nconst scores: Record<string, number> = { math: 20, physics: 18 };\nconsole.log(scores.math);",
        "20",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Record<K, T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(461,
        "Pick<T, K>",
        "Pick<T, K>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Pick<T, K>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Pick<T, K>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Pick<T, K>\ninterface User { id: number; name: string; email: string; }\ntype PublicUser = Pick<User, \"id\" | \"name\">;\nconst user: PublicUser = { id: 1, name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Pick<T, K>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(462,
        "Omit<T, K>",
        "Omit<T, K>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Omit<T, K>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Omit<T, K>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Omit<T, K>\ninterface User { id: number; name: string; email: string; }\ntype SafeUser = Omit<User, \"email\">;\nconst user: SafeUser = { id: 1, name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Omit<T, K>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(463,
        "Exclude<T, U>",
        "Exclude<T, U>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Exclude<T, U>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Exclude<T, U>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Exclude<T, U>\ntype Status = \"active\" | \"inactive\" | \"pending\";\ntype FinalStatus = Exclude<Status, \"pending\">;\nconst status: FinalStatus = \"active\";\nconsole.log(status);",
        "active",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Exclude<T, U>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(464,
        "Extract<T, U>",
        "Extract<T, U>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Extract<T, U>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Extract<T, U>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Extract<T, U>\ntype Value = Extract<\"a\" | \"b\" | 1, string>;\nconst value: Value = \"b\";\nconsole.log(value);",
        "b",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Extract<T, U>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(465,
        "NonNullable<T>",
        "NonNullable<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["NonNullable<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "NonNullable<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NonNullable<T>\ntype Name = string | null | undefined;\nconst name: NonNullable<Name> = \"Ali\";\nconsole.log(name);",
        "Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «NonNullable<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(466,
        "Parameters<T>",
        "Parameters<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Parameters<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Parameters<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Parameters<T>\nfunction add(a: number, b: number): number { return a + b; }\ntype Args = Parameters<typeof add>;\ntype Result = ReturnType<typeof add>;\nconst args: Args = [2, 3];\nconst result: Result = add(...args);\nconsole.log(result);",
        "5",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Parameters<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(467,
        "ConstructorParameters<T>",
        "ConstructorParameters<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["ConstructorParameters<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "ConstructorParameters<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ConstructorParameters<T>\nclass Person { constructor(public name: string) {} }\ntype Args = ConstructorParameters<typeof Person>;\ntype Instance = InstanceType<typeof Person>;\nconst args: Args = [\"Ali\"];\nconst person: Instance = new Person(...args);\nconsole.log(person.name);",
        "Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «ConstructorParameters<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(468,
        "ReturnType<T>",
        "ReturnType<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["ReturnType<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "ReturnType<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ReturnType<T>\nfunction add(a: number, b: number): number { return a + b; }\ntype Args = Parameters<typeof add>;\ntype Result = ReturnType<typeof add>;\nconst args: Args = [2, 3];\nconst result: Result = add(...args);\nconsole.log(result);",
        "5",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «ReturnType<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(469,
        "InstanceType<T>",
        "InstanceType<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["InstanceType<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "InstanceType<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// InstanceType<T>\nclass Person { constructor(public name: string) {} }\ntype Args = ConstructorParameters<typeof Person>;\ntype Instance = InstanceType<typeof Person>;\nconst args: Args = [\"Ali\"];\nconst person: Instance = new Person(...args);\nconsole.log(person.name);",
        "Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «InstanceType<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(470,
        "ThisParameterType<T>",
        "ThisParameterType<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["ThisParameterType<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "ThisParameterType<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ThisParameterType<T>\nfunction greet(this: { name: string }, greeting: string): string {\n  return greeting + \" \" + this.name;\n}\ntype This = ThisParameterType<typeof greet>;\nconst fn: OmitThisParameter<typeof greet> = greet.bind({ name: \"Ali\" });\nconsole.log(fn(\"Hi\"));",
        "Hi Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «ThisParameterType<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(471,
        "OmitThisParameter<T>",
        "OmitThisParameter<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["OmitThisParameter<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "OmitThisParameter<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// OmitThisParameter<T>\nfunction greet(this: { name: string }, greeting: string): string {\n  return greeting + \" \" + this.name;\n}\ntype This = ThisParameterType<typeof greet>;\nconst fn: OmitThisParameter<typeof greet> = greet.bind({ name: \"Ali\" });\nconsole.log(fn(\"Hi\"));",
        "Hi Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «OmitThisParameter<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(472,
        "ThisType<T>",
        "ThisType<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["ThisType<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "ThisType<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// ThisType<T>\ntype User = { name: string; greet: () => string } & ThisType<{ name: string }>;\nconst user: User = { name: \"Ali\", greet() { return \"Hi \" + this.name; } };\nconsole.log(user.greet());",
        "Hi Ali",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «ThisType<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(473,
        "Awaited<T>",
        "Awaited<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Awaited<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Awaited<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Awaited<T>\nasync function load(): Promise<string> { return \"done\"; }\ntype Loaded = Awaited<ReturnType<typeof load>>;\nconst value: Loaded = \"done\";\nconsole.log(value);",
        "done",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Awaited<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(474,
        "NoInfer<T>",
        "NoInfer<T>: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["NoInfer<T>: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "NoInfer<T>: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NoInfer<T>\nfunction choose<T>(items: T[], selected: NoInfer<T>): T {\n  return selected;\n}\nconsole.log(choose([\"a\", \"b\"], \"a\"));",
        "a",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «NoInfer<T>» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(475,
        "Intrinsic String Manipulation Types",
        "Intrinsic String Manipulation Types: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Intrinsic String Manipulation Types: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Intrinsic String Manipulation Types: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Intrinsic String Manipulation Types\ntype Upper = Uppercase<\"hello\">;\nconst value: Upper = \"HELLO\";\nconsole.log(value);",
        "HELLO",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Intrinsic String Manipulation Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(476,
        "Utility Types with Generics",
        "Utility Types with Generics: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Utility Types with Generics: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Utility Types with Generics: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Utility Types with Generics\ntype Nullable<T> = T | null;\ntype MaybeString = Nullable<string>;\nconst value: MaybeString = null;\nconsole.log(value);",
        "null",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Utility Types with Generics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(477,
        "Creating Custom Utility Types",
        "Creating Custom Utility Types: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Creating Custom Utility Types: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Creating Custom Utility Types: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Creating Custom Utility Types\ntype Nullable<T> = T | null;\ntype MaybeString = Nullable<string>;\nconst value: MaybeString = null;\nconsole.log(value);",
        "null",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Creating Custom Utility Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(478,
        "Utility Type Best Practices",
        "Utility Type Best Practices: Utility typeهای داخلی TypeScript عملیات رایج روی نوع‌ها مانند اختیاری‌کردن، انتخاب، حذف و استخراج نوع را بدون بازنویسی انجام می‌دهند.",
        ["Utility Type Best Practices: Partial، Required، Readonly، Record، Pick و Omit شکل اشیاء را تغییر می‌دهند و Exclude، Extract و NonNullable اعضای union را فیلتر می‌کنند.", "Utility Type Best Practices: Parameters، ConstructorParameters، ReturnType، InstanceType و Awaited نوع توابع و Promiseها را استخراج می‌کنند و NoInfer کنترل استنتاج را فراهم می‌کند.", "این درس بخشی از «24. Utility Types» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Utility Type Best Practices\ntype Nullable<T> = T | null;\ntype MaybeString = Nullable<string>;\nconst value: MaybeString = null;\nconsole.log(value);",
        "null",
        "قبل از ساخت نوع دستی، بررسی کن که یک utility type داخلی نیاز را برآورده می‌کند یا خیر. (تمرین «Utility Type Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
