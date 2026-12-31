(function () {
    const add = typescriptGroup("29. Iterators and Generators");

    add(591,
        "Introduction to Iterators",
        "Introduction to Iterators: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Introduction to Iterators: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Introduction to Iterators: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Introduction to Iterators\nconst iterable: Iterable<number> = {\n  [Symbol.iterator](): Iterator<number> {\n    let current = 0;\n    return {\n      next(): IteratorResult<number> {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...iterable].join(\",\"));",
        "1,2",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Introduction to Iterators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(592,
        "Iterable Objects",
        "Iterable Objects: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Iterable Objects: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Iterable Objects: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterable Objects\nconst iterable: Iterable<number> = {\n  [Symbol.iterator](): Iterator<number> {\n    let current = 0;\n    return {\n      next(): IteratorResult<number> {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...iterable].join(\",\"));",
        "1,2",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Iterable Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(593,
        "Iterator Objects",
        "Iterator Objects: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Iterator Objects: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Iterator Objects: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterator Objects\nconst iterable: Iterable<number> = {\n  [Symbol.iterator](): Iterator<number> {\n    let current = 0;\n    return {\n      next(): IteratorResult<number> {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...iterable].join(\",\"));",
        "1,2",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Iterator Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(594,
        "Iterable Protocol",
        "Iterable Protocol: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Iterable Protocol: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Iterable Protocol: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterable Protocol\nconst iterable: Iterable<number> = {\n  [Symbol.iterator](): Iterator<number> {\n    let current = 0;\n    return {\n      next(): IteratorResult<number> {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...iterable].join(\",\"));",
        "1,2",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Iterable Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(595,
        "Iterator Protocol",
        "Iterator Protocol: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Iterator Protocol: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Iterator Protocol: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterator Protocol\nconst iterable: Iterable<number> = {\n  [Symbol.iterator](): Iterator<number> {\n    let current = 0;\n    return {\n      next(): IteratorResult<number> {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...iterable].join(\",\"));",
        "1,2",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Iterator Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(596,
        "IteratorResult",
        "IteratorResult: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["IteratorResult: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "IteratorResult: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// IteratorResult\nconst iterable: Iterable<number> = {\n  [Symbol.iterator](): Iterator<number> {\n    let current = 0;\n    return {\n      next(): IteratorResult<number> {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...iterable].join(\",\"));",
        "1,2",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «IteratorResult» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(597,
        "Symbol.iterator",
        "Symbol.iterator: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Symbol.iterator: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Symbol.iterator: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Symbol.iterator\nconst iterable: Iterable<number> = {\n  [Symbol.iterator](): Iterator<number> {\n    let current = 0;\n    return {\n      next(): IteratorResult<number> {\n        return current < 2\n          ? { value: ++current, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...iterable].join(\",\"));",
        "1,2",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Symbol.iterator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(598,
        "Custom Iterables",
        "Custom Iterables: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Custom Iterables: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Custom Iterables: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Custom Iterables\nclass Range {\n  constructor(private start: number, private end: number) {}\n  *[Symbol.iterator](): Generator<number> {\n    for (let value = this.start; value <= this.end; value++) yield value;\n  }\n}\nconsole.log([...new Range(1, 3)].join(\",\"));",
        "1,2,3",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Custom Iterables» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(599,
        "Generator Functions",
        "Generator Functions: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Generator Functions: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Generator Functions: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generator Functions\nfunction* numbers(): Generator<number, string, void> {\n  yield 1;\n  yield 2;\n  return \"done\";\n}\nconst generator = numbers();\nconsole.log(generator.next().value, generator.next().value, generator.next().value);",
        "1 2 done",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Generator Functions» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(600,
        "Generator Objects",
        "Generator Objects: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Generator Objects: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Generator Objects: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generator Objects\nfunction* numbers(): Generator<number, string, void> {\n  yield 1;\n  yield 2;\n  return \"done\";\n}\nconst generator = numbers();\nconsole.log(generator.next().value, generator.next().value, generator.next().value);",
        "1 2 done",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Generator Objects» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(601,
        "yield Keyword",
        "yield Keyword: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["yield Keyword: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "yield Keyword: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// yield Keyword\nfunction* numbers(): Generator<number, string, void> {\n  yield 1;\n  yield 2;\n  return \"done\";\n}\nconst generator = numbers();\nconsole.log(generator.next().value, generator.next().value, generator.next().value);",
        "1 2 done",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «yield Keyword» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(602,
        "yield*",
        "yield*: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["yield*: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "yield*: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// yield*\nfunction* inner(): Generator<number> {\n  yield 2;\n  yield 3;\n}\nfunction* outer(): Generator<number> {\n  yield 1;\n  yield* inner();\n}\nconsole.log([...outer()].join(\",\"));",
        "1,2,3",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «yield*» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(603,
        "Generator Return Types",
        "Generator Return Types: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Generator Return Types: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Generator Return Types: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Generator Return Types\nfunction* numbers(): Generator<number, string, void> {\n  yield 1;\n  yield 2;\n  return \"done\";\n}\nconst generator = numbers();\nconsole.log(generator.next().value, generator.next().value, generator.next().value);",
        "1 2 done",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Generator Return Types» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(604,
        "Async Generators",
        "Async Generators: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Async Generators: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Async Generators: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Generators\nconst asyncIterable: AsyncIterable<string> = {\n  [Symbol.asyncIterator](): AsyncIterator<string> {\n    let done = false;\n    return {\n      async next(): Promise<IteratorResult<string>> {\n        if (done) return { value: undefined, done: true };\n        done = true;\n        return { value: \"ok\", done: false };\n      }\n    };\n  }\n};\nasync function main(): Promise<void> {\n  for await (const value of asyncIterable) console.log(value);\n}\nmain();",
        "ok",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Async Generators» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(605,
        "Async Iterable Protocol",
        "Async Iterable Protocol: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Async Iterable Protocol: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Async Iterable Protocol: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Async Iterable Protocol\nconst asyncIterable: AsyncIterable<string> = {\n  [Symbol.asyncIterator](): AsyncIterator<string> {\n    let done = false;\n    return {\n      async next(): Promise<IteratorResult<string>> {\n        if (done) return { value: undefined, done: true };\n        done = true;\n        return { value: \"ok\", done: false };\n      }\n    };\n  }\n};\nasync function main(): Promise<void> {\n  for await (const value of asyncIterable) console.log(value);\n}\nmain();",
        "ok",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Async Iterable Protocol» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(606,
        "Symbol.asyncIterator",
        "Symbol.asyncIterator: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Symbol.asyncIterator: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Symbol.asyncIterator: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Symbol.asyncIterator\nconst asyncIterable: AsyncIterable<string> = {\n  [Symbol.asyncIterator](): AsyncIterator<string> {\n    let done = false;\n    return {\n      async next(): Promise<IteratorResult<string>> {\n        if (done) return { value: undefined, done: true };\n        done = true;\n        return { value: \"ok\", done: false };\n      }\n    };\n  }\n};\nasync function main(): Promise<void> {\n  for await (const value of asyncIterable) console.log(value);\n}\nmain();",
        "ok",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Symbol.asyncIterator» را جداگانه بنویس و نتیجه را بررسی کن.)");

    add(607,
        "Iterator Helpers and Type Definitions",
        "Iterator Helpers and Type Definitions: Iteratorها و Generatorها امکان پیمایش تنبل و ساخت توالی‌های داده را در TypeScript فراهم می‌کنند.",
        ["Iterator Helpers and Type Definitions: Iterable شیئی است که Symbol.iterator دارد و Iterator متد next برمی‌گرداند که IteratorResult با value و done تولید می‌کند.", "Iterator Helpers and Type Definitions: Generator با function* و yield جریان را متوقف و ادامه می‌دهد؛ async generatorها همین الگو را برای داده‌های ناهمگام پیاده می‌کنند.", "این درس بخشی از «29. Iterators and Generators» است؛ کد نمونه را اجرا کن و خروجی را با توضیح مقایسه کن."],
        "// Iterator Helpers and Type Definitions\nconst iterator: Iterator<number> = [1, 2][Symbol.iterator]();\nconsole.log(iterator.next().value);",
        "1",
        "برای پیمایش سفارشی، Iterable را پیاده کن و منطق تولید داده را در generator متمرکز نگه دار. (تمرین «Iterator Helpers and Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)");

})();
