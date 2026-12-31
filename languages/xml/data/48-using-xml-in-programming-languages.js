(function () {
    const add = xmlGroup("48. Using XML in Programming Languages");

    add(905,
        "XML Processing APIs Overview",
        "XML Processing APIs Overview: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XML Processing APIs Overview: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XML Processing APIs Overview: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<api-map>\n  <api language=\"Java\" tree=\"DOM\" stream=\"SAX/StAX\" binding=\"JAXB\" />\n  <api language=\"Python\" tree=\"ElementTree/lxml\" stream=\"iterparse\" />\n</api-map>",
        "DOM builds trees; SAX/StAX stream; JAXB binds objects",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XML Processing APIs Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(906,
        "XML in Java",
        "XML in Java: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XML in Java: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XML in Java: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "import javax.xml.parsers.DocumentBuilderFactory;\nDocumentBuilderFactory f = DocumentBuilderFactory.newInstance();\nf.setNamespaceAware(true);\nDocument doc = f.newDocumentBuilder().parse(new File(\"books.xml\"));",
        "JAXP parses books.xml into a namespace-aware DOM",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XML in Java» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(907,
        "JAXP",
        "JAXP: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["JAXP: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "JAXP: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "import javax.xml.parsers.DocumentBuilderFactory;\nDocumentBuilderFactory f = DocumentBuilderFactory.newInstance();\nf.setNamespaceAware(true);\nDocument doc = f.newDocumentBuilder().parse(new File(\"books.xml\"));",
        "JAXP parses books.xml into a namespace-aware DOM",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «JAXP» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(908,
        "DOM and SAX in Java",
        "DOM and SAX in Java: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["DOM and SAX in Java: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "DOM and SAX in Java: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XMLInputFactory f = XMLInputFactory.newInstance();\nXMLStreamReader r = f.createXMLStreamReader(new FileReader(\"books.xml\"));\nwhile (r.hasNext()) { if (r.next() == XMLStreamConstants.START_ELEMENT) System.out.println(r.getLocalName()); }",
        "Streaming StAX outputs each start element name",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «DOM and SAX in Java» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(909,
        "StAX in Java",
        "StAX in Java: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["StAX in Java: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "StAX in Java: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XMLInputFactory f = XMLInputFactory.newInstance();\nXMLStreamReader r = f.createXMLStreamReader(new FileReader(\"books.xml\"));\nwhile (r.hasNext()) { if (r.next() == XMLStreamConstants.START_ELEMENT) System.out.println(r.getLocalName()); }",
        "Streaming StAX outputs each start element name",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «StAX in Java» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(910,
        "JAXB and XML Binding",
        "JAXB and XML Binding: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["JAXB and XML Binding: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "JAXB and XML Binding: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "@XmlRootElement\nclass Book { @XmlElement String title; }\nBook book = JAXB.unmarshal(new File(\"book.xml\"), Book.class);\nSystem.out.println(book.title);",
        "JAXB maps book.xml to a Book instance",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «JAXB and XML Binding» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(911,
        "XML in C#",
        "XML in C#: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XML in C#: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XML in C#: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "using System.Xml;\nXmlDocument doc = new XmlDocument();\ndoc.Load(\"books.xml\");\nConsole.WriteLine(doc.DocumentElement.Name);",
        "books",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XML in C#» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "csharp");

    add(912,
        "System.Xml",
        "System.Xml: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["System.Xml: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "System.Xml: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "using System.Xml;\nXmlDocument doc = new XmlDocument();\ndoc.Load(\"books.xml\");\nConsole.WriteLine(doc.DocumentElement.Name);",
        "books",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «System.Xml» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "csharp");

    add(913,
        "XmlReader and XmlWriter",
        "XmlReader and XmlWriter: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XmlReader and XmlWriter: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XmlReader and XmlWriter: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "using XmlReader reader = XmlReader.Create(\"books.xml\");\nwhile (reader.Read()) if (reader.NodeType == XmlNodeType.Element) Console.WriteLine(reader.Name);",
        "books\nbook\ntitle",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XmlReader and XmlWriter» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "csharp");

    add(914,
        "XmlDocument and LINQ to XML",
        "XmlDocument and LINQ to XML: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XmlDocument and LINQ to XML: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XmlDocument and LINQ to XML: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XDocument doc = XDocument.Load(\"books.xml\");\nvar titles = doc.Descendants(\"title\").Select(t => t.Value);",
        "IEnumerable of book titles",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XmlDocument and LINQ to XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "csharp");

    add(915,
        "XML in Python",
        "XML in Python: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XML in Python: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XML in Python: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "import xml.etree.ElementTree as ET\ntree = ET.parse('books.xml')\nfor title in tree.findall('.//title'):\n    print(title.text)",
        "XML Guide",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XML in Python» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "python");

    add(916,
        "ElementTree",
        "ElementTree: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["ElementTree: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "ElementTree: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "import xml.etree.ElementTree as ET\ntree = ET.parse('books.xml')\nfor title in tree.findall('.//title'):\n    print(title.text)",
        "XML Guide",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «ElementTree» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "python");

    add(917,
        "lxml",
        "lxml: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["lxml: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "lxml: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "from lxml import etree\ntree = etree.parse('books.xml')\nprint(tree.xpath('//book/title/text()'))",
        "['XML Guide']",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «lxml» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "python");

    add(918,
        "minidom and SAX in Python",
        "minidom and SAX in Python: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["minidom and SAX in Python: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "minidom and SAX in Python: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "import xml.dom.minidom\ndoc = xml.dom.minidom.parse('books.xml')\nprint(doc.getElementsByTagName('title')[0].firstChild.data)",
        "XML Guide",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «minidom and SAX in Python» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "python");

    add(919,
        "XML in PHP",
        "XML in PHP: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XML in PHP: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XML in PHP: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?php\n$xml = simplexml_load_file('books.xml');\necho $xml->book->title;\n?>",
        "XML Guide",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XML in PHP» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "php");

    add(920,
        "SimpleXML",
        "SimpleXML: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["SimpleXML: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "SimpleXML: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?php\n$xml = simplexml_load_file('books.xml');\necho $xml->book->title;\n?>",
        "XML Guide",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «SimpleXML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "php");

    add(921,
        "DOMDocument",
        "DOMDocument: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["DOMDocument: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "DOMDocument: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?php\n$doc = new DOMDocument();\n$doc->load('books.xml');\necho $doc->getElementsByTagName('title')->item(0)->textContent;\n?>",
        "XML Guide",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «DOMDocument» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "php");

    add(922,
        "XMLReader and XMLWriter",
        "XMLReader and XMLWriter: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XMLReader and XMLWriter: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XMLReader and XMLWriter: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?php\n$reader = new XMLReader();\n$reader->open('books.xml');\nwhile ($reader->read()) { if ($reader->nodeType === XMLReader::ELEMENT) echo $reader->name . \"\\n\"; }\n?>",
        "books\nbook\ntitle",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XMLReader and XMLWriter» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "php");

    add(923,
        "XML in C and C++",
        "XML in C and C++: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XML in C and C++: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XML in C and C++: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmlDocPtr doc = xmlReadFile(\"books.xml\", NULL, 0);\nxmlNodePtr root = xmlDocGetRootElement(doc);\nprintf(\"%s\\n\", root->name);\nxmlFreeDoc(doc);",
        "books",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XML in C and C++» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "c");

    add(924,
        "XML in JavaScript and TypeScript",
        "XML in JavaScript and TypeScript: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["XML in JavaScript and TypeScript: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "XML in JavaScript and TypeScript: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "const doc = new DOMParser().parseFromString(xml, 'application/xml');\nconst titles: string[] = Array.from(doc.querySelectorAll('title'), el => el.textContent);",
        "TypeScript extracts all title values",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «XML in JavaScript and TypeScript» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "typescript");

    add(925,
        "Object/XML Mapping Concepts",
        "Object/XML Mapping Concepts: زبان‌های برنامه‌نویسی APIهای مختلفی برای تجزیه، ساخت، پرس‌وجو و نگاشت XML به اشیاء فراهم می‌کنند.",
        ["Object/XML Mapping Concepts: Java با JAXP/DOM/SAX/StAX/JAXB، C# با System.Xml/XmlReader/XmlWriter/LINQ to XML و Python با ElementTree/lxml/minidom XML را پردازش می‌کنند.", "Object/XML Mapping Concepts: PHP از SimpleXML/DOMDocument/XMLReader/XMLWriter استفاده می‌کند و C/C++ کتابخانه‌هایی مانند libxml2 دارد؛ Object/XML Mapping داده را به کلاس‌ها نگاشت می‌کند.", "این درس بخشی از «48. Using XML in Programming Languages» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<api-map>\n  <api language=\"Java\" tree=\"DOM\" stream=\"SAX/StAX\" binding=\"JAXB\" />\n  <api language=\"Python\" tree=\"ElementTree/lxml\" stream=\"iterparse\" />\n</api-map>",
        "DOM builds trees; SAX/StAX stream; JAXB binds objects",
        "برای پردازش جریانی از APIهای streaming و برای دادهٔ کوچک و تغییرپذیر از DOM استفاده کن؛ همیشه parser را امن پیکربندی کن. (تمرین «Object/XML Mapping Concepts» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
