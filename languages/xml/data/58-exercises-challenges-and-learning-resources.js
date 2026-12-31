(function () {
    const add = xmlGroup("58. Exercises, Challenges and Learning Resources");

    add(1093,
        "XML Introduction Exercises",
        "XML Introduction Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Introduction Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Introduction Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Exercise: create a note XML with to, from and message -->\n<note><to>Ali</to><from>Sara</from><message>Hello XML</message></note>",
        "Answer: a well-formed note element with 3 children",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Introduction Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1094,
        "XML Syntax Exercises",
        "XML Syntax Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Syntax Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Syntax Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Fix the syntax errors: unquoted attribute and unclosed tag -->\n<note id=\"1\"><message>Hello XML</message></note>",
        "Answer: id is quoted and message is closed",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Syntax Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1095,
        "XML Elements Exercises",
        "XML Elements Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Elements Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Elements Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Build a book with title, author and price child elements -->\n<book><title>XML</title><author>Ali</author><price>25</price></book>",
        "Answer: book has 3 children",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Elements Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1096,
        "XML Attributes Exercises",
        "XML Attributes Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Attributes Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Attributes Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Add id, lang and currency attributes -->\n<book id=\"b1\" lang=\"en\"><price currency=\"USD\">25</price></book>",
        "Answer: attributes added and quoted",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Attributes Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1097,
        "XML Namespace Exercises",
        "XML Namespace Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Namespace Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Namespace Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<bk:book xmlns:bk=\"urn:books\"><bk:title>XML</bk:title></bk:book>",
        "Answer: bk:book and bk:title are in urn:books",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Namespace Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1098,
        "XML Tree Exercises",
        "XML Tree Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Tree Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Tree Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Draw the tree: library > book > (title, author) -->\n<library><book><title>XML</title><author>Ali</author></book></library>",
        "Answer: library has one book child with title and author children",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Tree Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1099,
        "XML Entities Exercises",
        "XML Entities Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Entities Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Entities Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<text>5 &lt; 10 &amp;&amp; &quot;XML&quot; &amp; &#65;</text>",
        "Answer output: 5 < 10 && \"XML\" & A",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Entities Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1100,
        "DTD Exercises",
        "DTD Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["DTD Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "DTD Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (to, message)>\n  <!ELEMENT to (#PCDATA)>\n  <!ELEMENT message (#PCDATA)>\n]>\n<note><to>Ali</to><message>Hello</message></note>",
        "Answer: document is DTD-valid",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «DTD Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1101,
        "XSD Exercises",
        "XSD Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XSD Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XSD Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"price\"><xs:simpleType><xs:restriction base=\"xs:decimal\"><xs:minInclusive value=\"0\" /></xs:restriction></xs:simpleType></xs:element>\n</xs:schema>",
        "Answer: price must be a non-negative decimal",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XSD Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1102,
        "XML Validation Exercises",
        "XML Validation Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Validation Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Validation Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema books.xsd books.xml && xmllint --valid --noout books.xml",
        "Answer: both XSD and DTD validation pass",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Validation Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1103,
        "DOM Exercises",
        "DOM Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["DOM Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "DOM Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<books><book>XML</book></books>', 'application/xml');\nconsole.log(doc.getElementsByTagName('book')[0].textContent);",
        "XML",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «DOM Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1104,
        "SAX and StAX Exercises",
        "SAX and StAX Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["SAX and StAX Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "SAX and StAX Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Exercise: count startElement events with SAX, then read same document with StAX\nint count = 0;\n// SAX startElement increments count; StAX loop increments count on START_ELEMENT",
        "Answer: both APIs report the same element count",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «SAX and StAX Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(1105,
        "XPath Exercises",
        "XPath Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XPath Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XPath Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "//books/book[price > 20]/title",
        "Answer: titles of books priced over 20",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XPath Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xpath");

    add(1106,
        "XSLT Exercises",
        "XSLT Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XSLT Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XSLT Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:template match=\"book\"><li><xsl:value-of select=\"title\" /></li></xsl:template>",
        "Answer: one li per book title",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XSLT Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(1107,
        "XQuery Exercises",
        "XQuery Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XQuery Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XQuery Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "for $b in doc('books.xml')//book\nwhere xs:decimal($b/price) > 20\norder by $b/title\nreturn $b/title/string()",
        "Answer: titles over 20 sorted alphabetically",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XQuery Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(1108,
        "XLink and XInclude Exercises",
        "XLink and XInclude Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XLink and XInclude Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XLink and XInclude Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<chapter xmlns:xi=\"http://www.w3.org/2001/XInclude\" xmlns:xlink=\"http://www.w3.org/1999/xlink\">\n  <xi:include href=\"section1.xml\" />\n  <a xlink:href=\"notes.xml#element(/1/1)\">Note</a>\n</chapter>",
        "Answer: section1.xml included and XLink targets the note element",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XLink and XInclude Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1109,
        "AJAX and XML Exercises",
        "AJAX and XML Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["AJAX and XML Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "AJAX and XML Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('books.xml').then(r => r.text()).then(t => new DOMParser().parseFromString(t, 'application/xml')).then(d => console.log(d.querySelector('title').textContent));",
        "XML Guide",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «AJAX and XML Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1110,
        "SOAP and WSDL Exercises",
        "SOAP and WSDL Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["SOAP and WSDL Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "SOAP and WSDL Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><soap:Body><getBook xmlns=\"urn:books\"><id>b1</id></getBook></soap:Body></soap:Envelope>",
        "Answer: SOAP 1.2 request for getBook with id b1",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «SOAP and WSDL Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1111,
        "RDF and RSS Exercises",
        "RDF and RSS Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["RDF and RSS Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "RDF and RSS Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<rss version=\"2.0\"><channel><title>XML News</title><link>https://example.com</link><description>News</description><item><title>Hello</title></item></channel></rss>",
        "Answer: valid RSS channel with one item",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «RDF and RSS Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1112,
        "XML Security Challenges",
        "XML Security Challenges: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Security Challenges: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Security Challenges: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<safe-config dtd=\"disabled\" externalEntities=\"disabled\" maxBytes=\"1048576\" maxDepth=\"64\" allowNetwork=\"false\" />",
        "Answer: parser configuration blocks XXE, entity bombs and SSRF",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Security Challenges» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1113,
        "XML Debugging Exercises",
        "XML Debugging Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Debugging Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Debugging Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout broken.xml",
        "Answer: read the reported line/column and fix mismatched tags or quotes",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Debugging Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1114,
        "XML Coding Challenges",
        "XML Coding Challenges: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Coding Challenges: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Coding Challenges: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmlstarlet sel -t -m '//book[price > 20]' -v 'title' -o ' - ' -v 'price' -n books.xml",
        "Answer: outputs title - price for every book over 20",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Coding Challenges» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1115,
        "W3Schools XML Examples",
        "W3Schools XML Examples: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["W3Schools XML Examples: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "W3Schools XML Examples: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note><to>Tove</to><from>Jani</from><heading>Reminder</heading><body>Don't forget me!</body></note>",
        "Reference example style: a simple note XML document",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «W3Schools XML Examples» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1116,
        "W3Schools XML Exercises",
        "W3Schools XML Exercises: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["W3Schools XML Exercises: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "W3Schools XML Exercises: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Exercise: add a category attribute and a second book -->\n<bookstore><book category=\"xml\"><title>XML</title><price>25</price></book></bookstore>",
        "Answer: category attribute and second book added",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «W3Schools XML Exercises» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1117,
        "W3C XML Specifications",
        "W3C XML Specifications: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["W3C XML Specifications: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "W3C XML Specifications: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resources>\n  <spec name=\"XML 1.0\" url=\"https://www.w3.org/TR/xml/\" />\n  <spec name=\"Namespaces in XML\" url=\"https://www.w3.org/TR/xml-names/\" />\n</resources>",
        "Authoritative W3C XML specifications listed",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «W3C XML Specifications» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1118,
        "W3C XML Schema Specifications",
        "W3C XML Schema Specifications: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["W3C XML Schema Specifications: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "W3C XML Schema Specifications: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resources>\n  <spec name=\"XML Schema 1.1 Part 1\" url=\"https://www.w3.org/TR/xmlschema11-1/\" />\n  <spec name=\"XML Schema 1.1 Part 2\" url=\"https://www.w3.org/TR/xmlschema11-2/\" />\n</resources>",
        "Authoritative W3C XML Schema specifications listed",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «W3C XML Schema Specifications» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1119,
        "W3C XPath and XQuery Specifications",
        "W3C XPath and XQuery Specifications: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["W3C XPath and XQuery Specifications: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "W3C XPath and XQuery Specifications: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resources>\n  <spec name=\"XPath 3.1\" url=\"https://www.w3.org/TR/xpath-31/\" />\n  <spec name=\"XQuery 3.1\" url=\"https://www.w3.org/TR/xquery-31/\" />\n</resources>",
        "Authoritative W3C XPath and XQuery specifications listed",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «W3C XPath and XQuery Specifications» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1120,
        "W3C XSLT Specifications",
        "W3C XSLT Specifications: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["W3C XSLT Specifications: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "W3C XSLT Specifications: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resources>\n  <spec name=\"XSLT 1.0\" url=\"https://www.w3.org/TR/xslt\" />\n  <spec name=\"XSLT 3.0\" url=\"https://www.w3.org/TR/xslt-30/\" />\n</resources>",
        "Authoritative W3C XSLT specifications listed",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «W3C XSLT Specifications» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1121,
        "XML Parser and Processor Documentation",
        "XML Parser and Processor Documentation: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Parser and Processor Documentation: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Parser and Processor Documentation: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resources>\n  <doc name=\"libxml2\" url=\"https://gitlab.gnome.org/GNOME/libxml2\" />\n  <doc name=\"Saxon\" url=\"https://www.saxonica.com/documentation/\" />\n  <doc name=\"BaseX\" url=\"https://docs.basex.org/\" />\n</resources>",
        "Parser and processor documentation links listed",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Parser and Processor Documentation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1122,
        "XML Security Resources",
        "XML Security Resources: تمرین‌ها، چالش‌ها و منابع رسمی XML یادگیری را از نحو تا امنیت، XSLT، XQuery و وب‌سرویس‌ها تثبیت می‌کنند.",
        ["XML Security Resources: تمرین‌های هر موضوع باید شامل ساخت سند، اعتبارسنجی، پرس‌وجو، تبدیل و تست منفی باشند و چالش‌ها مهارت حل مسئله را می‌سنجند.", "XML Security Resources: مستندات W3C برای XML، XSD، XPath/XQuery و XSLT و مستندات پردازنده‌ها (libxml2، Saxon، BaseX، eXist-db) منابع اصلی و به‌روز هستند.", "این درس بخشی از «58. Exercises, Challenges and Learning Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resources>\n  <doc name=\"OWASP XXE Prevention Cheat Sheet\" url=\"https://owasp.org/www-community/vulnerabilities/XML_External_Entity_(XXE)_Processing\" />\n  <doc name=\"W3C XML Signature\" url=\"https://www.w3.org/TR/xmldsig-core/\" />\n</resources>",
        "XML security references listed",
        "هر تمرین را با یک سند کوچک شروع کن، خروجی را با ابزار بررسی کن و سپس یک تست منفی برای ورودی نامعتبر اضافه کن. (تمرین «XML Security Resources» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
