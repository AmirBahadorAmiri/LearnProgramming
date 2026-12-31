(function () {
    const add = xmlGroup("16. XML Schema (XSD) Introduction");

    add(270,
        "What is XML Schema?",
        "What is XML Schema?: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["What is XML Schema?: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "What is XML Schema?: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Schema defines note as xs:string",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «What is XML Schema?» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(271,
        "XML Schema Definition (XSD)",
        "XML Schema Definition (XSD): XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["XML Schema Definition (XSD): XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "XML Schema Definition (XSD): سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Schema defines note as xs:string",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «XML Schema Definition (XSD)» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(272,
        "Purpose of XML Schema",
        "Purpose of XML Schema: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Purpose of XML Schema: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Purpose of XML Schema: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Schema defines note as xs:string",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Purpose of XML Schema» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(273,
        "XSD vs DTD",
        "XSD vs DTD: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["XSD vs DTD: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "XSD vs DTD: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- XSD supports datatypes, namespaces and constraints -->\n<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"price\" type=\"xs:decimal\" />\n</xs:schema>",
        "XSD price is decimal; DTD only knows #PCDATA",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «XSD vs DTD» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(274,
        "XSD Namespace",
        "XSD Namespace: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["XSD Namespace: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "XSD Namespace: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" elementFormDefault=\"qualified\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "xs:schema uses the XSD 1.0 namespace",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «XSD Namespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(275,
        "schema Root Element",
        "schema Root Element: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["schema Root Element: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "schema Root Element: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\" elementFormDefault=\"qualified\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "xs:schema uses the XSD 1.0 namespace",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «schema Root Element» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(276,
        "targetNamespace",
        "targetNamespace: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["targetNamespace: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "targetNamespace: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\"\n           targetNamespace=\"urn:notes\"\n           xmlns:tns=\"urn:notes\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "targetNamespace is urn:notes",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «targetNamespace» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(277,
        "elementFormDefault",
        "elementFormDefault: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["elementFormDefault: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "elementFormDefault: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\"\n           targetNamespace=\"urn:notes\"\n           elementFormDefault=\"qualified\"\n           attributeFormDefault=\"unqualified\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Local elements are qualified; attributes are unqualified",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «elementFormDefault» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(278,
        "attributeFormDefault",
        "attributeFormDefault: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["attributeFormDefault: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "attributeFormDefault: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\"\n           targetNamespace=\"urn:notes\"\n           elementFormDefault=\"qualified\"\n           attributeFormDefault=\"unqualified\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Local elements are qualified; attributes are unqualified",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «attributeFormDefault» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(279,
        "include and import",
        "include and import: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["include and import: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "include and import: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:include schemaLocation=\"common.xsd\" />\n  <xs:import namespace=\"urn:other\" schemaLocation=\"other.xsd\" />\n</xs:schema>",
        "Includes same-namespace schema and imports another namespace",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «include and import» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(280,
        "XML Schema Documents",
        "XML Schema Documents: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["XML Schema Documents: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "XML Schema Documents: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Schema defines note as xs:string",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «XML Schema Documents» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(281,
        "Associating XML with an XSD",
        "Associating XML with an XSD: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Associating XML with an XSD: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Associating XML with an XSD: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n      xsi:noNamespaceSchemaLocation=\"note.xsd\">Hello</note>",
        "note is associated with note.xsd",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Associating XML with an XSD» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(282,
        "Schema Validation",
        "Schema Validation: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Schema Validation: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Schema Validation: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<note xmlns:xsi=\"http://www.w3.org/2001/XMLSchema-instance\"\n      xsi:noNamespaceSchemaLocation=\"note.xsd\">Hello</note>",
        "note is associated with note.xsd",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Schema Validation» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(283,
        "Global Declarations",
        "Global Declarations: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Global Declarations: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Global Declarations: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\">\n    <xs:complexType>\n      <xs:sequence>\n        <xs:element name=\"message\" type=\"xs:string\" />\n      </xs:sequence>\n    </xs:complexType>\n  </xs:element>\n</xs:schema>",
        "note is global; message is local",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Global Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(284,
        "Local Declarations",
        "Local Declarations: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Local Declarations: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Local Declarations: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\">\n    <xs:complexType>\n      <xs:sequence>\n        <xs:element name=\"message\" type=\"xs:string\" />\n      </xs:sequence>\n    </xs:complexType>\n  </xs:element>\n</xs:schema>",
        "note is global; message is local",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Local Declarations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(285,
        "Global and Local Elements",
        "Global and Local Elements: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Global and Local Elements: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Global and Local Elements: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"note\">\n    <xs:complexType>\n      <xs:sequence>\n        <xs:element name=\"message\" type=\"xs:string\" />\n      </xs:sequence>\n    </xs:complexType>\n  </xs:element>\n</xs:schema>",
        "note is global; message is local",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Global and Local Elements» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(286,
        "Schema Components",
        "Schema Components: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Schema Components: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Schema Components: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:annotation>\n    <xs:documentation>Simple note schema</xs:documentation>\n  </xs:annotation>\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Schema annotated with documentation",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Schema Components» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(287,
        "Schema Annotations",
        "Schema Annotations: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["Schema Annotations: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "Schema Annotations: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:annotation>\n    <xs:documentation>Simple note schema</xs:documentation>\n  </xs:annotation>\n  <xs:element name=\"note\" type=\"xs:string\" />\n</xs:schema>",
        "Schema annotated with documentation",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «Schema Annotations» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(288,
        "XML Schema 1.0",
        "XML Schema 1.0: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["XML Schema 1.0: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "XML Schema 1.0: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:integer\" />\n</xs:schema>",
        "Core schema syntax shared by XSD 1.0 and 1.1",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «XML Schema 1.0» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(289,
        "XML Schema 1.1",
        "XML Schema 1.1: XML Schema (XSD) زبان قوی‌تر تعریف ساختار و نوع داده برای اسناد XML است.",
        ["XML Schema 1.1: XSD از فضای نام، نوع‌های ساده و پیچیده، رخداد، محدودیت‌ها، کلیدها و ترکیب اسکیما پشتیبانی می‌کند.", "XML Schema 1.1: سند XSD با عنصر schema تعریف می‌شود، می‌تواند targetNamespace داشته باشد و از طریق xsi:noNamespaceSchemaLocation یا schemaLocation به سند XML متصل شود.", "این درس بخشی از «16. XML Schema (XSD) Introduction» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<xs:schema xmlns:xs=\"http://www.w3.org/2001/XMLSchema\">\n  <xs:element name=\"value\" type=\"xs:integer\" />\n</xs:schema>",
        "Core schema syntax shared by XSD 1.0 and 1.1",
        "برای داده‌های نوع‌دار و پروژه‌های بلندمدت XSD را ترجیح بده و از ابتدا targetNamespace و form را مشخص کن. (تمرین «XML Schema 1.1» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
