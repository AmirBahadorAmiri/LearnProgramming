(function () {
    const add = xmlGroup("17. XSD Simple Types and Built-in Datatypes");

    add(290,
        "Simple Type Definitions",
        "Simple Type Definitions: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["Simple Type Definitions: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "Simple Type Definitions: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:simpleType name=\"Code\">\n    <xs:restriction base=\"xs:string\">\n      <xs:pattern value=\"[A-Z]{3}\" />\n    </xs:restriction>\n  </xs:simpleType>\n</xs:schema>",
        "Named simple type Code restricts string to three uppercase letters",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «Simple Type Definitions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(291,
        "Built-in Simple Types",
        "Built-in Simple Types: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["Built-in Simple Types: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "Built-in Simple Types: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"name\" type=\"xs:string\" />\n  <xs:element name=\"count\" type=\"xs:integer\" />\n  <xs:element name=\"active\" type=\"xs:boolean\" />\n</xs:schema>",
        "Built-in types: string, integer, boolean",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «Built-in Simple Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(292,
        "string",
        "string: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["string: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "string: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- string -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:string\" />\n</xs:schema>",
        "Sample valid value: Hello XML",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «string» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(293,
        "normalizedString",
        "normalizedString: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["normalizedString: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "normalizedString: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- normalizedString -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:normalizedString\" />\n</xs:schema>",
        "Sample valid value: line one line two",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «normalizedString» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(294,
        "token",
        "token: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["token: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "token: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- token -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:token\" />\n</xs:schema>",
        "Sample valid value: XML guide",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «token» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(295,
        "language",
        "language: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["language: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "language: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- language -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:language\" />\n</xs:schema>",
        "Sample valid value: en-US",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «language» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(296,
        "Name and NCName",
        "Name and NCName: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["Name and NCName: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "Name and NCName: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Name and NCName -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:NCName\" />\n</xs:schema>",
        "Sample valid value: bookTitle",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «Name and NCName» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(297,
        "boolean",
        "boolean: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["boolean: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "boolean: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- boolean -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:boolean\" />\n</xs:schema>",
        "Sample valid value: true",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «boolean» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(298,
        "decimal",
        "decimal: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["decimal: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "decimal: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- decimal -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:decimal\" />\n</xs:schema>",
        "Sample valid value: 12.50",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «decimal» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(299,
        "float",
        "float: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["float: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "float: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- float -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:float\" />\n</xs:schema>",
        "Sample valid value: 3.14",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «float» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(300,
        "double",
        "double: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["double: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "double: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- double -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:double\" />\n</xs:schema>",
        "Sample valid value: 1.2E3",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «double» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(301,
        "integer",
        "integer: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["integer: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "integer: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- integer -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:integer\" />\n</xs:schema>",
        "Sample valid value: 42",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «integer» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(302,
        "long",
        "long: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["long: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "long: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- long -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:long\" />\n</xs:schema>",
        "Sample valid value: 9000000000",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «long» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(303,
        "int",
        "int: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["int: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "int: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- int -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:int\" />\n</xs:schema>",
        "Sample valid value: 2147483647",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «int» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(304,
        "short",
        "short: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["short: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "short: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- short -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:short\" />\n</xs:schema>",
        "Sample valid value: 32000",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «short» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(305,
        "byte",
        "byte: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["byte: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "byte: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- byte -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:byte\" />\n</xs:schema>",
        "Sample valid value: 127",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «byte» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(306,
        "unsignedInteger Types",
        "unsignedInteger Types: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["unsignedInteger Types: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "unsignedInteger Types: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- unsignedInteger Types -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:unsignedLong\" />\n</xs:schema>",
        "Sample valid value: 10",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «unsignedInteger Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(307,
        "positiveInteger and negativeInteger Types",
        "positiveInteger and negativeInteger Types: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["positiveInteger and negativeInteger Types: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "positiveInteger and negativeInteger Types: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- positiveInteger and negativeInteger Types -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:integer\" />\n</xs:schema>",
        "Sample valid value: 5 or -5",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «positiveInteger and negativeInteger Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(308,
        "date",
        "date: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["date: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "date: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- date -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:date\" />\n</xs:schema>",
        "Sample valid value: 2026-12-31",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «date» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(309,
        "time",
        "time: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["time: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "time: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- time -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:time\" />\n</xs:schema>",
        "Sample valid value: 10:30:00",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «time» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(310,
        "dateTime",
        "dateTime: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["dateTime: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "dateTime: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- dateTime -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:dateTime\" />\n</xs:schema>",
        "Sample valid value: 2026-12-31T10:30:00",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «dateTime» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(311,
        "duration",
        "duration: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["duration: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "duration: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- duration -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:duration\" />\n</xs:schema>",
        "Sample valid value: P1Y2M3D",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «duration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(312,
        "gYear and gMonth Types",
        "gYear and gMonth Types: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["gYear and gMonth Types: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "gYear and gMonth Types: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- gYear and gMonth Types -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:gYear\" />\n</xs:schema>",
        "Sample valid value: 2026",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «gYear and gMonth Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(313,
        "anyURI",
        "anyURI: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["anyURI: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "anyURI: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- anyURI -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:anyURI\" />\n</xs:schema>",
        "Sample valid value: https://example.com/xml",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «anyURI» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(314,
        "QName",
        "QName: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["QName: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "QName: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- QName -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:QName\" />\n</xs:schema>",
        "Sample valid value: xs:string",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «QName» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(315,
        "hexBinary",
        "hexBinary: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["hexBinary: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "hexBinary: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- hexBinary -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:hexBinary\" />\n</xs:schema>",
        "Sample valid value: 48656C6C6F",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «hexBinary» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(316,
        "base64Binary",
        "base64Binary: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["base64Binary: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "base64Binary: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- base64Binary -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:base64Binary\" />\n</xs:schema>",
        "Sample valid value: SGVsbG8=",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «base64Binary» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(317,
        "list Types",
        "list Types: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["list Types: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "list Types: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:simpleType name=\"IntList\">\n  <xs:list itemType=\"xs:integer\" />\n</xs:simpleType>",
        "Sample value: 1 2 3",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «list Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(318,
        "union Types",
        "union Types: XSD مجموعه‌ای از نوع‌های سادهٔ داخلی برای متن، عدد، بولین، تاریخ، شناسه و داده‌های دودویی فراهم می‌کند.",
        ["union Types: هر نوع داخلی دامنهٔ مقادیر و قالب مشخصی دارد؛ نوع‌های ساده را می‌توان با restriction، list یا union سفارشی کرد.", "union Types: نوع‌های عددی سلسله‌مراتبی دارند و نوع‌هایی مانند anyURI، QName و base64Binary داده‌های خاص را مدل می‌کنند.", "این درس بخشی از «17. XSD Simple Types and Built-in Datatypes» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:simpleType name=\"IntOrBool\">\n  <xs:union memberTypes=\"xs:integer xs:boolean\" />\n</xs:simpleType>",
        "Sample values: 42 or true",
        "نوع دقیق‌ترین گزینه را انتخاب کن؛ مثلاً برای قیمت decimal و برای شمارش integer به‌کار ببر. (تمرین «union Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
