(function () {
    const add = jsGroup("17. Advanced Object Concepts");

    add(571,
        "Property Ownership",
        "این درس به موضوع «Property Ownership» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Property Ownership: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Property Ownership: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const proto = { inherited: 1 };\nconst obj = Object.create(proto);\nobj.own = 2;\nconsole.log(Object.hasOwn(obj, 'own'), Object.hasOwn(obj, 'inherited'));\nconsole.log(Object.getOwnPropertyNames(obj));\n// JavaScript lesson 571: Property Ownership",
        "خروجی نمونه:\ntrue false\n[ 'own' ]\nنکته: خروجی مثال درس «Property Ownership» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(572,
        "Own Properties",
        "این درس به موضوع «Own Properties» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Own Properties: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Own Properties: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const proto = { inherited: true };\nconst obj = Object.create(proto);\nobj.own = true;\nconsole.log('own' in obj, 'inherited' in obj);\nconsole.log(Object.hasOwn(obj, 'own'), Object.hasOwn(obj, 'inherited'));\n// JavaScript lesson 572: Own Properties",
        "خروجی نمونه:\ntrue true\ntrue false\nنکته: خروجی مثال درس «Own Properties» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(573,
        "Inherited Properties",
        "این درس به موضوع «Inherited Properties» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Inherited Properties: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Inherited Properties: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const proto = { inherited: true };\nconst obj = Object.create(proto);\nobj.own = true;\nconsole.log('own' in obj, 'inherited' in obj);\nconsole.log(Object.hasOwn(obj, 'own'), Object.hasOwn(obj, 'inherited'));\n// JavaScript lesson 573: Inherited Properties",
        "خروجی نمونه:\ntrue true\ntrue false\nنکته: خروجی مثال درس «Inherited Properties» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(574,
        "Property Enumerability",
        "این درس به موضوع «Property Enumerability» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Property Enumerability: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Property Enumerability: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const obj = { visible: 1 };\nObject.defineProperty(obj, 'hidden', { value: 2, enumerable: false });\nconsole.log(Object.keys(obj));\nconsole.log(obj.hidden);\n// JavaScript lesson 574: Property Enumerability",
        "خروجی نمونه:\n[ 'visible' ]\n2\nنکته: خروجی مثال درس «Property Enumerability» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(575,
        "Property Descriptors",
        "این درس به موضوع «Property Descriptors» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Property Descriptors: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Property Descriptors: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const obj = {};\nObject.defineProperty(obj, 'x', { value: 5, writable: false, enumerable: true, configurable: false });\nconsole.log(Object.getOwnPropertyDescriptor(obj, 'x'));\n// JavaScript lesson 575: Property Descriptors",
        "خروجی نمونه:\n{ value: 5, writable: false, enumerable: true, configurable: false }\nنکته: خروجی مثال درس «Property Descriptors» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(576,
        "Prototype Pollution",
        "این درس به موضوع «Prototype Pollution» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Prototype Pollution: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Prototype Pollution: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const userInput = JSON.parse('{\"__proto__\":{\"isAdmin\":true}}');\nconst safe = Object.assign(Object.create(null), userInput);\nconsole.log(({}).isAdmin);\nconsole.log(safe.isAdmin);\nconsole.log(Object.hasOwn(safe, '__proto__'));\n// JavaScript lesson 576: Prototype Pollution",
        "خروجی نمونه:\nundefined\n{ isAdmin: true }\ntrue\nنکته: هرگز داده ورودی را مستقیماً به Object.prototype ادغام نکنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(577,
        "Object Identity",
        "این درس به موضوع «Object Identity» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Object Identity: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Identity: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const a = { x: 1 };\nconst b = a;\nconst c = { x: 1 };\nconsole.log(a === b);\nconsole.log(a === c);\n// JavaScript lesson 577: Object Identity",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی مثال درس «Object Identity» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(578,
        "Object Equality",
        "این درس به موضوع «Object Equality» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Object Equality: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Equality: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const a = { x: 1, y: [2] };\nconst b = { x: 1, y: [2] };\nconsole.log(Object.is(a, b));\nconsole.log(JSON.stringify(a) === JSON.stringify(b));\n// JavaScript lesson 578: Object Equality",
        "خروجی نمونه:\nfalse\ntrue\nنکته: خروجی مثال درس «Object Equality» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(579,
        "Referential Equality",
        "این درس به موضوع «Referential Equality» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Referential Equality: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Referential Equality: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const a = { x: 1 };\nconst b = a;\nconst c = { x: 1 };\nconsole.log(a === b);\nconsole.log(a === c);\n// JavaScript lesson 579: Referential Equality",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی مثال درس «Referential Equality» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(580,
        "Structural Equality",
        "این درس به موضوع «Structural Equality» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Structural Equality: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Structural Equality: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const a = { x: 1, y: [2] };\nconst b = { x: 1, y: [2] };\nconsole.log(Object.is(a, b));\nconsole.log(JSON.stringify(a) === JSON.stringify(b));\n// JavaScript lesson 580: Structural Equality",
        "خروجی نمونه:\nfalse\ntrue\nنکته: خروجی مثال درس «Structural Equality» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(581,
        "Weak References",
        "این درس به موضوع «Weak References» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Weak References: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Weak References: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "let target = { id: 1 };\nconst ref = new WeakRef(target);\nconsole.log(ref.deref()?.id);\ntarget = null;\nconsole.log('Weak reference does not keep the object alive');\n// JavaScript lesson 581: Weak References",
        "خروجی نمونه:\n1\nWeak reference does not keep the object alive\nنکته: خروجی مثال درس «Weak References» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(582,
        "WeakRef",
        "این درس به موضوع «WeakRef» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["WeakRef: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "WeakRef: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "let target = { id: 1 };\nconst ref = new WeakRef(target);\nconsole.log(ref.deref()?.id);\ntarget = null;\nconsole.log('Weak reference does not keep the object alive');\n// JavaScript lesson 582: WeakRef",
        "خروجی نمونه:\n1\nWeak reference does not keep the object alive\nنکته: خروجی مثال درس «WeakRef» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(583,
        "FinalizationRegistry",
        "این درس به موضوع «FinalizationRegistry» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["FinalizationRegistry: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "FinalizationRegistry: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const registry = new FinalizationRegistry(key => {\n  console.log('Collected:', key);\n});\nlet obj = { name: 'temp' };\nregistry.register(obj, 'temp-object');\nobj = null;\nconsole.log('Registered for finalization');\n// JavaScript lesson 583: FinalizationRegistry",
        "خروجی نمونه:\nRegistered for finalization\nنکته: خروجی مثال درس «FinalizationRegistry» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(584,
        "WeakMap",
        "این درس به موضوع «WeakMap» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["WeakMap: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "WeakMap: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const cache = new WeakMap();\nconst key = {};\ncache.set(key, 'private data');\ncache.set(key, 42);\nconsole.log(cache.get(key), cache.has(key));\ncache.delete(key);\nconsole.log(cache.has(key));\n// JavaScript lesson 584: WeakMap",
        "خروجی نمونه:\n42 true\nfalse\nنکته: خروجی مثال درس «WeakMap» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(585,
        "WeakSet",
        "این درس به موضوع «WeakSet» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["WeakSet: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "WeakSet: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const seen = new WeakSet();\nconst obj = {};\nseen.add(obj);\nconsole.log(seen.has(obj));\nseen.delete(obj);\nconsole.log(seen.has(obj));\n// JavaScript lesson 585: WeakSet",
        "خروجی نمونه:\ntrue\nfalse\nنکته: خروجی مثال درس «WeakSet» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(586,
        "Object Immutability",
        "این درس به موضوع «Object Immutability» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Object Immutability: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Immutability: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const config = Object.freeze({ host: 'localhost', port: 3000 });\ntry {\n  config.port = 8080;\n} catch (error) {\n  console.log(error.name);\n}\nconsole.log(config.port);\n// JavaScript lesson 586: Object Immutability",
        "خروجی نمونه:\nTypeError\n3000\nنکته: در حالت strict خطا می‌دهد؛ در حالت عادی تغییر بی‌صدا نادیده گرفته می‌شود.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(587,
        "Object Freezing",
        "این درس به موضوع «Object Freezing» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Object Freezing: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Freezing: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const config = Object.freeze({ host: 'localhost', port: 3000 });\ntry {\n  config.port = 8080;\n} catch (error) {\n  console.log(error.name);\n}\nconsole.log(config.port);\n// JavaScript lesson 587: Object Freezing",
        "خروجی نمونه:\nTypeError\n3000\nنکته: در حالت strict خطا می‌دهد؛ در حالت عادی تغییر بی‌صدا نادیده گرفته می‌شود.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(588,
        "Object Sealing",
        "این درس به موضوع «Object Sealing» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Object Sealing: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Sealing: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const user = Object.seal({ name: 'Sara' });\nuser.name = 'Ali';\nuser.age = 22;\ndelete user.name;\nconsole.log(user);\n// JavaScript lesson 588: Object Sealing",
        "خروجی نمونه:\n{ name: 'Ali' }\nنکته: خروجی مثال درس «Object Sealing» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(589,
        "Defensive Object Copying",
        "این درس به موضوع «Defensive Object Copying» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Defensive Object Copying: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Defensive Object Copying: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const source = { user: { name: 'Sara' } };\nconst copy = { ...source, user: { ...source.user } };\ncopy.user.name = 'Ali';\nconsole.log(source.user.name, copy.user.name);\n// JavaScript lesson 589: Defensive Object Copying",
        "خروجی نمونه:\nSara Ali\nنکته: خروجی مثال درس «Defensive Object Copying» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

    add(590,
        "Object Composition Patterns",
        "این درس به موضوع «Object Composition Patterns» در بخش مفاهیم پیشرفته شیء می‌پردازد. مالکیت خصوصیات، شمارش‌پذیری، توصیف‌گرها، برابری، ارجاع‌های ضعیف و الگوهای ترکیب و تغییرناپذیری را بررسی می‌کنید.",
        ["Object Composition Patterns: ویژگی پیشرفته شیء را روی یک نمونه مشخص آزمایش کنید. در قالب مثال درس جاری تمرین می‌شود.", "Object Composition Patterns: به خطر آلودگی پروتوتایپ و تفاوت برابری ارجاعی و ساختاری توجه کنید. خروجی کد را با توضیح درس تطبیق دهید.", "تمرین کاربردی: یک شیء را با WeakMap یا Object.freeze محدود و ارزیابی کنید."],
        "const withLog = obj => ({ ...obj, log() { return JSON.stringify(obj); } });\nconst user = withLog({ name: 'Sara' });\nconsole.log(user.log());\n// JavaScript lesson 590: Object Composition Patterns",
        "خروجی نمونه:\n{\"name\":\"Sara\"}\nنکته: خروجی مثال درس «Object Composition Patterns» را با مفهوم آن مقایسه کنید.",
        "برای کش‌ها از WeakMap و برای جلوگیری از آلودگی از Object.create(null) یا Map استفاده کنید.",
        "javascript");

})();
