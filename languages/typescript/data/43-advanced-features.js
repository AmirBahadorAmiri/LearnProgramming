(function () {
    const add = typescriptGroup("43. Advanced TypeScript Features");

    add(939,
        "Declaration Merging",
        "Declaration Merging: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Declaration Merging: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Declaration Merging: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Declaration Merging\ninterface User { name: string; }\ninterface User { age: number; }\nnamespace Utils { export const name = \"Utils\"; }\nnamespace Utils { export function upper(value: string): string { return value.toUpperCase(); } }\nconst user: User = { name: \"Ali\", age: 20 };\nconsole.log(user.name, Utils.upper(\"ts\"));",
        "Ali TS",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Declaration Merging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(940,
        "Module Augmentation",
        "Module Augmentation: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Module Augmentation: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Module Augmentation: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Module Augmentation\nexport {};\ndeclare global { interface Window { appVersion: string; } }\ndeclare module \"my-lib\" { interface Config { debug: boolean; } }\nconsole.log(\"augmentations declared\");",
        "augmentations declared",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Module Augmentation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(941,
        "Namespace Merging",
        "Namespace Merging: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Namespace Merging: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Namespace Merging: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Namespace Merging\ninterface User { name: string; }\ninterface User { age: number; }\nnamespace Utils { export const name = \"Utils\"; }\nnamespace Utils { export function upper(value: string): string { return value.toUpperCase(); } }\nconst user: User = { name: \"Ali\", age: 20 };\nconsole.log(user.name, Utils.upper(\"ts\"));",
        "Ali TS",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Namespace Merging» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(942,
        "Global Augmentation",
        "Global Augmentation: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Global Augmentation: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Global Augmentation: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Global Augmentation\nexport {};\ndeclare global { interface Window { appVersion: string; } }\ndeclare module \"my-lib\" { interface Config { debug: boolean; } }\nconsole.log(\"augmentations declared\");",
        "augmentations declared",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Global Augmentation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(943,
        "Symbols",
        "Symbols: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Symbols: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Symbols: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Symbols\nconst id: unique symbol = Symbol(\"id\");\nconst user = { [id]: 1, name: \"Ali\" };\nconsole.log(user[id], typeof Symbol.iterator);",
        "1 symbol",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Symbols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(944,
        "Unique Symbols",
        "Unique Symbols: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Unique Symbols: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Unique Symbols: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Unique Symbols\nconst id: unique symbol = Symbol(\"id\");\nconst user = { [id]: 1, name: \"Ali\" };\nconsole.log(user[id], typeof Symbol.iterator);",
        "1 symbol",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Unique Symbols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(945,
        "Well-Known Symbols",
        "Well-Known Symbols: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Well-Known Symbols: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Well-Known Symbols: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Well-Known Symbols\nconst id: unique symbol = Symbol(\"id\");\nconst user = { [id]: 1, name: \"Ali\" };\nconsole.log(user[id], typeof Symbol.iterator);",
        "1 symbol",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Well-Known Symbols» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(946,
        "Type Compatibility",
        "Type Compatibility: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Type Compatibility: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Type Compatibility: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Compatibility\nconst names = [\"Ali\", \"Sara\"];\nconst lengths = names.map(name => name.length);\nconsole.log(lengths.join(\",\"));",
        "3,4",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Type Compatibility» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(947,
        "Type Inference",
        "Type Inference: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Type Inference: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Type Inference: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Inference\nconst names = [\"Ali\", \"Sara\"];\nconst lengths = names.map(name => name.length);\nconsole.log(lengths.join(\",\"));",
        "3,4",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Type Inference» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(948,
        "Contextual Typing",
        "Contextual Typing: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Contextual Typing: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Contextual Typing: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Contextual Typing\nconst names = [\"Ali\", \"Sara\"];\nconst lengths = names.map(name => name.length);\nconsole.log(lengths.join(\",\"));",
        "3,4",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Contextual Typing» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(949,
        "Variance Annotations",
        "Variance Annotations: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Variance Annotations: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Variance Annotations: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Variance Annotations\ninterface Producer<out T> { get(): T; }\nconst producer: Producer<string> = { get: () => \"ok\" };\nconsole.log(producer.get());",
        "ok",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Variance Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(950,
        "Type Erasure",
        "Type Erasure: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Type Erasure: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Type Erasure: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Type Erasure\nfunction identity<T>(value: T): T { return value; }\nconsole.log(identity<string>(\"runtime value\"), typeof identity);",
        "runtime value function",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Type Erasure» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(951,
        "Runtime vs Compile-Time Types",
        "Runtime vs Compile-Time Types: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Runtime vs Compile-Time Types: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Runtime vs Compile-Time Types: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Runtime vs Compile-Time Types\nfunction identity<T>(value: T): T { return value; }\nconsole.log(identity<string>(\"runtime value\"), typeof identity);",
        "runtime value function",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Runtime vs Compile-Time Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(952,
        "satisfies Operator",
        "satisfies Operator: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["satisfies Operator: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "satisfies Operator: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// satisfies Operator\nconst config = { host: \"localhost\", port: 3000 }\n  satisfies { host: string; port: number };\nconsole.log(config.port);",
        "3000",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «satisfies Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(953,
        "const Type Parameters",
        "const Type Parameters: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["const Type Parameters: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "const Type Parameters: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// const Type Parameters\nfunction tuple<const T extends readonly unknown[]>(items: T): T { return items; }\nconst pair = tuple([\"a\", 1]);\nconsole.log(pair[0], pair[1]);",
        "a 1",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «const Type Parameters» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(954,
        "NoInfer Utility Type",
        "NoInfer Utility Type: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["NoInfer Utility Type: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "NoInfer Utility Type: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// NoInfer Utility Type\nfunction select<T>(items: T[], value: NoInfer<T>): T { return value; }\nconsole.log(select([1, 2], 2));",
        "2",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «NoInfer Utility Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(955,
        "Intrinsic Types",
        "Intrinsic Types: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Intrinsic Types: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Intrinsic Types: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Intrinsic Types\ntype Upper = Uppercase<\"typescript\">;\nconst value: Upper = \"TYPESCRIPT\";\nconsole.log(value);",
        "TYPESCRIPT",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Intrinsic Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(956,
        "Recursive Type Computation",
        "Recursive Type Computation: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Recursive Type Computation: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Recursive Type Computation: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Recursive Type Computation\ntype Flatten<T> = T extends Array<infer U> ? Flatten<U> : T;\ntype Value = Flatten<number[][][]>;\nconst value: Value = 5;\nconsole.log(value);",
        "5",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Recursive Type Computation» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(957,
        "Advanced Type-Level Programming",
        "Advanced Type-Level Programming: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Advanced Type-Level Programming: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Advanced Type-Level Programming: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Type-Level Programming\ntype IsTuple<T extends readonly unknown[]> = number extends T[\"length\"] ? false : true;\nconst isTuple: IsTuple<[number, string]> = true;\nconsole.log(isTuple);",
        "true",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Advanced Type-Level Programming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(958,
        "Advanced Feature Best Practices",
        "Advanced Feature Best Practices: ویژگی‌های پیشرفتهٔ TypeScript شامل declaration merging، symbolها، type erasure، satisfies و نوع‌های سطح بالاتر است.",
        ["Advanced Feature Best Practices: Declaration merging و augmentation قراردادها را گسترش می‌دهند، unique symbolها کلیدهای امن می‌سازند و variance annotationها رابطهٔ نوع‌ها را کنترل می‌کند.", "Advanced Feature Best Practices: Type erasure نشان می‌دهد نوع‌ها در زمان اجرا حذف می‌شوند؛ const type parameter، NoInfer و satisfies کنترل دقیق استنتاج و اعتبارسنجی می‌دهند.", "این درس بخشی از «43. Advanced TypeScript Features» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Advanced Feature Best Practices\ntype IsTuple<T extends readonly unknown[]> = number extends T[\"length\"] ? false : true;\nconst isTuple: IsTuple<[number, string]> = true;\nconsole.log(isTuple);",
        "true",
        "قبل از استفاده از نوع‌های پیچیده، سادگی و خوانایی را بسنج و رفتار runtime را جدا از نوع‌ها تست کن. (تمرین «Advanced Feature Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
