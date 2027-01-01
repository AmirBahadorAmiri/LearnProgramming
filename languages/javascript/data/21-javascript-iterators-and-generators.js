(function () {
    const add = jsGroup("21. JavaScript Iterators and Generators");

    add(696,
        "Introduction to Iterators",
        "این درس به موضوع «Introduction to Iterators» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Introduction to Iterators: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Introduction to Iterators: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "const iterator = [10, 20][Symbol.iterator]();\nconsole.log(iterator.next());\nconsole.log(iterator.next());\nconsole.log(iterator.next());\n// JavaScript lesson 696: Introduction to Iterators",
        "خروجی نمونه:\n{ value: 10, done: false }\n{ value: 20, done: false }\n{ value: undefined, done: true }\nنکته: خروجی مثال درس «Introduction to Iterators» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(697,
        "Iterator Protocol",
        "این درس به موضوع «Iterator Protocol» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Iterator Protocol: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterator Protocol: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "const iterator = [10, 20][Symbol.iterator]();\nconsole.log(iterator.next());\nconsole.log(iterator.next());\nconsole.log(iterator.next());\n// JavaScript lesson 697: Iterator Protocol",
        "خروجی نمونه:\n{ value: 10, done: false }\n{ value: 20, done: false }\n{ value: undefined, done: true }\nنکته: خروجی مثال درس «Iterator Protocol» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(698,
        "Iterable Protocol",
        "این درس به موضوع «Iterable Protocol» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Iterable Protocol: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterable Protocol: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "for (const collection of ['abc', [1, 2], new Set([3])]) {\n  console.log([...collection]);\n}\n// JavaScript lesson 698: Iterable Protocol",
        "خروجی نمونه:\n[ 'a', 'b', 'c' ]\n[ 1, 2 ]\n[ 3 ]\nنکته: خروجی مثال درس «Iterable Protocol» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(699,
        "Built-in Iterables",
        "این درس به موضوع «Built-in Iterables» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Built-in Iterables: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Built-in Iterables: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "for (const collection of ['abc', [1, 2], new Set([3])]) {\n  console.log([...collection]);\n}\n// JavaScript lesson 699: Built-in Iterables",
        "خروجی نمونه:\n[ 'a', 'b', 'c' ]\n[ 1, 2 ]\n[ 3 ]\nنکته: خروجی مثال درس «Built-in Iterables» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(700,
        "Custom Iterable Objects",
        "این درس به موضوع «Custom Iterable Objects» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Custom Iterable Objects: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Custom Iterable Objects: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "const range = {\n  from: 1,\n  to: 3,\n  [Symbol.iterator]() {\n    let current = this.from;\n    const last = this.to;\n    return {\n      next() {\n        return current <= last\n          ? { value: current++, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...range]);\n// JavaScript lesson 700: Custom Iterable Objects",
        "خروجی نمونه:\n[ 1, 2, 3 ]\nنکته: خروجی مثال درس «Custom Iterable Objects» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(701,
        "Symbol.iterator",
        "این درس به موضوع «Symbol.iterator» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Symbol.iterator: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Symbol.iterator: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "const range = {\n  from: 1,\n  to: 3,\n  [Symbol.iterator]() {\n    let current = this.from;\n    const last = this.to;\n    return {\n      next() {\n        return current <= last\n          ? { value: current++, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\nconsole.log([...range]);\n// JavaScript lesson 701: Symbol.iterator",
        "خروجی نمونه:\n[ 1, 2, 3 ]\nنکته: خروجی مثال درس «Symbol.iterator» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(702,
        "Iterator next() Method",
        "این درس به موضوع «Iterator next() Method» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Iterator next() Method: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterator next() Method: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "const iterator = [10, 20][Symbol.iterator]();\nconsole.log(iterator.next());\nconsole.log(iterator.next());\nconsole.log(iterator.next());\n// JavaScript lesson 702: Iterator next() Method",
        "خروجی نمونه:\n{ value: 10, done: false }\n{ value: 20, done: false }\n{ value: undefined, done: true }\nنکته: خروجی مثال درس «Iterator next() Method» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(703,
        "Iterator Return Values",
        "این درس به موضوع «Iterator Return Values» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Iterator Return Values: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterator Return Values: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "const iterator = [10, 20][Symbol.iterator]();\nconsole.log(iterator.next());\nconsole.log(iterator.next());\nconsole.log(iterator.next());\n// JavaScript lesson 703: Iterator Return Values",
        "خروجی نمونه:\n{ value: 10, done: false }\n{ value: 20, done: false }\n{ value: undefined, done: true }\nنکته: خروجی مثال درس «Iterator Return Values» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(704,
        "Generator Functions",
        "این درس به موضوع «Generator Functions» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Generator Functions: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Generator Functions: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* counter() {\n  yield 1;\n  yield 2;\n  return 'done';\n}\nconst gen = counter();\nconsole.log(gen.next());\nconsole.log(gen.next());\nconsole.log(gen.next());\n// JavaScript lesson 704: Generator Functions",
        "خروجی نمونه:\n{ value: 1, done: false }\n{ value: 2, done: false }\n{ value: 'done', done: true }\nنکته: خروجی مثال درس «Generator Functions» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(705,
        "Generator Function Syntax",
        "این درس به موضوع «Generator Function Syntax» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Generator Function Syntax: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Generator Function Syntax: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* counter() {\n  yield 1;\n  yield 2;\n  return 'done';\n}\nconst gen = counter();\nconsole.log(gen.next());\nconsole.log(gen.next());\nconsole.log(gen.next());\n// JavaScript lesson 705: Generator Function Syntax",
        "خروجی نمونه:\n{ value: 1, done: false }\n{ value: 2, done: false }\n{ value: 'done', done: true }\nنکته: خروجی مثال درس «Generator Function Syntax» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(706,
        "yield Keyword",
        "این درس به موضوع «yield Keyword» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["yield Keyword: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "yield Keyword: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* counter() {\n  yield 1;\n  yield 2;\n  return 'done';\n}\nconst gen = counter();\nconsole.log(gen.next());\nconsole.log(gen.next());\nconsole.log(gen.next());\n// JavaScript lesson 706: yield Keyword",
        "خروجی نمونه:\n{ value: 1, done: false }\n{ value: 2, done: false }\n{ value: 'done', done: true }\nنکته: خروجی مثال درس «yield Keyword» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(707,
        "yield* Delegation",
        "این درس به موضوع «yield* Delegation» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["yield* Delegation: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "yield* Delegation: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* inner() { yield 'a'; yield 'b'; }\nfunction* outer() { yield 1; yield* inner(); yield 2; }\nconsole.log([...outer()]);\n// JavaScript lesson 707: yield* Delegation",
        "خروجی نمونه:\n[ 1, 'a', 'b', 2 ]\nنکته: خروجی مثال درس «yield* Delegation» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(708,
        "Generator Objects",
        "این درس به موضوع «Generator Objects» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Generator Objects: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Generator Objects: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* counter() {\n  yield 1;\n  yield 2;\n  return 'done';\n}\nconst gen = counter();\nconsole.log(gen.next());\nconsole.log(gen.next());\nconsole.log(gen.next());\n// JavaScript lesson 708: Generator Objects",
        "خروجی نمونه:\n{ value: 1, done: false }\n{ value: 2, done: false }\n{ value: 'done', done: true }\nنکته: خروجی مثال درس «Generator Objects» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(709,
        "Generator Return Values",
        "این درس به موضوع «Generator Return Values» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Generator Return Values: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Generator Return Values: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* counter() {\n  yield 1;\n  yield 2;\n  return 'done';\n}\nconst gen = counter();\nconsole.log(gen.next());\nconsole.log(gen.next());\nconsole.log(gen.next());\n// JavaScript lesson 709: Generator Return Values",
        "خروجی نمونه:\n{ value: 1, done: false }\n{ value: 2, done: false }\n{ value: 'done', done: true }\nنکته: خروجی مثال درس «Generator Return Values» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(710,
        "Passing Values to Generators",
        "این درس به موضوع «Passing Values to Generators» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Passing Values to Generators: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Passing Values to Generators: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* echo() {\n  const input = yield 'ready';\n  console.log('Received:', input);\n}\nconst g = echo();\nconsole.log(g.next());\ng.next('hello');\n// JavaScript lesson 710: Passing Values to Generators",
        "خروجی نمونه:\n{ value: 'ready', done: false }\nReceived: hello\nنکته: خروجی مثال درس «Passing Values to Generators» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(711,
        "Async Generators",
        "این درس به موضوع «Async Generators» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Async Generators: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Generators: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "async function* fetchPages() {\n  yield 'page-1';\n  yield 'page-2';\n}\nconst it = fetchPages();\nconsole.log(await it.next());\nconsole.log(await it.next());\n// JavaScript lesson 711: Async Generators",
        "خروجی نمونه:\n{ value: 'page-1', done: false }\n{ value: 'page-2', done: false }\nنکته: خروجی مثال درس «Async Generators» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(712,
        "Async Iterators",
        "این درس به موضوع «Async Iterators» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Async Iterators: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Async Iterators: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "async function* fetchPages() {\n  yield 'page-1';\n  yield 'page-2';\n}\nconst it = fetchPages();\nconsole.log(await it.next());\nconsole.log(await it.next());\n// JavaScript lesson 712: Async Iterators",
        "خروجی نمونه:\n{ value: 'page-1', done: false }\n{ value: 'page-2', done: false }\nنکته: خروجی مثال درس «Async Iterators» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(713,
        "for await...of",
        "این درس به موضوع «for await...of» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["for await...of: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "for await...of: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "async function* values() { yield 1; yield 2; }\nfor await (const value of values()) console.log(value);\n// JavaScript lesson 713: for await...of",
        "خروجی نمونه:\n1\n2\nنکته: خروجی مثال درس «for await...of» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(714,
        "Lazy Evaluation",
        "این درس به موضوع «Lazy Evaluation» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Lazy Evaluation: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Lazy Evaluation: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* fibonacci() {\n  let a = 0, b = 1;\n  while (true) {\n    yield a;\n    [a, b] = [b, a + b];\n  }\n}\nconst fib = fibonacci();\nconsole.log(fib.next().value, fib.next().value, fib.next().value, fib.next().value);\n// JavaScript lesson 714: Lazy Evaluation",
        "خروجی نمونه:\n0 1 1 2\nنکته: خروجی مثال درس «Lazy Evaluation» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

    add(715,
        "Iterators and Generators Use Cases",
        "این درس به موضوع «Iterators and Generators Use Cases» در بخش تکرارگرها و مولدها می‌پردازد. پروتکل iterator/iterable، Symbol.iterator، تابع مولد، yield، Delegation و مولدهای async را می‌آموزید.",
        ["Iterators and Generators Use Cases: یک iterator یا generator مطابق موضوع بسازید و با for...of مصرف کنید. در قالب مثال درس جاری تمرین می‌شود.", "Iterators and Generators Use Cases: به برگشتی‌های { value, done } و پایان‌پذیری generatorها دقت کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک مولد اعداد بسازید که با yield مقدار برمی‌گرداند."],
        "function* take(iterable, n) {\n  let count = 0;\n  for (const item of iterable) {\n    if (count++ >= n) return;\n    yield item;\n  }\n}\nconsole.log([...take([1, 2, 3, 4], 2)]);\n// JavaScript lesson 715: Iterators and Generators Use Cases",
        "خروجی نمونه:\n[ 1, 2 ]\nنکته: خروجی مثال درس «Iterators and Generators Use Cases» را با مفهوم آن مقایسه کنید.",
        "generatorها برای تولید تدریجی داده و پیاده‌سازی lazy بسیار مناسب‌اند؛ پایان iterator را در نظر بگیرید.",
        "javascript");

})();
