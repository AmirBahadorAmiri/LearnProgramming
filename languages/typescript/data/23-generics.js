(function () {
    const add = typescriptGroup("23. Generics");

    add(433,
        "Introduction to Generics",
        "Introduction to Generics: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Introduction to Generics: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Introduction to Generics: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Generics\nfunction identity<T>(value: T): T {\n  return value;\n}\ntype Box<T> = { value: T };\nconst box: Box<number> = { value: 1 };\nconsole.log(identity<string>(\"ok\"), box.value);",
        "ok 1",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Introduction to Generics» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(434,
        "Generic Functions",
        "Generic Functions: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Functions: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Functions: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Functions\nfunction identity<T>(value: T): T {\n  return value;\n}\ntype Box<T> = { value: T };\nconst box: Box<number> = { value: 1 };\nconsole.log(identity<string>(\"ok\"), box.value);",
        "ok 1",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(435,
        "Generic Types",
        "Generic Types: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Types: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Types: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Types\nfunction identity<T>(value: T): T {\n  return value;\n}\ntype Box<T> = { value: T };\nconst box: Box<number> = { value: 1 };\nconsole.log(identity<string>(\"ok\"), box.value);",
        "ok 1",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(436,
        "Generic Interfaces",
        "Generic Interfaces: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Interfaces: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Interfaces: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Interfaces\ninterface Repository<T> { items: T[]; add(item: T): void; }\nclass MemoryRepository<T> implements Repository<T> {\n  items: T[] = [];\n  add(item: T) { this.items.push(item); }\n}\nconst repo = new MemoryRepository<string>();\nrepo.add(\"a\");\nconsole.log(repo.items.join(\",\"));",
        "a",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(437,
        "Generic Classes",
        "Generic Classes: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Classes: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Classes: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Classes\nclass Stack<T> {\n  private items: T[] = [];\n  push(item: T): void { this.items.push(item); }\n  pop(): T | undefined { return this.items.pop(); }\n}\nconst stack = new Stack<number>();\nstack.push(1);\nstack.push(2);\nconsole.log(stack.pop());",
        "2",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Classes» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(438,
        "Generic Type Aliases",
        "Generic Type Aliases: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Type Aliases: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Type Aliases: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Type Aliases\nfunction identity<T>(value: T): T {\n  return value;\n}\ntype Box<T> = { value: T };\nconst box: Box<number> = { value: 1 };\nconsole.log(identity<string>(\"ok\"), box.value);",
        "ok 1",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Type Aliases» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(439,
        "Generic Parameters",
        "Generic Parameters: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Parameters: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Parameters: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Parameters\nfunction pair<A, B>(a: A, b: B): [A, B] {\n  return [a, b];\n}\nconsole.log(pair(\"age\", 20).join(\"=\"));",
        "age=20",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(440,
        "Multiple Type Parameters",
        "Multiple Type Parameters: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Multiple Type Parameters: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Multiple Type Parameters: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Multiple Type Parameters\nfunction pair<A, B>(a: A, b: B): [A, B] {\n  return [a, b];\n}\nconsole.log(pair(\"age\", 20).join(\"=\"));",
        "age=20",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Multiple Type Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(441,
        "Generic Constraints",
        "Generic Constraints: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Constraints: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Constraints: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Constraints\nfunction prop<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconsole.log(prop({ name: \"Ali\" }, \"name\"));",
        "Ali",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(442,
        "keyof Constraints",
        "keyof Constraints: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["keyof Constraints: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "keyof Constraints: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// keyof Constraints\nfunction prop<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconsole.log(prop({ name: \"Ali\" }, \"name\"));",
        "Ali",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «keyof Constraints» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(443,
        "Generic Default Types",
        "Generic Default Types: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Default Types: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Default Types: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Default Types\ninterface ApiResponse<T = string> { data: T; }\nconst response: ApiResponse = { data: \"ok\" };\nconsole.log(response.data);",
        "ok",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Default Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(444,
        "Generic Parameter Defaults",
        "Generic Parameter Defaults: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Parameter Defaults: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Parameter Defaults: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Parameter Defaults\ninterface ApiResponse<T = string> { data: T; }\nconst response: ApiResponse = { data: \"ok\" };\nconsole.log(response.data);",
        "ok",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Parameter Defaults» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(445,
        "Generic Inference",
        "Generic Inference: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Inference: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Inference: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Inference\nfunction identity<T>(value: T): T {\n  return value;\n}\ntype Box<T> = { value: T };\nconst box: Box<number> = { value: 1 };\nconsole.log(identity<string>(\"ok\"), box.value);",
        "ok 1",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(446,
        "Explicit Generic Arguments",
        "Explicit Generic Arguments: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Explicit Generic Arguments: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Explicit Generic Arguments: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Explicit Generic Arguments\nfunction identity<T>(value: T): T {\n  return value;\n}\ntype Box<T> = { value: T };\nconst box: Box<number> = { value: 1 };\nconsole.log(identity<string>(\"ok\"), box.value);",
        "ok 1",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Explicit Generic Arguments» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(447,
        "Generic Utility Functions",
        "Generic Utility Functions: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Utility Functions: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Utility Functions: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Utility Functions\nfunction pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {\n  return items.map(item => item[key]);\n}\nconsole.log(pluck([{ id: 1 }, { id: 2 }], \"id\").join(\",\"));",
        "1,2",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Utility Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(448,
        "Generic Collections",
        "Generic Collections: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Collections: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Collections: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Collections\ninterface Repository<T> { items: T[]; add(item: T): void; }\nclass MemoryRepository<T> implements Repository<T> {\n  items: T[] = [];\n  add(item: T) { this.items.push(item); }\n}\nconst repo = new MemoryRepository<string>();\nrepo.add(\"a\");\nconsole.log(repo.items.join(\",\"));",
        "a",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Collections» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(449,
        "Generic Methods",
        "Generic Methods: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Methods: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Methods: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Methods\nclass Stack<T> {\n  private items: T[] = [];\n  push(item: T): void { this.items.push(item); }\n  pop(): T | undefined { return this.items.pop(); }\n}\nconst stack = new Stack<number>();\nstack.push(1);\nstack.push(2);\nconsole.log(stack.pop());",
        "2",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Methods» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(450,
        "Generic Call Signatures",
        "Generic Call Signatures: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Call Signatures: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Call Signatures: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Call Signatures\ninterface Mapper<T, U> { (value: T): U; }\nconst toLength: Mapper<string, number> = value => value.length;\nconsole.log(toLength(\"abc\"));",
        "3",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Call Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(451,
        "Generic Construct Signatures",
        "Generic Construct Signatures: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Construct Signatures: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Construct Signatures: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Construct Signatures\ntype BoxConstructor<T> = new (value: T) => { value: T };\nconst StringBox: BoxConstructor<string> = class { constructor(public value: string) {} };\nconsole.log(new StringBox(\"ts\").value);",
        "ts",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Construct Signatures» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(452,
        "Generic Conditional Types",
        "Generic Conditional Types: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Conditional Types: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Conditional Types: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Conditional Types\ntype Result<T> = T extends number ? \"number\" : \"other\";\nconst result: Result<string> = \"other\";\nconsole.log(result);",
        "other",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Conditional Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(453,
        "Generic Variance",
        "Generic Variance: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Variance: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Variance: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Variance\ninterface Producer<out T> { get(): T; }\nconst producer: Producer<string> = { get: () => \"ok\" };\nconsole.log(producer.get());",
        "ok",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Variance» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(454,
        "Generic Type Compatibility",
        "Generic Type Compatibility: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Type Compatibility: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Type Compatibility: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Type Compatibility\ninterface Box<T> { value: T; }\nconst box: Box<string> = { value: \"a\" };\nconst readonlyBox: { readonly value: string } = box;\nconsole.log(readonlyBox.value);",
        "a",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(455,
        "Generic Best Practices",
        "Generic Best Practices: Genericها تابع‌ها، نوع‌ها و کلاس‌ها را بدون از دست‌دادن اطلاعات نوع، برای چند نوع مختلف قابل استفاده می‌کنند.",
        ["Generic Best Practices: پارامتر نوعی با <T> تعریف می‌شود، می‌تواند constraint و default داشته باشد و در فراخوانی به‌صورت استنتاجی یا صریح مشخص شود.", "Generic Best Practices: Generic interface، class، method، call signature و construct signature کتابخانه‌های نوع‌ایمن می‌سازند و conditional type و variance رفتار پیشرفته را کنترل می‌کنند.", "این درس بخشی از «23. Generics» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generic Best Practices\nfunction wrap<T>(value: T): { value: T } {\n  return { value };\n}\nconsole.log(wrap(5).value);",
        "5",
        "نام پارامتر نوعی را معنادار انتخاب کن و constraint را فقط به ویژگی‌هایی محدود کن که واقعاً استفاده می‌شوند. (تمرین «Generic Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
