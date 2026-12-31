(function () {
    const add = xmlGroup("23. XML Parsing Fundamentals");

    add(416,
        "What is XML Parsing?",
        "What is XML Parsing?: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["What is XML Parsing?: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "What is XML Parsing?: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new DOMParser();\nconst xml = parser.parseFromString('<note><message>Hello</message></note>', 'application/xml');\nconsole.log(xml.documentElement.nodeName);",
        "note",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «What is XML Parsing?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(417,
        "XML Parser Responsibilities",
        "XML Parser Responsibilities: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["XML Parser Responsibilities: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "XML Parser Responsibilities: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new DOMParser();\nconst doc = parser.parseFromString('<note>Hello</note>', 'application/xml');\nconsole.log(doc.documentElement.textContent);",
        "Hello",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «XML Parser Responsibilities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(418,
        "Parser Input and Output",
        "Parser Input and Output: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Parser Input and Output: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Parser Input and Output: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new DOMParser();\nconst doc = parser.parseFromString('<note>Hello</note>', 'application/xml');\nconsole.log(doc.documentElement.textContent);",
        "Hello",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Parser Input and Output» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(419,
        "XML Parsing Process",
        "XML Parsing Process: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["XML Parsing Process: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "XML Parsing Process: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new DOMParser();\nconst xml = parser.parseFromString('<note><message>Hello</message></note>', 'application/xml');\nconsole.log(xml.documentElement.nodeName);",
        "note",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «XML Parsing Process» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(420,
        "Well-Formedness Checking",
        "Well-Formedness Checking: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Well-Formedness Checking: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Well-Formedness Checking: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><message>Hi</note>', 'application/xml');\nconsole.log(doc.querySelector('parsererror') ? 'not well-formed' : 'well-formed');",
        "not well-formed",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Well-Formedness Checking» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(421,
        "Validation During Parsing",
        "Validation During Parsing: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Validation During Parsing: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Validation During Parsing: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema note.xsd note.xml",
        "note.xml validates during processing",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Validation During Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(422,
        "Non-Validating Parsers",
        "Non-Validating Parsers: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Non-Validating Parsers: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Non-Validating Parsers: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>No DTD validation</note>', 'application/xml');\nconsole.log(doc.documentElement.textContent);",
        "No DTD validation",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Non-Validating Parsers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(423,
        "Validating Parsers",
        "Validating Parsers: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Validating Parsers: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Validating Parsers: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --valid --noout note.xml",
        "note.xml is checked against its DTD",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Validating Parsers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(424,
        "Namespace-Aware Parsers",
        "Namespace-Aware Parsers: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Namespace-Aware Parsers: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Namespace-Aware Parsers: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<x:note xmlns:x=\"urn:notes\">Hi</x:note>', 'application/xml');\nconsole.log(doc.documentElement.namespaceURI, doc.documentElement.localName);",
        "urn:notes note",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Namespace-Aware Parsers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(425,
        "Entity Resolution",
        "Entity Resolution: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Entity Resolution: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Entity Resolution: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [ <!ENTITY who \"Ali\"> ]>\n<note>Hello &who;</note>",
        "Hello Ali",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Entity Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(426,
        "External Resource Resolution",
        "External Resource Resolution: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["External Resource Resolution: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "External Resource Resolution: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Parser may fetch external DTDs or entities unless disabled -->\n<note>Disable external resolution for untrusted input</note>",
        "Disable external resolution for untrusted input",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «External Resource Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(427,
        "Parser Configuration",
        "Parser Configuration: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Parser Configuration: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Parser Configuration: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new DOMParser();\nconst doc = parser.parseFromString('<note>Configured parser</note>', 'application/xml');\nconsole.log(doc.documentElement.tagName);",
        "note",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Parser Configuration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(428,
        "Parser Error Handling",
        "Parser Error Handling: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Parser Error Handling: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Parser Error Handling: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><unclosed></note>', 'application/xml');\nconst err = doc.querySelector('parsererror');\nconsole.log(err ? 'XML parse error' : 'ok');",
        "XML parse error",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Parser Error Handling» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(429,
        "Parser Events",
        "Parser Events: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Parser Events: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Parser Events: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "parser.onStartElement = name => console.log('start', name);\nparser.onText = text => console.log('text', text);\nparser.parse('<note>Hello</note>');",
        "start note\ntext Hello\nend note",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Parser Events» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(430,
        "Pull Parsing",
        "Pull Parsing: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Pull Parsing: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Pull Parsing: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Push: parser invokes handlers; Pull: caller asks for next event\nconst model = { push: 'SAX', pull: 'StAX', tree: 'DOM' };\nconsole.log(model.push, model.pull, model.tree);",
        "SAX StAX DOM",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Pull Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(431,
        "Push Parsing",
        "Push Parsing: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Push Parsing: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Push Parsing: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Push: parser invokes handlers; Pull: caller asks for next event\nconst model = { push: 'SAX', pull: 'StAX', tree: 'DOM' };\nconsole.log(model.push, model.pull, model.tree);",
        "SAX StAX DOM",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Push Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(432,
        "Streaming and Tree-Based Parsing",
        "Streaming and Tree-Based Parsing: پردازش XML با تجزیه (Parsing) شروع می‌شود که متن سند را به رویدادها یا درخت قابل برنامه‌نویسی تبدیل می‌کند.",
        ["Streaming and Tree-Based Parsing: Parserها وظیفهٔ بررسی well-formedness، مدیریت namespace، حل موجودیت‌ها، اعتبارسنجی اختیاری و تولید رویداد یا DOM را دارند.", "Streaming and Tree-Based Parsing: پارسرهای غیراعتبارسنج و اعتبارسنج، namespace-aware و غیر آن، و مدل‌های کششی (pull) و فشاری (push) رفتار متفاوتی دارند.", "این درس بخشی از «23. XML Parsing Fundamentals» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Push: parser invokes handlers; Pull: caller asks for next event\nconst model = { push: 'SAX', pull: 'StAX', tree: 'DOM' };\nconsole.log(model.push, model.pull, model.tree);",
        "SAX StAX DOM",
        "برای ورودی نامعتبر، parser امن با محدودیت اندازه، عمق و غیرفعال‌سازی DTD/موجودیت خارجی انتخاب کن. (تمرین «Streaming and Tree-Based Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

})();
