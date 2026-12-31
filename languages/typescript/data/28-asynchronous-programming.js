(function () {
    const add = typescriptGroup("28. Asynchronous Programming");

    add(567,
        "Introduction to Asynchronous Programming",
        "Introduction to Asynchronous Programming: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Introduction to Asynchronous Programming: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Introduction to Asynchronous Programming: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Asynchronous Programming\nconsole.log(\"start\");\nPromise.resolve().then(() => console.log(\"microtask\"));\nconsole.log(\"end\");",
        "start\nend\nmicrotask",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Introduction to Asynchronous Programming» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(568,
        "Synchronous vs Asynchronous Code",
        "Synchronous vs Asynchronous Code: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Synchronous vs Asynchronous Code: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Synchronous vs Asynchronous Code: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Synchronous vs Asynchronous Code\nconsole.log(\"start\");\nPromise.resolve().then(() => console.log(\"microtask\"));\nconsole.log(\"end\");",
        "start\nend\nmicrotask",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Synchronous vs Asynchronous Code» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(569,
        "Event Loop",
        "Event Loop: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Event Loop: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Event Loop: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Event Loop\nconsole.log(\"start\");\nPromise.resolve().then(() => console.log(\"microtask\"));\nconsole.log(\"end\");",
        "start\nend\nmicrotask",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Event Loop» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(570,
        "Callbacks",
        "Callbacks: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Callbacks: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Callbacks: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Callbacks\ntype Callback = (value: string) => void;\nfunction fetchData(callback: Callback): void {\n  callback(\"data\");\n}\nfetchData(value => console.log(value));",
        "data",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Callbacks» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(571,
        "Callback Functions",
        "Callback Functions: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Callback Functions: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Callback Functions: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Callback Functions\ntype Callback = (value: string) => void;\nfunction fetchData(callback: Callback): void {\n  callback(\"data\");\n}\nfetchData(value => console.log(value));",
        "data",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Callback Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(572,
        "Callback Type Definitions",
        "Callback Type Definitions: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Callback Type Definitions: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Callback Type Definitions: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Callback Type Definitions\ntype Callback = (value: string) => void;\nfunction fetchData(callback: Callback): void {\n  callback(\"data\");\n}\nfetchData(value => console.log(value));",
        "data",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Callback Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(573,
        "Promises",
        "Promises: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promises: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promises: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promises\nconst promise: Promise<number> = Promise.resolve(42);\npromise.then(value => console.log(value));",
        "42",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promises» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(574,
        "Promise Types",
        "Promise Types: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promise Types: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promise Types: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise Types\nconst promise: Promise<number> = Promise.resolve(42);\npromise.then(value => console.log(value));",
        "42",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promise Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(575,
        "Promise Chaining",
        "Promise Chaining: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promise Chaining: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promise Chaining: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise Chaining\nPromise.resolve(2).then(n => n * 3).then(n => console.log(n));",
        "6",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promise Chaining» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(576,
        "Promise Error Handling",
        "Promise Error Handling: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promise Error Handling: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promise Error Handling: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise Error Handling\nPromise.reject(new Error(\"failed\")).catch(error => console.log(error.message));",
        "failed",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promise Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(577,
        "Promise.all()",
        "Promise.all(): برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promise.all(): Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promise.all(): async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise.all()\nPromise.all([Promise.resolve(1), Promise.resolve(2)])\n  .then(values => console.log(values.join(\",\")));",
        "1,2",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promise.all()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(578,
        "Promise.allSettled()",
        "Promise.allSettled(): برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promise.allSettled(): Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promise.allSettled(): async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise.allSettled()\nPromise.allSettled([Promise.resolve(1), Promise.reject(\"x\")])\n  .then(results => console.log(results[0].status, results[1].status));",
        "fulfilled rejected",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promise.allSettled()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(579,
        "Promise.race()",
        "Promise.race(): برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promise.race(): Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promise.race(): async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise.race()\nPromise.race([\n  Promise.resolve(\"fast\"),\n  new Promise(resolve => setTimeout(() => resolve(\"slow\"), 100))\n]).then(value => console.log(value));",
        "fast",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promise.race()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(580,
        "Promise.any()",
        "Promise.any(): برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Promise.any(): Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Promise.any(): async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Promise.any()\nPromise.any([Promise.reject(\"x\"), Promise.resolve(\"ok\")])\n  .then(value => console.log(value));",
        "ok",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Promise.any()» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(581,
        "async Functions",
        "async Functions: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["async Functions: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "async Functions: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// async Functions\nasync function load(): Promise<string> {\n  return \"loaded\";\n}\nasync function main(): Promise<void> {\n  const value: string = await load();\n  console.log(value);\n}\nmain();",
        "loaded",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «async Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(582,
        "await Operator",
        "await Operator: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["await Operator: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "await Operator: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// await Operator\nasync function load(): Promise<string> {\n  return \"loaded\";\n}\nasync function main(): Promise<void> {\n  const value: string = await load();\n  console.log(value);\n}\nmain();",
        "loaded",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «await Operator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(583,
        "Async Function Return Types",
        "Async Function Return Types: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Async Function Return Types: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Async Function Return Types: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Function Return Types\nasync function load(): Promise<string> {\n  return \"loaded\";\n}\nasync function main(): Promise<void> {\n  const value: string = await load();\n  console.log(value);\n}\nmain();",
        "loaded",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Async Function Return Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(584,
        "Async Error Handling",
        "Async Error Handling: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Async Error Handling: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Async Error Handling: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Error Handling\nasync function run(): Promise<void> {\n  try {\n    await Promise.reject(new Error(\"boom\"));\n  } catch (error) {\n    console.log((error as Error).message);\n  }\n}\nrun();",
        "boom",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Async Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(585,
        "Async Iterators",
        "Async Iterators: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Async Iterators: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Async Iterators: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Iterators\nasync function* values(): AsyncGenerator<number> {\n  yield 1;\n  yield 2;\n}\nasync function main(): Promise<void> {\n  for await (const value of values()) console.log(value);\n}\nmain();",
        "1\n2",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Async Iterators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(586,
        "Async Generators",
        "Async Generators: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Async Generators: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Async Generators: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Generators\nasync function* values(): AsyncGenerator<number> {\n  yield 1;\n  yield 2;\n}\nasync function main(): Promise<void> {\n  for await (const value of values()) console.log(value);\n}\nmain();",
        "1\n2",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Async Generators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(587,
        "for await...of",
        "for await...of: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["for await...of: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "for await...of: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// for await...of\nasync function* values(): AsyncGenerator<number> {\n  yield 1;\n  yield 2;\n}\nasync function main(): Promise<void> {\n  for await (const value of values()) console.log(value);\n}\nmain();",
        "1\n2",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «for await...of» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(588,
        "Awaited Utility Type",
        "Awaited Utility Type: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Awaited Utility Type: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Awaited Utility Type: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Awaited Utility Type\ntype Result = Awaited<Promise<string>>;\nconst result: Result = \"ok\";\nconsole.log(result);",
        "ok",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Awaited Utility Type» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(589,
        "Typing Asynchronous APIs",
        "Typing Asynchronous APIs: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Typing Asynchronous APIs: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Typing Asynchronous APIs: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Typing Asynchronous APIs\ninterface Api {\n  getUser(id: number): Promise<{ name: string }>;\n}\nconst api: Api = {\n  async getUser() { return { name: \"Ali\" }; }\n};\napi.getUser(1).then(user => console.log(user.name));",
        "Ali",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Typing Asynchronous APIs» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(590,
        "Asynchronous Best Practices",
        "Asynchronous Best Practices: برنامه‌نویسی ناهمگام در TypeScript با Promise، async/await، callback و async iterator مدیریت می‌شود.",
        ["Asynchronous Best Practices: Promises زنجیره‌پذیری و مدیریت خطا را ممکن می‌کنند و Promise.all، allSettled، race و any ترکیب چند عملیات را ساده می‌کنند.", "Asynchronous Best Practices: async/await کد ناهمگام را خوانا می‌کند، return type همیشه Promise است و async generatorها با for await...of پیمایش می‌شوند.", "این درس بخشی از «28. Asynchronous Programming» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Asynchronous Best Practices\ninterface Api {\n  getUser(id: number): Promise<{ name: string }>;\n}\nconst api: Api = {\n  async getUser() { return { name: \"Ali\" }; }\n};\napi.getUser(1).then(user => console.log(user.name));",
        "Ali",
        "خطاها را در try/catch یا catch Promise مدیریت کن و برای عملیات مستقل از Promise.all استفاده کن. (تمرین «Asynchronous Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
