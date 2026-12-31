(function () {
    const add = xmlGroup("44. WSDL and Web Service Description");

    add(831,
        "What is WSDL?",
        "What is WSDL?: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["What is WSDL?: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "What is WSDL?: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<definitions xmlns=\"http://schemas.xmlsoap.org/wsdl/\" xmlns:soap=\"http://schemas.xmlsoap.org/wsdl/soap/\" name=\"BookService\" targetNamespace=\"urn:books\">\n  <message name=\"GetBookInput\"><part name=\"id\" type=\"xs:string\" /></message>\n  <portType name=\"BookPortType\"><operation name=\"getBook\"><input message=\"tns:GetBookInput\" /></operation></portType>\n</definitions>",
        "WSDL structure includes definitions, message and portType",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «What is WSDL?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(832,
        "WSDL XML Structure",
        "WSDL XML Structure: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["WSDL XML Structure: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "WSDL XML Structure: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<definitions xmlns=\"http://schemas.xmlsoap.org/wsdl/\" xmlns:soap=\"http://schemas.xmlsoap.org/wsdl/soap/\" name=\"BookService\" targetNamespace=\"urn:books\">\n  <message name=\"GetBookInput\"><part name=\"id\" type=\"xs:string\" /></message>\n  <portType name=\"BookPortType\"><operation name=\"getBook\"><input message=\"tns:GetBookInput\" /></operation></portType>\n</definitions>",
        "WSDL structure includes definitions, message and portType",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «WSDL XML Structure» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(833,
        "WSDL 1.1 Overview",
        "WSDL 1.1 Overview: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["WSDL 1.1 Overview: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "WSDL 1.1 Overview: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<definitions xmlns=\"http://schemas.xmlsoap.org/wsdl/\" targetNamespace=\"urn:books\" name=\"BookService\">\n  <!-- WSDL 1.1 root element -->\n</definitions>",
        "definitions is the WSDL 1.1 root element",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «WSDL 1.1 Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(834,
        "WSDL 2.0 Overview",
        "WSDL 2.0 Overview: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["WSDL 2.0 Overview: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "WSDL 2.0 Overview: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<description xmlns=\"http://www.w3.org/ns/wsdl\" targetNamespace=\"urn:books\" name=\"BookService\">\n  <!-- WSDL 2.0 root element -->\n</description>",
        "description is the WSDL 2.0 root element",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «WSDL 2.0 Overview» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(835,
        "definitions or description Element",
        "definitions or description Element: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["definitions or description Element: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "definitions or description Element: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<definitions xmlns=\"http://schemas.xmlsoap.org/wsdl/\" targetNamespace=\"urn:books\" name=\"BookService\">\n  <!-- WSDL 1.1 root element -->\n</definitions>",
        "definitions is the WSDL 1.1 root element",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «definitions or description Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(836,
        "types Element",
        "types Element: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["types Element: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "types Element: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<types xmlns=\"http://schemas.xmlsoap.org/wsdl/\">\n  <xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" targetNamespace=\"urn:books\">\n    <xs:element name=\"getBook\"><xs:complexType><xs:sequence><xs:element name=\"id\" type=\"xs:string\" /></xs:sequence></xs:complexType></xs:element>\n  </xs:schema>\n</types>",
        "types embeds XSD for getBook",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «types Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(837,
        "message Element",
        "message Element: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["message Element: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "message Element: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<message xmlns=\"http://schemas.xmlsoap.org/wsdl/\" name=\"GetBookInput\">\n  <part name=\"parameters\" element=\"tns:getBook\" />\n</message>",
        "GetBookInput message references the getBook element",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «message Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(838,
        "interface and portType",
        "interface and portType: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["interface and portType: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "interface and portType: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<portType xmlns=\"http://schemas.xmlsoap.org/wsdl/\" name=\"BookPortType\">\n  <operation name=\"getBook\"><input message=\"tns:GetBookInput\" /><output message=\"tns:GetBookOutput\" /></operation>\n</portType>",
        "portType groups abstract operations (WSDL 2.0 calls it interface)",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «interface and portType» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(839,
        "operation Element",
        "operation Element: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["operation Element: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "operation Element: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<operation xmlns=\"http://schemas.xmlsoap.org/wsdl/\" name=\"getBook\">\n  <documentation>Returns a book by id</documentation>\n</operation>",
        "getBook operation documented",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «operation Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(840,
        "binding Element",
        "binding Element: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["binding Element: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "binding Element: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<binding xmlns=\"http://schemas.xmlsoap.org/wsdl/\" xmlns:soap=\"http://schemas.xmlsoap.org/wsdl/soap/\" name=\"BookSoapBinding\" type=\"tns:BookPortType\">\n  <soap:binding style=\"document\" transport=\"http://schemas.xmlsoap.org/soap/http\" />\n  <operation name=\"getBook\"><soap:operation soapAction=\"urn:getBook\" /></operation>\n</binding>",
        "BookSoapBinding binds BookPortType to SOAP/HTTP",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «binding Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(841,
        "service Element",
        "service Element: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["service Element: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "service Element: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<service xmlns=\"http://schemas.xmlsoap.org/wsdl/\" name=\"BookService\">\n  <port name=\"BookPort\" binding=\"tns:BookSoapBinding\"><soap:address location=\"https://example.com/books\" /></port>\n</service>",
        "BookService exposes BookPort at example.com/books",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «service Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(842,
        "endpoint and port",
        "endpoint and port: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["endpoint and port: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "endpoint and port: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<port name=\"BookPort\" binding=\"tns:BookSoapBinding\">\n  <soap:address location=\"https://example.com/books\" />\n</port>",
        "Port provides endpoint https://example.com/books",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «endpoint and port» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(843,
        "Importing WSDL Documents",
        "Importing WSDL Documents: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["Importing WSDL Documents: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "Importing WSDL Documents: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<import namespace=\"urn:common\" location=\"common.wsdl\" />",
        "Imports common.wsdl definitions",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «Importing WSDL Documents» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(844,
        "XML Schema Types in WSDL",
        "XML Schema Types in WSDL: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["XML Schema Types in WSDL: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "XML Schema Types in WSDL: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<types xmlns=\"http://schemas.xmlsoap.org/wsdl/\">\n  <xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" targetNamespace=\"urn:books\">\n    <xs:element name=\"getBook\"><xs:complexType><xs:sequence><xs:element name=\"id\" type=\"xs:string\" /></xs:sequence></xs:complexType></xs:element>\n  </xs:schema>\n</types>",
        "types embeds XSD for getBook",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «XML Schema Types in WSDL» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(845,
        "SOAP Bindings",
        "SOAP Bindings: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["SOAP Bindings: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "SOAP Bindings: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<soap:binding style=\"document\" transport=\"http://schemas.xmlsoap.org/soap/http\" />",
        "SOAP binding uses document style over HTTP",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «SOAP Bindings» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(846,
        "HTTP Bindings",
        "HTTP Bindings: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["HTTP Bindings: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "HTTP Bindings: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<binding name=\"BookHttpGet\" type=\"tns:BookPortType\">\n  <http:binding verb=\"GET\" xmlns:http=\"http://schemas.xmlsoap.org/wsdl/http/\" />\n  <operation name=\"getBook\"><http:operation location=\"/book\" /></operation>\n</binding>",
        "HTTP GET binding maps getBook to /book",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «HTTP Bindings» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(847,
        "Abstract and Concrete Service Descriptions",
        "Abstract and Concrete Service Descriptions: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["Abstract and Concrete Service Descriptions: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "Abstract and Concrete Service Descriptions: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Abstract: portType/interface operations; Concrete: binding + service/endpoint -->\n<abstract name=\"BookPortType\">getBook</abstract>\n<concrete name=\"BookService\">https://example.com/books</concrete>",
        "Abstract contract is separate from concrete endpoint",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «Abstract and Concrete Service Descriptions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(848,
        "Generating Client Proxies",
        "Generating Client Proxies: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["Generating Client Proxies: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "Generating Client Proxies: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "wsimport -keep https://example.com/books?wsdl",
        "Generates client proxy classes from the WSDL",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «Generating Client Proxies» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(849,
        "WSDL Validation and Tools",
        "WSDL Validation and Tools: WSDL قرارداد وب‌سرویس را به‌صورت XML توصیف می‌کند: عملیات‌ها، پیام‌ها، نوع‌ها، اتصال‌ها و سرویس‌ها.",
        ["WSDL Validation and Tools: WSDL 1.1 از definitions، types، message، portType، operation، binding و service/port استفاده می‌کند؛ WSDL 2.0 از description، interface، endpoint و operation بازطراحی شده است.", "WSDL Validation and Tools: WSDL می‌تواند XSD را import کند، اتصال SOAP/HTTP را تعیین کند و ابزارها از آن کلاینت proxy تولید می‌کنند.", "این درس بخشی از «44. WSDL and Web Service Description» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "xmllint --noout --schema wsdl.xsd book.wsdl",
        "Validates WSDL against its schema",
        "WSDL و XSDهای مرتبط را با ابزار اعتبارسنجی بررسی کن و نسخهٔ WSDL را در طراحی سرویس صریح مشخص کن. (تمرین «WSDL Validation and Tools» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

})();
