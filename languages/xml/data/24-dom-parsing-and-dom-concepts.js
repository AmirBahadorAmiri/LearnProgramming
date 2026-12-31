(function () {
    const add = xmlGroup("24. DOM Parsing and DOM Concepts");

    add(433,
        "What is the Document Object Model?",
        "What is the Document Object Model?: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["What is the Document Object Model?: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "What is the Document Object Model?: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<library><book>XML</book></library>', 'application/xml');\nconsole.log(doc.documentElement.tagName, doc.documentElement.firstChild.tagName);",
        "library book",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «What is the Document Object Model?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(434,
        "XML DOM",
        "XML DOM: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["XML DOM: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "XML DOM: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<library><book>XML</book></library>', 'application/xml');\nconsole.log(doc.documentElement.tagName, doc.documentElement.firstChild.tagName);",
        "library book",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «XML DOM» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(435,
        "DOM Tree",
        "DOM Tree: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Tree: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Tree: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<library><book>XML</book></library>', 'application/xml');\nconsole.log(doc.documentElement.tagName, doc.documentElement.firstChild.tagName);",
        "library book",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Tree» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(436,
        "DOM Interfaces",
        "DOM Interfaces: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Interfaces: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Interfaces: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Hi</note>', 'application/xml');\nconsole.log(doc instanceof Document, doc.documentElement instanceof Element);",
        "true true",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(437,
        "DOM Document",
        "DOM Document: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Document: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Document: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Document</note>', 'application/xml');\nconsole.log(doc.nodeType, doc.documentElement.tagName);",
        "9 note",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Document» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(438,
        "DOM Node",
        "DOM Node: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Node: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Node: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Node</note>', 'application/xml');\nconsole.log(doc.documentElement.nodeType, doc.documentElement.nodeName);",
        "1 note",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Node» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(439,
        "DOM Element",
        "DOM Element: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Element: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Element: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\">Hello</note>', 'application/xml');\nconsole.log(doc.documentElement.getAttribute('id'));",
        "1",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(440,
        "DOM Attr",
        "DOM Attr: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Attr: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Attr: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note id=\"1\" />', 'application/xml');\nconsole.log(doc.documentElement.getAttributeNode('id').value);",
        "1",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Attr» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(441,
        "DOM Text",
        "DOM Text: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Text: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Text: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Hello</note>', 'application/xml');\nconsole.log(doc.documentElement.firstChild.data);",
        "Hello",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Text» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(442,
        "DOM Comment",
        "DOM Comment: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Comment: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Comment: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><!-- note --></note>', 'application/xml');\nconsole.log(doc.documentElement.firstChild.nodeType, doc.documentElement.firstChild.data);",
        "8  note ",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Comment» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(443,
        "DOM CDATASection",
        "DOM CDATASection: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM CDATASection: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM CDATASection: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note><![CDATA[<raw>]]></note>', 'application/xml');\nconsole.log(doc.documentElement.firstChild.nodeType, doc.documentElement.textContent);",
        "4 <raw>",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM CDATASection» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(444,
        "DOM ProcessingInstruction",
        "DOM ProcessingInstruction: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM ProcessingInstruction: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM ProcessingInstruction: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<?app mode=\"read\"?><note />', 'application/xml');\nconsole.log(doc.firstChild.target, doc.firstChild.data);",
        "app mode=\"read\"",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM ProcessingInstruction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(445,
        "DOM DocumentType",
        "DOM DocumentType: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM DocumentType: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM DocumentType: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<!DOCTYPE note><note />', 'application/xml');\nconsole.log(doc.doctype.name);",
        "note",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM DocumentType» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(446,
        "DOM DocumentFragment",
        "DOM DocumentFragment: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM DocumentFragment: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM DocumentFragment: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = document.implementation.createDocument(null, 'root');\nconst fragment = doc.createDocumentFragment();\nfragment.appendChild(doc.createElement('item'));\nconsole.log(fragment.childNodes.length);",
        "1",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM DocumentFragment» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(447,
        "DOM NodeList",
        "DOM NodeList: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM NodeList: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM NodeList: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note a=\"1\" b=\"2\" />', 'application/xml');\nconsole.log(doc.documentElement.attributes.length, doc.documentElement.attributes.getNamedItem('b').value);",
        "2 2",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM NodeList» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(448,
        "DOM NamedNodeMap",
        "DOM NamedNodeMap: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM NamedNodeMap: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM NamedNodeMap: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note a=\"1\" b=\"2\" />', 'application/xml');\nconsole.log(doc.documentElement.attributes.length, doc.documentElement.attributes.getNamedItem('b').value);",
        "2 2",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM NamedNodeMap» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(449,
        "DOM CharacterData",
        "DOM CharacterData: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM CharacterData: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM CharacterData: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Hello</note>', 'application/xml');\nconsole.log(doc.documentElement.firstChild.data);",
        "Hello",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM CharacterData» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(450,
        "DOM Parser Interfaces",
        "DOM Parser Interfaces: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Parser Interfaces: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Parser Interfaces: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Hi</note>', 'application/xml');\nconsole.log(doc instanceof Document, doc.documentElement instanceof Element);",
        "true true",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Parser Interfaces» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(451,
        "DOM Level Concepts",
        "DOM Level Concepts: DOM یک مدل شیءگرای درختی برای دسترسی و تغییر اسناد XML در حافظه فراهم می‌کند.",
        ["DOM Level Concepts: DOM Document، Node، Element، Attr، Text، Comment، CDATASection، ProcessingInstruction و DocumentType انواع اصلی گره‌ها هستند.", "DOM Level Concepts: NodeList و NamedNodeMap مجموعه‌های گره‌ها را نگه می‌دارند و رابط‌های DOM امکان پیمایش، تغییر و سریال‌سازی را می‌دهند.", "این درس بخشی از «24. DOM Parsing and DOM Concepts» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<note>Hi</note>', 'application/xml');\nconsole.log(doc instanceof Document, doc.documentElement instanceof Element);",
        "true true",
        "DOM برای اسناد کوچک و متوسط مناسب است؛ برای فایل‌های بزرگ مدل‌های streaming را در نظر بگیر. (تمرین «DOM Level Concepts» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

})();
