(function () {
    const add = xmlGroup("50. XML Catalogs, Resolvers and External Resources");

    add(944,
        "XML Catalogs",
        "XML Catalogs: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["XML Catalogs: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "XML Catalogs: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<catalog xmlns=\"urn:oasis:names:tc:entity:xmlns:xml:catalog\">\n  <system systemId=\"books.xsd\" uri=\"schemas/books.xsd\" />\n  <uri name=\"urn:books:xsd\" uri=\"schemas/books.xsd\" />\n  <rewriteSystem systemIdStartString=\"http://example.com/schemas/\" rewritePrefix=\"schemas/\" />\n</catalog>",
        "Catalog maps system IDs and URIs to local schema files",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «XML Catalogs» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(945,
        "OASIS XML Catalogs",
        "OASIS XML Catalogs: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["OASIS XML Catalogs: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "OASIS XML Catalogs: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<catalog xmlns=\"urn:oasis:names:tc:entity:xmlns:xml:catalog\">\n  <system systemId=\"books.xsd\" uri=\"schemas/books.xsd\" />\n  <uri name=\"urn:books:xsd\" uri=\"schemas/books.xsd\" />\n  <rewriteSystem systemIdStartString=\"http://example.com/schemas/\" rewritePrefix=\"schemas/\" />\n</catalog>",
        "Catalog maps system IDs and URIs to local schema files",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «OASIS XML Catalogs» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(946,
        "Catalog Entry Types",
        "Catalog Entry Types: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Catalog Entry Types: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Catalog Entry Types: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<?xml version=\"1.0\"?>\n<catalog xmlns=\"urn:oasis:names:tc:entity:xmlns:xml:catalog\">\n  <system systemId=\"books.xsd\" uri=\"schemas/books.xsd\" />\n  <uri name=\"urn:books:xsd\" uri=\"schemas/books.xsd\" />\n  <rewriteSystem systemIdStartString=\"http://example.com/schemas/\" rewritePrefix=\"schemas/\" />\n</catalog>",
        "Catalog maps system IDs and URIs to local schema files",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Catalog Entry Types» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(947,
        "Public Identifiers",
        "Public Identifiers: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Public Identifiers: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Public Identifiers: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<catalog xmlns=\"urn:oasis:names:tc:entity:xmlns:xml:catalog\">\n  <public publicId=\"-//Example//DTD Book//EN\" uri=\"dtd/book.dtd\" />\n  <system systemId=\"http://example.com/book.dtd\" uri=\"dtd/book.dtd\" />\n</catalog>",
        "Public and system identifiers both resolve to dtd/book.dtd",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Public Identifiers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(948,
        "System Identifiers",
        "System Identifiers: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["System Identifiers: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "System Identifiers: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<catalog xmlns=\"urn:oasis:names:tc:entity:xmlns:xml:catalog\">\n  <public publicId=\"-//Example//DTD Book//EN\" uri=\"dtd/book.dtd\" />\n  <system systemId=\"http://example.com/book.dtd\" uri=\"dtd/book.dtd\" />\n</catalog>",
        "Public and system identifiers both resolve to dtd/book.dtd",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «System Identifiers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(949,
        "URI Mapping",
        "URI Mapping: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["URI Mapping: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "URI Mapping: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<uri name=\"urn:books:style\" uri=\"styles/books.xsl\" />",
        "URN urn:books:style resolves to styles/books.xsl",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «URI Mapping» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(950,
        "Entity Resolvers",
        "Entity Resolvers: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Entity Resolvers: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Entity Resolvers: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "class LocalResolver implements EntityResolver {\n  public InputSource resolveEntity(String publicId, String systemId) {\n    return new InputSource(new FileReader(\"local/book.dtd\"));\n  }\n}",
        "External DTD reference is resolved to local/book.dtd",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Entity Resolvers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(951,
        "Resource Resolvers",
        "Resource Resolvers: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Resource Resolvers: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Resource Resolvers: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Processor resolver maps schema and stylesheet URIs to local files -->\n<resolver>\n  <schema href=\"urn:books:xsd\" local=\"schemas/books.xsd\" />\n  <stylesheet href=\"urn:books:style\" local=\"styles/books.xsl\" />\n</resolver>",
        "Resolver redirects schema and stylesheet URNs locally",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Resource Resolvers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(952,
        "Schema Resolvers",
        "Schema Resolvers: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Schema Resolvers: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Schema Resolvers: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Processor resolver maps schema and stylesheet URIs to local files -->\n<resolver>\n  <schema href=\"urn:books:xsd\" local=\"schemas/books.xsd\" />\n  <stylesheet href=\"urn:books:style\" local=\"styles/books.xsl\" />\n</resolver>",
        "Resolver redirects schema and stylesheet URNs locally",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Schema Resolvers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(953,
        "Stylesheet Resolvers",
        "Stylesheet Resolvers: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Stylesheet Resolvers: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Stylesheet Resolvers: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<!-- Processor resolver maps schema and stylesheet URIs to local files -->\n<resolver>\n  <schema href=\"urn:books:xsd\" local=\"schemas/books.xsd\" />\n  <stylesheet href=\"urn:books:style\" local=\"styles/books.xsl\" />\n</resolver>",
        "Resolver redirects schema and stylesheet URNs locally",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Stylesheet Resolvers» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(954,
        "External DTD Resolution",
        "External DTD Resolution: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["External DTD Resolution: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "External DTD Resolution: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "class LocalResolver implements EntityResolver {\n  public InputSource resolveEntity(String publicId, String systemId) {\n    return new InputSource(new FileReader(\"local/book.dtd\"));\n  }\n}",
        "External DTD reference is resolved to local/book.dtd",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «External DTD Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(955,
        "External Entity Resolution",
        "External Entity Resolution: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["External Entity Resolution: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "External Entity Resolution: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "class LocalResolver implements EntityResolver {\n  public InputSource resolveEntity(String publicId, String systemId) {\n    return new InputSource(new FileReader(\"local/book.dtd\"));\n  }\n}",
        "External DTD reference is resolved to local/book.dtd",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «External Entity Resolution» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "java");

    add(956,
        "Catalog-Based Offline Processing",
        "Catalog-Based Offline Processing: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Catalog-Based Offline Processing: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Catalog-Based Offline Processing: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "XML_CATALOG_FILES=catalog.xml xmllint --nonet --valid --noout books.xml",
        "xmllint validates books.xml using local catalog with no network access",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Catalog-Based Offline Processing» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "shell");

    add(957,
        "Resolver Security",
        "Resolver Security: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Resolver Security: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Resolver Security: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resolver allowNetwork=\"false\" allowedDirectories=\"schemas,styles\" />",
        "Resolver blocks network and restricts local reads to allowed directories",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Resolver Security» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

    add(958,
        "Network Access Restrictions",
        "Network Access Restrictions: Catalog، Resolver و محدودیت‌های شبکه اجازه می‌دهند DTD، Schema، Stylesheet و موجودیت‌ها به‌صورت امن و آفلاین حل شوند.",
        ["Network Access Restrictions: OASIS XML Catalog نگاشت‌هایی مانند system، public، uri، rewriteSystem، rewriteURI و delegate را برای شناسه‌ها به منابع محلی تعریف می‌کند.", "Network Access Restrictions: EntityResolver، ResourceResolver، SchemaResolver و StylesheetResolver در پردازنده‌ها این نگاشت‌ها را اعمال می‌کنند و می‌توانند دسترسی شبکه را غیرفعال کنند.", "این درس بخشی از «50. XML Catalogs, Resolvers and External Resources» است؛ نمونه را با ابزار XML اجرا یا اعتبارسنجی کن و خروجی را با توضیح مقایسه کن."],
        "<resolver allowNetwork=\"false\" allowedDirectories=\"schemas,styles\" />",
        "Resolver blocks network and restricts local reads to allowed directories",
        "در محیط‌های بسته و CI از catalog محلی استفاده کن و resolver را طوری پیکربندی کن که دسترسی به شبکه و فایل‌های خارج از محدوده را مسدود کند. (تمرین «Network Access Restrictions» را جداگانه بنویس و نتیجه را بررسی کن.)",
        "xml");

})();
