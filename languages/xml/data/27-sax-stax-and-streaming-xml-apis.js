(function () {
    const add = xmlGroup("27. SAX, StAX and Streaming XML APIs");

    add(496,
        "SAX Introduction",
        "SAX Introduction: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["SAX Introduction: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "SAX Introduction: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "SAXParser parser = SAXParserFactory.newInstance().newSAXParser();\nparser.parse(new File(\"note.xml\"), new DefaultHandler());",
        "Parsed note.xml as a stream of events",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «SAX Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(497,
        "Simple API for XML",
        "Simple API for XML: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["Simple API for XML: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "Simple API for XML: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "SAXParser parser = SAXParserFactory.newInstance().newSAXParser();\nparser.parse(new File(\"note.xml\"), new DefaultHandler());",
        "Parsed note.xml as a stream of events",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «Simple API for XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(498,
        "Event-Driven Parsing",
        "Event-Driven Parsing: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["Event-Driven Parsing: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "Event-Driven Parsing: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "SAXParser parser = SAXParserFactory.newInstance().newSAXParser();\nparser.parse(new File(\"note.xml\"), new DefaultHandler());",
        "Parsed note.xml as a stream of events",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «Event-Driven Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(499,
        "SAX Parser Architecture",
        "SAX Parser Architecture: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["SAX Parser Architecture: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "SAX Parser Architecture: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "SAXParser parser = SAXParserFactory.newInstance().newSAXParser();\nparser.parse(new File(\"note.xml\"), new DefaultHandler());",
        "Parsed note.xml as a stream of events",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «SAX Parser Architecture» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(500,
        "ContentHandler",
        "ContentHandler: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["ContentHandler: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "ContentHandler: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public class MyHandler extends DefaultHandler {\n  public void startElement(String uri, String local, String qName, Attributes attrs) {\n    System.out.println(\"start \" + qName);\n  }\n}",
        "start note",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «ContentHandler» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(501,
        "ErrorHandler",
        "ErrorHandler: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["ErrorHandler: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "ErrorHandler: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public class MyErrorHandler implements ErrorHandler {\n  public void warning(SAXParseException e) { System.out.println(\"warning\"); }\n  public void error(SAXParseException e) { System.out.println(\"error\"); }\n  public void fatalError(SAXParseException e) { System.out.println(\"fatal\"); }\n}",
        "warning/error/fatal callbacks configured",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «ErrorHandler» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(502,
        "DTDHandler",
        "DTDHandler: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["DTDHandler: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "DTDHandler: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public class MyDtdHandler implements DTDHandler {\n  public void notationDecl(String name, String publicId, String systemId) {}\n  public void unparsedEntityDecl(String name, String publicId, String systemId, String notationName) {}\n}",
        "DTD notation and unparsed entity callbacks ready",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «DTDHandler» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(503,
        "EntityResolver",
        "EntityResolver: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["EntityResolver: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "EntityResolver: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public class MyResolver implements EntityResolver {\n  public InputSource resolveEntity(String publicId, String systemId) {\n    return new InputSource(new StringReader(\"<note/>\"));\n  }\n}",
        "External entity resolved to local content",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «EntityResolver» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(504,
        "SAX Events",
        "SAX Events: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["SAX Events: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "SAX Events: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public void startDocument() { System.out.println(\"start document\"); }\npublic void endDocument() { System.out.println(\"end document\"); }",
        "start document\nend document",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «SAX Events» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(505,
        "startDocument and endDocument",
        "startDocument and endDocument: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["startDocument and endDocument: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "startDocument and endDocument: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// SAX calls startDocument before any element and endDocument after the root closes\nSystem.out.println(\"document started\");\nSystem.out.println(\"document ended\");",
        "document started\ndocument ended",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «startDocument and endDocument» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(506,
        "startElement and endElement",
        "startElement and endElement: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["startElement and endElement: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "startElement and endElement: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public void startElement(String uri, String local, String qName, Attributes a) { System.out.println(\"start \" + qName); }\npublic void endElement(String uri, String local, String qName) { System.out.println(\"end \" + qName); }",
        "start note\nend note",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «startElement and endElement» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(507,
        "characters Event",
        "characters Event: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["characters Event: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "characters Event: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public void characters(char[] ch, int start, int length) {\n  System.out.println(new String(ch, start, length));\n}",
        "Hello XML",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «characters Event» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(508,
        "Attribute Events",
        "Attribute Events: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["Attribute Events: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "Attribute Events: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "public void startElement(String uri, String local, String qName, Attributes attrs) {\n  for (int i = 0; i < attrs.getLength(); i++) System.out.println(attrs.getQName(i) + \"=\" + attrs.getValue(i));\n}",
        "id=1",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «Attribute Events» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(509,
        "SAX Validation",
        "SAX Validation: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["SAX Validation: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "SAX Validation: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "SAXParserFactory factory = SAXParserFactory.newInstance();\nfactory.setValidating(true);\nSystem.out.println(\"SAX validation enabled\");",
        "SAX validation enabled",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «SAX Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(510,
        "StAX Introduction",
        "StAX Introduction: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["StAX Introduction: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "StAX Introduction: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XMLInputFactory factory = XMLInputFactory.newInstance();\nXMLStreamReader reader = factory.createXMLStreamReader(new StringReader(\"<note>Hi</note>\"));\nwhile (reader.hasNext()) {\n  int event = reader.next();\n  if (event == XMLStreamConstants.START_ELEMENT) System.out.println(reader.getLocalName());\n}",
        "note",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «StAX Introduction» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(511,
        "Streaming API for XML",
        "Streaming API for XML: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["Streaming API for XML: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "Streaming API for XML: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XMLInputFactory factory = XMLInputFactory.newInstance();\nXMLStreamReader reader = factory.createXMLStreamReader(new StringReader(\"<note>Hi</note>\"));\nwhile (reader.hasNext()) {\n  int event = reader.next();\n  if (event == XMLStreamConstants.START_ELEMENT) System.out.println(reader.getLocalName());\n}",
        "note",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «Streaming API for XML» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(512,
        "Cursor-Based Parsing",
        "Cursor-Based Parsing: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["Cursor-Based Parsing: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "Cursor-Based Parsing: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XMLInputFactory factory = XMLInputFactory.newInstance();\nXMLStreamReader reader = factory.createXMLStreamReader(new StringReader(\"<note>Hi</note>\"));\nwhile (reader.hasNext()) {\n  int event = reader.next();\n  if (event == XMLStreamConstants.START_ELEMENT) System.out.println(reader.getLocalName());\n}",
        "note",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «Cursor-Based Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(513,
        "Event-Based Parsing",
        "Event-Based Parsing: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["Event-Based Parsing: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "Event-Based Parsing: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XMLInputFactory factory = XMLInputFactory.newInstance();\nXMLStreamReader reader = factory.createXMLStreamReader(new StringReader(\"<note>Hi</note>\"));\nwhile (reader.hasNext()) {\n  int event = reader.next();\n  if (event == XMLStreamConstants.START_ELEMENT) System.out.println(reader.getLocalName());\n}",
        "note",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «Event-Based Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(514,
        "Pull Parsing vs Push Parsing",
        "Pull Parsing vs Push Parsing: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["Pull Parsing vs Push Parsing: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "Pull Parsing vs Push Parsing: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "// Pull parser: application asks for next event (StAX)\n// Push parser: parser calls application handlers (SAX)\nSystem.out.println(\"pull controls the loop; push invokes callbacks\");",
        "pull controls the loop; push invokes callbacks",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «Pull Parsing vs Push Parsing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(515,
        "DOM vs SAX vs StAX",
        "DOM vs SAX vs StAX: SAX و StAX مدل‌های رویدادمحور و جریانی برای پردازش XML با مصرف حافظهٔ کم هستند.",
        ["DOM vs SAX vs StAX: SAX با push parser و callbackهایی مانند startElement، endElement و characters کار می‌کند؛ StAX با pull parser کنترل جریان را در اختیار برنامه می‌گذارد.", "DOM vs SAX vs StAX: ContentHandler، ErrorHandler، DTDHandler و EntityResolver در SAX نقش‌های اصلی هستند و DOM برای درخت کامل، SAX/StAX برای فایل‌های بزرگ مناسب‌ترند.", "این درس بخشی از «27. SAX, StAX and Streaming XML APIs» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "System.out.println(\"DOM: tree in memory; SAX: push events; StAX: pull events\");",
        "DOM: tree in memory; SAX: push events; StAX: pull events",
        "برای فایل‌های بزرگ یا پردازش جریانی StAX را ترجیح بده و در SAX خطاها و موجودیت‌های خارجی را امن مدیریت کن. (تمرین «DOM vs SAX vs StAX» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

})();
