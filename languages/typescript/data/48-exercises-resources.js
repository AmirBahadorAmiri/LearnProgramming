(function () {
    const add = typescriptGroup("48. Exercises and Learning Resources");

    add(1032,
        "TypeScript Syntax Exercises",
        "TypeScript Syntax Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Syntax Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Syntax Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Syntax Exercises\nfunction exercise(value: number): number { return value * 2; }\nconsole.log(exercise(21));",
        "42",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Syntax Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1033,
        "Variables and Data Types Exercises",
        "Variables and Data Types Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Variables and Data Types Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Variables and Data Types Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variables and Data Types Exercises\nconst name: string = \"Ali\";\nlet age: number = 20;\nconst active: boolean = true;\nconsole.log(name, age, active);",
        "Ali 20 true",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Variables and Data Types Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1034,
        "Operators Exercises",
        "Operators Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Operators Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Operators Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Operators Exercises\nconsole.log((10 + 5) * 2, 20 % 6);",
        "30 2",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Operators Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1035,
        "Control Flow Exercises",
        "Control Flow Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Control Flow Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Control Flow Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Control Flow Exercises\nfunction grade(score: number): string {\n  if (score >= 90) return \"A\";\n  if (score >= 80) return \"B\";\n  return \"C\";\n}\nconsole.log(grade(85));",
        "B",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Control Flow Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1036,
        "Loops Exercises",
        "Loops Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Loops Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Loops Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Loops Exercises\nlet sum = 0;\nfor (let i = 1; i <= 5; i++) sum += i;\nconsole.log(sum);",
        "15",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Loops Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1037,
        "Arrays and Tuples Exercises",
        "Arrays and Tuples Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Arrays and Tuples Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Arrays and Tuples Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Arrays and Tuples Exercises\nconst items: [string, number] = [\"book\", 2];\nconst copy = [...items, \"extra\"];\nconsole.log(copy.join(\",\"));",
        "book,2,extra",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Arrays and Tuples Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1038,
        "Object Type Exercises",
        "Object Type Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Object Type Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Object Type Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Object Type Exercises\ninterface Product { id: number; title: string; price?: number; }\nconst product: Product = { id: 1, title: \"Pen\" };\nconsole.log(product.title);",
        "Pen",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Object Type Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1039,
        "Functions Exercises",
        "Functions Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Functions Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Functions Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Functions Exercises\nfunction greet(name: string, greeting = \"Hello\"): string {\n  return greeting + \" \" + name;\n}\nconsole.log(greet(\"Ali\", \"Hi\"));",
        "Hi Ali",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Functions Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1040,
        "Type Aliases and Interfaces Exercises",
        "Type Aliases and Interfaces Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Type Aliases and Interfaces Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Type Aliases and Interfaces Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Aliases and Interfaces Exercises\ntype Entity = { id: number };\ninterface User extends Entity { name: string; }\nconst user: User = { id: 1, name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Type Aliases and Interfaces Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1041,
        "Union and Intersection Exercises",
        "Union and Intersection Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Union and Intersection Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Union and Intersection Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Union and Intersection Exercises\ntype Admin = { role: \"admin\" } & { permissions: string[] };\nconst admin: Admin = { role: \"admin\", permissions: [\"read\"] };\nconsole.log(admin.permissions.length);",
        "1",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Union and Intersection Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1042,
        "Type Narrowing Exercises",
        "Type Narrowing Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Type Narrowing Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Type Narrowing Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Narrowing Exercises\nfunction length(value: string | string[]): number {\n  return typeof value === \"string\" ? value.length : value.length;\n}\nconsole.log(length(\"test\"));",
        "4",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Type Narrowing Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1043,
        "Generics Exercises",
        "Generics Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Generics Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Generics Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generics Exercises\nfunction first<T>(items: T[]): T { return items[0]; }\nconsole.log(first([\"a\", \"b\"]));",
        "a",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Generics Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1044,
        "Utility Types Exercises",
        "Utility Types Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Utility Types Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Utility Types Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Utility Types Exercises\ninterface User { id: number; name: string; email: string; }\ntype PublicUser = Omit<Pick<User, \"id\" | \"name\">, never>;\nconst user: PublicUser = { id: 1, name: \"Ali\" };\nconsole.log(user.name);",
        "Ali",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Utility Types Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1045,
        "Classes and OOP Exercises",
        "Classes and OOP Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Classes and OOP Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Classes and OOP Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Classes and OOP Exercises\nclass Counter {\n  private count = 0;\n  increment(): number { return ++this.count; }\n}\nconst counter = new Counter();\nconsole.log(counter.increment(), counter.increment());",
        "1 2",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Classes and OOP Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1046,
        "Modules Exercises",
        "Modules Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Modules Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Modules Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Modules Exercises\n// math.ts\nexport const add = (a: number, b: number): number => a + b;\n// app.ts\nimport { add } from \"./math\";\nconsole.log(add(2, 3));",
        "5",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Modules Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1047,
        "Async Programming Exercises",
        "Async Programming Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Async Programming Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Async Programming Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Programming Exercises\nasync function answer(): Promise<number> { return 42; }\nanswer().then(value => console.log(value));",
        "42",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Async Programming Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1048,
        "Advanced Types Exercises",
        "Advanced Types Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["Advanced Types Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "Advanced Types Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Types Exercises\ntype DeepReadonly<T> = { readonly [K in keyof T]: T[K] extends object ? DeepReadonly<T[K]> : T[K] };\ntype Settings = { theme: string; nested: { level: number } };\nconst settings: DeepReadonly<Settings> = { theme: \"dark\", nested: { level: 1 } };\nconsole.log(settings.nested.level);",
        "1",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «Advanced Types Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1049,
        "TypeScript Quizzes",
        "TypeScript Quizzes: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Quizzes: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Quizzes: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Quizzes\nconst question = \"What is the type of a value that never returns?\";\nconst answer = \"never\";\nconsole.log(question, \"->\", answer);",
        "What is the type of a value that never returns? -> never",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Quizzes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1050,
        "TypeScript Practice Problems",
        "TypeScript Practice Problems: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Practice Problems: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Practice Problems: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Practice Problems\nfunction reverse(text: string): string {\n  return [...text].reverse().join(\"\");\n}\nconsole.log(reverse(\"typescript\"));",
        "tpircsepyt",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Practice Problems» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1051,
        "TypeScript Coding Challenges",
        "TypeScript Coding Challenges: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Coding Challenges: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Coding Challenges: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Coding Challenges\nfunction fizzBuzz(n: number): string {\n  return n % 15 === 0 ? \"FizzBuzz\" : n % 3 === 0 ? \"Fizz\" : n % 5 === 0 ? \"Buzz\" : String(n);\n}\nconsole.log(fizzBuzz(15));",
        "FizzBuzz",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Coding Challenges» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1052,
        "TypeScript Documentation",
        "TypeScript Documentation: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Documentation: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Documentation: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Documentation\nconst docs = \"https://www.typescriptlang.org/docs/\";\nconsole.log(docs);",
        "https://www.typescriptlang.org/docs/",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Documentation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1053,
        "TypeScript Handbook",
        "TypeScript Handbook: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Handbook: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Handbook: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Handbook\nconst handbook = \"https://www.typescriptlang.org/docs/handbook/intro.html\";\nconsole.log(handbook);",
        "https://www.typescriptlang.org/docs/handbook/intro.html",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Handbook» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1054,
        "TypeScript Playground",
        "TypeScript Playground: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Playground: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Playground: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Playground\nconst playground = \"https://www.typescriptlang.org/play\";\nconsole.log(playground);",
        "https://www.typescriptlang.org/play",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Playground» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1055,
        "W3Schools TypeScript Exercises",
        "W3Schools TypeScript Exercises: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["W3Schools TypeScript Exercises: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "W3Schools TypeScript Exercises: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// W3Schools TypeScript Exercises\nconst exercises = \"https://www.w3schools.com/typescript/typescript_exercises.php\";\nconsole.log(exercises);",
        "https://www.w3schools.com/typescript/typescript_exercises.php",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «W3Schools TypeScript Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(1056,
        "TypeScript Community and Resources",
        "TypeScript Community and Resources: تمرین‌ها و منابع یادگیری TypeScript شامل تمرین‌های دسته‌بندی‌شده، آزمون‌ها، چالش‌ها و مستندات رسمی است.",
        ["TypeScript Community and Resources: تمرین‌های نحو، متغیرها، عملگرها، کنترل جریان، حلقه‌ها، آرایه‌ها، اشیاء، توابع، نوع‌ها، generic، کلاس‌ها، ماژول‌ها و async مهارت را تثبیت می‌کنند.", "TypeScript Community and Resources: مستندات رسمی، TypeScript Handbook، Playground و جامعهٔ توسعه‌دهندگان منابع به‌روز برای ادامهٔ یادگیری هستند.", "این درس بخشی از «48. Exercises and Learning Resources» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// TypeScript Community and Resources\nconst community = [\"TypeScript Discord\", \"GitHub Discussions\", \"Stack Overflow\"];\nconsole.log(community.join(\" | \"));",
        "TypeScript Discord | GitHub Discussions | Stack Overflow",
        "هر تمرین را بدون نگاه‌کردن به پاسخ بنویس، سپس خروجی را با نوع‌های مورد انتظار مقایسه کن و در Playground آزمایش کن. (تمرین «TypeScript Community and Resources» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
