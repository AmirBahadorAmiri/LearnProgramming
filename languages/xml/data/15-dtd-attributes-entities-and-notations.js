(function () {
    const add = xmlGroup("15. DTD Attributes, Entities and Notations");

    add(250,
        "ATTLIST Declaration",
        "ATTLIST Declaration: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["ATTLIST Declaration: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "ATTLIST Declaration: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!ATTLIST note id ID #REQUIRED lang CDATA \"en\">\n]>\n<note id=\"n1\" lang=\"fa\" />",
        "note id=n1 lang=fa",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «ATTLIST Declaration» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(251,
        "Attribute List Declarations",
        "Attribute List Declarations: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Attribute List Declarations: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Attribute List Declarations: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!ATTLIST note id ID #REQUIRED lang CDATA \"en\">\n]>\n<note id=\"n1\" lang=\"fa\" />",
        "note id=n1 lang=fa",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Attribute List Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(252,
        "CDATA Attribute Type",
        "CDATA Attribute Type: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["CDATA Attribute Type: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "CDATA Attribute Type: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [ <!ELEMENT note EMPTY> <!ATTLIST note text CDATA #IMPLIED> ]>\n<note text=\"Any text &lt;allowed&gt;\" />",
        "CDATA attribute value: Any text <allowed>",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «CDATA Attribute Type» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(253,
        "ID Attribute Type",
        "ID Attribute Type: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["ID Attribute Type: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "ID Attribute Type: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE book [ <!ELEMENT book (#PCDATA)> <!ATTLIST book id ID #REQUIRED> ]>\n<book id=\"b1\">XML</book>",
        "book id=b1",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «ID Attribute Type» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(254,
        "IDREF Attribute Type",
        "IDREF Attribute Type: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["IDREF Attribute Type: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "IDREF Attribute Type: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE library [\n  <!ELEMENT library (book+, loan+)>\n  <!ELEMENT book (#PCDATA)>\n  <!ATTLIST book id ID #REQUIRED>\n  <!ELEMENT loan EMPTY>\n  <!ATTLIST loan refs IDREFS #REQUIRED>\n]>\n<library><book id=\"b1\">XML</book><loan refs=\"b1\" /></library>",
        "IDREFS references book b1",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «IDREF Attribute Type» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(255,
        "IDREFS Attribute Type",
        "IDREFS Attribute Type: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["IDREFS Attribute Type: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "IDREFS Attribute Type: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE library [\n  <!ELEMENT library (book+, loan+)>\n  <!ELEMENT book (#PCDATA)>\n  <!ATTLIST book id ID #REQUIRED>\n  <!ELEMENT loan EMPTY>\n  <!ATTLIST loan refs IDREFS #REQUIRED>\n]>\n<library><book id=\"b1\">XML</book><loan refs=\"b1\" /></library>",
        "IDREFS references book b1",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «IDREFS Attribute Type» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(256,
        "NMTOKEN and NMTOKENS",
        "NMTOKEN and NMTOKENS: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["NMTOKEN and NMTOKENS: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "NMTOKEN and NMTOKENS: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [ <!ELEMENT note EMPTY> <!ATTLIST note tags NMTOKENS #IMPLIED> ]>\n<note tags=\"xml schema\" />",
        "tags contains two NMTOKEN values",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «NMTOKEN and NMTOKENS» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(257,
        "ENTITY and ENTITIES Attribute Types",
        "ENTITY and ENTITIES Attribute Types: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["ENTITY and ENTITIES Attribute Types: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "ENTITY and ENTITIES Attribute Types: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!ENTITY logo \"logo.png\">\n  <!ATTLIST note image ENTITY #IMPLIED>\n]>\n<note image=\"logo\" />",
        "image references entity logo",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «ENTITY and ENTITIES Attribute Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(258,
        "Enumeration Attributes",
        "Enumeration Attributes: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Enumeration Attributes: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Enumeration Attributes: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [ <!ELEMENT note EMPTY> <!ATTLIST note priority (low|medium|high) \"medium\"> ]>\n<note priority=\"high\" />",
        "priority=high",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Enumeration Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(259,
        "NOTATION Attribute Type",
        "NOTATION Attribute Type: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["NOTATION Attribute Type: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "NOTATION Attribute Type: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!NOTATION png SYSTEM \"image/png\">\n  <!ATTLIST note format NOTATION (png) #REQUIRED>\n]>\n<note format=\"png\" />",
        "format is the png notation",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «NOTATION Attribute Type» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(260,
        "Required Attributes",
        "Required Attributes: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Required Attributes: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Required Attributes: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!ATTLIST note id ID #REQUIRED\n                 lang CDATA #IMPLIED\n                 version CDATA #FIXED \"1.0\"\n                 status CDATA \"draft\">\n]>\n<note id=\"n1\" version=\"1.0\" />",
        "id required; status defaults to draft; version fixed at 1.0",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Required Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(261,
        "Implied Attributes",
        "Implied Attributes: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Implied Attributes: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Implied Attributes: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!ATTLIST note id ID #REQUIRED\n                 lang CDATA #IMPLIED\n                 version CDATA #FIXED \"1.0\"\n                 status CDATA \"draft\">\n]>\n<note id=\"n1\" version=\"1.0\" />",
        "id required; status defaults to draft; version fixed at 1.0",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Implied Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(262,
        "Fixed Attributes",
        "Fixed Attributes: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Fixed Attributes: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Fixed Attributes: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!ATTLIST note id ID #REQUIRED\n                 lang CDATA #IMPLIED\n                 version CDATA #FIXED \"1.0\"\n                 status CDATA \"draft\">\n]>\n<note id=\"n1\" version=\"1.0\" />",
        "id required; status defaults to draft; version fixed at 1.0",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Fixed Attributes» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(263,
        "Default Attribute Values",
        "Default Attribute Values: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Default Attribute Values: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Default Attribute Values: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!ATTLIST note id ID #REQUIRED\n                 lang CDATA #IMPLIED\n                 version CDATA #FIXED \"1.0\"\n                 status CDATA \"draft\">\n]>\n<note id=\"n1\" version=\"1.0\" />",
        "id required; status defaults to draft; version fixed at 1.0",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Default Attribute Values» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(264,
        "Internal General Entities",
        "Internal General Entities: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Internal General Entities: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Internal General Entities: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY author \"Ali\">\n]>\n<note>Written by &author;</note>",
        "Written by Ali",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Internal General Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(265,
        "External General Entities",
        "External General Entities: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["External General Entities: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "External General Entities: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ENTITY ext SYSTEM \"author.txt\">\n]>\n<note>Written by &ext;</note>",
        "Content of author.txt is inserted (for example: Written by Ali)",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «External General Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(266,
        "Parameter Entity Declarations",
        "Parameter Entity Declarations: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Parameter Entity Declarations: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Parameter Entity Declarations: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- common.dtd contains: <!ENTITY % text \"CDATA\"> <!ATTLIST note id %text; #IMPLIED> -->\n<!DOCTYPE note SYSTEM \"common.dtd\">\n<note id=\"n1\">Parameter entity used</note>",
        "Parameter entity used",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Parameter Entity Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(267,
        "Unparsed Entities",
        "Unparsed Entities: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Unparsed Entities: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Unparsed Entities: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!NOTATION jpg SYSTEM \"image/jpeg\">\n  <!ENTITY photo SYSTEM \"photo.jpg\" NDATA jpg>\n]>\n<note />",
        "photo is an unparsed binary entity",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Unparsed Entities» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(268,
        "Notation Declarations",
        "Notation Declarations: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["Notation Declarations: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "Notation Declarations: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note EMPTY>\n  <!NOTATION png SYSTEM \"image/png\">\n  <!ATTLIST note format NOTATION (png) #REQUIRED>\n]>\n<note format=\"png\" />",
        "format is the png notation",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «Notation Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(269,
        "DTD Entity and Attribute Best Practices",
        "DTD Entity and Attribute Best Practices: DTD با ATTLIST ویژگی‌ها، با ENTITY موجودیت‌ها و با NOTATION نوع‌های غیرXML را تعریف می‌کند.",
        ["DTD Entity and Attribute Best Practices: نوع ویژگی‌ها شامل CDATA، ID، IDREF(S)، NMTOKEN(S)، ENTITY(IES)، NOTATION و شمارشی است و هم‌زمان اجباری، اختیاری یا ثابت بودن آن تعیین می‌شود.", "DTD Entity and Attribute Best Practices: موجودیت‌های عمومی داخلی/خارجی و پارامتری متن قابل جایگزینی می‌سازند و NOTATION و موجودیت unparsed به داده‌های خارجی اشاره می‌کنند.", "این درس بخشی از «15. DTD Attributes, Entities and Notations» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!DOCTYPE note [\n  <!ELEMENT note (#PCDATA)>\n  <!ATTLIST note lang CDATA \"en\">\n]>\n<note lang=\"en\">Keep DTD small and explicit</note>",
        "Keep DTD small and explicit",
        "برای شناسه‌ها از ID و برای ارجاع بین عناصر از IDREF استفاده کن؛ از موجودیت‌های خارجی در ورودی نامعتبر پرهیز کن. (تمرین «DTD Entity and Attribute Best Practices» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
