(function () {
    const add = xmlGroup("09. XML Namespaces");

    add(149,
        "What are XML Namespaces?",
        "What are XML Namespaces?: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["What are XML Namespaces?: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "What are XML Namespaces?: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<books:title xmlns:books=\"urn:books\" xmlns:movies=\"urn:movies\">XML Guide</books:title>",
        "books:title in urn:books",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «What are XML Namespaces?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(150,
        "Why Namespaces Are Needed",
        "Why Namespaces Are Needed: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Why Namespaces Are Needed: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Why Namespaces Are Needed: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<books:title xmlns:books=\"urn:books\" xmlns:movies=\"urn:movies\">XML Guide</books:title>",
        "books:title in urn:books",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Why Namespaces Are Needed» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(151,
        "Namespace Names",
        "Namespace Names: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Names: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Names: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<books:title xmlns:books=\"urn:books\" xmlns:movies=\"urn:movies\">XML Guide</books:title>",
        "books:title in urn:books",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Names» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(152,
        "Namespace URI References",
        "Namespace URI References: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace URI References: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace URI References: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<books:title xmlns:books=\"urn:books\" xmlns:movies=\"urn:movies\">XML Guide</books:title>",
        "books:title in urn:books",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace URI References» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(153,
        "Namespace Declarations",
        "Namespace Declarations: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Declarations: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Declarations: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<root xmlns=\"urn:example\" xmlns:meta=\"urn:meta\"><title>XML</title><meta:version>1.0</meta:version></root>",
        "title in urn:example, meta:version in urn:meta",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(154,
        "Default Namespace",
        "Default Namespace: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Default Namespace: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Default Namespace: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<catalog xmlns=\"urn:catalog\"><book>XML Basics</book></catalog>",
        "book is in namespace urn:catalog",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Default Namespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(155,
        "Prefix-Based Namespaces",
        "Prefix-Based Namespaces: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Prefix-Based Namespaces: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Prefix-Based Namespaces: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<x:note xmlns:x=\"urn:notes\"><x:title>Hello</x:title></x:note>",
        "x:title in urn:notes",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Prefix-Based Namespaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(156,
        "Namespace Prefixes",
        "Namespace Prefixes: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Prefixes: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Prefixes: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<x:note xmlns:x=\"urn:notes\"><x:title>Hello</x:title></x:note>",
        "x:title in urn:notes",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Prefixes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(157,
        "Namespace Scope",
        "Namespace Scope: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Scope: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Scope: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<x:outer xmlns:x=\"urn:x\"><x:item><x:child>inherits prefix</x:child></x:item></x:outer>",
        "child inherits urn:x",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Scope» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(158,
        "Namespace Inheritance",
        "Namespace Inheritance: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Inheritance: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Inheritance: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<x:outer xmlns:x=\"urn:x\"><x:item><x:child>inherits prefix</x:child></x:item></x:outer>",
        "child inherits urn:x",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Inheritance» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(159,
        "Resetting the Default Namespace",
        "Resetting the Default Namespace: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Resetting the Default Namespace: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Resetting the Default Namespace: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<root xmlns=\"urn:one\"><item>one</item><other xmlns=\"\"><item>no namespace</item></other></root>",
        "inner item is in no namespace",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Resetting the Default Namespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(160,
        "Namespaces on Attributes",
        "Namespaces on Attributes: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespaces on Attributes: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespaces on Attributes: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note xmlns:a=\"urn:a\" xmlns:b=\"urn:b\" a:lang=\"en\" b:lang=\"fa\">Attributes need prefixes</note>",
        "a:lang and b:lang are distinct attributes",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespaces on Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(161,
        "Qualified Names (QNames)",
        "Qualified Names (QNames): فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Qualified Names (QNames): اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Qualified Names (QNames): ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<x:book xmlns:x=\"urn:books\"><x:title>XML</x:title></x:book>",
        "QName x:title has prefix x and local name title",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Qualified Names (QNames)» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(162,
        "Local Names",
        "Local Names: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Local Names: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Local Names: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<x:book xmlns:x=\"urn:books\"><x:title>XML</x:title></x:book>",
        "QName x:title has prefix x and local name title",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Local Names» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(163,
        "Namespace Name and Prefix",
        "Namespace Name and Prefix: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Name and Prefix: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Name and Prefix: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<x:book xmlns:x=\"urn:books\"><x:title>XML</x:title></x:book>",
        "QName x:title has prefix x and local name title",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Name and Prefix» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(164,
        "Namespace-Aware Parsing",
        "Namespace-Aware Parsing: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace-Aware Parsing: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace-Aware Parsing: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new DOMParser();\nconst doc = parser.parseFromString('<x:note xmlns:x=\"urn:notes\">Hi</x:note>', 'application/xml');\nconsole.log(doc.documentElement.localName, doc.documentElement.namespaceURI);",
        "note urn:notes",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace-Aware Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(165,
        "Namespace Collision Avoidance",
        "Namespace Collision Avoidance: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Collision Avoidance: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Collision Avoidance: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<doc xmlns:a=\"urn:invoice\" xmlns:b=\"urn:customer\"><a:id>1</a:id><b:id>2</b:id></doc>",
        "a:id and b:id do not collide",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Collision Avoidance» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(166,
        "Namespaces in XML 1.0",
        "Namespaces in XML 1.0: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespaces in XML 1.0: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespaces in XML 1.0: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<order xmlns=\"urn:shop\" xmlns:meta=\"urn:meta\"><meta:version>1</meta:version><id>1001</id></order>",
        "order in urn:shop, id=1001",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespaces in XML 1.0» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(167,
        "Namespaces in XML 1.1",
        "Namespaces in XML 1.1: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespaces in XML 1.1: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespaces in XML 1.1: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<order xmlns=\"urn:shop\" xmlns:meta=\"urn:meta\"><meta:version>1</meta:version><id>1001</id></order>",
        "order in urn:shop, id=1001",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespaces in XML 1.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(168,
        "Namespace Best Practices",
        "Namespace Best Practices: فضاهای نام XML (Namespaces) نام عناصر و ویژگی‌ها را با URI به دامنه‌ای مشخص متصل می‌کنند تا برخورد نام‌ها رخ ندهد.",
        ["Namespace Best Practices: اعلان xmlns یک فضای نام پیش‌فرض یا پیشوندی می‌سازد و دامنهٔ آن از عنصر اعلان تا پایان همان عنصر ادامه دارد.", "Namespace Best Practices: ویژگی‌ها به‌طور خودکار فضای نام پیش‌فرض را به ارث نمی‌برند و QName از پیشوند و نام محلی تشکیل می‌شود.", "این درس بخشی از «09. XML Namespaces» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<order xmlns=\"urn:shop\" xmlns:meta=\"urn:meta\"><meta:version>1</meta:version><id>1001</id></order>",
        "order in urn:shop, id=1001",
        "برای URI فضای نام از یک شناسهٔ پایدار استفاده کن، پیشوندها را کوتاه و معنادار انتخاب کن و پیشوند را با URI یکی ندان. (تمرین «Namespace Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
