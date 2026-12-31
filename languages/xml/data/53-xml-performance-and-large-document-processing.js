(function () {
    const add = xmlGroup("53. XML Performance and Large Document Processing");

    add(996,
        "XML Performance Fundamentals",
        "XML Performance Fundamentals: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["XML Performance Fundamentals: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "XML Performance Fundamentals: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<performance>\n  <factor name=\"document size\">larger trees need more memory</factor>\n  <factor name=\"access pattern\">streaming vs random access</factor>\n  <factor name=\"parser configuration\">entity resolution and validation cost</factor>\n</performance>",
        "Performance depends on size, access pattern and parser configuration",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «XML Performance Fundamentals» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(997,
        "Tree-Based Parsing Costs",
        "Tree-Based Parsing Costs: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Tree-Based Parsing Costs: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Tree-Based Parsing Costs: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// DOM keeps every node, attribute and text object in memory\nconst doc = new DOMParser().parseFromString(xml, 'application/xml');\nconsole.log(doc.getElementsByTagName('*').length);",
        "DOM memory grows with total node count",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Tree-Based Parsing Costs» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(998,
        "DOM Memory Usage",
        "DOM Memory Usage: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["DOM Memory Usage: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "DOM Memory Usage: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// DOM keeps every node, attribute and text object in memory\nconst doc = new DOMParser().parseFromString(xml, 'application/xml');\nconsole.log(doc.getElementsByTagName('*').length);",
        "DOM memory grows with total node count",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «DOM Memory Usage» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(999,
        "SAX Streaming Processing",
        "SAX Streaming Processing: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["SAX Streaming Processing: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "SAX Streaming Processing: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// SAX pushes events and keeps only the current handler state\nSAXParser parser = SAXParserFactory.newInstance().newSAXParser();\nparser.parse(new File(\"large.xml\"), new DefaultHandler());",
        "Streaming SAX processes large.xml with constant application state",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «SAX Streaming Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(1000,
        "StAX Pull Parsing",
        "StAX Pull Parsing: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["StAX Pull Parsing: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "StAX Pull Parsing: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XMLStreamReader reader = XMLInputFactory.newInstance().createXMLStreamReader(new FileInputStream(\"large.xml\"));\nwhile (reader.hasNext()) reader.next();",
        "StAX pulls events one at a time with low memory overhead",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «StAX Pull Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(1001,
        "Streaming XML Processing",
        "Streaming XML Processing: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Streaming XML Processing: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Streaming XML Processing: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:mode streamable=\"yes\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\" />",
        "Stylesheet processes the source document as a stream",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Streaming XML Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(1002,
        "Large XML Documents",
        "Large XML Documents: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Large XML Documents: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Large XML Documents: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --stream --noout large.xml",
        "Streams large.xml in constant memory to check well-formedness",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Large XML Documents» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1003,
        "Incremental Parsing",
        "Incremental Parsing: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Incremental Parsing: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Incremental Parsing: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const parser = new XMLHttpRequest();\n// Server sends XML chunks; process each complete fragment as it arrives",
        "Consumer processes data incrementally as chunks arrive",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Incremental Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "javascript");

    add(1004,
        "Chunked Processing",
        "Chunked Processing: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Chunked Processing: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Chunked Processing: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "split -l 100000 large.xml chunk- && for f in chunk-*; do xmllint --noout \"$f\"; done",
        "Large file split into chunks for validation",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Chunked Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1005,
        "Streaming XSLT",
        "Streaming XSLT: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Streaming XSLT: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Streaming XSLT: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:stylesheet version=\"3.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:mode streamable=\"yes\" />\n  <xsl:template match=\"book\"><xsl:value-of select=\"title\" /></xsl:template>\n</xsl:stylesheet>",
        "XSLT 3.0 streaming transformation emits titles without loading whole tree",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Streaming XSLT» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(1006,
        "Streaming Validation",
        "Streaming Validation: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Streaming Validation: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Streaming Validation: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:sequence xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"book\" type=\"BookType\" maxOccurs=\"unbounded\" />\n</xs:sequence>",
        "Schema validator can validate repeated book elements as a stream",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Streaming Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1007,
        "Memory-Efficient Transformations",
        "Memory-Efficient Transformations: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Memory-Efficient Transformations: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Memory-Efficient Transformations: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xsltproc --output result.xml style.xsl large.xml",
        "Transformation runs without building extra in-memory copies",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Memory-Efficient Transformations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1008,
        "Parser Buffering",
        "Parser Buffering: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Parser Buffering: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Parser Buffering: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<parser bufferSize=\"8192\" readChunkSize=\"65536\" />",
        "Parser reads input in bounded buffers",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Parser Buffering» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1009,
        "XPath Query Optimization",
        "XPath Query Optimization: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["XPath Query Optimization: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "XPath Query Optimization: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xsl:key name=\"bookById\" match=\"book\" use=\"@id\" />\n<xsl:value-of select=\"key('bookById', 'b1')/title\" />",
        "key() replaces a full scan for book id b1",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «XPath Query Optimization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xslt");

    add(1010,
        "XQuery Query Optimization",
        "XQuery Query Optimization: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["XQuery Query Optimization: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "XQuery Query Optimization: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "declare function local:books() { doc('books.xml')//book };\nlet $b := local:books()\nwhere $b/@id = 'b1'\nreturn $b/title",
        "Filter by indexed attribute and avoid repeated doc() calls",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «XQuery Query Optimization» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xquery");

    add(1011,
        "Caching XML Resources",
        "Caching XML Resources: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Caching XML Resources: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Caching XML Resources: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<cache ttl=\"300\" maxEntries=\"100\" key=\"schema:books.xsd\" />",
        "Parsed schema resources are cached for five minutes",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Caching XML Resources» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(1012,
        "Benchmarking XML Processing",
        "Benchmarking XML Processing: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Benchmarking XML Processing: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Benchmarking XML Processing: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "hyperfine 'xmllint --noout large.xml' 'xmlstarlet val large.xml'",
        "Compares wall-clock time of two XML tools",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Benchmarking XML Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(1013,
        "Performance Profiling",
        "Performance Profiling: کارایی پردازش XML به انتخاب مدل تجزیه (DOM/SAX/StAX)، حافظه، عمق سند، ایندکس و الگوی پرس‌وجو بستگی دارد.",
        ["Performance Profiling: DOM کل درخت را در حافظه می‌سازد و برای اسناد بزرگ پرهزینه است؛ SAX/StAX/streaming حافظهٔ کمتری مصرف می‌کنند و XPath/XQuery بدون ایندکس یا با // می‌توانند کند باشند.", "Performance Profiling: Streaming XSLT/validation، incremental/chunked processing، محدودکردن buffering، cache منابع، بهینه‌سازی query و benchmark/profiling برای اسناد بزرگ ضروری‌اند.", "این درس بخشی از «53. XML Performance and Large Document Processing» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "perf record -g xmllint --noout large.xml\nperf report",
        "CPU profile identifies parsing hotspots",
        "کارایی را با اندازه‌گیری واقعی روی سند نمونه بررسی کن؛ پیش از بهینه‌سازی، گلوگاه حافظه یا CPU را با profiler مشخص کن. (تمرین «Performance Profiling» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

})();
