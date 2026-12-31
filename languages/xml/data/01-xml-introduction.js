(function () {
    const add = xmlGroup("01. XML Introduction");

    add(1,
        "What is XML?",
        "What is XML?: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["What is XML?: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "What is XML?: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note>\n  <to>Ali</to>\n  <from>Sara</from>\n  <message>Hello from XML</message>\n</note>",
        "<note>\n  <to>Ali</to>\n  <from>Sara</from>\n  <message>Hello from XML</message>\n</note>",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «What is XML?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(2,
        "What Does XML Stand For?",
        "What Does XML Stand For?: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["What Does XML Stand For?: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "What Does XML Stand For?: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<acronym>eXtensible Markup Language</acronym>",
        "eXtensible Markup Language",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «What Does XML Stand For?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(3,
        "History of XML",
        "History of XML: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["History of XML: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "History of XML: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<history>\n  <origin>SGML</origin>\n  <standard>W3C XML 1.0</standard>\n  <year>1998</year>\n</history>",
        "SGML -> W3C XML 1.0 (1998)",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «History of XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(4,
        "Goals of XML",
        "Goals of XML: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["Goals of XML: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "Goals of XML: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<goals>\n  <goal>Simple and usable over the Internet</goal>\n  <goal>Support diverse applications</goal>\n  <goal>Human-readable documents</goal>\n</goals>",
        "3 XML goals listed",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «Goals of XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(5,
        "XML Design Principles",
        "XML Design Principles: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML Design Principles: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML Design Principles: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<goals>\n  <goal>Simple and usable over the Internet</goal>\n  <goal>Support diverse applications</goal>\n  <goal>Human-readable documents</goal>\n</goals>",
        "3 XML goals listed",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML Design Principles» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(6,
        "XML Features",
        "XML Features: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML Features: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML Features: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<features>\n  <feature>Extensible tags</feature>\n  <feature>Unicode text</feature>\n  <feature>Validation</feature>\n  <feature>Namespaces</feature>\n</features>",
        "4 XML features listed",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML Features» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(7,
        "XML Advantages",
        "XML Advantages: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML Advantages: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML Advantages: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<advantages>\n  <advantage>Platform independent</advantage>\n  <advantage>Self-describing</advantage>\n  <advantage>Strict well-formedness</advantage>\n</advantages>",
        "3 XML advantages listed",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML Advantages» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(8,
        "XML Limitations",
        "XML Limitations: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML Limitations: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML Limitations: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<limitations>\n  <limitation>Verbose markup</limitation>\n  <limitation>No built-in data types without schema</limitation>\n  <limitation>Requires parser configuration</limitation>\n</limitations>",
        "3 XML limitations listed",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML Limitations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(9,
        "XML as a Markup Language",
        "XML as a Markup Language: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML as a Markup Language: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML as a Markup Language: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<article>\n  <title>XML Markup</title>\n  <paragraph>Tags describe meaning.</paragraph>\n</article>",
        "Tags describe meaning.",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML as a Markup Language» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(10,
        "XML as a Data Representation Format",
        "XML as a Data Representation Format: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML as a Data Representation Format: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML as a Data Representation Format: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<products>\n  <product id=\"p1\">\n    <name>Notebook</name>\n    <price currency=\"USD\">8.50</price>\n  </product>\n</products>",
        "product p1: Notebook (8.50 USD)",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML as a Data Representation Format» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(11,
        "XML for Storing Data",
        "XML for Storing Data: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML for Storing Data: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML for Storing Data: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<products>\n  <product id=\"p1\">\n    <name>Notebook</name>\n    <price currency=\"USD\">8.50</price>\n  </product>\n</products>",
        "product p1: Notebook (8.50 USD)",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML for Storing Data» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(12,
        "XML for Transporting Data",
        "XML for Transporting Data: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML for Transporting Data: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML for Transporting Data: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<order id=\"1001\" status=\"sent\">\n  <customer>Ali</customer>\n  <total>42.00</total>\n</order>",
        "order 1001 sent",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML for Transporting Data» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(13,
        "XML for Configuration Files",
        "XML for Configuration Files: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML for Configuration Files: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML for Configuration Files: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<configuration>\n  <server host=\"localhost\" port=\"8080\" />\n  <logging level=\"info\" />\n</configuration>",
        "localhost:8080, log level info",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML for Configuration Files» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(14,
        "XML for Document Publishing",
        "XML for Document Publishing: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML for Document Publishing: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML for Document Publishing: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<book>\n  <chapter number=\"1\">\n    <title>Getting Started</title>\n    <paragraph>XML separates content from presentation.</paragraph>\n  </chapter>\n</book>",
        "Chapter 1: Getting Started",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML for Document Publishing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(15,
        "XML vs HTML",
        "XML vs HTML: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML vs HTML: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML vs HTML: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XML: custom tags and meaning -->\n<book><title>XML Guide</title></book>\n<!-- HTML: fixed tags and presentation -->\n<h1>XML Guide</h1>",
        "XML describes data; HTML displays it.",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML vs HTML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(16,
        "XML vs JSON",
        "XML vs JSON: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML vs JSON: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML vs JSON: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XML -->\n<user><name>Ali</name><age>20</age></user>\n<!-- JSON -->\n{ \"name\": \"Ali\", \"age\": 20 }",
        "Both represent the same user data; XML is markup-based, JSON is object-based.",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML vs JSON» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(17,
        "XML vs YAML",
        "XML vs YAML: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML vs YAML: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML vs YAML: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XML -->\n<server><host>localhost</host><port>8080</port></server>\n<!-- YAML -->\nserver:\n  host: localhost\n  port: 8080",
        "Same server settings in XML and YAML.",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML vs YAML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(18,
        "XML vs CSV",
        "XML vs CSV: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML vs CSV: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML vs CSV: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XML -->\n<rows><row><name>Ali</name><age>20</age></row></rows>\n<!-- CSV -->\nname,age\nAli,20",
        "Both hold tabular data; XML supports nested structure.",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML vs CSV» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(19,
        "XML Use Cases",
        "XML Use Cases: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML Use Cases: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML Use Cases: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<useCases>\n  <useCase>Configuration files</useCase>\n  <useCase>Web services</useCase>\n  <useCase>Document formats</useCase>\n  <useCase>Data exchange</useCase>\n</useCases>",
        "4 XML use cases listed",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML Use Cases» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(20,
        "XML Ecosystem and Related Technologies",
        "XML Ecosystem and Related Technologies: XML یک زبان نشانه‌گذاری قابل توسعه برای ذخیره و تبادل داده‌های ساختارمند است.",
        ["XML Ecosystem and Related Technologies: XML با تگ‌های دلخواه، سلسله‌مراتب و متن قابل خواندن برای انسان، داده را مستقل از پلتفرم توصیف می‌کند.", "XML Ecosystem and Related Technologies: سادگی، قابلیت اعتبارسنجی و پشتیبانی گسترده باعث استفادهٔ آن در فایل‌های پیکربندی، وب‌سرویس‌ها و تبادل داده شده است.", "این درس بخشی از «01. XML Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<ecosystem>\n  <technology>DTD</technology>\n  <technology>XML Schema</technology>\n  <technology>XPath</technology>\n  <technology>XSLT</technology>\n  <technology>XQuery</technology>\n  <technology>SOAP</technology>\n</ecosystem>",
        "XML ecosystem: DTD, XSD, XPath, XSLT, XQuery, SOAP",
        "برای انتخاب XML یا قالب‌های دیگر، به ساختار، نیاز به اعتبارسنجی و ابزارهای مقصد فکر کن. (تمرین «XML Ecosystem and Related Technologies» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
