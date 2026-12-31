(function () {
    const add = xmlGroup("57. Practical XML Projects");

    add(1073,
        "Personal Profile XML Document",
        "Personal Profile XML Document: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Personal Profile XML Document: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Personal Profile XML Document: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<profile id=\"p1\">\n  <name>Ali Rezaei</name>\n  <email>ali@example.com</email>\n  <skills><skill>XML</skill><skill>XPath</skill></skills>\n</profile>",
        "Profile p1: Ali Rezaei with two skills",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Personal Profile XML Document» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1074,
        "Contact Book XML",
        "Contact Book XML: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Contact Book XML: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Contact Book XML: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<contacts>\n  <contact id=\"c1\"><name>Ali</name><phone>123</phone></contact>\n  <contact id=\"c2\"><name>Sara</name><phone>456</phone></contact>\n</contacts>",
        "2 contacts: Ali and Sara",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Contact Book XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1075,
        "Product Catalog XML",
        "Product Catalog XML: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Product Catalog XML: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Product Catalog XML: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<catalog>\n  <product id=\"p1\" category=\"books\"><name>XML Guide</name><price currency=\"USD\">25.00</price></product>\n</catalog>",
        "Product p1: XML Guide at 25.00 USD",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Product Catalog XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1076,
        "Inventory Data XML",
        "Inventory Data XML: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Inventory Data XML: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Inventory Data XML: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<inventory>\n  <item sku=\"A-1\"><name>Keyboard</name><quantity>12</quantity></item>\n  <item sku=\"A-2\"><name>Mouse</name><quantity>0</quantity></item>\n</inventory>",
        "A-1 has 12 in stock; A-2 is out of stock",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Inventory Data XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1077,
        "Book Library XML",
        "Book Library XML: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Book Library XML: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Book Library XML: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<library>\n  <book id=\"b1\"><title>XML Guide</title><author>Ali</author><year>2026</year></book>\n</library>",
        "Library contains 1 book: XML Guide",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Book Library XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1078,
        "Student Records XML",
        "Student Records XML: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Student Records XML: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Student Records XML: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<students>\n  <student id=\"s1\"><name>Sara</name><scores><score course=\"xml\">18</score></scores></student>\n</students>",
        "Student s1 scored 18 in xml",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Student Records XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1079,
        "Configuration File System",
        "Configuration File System: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Configuration File System: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Configuration File System: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<configuration>\n  <server host=\"localhost\" port=\"8080\" />\n  <database url=\"jdbc:sqlite:data.db\" />\n  <cache enabled=\"true\" ttl=\"300\" />\n</configuration>",
        "Server localhost:8080, SQLite database, cache enabled",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Configuration File System» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1080,
        "XML Data Validator",
        "XML Data Validator: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["XML Data Validator: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "XML Data Validator: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema books.xsd books.xml && echo VALID",
        "VALID",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «XML Data Validator» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1081,
        "XML to HTML Converter with XSLT",
        "XML to HTML Converter with XSLT: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["XML to HTML Converter with XSLT: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "XML to HTML Converter with XSLT: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:output method=\"html\" />\n  <xsl:template match=\"/library\">\n    <table><xsl:for-each select=\"book\"><tr><td><xsl:value-of select=\"title\" /></td></tr></xsl:for-each></table>\n  </xsl:template>\n</xsl:stylesheet>",
        "<table><tr><td>XML Guide</td></tr></table>",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «XML to HTML Converter with XSLT» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(1082,
        "XML to JSON Converter",
        "XML to JSON Converter: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["XML to JSON Converter: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "XML to JSON Converter: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString('<book><title>XML Guide</title><price>25</price></book>', 'application/xml');\nconst obj = Object.fromEntries([...doc.documentElement.children].map(el => [el.tagName, isNaN(el.textContent) ? el.textContent : Number(el.textContent)]));\nconsole.log(JSON.stringify(obj));",
        "{\"title\":\"XML Guide\",\"price\":25}",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «XML to JSON Converter» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1083,
        "XML Search Tool with XPath",
        "XML Search Tool with XPath: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["XML Search Tool with XPath: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "XML Search Tool with XPath: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --xpath '//book[price > 20]/title/text()' books.xml",
        "XML Guide",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «XML Search Tool with XPath» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1084,
        "XML Report Generator",
        "XML Report Generator: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["XML Report Generator: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "XML Report Generator: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc report.xsl sales.xml > report.html && xmllint --html --noout report.html",
        "report.html generated and checked",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «XML Report Generator» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1085,
        "RSS Feed Reader",
        "RSS Feed Reader: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["RSS Feed Reader: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "RSS Feed Reader: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "fetch('https://example.com/feed.xml')\n  .then(r => r.text())\n  .then(xml => new DOMParser().parseFromString(xml, 'application/xml'))\n  .then(doc => console.log([...doc.querySelectorAll('item title')].map(t => t.textContent)));",
        "Array of RSS item titles",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «RSS Feed Reader» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1086,
        "SOAP Web Service Client",
        "SOAP Web Service Client: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["SOAP Web Service Client: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "SOAP Web Service Client: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const body = '<soap:Envelope xmlns:soap=\"http://www.w3.org/2003/05/soap-envelope\"><soap:Body><getBook xmlns=\"urn:books\"><id>b1</id></getBook></soap:Body></soap:Envelope>';\nfetch('https://example.com/books', { method: 'POST', headers: { 'Content-Type': 'application/soap+xml' }, body });",
        "SOAP request posted to the book service",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «SOAP Web Service Client» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1087,
        "XML Database Project",
        "XML Database Project: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["XML Database Project: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "XML Database Project: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "basex -c \"CREATE DB books books.xml\"\nbasex -q \"collection('books')//book[price > 20]/title\"",
        "XML Guide",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «XML Database Project» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1088,
        "Schema-Based Data Entry Project",
        "Schema-Based Data Entry Project: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Schema-Based Data Entry Project: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Schema-Based Data Entry Project: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"book\">\n    <xs:complexType><xs:sequence>\n      <xs:element name=\"title\" type=\"xs:string\" />\n      <xs:element name=\"price\" type=\"xs:decimal\" />\n    </xs:sequence></xs:complexType>\n  </xs:element>\n</xs:schema>",
        "Form fields title and price map to validated XSD elements",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Schema-Based Data Entry Project» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1089,
        "XML Document Transformation Pipeline",
        "XML Document Transformation Pipeline: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["XML Document Transformation Pipeline: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "XML Document Transformation Pipeline: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema books.xsd books.xml && xsltproc normalize.xsl books.xml | xsltproc report.xsl - > report.html",
        "Validate, normalize and render pipeline completed",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «XML Document Transformation Pipeline» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1090,
        "Large XML File Processor",
        "Large XML File Processor: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Large XML File Processor: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Large XML File Processor: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmlstarlet sel -t -m '//book' -v 'title' -n large-books.xml > titles.txt",
        "Streams large-books.xml and writes one title per line",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Large XML File Processor» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1091,
        "Secure XML Upload and Validation Service",
        "Secure XML Upload and Validation Service: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Secure XML Upload and Validation Service: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Secure XML Upload and Validation Service: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Server-side upload handler (Java/Spring sketch)\nDocumentBuilderFactory f = DocumentBuilderFactory.newInstance();\nf.setFeature(\"http://apache.org/xml/features/disallow-doctype-decl\", true);\nif (upload.getSize() > 1_048_576) throw new SecurityException(\"too large\");\nDocument doc = f.newDocumentBuilder().parse(upload.getInputStream());",
        "Rejects DTDs and oversized uploads before parsing",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Secure XML Upload and Validation Service» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(1092,
        "Complete XML Data Exchange Application",
        "Complete XML Data Exchange Application: پروژه‌های عملی XML دانش را از مدل‌سازی و اعتبارسنجی تا XSLT/XPath، خورها، وب‌سرویس، پایگاه داده و امنیت یکپارچه می‌کنند.",
        ["Complete XML Data Exchange Application: هر پروژه باید سند XML یا اسکیمای مشخص، خروجی قابل بررسی و مسیر پردازش روشن داشته باشد؛ پروژه‌های بزرگ‌تر ترکیبی از XSD، XSLT، XPath/XQuery و کد برنامه‌اند.", "Complete XML Data Exchange Application: پروژه‌های امنیتی و جریانی بر محدودیت ورودی، غیرفعال‌سازی DTD/موجودیت و پردازش بدون بارگذاری کامل سند تأکید دارند.", "این درس بخشی از «57. Practical XML Projects» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "# Pipeline: receive XML -> validate XSD -> store -> query -> transform\nxmllint --nonet --noout --schema order.xsd incoming/order.xml\nbasex -c \"ADD incoming/order.xml orders\"\nxsltproc order-to-json.xsl incoming/order.xml > order.json",
        "Order XML validated, stored in BaseX and exported to JSON",
        "هر پروژه را با یک داده نمونهٔ کوچک، یک تست مثبت و یک تست منفی شروع کن و سپس قابلیت‌ها را افزایش بده. (تمرین «Complete XML Data Exchange Application» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

})();
